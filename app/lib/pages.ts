export const pages: Record<
  string,
  { title: string; description: string; sections: [string, string, string][] }
> = {
  platform: {
    title: "The event. The context. The research.",
    description:
      "Connect company disclosures and news with structured investigation, historical comparisons and outcome review.",
    sections: [
      [
        "filings",
        "SEC filings & company news",
        "Investigate original company disclosures in the 8-K Scanner and source-linked news through Titan. Separate the issuer’s statement from automated interpretation. A financing, amendment or completion may mean something different from a first announcement.",
      ],
      [
        "classification",
        "Catalyst identification & classification",
        "Organise the event by type, timing and economic stage. Classification helps structure research; ambiguous or incomplete source evidence still needs investigation.",
      ],
      [
        "history",
        "Historical learning & patterns",
        "Explore recorded events and comparisons to understand previous market behaviour. Repeated tickers, different event stages, limited samples and missing data can weaken a match. Historical similarity is not causation.",
      ],
      [
        "opportunities",
        "IQ & ranked research opportunities",
        "The research engine scores and ranks opportunities for investigation. Predictions, confidence labels and expected moves are research outputs subject to model and data limitations; they are not independently validated probabilities or personalised recommendations.",
      ],
    ],
  },
  desktop: {
    title: "The full research workspace.",
    description:
      "A focused environment for investigating market events, company context and the historical record.",
    sections: [
      [
        "workspace",
        "Five connected perspectives",
        "Intelligence surfaces research opportunities. Research connects recorded catalysts and outcomes. The 8-K Scanner investigates company disclosures. Titan follows news. Calibration inspects scoring and outcome context.",
      ],
      [
        "universe",
        "A defined research universe",
        "The initial Core v1 model scope is US equities priced from $0.50 to $25.00. Coverage, source availability and account entitlement affect what can be displayed. Model scope is not a guarantee of suitability or complete market coverage.",
      ],
      [
        "access",
        "Your account. Your access.",
        "The existing Supabase account and server-side entitlement determine access. A website display or successful payment return page does not itself grant research access. Check your current membership and release access in your account.",
      ],
    ],
  },
  methodology: {
    title: "Research that keeps its evidence in view.",
    description:
      "Source material, scoring, historical comparisons and outcome verification are different stages of the investigation.",
    sections: [
      [
        "source",
        "Start with the source",
        "Identify the original disclosure or company announcement. Keep event time, source publication time and capture time distinct. Verify what was actually stated, including conditions and economic stage.",
      ],
      [
        "scoring",
        "Understand the research score",
        "IQ combines research inputs to organise investigation and ranking. A high score does not prove a reliable forecast. Sample counts may include related observations; confidence labels are not independently calibrated probabilities.",
      ],
      [
        "matching",
        "Investigate historical comparisons",
        "Check event comparability, economic stage, timing and repeated observations. Be cautious when cohorts are small, incomplete or selected retrospectively. Recorded averages do not establish an investable strategy.",
      ],
      [
        "verification",
        "Measure after maturity",
        "T+1 refers to next-trading-day outcome review, subject to trading sessions, complete data and authoritative provenance. A scheduler timestamp is not proof of a qualified market outcome. Missing and unresolved observations must remain visible.",
      ],
      [
        "limits",
        "Keep qualification separate",
        "Local tests can establish a mechanism without establishing prospective predictive accuracy. Audit, semantic qualification, source reconciliation and financial performance are separate evidence questions.",
      ],
    ],
  },
  performance: {
    title: "An outcome needs more than a label.",
    description:
      "Understand the distinction between a recorded result, reconciled market data and a qualified performance claim.",
    sections: [
      [
        "standard",
        "No verified return statistics published here",
        "This website does not publish an independently validated win rate, investment return or positive trading-edge figure. Existing interface scores and observations must not be read as certified performance.",
      ],
      [
        "reconciliation",
        "Databento market-data reconciliation",
        "The research workflow includes Databento-based market-data reconciliation. Coverage, session mapping, record provenance and the eligibility of each observation matter. API integration alone is neither provider endorsement nor a public redistribution licence.",
      ],
      [
        "tplusone",
        "T+1 outcome review",
        "A next-trading-day measurement must use the correct completed session and valid market observations. Pending, missing, invalid and excluded outcomes should not silently become successful, failed or zero-return records.",
      ],
      [
        "cohort",
        "What a defensible report must explain",
        "Identify the original cohort and capture time, measurement horizon, data source, exclusions, unresolved cases and calculation method. Distinguish retrospective diagnostics from prospective validation. Public qualified reporting remains under review.",
      ],
    ],
  },
  mobile: {
    title: "Your research. A companion view.",
    description:
      "Obtriq mobile extends the research workflow to Android and iOS, with release scope stated explicitly.",
    sections: [
      [
        "android",
        "Android: private genuine integration tested",
        "The current 0.7.0 private Android candidate has bounded physical Samsung and emulator evidence for genuine cloud integration and ranked opportunities. This is private qualification, not a public store release or a guarantee across all devices.",
      ],
      [
        "ios",
        "iOS: simulator evidence, further qualification",
        "Earlier native iOS simulator testing exists. Current-version native execution and full iPhone/device qualification remain outstanding. Shared exports or automated tests do not substitute for that release evidence.",
      ],
      [
        "release",
        "What remains before public release",
        "Store distribution, live purchases, push delivery, watchlist account sync and full LIVE integration are not commercially accepted. Supported features and entitlement must be confirmed for each approved release.",
      ],
    ],
  },
  live: {
    title: "Obtriq LIVE. The research view, broadcast.",
    description:
      "A dedicated broadcast presentation for market events, company news and research context.",
    sections: [
      [
        "format",
        "Designed for a shared view",
        "The broadcast frontend provides a current research focus, SEC filing context, Titan coverage, a rolling research window and market/activity indicators for OBS-style presentation.",
      ],
      [
        "freshness",
        "A visible record of freshness",
        "Update age, market status and heartbeat describe presentation state. They cannot independently certify each upstream record. Public quote, news and derived-data display also depend on the applicable licences.",
      ],
      [
        "availability",
        "Public availability",
        "No active public stream or schedule is confirmed here. Public broadcasting and its data permissions remain release gates. This website does not present an embedded stream as if it were live.",
      ],
    ],
  },
  roadmap: {
    title: "Capability by capability.",
    description:
      "The current platform and the remaining work, reviewed on 28 November 2026.",
    sections: [
      [
        "meaning",
        "Read status precisely",
        "Existing software means present in the inspected implementation, not a guarantee that every account or distribution channel has access. Private qualification records apply to their stated versions and environments. In development and planned features have no invented release dates.",
      ],
    ],
  },
  pricing: {
    title: "One account. A clear membership.",
    description:
      "Review the research platform, confirm your access, and manage your subscription through the existing billing service.",
    sections: [
      [
        "included",
        "Know what you are buying",
        "Membership is access to the eligible research software and services described at checkout and in your account. Roadmap items, mobile store distribution, a public LIVE stream and validated performance reporting are not promised as available subscription benefits.",
      ],
      [
        "billing",
        "Secure checkout. Existing billing.",
        "Stripe handles hosted payments and subscription billing. The actual price, currency, taxes, renewal and cancellation terms must be displayed before payment. Existing customer arrangements are not changed by this redesign.",
      ],
      [
        "manage",
        "Control your subscription",
        "Use your account billing portal to review invoices, change payment details and cancel renewal. Cancellation and statutory refund rights are different; read the cancellation information before purchase.",
      ],
    ],
  },
  about: {
    title: "A disciplined view of market events.",
    description:
      "Obtriq connects company disclosures, news catalysts and historical market research.",
    sections: [
      [
        "purpose",
        "Signal over noise.",
        "The purpose is practical: make an event easier to investigate, preserve its context and review what followed. The platform brings ingestion, classification, historical comparison and outcome mechanisms into a connected research workflow.",
      ],
      [
        "principles",
        "Evidence first",
        "Original source material should remain distinguishable from an automated interpretation. A useful comparison needs context. A result requires mature data and valid provenance. These principles guide both the software and how it is presented.",
      ],
      [
        "independence",
        "Clear boundaries",
        "No broker connection or trading execution is offered by this website. Research and forecasts carry limits. Regulatory and data-licensing questions require assessment of actual functionality, not reliance on a disclaimer.",
      ],
    ],
  },
};
