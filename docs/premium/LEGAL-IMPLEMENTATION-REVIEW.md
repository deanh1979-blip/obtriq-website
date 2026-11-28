# Independent legal and customer-information implementation review

28 November 2026. Source review only by a separate reviewer. This is not professional legal advice, regulatory clearance or proof of legal compliance. No account, email, payment or production system was changed. Only this report was written during the review.

## Scope inspected

- `app/lib/legal.ts`, `app/components/LegalPage.tsx`, legal route wrappers and `lib/site.ts`.
- Cookies page and `CookiePreferences.tsx`.
- Registration/authentication form, synthetic-vs-real consent wording and callback behaviour.
- Account settings, selected-record export, deletion/privacy email-request paths and billing/cancellation links.
- Downloads page, protected desktop-download route, entitlement checks and release configuration guards.
- Current product evidence: premium DESIGN-REVIEW, mobile PHASE6/7 acceptance and commercial audit. Mobile STATUS is stale relative to the later acceptance reports and was not treated as final authority.

## Disposition

**Suitable as substantive, clearly labelled private-review legal/customer drafts, with the actionable refinements below. Not accepted as final legally cleared commercial documents.** These pages substantially improve on production's one-paragraph placeholders: they explain actual account/billing/data workflows, consumer-rights boundaries, retention uncertainty and real regulatory/licensing questions without inventing missing business facts.

## Correct and evidence-backed implementation

1. Legal operator details are sourced from configuration rather than invented. The review notice expressly identifies missing identity, contractual/privacy facts and specialist assessment. Existing customer agreements/prices are not purportedly replaced.
2. Privacy accurately describes Supabase registration/session metadata, hosted Stripe payment collection and stored subscription/entitlement references. No unsupported claim of UK-only data residency, zero retention or universal immediate erasure appears.
3. Terms and cancellation copy distinguish stopping renewal from statutory withdrawal/refunds. No blanket no-refunds clause, automatic waiver through software use or invented voluntary refund promise appears. Immediate-access consent/acknowledgement is identified as a genuine pre-sale requirement.
4. Research disclosures explain score/prediction risk, historical-selection limitations, issuer disclosure versus independently verified fact, outcome maturity and provider data rights. They do not claim FCA authorisation, an exemption, FSCS/FOS protection or that a research disclaimer settles the regulatory perimeter.
5. Cookie controls truthfully show optional analytics/advertising as not active rather than offering a misleading consent toggle. The client stores only a user-selected necessary-only preference and does not activate a tracker. Stripe-hosted storage is correctly outside this site's control.
6. Synthetic preview registration says the action is a synthetic test with draft terms. It does not ask a reviewer to agree to a binding contract. Real-mode wording separates agreement to terms from acknowledgement of a privacy notice and does not bundle optional marketing consent.
7. Account export is accurately labelled a copy of selected account fields, with a separate route for a full data-access request. Export checks actual user identity and limits database queries to that user; it does not include tokens or payment credentials. Errors do not silently claim complete records.
8. Deletion requests and renewal cancellation are clearly distinct; no unimplemented one-click account deletion is advertised. Email-request links are requests, not claims that erasure happened. The operational response/retention process remains to be accepted.
9. Desktop download checks user identity and active/non-expired entitlement before using a separately configured HTTPS release location. When no approved release is configured, the page offers a release-access request rather than a fabricated download. Source guards fail closed on query errors/invalid expiry.
10. The downloads page's Android genuine cloud integration and historical iOS simulator wording are supported by newer PHASE6/7 and iOS acceptance evidence. The stale STATUS file alone would incorrectly suggest they were unsupported. Current iOS-version runtime, physical iPhone, public stores, full LIVE, native purchases and notifications remain bounded separately.
11. Production configuration requires seller/address plus legal and commercial approval flags. These are release gates, not proof that approvals or facts exist; the flags must not be set merely to make a build succeed.

## Actionable refinements

### A. Cookie preference storage inventory

`CookiePreferences.tsx` adds localStorage key `obtriq:privacy`, including version, optional=false and a saved timestamp. The cookies page presently concentrates on authentication/PKCE storage and does not name this new preference record or explain its indefinite persistence. Add that the record is saved only when the visitor selects Save, does not control a tracker, is not required for sign-in, and persists until browser storage is cleared (unless a bounded expiry is implemented). This avoids leaving the site's own added storage outside its notice.

### B. Real terms-acceptance evidence and preview distinction

`AuthForm` renders a required terms checkbox but signup currently sends only `full_name`; no accepted document version or acceptance timestamp is recorded. Browser-required validation alone does not provide durable acceptance evidence or enforce it across alternate clients. Before real commercial registration/checkout, implement the approved versioned acceptance workflow and preserve the contract/confirmation on a durable medium. If user metadata is used as an interim record, it must not be mistaken for authoritative immutable consent storage or authority for billing access.

The synthetic condition currently keys specifically on `NEXT_PUBLIC_PREVIEW_MODE=synthetic`. Any other non-production review build would display real agreement wording even while its legal documents are review editions. Keep preview registration demonstrative or disabled unless final terms are genuinely approved; do not solve this by removing legal-review warnings prematurely.

### C. Rights requests without registered-email access

Privacy says to contact support from the registered email, and account deletion language could be read as requiring that route. Rephrase as “where possible” and allow a person who has lost account access to request help. Proportionate identity checks may be needed; do not make login or possession of the original email an absolute prerequisite to considering a valid rights request. Retain the warning against sending passwords/card details.

### D. Printable and reproducible documents

No print stylesheet was found. Provide readable light-background print styles for the versioned legal text and hide navigation/controls so customers can save a clean PDF or print copy. This is a presentation/commercial-quality refinement; actual durable contract confirmation also requires the approved purchase/email workflow, not just a printable webpage.

## Genuine external or specialist requirements, not ordinary code defects

- **Trader/controller:** actual legal identity, geographic address, registration/VAT information where applicable and target customer jurisdictions.
- **Processing facts:** executed provider roles/regions/contracts, international-transfer safeguards, actual recipients, retention/deletion/backup policy and rights-response owner. The privacy draft deliberately does not invent these.
- **Consumer contract:** actual approved live price/tax, service/digital-content classification, final refund terms, immediate-access request/waiver where lawful and durable customer confirmation. The draft does not falsely present the initial cancellation period as identical for every contract classification.
- **Regulatory:** a specialist assessment of paid named-security ranking, predicted opportunities, expected returns/avoid-like outputs, broadcast presentation and promotional communications. Merely adding “research only” does not settle the perimeter.
- **Licensing:** executed permissions for market-data/news use, screenshot examples, derived results, public display/broadcast and mobile distribution. Genuine access to a provider is not the same as redistribution rights.
- **Operations:** monitored support/privacy/cancellation mailbox, refund handling, identity verification, accepted deletion/retention procedure and final signed distribution artifacts. An email link does not prove a request will be completed correctly.
- **Upcoming law:** confirm final commencement of the new UK subscription regime against the actual launch date. The 2026 implementing instrument inspected in the research report is marked draft; do not describe prospective requirements as already in force.

## Verification limits

This review inspected source and evidence; the main agent owns rendered desktop/mobile checks and actual cookie/auth/customer-flow browser testing. No live or staged contractual consent, email delivery, refund, erasure, policy acceptance or specialist approval was performed by this reviewer. The final acceptance report should distinguish polished draft implementation from the still-missing authority and operational evidence. It must not call the complete commercial website legally ready while these launch-critical matters remain unresolved.

Supporting official authorities and detailed factual inventory are in `LEGAL-RESEARCH.md`.
