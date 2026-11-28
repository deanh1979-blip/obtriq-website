export const pages: Record<
  string,
  { title: string; description: string; sections: [string, string, string][] }
> = {
  platform: {
    title: "From events to opportunity.",
    description:
      "Connect SEC filings, company news and market context in a focused research workflow — from the original announcement to what happened next.",
    sections: [
      [
        "filings",
        "SEC filings & company news",
        "Investigate original company disclosures in the 8-K Scanner and source-linked news through Titan. Keep the issuer’s statement in view while exploring the event. Distinguish a first announcement from a financing, amendment or completion.",
      ],
      [
        "classification",
        "Catalyst identification & classification",
        "Organise company events by type, timing and economic stage. Classification turns a stream of announcements into a research structure, while preserving the questions that ambiguous or incomplete evidence leaves open.",
      ],
      [
        "history",
        "Historical learning & patterns",
        "Explore recorded events and relevant comparisons to investigate previous market behaviour. Look beyond a similar headline: event stage, sample depth, repeated tickers and missing data all affect the usefulness of a match. Historical similarity is not causation.",
      ],
      [
        "opportunities",
        "IQ & ranked research opportunities",
        "Bring IQ scores, historical matches and ranked opportunities into the investigation. The engine helps prioritise research; predictions, confidence labels and expected moves remain subject to model and data limitations. They are not independently validated probabilities or personalised recommendations.",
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
        "A focused research universe",
        "Explore US equity events within the universe and filters supported by the selected research version. Coverage, source availability, session timing and account access affect the records displayed. No claim of complete market coverage is made.",
      ],
      [
        "access",
        "Your account. Your access.",
        "Sign in with your Obtriq account to check your membership and approved release access. Access is confirmed by the account service, so the software and website work from the same membership record.",
      ],
    ],
  },
  methodology: {
    title: "Intelligence, with its evidence in view.",
    description:
      "A structured path from original source to research score, historical comparison and outcome review. Understand what each stage can tell you — and what it cannot.",
    sections: [
      [
        "source",
        "Start with the source",
        "Identify the original disclosure or company announcement. Keep event time, source publication time and capture time distinct. Verify what was actually stated, including conditions and economic stage.",
      ],
      [
        "scoring",
        "Understand the research score",
        "IQ brings research inputs together to organise investigation and ranking. Read the score alongside its historical matches, sample depth and evidence quality. A high score is not proof of a reliable forecast, and confidence labels are not independently calibrated probabilities.",
      ],
      [
        "matching",
        "Investigate historical comparisons",
        "Check event comparability, economic stage, timing and repeated observations. Be cautious when cohorts are small, incomplete or selected retrospectively. Recorded averages do not establish an investable strategy.",
      ],
      [
        "verification",
        "Measure after maturity",
        "T+1 refers to next-trading-day outcome review. The correct completed trading session, sufficient market observations and valid source provenance are required. Pending, missing and unresolved observations remain distinct from measured outcomes.",
      ],
      [
        "limits",
        "Know the limits of the model",
        "A working research mechanism is different from a prospectively validated forecasting model. Consider selection effects, repeated observations, uncertain classifications and changing market conditions. A research score does not replace independent judgement.",
      ],
    ],
  },
  performance: {
    title: "Outcomes. Reviewed against the evidence.",
    description:
      "Follow research beyond the announcement, with historical outcome verification, T+1 review and market-data reconciliation. Keep verified observations distinct from a validated forecasting claim.",
    sections: [
      [
        "standard",
        "A transparent standard for performance",
        "A credible result needs an identifiable research cohort, a measurement window and traceable market data. Obtriq supports server-verified historical outcome records. Verification of a record is different from independently validating an investment return or predictive edge; no such win-rate or trading-edge figure is published here.",
      ],
      [
        "reconciliation",
        "Databento market-data reconciliation",
        "The research workflow includes Databento-based market-data reconciliation. Review the source record, trading session and eligibility of each observation before relying on the result. Integration with a data provider does not imply its endorsement of a research conclusion.",
      ],
      [
        "tplusone",
        "T+1 outcome review",
        "Next-trading-day review uses the relevant completed trading session and valid market observations. A pending, missing, invalid or excluded observation is not a verified success, failure or zero-return result. The maturity and provenance of each record matter.",
      ],
      [
        "cohort",
        "Read the whole record",
        "Look for the original cohort and capture time, measurement horizon, data source, exclusions, unresolved cases and calculation method. Retrospective diagnostics and prospective validation answer different questions. Qualified public performance reporting remains under review.",
      ],
    ],
  },
  mobile: {
    title: "The research. Beyond the desk.",
    description:
      "A native companion perspective on company events, research context and ranked opportunities. Android is in private testing; iOS qualification continues.",
    sections: [
      [
        "android",
        "Android: connected research in private testing",
        "The private Android candidate has been tested with genuine cloud research integration and ranked opportunities on selected physical Samsung and emulator configurations. Public Play Store distribution and broader device acceptance are not yet confirmed.",
      ],
      [
        "ios",
        "iOS: development and device qualification",
        "Earlier native iOS simulator testing exists. Current-version native execution and iPhone device qualification remain outstanding before an approved public release. There is no public App Store download linked here.",
      ],
      [
        "release",
        "Availability by release",
        "Store distribution, in-app purchases, push delivery, watchlist account sync and full LIVE integration are not offered as accepted public-release features. Review the current availability and supported scope before requesting access.",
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
        "The broadcast frontend brings a current research focus, SEC filing context, Titan coverage, a rolling research window and market/activity indicators into an OBS-style presentation. It is a broadcast format in development, not an active public viewing service.",
      ],
      [
        "freshness",
        "A visible record of freshness",
        "Update age, market status and heartbeat describe presentation state. They cannot independently certify each upstream record. Public quote, news and derived-data display also depend on the applicable licences.",
      ],
      [
        "availability",
        "Public availability",
        "A public stream and broadcast schedule are not yet confirmed. Public broadcasting also requires appropriate data-display permissions. Ask about the format or check the availability page for the current scope.",
      ],
    ],
  },
  roadmap: {
    title: "Current availability. Clearly stated.",
    description:
      "Explore existing software, private testing and development work without confusing a planned capability with an available release. Reviewed on 28 November 2026.",
    sections: [
      [
        "meaning",
        "Read status precisely",
        "Existing software means present in the inspected implementation, not a guarantee that every account or distribution channel has access. Private qualification records apply to their stated versions and environments. In development and planned features have no invented release dates.",
      ],
    ],
  },
  pricing: {
    title: "Focused research. A clear membership.",
    description:
      "Explore the research platform, confirm the software access included in your membership, and manage your subscription from your Obtriq account.",
    sections: [
      [
        "included",
        "Know what you are buying",
        "Membership provides access to the eligible research software and services described at checkout and in your account. Review the supported release and access scope before subscribing. Roadmap items, mobile store distribution, a public LIVE stream and validated performance reporting are not included as available benefits unless explicitly confirmed.",
      ],
      [
        "billing",
        "Monthly or annual membership",
        "Standard membership is £24.99 monthly or £249 annually. The first 100 paying customers qualify for founding membership at £19.99 monthly or £199 annually, with founding prices protected while continuously subscribed. Availability is checked by the membership service. Review the full amount, tax treatment, renewal and cancellation terms in secure Stripe checkout before paying.",
      ],
      [
        "trial",
        "A card-free start, subject to qualification",
        "The planned fourteen-day trial requires a verified account and eligibility checks. Trial availability is confirmed in your account. No payment card is required, and a trial does not automatically become a paid subscription. At expiry, continued paid access requires a separate checkout and your agreement.",
      ],
      [
        "manage",
        "Control your subscription",
        "Use your account billing portal to review invoices, update payment details and cancel renewal. Your account shows the subscription and access state returned by the membership service. Cancellation and refund rights are different; read the cancellation information before purchase.",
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
        "Obtriq is presented here as a research and educational platform. This website does not offer broker connectivity or trade execution. Scores and forecasts carry limitations, and the underlying sources, comparisons and recorded outcomes deserve independent scrutiny.",
      ],
    ],
  },
};
