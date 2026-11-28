# Commercial integration audit — 28 November 2026

Independent commercial audit. Original website/backend source, Stripe live settings, customer subscriptions, research engines, production schema and DNS remain untouched. Dedicated QA own-account probes and newly created Stripe test fixtures are explicitly bounded below.

## Recovered authority

Original website: `C:/Users/Dean/obtriq-website`, origin `https://github.com/deanh1979-blip/obtriq-website.git`. Committed HEAD remains `b36e6a0` (July); auth/account/billing additions remain uncommitted. Never reset these. Earlier isolated baseline `c36da86` preserved the non-secret working source.

Commercial source is under `C:/Obtriq/obtriq-production/apps/api/src/{routes,services,middleware}`: billingRoute, stripeWebhookRoute, accountRoute, stripeBillingService, stripeEventStore, supabaseAdmin and authMiddleware. Key commercial files match the newer operational-reliability workspace after newline normalization. Current Phase7 API checkpoint `2920cd0` adds mobile read-only routes and is the separate billing candidate baseline. Old production checkout alone is not full live deployment authority.

Original website environment contains genuine Supabase public configuration and loopback API origin. API environment contains Stripe TEST secret/webhook/price/plan, Supabase server/public configuration and loopback website return origin. Only selected reviewed variables were held in memory; no credential values were printed or tracked. No live Stripe key was recovered or used. No authoritative Vercel project/environment identity was found; README Vercel text is generic starter documentation.

Read-only PostgREST OpenAPI metadata confirms profiles, subscriptions, entitlements and stripe_events columns. No table rows were enumerated. Original commercial SQL schema definitions were not recovered from the migrations folder. Metadata does not establish complete constraints/RLS correctness.

## Actual Stripe test evidence

`evidence/premium/stripe-readonly-inventory.json`: genuine read-only API confirms configured TEST price is active, GBP £20.00/month. This is not authority for a live commercial price. Inherited website advertised £10; neither should be represented as confirmed live pricing without owner/live configuration evidence. No test webhook endpoint exists. Default test portal is active with cancellation, payment-method update and invoice history enabled.

`tests/premium-billing/stripe-lifecycle.mjs` runs original billing service and webhook router with actual Stripe TEST API and strictly in-memory Supabase dependencies. **14 PASS** in `evidence/premium/stripe-lifecycle.json`:

- Test-mode/no automatic destination safeguards and unchanged price retrieval.
- Genuine hosted Checkout creation, identity metadata and success/cancel destinations.
- Genuine paid test subscription activation through original entitlement mapping.
- Duplicate-active refusal and genuine hosted portal creation.
- Checkout-completed handler retrieves actual current Stripe subscription.
- Actual loopback HTTP signature rejection/acceptance and sequential duplicate handling.
- Real test-clock renewal, cancel-at-period-end retaining access, expiry removing access.
- Actual test-card decline creates incomplete subscription without access.

This is not browser-completed hosted Checkout, a live charge, genuine Supabase persistence or Stripe-delivered public webhook certification. Sessions were expired; all tagged clocks/customers/subscriptions were deleted. No existing Stripe object changed. Early harness corrections concerned test payment-method/default-incomplete semantics; cleanup succeeded and they are not claimed as product defects.

## Confirmed original defects

`webhook-adversarial.mjs` and `evidence/premium/webhook-adversarial.json` independently reproduce exact original-source defects using synthetic stores and loopback HTTP only:

1. Concurrent identical signed events both perform side effects and return duplicate:false. Check→process→record is non-atomic.
2. An older active snapshot restores access after a newer canceled event. Event order/current Stripe authority is not enforced.

These prevent certifying commercial billing readiness by preserving old source alone. Parent requested a separate recoverable remediation candidate at `C:/Obtriq/obtriq-website-billing-candidate`, branch `website/billing-hardening-20261128`, baseline `2920cd0`. It retains webhook/signature/checkout/portal paths, adds durable per-user/event claims with fenced leases, re-reads current Stripe state and atomically commits subscriptions, entitlements and processed events. Price/quantity/currency/account mapping and replacement-subscription authority are checked. **39 actual embedded PostgreSQL/HTTP regression tests PASS**, independently rerun; **nine actual Stripe TEST API lifecycle checks and seven checkout/portal checks PASS**, with all test fixtures cleaned. See candidate `docs/billing/README.md` and `evidence/billing/`.

No candidate migration/API is deployed. PGlite executes actual PL/pgSQL but has one exclusive connection: it is not multi-process PostgreSQL certification. Dedicated staging PostgREST/RLS/schema/multi-worker acceptance and approved legacy-price allowlisting remain required before separately authorized deployment. Historical inconsistent customer records must not be automatically rewritten.

## Genuine account/authentication evidence

Phase6/7 mobile evidence identifies a dedicated, previously authorized QA subject on genuine Supabase and the existing Render API; this is not a separate staging database. Its existing Windows-encrypted credential was read only into memory through the established helper. No user or entitlement was created.

`genuine-qa-auth.mjs` and `evidence/premium/genuine-qa-auth.json`: **seven PASS, six bounded requests**. Actual password grant, own account subject match, own active entitlement, refresh grant, entitlement after refresh and local-scope logout of only this probe session. QA entitlement expires **28 November 2026 17:33:12 UTC**. No research, settings/password/deletion, billing or administrator mutation occurred. It is not a perpetual preview identity.

Desktop/mobile use compatible Supabase identity/own-entitlement contracts. This does not qualify native mobile purchases, push, stores or full LIVE functionality.

## Website findings handed to implementer

- Callback accepts external `next`: require validated same-origin paths.
- Billing proxy returns upstream 200 on malformed JSON and trusts redirect URL: validate identity/payload and hosted Stripe destination; malformed success should be 502.
- Account enabled display ignores expiry and query errors: fail closed on expired/unknown entitlement.
- Registration's “payments not enabled” copy is stale. Recovery needs complete exception/pending/session handling.
- Existing source lacks complete settings/deletion, cookie preferences, payment-state and protected download journeys.
- Source loopback origins are not production environment authority.

## Reproduction and remaining launch dependencies

Website scripts are under `tests/premium-billing/`: `stripe-inventory.mjs` (read-only TEST API), `stripe-lifecycle.mjs` (disposable TEST fixtures), `webhook-adversarial.mjs` (loopback), `genuine-qa-auth.mjs` (time-limited own QA only), `schema-readonly.mjs` (metadata only). No secrets, signed Checkout URLs or real customer details are retained.

Launch dependencies are: confirmed live pricing/approved grandfathered prices; authoritative Vercel/project/redirect/email configuration; dedicated staging identity/database plus actual hosted Checkout→delivered webhook→entitlement→download browser acceptance; staged billing migration/multi-worker acceptance and separate production authorization; business/legal/licensing facts; approved production-signed distribution artifacts. Private fixture builds must not be advertised as public downloads.

References: [Stripe webhooks](https://docs.stripe.com/webhooks), [billing testing](https://docs.stripe.com/billing/testing), [test payment methods](https://docs.stripe.com/testing), [PGlite connection scope](https://pglite.dev/docs/).


## Final checkout, portal and renewal follow-up

A further original race was reproduced: two parallel checkout requests could create two sessions. The corrected candidate now shares its durable per-user lease with webhook processing, persists a bounded attempt/customer binding and uses a stable Stripe idempotency key. Parallel requests create one session; repeats and lost Stripe/database replies recover the existing open session. Actual Stripe subscription/customer ownership is refreshed before checkout or portal, so stale local account status cannot create another paid subscription or open another user's billing session. Pending payments resume the existing Checkout; expired sessions rotate without creating another customer.

Final candidate39 isolated checks include the before/after duplicate reproduction, customer/portal ownership, just-completed session consistency, expiry, lost responses, shared lease, browser-role denial, safe HTTP errors and an executable upgrade from the earlier8af62f2 migration. Seven actual Stripe TEST checkout/portal checks pass on source-bound final files; no duplicate customer/session was created. Nine actual lifecycle checks also cover genuine test-clock failed renewal becoming past_due, access removal via invoice.payment_failed, actual failed invoice recovery and restored access via invoice.paid. All test fixtures were cleaned.

The previous14 checks were bounded original-source tests, not a complete refund/dispute certification. The final code records refund/dispute notifications without inventing automatic money movement, cancellation or restoration policy. Customer refund requests, statutory/contractual eligibility and processor dispute handling remain the approved support/merchant dashboard workflow. Cancellation must not be advertised as automatic refund. Parent legal/business review must confirm policy and processor notifications. This is a commercial/provider decision gate, not a missing self-service refund implementation. No real refund, dispute or money movement occurred.

The final additive migration has three tables and six service-only RPCs. An explicit upgrade exists for staging that already applied earlier8af62f2; do not rerun the combined CREATE migration there. Neither production nor any genuine staging database was migrated in this work. Legacy pre-cutover customerless Checkout sessions require owner rollout inventory; do not bulk-expire existing customer sessions without separate authority.
