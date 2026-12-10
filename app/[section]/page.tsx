
import { educationOnly } from "../../lib/public-release";
import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { pages } from "../lib/pages";
import { Shell, Action } from "../components/ResearchSite";
import ProductExplorer from "../components/ProductExplorer";
import AvailabilityTable from "../components/AvailabilityTable";
import {socialMetadata} from "../../lib/seo";
import {guides} from "../lib/research-guides";
import { membership, membershipAmount } from "../../lib/membership";
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const p = pages[section];
  return p ? socialMetadata(p.title,p.description,"/"+section) : {};
}
export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const p = pages[section];
  if (!p) notFound();
  const heroAction = section === "pricing"
    ? ["/account", "Review your membership"]
    : section === "desktop" || section === "mobile"
      ? ["/downloads", "Software & access"]
      : section === "live"
        ? ["/contact", "Ask about Obtriq LIVE"]
        : section === "performance"
          ? ["#tplusone", "Understand T+1 review"]
          : section === "roadmap"
            ? ["/contact", "Ask about access"]
            : section === "about"
              ? ["/platform", "Explore the platform"]
              : section === "methodology"
                ? ["#source", "Follow the methodology"]
                : ["/desktop", "Explore desktop research"];
  return (
    <Shell>
      <section className={`page-hero page-${section}`}>
        <div className="wrap">
          <p className="eyebrow">
            OBTRIQ /{" "}
            {section === "pricing" ? "MEMBERSHIP" : section.toUpperCase()}
          </p>
          <h1>{p.title}</h1>
          <p className="intro">{section === "roadmap" && educationOnly ? "Explore our educational research and product information. Public software registration, subscriptions and downloads are not available, and there is no confirmed commercial launch date." : p.description}</p>
          {educationOnly && ["platform","desktop","mobile","performance","live"].includes(section) && <p className="form-note">Product information describes Obtriq’s research approach and private software. Public software access is not available.</p>}
          <div className="actions page-hero-actions">
            <Action href={heroAction[0]}>{heroAction[1]}</Action>
            {!educationOnly && section !== "pricing" && section !== "roadmap" && (
              <Action secondary href="/pricing">View membership</Action>
            )}
          </div>
        </div>
      </section>
      {section === "desktop" ? (
        <div className="section wrap">
          <ProductExplorer compact />
        </div>
      ) : null}
      <div className={`article-body wrap detail-${section}`}>
        {section === "platform" && (
          <nav className="topic-nav" aria-label="Platform capabilities">
            {p.sections.map(([id, title]) => (
              <a key={id} href={"#" + id}>
                {title}
              </a>
            ))}
          </nav>
        )}
        {section === "pricing" && (
          <div className="price-panel">
            <p className="eyebrow">OBTRIQ PRO</p>
            <h2 className="price">One membership. Desktop and mobile.</h2>
            <p>
              Standard membership: {membershipAmount(membership.standard.month)} monthly or {membershipAmount(membership.standard.year)} annually.
            </p>
            <p>Founding membership: {membershipAmount(membership.founding.month)} monthly or {membershipAmount(membership.founding.year)} annually for the first {membership.founding.limit} paying customers. Founding prices are protected while continuously subscribed; eligibility is confirmed by the membership service at checkout.</p>
            <ul className="membership-points">
              <li>One Obtriq account covers desktop and mobile; supported releases and availability are confirmed before purchase.</li>
              <li>A fourteen-day, card-free trial is planned, subject to qualification. Your account shows when it is available and whether you qualify.</li>
              <li>Hosted Stripe checkout and subscription management.</li>
              <li>Account access to billing, invoices and renewal controls.</li>
            </ul>
            <div className="actions">
              <Action href="/account">Review membership in your account</Action>
              <Action secondary href="/register">
                Create an account
              </Action>
            </div>
            <p className="form-note">
              Already subscribed? Manage your existing membership through your
              account.
            </p>
          </div>
        )}
        {section === "mobile" ? (
          <div className="mobile-product">
            <figure>
              <Image
                src="/product/mobile-research-synthetic.png"
                width={720}
                height={1600}
                sizes="(max-width:600px) 70vw, 300px"
                alt="Actual Obtriq Android private build with prominently labelled synthetic research records"
              />
              <figcaption>
                Actual Android private build · historical 0.5 interface ·
                synthetic records
              </figcaption>
            </figure>
            <div>
              <p className="eyebrow">A REAL NATIVE INTERFACE</p>
              <h2>The research workflow, adapted for touch.</h2>
              <p>
                Company events, research context and opportunity rankings in a
                companion application. Public distribution is stated separately
                from private testing evidence.
              </p>
              <Action secondary href="/downloads">
                Mobile availability
              </Action>
            </div>
          </div>
        ) : null}
        {section === "performance" && (
          <>
            <div className="outcome-flow" aria-label="Outcome evidence stages">
              <span>Captured event</span>
              <span>Mature window</span>
              <span>Reconciled data</span>
              <span>Verified historical record</span>
            </div>
            <div className="page-context">
              <h2>Historical verification. Clear limitations.</h2>
              <p>Server-verified outcome records exist within the research workflow. A verified historical observation does not establish a prospectively validated model, a tradable strategy or a guaranteed return.</p>
            </div>
          </>
        )}
        {section === "live" && (
          <div className="live-format">
            <div className="live-masthead">
              <strong>
                OBTRIQ <span>LIVE</span>
              </strong>
              <span>Broadcast format · in development</span>
            </div>
            <div className="live-format-body">
              <h2>
                A research broadcast,
                <br />
                with evidence in view.
              </h2>
              <p>Source context · market events · outcome review</p>
              <p className="form-note">
                Presentation of the broadcast format. No market data or live
                stream is connected here.
              </p>
            </div>
          </div>
        )}
        <div className={`detail-grid detail-grid-${section}`}>
        {p.sections.map(([id, title, text]) => (
          <section
            id={id}
            className={
              section === "methodology" ? "method-step" : "detail-section"
            }
            key={id}
          >
            <h2>{title}</h2>
            <p>{educationOnly && section === "desktop" && id === "access" ? "The desktop software remains private. Public account registration, memberships and downloads are not available. Follow Obtriq’s public educational research while development continues." : text}</p>
          </section>
        ))}
        </div>
        {section === "desktop" && (
          <div className="page-context">
            <p className="eyebrow">ONE CONNECTED WORKSPACE</p>
            <h2>Move with the investigation.</h2>
            <ul className="capability-list">
              <li><strong>Intelligence</strong><span>Ranked research, historical matches and contextual explanation.</span></li>
              <li><strong>Research</strong><span>Captured events, patterns and recorded outcomes.</span></li>
              <li><strong>8-K Scanner</strong><span>Original company disclosures and filing context.</span></li>
              <li><strong>Titan</strong><span>Source-linked company news and catalyst context.</span></li>
              <li><strong>Calibration</strong><span>Scoring, data quality and outcome diagnostics.</span></li>
            </ul>
          </div>
        )}
        {["platform","methodology","performance"].includes(section) && <section className="guide-related" aria-labelledby="research-reading"><h2 id="research-reading">Put the research method into practice</h2><div className="learn-list">{(section==="performance"?["historical-examples-vs-track-record","how-to-build-evidence-based-conviction"]:section==="methodology"?["finding-company-filings-on-edgar","non-gaap-earnings-reconciliation"]:["what-is-an-8-k-filing","how-to-read-a-10-k"]).map(slug=><Link className="guide-entry" href={guides[slug].slug} key={slug}><h3>{guides[slug].title}</h3><p>{guides[slug].metaDescription}</p></Link>)}</div><Link href="/learn">Explore all research guides</Link></section>}
        {section === "roadmap" && <AvailabilityTable />}
        {section === "platform" && (
          <div className="actions">
            <Action href="/desktop">Explore the workspace</Action>
            <Action secondary href="/roadmap">
              Feature availability
            </Action>
          </div>
        )}
        {section === "pricing" && (
          <div className="notice">
            Read the <Link href="/terms">subscription terms</Link>,{" "}
            <Link href="/cancellation">cancellation and refund information</Link> and{" "}
            <Link href="/risk-disclaimer">research disclosures</Link> before
            purchasing. New release features are not automatically included in a
            current subscription.
          </div>
        )}
        {section !== "platform" && section !== "pricing" && (
          <div className="actions">
            <Action
              secondary
              href={section === "roadmap" ? "/contact" : "/roadmap"}
            >
              {section === "roadmap"
                ? "Ask about access"
                : "Check feature availability"}
            </Action>
            {section === "desktop" && !educationOnly && (
              <Action href="/downloads">Software & access</Action>
            )}
          </div>
        )}
      </div>
    </Shell>
  );
}
