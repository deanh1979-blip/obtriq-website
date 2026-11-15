export const pages: Record<
  string,
  { title: string; description: string; sections: [string, string][] }
> = {
  platform: {
    title: "The event is only the beginning.",
    description:
      "Connected research for US equity filings, news, catalysts and historical context.",
    sections: [
      [
        "Find the source. Follow the context.",
        "Obtriq brings Intelligence, Research, the 8-K Scanner, Titan and Calibration into a shared workspace. Source material, event interpretation and historical comparison answer different questions.",
      ],
      [
        "SEC filing intelligence",
        "Investigate disclosures and material events. A filing can describe an amendment, financing or completion rather than a new catalyst. Classification requires source review.",
      ],
      [
        "News and catalyst research",
        "Titan connects company news with research context. A retrieved or labelled item is not independently verified fact without checking its source.",
      ],
      [
        "IQ and historical research",
        "Structured comparisons help direct investigation. Similarity is not causation, and sample depth does not establish predictive reliability.",
      ],
    ],
  },
  desktop: {
    title: "Your research, in focus.",
    description:
      "A desktop workspace built around the event, the source and the questions worth asking.",
    sections: [
      [
        "Five connected perspectives",
        "Intelligence offers an event overview. Research investigates historical context. The 8-K Scanner explores disclosures. Titan follows news. Calibration inspects scoring and outcomes, subject to qualification.",
      ],
      [
        "A defined universe",
        "The repository describes an initial Core v1 universe of stocks priced from $0.50 to $25.00. This describes model scope, not a promise of complete coverage or suitability.",
      ],
      [
        "Access and availability",
        "Images show an existing interface, not a downloadable release guarantee. Confirm desktop release access and entitlement for your account with support.",
      ],
    ],
  },
  methodology: {
    title: "Evidence before conviction.",
    description:
      "Separate source material, interpretation, scoring and outcomes.",
    sections: [
      [
        "1. Capture the event",
        "Start with the disclosure or company news. Keep event time, capture time and source identity distinct. Amendments and administrative filings may differ economically from original announcements.",
      ],
      [
        "2. Establish comparable context",
        "Inspect catalyst type, economic stage and historical records. Repeated observations and mismatched stages can weaken comparisons. Match counts do not establish independent sample size.",
      ],
      [
        "3. Use IQ as a research aid",
        "IQ organises research inputs into a score. It is not an independently validated probability of success, forecast guarantee or personalised investment advice.",
      ],
      [
        "4. Wait for eligible outcomes",
        "T+1 refers here to next-trading-day outcome review, not guaranteed verification the next calendar day. The measurement window must mature, with valid market-data provenance and resolved status. Missing values must remain missing, rather than becoming zero.",
      ],
      [
        "5. Report the limits",
        "Reporting should explain cohorts, dates, exclusions and unresolved records. Historical diagnostics do not prove prospective results. Ongoing qualification is not complete audit sign-off.",
      ],
    ],
  },
  performance: {
    title: "A result needs a record.",
    description:
      "Outcome reporting should make evidence visible, including where it is incomplete.",
    sections: [
      [
        "No verified statistics published here",
        "Available evidence does not support an independently validated accuracy rate, return figure or positive trading edge. No such performance claim is made on this website.",
      ],
      [
        "Recorded is not the same as qualified",
        "Outcome tracking and reconciliation mechanisms exist. A verified label in an existing interface does not, on its own, establish independent statistical certification.",
      ],
      [
        "The reporting standard",
        "Identify the event, source and capture time. Define the observation window and maturity. Retain market-data provenance. Make missing and excluded observations visible. Define cohorts before measuring results and explain selection limits.",
      ],
      [
        "What is upcoming",
        "Qualified public reporting is planned around eligible records, transparent exclusions and reproducible evidence. No release date is committed.",
      ],
    ],
  },
  mobile: {
    title: "A considered view. A smaller screen.",
    description:
      "The Android and iOS companion is in development. No public store release is confirmed.",
    sections: [
      [
        "Android: tested in private isolation",
        "The 0.4.0 candidate passed isolated HTTPS integration and testing on a physical Samsung Android device. This qualifies the tested private configuration, not production integration or broad compatibility.",
      ],
      [
        "Shared research direction",
        "Mobile development covers research, filings, news, LIVE and account-aware access through a shared implementation. Synthetic test fixtures are not live market evidence.",
      ],
      [
        "iOS: qualification ahead",
        "Shared automated checks and exports exist. Native iOS runtime testing, signing and distribution requirements remain outstanding.",
      ],
      [
        "Before public availability",
        "Authorised production API and genuine account integration, push, store billing, mobile entitlement policy, broader devices, signing and store approval remain release gates.",
      ],
    ],
  },
  live: {
    title: "The research desk, on air.",
    description:
      "Obtriq LIVE explores a broadcast view of events, filings and research context. In development.",
    sections: [
      [
        "A shared view",
        "An OBS/YouTube broadcast frontend exists with a research focus, Titan news, recent filings, a rolling research window and activity indicators. No active public stream or schedule is confirmed.",
      ],
      [
        "Freshness must be visible",
        "Market status, update age and heartbeat indicators explain presentation state. They do not certify every record. Quote availability and movement calculations depend on upstream data.",
      ],
      [
        "Scores need context on screen, too",
        "Broadcast IQ and outcome labels require the same caution as desktop research. They must not be presented as validated probabilities or performance without supporting qualification.",
      ],
    ],
  },
  roadmap: {
    title: "The platform. And the work ahead.",
    description: "Capability availability reviewed on 15 November 2026.",
    sections: [
      [
        "Read availability precisely",
        "Existing capability means present in inspected product sources, not guaranteed public access or full qualification. Under qualification identifies implemented mechanisms still under review. Coming soon and Planned describe direction without committed release dates.",
      ],
      [
        "Access varies by release",
        "Upcoming capabilities are not a promise of inclusion in a current subscription. Confirm your actual entitlement in your account or with support.",
      ],
    ],
  },
  pricing: {
    title: "Research with a clear starting point.",
    description:
      "Membership and billing remain connected to your existing Obtriq account.",
    sections: [
      [
        "Know your access",
        "Research access varies by release and entitlement. Android, iOS, public LIVE and qualified public performance reporting are not presented as included production features.",
      ],
      [
        "Already a member?",
        "Sign in to view subscription status and use existing billing controls. This redesign does not create a second subscription or change billing arrangements. Manage or cancel through the existing billing portal.",
      ],
      [
        "Checkout governs the price",
        "The existing launch presentation advertises £10 per month. Your checkout displays the actual price, currency, tax treatment and terms before payment. Check renewal and cancellation details there.",
      ],
    ],
  },
  about: {
    title: "The question behind the headline.",
    description:
      "Obtriq is a market research platform organised around sources, catalysts and evidence.",
    sections: [
      [
        "Signal over noise.",
        "Markets produce more information than an individual can follow. Obtriq connects disclosures and news with structured research and historical context so the next question is easier to investigate.",
      ],
      [
        "A research tool with limits",
        "Obtriq does not provide personalised advice or buy/sell instructions. Evidence quality matters more than a persuasive score. Unresolved qualification must remain visible.",
      ],
      [
        "Across formats",
        "The platform encompasses desktop research, a developing mobile companion and the LIVE broadcast direction. Availability is described by capability.",
      ],
    ],
  },
};
