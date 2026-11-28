# Independent review — versioned customer agreements

28 November 2026. Separate reviewer of the agreement implementation, authenticated website endpoints, checkout bridge, account controls, additive database migration, direct API checkout guard and publication/rollback instructions. This accepts the inspected candidate for isolated/staging review, not commercial launch or legal sufficiency. No genuine account, production database, payment, provider configuration or customer contract was changed during this review.

## Findings and corrections

The reviewer reproduced a genuine PostgreSQL constraint defect in the first candidate: `requires_immediate_supply=true` with NULL request/acknowledgement wording passed its CHECK, because PostgreSQL permits a NULL CHECK result. The migration now uses trimmed, coalesced wording checks. A separate ephemeral database probe confirms NULL, empty and whitespace-only wording are rejected with constraint error 23514; the regression suite also covers these inputs.

Strict response validation was added during review. Website state must contain actual booleans, an exact configured document/version/hash, a valid publication timestamp and, where accepted, the authenticated subject and valid acceptance fields. The receipt endpoint now checks the requested acceptance reference, returned subject, version/content hash, timestamp and separate supply choices before releasing a copy. The acceptance endpoint checks the returned record against the authenticated subject and reviewed document. The direct backend check requires explicit `synthetic=false`, exact subject/version/hash and a valid acceptance UUID. Malformed truthy or incomplete success responses cannot authorise a new checkout.

The mounted billing router originally converted the agreement guard's 503 to 400 and logged complete error objects. It now preserves safe 409/503 responses and logs only the selected status. The reviewer reran the actual-router regression with injected service failures: private provider/database detail is absent from both response and captured logs.

No remaining blocking defect was found in the inspected agreement paths after those corrections.

## Controls inspected

- Acceptance derives its subject from database `auth.uid()` and its timestamp from `clock_timestamp()`. Client-supplied account IDs/timestamps do not create the record.
- The published-document registry and acceptance ledger are immutable through the application. Duplicate acceptance is idempotent for the same account/version. Document content is checked against its SHA-256 in SQL and again by the website.
- RLS exposes only the authenticated account's acceptance records. Browser roles cannot publish documents/change policy or call the service-only checkout check. The receipt RPC explicitly filters by acceptance ID **and** authenticated subject; website response validation adds a further check.
- Separate immediate-supply request and acknowledgement are unchecked initially and required only when the approved immutable document requires them. The exact wording is retained with the document. Synthetic acknowledgement cannot accept a real contract.
- The migration seeds no customer contract and leaves publication/checkout disabled. Legal drafts do not become approved terms merely through a build. Website real-agreement configuration also requires legal approval; website/backend version/hash and database current policy must agree.
- New checkout is guarded in both the website bridge and direct backend service, before Stripe/customer/checkout-lease mutation. Accepted version/hash/reference bind new session and subscription metadata. Reuse of an open session from a different agreement fails for controlled review rather than creating another payment.
- Portal and existing entitlement paths do not require retroactive acceptance. Deactivation blocks new onboarding while prior owned agreement copies remain available.
- Displayed agreement content is escaped React text, never supplied as executable HTML. Copies are plain-text attachments with no-store/nosniff, and explicitly do not claim to be payment receipts or entitlement proof.
- The non-binding website fixture configuration requires synthetic preview mode, a non-production release and the loopback auth fixture. The direct backend never accepts a synthetic document. No agreement text or acceptance payload is deliberately logged in the reviewed code.

## Independent execution

1. Executed the corrected agreement migration and role-based agreement suite independently: **8/8 passed**. These exercise actual PL/pgSQL in embedded PostgreSQL, including own-subject isolation, denied publication/forgery, immutable records, document hashes, policy changes, supply choices and direct backend guard.
2. Reran the complete current billing candidate suite: **47/47 passed**. After the mounted-router correction, reran checkout plus agreement suites: **25/25 passed**, including actual Express router status/logging regressions.
3. Independently invoked the current website agreement-state validator with an in-memory RPC boundary: the exact owned acceptance passed; truthy available/accepted values, a different subject, wrong hash, altered content, invalid timestamp and missing required wording all failed closed.
4. Read the final receipt/acceptance response validators and their injected malformed-RPC regression. The owner is responsible for the final optimized-build website/browser evidence; this reviewer does not equate source inspection with a real provider browser journey.

## Remaining release qualification

The schema, API and UI implementation now exist. They have not been applied to genuine Supabase/PostgREST staging, tested across independent deployed workers or exercised through hosted Checkout and a Stripe-delivered webhook on this new source. Earlier genuine Stripe TEST reports belong to the earlier source and are not silently re-certified here.

The merchant still must provide/approve the actual contracting identity, final terms and supply model, publish the exact real document under controlled authority, confirm current/grandfathered prices, and qualify the staged flow through payment, webhook, entitlement and approved download. The downloadable copy is implemented; actual transactional contract/email delivery and any applicable durable-medium requirements need their own operational/legal acceptance. Retention and privacy disclosures must cover the account-linked acceptance ledger. Publication and rollback must follow `C:/Obtriq/obtriq-website-billing-candidate/docs/billing/AGREEMENTS.md`, preserving immutable archives and blocking new checkout before any rollback to an ungated API. Production remains unchanged.
