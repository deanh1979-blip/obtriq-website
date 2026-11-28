# Obtriq commercial legal research and factual inventory

Independent research, 28 November 2026. Scope: public production pages, original local website source, selected account/billing implementation and official UK/provider materials. No production mutation, account creation, payment, legal acceptance or legal certification was performed. This is an implementation and review brief; it cannot substitute for the missing trader facts or a specialist perimeter/licensing opinion.

## 1. Authoritative starting point and actual findings

Direct HTTPS GET requests succeeded against the production website on 28 November 2026. The web browsing tool could not retrieve the domain, so a read-only HTTP fetch extracted rendered text. No downloaded production page was saved or altered.

| Production route | Observed content |
| --- | --- |
| `/terms` | Short placeholder stating full terms will be published before public launch. |
| `/privacy` | Short placeholder saying collection, use and privacy contact information will be explained. |
| `/risk-disclaimer` | One paragraph: research/education, no investment advice, recommendations or buy/sell signals. |
| `/contact` | `hello@obtriq.com` for early access, support and general questions. |
| `/cookies` | HTTP 404. |
| `/refunds` | HTTP 404. |

Original local source at `C:/Users/Dean/obtriq-website` matches those legal placeholders. No authoritative trader/controller legal name, geographic address, company number, VAT registration, regulatory permission or ICO registration was established. A broad documentation search mostly returned unrelated issuer disclosures and is not evidence of Obtriq corporate identity. Do not infer the operator is a limited company or publish the computer owner's name/address.

### Established technical facts relevant to notices

- Original registration collects name, email and password through Supabase, stores `full_name` in user metadata, and requests email confirmation. Do not say Obtriq stores plaintext passwords.
- Supabase server/proxy helpers read and refresh authentication cookies. Cookie names, durations and storage settings must be measured in the deployed configuration before publishing a specific inventory.
- Stripe checkout uses subscription mode, user ID/reference metadata and customer email, an existing configured price ID, success/cancel account URLs and hosted customer portal. The website does not itself collect payment card fields in the inspected source.
- Backend storage includes subscription/customer identifiers, plan/status/period dates, entitlements and Stripe event IDs. Exact processor contracts, service regions, transfers, backup behaviour and retention schedules were not established.
- No Google Analytics/tag manager, advertising pixel, PostHog, Clarity or similar optional tracking implementation was found in the inspected original `app`, `lib` or Next config. This does not certify host/CDN logging or third-party checkout behaviour.
- Contact email is the only established public support/privacy address. No response-time SLA or monitored deletion workflow was evidenced.

## 2. Proposed legal information architecture

Use a unified legal hub linking terms, privacy, cookies/preferences, subscription/cancellation/refunds, research/data disclosures and account/data requests. Pages should be accessible without login, printable and dated/versioned. Do not make preview visitors accept unfinished documents. Do not replace a missing factual identity with a fictional one or hide an incomplete contract behind a disclaimer.

### Terms: content that can be drafted now

1. Define Obtriq as the trading/service name; the legal contracting operator and geographic address remain a required owner fact.
2. Describe source-led market research, software/account access and per-feature availability. State that future roadmap items are not automatically purchased deliverables.
3. Explain accurate account details, credential security, authorised personal use, reporting suspected compromise and reasonable support contact.
4. Specify the actual plan, billing frequency, renewal mechanism, current total price/taxes, contract duration and cancellation route from authoritative checkout configuration; avoid silently changing existing customer prices.
5. Limit software/content rights to the purchased entitlement; prohibit credential sharing, unlawful misuse, circumventing access limits and unauthorised market-data redistribution. Preserve rights customers cannot lawfully waive.
6. Explain dependencies, freshness/coverage limitations and handling interruptions without an absolute exclusion of all liability or statutory remedies.
7. Explain suspension/termination for material misuse, notice and a fair opportunity to resolve issues where appropriate. Do not introduce arbitrary immediate forfeiture of prepaid access.
8. Preserve consumer statutory rights, fraud/negligence liabilities that cannot be excluded, and mandatory rights of customers in their home jurisdiction. Governing law/jurisdiction must follow the actual trader and professional review, not an assumed UK location.
9. Date/version changes and notify material contractual changes with a fair exit route. Do not purport to apply new terms retrospectively without a lawful basis.

### Privacy: fillable factual matrix, not invented assertions

Prepare a processing table covering account/authentication, subscription/entitlement administration, payment records, security/logging, support and data-rights requests. For each, confirm categories, purpose, legal basis, recipients, retention and transfer safeguards. Candidate bases are contract for requested account/service delivery, legal obligation where an identified recordkeeping duty applies, documented legitimate interests for proportionate security, and consent for genuinely optional marketing/tracking. These are proposed mappings, not verified legal-basis decisions.

The notice must identify the actual controller, contact, relevant recipients/processors, overseas transfers and safeguards, retention periods or meaningful criteria, relevant rights, complaint route to the ICO, consequences of not providing necessary data and any significant automated decisions. UK rights can include access, correction, erasure, restriction, objection and portability depending on the processing basis. Do not claim absolute deletion or a fixed six-year schedule without evidence. Explain that legally necessary billing/fraud records may be retained after account closure, with the actual basis and schedule.

For an evidence-based interim description: “Account and subscription information is used to provide access and manage membership. Authentication and hosted billing are supplied through the configured service providers. Contact hello@obtriq.com to ask about your information or request access, correction or deletion.” This can describe the observed workflow but is not a complete compliant privacy notice while controller/retention/transfer facts are missing.

### Cookies and preferences

Describe necessary authentication/security storage separately from optional analytics/marketing. State the actual current absence of optional tracking only after checking the final build/network requests. An essential-only implementation does not need a fake choice pretending to control non-existent analytics. If optional storage is added, block it until applicable consent (unless a genuinely applicable statutory exception is documented), provide an equally clear refusal route and withdrawal/preferences control. Treat web storage and similar technologies, not just cookies, as in scope. Do not call all “helpful” cookies necessary.

### Cancellation/refunds: recommended clear content

- Distinguish stopping future renewal from exercising a statutory withdrawal/refund right. Account deletion is a third action; it must not silently leave customers billed.
- Explain the actual Stripe portal route and email fallback. Confirm whether cancellation is at period end and whether access continues until that date before making a categorical promise.
- Explain that cancelling renewal does not, by itself, determine whether a refund is due. Statutory rights take priority over discretionary policy.
- Under the current Consumer Contracts framework, service and digital-content distance contracts commonly have an initial 14-day cancellation period. Exact treatment depends on classification and the actual request/consent/confirmation workflow. Do not use a blanket “all payments non-refundable” clause.
- Immediate digital-content supply can lose withdrawal rights only if the required express consent, acknowledgement and durable confirmation conditions are met. Ongoing services have a different early-performance/proportionate-payment analysis. A prechecked box or generic acceptance of terms is not adequate evidence for the digital-content waiver.
- Include a simple cancellation form: name, account email, subscription/order identifier, contract date, clear statement of cancellation, date, and signature only if submitted on paper. Provide a save/print version. No demand for card data or excessive identity documents.
- Refund handling and confirmation should use the actual payment route and record the decision/reason. Do not promise a voluntary refund window or response SLA not approved and operationally supported.

### Research/data disclosures

Explain research purpose, data latency/coverage/corrections, model and historical-selection limitations, synthetic/historical example labels, distinction between IQ score and probability, and the precise meaning/qualification of T+1. No trading edge, accuracy, guaranteed return or complete audit sign-off is established. Public issuer filings are issuer disclosures, not independent verification of every claim. Do not imply Databento endorses Obtriq or that paying a data API bill grants public redistribution rights.

## 3. Specific official research and implementation implications

### UK online selling and initial cancellation

GOV.UK requires clear pre-contract information, reproducible terms, accurate total pricing and timely durable contract confirmation. Digital-content early-supply rules need explicit customer acknowledgement. Classification of a software-plus-research subscription should be reviewed before designing waiver language. Sources: [online selling](https://www.gov.uk/online-and-distance-selling-for-businesses/online-selling), [distance selling](https://www.gov.uk/online-and-distance-selling-for-businesses), [Consumer Contracts Regulations Part 3](https://www.legislation.gov.uk/uksi/2013/3134/part/3).

### New subscription regime: not assumed in force

Official October 2026 guidance describes the new subscription regime and a January 2027 start. However, the legislation source currently labels the 2026 implementing regulations as draft, not made, and the inspected DMCCA subscription provisions are prospective. Treat upcoming reminder/cooling-off/easy-exit requirements as a readiness workstream; verify final commencement against the intended launch date rather than saying they already apply. Sources: [government guidance collection](https://www.gov.uk/government/publications/subscription-contracts), [draft regulations status](https://www.legislation.gov.uk/ukdsi/2026/9780348287912/introduction), [prospective section 254](https://www.legislation.gov.uk/ukpga/2024/13/section/254/2026-09-30?timeline=false). This distinction matters more than a generic “UK-compliant” label.

### GDPR transparency and rights

ICO guidance requires controller identity and a documented information-flow inventory before notice drafting. Missing provider regions/contracts and retention facts cannot be replaced with confident boilerplate. Rights request handling generally has a one-calendar-month response framework with lawful qualifications, not automatic immediate universal erasure. Sources: [privacy information content](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/), [drafting guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/how-should-we-draft-our-privacy-information/), [erasure](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-erasure/). Some ICO guidance is marked under review following the Data (Use and Access) Act; recheck at launch.

### PECR

PECR concerns browser/device storage and access including web storage, scripts and tags. Prior consent is needed unless a particular exception applies. Necessary login storage should still be explained. Optional technologies should be inventoried and controlled before activation. Sources: [storage/access scope](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-storage-and-access-technologies/), [compliance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-comply-with-the-pecr-rules/).

### FCA perimeter and financial promotions

A disclaimer and absence of personalised suitability questioning do not settle the issue. FCA guidance distinguishes information from advice by context and warns that public investment research/recommendations can still fall within regulated advising for some operators. Paid rankings of named securities, directional opportunities/predictions, “avoid” verdicts, expected moves and LIVE presentation merit a qualified perimeter review of the actual product and marketing. Do not state “FCA authorised”, “unregulated therefore exempt” or universal FOS/FSCS coverage. A commercial website can also be a financial promotion depending on its inducement/content. Sources: [PERG 13, especially Q20](https://handbook.fca.org.uk/handbook/perg13), [PERG 8.24](https://handbook.fca.org.uk/handbook/perg8/perg8s25), [FCA promotions](https://www.fca.org.uk/firms/financial-promotions-adverts/approving-financial-promotions). No regulatory conclusion about Obtriq is issued here.

### Market-data licensing

Databento distinguishes its service terms from original publisher restrictions; redistribution rights depend on dataset and agreements. Its published terms do not establish the scope of Obtriq's executed licences. Obtain the actual dataset, commercial-use, display/non-display, derived-data, delayed/public redistribution, attribution and broadcast permissions for each planned surface. A 24-hour delay is not a universal licence substitute. Sources: [Databento terms](https://databento.com/legal/terms-of-use), [pricing licensing FAQ](https://databento.com/pricing/), [live licensing guide](https://databento.com/docs/portal/live-data). Do not publish restricted raw data or a branded partnership badge based solely on API integration.

## 4. Genuine launch blockers requiring facts or specialist authority

1. Trader/controller legal identity and geographic service address; registration/VAT details if applicable, actual trading jurisdiction and target markets. Source is the owner/authoritative business records, not inference from a folder name.
2. Contract and privacy processing inventory: approved provider contracts/regions, international-transfer safeguards, retention/deletion/backup policy and operational rights-request owner.
3. Authoritative plan price/tax and cancellation/refund policy; classification of the supplied service/content and lawful immediate-access workflow. Verify durable confirmations and actual cancellation/renewal messaging.
4. Specialist UK financial-regulatory perimeter/financial-promotion assessment of the actual paid rankings, predictions, advice-like verdicts, LIVE and marketing. International distribution may add jurisdiction-specific questions.
5. Actual market-data and news content rights, including website screenshots, public performance tables and broadcast/mobile redistribution.
6. Evidence that support, refund, privacy and deletion requests are received and processed; an email link alone does not prove an operational response process.

These are concrete external inputs. They do not prevent writing coherent draft legal pages, an accurate disclosure centre, necessary-only cookie controls, a cancellation form and tested request UI. They do prevent honestly describing the whole commercial website as legally cleared/production-ready. The parent implementation should surface an explicit private launch checklist rather than publish invented facts or call unresolved items complete.
