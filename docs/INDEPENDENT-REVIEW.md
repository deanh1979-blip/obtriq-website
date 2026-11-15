# Independent source review — website preview

Reviewed 15 November 2026 by a separate review agent. Baseline: `c36da86` (preserved original website including pre-existing local account/billing changes). Scope: source inspection, product-claim verification and commercial preservation. Browser testing is performed separately by the implementing agent; this report does not certify visual rendering, live authentication, Stripe transactions or legal sufficiency.

## Evidence inspected

- Website source, shared navigation/footer, page content registry, capability registry, guide renderer, legal pages, metadata and preview robots policy.
- Production README and remediation status; 7 November inactive Track B deployment milestone and Stage 25 handover.
- Mobile `docs/STATUS.md`, 0.4.0 acceptance and physical-device qualification boundaries.
- Broadcast README, including upstream quote limitations.
- `git diff c36da86` for account, authentication, proxy, billing/API and dependency lock changes.

## Findings and acceptance status

Final disposition: ACCEPTED for isolated preview review. All four source findings below were corrected and independently re-read. Public production release remains gated by separate authorization and owner/legal completion of incomplete terms/privacy content.

1. FIXED: Guide return navigation now targets `/learn`.
2. FIXED: Unknown guide slugs invoke `notFound()`. An independent HTTP check confirms the route returns 404.
3. FIXED: Shared research-library layout retains the new navigation/footer; guide-specific CSS aligns typography, background, links and quotations with the new identity. Browser rendering remains separately verified by the implementing agent.
4. FIXED: Guide wording explicitly identifies issuer disclosure as distinct from independently verified assertions. Product descriptions now use source-linked/source-backed information.

## Product-claim review

The new content registry and availability table correctly distinguish existing source functionality from qualification and public availability. Android private isolated/physical testing is bounded; iOS native execution and production integration remain outstanding. LIVE is a developing broadcast presentation, without invented public schedule. IQ is not presented as a validated probability. The site publishes no invented accuracy, returns or trading-edge figure. Historical screenshots have explicit captions and accessible alternative text explaining that values are neither current nor independently verified performance.

Track A deployment evidence does not qualify Track B writers or settle the open audit. The redesign does not claim otherwise. Pricing preserves the inherited £10 launch presentation while directing users to actual checkout terms; upcoming features are not promised as current subscription benefits.

## Commercial preservation

Read-only Git checks returned exit 0 for unchanged account, auth, callback, Supabase clients, proxy and billing-portal source relative to `c36da86`. Checkout has only deletion of one unmatched trailing brace, repairing syntax without changing routing, authentication, upstream API, payload or redirect behavior. No Stripe settings, account records, production database, DNS or services are part of the implementation diff.

The lockfile changes only `@emnapi/wasi-threads` 1.2.2 to 1.2.3. Implementer reports baseline `npm ci` failed because of a lock mismatch; `npm install` repaired this entry without changing the dependency manifest. This is documented setup remediation, not an account/payment integration change.

Preservation of source is established. Successful live payment, webhook, cancellation and authenticated account sessions are not independently executed or certified in this review.

## Accessibility and release boundaries

Source includes a skip link, semantic navigation, mobile menu expanded state, column/row table scopes, disclosure summaries, responsive grids, visible keyboard focus, image alternatives and reduced-motion handling. These checks do not replace browser/assistive-technology execution.

Preview is marked noindex/nofollow and robots disallows crawling. Before an authorized production release, deliberately review that policy along with deployment/rollback instructions and complete the legal notices. Incomplete inherited legal content is correctly disclosed rather than presented as finished legal acceptance.

## Independent execution after remediation

Executed `node --test tests/website.test.mjs` against the isolated local preview after the guide changes: **33 tests passed, zero failed**. This independently re-executed route rendering, public internal-link resolution, actual missing-route/guide 404 responses, preview indexing policy, exact commercial-source preservation and ten isolated checkout/portal dependency cases. Billing cases use synthetic session and fetch dependencies; they do not contact Stripe or Supabase and are not live commercial acceptance. No production request or mutation was made by this review.

No remaining blocking source-level defect was found for the isolated preview scope. This acceptance does not certify production readiness, legal sufficiency, browser accessibility conformance, a real authenticated account session or actual payments/webhooks.
