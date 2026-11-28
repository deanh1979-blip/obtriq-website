# Pricing Assessment recovery record

Source chat: **Obtriq Pricing Assessment** (`6b0ada27-7c80-83eb-8682-4ff838ea3dc5`), retrieved 28 November 2026. Its historical instructions are evidence of prior scope; the current owner's instructions and confirmed decisions control this programme.

Authoritative live register: `C:/Users/Dean/Documents/ChatGPT/Obtriq — Audit & Remediation/COMMERCIAL-LAUNCH-READINESS-REGISTER.md`. Do not create another competing register.

Recovered local valuation: `C:/Users/Dean/Documents/ChatGPT/Obtriq — Audit & Remediation/commercial-valuation-pricing-report.md` (duplicate in Downloads). Latest register recovered locally. Repository diagnosis, retained-learning findings and launch instructions recovered directly from the chat below. All five requested items are accessible; no transfer is required.

## Prior session diagnosis and retention findings

## Write-access diagnosis

This is a **managed session permission boundary**, not an incorrect working directory or missing Windows file permission.

- The current session is running as `DESKTOP-1HJKC06\CodexSandboxOffline`; the Obtriq repositories are owned by `DESKTOP-1HJKC06\Dean`.
- The session’s writable roots include this audit workspace and temporary paths. `C:\workspace` is also listed, but it does not exist. `C:\Obtriq` is outside the writable roots.
- Windows ACLs on the repositories do allow modification. The sandbox still blocks writes outside its approved roots.
- Git separately reports “dubious ownership” because its process identity differs from the repository owner.
- I found no repository-level Codex configuration that explains or can fix this. I did not change ACLs, Git’s global trust settings, or repository files.

## Steps to restore the existing workflow

1. Reopen this work in the local Codex development arrangement that has access to Obtriq.
2. Select the relevant **existing isolated worktree** under `C:\Obtriq\workspaces` and have the host authorize that specific path as writable. Don’t use the heavily modified production checkout as the work area.
3. Run the session as `DESKTOP-1HJKC06\Dean`, where possible, so Git recognizes the repository owner.
4. Verify with `whoami` and `git -C <selected-worktree> status --short --branch`. Then confirm that the host has granted writes to that worktree before implementation begins.

The current session cannot grant itself those rights. There’s no need to broaden NTFS permissions or add a persistent global Git trust exception. If the local Codex host cannot authorize a worktree for this task, its workspace/session owner will need to reopen it with that writable scope.

## Work that continued safely

Read-only source inspection found that prediction snapshots are appended to `prediction_history.json` and used to rebuild a separate calibration model; those functions show no pruning. Catalyst outcomes have an explicit archive-and-clear route that first writes a JSON backup. This confirms the intended persistence mechanism in the inspected source, but I have not yet matched it to the deployed commit or verified an operational restore.

Hosted staging acceptance also remains blocked: the Supabase project I inspected is production, so it was not used for tests. The register now records the access diagnosis, retained-learning findings and remaining verification gates.

[Open the updated launch-readiness register](https://chatgpt.com/library?file_id=libfile_f0c1670ed8308191b519fd41c2dec6c2&account_id=personal)

No production services, research operations, live Stripe configuration or customer data were changed. Repository implementation and acceptance cannot proceed in this session until the host authorizes an Obtriq worktree for writing.

## Recovered complete commercial launch instructions



## My request:
# OBTRIQ — COMPLETE COMMERCIAL LAUNCH READINESS

The website design and site-wide redevelopment are accepted. Freeze the approved visual direction.



We are now moving towards full commercial launch readiness, with an anticipated launch in approximately six weeks, subject to operational performance and final acceptance.

## 1. Business identity

For the time being, prepare Obtriq on the basis that I will operate as a UK sole trader under the Obtriq trading name, using my home address as the business address.



I may establish Obtriq Ltd before accepting paying customers.



Ensure that the legal entity, business address, merchant identity and associated legal information can be changed centrally without requiring widespread redevelopment.



Request my exact personal and address details when genuinely required. Do not publish them without my approval.

## 2. Subscription pricing

The following pricing strategy is accepted:

| Membership | Monthly | Annual |
| ---------- | ------- | ------ |
| Standard   | £24.99  | £249   |
| Founding   | £19.99  | £199   |

The intended commercial structure is:

- One membership covering desktop and mobile.
- Founding membership limited to the first 100 paying customers.
- Founding prices protected while membership remains continuously active, subject to clearly defined contractual terms.
- Fourteen-day free trial without a payment card, subject to operational and abuse-control qualification.
- No permanent full-access free membership.
- Free public broadcast and research samples where operationally qualified and commercially permitted.

Prepare and test the necessary pricing, entitlement, subscription and founding-member mechanisms.



Preserve existing customer arrangements and Stripe infrastructure. Do not change existing live prices or subscriptions without separate approval.

## 3. Legal and contractual completion

Complete the existing legal and customer agreement implementation.



Investigate and address all applicable requirements, including:

- Terms and conditions.
- Subscription agreements.
- Privacy policy.
- Cookie policy.
- Cancellation and refund policies.
- UK consumer protection requirements.
- Digital content and ongoing digital service supply requirements.
- Contract acceptance and durable records.
- Transactional contract confirmation.
- Data retention and deletion.
- UK GDPR and ICO obligations.
- VAT and international digital subscription taxation.
- Applicable subscription legislation at the anticipated launch date.

Recover relevant information from the existing software, website and infrastructure.



Distinguish technical implementation, factual business decisions and matters requiring specialist legal approval.

## 4. Stripe and Supabase acceptance

Complete genuine deployed staging qualification using authorised isolated environments.



Test the complete customer lifecycle:

- Registration and email verification.
- Free trial activation and expiry.
- Monthly and annual subscriptions.
- Founding membership allocation and price protection.
- Successful and failed payments.
- Webhook delivery and recovery.
- Entitlement activation.
- Desktop and mobile authentication.
- Renewals.
- Cancellation.
- Refunds.
- Subscription expiry.
- Resubscription.
- Billing portal.
- Duplicate-payment prevention.
- Cross-account access prevention.
- Secure software downloads.

Do not substitute synthetic tests for genuine hosted end-to-end acceptance.



Protect all live operational services, existing customer arrangements and production data.

## 5. Transactional emails

Complete and qualify the email infrastructure.



Include registration confirmation, password recovery, welcome emails, trial expiry, subscription confirmation, customer contract copies, payment receipts, failed-payment notifications, cancellation confirmation and support communications.



Investigate existing email infrastructure before introducing additional providers.



Prioritise reliable, professional delivery with minimal recurring costs.



Configure and verify relevant sender authentication, including SPF, DKIM and DMARC where applicable.



Separate transactional communications from marketing consent and mailing-list infrastructure.

## 6. Software signing and distribution

Establish the lowest-cost credible approach to secure commercial software distribution.



Investigate:

- Windows desktop code signing.
- Installer signing.
- Windows SmartScreen implications.
- Secure and entitlement-controlled downloads.
- Software integrity verification.
- Automatic updates.
- Android signing and distribution.
- Mobile access under the existing membership system.

Identify actual costs and any mandatory identity verification requirements.



Complete everything possible without purchasing certificates or services. Request approval before incurring expenditure.

## 7. Commercial data licensing

Establish the actual commercial licensing position for every external data source used by Obtriq.



Prioritise:

- MarketNewsAPI.
- Databento.
- SEC EDGAR.
- Press release sources.
- Any additional external data sources identified within the current software.

Inspect precisely what Obtriq acquires, processes, stores, displays and distributes.



Distinguish between:

- Original source content.
- Extracted factual information.
- Internal analytical processing.
- Derived classifications and scores.
- Historical learning.
- Calculated market outcomes.
- Customer-facing research.
- Public broadcasts and marketing content.

Do not assume either that a commercial redistribution licence is automatically required for every derived output or that derived outputs are automatically exempt.



Identify the relevant contractual terms, permissions, restrictions, commercial costs and potential lower-cost compliant alternatives.



Prepare any necessary provider enquiries for my approval.

## 8. Regulatory assessment

Conduct a detailed UK regulatory perimeter assessment of Obtriq's actual functionality.



Assess:

- Financial research and information provision.
- Algorithmic stock rankings.
- IQ scoring.
- Predicted opportunities.
- Historical performance reporting.
- Investment recommendations.
- Regulated investment advice.
- Financial promotion restrictions.
- Public broadcasts.
- Social media marketing.
- Affiliate marketing.
- International customer availability.

Use current authoritative regulatory sources.



Determine which obligations may apply to the actual product rather than relying on generic disclaimers.



Identify any matters requiring professional regulatory or legal advice. Do not claim regulatory clearance unless adequately established.

## 9. Operating costs

Establish actual current operating costs and a realistic minimum-cost commercial operating model.



Inspect existing hosting, database, authentication, data acquisition, email and distribution arrangements.



Replace speculative estimates with verified costs wherever possible.



Avoid unnecessary subscriptions, duplicate infrastructure and premature scaling expenditure.

## 10. Production readiness

Prepare a complete deployment and rollback package.



Perform independent technical, security, functional and commercial-readiness reviews.



Maintain a persistent launch-readiness register recording:

- Completed requirements.
- Verified acceptance evidence.
- Outstanding requirements.
- External dependencies.
- Actual costs.
- Decisions requiring my approval.
- Genuine launch blockers.

Proceed autonomously with all authorised research, development, isolated staging and testing.



Do not stop the entire programme because one individual task requires my intervention. Continue with all independent workstreams.



Consolidate genuine questions and approval requests wherever possible.



Do not interrupt the operational Obtriq research engines or their accumulation of historical learning and reconciled outcomes.



Do not incur expenditure, publish personal information, enter external contracts, accept real customer payments or deploy to production without my explicit approval.



The objective is a fully qualified commercial product, not another partial implementation or planning exercise.

