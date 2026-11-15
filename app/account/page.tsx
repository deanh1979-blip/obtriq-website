import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import SignOutButton from "./SignOutButton";
import BillingActions from "./BillingActions";

export default async function AccountPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [
    { data: profile },
    { data: entitlement },
    { data: subscription },
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, created_at")
      .eq("id", user.id)
      .maybeSingle(),

    supabase
      .from("entitlements")
      .select("plan_code, desktop_access, status, access_expires_at")
      .eq("user_id", user.id)
      .maybeSingle(),

    supabase
      .from("subscriptions")
      .select(
        "provider, provider_customer_id, status, current_period_end, cancel_at_period_end"
      )
      .eq("user_id", user.id)
      .maybeSingle(),
  ]);

  const billingMessage = getBillingMessage(subscription);

  return (
    <main className="min-h-screen bg-[#07111f] px-6 py-14 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <a href="/" className="text-sm font-semibold tracking-[0.28em]">
            OBTRIQ
          </a>

          <SignOutButton />
        </div>

        <section className="mt-12 rounded-3xl border border-white/10 bg-white/[0.06] p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Customer account
          </p>

          <h1 className="mt-3 text-3xl font-semibold">
            {profile?.full_name || "Obtriq customer"}
          </h1>

          <p className="mt-2 text-slate-300">{user.email}</p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <AccountItem
              label="Plan"
              value={entitlement?.plan_code || "No plan"}
            />

            <AccountItem
              label="Status"
              value={entitlement?.status || "Inactive"}
            />

            <AccountItem
              label="Desktop access"
              value={
                entitlement?.desktop_access ? "Enabled" : "Not enabled"
              }
            />
          </div>

          {billingMessage && (
            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                Billing
              </p>

              <p className="mt-2 text-slate-200">{billingMessage}</p>
            </div>
          )}

          <BillingActions
            active={
              entitlement?.status === "active" &&
              entitlement?.desktop_access === true
            }
            hasStripeCustomer={Boolean(subscription?.provider_customer_id)}
          />
        </section>
      </div>
    </main>
  );
}

function AccountItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
        {label}
      </p>

      <p className="mt-2 font-semibold">{value}</p>
    </div>
  );
}

function getBillingMessage(
  subscription:
    | {
        status: string | null;
        cancel_at_period_end: boolean | null;
        current_period_end: string | null;
      }
    | null
) {
  const status = subscription?.status?.toLowerCase();

  if (status === "active") {
    if (subscription?.cancel_at_period_end) {
      const periodEnd = formatBillingDate(subscription.current_period_end);

      return periodEnd
        ? `Your subscription is active and scheduled to end on ${periodEnd}.`
        : "Your subscription is active and scheduled to end at the end of the current billing period.";
    }

    return "Your subscription is active.";
  }

  if (status === "past_due") {
    return "Your payment is overdue. Update your billing details to restore access.";
  }

  if (
    status === "canceled" ||
    status === "cancelled" ||
    status === "expired"
  ) {
    return "Your subscription is no longer active.";
  }

  return null;
}

function formatBillingDate(value: string | null) {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}