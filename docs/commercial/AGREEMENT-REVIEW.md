# Independent customer-agreement review

Current review checkpoint, 29 November 2026: `app/lib/legal.ts` now contains the approved commercial price/shared-membership/trial clauses. The initial findings below are historical. Genuine hosted agreement/ownership and billing deltas have since passed; do not repeat them wholesale. Final complete proposed customer documents are in `CUSTOMER-DOCUMENTS-FOR-REVIEW.md`; private identity, policy choices, statutory classification and actual delivery still require review.

Private draft review, 28 November 2026. Read `app/lib/legal.ts`, account agreement presentation, checkout/trial bridge and backend membership implementation. No source code or accepted agreement was changed. This is not legal approval; retain release gates in the authoritative commercial register.

## Existing draft assessment

The current terms appropriately identify a review edition, avoid guaranteed returns and blanket no-refund language, preserve statutory rights, distinguish planned capabilities and require actual identity/regulatory review. They do **not** yet state the newly approved exact membership prices, founder cohort/protection, shared-device entitlement or card-free trial rules. They defer cancellation/refund classification and final identity. Therefore they are suitable private review material, not complete commercial customer terms. The legal pages are also distinct from the immutable agreement text stored in the acceptance ledger: updating one does not publish or legally qualify the other.

Privacy text describes incomplete processor, retention and controller facts candidly. Resolve those facts and approve the final document rather than treating placeholders as a final notice. Keep the home address/full legal name private until separately approved for publication. The current monitored support email is assumed by the draft and must actually be confirmed operational.

## Safe proposed additions for legal.ts and published agreement

The following is draft wording, not a published contract or a new owner decision:

### Membership and price

“One Obtriq membership covers authorised use of the desktop and mobile software for your account. Features and supported versions are subject to the availability and coverage described at purchase. Standard membership costs £24.99 per month or £249 per year. The billing interval, total amount payable, applicable tax treatment and renewal details are shown before you pay. An annual membership is charged annually; it is not a monthly instalment plan.”

Do not imply a currently released iOS app or completed LIVE, synchronised watchlists, push notifications or native purchases. Consumer total prices must match checkout; avoid an unsupported VAT registration claim.

### Founding membership

“The first 100 paying customers are eligible for founding membership at £19.99 per month or £199 per year. The founding price for your chosen interval is protected while you remain continuously subscribed. A free trial alone does not reserve or establish founding membership. Your applicable price is confirmed before payment.”

Before this clause becomes final, settle the implementation's meaning of first-paying order and temporary reservation, how customers learn whether they qualify, whether outstanding checkout sessions prevent later actual payers from qualifying, and any no-charge holding/queue mechanism. A confirmed offer should not misdescribe a reservation-only cap as actual first-payment order. Define a clear, fair, specific failed-payment recovery period and cancellation/rejoining effect. Owner has not yet approved those details. Define whether interval changes preserve founder status; recommended wording only after approval: “Switching between monthly and annual billing without an interruption preserves your founding status at the founding price for the new interval.”

### Qualified card-free trial

“Where offered to an eligible, verified account, the trial provides fourteen days of access from the confirmed start time. No payment card is required. The trial ends automatically at the recorded expiry and does not start a paid subscription or charge you. To continue with paid membership, you must choose a billing interval, review the current purchase agreement and make a separate affirmative payment instruction. A trial does not itself establish eligibility for founding prices.”

Publish the real qualification criteria once approved. They must match the account's verified identity/explicit qualification record and not invent a universal trial entitlement. Do not collect an immediate paid-supply waiver merely to start a card-free trial unless the final legal analysis requires that distinct consent.

### Cancellation, continuity and statutory remedies

“You may request cancellation of future renewal through your account billing portal or contact support if you cannot use it. We will confirm when cancellation takes effect. Where cancellation takes effect at the end of a paid period, your access continues until the confirmed entitlement expiry. Cancelling renewal and exercising a statutory cancellation right are different actions. Nothing in these terms removes a consumer right or remedy that cannot lawfully be excluded.”

The precise cooling-off period, early-service performance request, digital-content acknowledgment and refund methodology must be completed using the final service classification and law actually in force at launch. Do not reuse the vague private-review explanation as the final statutory notice. The January 2027 DMCCA target is found in a draft instrument; current section 254 remains prospective in the checked record. See `LEGAL-REGULATORY.md` for the primary-source evidence and final commencement gate.

## Versioning and confirmation acceptance

1. Prepare the complete agreement with actual approved seller identity, exact commercial terms, feature limits, cancellation/statutory notices and contacts; obtain legal/operator approval separately from software tests.
2. Publish a new immutable version with content hash, effective/publication clocks and seller identity version. Retain older accepted text; do not edit its body or reuse its version.
3. Require the correct current version before trial or new paid checkout; preserve existing customers' access/billing management. Any early-supply choices must be separately recorded where required.
4. Confirm actual interval/price/renewal summary in payment flow and provide a durable contract/receipt copy, including supplied identity and any required supply request/acknowledgment. The browser return URL alone is never proof of payment.
5. Test missing/current/stale acceptance, replay, ownership, downloadable history, timed-out acceptance writes and real hosted storage. Local process fixtures and public page text do not prove hosted durable acceptance.

## Independent implementation observations delivered to owners

At initial review the backend had several unresolved cases: an old no-session attempt could produce an invalid Stripe expiry and retain a reservation; lapsed rejoin left the allocation ledger stale; commercial-price webhook events without cohort metadata could bypass allocation validation; reservation count did not guarantee first-100 payment order. These were sent to the implementing agent for correction. This list records the review discovery, not a claim that later source still has the defects; final acceptance must check the final revision.

Trial SQL uses the shared user lock and a unique user/email-HMAC identity record, an explicit qualification record, database-clock expiry and a single entitlement transaction. Those are useful local safeguards. Verify actual deployed role grants, email verification, secret continuity, expiry enforcement on both desktop/mobile and paid conversion after expiry. The initial account implementation hid new checkout while any entitlement was active. Following implementation-owner instruction, the isolated candidate now identifies an active card-free trial from the server entitlement plan and absence of a Stripe customer, and offers a separate affirmative paid purchase during that trial. Existing agreement/catalogue/provider-truth guards remain. No online production test was performed.
