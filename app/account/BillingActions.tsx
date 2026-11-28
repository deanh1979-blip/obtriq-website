"use client";
import { useState, useEffect } from "react";
import { stripeRedirect } from "../../lib/security";
import type { AgreementState } from "../../lib/agreements";
export default function BillingActions({
  hasStripeCustomer,
  active,
  allowNewMembership = false,
}: {
  hasStripeCustomer: boolean;
  active: boolean;
  allowNewMembership?: boolean;
}) {
  const newPurchase = !active && (!hasStripeCustomer || allowNewMembership);
  const [busy, setBusy] = useState<"checkout" | "portal" | null>(null);
  const [error, setError] = useState("");
  const [agreement,setAgreement]=useState<AgreementState|null>(null);
  const [agree,setAgree]=useState(false);
  const [supplyRequest,setSupplyRequest]=useState(false);
  const [supplyAcknowledgement,setSupplyAcknowledgement]=useState(false);
  const [savingAgreement,setSavingAgreement]=useState(false);
  async function loadAgreement(){
    const response=await fetch("/api/account/agreements",{cache:"no-store",signal:AbortSignal.timeout(15000)});
    if(!response.ok)throw Error("Customer agreements are unavailable. Existing billing and access are unchanged.");
    const value=await response.json();setAgreement(value);return value;
  }
  useEffect(()=>{loadAgreement().catch(e=>{setAgreement({available:false,accepted:false});setError(e.message);});},[]);
  async function acceptAgreement(){
    const doc=agreement?.document;if(!doc||savingAgreement)return;
    setSavingAgreement(true);setError("");
    try{
      const response=await fetch("/api/account/agreements",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({version:doc.version,sha256:doc.content_sha256,agree,
          supplyRequest,supplyAcknowledgement,syntheticAcknowledgement:doc.synthetic&&agree}),signal:AbortSignal.timeout(15000)});
      if(!response.ok)throw Error("Your agreement could not be recorded. Review the required choices and try again.");
      await loadAgreement();
    }catch(e){setError(e instanceof Error?e.message:"Agreement service unavailable.");}
    finally{setSavingAgreement(false);}
  }
  async function run(type: "checkout" | "portal") {
    if (busy) return;
    setBusy(type);
    setError("");
    try {
      const r = await fetch(`/api/billing/${type}`, {
        method: "POST",
        signal: AbortSignal.timeout(20000),
      });
      let payload;
      try {
        payload = await r.json();
      } catch {
        throw Error(
          "Billing returned an invalid response. Contact support if this continues.",
        );
      }
      if (!r.ok)
        throw Error(
          payload.error || "Billing is unavailable. Please try again.",
        );
      const url = stripeRedirect(payload.url, type);
      if (!url) throw Error("Billing returned an invalid destination.");
      location.assign(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Billing could not be opened.");
      setBusy(null);
    }
  }
  return (
    <section className="account-section">
      <h2>Subscription & billing</h2>
      <p>
        {active
          ? "Manage your payment method, invoices and subscription in the secure Stripe billing portal."
          : allowNewMembership
            ? "Your previous subscription has ended. Review a new membership agreement before checkout, or open your billing history. The billing service checks for an existing subscription before preparing a payment."
          : hasStripeCustomer
            ? "Review your existing subscription before starting another payment. Your billing portal shows the current state."
            : "Review the membership price and terms in Stripe checkout before making a payment."}
      </p>
      {newPurchase&&<div className="purchase-agreement">
        <h3>Customer agreement</h3>
        {agreement===null?<p>Checking the published customer agreement…</p>:!agreement.available?<p>New purchases are not open until the approved customer agreement is published. Existing account access and billing management remain available.</p>:agreement.document&&<>
          <p>{agreement.document.synthetic?"Isolated, non-binding demonstration. No real customer contract or payment is created.":"Review the published agreement before opening checkout. The price and payment summary will be shown by Stripe before you pay."}</p>
          <details><summary>Read {agreement.document.title} · {agreement.document.version}</summary>
            <div style={{whiteSpace:"pre-wrap",lineHeight:1.8,padding:"20px 0"}}>{agreement.document.content_text}</div>
            <p className="form-note">Document SHA-256: <span style={{overflowWrap:"anywhere"}}>{agreement.document.content_sha256}</span></p>
          </details>
          {agreement.accepted?<p role="status">{agreement.document.synthetic?"Synthetic acknowledgement recorded.":"Agreement acceptance recorded."} <a href={`/api/account/agreements?receipt=${encodeURIComponent(agreement.acceptance?.id||"")}`}>Download your agreement copy</a>.</p>:<div className="form-stack" style={{marginTop:20}}>
            <label className="consent-label"><input type="checkbox" checked={agree} onChange={e=>setAgree(e.target.checked)}/><span>{agreement.document.synthetic?"I understand this is a non-binding synthetic demonstration.":`I agree to ${agreement.document.title}, version ${agreement.document.version}.`}</span></label>
            {agreement.document.requires_immediate_supply&&<>
              <label className="consent-label"><input type="checkbox" checked={supplyRequest} onChange={e=>setSupplyRequest(e.target.checked)}/><span>{agreement.document.supply_request_text}</span></label>
              <label className="consent-label"><input type="checkbox" checked={supplyAcknowledgement} onChange={e=>setSupplyAcknowledgement(e.target.checked)}/><span>{agreement.document.supply_acknowledgement_text}</span></label>
            </>}
            <button className="button secondary" disabled={!agree||savingAgreement||(agreement.document.requires_immediate_supply&&(!supplyRequest||!supplyAcknowledgement))} onClick={acceptAgreement}>{savingAgreement?"Recording…":agreement.document.synthetic?"Record test acknowledgement":"Record agreement acceptance"}</button>
          </div>}
        </>}
      </div>}
      <div className="account-actions">
        {newPurchase && (
          <button
            className="button"
            disabled={!!busy||!agreement?.available||!agreement?.accepted}
            onClick={() => run("checkout")}
          >
            {busy === "checkout"
              ? "Opening checkout…"
              : hasStripeCustomer ? "Review a new membership" : "Review secure checkout"}
          </button>
        )}
        {hasStripeCustomer && (
          <button
            className="button"
            disabled={!!busy}
            onClick={() => run("portal")}
          >
            {busy === "portal"
              ? "Opening billing…"
              : "Manage subscription & invoices"}
          </button>
        )}
        <a className="button secondary" href="/cancellation">
          Cancellation & refunds
        </a>
      </div>
      {!!agreement?.history?.length&&<details style={{marginTop:24}}><summary>Your recorded agreements</summary><ul>{agreement.history.map(item=><li key={item.id}><a href={`/api/account/agreements?receipt=${encodeURIComponent(item.id)}`}>{item.document_version} · download recorded agreement copy</a></li>)}</ul></details>}
      {error && (
        <p role="alert" className="form-message error">
          {error}
        </p>
      )}
    </section>
  );
}
