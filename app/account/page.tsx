
import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import { activeEntitlement } from "../../lib/security";
import AccountFrame from "../components/AccountFrame";
import SignOutButton from "./SignOutButton";
import BillingActions from "./BillingActions";
export const metadata: Metadata = {
  title: "Your account",
  robots: { index: false, follow: false },
};
function date(v: string | null | undefined) {
  if (!v || !Number.isFinite(Date.parse(v))) return "Not supplied";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(v));
}
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const query = await searchParams;
  const client = await createClient();
  const {
    data: { user },
  } = await client.auth.getUser();
  if (!user) redirect("/login?next=/account");
  const [profileResult, entitlementResult, subscriptionResult] =
    await Promise.all([
      client
        .from("profiles")
        .select("full_name,created_at")
        .eq("id", user.id)
        .maybeSingle(),
      client
        .from("entitlements")
        .select("plan_code,desktop_access,status,access_expires_at")
        .eq("user_id", user.id)
        .maybeSingle(),
      client
        .from("subscriptions")
        .select(
          "provider,provider_customer_id,status,current_period_end,cancel_at_period_end",
        )
        .eq("user_id", user.id)
        .maybeSingle(),
    ]);
  const incomplete = !!(
    profileResult.error ||
    entitlementResult.error ||
    subscriptionResult.error
  );
  const e = entitlementResult.data;
  const s = subscriptionResult.data;
  const active = !incomplete && activeEntitlement(e);
  return (
    <AccountFrame>
      <div className="account-head">
        <div>
          <p className="eyebrow">YOUR OBTRIQ ACCOUNT</p>
          <h1>
            {user.user_metadata?.full_name ||
              profileResult.data?.full_name ||
              "Account overview"}
          </h1>
          <p>{user.email}</p>
        </div>
        <SignOutButton />
      </div>
      {incomplete && (
        <p role="alert" className="form-message error">
          We could not load all account records. Access and subscription
          controls are unavailable until the records can be verified. Refresh or
          contact support.
        </p>
      )}
      {query.checkout && (
        <div className="notice">
          {query.checkout === "success"
            ? "You returned from checkout. This page shows the authoritative account state; the return URL alone is not proof of payment or entitlement."
            : "Checkout was not completed here. Check your existing subscription before trying again."}
        </div>
      )}
      <dl className="account-metrics">
        <div>
          <dt>Membership</dt>
          <dd>
            {incomplete ? "Unable to verify" : e?.plan_code || "No active plan"}
          </dd>
        </div>
        <div>
          <dt>Access status</dt>
          <dd>
            {incomplete
              ? "Unable to verify"
              : active
                ? "Active"
                : e?.status === "active"
                  ? "Expired"
                  : e?.status || "Inactive"}
          </dd>
        </div>
        <div>
          <dt>Desktop entitlement</dt>
          <dd>{active ? "Enabled" : "Not enabled"}</dd>
        </div>
      </dl>
      <section className="account-section">
        <h2>Membership details</h2>
        <p>
          Subscription status:{" "}
          <strong>
            {incomplete
              ? "Unable to verify"
              : s?.status || "No subscription recorded"}
          </strong>
          .
        </p>
        {s?.cancel_at_period_end ? (
          <p>
            Renewal is cancelled. The current subscription period ends on{" "}
            {date(s.current_period_end)}. Access remains subject to your
            entitlement expiry.
          </p>
        ) : s?.current_period_end ? (
          <p>
            Current subscription period ends on {date(s.current_period_end)}.
            Renewal and the next amount are shown in your billing portal.
          </p>
        ) : null}
        {e?.access_expires_at && (
          <p>Entitlement expiry: {date(e.access_expires_at)}.</p>
        )}
        <p>
          Website display does not grant access. The research service enforces
          your account entitlement independently.
        </p>
      </section>
      {!incomplete && (
        <BillingActions
          hasStripeCustomer={!!s?.provider_customer_id}
          active={active}
          trialActive={active && e?.plan_code === "obtriq-card-free-trial" && !s?.provider_customer_id}
          allowNewMembership={!active && ["canceled", "cancelled", "incomplete_expired"].includes(s?.status || "")}
        />
      )}
      <section className="account-section">
        <h2>Software & research access</h2>
        <p>
          Your membership and an approved software release are separate
          requirements. Use the release guidance for desktop and mobile
          availability.
        </p>
        <Link className="button secondary" href="/downloads">
          View software & access
        </Link>
      </section>
    </AccountFrame>
  );
}
