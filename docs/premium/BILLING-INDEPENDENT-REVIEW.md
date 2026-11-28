# Independent billing remediation review

28 November 2026. Candidate: `C:/Obtriq/obtriq-website-billing-candidate`, baseline `2920cd0`. Reviewer is separate from implementation owner. No production credentials, database, Stripe setting or customer record was accessed or changed.

## Initial independent execution

Executed `node --test tests/billing/durable-webhook.test.mjs` in the candidate: 13 tests passed, zero failed. The suite executes the migration and rollback in local PGlite, not a mocked SQL implementation. It exercises duplicate/retry paths, same-account competing deliveries, current subscription re-read, owner expiry/takeover fencing, transaction rollback, payload identity, missing active-period rejection, mode changes, ignored events, grants/RLS and rollback table preservation.

PGlite is an embedded PostgreSQL runtime using one connection. This proves the exercised PL/pgSQL semantics and application interleavings; it is not multi-process production PostgreSQL contention, PostgREST integration or genuine Stripe event acceptance.

## Source findings

1. **Blocking until corrected: replacement subscription identity.** A delayed event for an older canceled subscription can overwrite a newer active subscription for the same user. Re-reading the event's subscription is authoritative for that subscription, not automatically for the user's current subscription. Independent direct execution reproduced `sub_new active` → delayed `sub_old canceled`. Per-user serialization alone does not prevent this. Implementation owner is remediating.
2. **Entitlement product binding.** The initial new reconciliation path grants configured Pro access for any active Stripe subscription mapped to the user, without matching the configured price. Confirm supported product/price/quantity and same-mode identity before granting access. Tests should cover wrong price and ambiguous multiple active subscriptions.
3. **Account identity agreement.** Metadata-derived user and existing customer mapping should agree. Metadata should not silently move an already-bound customer subscription to another account. Unresolved disagreement should hold for recovery.

## Positive controls observed

- Raw-body webhook route mounts before the general JSON parser; Stripe signature construction remains mandatory before reconciliation.
- Signed events are notifications; the implementation retrieves Stripe current state after acquiring a durable per-user lease.
- Completion is one database function transaction covering subscriptions, entitlements and event acknowledgement.
- Resource row is acquired before event row in claim/complete/release. Completion verifies owner tokens, expiry and event payload identity. An expired prior owner cannot clear a newer owner's lock.
- Failed work does not acknowledge an event; token-checked release allows retry. Busy delivery returns non-success for redelivery.
- Security-definer functions have explicit search_path and service-only execution; claim tables have RLS and public/client grants revoked.
- Migration is additive; rollback removes only new functions/tables and preserves existing event/customer data. Rollback requires quiesced deliveries, archived claims/locks and restored previous API; it must not be executed under a live new-code worker.

## Remaining acceptance scope

Final source acceptance: ACCEPTED for isolated remediation-candidate review, with the deployment and commercial gates below retained. Exact release identity must be recorded before promotion. Genuine Stripe test-mode checkout, signed provider deliveries, subscription lifecycle, PostgREST/database schema compatibility and deployed recovery remain separate commercial integration evidence. No public-launch readiness claim follows from local SQL tests alone.

## Remediation and final independent retest

All initial source findings were corrected. The candidate now compares the user's existing mapped subscription while holding the per-user lease, retrieves actual Stripe state for both objects and preserves exactly one active approved subscription regardless of creation time. Two active subscriptions hold for billing review without overwriting the existing access row; when both are inactive, creation time determines the retained mapping. Independent second review identified an intermediate newer-canceled/older-active edge; both directions now have passing regressions.

Configured STRIPE_PRICE_ID plus an explicit owner-approved historical price allowlist bind entitlement to supported products; exactly one quantity-one item is required and inconsistent returned currency is rejected. Metadata and established customer-to-user mapping must agree. Active subscriptions without a usable expiry cannot grant indefinite access. The lease is now 120 seconds, with token/expiry checks at completion. API timeouts remain bounded; expiry fails closed rather than bypassing fencing.

Independently re-executed the final suite: **20 tests passed, zero failed**. This includes all previous tests plus old/new subscription replacements in both active/canceled directions, two-active conflict, price/quantity/currency rejection and metadata/customer disagreement. No implementation code was edited by this reviewer.

Before an authorized rollout, separately verify the actual staging schema/constraints/roles and PostgREST function signatures, inventory current and historical valid prices, apply the migration first, execute the real signed-webhook and account lifecycle in a nonproduction environment, and preserve the documented quiesce/archive/rollback sequence. The earlier review did not accept checkout idempotency. The follow-up candidate now implements that correction and is independently reviewed below. Actual hosted-browser completion, deployed delivery, genuine database policy and owner-approved refund/dispute policy remain separate release gates. Local embedded tests are not evidence of production multi-process database lock contention.

## Checkout, portal and invoice follow-up — independent acceptance

The later candidate extends the original webhook repair with a shared per-user checkout lease and persisted attempt/customer/session bindings. Stable Stripe idempotency keys recover unknown external replies; repeated requests inspect and reuse the actual open session. Expired settled sessions rotate the attempt while retaining the owned customer. Current Stripe subscription inventory prevents duplicate purchases when the local status is stale; incomplete checkout resumes its owned session. Cross-account customer/subscription/session ambiguity and unbounded history hold for support. Portal creation verifies actual customer ownership, and customer HTTP errors no longer expose internal provider/database details.

The reviewer independently executed both final suites after formatting: **39 checks passed, zero failed**. This includes a before-fix reproduction of two original concurrent Checkout sessions, corrected parallel/retry behavior, lost Stripe/database responses, stale local state, expiry rotation, incomplete resumption, webhook/checkout shared locking, old-owner fencing, just-completed/not-yet-listed subscriptions, cross-account sessions, portal ownership and sanitized error responses. Actual SQL tests also execute the explicit upgrade from the earlier 8af62f2 migration and preserve existing claims, then verify final rollback preserves original billing tables.

Final schema has three additive tables and six service-only functions. Fresh staging uses the combined migration once. Staging already on8af62f2 must use only the explicit checkout upgrade; applying both is prohibited. Old/new checkout and webhook implementations must not run concurrently during cutover because legacy code bypasses the shared lease. Previously customer-less open Checkout sessions require controlled merchant inventory, not email-only reassociation or unauthorized mass expiry.

Invoice failure/paid/action-required notifications refresh actual current subscription authority, including old/new invoice schema forms. One-off invoices cannot grant access; refund/dispute notifications are durably acknowledged without inventing a merchant money-movement or access policy.

No remaining blocking code or migration defect was found in the reviewed isolated scope. Provider evidence is implementation-owner executed and independently reviewed for scope/hash binding; it is not an independently repeated genuine Stripe run. Final immutable candidate and current provider evidence binding are recorded when supplied by the author.

## Final immutable candidate and provider evidence

Final candidate: **1d2b4d5df04420afda9170a5e9bafc37f0bcbdec**; clean worktree independently read back. Reviewed author-executed real Stripe TEST evidence: nine lifecycle checks and seven checkout/portal checks, all PASS. Reviewer independently recalculated every source/migration SHA256 recorded by both reports and confirmed they match current committed files. Test clock/customer/subscription fixtures were deleted; hosted test sessions were deleted/expired according to the retained cleanup records.

Nine lifecycle checks include an actual failed test-clock renewal and actual subsequent invoice recovery; seven checkout checks include genuine concurrent/repeated hosted-session API behavior and ownership-checked portal. They remain API-level/provider test state plus local actual SQL, not a browser-completed real payment, genuine Supabase write, public delivered-webhook or production multi-worker certification. No live charge, production migration or customer subscription alteration is claimed.
