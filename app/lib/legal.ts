export const legalPages: Record<
  string,
  { title: string; description: string; sections: [string, string][] }
> = {
  terms: {
    title: "Terms & membership conditions",
    description: "How accounts, research access and subscriptions work.",
    sections: [
      [
        "The service",
        "Obtriq provides financial research software and educational information, including company filings, news context, catalyst classification, historical comparisons, scoring and outcome review. Capability availability is described separately; planned functionality is not a promise of a current paid entitlement.",
      ],
      [
        "Accounts and security",
        "Provide accurate account information, confirm your email where required, and keep your credentials secure. You are responsible for activity you authorise through your account. Contact hello@obtriq.com if you suspect unauthorised use. Do not share subscriptions or circumvent access controls.",
      ],
      [
        "Membership and renewal",
        "The purchase summary and Stripe checkout must show the plan, total price, currency, taxes, billing period and renewal terms before payment. Use the account billing portal to view current details and cancel renewal. These review-edition terms do not vary any existing customer price or contract.",
      ],
      [
        "Membership prices and shared access",
        "One membership covers authorised desktop and mobile use for your account, subject to the supported versions and service availability described before purchase. Standard membership is £24.99 monthly or £249 annually. Annual membership is charged annually, not in monthly instalments. The total payable amount, tax treatment and renewal details must be confirmed before payment.",
      ],
      [
        "Founding membership",
        "The first 100 paying customers are eligible for founding membership at £19.99 monthly or £199 annually. Founding prices are protected while continuously subscribed. A free trial does not itself reserve or establish founding membership. The membership service confirms eligibility and your applicable price before payment. These private review terms still require the operator to approve precise continuity, payment-recovery and interval-change rules before new sales open.",
      ],
      [
        "Qualified card-free trial",
        "Where enabled for an eligible, verified account, a trial provides fourteen days of access from the confirmed start time. No payment card is required. The trial ends automatically at the recorded expiry and does not start a paid subscription or charge you. Continued paid access requires a separate affirmative checkout and acceptance of the applicable agreement. Trial qualification and abuse checks must be confirmed before the trial is offered.",
      ],
      [
        "Cancellation and statutory rights",
        "Stopping renewal and exercising a statutory cancellation right are distinct. The cancellation and refund page explains both routes. Nothing here removes consumer rights or remedies that cannot lawfully be excluded. Immediate supply of digital content requires the applicable lawful consent and acknowledgement process; no blanket waiver is imposed by this website.",
      ],
      [
        "Permitted use and intellectual property",
        "Software, research presentation and Obtriq branding may be used only within your authorised access. Do not copy, scrape, resell, redistribute or broadcast protected content beyond your permission. Provider data may carry additional restrictions. No licence to an underlying data feed is granted merely by viewing the platform.",
      ],
      [
        "Research and data limitations",
        "Sources can be incomplete, delayed, erroneous or unavailable. Automated classification, scores, forecasts and historical comparisons have limitations. You must assess original sources and your circumstances. Historical results do not guarantee future outcomes. Read the research disclosures.",
      ],
      [
        "Fair access and changes",
        "Material misuse or security concerns may require proportionate access restrictions. Changes to a purchased service or contract require appropriate communication and must respect existing agreements and statutory rights. Roadmap content alone does not amend a subscription.",
      ],
      [
        "Support and disputes",
        "Contact hello@obtriq.com with account and subscription issues, without passwords or full card details. Tell us what happened and the outcome you seek. Applicable law, contracting identity, address and any dispute-resolution provisions require confirmation before this private review edition becomes customer terms.",
      ],
      [
        "Rights that remain protected",
        "These terms do not exclude liability or statutory remedies that cannot legally be excluded, nor mandatory protections applicable to consumers in their home jurisdiction. The financial-regulatory position of the actual service requires specialist assessment; no regulatory permission is claimed here.",
      ],
    ],
  },
  privacy: {
    title: "Privacy & your information",
    description:
      "The account and billing information used to provide Obtriq, and how to make a privacy request.",
    sections: [
      [
        "Controller and contact",
        "Obtriq is the service name. The legal controller identity and geographic address must be confirmed before this review edition is published as a complete privacy notice. For account, privacy and data requests, contact hello@obtriq.com.",
      ],
      [
        "Account information",
        "Registration collects a name, email address and password through the configured Supabase authentication service. The website uses authentication sessions and user metadata to support sign-in, recovery and account presentation. It does not intentionally collect your brokerage credentials.",
      ],
      [
        "Subscription and payment records",
        "Stripe provides hosted checkout and billing. The website does not collect card fields itself. Account systems hold subscription/customer references, plan and status information, period dates, entitlement and payment-event records needed to manage access and billing. Where a purchase agreement is recorded, the account-linked record includes the document version and content hash, acceptance timestamp and any separately chosen supply request or acknowledgement. You can download your recorded agreement copy from your account.",
      ],
      [
        "Trial qualification and transactional messages",
        "When qualified trials are enabled, eligibility records and a protected keyed identifier derived from the verified email help prevent repeated trial claims. Operational messages may include account, agreement, trial, subscription and payment information. The prepared delivery queue stores the recipient, approved message and delivery/retry state; its sender is disabled until provider and delivery checks are accepted. Final retention periods, provider details and lawful bases require approval before commercial operation. These messages are separate from optional marketing.",
      ],
      [
        "Support and security",
        "Information you send to support is used to investigate and respond to your request. Authentication and website providers can process technical information needed to operate and secure the service. Do not send passwords, private API keys or complete card details to support.",
      ],
      [
        "Purposes and legal bases",
        "Account and membership administration support delivery of requested services. Security and fraud prevention, legal recordkeeping and optional marketing need their own documented legal basis and safeguards. The operator must approve the final processing inventory and lawful-basis mapping before commercial launch; optional marketing consent is not bundled into account creation here.",
      ],
      [
        "Service providers and international transfers",
        "The observed infrastructure includes Supabase authentication/account services, Stripe billing and website hosting. Executed processor contracts, hosting regions, other recipients and international-transfer safeguards must be verified for the deployed configuration. This notice does not assume all data remains in the UK.",
      ],
      [
        "Retention and account closure",
        "Account deletion and subscription cancellation are different requests. Some records may need to be retained for legal, billing or security purposes after access ends. Exact retention periods, backup handling and deletion criteria require the operator’s documented policy; no unsupported universal retention period is asserted.",
      ],
      [
        "Your rights",
        "Depending on the applicable law and basis for processing, rights may include access, correction, erasure, restriction, objection and portability. Contact support from your registered email where possible; proportionate identity verification may be needed. If you cannot access that email, explain this so another appropriate verification route can be considered. Statutory limits and extensions can apply. Account settings provide a copy of selected account records and a route to request deletion.",
      ],
      [
        "Cookies and optional tracking",
        "Necessary session storage supports account access. This implementation does not activate optional advertising or analytics. The cookies page describes current controls. Any additional tracking must be assessed and, where required, receive consent before activation.",
      ],
      [
        "Complaints and questions",
        "You may raise concerns with Obtriq and, where UK data-protection law applies, complain to the Information Commissioner’s Office. Visit ico.org.uk for current guidance and contact information. No account decision or privacy complaint is automatically resolved by a research score.",
      ],
    ],
  },
  cancellation: {
    title: "Cancellation & refunds",
    description:
      "Manage renewal, understand your rights, and contact support about a payment.",
    sections: [
      [
        "Cancel future renewal",
        "Sign in to your account and open Manage subscription & invoices. The existing Stripe portal provides subscription management when available. Review the effective cancellation date and confirmation before finishing. If you cannot access it, email hello@obtriq.com from your registered address.",
      ],
      [
        "Access after cancellation",
        "Where cancellation is scheduled at the end of a paid period, the billing record shows its effective date. Research access depends on a valid entitlement and its expiry. An account page must not promise access beyond the authoritative service record.",
      ],
      [
        "Initial statutory cancellation",
        "Applicable consumer law can provide an initial cancellation period. The rules can differ between services and digital content, especially where supply starts immediately at your express request. Do not assume that opening the software automatically removes a cancellation right. Any required consent, acknowledgement and durable confirmation must be provided lawfully.",
      ],
      [
        "Refund and service issues",
        "If you believe a payment was incorrect, duplicated, unauthorised or relates to a service that did not meet applicable requirements, contact support promptly. Include the account email, payment date and a short explanation. Do not include full card details. This website does not impose a blanket no-refunds rule or remove statutory remedies.",
      ],
      [
        "Make a cancellation or refund request",
        "Use the account portal for renewal cancellation. For a statutory cancellation or refund request, email hello@obtriq.com with the subject “Obtriq cancellation or refund request”, identifying your account and request. If you want, use: “I wish to cancel my Obtriq contract. My account email is …, the subscription began on …, and today’s date is …”.",
      ],
      [
        "Before new commercial sales",
        "The operator must confirm the final plan, refund policy, service/digital-content classification, immediate-access consent and customer confirmation process. These private review pages do not retrospectively change existing customer agreements. Upcoming UK subscription rules must be checked against actual commencement at launch.",
      ],
    ],
  },
  "risk-disclaimer": {
    title: "Research, risk & data disclosures",
    description:
      "Understand what scores, predictions, market data and historical outcomes can — and cannot — establish.",
    sections: [
      [
        "Research outputs are not guarantees",
        "Obtriq presents market research and education. IQ, ranked opportunities, predicted moves, historical patterns and confidence labels can be wrong. They do not establish a validated probability, a guaranteed return or suitability for a particular person. You may lose capital when investing or trading.",
      ],
      [
        "Source and interpretation",
        "A company filing records an issuer’s disclosure. It is not independent verification of every underlying assertion. Source-linked news can be delayed, incomplete or corrected. Automated classification and summaries should be checked against original material.",
      ],
      [
        "Historical and predicted outcomes",
        "Similarity does not establish causation. Repeated observations, small samples, missing data, retrospective selection and changing market conditions can affect comparisons. There is no independently validated trading-edge claim on this website. Synthetic examples are illustrations, not research results.",
      ],
      [
        "T+1 and verification",
        "Next-trading-day review requires the appropriate mature session and valid market-data provenance. A verified label in a record or screenshot does not automatically establish independent statistical certification. Pending, excluded and incomplete outcomes require separate treatment.",
      ],
      [
        "Market-data and news rights",
        "Content and data remain subject to applicable publisher, exchange and provider terms. Access does not give unrestricted copying, resale, public display or broadcasting rights. Databento integration does not imply endorsement or settle redistribution permissions. Public LIVE, website examples and mobile display require their applicable rights.",
      ],
      [
        "Regulatory position",
        "This website does not claim FCA authorisation, permission, exemption or universal Financial Ombudsman Service or FSCS coverage. Describing a service as research, or stating that it is not personalised advice, does not itself settle its regulatory treatment. The actual rankings, predictions and public communications require specialist perimeter and financial-promotion assessment before commercial release.",
      ],
      [
        "Your decisions",
        "Assess original sources, costs, liquidity, volatility and your own circumstances. Seek an appropriately qualified adviser if needed. Obtriq does not execute trades, hold investment funds or request broker credentials through this website.",
      ],
    ],
  },
};
