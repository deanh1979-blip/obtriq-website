# Commercial release and rollback preparation

Prepared 28 November 2026. No production deployment or hosted migration is authorised. The sole authoritative programme register is `C:/Users/Dean/Documents/ChatGPT/Obtriq — Audit & Remediation/COMMERCIAL-LAUNCH-READINESS-REGISTER.md`.

## Current execution policy — supersedes broad test sequence below

29 November owner decision: accepted email delivery is sufficient to proceed. Retain all prior acceptance; do not rerun the historical setup/test sequence below wholesale. Group residual Supabase-message headers, full recovery/password change on a disposable account, business transactional notices/outbox handoff, suppression, actual final signed artifact/device, HTTPS callbacks and host rollback into one final pre-launch qualification. Run only outstanding checks or checks invalidated by relevant implementation changes. Staging stays available; no production deployment or spending authorised. The deployment manifest must continue to report unaccepted legal/data/signing gates honestly. Final release source integration remains necessary before artifact qualification; do not overwrite newer operational engine code with this isolated billing candidate.

## Reproducible candidate

Use the existing isolated `commercial/launch-20261128` branches, lockfiles and Node24.11.1. Preserve the approved design baseline `approved-review-20261128`; CSS and product imagery have not been redesigned. Website local preview uses only ignored synthetic loopback configuration. Never copy that environment into a host.

Website checks: `npm run build`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run test:protocol`, `npm run test:release`. HTTP tests require the loopback fixture on4319 and the newly built preview on4320. Backend checks: `node --test tests/billing/*.test.mjs`; no research engine invocation is needed. Real Stripe TEST qualification is an explicit separate command with current-source SHA256 evidence and cleanup; do not casually repeat provider mutations.

Final source commit IDs and validation scope belong in `IMPLEMENTATION-ACCEPTANCE.md` and the authoritative register. A passing local build does not supply operator/legal approval or a hosted environment.

## Isolated hosted staging

1. Identify and explicitly authorise a distinct Supabase project plus non-production HTTPS API/website/webhook target. The known production project is forbidden for test writes. Verify actual account free quota/terms before any new project; no expense is authorised.
2. Privately configure staging-only credentials, actual Auth site/callback/recovery allowlists and approved sender. Confirm service secrets remain server-only. Protect staging with appropriate access and no indexing; public HTTPS needed for the actual TEST webhook does not mean customer launch.
3. Take a genuine staging recovery point. Apply the correct existing durable billing/checkout migration path, then purchase agreements, commercial membership, email outbox and notification handoff in the order documented in the backend. Never apply both combined and upgrade alternatives blindly. Publish only non-binding synthetic staging agreements and qualify two separate synthetic accounts.
4. Run `scripts/commercial/qualify-supabase-staging.mjs` with its explicit staging-only guards. Qualify actual Auth confirmation/recovery, own-record RLS, contract/receipt and service-only privileges. Test denied anonymous/foreign reads and direct API calls, not only browser controls.
5. Configure four approved genuine Stripe TEST prices; no live setting changes. Exercise hosted Checkout for both intervals/cohorts, actual signed webhook delivery/replay/retry, invoice failure/recovery/renewal/cancellation, concurrent attempts, first100 capacity and expiry reconciliation, trial eligibility/expiry/paid conversion, protected download and existing portal. Agree the portal's actual price/interval controls before enabling them. Never infer payment from a browser success URL.
6. Qualify actual sender/provider transport and durable notification handoff/outage recovery, independent inbox headers/delivery and authenticated contract copies. Supabase Auth owns account confirmation/recovery. No marketing consent is implied.
7. Qualify actual signed release bytes/publisher on a clean supported device. Choose and verify the storage mode described in `../DISTRIBUTION-QUALIFICATION.md`; a public installer is honestly public, while runtime services still require entitlement. Verify private Storage RLS directly, short URL expiry and no token logging if that mode is used.

## Production approval package

Record actual current website/API deployment IDs and image/build digests, configuration references without secrets, schema/migration state, correct persistent-disk mount and learning/cohort paths, authenticated recovery point, current signed installer and previous signed installer hashes. Distinguish the separately observed operational engine release from this billing candidate; a full production monorepo deployment cannot replace newer operational code with an older isolated candidate. Integrate the reviewed billing changes onto the actual approved production source in a new isolated release candidate, resolve conflicts and requalify before rollout. Preserve operational repairs and the engine's running state.

Privately configure approved operator entity/name/trading name/address, company number where applicable, VAT/contact, identity version and separate publication approval. Freeze complete legally approved customer documents and publish a new immutable agreement version/hash; retain every prior accepted copy. Set release/legal/commercial flags only to acknowledge completed evidence. They do not create legal readiness. Browser public configuration requires a new build.

The backend offline `verify-release-readiness.mjs` command verifies a supplied manifest's current/rollback commit, selected source/artifact/evidence hashes and14 accepted gates, including the owner's explicit production approval. It never deploys or determines whether a claimed approval is true. Missing hosted acceptance, rights, signing, costs or owner approval must remain blocked. Obtain approval for the exact artifacts/environment after these gates close.

## Staged rollout and rollback

Only after separate production authority, preserve the authenticated current recovery point and apply approved additive migrations before enabling new commercial onboarding. Keep new checkout/trials disabled until smoke acceptance passes. Existing account access, owned agreement receipts and portal should remain usable. No engine restart, disk relocation, DNS change or unrelated operational deployment is implied.

Rehearse rollback on staging first. If acceptance fails, close new checkout/trial ingress and stop new notification dispatch safely; reconcile already accepted provider sends/payments before retry. Restore the recorded prior website/API artifacts and configuration through the authorised host. An older API without agreement/membership guards must not reopen new checkout; use the deployment ingress block as well as application flags.

Do not drop immutable agreements/acceptances, billing/event ledgers, consumed founding allocations, trial identities, outbox/notification intents or research/learning stores during application rollback. They may contain committed business facts. Keep the additive membership completion wrapper and compatibility contract; do not blindly run an older durable-billing down migration against wrapped functions. Restore a database only under a separately reviewed recovery decision that reconciles Stripe truth and avoids losing payments/consents. Source Git rollback is not a database restore.

After any rollback, reconcile actual subscriptions, invoices, pending Checkout reservations, signed events, entitlements, queued/delivered messages and contract versions. Verify research disk/cohort/configuration provenance without running experiments against production history. Reopen onboarding only after requalification and owner approval. No production rollout or rollback has been executed by this programme.
