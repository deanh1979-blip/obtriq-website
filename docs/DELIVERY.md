# Obtriq redesign — isolated preview delivery

15 November 2026. Branch: `redesign/website-preview-20261115`. Checkout: `C:/Obtriq/obtriq-website-redesign`.

Preview: http://127.0.0.1:4318 (this computer only). Start with `npm run start -- --hostname 127.0.0.1 --port 4318` after building. No public hosting, production deployment or paid service was activated. Preview is deliberately noindex, with robots disallowing all crawling; it is not authentication or suitable for confidential public hosting.

## Delivered

A cohesive sage/ink visual system, responsive homepage, platform, desktop, mobile, LIVE, methodology, outcomes, roadmap, pricing, about, support/FAQ and legal framing. Existing six education guides retained, with shared navigation, improved layout, corrected return link and genuine missing-guide 404. Capability status lives in `app/lib/availability.ts`; editorial page content in `app/lib/pages.ts`. Authentic existing screenshots are labelled historical and not verified performance. No invented results, release dates or download links.

## Commercial and production preservation

Original website checkout remains untouched at `C:/Users/Dean/obtriq-website`. It contained uncommitted account and billing changes. Clone baseline `c36da86` preserves that exact non-secret working source, including the existing commercial implementation. All account/auth/API/proxy source remains byte-equivalent after newline normalization except removal of one unmatched final closing brace from the checkout route. No Stripe price, webhook, account identity, entitlement logic, production database, DNS or service was changed.

The existing lock file failed `npm ci`: @emnapi/wasi-threads 1.2.2 did not satisfy resolved 1.2.3. `npm install` repaired the lock without changing dependency declarations.

The ignored `.env.local` uses only loopback URLs and a non-credential placeholder. It does not contain production secrets. Real sign-in, registration, recovery and payment are intentionally not operational in this isolated preview. The login page and unauthenticated account redirect work. Handler tests use synthetic sessions and mocked services; they do not prove genuine Stripe, Supabase or webhook operation. Existing commercial source is preserved, not newly certified.

## Product evidence

Read-only investigation covered production README, audit and remediation documentation, production application structure, the broadcast repository README and source structure, and mobile README/STATUS/0.4.0 acceptance and release gates. These sources are local product evidence, not a production service probe. The wider Stage 25/Track qualification remains separate and was not altered or declared complete.

Upcoming: Android production integration and distribution; native iOS qualification/signing; push, store billing and mobile entitlement; confirmed public LIVE stream; qualified public outcome reporting; planned Ask Obtriq. IQ/calibration and T+1 outcome mechanisms are represented as under qualification, not statistical proof.

## Verification and acceptance

Production build passes with static public marketing and education routes. `node --test tests/website.test.mjs`: 33 tests pass. Covers 19 routes, internal public links and six guides, noindex, robots, actual missing-page/guide 404, commercial-source preservation and ten synthetic checkout/portal cases (anonymous, success, denied, malformed, network failure).

Actual browser checks: desktop 1440×1000, phone 390×844, tablet 768×1024; home/product/guide/pricing horizontal-width checks; mobile menu open/navigation/reset; support disclosure expansion; membership→account→login redirect. Representative pages have one H1; the home image loaded and has explanatory alternative text. Browser console observation returned no warnings/errors for the final home observation. Screenshots in `evidence/`. These are targeted checks, not exhaustive WCAG certification, measured field Core Web Vitals or broad device qualification.

Independent reviewer re-read product claims and changes, found and verified four guide corrections, independently reran 33 passing tests, and accepted the isolated preview. See `INDEPENDENT-REVIEW.md`. Public production release remains gated below.

## Controlled deployment procedure

1. Obtain separate live-deployment authorization. Complete owner/legal terms and privacy notices; reconcile with actual customer agreements and processor arrangements. Confirm the advertised membership price and entitlement against authoritative configuration.
2. Record `git rev-parse HEAD` from this isolated branch as the preview release commit. Preserve the current production release ID and a rollback artifact. Review the diff against `c36da86`; do not overwrite concurrent original-checkout commercial changes.
3. Use the existing website host's isolated staging environment, with test Supabase identity and Stripe test-mode configuration. Do not copy this loopback placeholder environment into production and do not expose secret keys in browser variables. Production DB migrations, Stripe config and DNS changes are outside this release.
4. Run `npm ci`, `npm run build`, start the candidate on an isolated port and run `node --test tests/website.test.mjs` with PREVIEW_URL set to that candidate. Complete genuine staging sign-in/recovery, existing subscription/account, checkout, cancellation/portal and webhook verification. Confirm success/cancel destinations and entitlement behaviour. Existing mocked tests are not a substitute.
5. Review final desktop/tablet/phone pages, accessibility, security headers and measured loading performance on staging. Do not activate unfinished mobile/LIVE/research functions.
6. Only after the gates pass, prepare a separately reviewed release commit enabling appropriate indexing in `app/layout.tsx` and `app/robots.ts`, add canonical/sitemap metadata for the confirmed live origin and remove preview-only legal warnings only when resolved. Do not deploy this noindex candidate verbatim as the final public release.
7. Deploy through the existing website pipeline using the approved immutable commit and unchanged commercial environment. No redeployment of the research backend, controller or audit services is required.
8. Smoke-test public navigation and existing account access; monitor the existing billing/webhook service without creating a real charge. If broken, restore the prior website artifact/release. No data rollback should be necessary because this change includes no schema/data migration.

This checkout is ready for final preview review. Legal and genuine commercial staging checks are explicit production gates, not unresolved redesign implementation claims.
