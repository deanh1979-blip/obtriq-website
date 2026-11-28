# Obtriq premium redevelopment — review delivery

28 November 2026. **Accepted for isolated visual and functional review; commercial launch not yet accepted. No production deployment occurred.** This report supersedes earlier root delivery reports, which remain historical evidence.

## Review

Preview: http://127.0.0.1:4320/ (this computer only). Optimized Next build, private noindex environment. Auth/payment browser flows use the explicitly labelled disposable protocol fixture, not real customer accounts or card payments. Synthetic login: `qa@example.invalid` / `PreviewOnly-2026!`. Never enter genuine credentials into this preview.

Full-page captures: `../../evidence/premium/home-desktop-final.jpg` and `../../evidence/premium/home-mobile-final.jpg`. Other page captures, responsive matrix and actual browser acceptance record are in the same evidence directory.

Three rendered directions were compared: research desk (selected), analyst journal and exchange bulletin. The selected graphite/navy and blue direction puts genuine software first, retains the original Obtriq emblem, uses restrained typography and a source → context → outcome narrative. It replaces the rejected cream/green serif direction. Product specimens distinguish fictional Intelligence data from historical software captures; no returns, customers or launch dates were fabricated. Android receives a readable native interface specimen on narrow screens.

The redevelopment includes the platform, desktop, mobile, LIVE, methodology, outcomes, availability, membership, company, library and six guides, support, controlled downloads, account/authentication, payment result and substantive legal review pages. Existing Supabase identity and Stripe/API integration contracts are preserved. Existing guide URLs, old home anchors and useful route aliases are retained. Original repository, DNS, hosting, live prices, live users, desktop/mobile research engines and production database remain untouched.

## Acceptance matrix

| Area | Evidence and result | Limit |
|---|---|---|
| Build and types | Optimized build and TypeScript pass; build.txt | Private configuration only |
| Website | 49/49 automated checks; website-tests-final.txt | Includes real installed SDK against local fixture |
| Auth protocol | 25/25; auth-protocol.txt | No real inbox delivery or provider abuse-policy qualification |
| Browser journeys | browser-acceptance.json: login, confirmation, recovery, session restore, settings, logout, export, billing failures, return-page safety, preferences, keyboard and modal/menu journeys pass | Disposable isolated accounts; real hosted payment browser journey outstanding |
| Responsive | 32 route/viewport cases at 390/768/1280/1920; extra 320 home check; final 390 capture has no overflow | No broad WCAG certification or every physical device claim |
| Genuine existing QA auth | Seven bounded genuine Supabase/API checks pass; genuine-qa-auth.json | Time-limited own QA only; no customer mutation |
| Billing candidate | 39/39 isolated database/HTTP regressions, 9/9 genuine Stripe TEST lifecycle and 7/7 genuine Stripe TEST checkout/portal checks | Actual deployed PostgREST/RLS, multiworker contention and hosted checkout→delivered webhook→download acceptance remain gates |
| Dependencies | dependency-audit-final.json: zero reported vulnerabilities | Audit snapshot, not penetration-test certification |
| Security | Identity verification, entitlement expiry, safe destinations/origins, bounded response bodies, API no-store, preview noindex and headers checked | CSP retains inline allowances required by current rendering; deployment/provider controls require staging review |
| Performance | local-performance.json: optimized HTML warm loopback medians 3.3–5.1 ms across five routes | Local server delivery only; no field CWV, throttled rendering or Lighthouse score claimed |
| Legal | LEGAL-RESEARCH.md and LEGAL-IMPLEMENTATION-REVIEW.md; substantive drafts, rights/preferences/cancellation controls and production gates implemented | Not legal approval; seller and commercial facts missing |
| Independent review | WEBSITE-INDEPENDENT-REVIEW.md and BILLING-INDEPENDENT-REVIEW.md accepted for stated isolated scope | Commercial launch explicitly not accepted |

## Launch-critical external decisions and acceptance

1. Confirm legal seller/controller, geographic address, company/VAT details where applicable, approved live price/tax treatment, support/refund process, retention/transfers, provider/data licences and financial regulatory perimeter. Legal drafts must be approved against actual operating facts. Versioned contractual acceptance evidence and any required digital-supply consent must be qualified before paid onboarding.
2. Supply a dedicated authorised Supabase/Stripe staging environment, actual email configuration and approved signed desktop distribution artifact. Complete genuine hosted checkout, delivered signed webhook, entitlement, portal/cancellation, renewal failure/recovery and authorised download in the deployed stack. Qualify actual RLS/PostgREST and multiworker migration/lease behaviour. Loopback protocol tests and embedded PostgreSQL do not substitute for these checks.
3. Owner visual approval and separate production deployment authority are required. No live deployment, schema migration, price change, DNS change or customer action was performed.

These are bounded release gates, not a claim that the commercial programme is finished. See DEPLOYMENT.md for execution and rollback. Backend candidate source is `C:/Obtriq/obtriq-website-billing-candidate`, commit `1d2b4d5df04420afda9170a5e9bafc37f0bcbdec`; website release is tagged `premium-review-20261128` after this report is committed.
