import Link from "next/link";
import type { Metadata } from "next";

type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

type VisualKind =
  | "filing"
  | "news"
  | "comparison"
  | "dilution"
  | "catalyst"
  | "conviction"
  | "market"
  | "checklist"
  | "warning";

type Guide = {
  title: string;
  seoTitle: string;
  metaDescription: string;
  slug: string;
  heroVisual: VisualKind;
  content: ContentBlock[];
};

const guides: Record<string, Guide> = {
  "what-is-an-8-k-filing": {
    "title": "What is an SEC 8-K Filing?",
    "seoTitle": "What is an SEC 8-K Filing? A Beginner's Guide to Understanding Material Company Events",
    "slug": "/research-library/what-is-an-8-k-filing",
    "heroVisual": "filing",
    "metaDescription": "Learn what an SEC Form 8-K is, why companies file it, how investors use it, and why some 8-K filings move stock prices while others don't. A complete beginner's guide from Obtriq.",
    "content": [
      {
        "type": "paragraph",
        "text": "When a publicly traded company experiences an important event, investors don't want to wait three months until the next earnings report to find out about it."
      },
      {
        "type": "paragraph",
        "text": "That's exactly why the Securities and Exchange Commission (SEC) created Form 8-K."
      },
      {
        "type": "paragraph",
        "text": "An 8-K is one of the most important filings available to investors because it provides official notification that something significant has happened inside a company. It may be a billion-dollar acquisition, the resignation of a chief executive officer, a major legal settlement, a financing agreement, bankruptcy proceedings, or a large commercial contract."
      },
      {
        "type": "paragraph",
        "text": "For many professional investors, an 8-K is often the first place they look when trying to understand why a company's share price has suddenly moved."
      },
      {
        "type": "paragraph",
        "text": "Understanding how these filings work won't tell you whether to buy or sell a stock, but it will help you separate verified corporate information from rumours, speculation and social media hype."
      },
      {
        "type": "heading",
        "text": "What is the SEC?"
      },
      {
        "type": "paragraph",
        "text": "The Securities and Exchange Commission is the primary regulator of the U.S. securities markets."
      },
      {
        "type": "paragraph",
        "text": "Its role is to protect investors by requiring public companies to disclose important information in a timely and consistent manner."
      },
      {
        "type": "paragraph",
        "text": "Every company listed on major U.S. stock exchanges must comply with SEC reporting requirements."
      },
      {
        "type": "paragraph",
        "text": "These reports create a level playing field by ensuring that institutional investors, retail investors and analysts all receive the same information at approximately the same time."
      },
      {
        "type": "paragraph",
        "text": "Without mandatory disclosures, companies could selectively reveal information to preferred investors, creating an unfair market."
      },
      {
        "type": "heading",
        "text": "Where Does an 8-K Fit?"
      },
      {
        "type": "paragraph",
        "text": "Most investors are familiar with annual reports, known as 10-K filings, and quarterly reports, known as 10-Q filings."
      },
      {
        "type": "paragraph",
        "text": "These documents contain detailed financial information and are released on a regular schedule."
      },
      {
        "type": "paragraph",
        "text": "The problem is that businesses don't only experience important events once every three months."
      },
      {
        "type": "paragraph",
        "text": "Imagine a biotechnology company receives FDA approval tomorrow. Waiting until the next quarterly report would make no sense."
      },
      {
        "type": "paragraph",
        "text": "Similarly, if a company signs a $500 million contract next week, investors need to know immediately."
      },
      {
        "type": "paragraph",
        "text": "That's where Form 8-K comes in. It fills the gap between scheduled reports by notifying the market about significant developments that could influence investment decisions."
      },
      {
        "type": "heading",
        "text": "Why Are 8-K Filings Important?"
      },
      {
        "type": "paragraph",
        "text": "Financial markets react to information."
      },
      {
        "type": "paragraph",
        "text": "When new information changes investors' expectations about a company's future, the market attempts to price that information almost immediately."
      },
      {
        "type": "paragraph",
        "text": "An 8-K provides official confirmation that an important event has occurred."
      },
      {
        "type": "paragraph",
        "text": "Professional traders, hedge funds and institutional investors monitor these filings throughout the trading day because they frequently contain market-moving information."
      },
      {
        "type": "paragraph",
        "text": "That does not mean every 8-K will move a stock. Some filings have very little impact. Others may trigger double-digit price movements within minutes."
      },
      {
        "type": "paragraph",
        "text": "The skill lies in understanding which filings genuinely change the company's outlook."
      },
      {
        "type": "heading",
        "text": "Common Reasons Companies File an 8-K"
      },
      {
        "type": "paragraph",
        "text": "There are many situations that require an 8-K filing. Some of the most common include:"
      },
      {
        "type": "subheading",
        "text": "Major Customer Contracts"
      },
      {
        "type": "paragraph",
        "text": "Winning a significant customer can materially improve future revenue. Large government contracts, defence agreements and enterprise software deals often attract investor attention."
      },
      {
        "type": "subheading",
        "text": "Acquisitions and Mergers"
      },
      {
        "type": "paragraph",
        "text": "Buying another business can dramatically change a company's future. Investors want to know the purchase price, financing method, expected synergies, strategic rationale and expected completion date."
      },
      {
        "type": "list",
        "items": [
          "Purchase price",
          "Financing method",
          "Expected synergies",
          "Strategic rationale",
          "Expected completion date"
        ]
      },
      {
        "type": "subheading",
        "text": "Executive Changes"
      },
      {
        "type": "paragraph",
        "text": "When a CEO, CFO or other senior executive resigns or is appointed, companies generally disclose the change through an 8-K. Markets may react positively or negatively depending on circumstances."
      },
      {
        "type": "subheading",
        "text": "Bankruptcy"
      },
      {
        "type": "paragraph",
        "text": "Companies entering bankruptcy protection must inform investors immediately. These filings are usually considered highly material because they directly affect shareholder value."
      },
      {
        "type": "subheading",
        "text": "Equity Offerings"
      },
      {
        "type": "paragraph",
        "text": "If a company raises money by issuing additional shares, existing shareholders may experience dilution. Many financing announcements appear within an 8-K."
      },
      {
        "type": "paragraph",
        "text": "Understanding dilution is particularly important when analysing smaller companies."
      },
      {
        "type": "subheading",
        "text": "Material Agreements"
      },
      {
        "type": "paragraph",
        "text": "Large licensing deals, manufacturing partnerships and strategic collaborations often require disclosure. These can materially affect future earnings potential."
      },
      {
        "type": "subheading",
        "text": "Legal Proceedings"
      },
      {
        "type": "paragraph",
        "text": "Major court decisions or settlements sometimes require disclosure if they materially affect the company."
      },
      {
        "type": "subheading",
        "text": "Delisting Notices"
      },
      {
        "type": "paragraph",
        "text": "If a company receives notice that it no longer meets exchange requirements, investors generally consider this highly important."
      },
      {
        "type": "heading",
        "text": "Does Every 8-K Move the Market?"
      },
      {
        "type": "paragraph",
        "text": "No. This is one of the biggest misconceptions among newer investors."
      },
      {
        "type": "paragraph",
        "text": "Some 8-K filings contain administrative information that has little impact on valuation."
      },
      {
        "type": "list",
        "items": [
          "Director committee appointments",
          "Office relocations",
          "Amendments with minimal financial effect",
          "Procedural updates"
        ]
      },
      {
        "type": "paragraph",
        "text": "These rarely produce lasting price movements. By contrast, filings involving major revenue opportunities, acquisitions, financing, bankruptcy or regulatory approvals can significantly alter market expectations."
      },
      {
        "type": "paragraph",
        "text": "The filing itself is not what matters. The information inside the filing is what matters."
      },
      {
        "type": "heading",
        "text": "Reading Beyond the Headline"
      },
      {
        "type": "paragraph",
        "text": "Many investors only read news headlines. Professional investors read the filing itself."
      },
      {
        "type": "quote",
        "text": "Company Announces Strategic Partnership"
      },
      {
        "type": "paragraph",
        "text": "The filing might reveal that the partnership has no guaranteed revenue, can be cancelled at any time, or has undisclosed financial terms."
      },
      {
        "type": "list",
        "items": [
          "The partnership has no guaranteed revenue",
          "It can be cancelled at any time",
          "Financial terms remain undisclosed"
        ]
      },
      {
        "type": "paragraph",
        "text": "Those details can dramatically change how investors interpret the announcement. Learning to read source documents instead of relying on summaries provides a considerable advantage."
      },
      {
        "type": "heading",
        "text": "Why Timing Matters"
      },
      {
        "type": "paragraph",
        "text": "Most companies file an 8-K shortly after a material event occurs. Depending on timing, the filing may appear before market opens, during trading hours, or after market close."
      },
      {
        "type": "list",
        "items": [
          "Before market opens",
          "During trading hours",
          "After market close"
        ]
      },
      {
        "type": "paragraph",
        "text": "Premarket filings can lead to significant activity before the opening bell. Intraday filings may produce rapid volatility as traders digest new information. After-hours filings often set the tone for the following trading session."
      },
      {
        "type": "heading",
        "text": "How Professional Investors Use 8-K Filings"
      },
      {
        "type": "paragraph",
        "text": "Professional investors rarely react solely because an 8-K exists. Instead, they ask a series of questions:"
      },
      {
        "type": "list",
        "items": [
          "Is this information genuinely new?",
          "Does it change expected future earnings?",
          "Is the event temporary or permanent?",
          "Has management provided enough detail?",
          "Does the filing reduce uncertainty?",
          "Has the market already priced this information?"
        ]
      },
      {
        "type": "paragraph",
        "text": "Only after answering these questions do they evaluate the trading opportunity."
      },
      {
        "type": "heading",
        "text": "Common Mistakes Beginners Make"
      },
      {
        "type": "paragraph",
        "text": "Many new investors assume that every SEC filing is bullish, every company announcement deserves attention, headlines tell the full story, social media summaries are sufficient, and every price spike means good news."
      },
      {
        "type": "list",
        "items": [
          "Every SEC filing is bullish",
          "Every company announcement deserves attention",
          "Headlines tell the full story",
          "Social media summaries are sufficient",
          "Every price spike means good news"
        ]
      },
      {
        "type": "paragraph",
        "text": "Experienced investors know that context matters. Sometimes an apparently positive announcement hides shareholder dilution. Sometimes a falling share price creates an opportunity because the market has overreacted."
      },
      {
        "type": "paragraph",
        "text": "The filing provides evidence, not conclusions."
      },
      {
        "type": "heading",
        "text": "How Obtriq Helps"
      },
      {
        "type": "paragraph",
        "text": "Modern markets generate an enormous volume of information every day. Monitoring SEC filings manually can be time-consuming, especially when hundreds of companies are filing documents daily."
      },
      {
        "type": "paragraph",
        "text": "Obtriq is designed to help investors identify and organise important market information from official sources so they can spend less time searching and more time evaluating evidence."
      },
      {
        "type": "paragraph",
        "text": "Rather than relying on rumours or social media commentary, the goal is to put verified information at the centre of the research process."
      },
      {
        "type": "heading",
        "text": "Key Takeaways"
      },
      {
        "type": "paragraph",
        "text": "An SEC Form 8-K is one of the most important sources of official company information available to investors. It allows public companies to disclose significant events between scheduled financial reports, helping ensure that all investors receive material information promptly."
      },
      {
        "type": "paragraph",
        "text": "Not every 8-K will move a stock, but understanding how to interpret these filings is an important step towards becoming a more informed investor."
      },
      {
        "type": "paragraph",
        "text": "The filing itself is not the investment thesis. It is one piece of evidence that should be considered alongside financial statements, company fundamentals, price action, trading volume and the broader market environment."
      },
      {
        "type": "heading",
        "text": "Frequently Asked Questions"
      },
      {
        "type": "subheading",
        "text": "Is an 8-K the same as earnings?"
      },
      {
        "type": "paragraph",
        "text": "No. Earnings are typically reported on Form 10-Q, which is quarterly, or Form 10-K, which is annual. An 8-K is used to disclose significant events that occur between those scheduled reports."
      },
      {
        "type": "subheading",
        "text": "Can an 8-K be filed after market hours?"
      },
      {
        "type": "paragraph",
        "text": "Yes. Companies can file before the market opens, during trading hours, or after the market closes."
      },
      {
        "type": "subheading",
        "text": "Are all 8-K filings good news?"
      },
      {
        "type": "paragraph",
        "text": "No. An 8-K can disclose both positive and negative events, including financing, executive departures, legal issues, bankruptcy proceedings, and major commercial wins."
      },
      {
        "type": "subheading",
        "text": "Where can I read 8-K filings?"
      },
      {
        "type": "paragraph",
        "text": "They are publicly available through the SEC's EDGAR database and are often linked from a company's investor relations website."
      },
      {
        "type": "subheading",
        "text": "Should I buy a stock just because it filed an 8-K?"
      },
      {
        "type": "paragraph",
        "text": "No. An 8-K is a source of information, not a trading signal. The significance depends on the content of the filing and its implications for the company's future."
      }
    ]
  },
  "why-do-stocks-move-on-news": {
    "title": "Why Do Stocks Move on News?",
    "seoTitle": "Why Do Stocks Move on News? A Beginner's Guide to Market Reactions",
    "slug": "/research-library/why-do-stocks-move-on-news",
    "heroVisual": "news",
    "metaDescription": "Learn why stocks move on news, how investors react to new information, and why some headlines create major price moves while others are ignored by the market.",
    "content": [
      {
        "type": "paragraph",
        "text": "Stock prices move because investors are constantly updating what they believe a company is worth."
      },
      {
        "type": "paragraph",
        "text": "When new information enters the market, investors compare that information against what they already expected. If the news changes expectations about future revenue, profit, risk or survival, the stock price may move quickly."
      },
      {
        "type": "paragraph",
        "text": "This is why news can cause sharp movements in both directions. A positive announcement can increase demand for shares, while negative news can trigger selling pressure."
      },
      {
        "type": "paragraph",
        "text": "However, not every headline matters. The market reacts most strongly when the news is material, unexpected and capable of changing the company's future outlook."
      },
      {
        "type": "heading",
        "text": "Markets Price Expectations"
      },
      {
        "type": "paragraph",
        "text": "A common beginner mistake is thinking that good news automatically makes a stock go up."
      },
      {
        "type": "paragraph",
        "text": "In reality, markets do not simply price whether news is good or bad. They price whether the news is better or worse than expected."
      },
      {
        "type": "paragraph",
        "text": "If investors already expected strong earnings, then strong earnings may not be enough to move the stock higher. If investors expected weak results and the company performs better than feared, the stock may rise even if the results were not perfect."
      },
      {
        "type": "paragraph",
        "text": "This is why price reactions can sometimes appear confusing at first."
      },
      {
        "type": "heading",
        "text": "What Makes News Market-Moving?"
      },
      {
        "type": "paragraph",
        "text": "The strongest news events usually share several characteristics."
      },
      {
        "type": "list",
        "items": [
          "The information is new",
          "The source is official or credible",
          "The event is material to the business",
          "The news changes future expectations",
          "The market was not already pricing it in",
          "The news attracts enough attention and trading volume"
        ]
      },
      {
        "type": "paragraph",
        "text": "When several of these factors appear together, the chance of a significant price reaction increases."
      },
      {
        "type": "heading",
        "text": "Positive News That Can Move Stocks"
      },
      {
        "type": "paragraph",
        "text": "Positive news can increase investor confidence if it suggests that the business may become more valuable in the future."
      },
      {
        "type": "list",
        "items": [
          "Major customer contracts",
          "FDA approvals",
          "Strong earnings results",
          "Raised financial guidance",
          "Acquisition offers",
          "Strategic partnerships",
          "Large government awards",
          "Debt reduction",
          "Share buybacks"
        ]
      },
      {
        "type": "paragraph",
        "text": "These events may improve expected revenue, reduce uncertainty or make the company more attractive to investors."
      },
      {
        "type": "heading",
        "text": "Negative News That Can Move Stocks"
      },
      {
        "type": "paragraph",
        "text": "Negative news can reduce investor confidence if it increases risk or weakens expectations for the business."
      },
      {
        "type": "list",
        "items": [
          "Failed clinical trials",
          "Lawsuits",
          "Bankruptcy warnings",
          "Dilution",
          "Public offerings",
          "Guidance cuts",
          "Executive resignations",
          "Delisting notices",
          "Lost contracts",
          "Regulatory problems"
        ]
      },
      {
        "type": "paragraph",
        "text": "These events may lead investors to lower their valuation of the company or exit the stock entirely."
      },
      {
        "type": "heading",
        "text": "Why Some Stocks Move More Than Others"
      },
      {
        "type": "paragraph",
        "text": "The same type of news can have very different effects depending on the company."
      },
      {
        "type": "paragraph",
        "text": "A $50 million contract may be irrelevant to a large multinational company, but transformational for a small company with limited revenue."
      },
      {
        "type": "paragraph",
        "text": "Smaller companies often move more sharply because one event can have a larger impact on their future prospects."
      },
      {
        "type": "paragraph",
        "text": "Float, liquidity, short interest, market attention and existing investor expectations can also influence how far and how fast a stock moves."
      },
      {
        "type": "heading",
        "text": "The Role of Surprise"
      },
      {
        "type": "paragraph",
        "text": "Surprise is one of the most important parts of a market reaction."
      },
      {
        "type": "paragraph",
        "text": "If a company announces something investors already expected, the move may be limited. If the announcement is unexpected and meaningful, the reaction can be much stronger."
      },
      {
        "type": "paragraph",
        "text": "This is why traders often ask whether the news is already priced in."
      },
      {
        "type": "heading",
        "text": "Why Headlines Are Not Enough"
      },
      {
        "type": "paragraph",
        "text": "Headlines are designed to summarise attention-grabbing information, but they rarely tell the full story."
      },
      {
        "type": "paragraph",
        "text": "A headline may say that a company has announced a partnership, but the original filing or press release may show that the agreement has no guaranteed revenue, no firm timeline or limited financial detail."
      },
      {
        "type": "paragraph",
        "text": "Investors who rely only on headlines may misunderstand the quality of the news. Reading the original source helps separate strong catalysts from weak promotional announcements."
      },
      {
        "type": "heading",
        "text": "Price Action and Volume Matter"
      },
      {
        "type": "paragraph",
        "text": "News explains why traders may become interested, but price action and volume show how the market is actually responding."
      },
      {
        "type": "paragraph",
        "text": "Strong news with weak volume may suggest limited market interest. Weak news with heavy volume may suggest speculation, momentum or short-term trading activity rather than long-term conviction."
      },
      {
        "type": "paragraph",
        "text": "This is why many investors combine news research with chart behaviour, volume, liquidity and broader market context."
      },
      {
        "type": "heading",
        "text": "Common Beginner Mistakes"
      },
      {
        "type": "list",
        "items": [
          "Assuming all positive headlines are bullish",
          "Ignoring whether the news is already priced in",
          "Relying on social media summaries",
          "Not reading the original source",
          "Ignoring dilution or financing details",
          "Chasing a stock after the main move has already happened",
          "Confusing short-term momentum with genuine business improvement"
        ]
      },
      {
        "type": "paragraph",
        "text": "The goal is not to react emotionally to every headline. The goal is to understand whether the information genuinely changes the evidence."
      },
      {
        "type": "heading",
        "text": "How Obtriq Helps"
      },
      {
        "type": "paragraph",
        "text": "Modern markets produce a constant flow of company news, filings, press releases and market updates."
      },
      {
        "type": "paragraph",
        "text": "Obtriq is designed to help investors organise market information from official and credible sources so they can evaluate news more efficiently."
      },
      {
        "type": "paragraph",
        "text": "Instead of relying on rumours, alerts or social media commentary alone, Obtriq focuses on helping investors place verified information at the centre of their research process."
      },
      {
        "type": "heading",
        "text": "Key Takeaways"
      },
      {
        "type": "paragraph",
        "text": "Stocks move on news because investors update their expectations about the future value of a company."
      },
      {
        "type": "paragraph",
        "text": "The strongest price reactions usually happen when news is new, material, unexpected and supported by strong market attention."
      },
      {
        "type": "paragraph",
        "text": "Good news does not always make a stock rise, and bad news does not always make a stock fall. The market reacts to the difference between expectations and reality."
      },
      {
        "type": "paragraph",
        "text": "Understanding the source, quality and significance of news is an important step toward becoming a more evidence-based investor."
      },
      {
        "type": "heading",
        "text": "Frequently Asked Questions"
      },
      {
        "type": "subheading",
        "text": "Why do stocks go down after good news?"
      },
      {
        "type": "paragraph",
        "text": "Stocks can fall after good news if the market expected even better news, if the news was already priced in, or if investors focus on weaker details inside the announcement."
      },
      {
        "type": "subheading",
        "text": "Does all company news move the stock price?"
      },
      {
        "type": "paragraph",
        "text": "No. Many announcements have little or no lasting effect. The market usually reacts most strongly to news that changes future expectations."
      },
      {
        "type": "subheading",
        "text": "Why do small stocks move so much on news?"
      },
      {
        "type": "paragraph",
        "text": "Smaller companies can move sharply because one contract, approval, financing event or business update may have a much larger impact on their future outlook."
      },
      {
        "type": "subheading",
        "text": "Should I only read the headline?"
      },
      {
        "type": "paragraph",
        "text": "No. Headlines are useful for discovery, but the original source usually contains the details that matter most."
      },
      {
        "type": "subheading",
        "text": "What should I check after news is released?"
      },
      {
        "type": "paragraph",
        "text": "Check the original source, whether the information is material, whether it was expected, how the stock reacts, whether volume confirms interest, and whether there are risks such as dilution or weak financial terms."
      }
    ]
  },
  "sec-filings-vs-press-releases": {
    "title": "SEC Filings vs Press Releases",
    "seoTitle": "SEC Filings vs Press Releases: What Investors Should Know",
    "slug": "/research-library/sec-filings-vs-press-releases",
    "heroVisual": "comparison",
    "metaDescription": "Understand the difference between SEC filings and press releases, why both matter, and how investors can use them together when researching company news.",
    "content": [
      {
        "type": "paragraph",
        "text": "SEC filings and press releases often cover the same company event, but they are not the same thing."
      },
      {
        "type": "paragraph",
        "text": "A press release is usually written to communicate a message clearly and attract attention. An SEC filing is a formal disclosure document submitted to the Securities and Exchange Commission."
      },
      {
        "type": "paragraph",
        "text": "Both can be useful, but they serve different purposes. Understanding the difference helps investors avoid relying on headlines alone."
      },
      {
        "type": "heading",
        "text": "What is an SEC Filing?"
      },
      {
        "type": "paragraph",
        "text": "An SEC filing is an official document submitted by a public company to the U.S. Securities and Exchange Commission."
      },
      {
        "type": "paragraph",
        "text": "These filings are part of the disclosure system that requires public companies to provide investors with accurate, timely and consistent information."
      },
      {
        "type": "paragraph",
        "text": "SEC filings can include annual reports, quarterly reports, insider ownership forms, registration statements and current reports such as Form 8-K."
      },
      {
        "type": "heading",
        "text": "What is a Press Release?"
      },
      {
        "type": "paragraph",
        "text": "A press release is a company announcement written for public communication. It is usually distributed through a newswire or posted on a company's investor relations website."
      },
      {
        "type": "paragraph",
        "text": "Press releases are often easier to read than SEC filings. They usually summarise the key message, include quotes from management and present the announcement in a more accessible format."
      },
      {
        "type": "paragraph",
        "text": "However, they may also be promotional. The language can be designed to highlight positives while leaving important details in the filing or supporting documents."
      },
      {
        "type": "heading",
        "text": "Why the Difference Matters"
      },
      {
        "type": "paragraph",
        "text": "Investors need to understand whether they are reading a marketing-style announcement or a formal disclosure document."
      },
      {
        "type": "paragraph",
        "text": "A press release may make a development sound highly attractive, while the SEC filing may contain conditions, limitations, risks or financial terms that change the interpretation."
      },
      {
        "type": "paragraph",
        "text": "The strongest research usually compares both sources instead of relying on only one."
      },
      {
        "type": "heading",
        "text": "Typical Differences"
      },
      {
        "type": "list",
        "items": [
          "SEC filings are formal disclosure documents",
          "Press releases are public communication documents",
          "SEC filings often contain more legal and financial detail",
          "Press releases are usually shorter and easier to read",
          "SEC filings may include risk factors, exhibits and contract terms",
          "Press releases may include management quotes and promotional language"
        ]
      },
      {
        "type": "heading",
        "text": "Example: Strategic Partnership"
      },
      {
        "type": "quote",
        "text": "Company Announces Major Strategic Partnership"
      },
      {
        "type": "paragraph",
        "text": "A headline like this may sound positive, but the details matter."
      },
      {
        "type": "paragraph",
        "text": "The press release might emphasise opportunity, market size and management excitement. The SEC filing may show whether the agreement includes guaranteed revenue, exclusivity, termination rights or financial commitments."
      },
      {
        "type": "paragraph",
        "text": "Without the filing, an investor may overestimate the importance of the announcement."
      },
      {
        "type": "heading",
        "text": "Example: Financing Announcement"
      },
      {
        "type": "paragraph",
        "text": "A company may issue a press release saying it has strengthened its balance sheet through a financing transaction."
      },
      {
        "type": "paragraph",
        "text": "That may sound positive, but the SEC filing could reveal dilution, warrant coverage, conversion terms, pricing discounts or restrictions that affect existing shareholders."
      },
      {
        "type": "paragraph",
        "text": "This is especially important for smaller companies that rely on repeated fundraising."
      },
      {
        "type": "heading",
        "text": "Which Source Should Investors Trust More?"
      },
      {
        "type": "paragraph",
        "text": "The SEC filing is usually the stronger source when legal or financial details matter."
      },
      {
        "type": "paragraph",
        "text": "That does not mean press releases are useless. They are useful for quickly understanding what the company wants the market to know."
      },
      {
        "type": "paragraph",
        "text": "The better approach is to use the press release for context and the filing for verification."
      },
      {
        "type": "heading",
        "text": "How to Use Both Together"
      },
      {
        "type": "list",
        "items": [
          "Start with the press release to understand the headline event",
          "Find the related SEC filing if one exists",
          "Check whether the filing confirms the headline",
          "Look for financial terms, conditions and risk factors",
          "Compare the market reaction with the actual details",
          "Avoid relying on social media summaries alone"
        ]
      },
      {
        "type": "heading",
        "text": "Common Beginner Mistakes"
      },
      {
        "type": "list",
        "items": [
          "Reading only the headline",
          "Assuming promotional language equals material value",
          "Ignoring the filing exhibits",
          "Missing dilution details",
          "Not checking whether revenue is guaranteed",
          "Treating every partnership as transformational",
          "Failing to compare the announcement with company size"
        ]
      },
      {
        "type": "paragraph",
        "text": "The purpose of research is not to find the most exciting wording. It is to understand what has actually changed."
      },
      {
        "type": "heading",
        "text": "How Obtriq Helps"
      },
      {
        "type": "paragraph",
        "text": "Obtriq is designed to help investors organise company information from official and credible sources."
      },
      {
        "type": "paragraph",
        "text": "By focusing on SEC filings, press releases and verified market information, Obtriq helps users move beyond headlines and evaluate the evidence behind company announcements."
      },
      {
        "type": "heading",
        "text": "Key Takeaways"
      },
      {
        "type": "paragraph",
        "text": "SEC filings and press releases can both be useful, but they should not be treated as identical."
      },
      {
        "type": "paragraph",
        "text": "Press releases are easier to read and often explain the headline. SEC filings usually provide the formal details that matter for serious research."
      },
      {
        "type": "paragraph",
        "text": "Using both sources helps investors build a more balanced view of company news."
      },
      {
        "type": "heading",
        "text": "Frequently Asked Questions"
      },
      {
        "type": "subheading",
        "text": "Are press releases official?"
      },
      {
        "type": "paragraph",
        "text": "Press releases can be official company communications, but they are not the same as SEC filings. They are usually written for public communication rather than formal legal disclosure."
      },
      {
        "type": "subheading",
        "text": "Do all press releases have SEC filings?"
      },
      {
        "type": "paragraph",
        "text": "No. Some announcements are disclosed only through press releases. Material events often have related SEC filings, but not every press release will have one."
      },
      {
        "type": "subheading",
        "text": "Why should I read SEC filings?"
      },
      {
        "type": "paragraph",
        "text": "SEC filings often contain details that are not obvious in the headline, including financial terms, risk factors, dilution and contractual limitations."
      },
      {
        "type": "subheading",
        "text": "Can a press release be misleading?"
      },
      {
        "type": "paragraph",
        "text": "A press release may be accurate but still promotional. Important limitations may be easier to spot in the full filing or related exhibits."
      }
    ]
  },
  "what-is-dilution": {
    "title": "What is Dilution?",
    "seoTitle": "What is Stock Dilution? A Beginner's Guide for Investors",
    "slug": "/research-library/what-is-dilution",
    "heroVisual": "dilution",
    "metaDescription": "Learn what stock dilution means, why companies issue more shares, how dilution affects shareholders, and why it matters when analysing smaller companies.",
    "content": [
      {
        "type": "paragraph",
        "text": "Dilution occurs when a company creates additional shares, increasing the total number of shares outstanding."
      },
      {
        "type": "paragraph",
        "text": "When more shares exist, each existing share represents a smaller ownership percentage of the business."
      },
      {
        "type": "paragraph",
        "text": "Dilution is one of the most important concepts for investors to understand, especially when researching smaller companies that frequently raise capital."
      },
      {
        "type": "heading",
        "text": "A Simple Explanation"
      },
      {
        "type": "paragraph",
        "text": "Imagine a company has 1,000 shares outstanding and you own 100 shares. You own 10% of the company."
      },
      {
        "type": "paragraph",
        "text": "If the company issues another 1,000 shares, there are now 2,000 shares outstanding. If you still own 100 shares, your ownership has fallen to 5%."
      },
      {
        "type": "paragraph",
        "text": "You still own the same number of shares, but each share now represents a smaller piece of the company."
      },
      {
        "type": "heading",
        "text": "Why Companies Dilute Shareholders"
      },
      {
        "type": "paragraph",
        "text": "Companies usually issue shares to raise money. This may be necessary for growth, survival, debt repayment, acquisitions, research and development, or general operations."
      },
      {
        "type": "paragraph",
        "text": "For early-stage companies, especially biotechnology, technology and microcap businesses, issuing stock may be one of the few available ways to raise capital."
      },
      {
        "type": "heading",
        "text": "Common Causes of Dilution"
      },
      {
        "type": "list",
        "items": [
          "Public offerings",
          "Private placements",
          "At-the-market offerings",
          "Convertible debt",
          "Warrant exercises",
          "Employee stock compensation",
          "Acquisition-related share issuance",
          "Equity line financing"
        ]
      },
      {
        "type": "heading",
        "text": "Public Offerings"
      },
      {
        "type": "paragraph",
        "text": "A public offering allows a company to sell new shares to investors. If the offering is priced below the current market price, the stock may fall as traders adjust to the new supply and lower valuation."
      },
      {
        "type": "heading",
        "text": "Private Placements"
      },
      {
        "type": "paragraph",
        "text": "A private placement is a sale of securities to selected investors rather than the general public. These deals may include shares, warrants or convertible securities."
      },
      {
        "type": "paragraph",
        "text": "The terms matter. A deal with heavy warrant coverage or a large discount may be viewed negatively by existing shareholders."
      },
      {
        "type": "heading",
        "text": "ATM Programmes"
      },
      {
        "type": "paragraph",
        "text": "An at-the-market programme, often called an ATM, allows a company to sell shares gradually into the open market."
      },
      {
        "type": "paragraph",
        "text": "An ATM does not always mean immediate dilution, but it gives the company the ability to issue stock over time."
      },
      {
        "type": "heading",
        "text": "Convertible Securities and Warrants"
      },
      {
        "type": "paragraph",
        "text": "Convertible debt and warrants can create future dilution if they are converted or exercised into common shares."
      },
      {
        "type": "paragraph",
        "text": "This is why investors often look beyond the current share count and study fully diluted shares outstanding."
      },
      {
        "type": "heading",
        "text": "Is Dilution Always Bad?"
      },
      {
        "type": "paragraph",
        "text": "No. Dilution is not automatically bad."
      },
      {
        "type": "paragraph",
        "text": "If a company raises money at strong terms and uses the capital to create meaningful value, dilution may be acceptable. For example, funding a major acquisition, product launch or clinical trial may eventually benefit shareholders."
      },
      {
        "type": "paragraph",
        "text": "However, dilution becomes a problem when companies repeatedly issue shares without creating meaningful progress."
      },
      {
        "type": "heading",
        "text": "Why Dilution Can Hurt Shareholders"
      },
      {
        "type": "list",
        "items": [
          "Ownership percentage falls",
          "Earnings per share may decline",
          "More shares can create selling pressure",
          "Investor confidence may weaken",
          "Future upside may be spread across more shares",
          "Repeated fundraising can signal weak cash flow"
        ]
      },
      {
        "type": "heading",
        "text": "Why Small Companies Are More Sensitive"
      },
      {
        "type": "paragraph",
        "text": "Smaller companies often have limited revenue, limited cash and fewer financing options. As a result, they may rely heavily on equity fundraising."
      },
      {
        "type": "paragraph",
        "text": "This can create a cycle where the company raises money, the share price falls, more shares are needed later, and existing shareholders continue to be diluted."
      },
      {
        "type": "paragraph",
        "text": "Understanding this cycle is important when analysing penny stocks and early-stage growth companies."
      },
      {
        "type": "heading",
        "text": "What Investors Should Check"
      },
      {
        "type": "list",
        "items": [
          "Cash balance",
          "Cash burn",
          "Shares outstanding",
          "Fully diluted share count",
          "Recent offerings",
          "ATM availability",
          "Convertible debt terms",
          "Warrant exercise prices",
          "Shelf registration statements",
          "Management history of fundraising"
        ]
      },
      {
        "type": "paragraph",
        "text": "These details help investors understand whether a company may need to raise more capital in the future."
      },
      {
        "type": "heading",
        "text": "Dilution and Stock Price Reactions"
      },
      {
        "type": "paragraph",
        "text": "Stocks often fall when dilution is announced because the market must absorb the effect of additional shares and possible selling pressure."
      },
      {
        "type": "paragraph",
        "text": "However, the reaction depends on the context. A well-funded company raising capital for expansion may be treated differently from a distressed company raising money to survive."
      },
      {
        "type": "heading",
        "text": "How Obtriq Helps"
      },
      {
        "type": "paragraph",
        "text": "Obtriq is designed to help investors organise important company information, including filings and announcements that may reveal financing activity or dilution risk."
      },
      {
        "type": "paragraph",
        "text": "By checking original sources rather than headlines alone, investors can better understand whether a company's capital raise is supportive, neutral or damaging."
      },
      {
        "type": "heading",
        "text": "Key Takeaways"
      },
      {
        "type": "paragraph",
        "text": "Dilution means existing shareholders own a smaller percentage of a company because more shares have been created."
      },
      {
        "type": "paragraph",
        "text": "It is not always bad, but repeated dilution without meaningful business progress can seriously damage shareholder value."
      },
      {
        "type": "paragraph",
        "text": "Investors should pay close attention to share count, financing terms, cash burn and future capital needs."
      },
      {
        "type": "heading",
        "text": "Frequently Asked Questions"
      },
      {
        "type": "subheading",
        "text": "Does dilution reduce the number of shares I own?"
      },
      {
        "type": "paragraph",
        "text": "No. You usually keep the same number of shares, but each share represents a smaller ownership percentage of the company."
      },
      {
        "type": "subheading",
        "text": "Why do companies dilute shareholders?"
      },
      {
        "type": "paragraph",
        "text": "Companies usually issue new shares to raise money for operations, growth, debt repayment, acquisitions or research and development."
      },
      {
        "type": "subheading",
        "text": "Is dilution always negative?"
      },
      {
        "type": "paragraph",
        "text": "No. Dilution can be acceptable if the money raised creates enough future value. It becomes a concern when companies repeatedly raise money without progress."
      },
      {
        "type": "subheading",
        "text": "What is fully diluted share count?"
      },
      {
        "type": "paragraph",
        "text": "Fully diluted share count estimates how many shares could exist if convertible securities, warrants, options and other instruments were converted into common stock."
      }
    ]
  },
  "what-makes-a-catalyst-worth-studying": {
    "title": "What Makes a Catalyst Worth Studying?",
    "seoTitle": "What Makes a Stock Market Catalyst Worth Studying?",
    "slug": "/research-library/what-makes-a-catalyst-worth-studying",
    "heroVisual": "catalyst",
    "metaDescription": "Learn what makes a stock market catalyst worth researching, including source quality, material impact, surprise, volume and market context.",
    "content": [
      {
        "type": "paragraph",
        "text": "Not every headline deserves attention."
      },
      {
        "type": "paragraph",
        "text": "Markets produce a constant stream of announcements, filings, rumours, interviews, social media posts and promotional updates. Many of them do not meaningfully change a company's value."
      },
      {
        "type": "paragraph",
        "text": "A catalyst is worth studying when it introduces new information that may change how investors value the business."
      },
      {
        "type": "heading",
        "text": "What is a Catalyst?"
      },
      {
        "type": "paragraph",
        "text": "A catalyst is an event or piece of information that can trigger a change in investor behaviour."
      },
      {
        "type": "paragraph",
        "text": "It may attract new buyers, cause existing holders to sell, reduce uncertainty, increase expectations or force the market to reprice the stock."
      },
      {
        "type": "paragraph",
        "text": "Common examples include earnings, contracts, FDA decisions, acquisitions, financing announcements, legal outcomes and regulatory updates."
      },
      {
        "type": "heading",
        "text": "The Source Matters"
      },
      {
        "type": "paragraph",
        "text": "The first question is where the information came from."
      },
      {
        "type": "paragraph",
        "text": "Official sources carry more weight than rumours or social media discussion. A catalyst from an SEC filing, exchange notice, company investor relations page or recognised newswire is usually stronger than an unverified post."
      },
      {
        "type": "list",
        "items": [
          "SEC filings",
          "Company investor relations pages",
          "Press releases from recognised newswires",
          "Exchange notices",
          "Regulatory announcements",
          "Court documents",
          "Government contract databases"
        ]
      },
      {
        "type": "heading",
        "text": "Materiality Matters"
      },
      {
        "type": "paragraph",
        "text": "A catalyst is stronger when it materially changes the company's outlook."
      },
      {
        "type": "paragraph",
        "text": "For example, a small contract may not matter much to a large company, but the same contract could be transformational for a microcap business."
      },
      {
        "type": "paragraph",
        "text": "Investors should compare the catalyst with the company's current revenue, market cap, cash position and strategic direction."
      },
      {
        "type": "heading",
        "text": "Surprise Matters"
      },
      {
        "type": "paragraph",
        "text": "The market reacts most strongly when information is unexpected."
      },
      {
        "type": "paragraph",
        "text": "If investors were already expecting the event, the stock may not move much. If the announcement is genuinely new and meaningful, the reaction can be much sharper."
      },
      {
        "type": "heading",
        "text": "Specificity Matters"
      },
      {
        "type": "paragraph",
        "text": "Specific details are usually stronger than vague language."
      },
      {
        "type": "paragraph",
        "text": "An announcement with named customers, financial terms, firm timelines, regulatory decisions or binding agreements is usually more useful than a broad statement about opportunity."
      },
      {
        "type": "list",
        "items": [
          "Named counterparty",
          "Financial value",
          "Contract duration",
          "Guaranteed revenue",
          "Expected completion date",
          "Regulatory status",
          "Clear management explanation"
        ]
      },
      {
        "type": "heading",
        "text": "Volume and Market Reaction Matter"
      },
      {
        "type": "paragraph",
        "text": "A catalyst may look interesting on paper, but the market reaction still matters."
      },
      {
        "type": "paragraph",
        "text": "Volume shows whether other market participants are paying attention. Price action shows whether demand is actually appearing."
      },
      {
        "type": "paragraph",
        "text": "A strong catalyst with no volume may need more attention before it becomes tradeable. Heavy volume on weak news may indicate speculation rather than genuine conviction."
      },
      {
        "type": "heading",
        "text": "Catalysts That Are Often Worth Studying"
      },
      {
        "type": "list",
        "items": [
          "Major revenue contracts",
          "FDA approvals or trial results",
          "Cash acquisition offers",
          "Material partnerships with financial detail",
          "Debt restructuring",
          "Large government awards",
          "Strong earnings with raised guidance",
          "Legal wins or settlements",
          "Exchange compliance updates",
          "Bankruptcy or restructuring events"
        ]
      },
      {
        "type": "heading",
        "text": "Catalysts That May Be Weak"
      },
      {
        "type": "list",
        "items": [
          "Vague partnerships with no terms",
          "Generic corporate updates",
          "Conference participation",
          "Minor website launches",
          "Old news being recycled",
          "Social media-only claims",
          "Promotional interviews",
          "Non-binding memorandums with no clear value"
        ]
      },
      {
        "type": "paragraph",
        "text": "Weak catalysts can still create short-term movement, but they often require more caution because the evidence base is thinner."
      },
      {
        "type": "heading",
        "text": "How to Evaluate a Catalyst"
      },
      {
        "type": "list",
        "items": [
          "Find the original source",
          "Confirm the event is new",
          "Check whether it is material",
          "Compare it with company size",
          "Look for financial terms",
          "Check for dilution or risk factors",
          "Watch volume and price reaction",
          "Compare with similar historical events"
        ]
      },
      {
        "type": "heading",
        "text": "Common Beginner Mistakes"
      },
      {
        "type": "list",
        "items": [
          "Treating every headline as important",
          "Ignoring source quality",
          "Confusing hype with evidence",
          "Missing hidden dilution",
          "Ignoring whether the event was expected",
          "Chasing after the main move has already happened",
          "Failing to compare the catalyst with company size"
        ]
      },
      {
        "type": "heading",
        "text": "How Obtriq Helps"
      },
      {
        "type": "paragraph",
        "text": "Obtriq is designed to help investors organise market information from credible and official sources."
      },
      {
        "type": "paragraph",
        "text": "The goal is to make it easier to identify which events may deserve deeper research, rather than reacting to every headline equally."
      },
      {
        "type": "heading",
        "text": "Key Takeaways"
      },
      {
        "type": "paragraph",
        "text": "A catalyst is worth studying when it is new, credible, material and capable of changing investor expectations."
      },
      {
        "type": "paragraph",
        "text": "The strongest catalysts usually combine official sourcing, clear financial or strategic importance, market attention and supporting price or volume behaviour."
      },
      {
        "type": "paragraph",
        "text": "The aim is not to chase hype. The aim is to build a repeatable process for deciding which information deserves attention."
      },
      {
        "type": "heading",
        "text": "Frequently Asked Questions"
      },
      {
        "type": "subheading",
        "text": "Is every company announcement a catalyst?"
      },
      {
        "type": "paragraph",
        "text": "No. Many announcements are administrative or promotional and do not materially affect the company's outlook."
      },
      {
        "type": "subheading",
        "text": "What is the strongest type of catalyst?"
      },
      {
        "type": "paragraph",
        "text": "There is no single strongest type, but catalysts with clear financial impact, official sourcing and unexpected information usually deserve closer study."
      },
      {
        "type": "subheading",
        "text": "Can weak news still move a stock?"
      },
      {
        "type": "paragraph",
        "text": "Yes. Weak news can still create short-term momentum, especially in low-float or highly speculative stocks. That does not mean the underlying catalyst is strong."
      },
      {
        "type": "subheading",
        "text": "Why does volume matter?"
      },
      {
        "type": "paragraph",
        "text": "Volume helps show whether the market is paying attention. Without volume, even good news may fail to produce a meaningful move."
      }
    ]
  },
  "how-to-build-evidence-based-conviction": {
    "title": "How to Build Evidence-Based Conviction",
    "seoTitle": "How to Build Evidence-Based Conviction When Researching Stocks",
    "slug": "/research-library/how-to-build-evidence-based-conviction",
    "heroVisual": "conviction",
    "metaDescription": "Learn how investors build evidence-based conviction by checking original sources, materiality, market reaction, financial context and supporting data.",
    "content": [
      {
        "type": "paragraph",
        "text": "Successful investors rarely rely on a single headline."
      },
      {
        "type": "paragraph",
        "text": "Evidence-based conviction means building a view from facts, source documents, market behaviour and context rather than emotion or hype."
      },
      {
        "type": "paragraph",
        "text": "The goal is not certainty. The goal is to create a disciplined process that can be repeated across different market conditions."
      },
      {
        "type": "heading",
        "text": "What is Conviction?"
      },
      {
        "type": "paragraph",
        "text": "Conviction is the confidence an investor has in a view or decision."
      },
      {
        "type": "paragraph",
        "text": "Weak conviction is usually based on excitement, social media, headlines or fear of missing out. Stronger conviction is based on evidence."
      },
      {
        "type": "paragraph",
        "text": "The more relevant evidence you have, the easier it becomes to understand what you are actually reacting to."
      },
      {
        "type": "heading",
        "text": "Start With the Original Source"
      },
      {
        "type": "paragraph",
        "text": "The first step is to find the original source of the information."
      },
      {
        "type": "paragraph",
        "text": "If the news came from a press release, read the press release. If it came from an SEC filing, read the filing. If it came from a regulatory decision, find the relevant official notice."
      },
      {
        "type": "paragraph",
        "text": "Social media summaries can be useful for discovery, but they should not replace the original document."
      },
      {
        "type": "heading",
        "text": "Check Whether the Information is Material"
      },
      {
        "type": "paragraph",
        "text": "Not all information is important. A useful question is whether the event changes revenue potential, costs, risk, survival, ownership, financing or strategic value."
      },
      {
        "type": "list",
        "items": [
          "Does it affect future revenue?",
          "Does it reduce or increase risk?",
          "Does it change the cash position?",
          "Does it involve dilution?",
          "Does it improve or weaken the company's strategy?",
          "Does it change investor expectations?"
        ]
      },
      {
        "type": "heading",
        "text": "Understand the Business Context"
      },
      {
        "type": "paragraph",
        "text": "A catalyst cannot be judged properly without understanding the company behind it."
      },
      {
        "type": "paragraph",
        "text": "A contract, approval or financing event means different things depending on the size, cash position, revenue base and history of the company."
      },
      {
        "type": "paragraph",
        "text": "Investors should ask whether the event is genuinely meaningful relative to the company's existing position."
      },
      {
        "type": "heading",
        "text": "Compare With Similar Historical Events"
      },
      {
        "type": "paragraph",
        "text": "Markets often rhyme. Looking at how similar events affected similar companies can help build context."
      },
      {
        "type": "paragraph",
        "text": "This does not mean history will repeat exactly, but it can help investors understand whether the current reaction is unusual, reasonable or exaggerated."
      },
      {
        "type": "heading",
        "text": "Watch Price and Volume"
      },
      {
        "type": "paragraph",
        "text": "Evidence is not only found in documents. It is also found in market behaviour."
      },
      {
        "type": "paragraph",
        "text": "Volume shows attention. Price action shows how buyers and sellers are responding. Sustained strength may suggest real demand, while a quick spike and fade may suggest a weaker reaction."
      },
      {
        "type": "heading",
        "text": "Look for Contradicting Evidence"
      },
      {
        "type": "paragraph",
        "text": "Strong research is not just about finding reasons to agree with your first idea."
      },
      {
        "type": "paragraph",
        "text": "Investors should actively look for information that challenges their view. This may include dilution risk, weak financial terms, cash burn, debt, regulatory uncertainty or poor historical execution."
      },
      {
        "type": "heading",
        "text": "Build a Simple Evidence Checklist"
      },
      {
        "type": "list",
        "items": [
          "Original source found",
          "Information is new",
          "Information is material",
          "Financial terms checked",
          "Company size considered",
          "Dilution risk reviewed",
          "Market reaction observed",
          "Volume confirms attention",
          "Risks identified",
          "View updated if evidence changes"
        ]
      },
      {
        "type": "paragraph",
        "text": "A checklist reduces emotional decision-making and makes the research process easier to repeat."
      },
      {
        "type": "heading",
        "text": "Avoid False Conviction"
      },
      {
        "type": "paragraph",
        "text": "False conviction often comes from repetition rather than evidence. Seeing the same bullish claim repeated across social media does not make it stronger."
      },
      {
        "type": "paragraph",
        "text": "Conviction should increase when evidence improves, not simply because more people are talking about the stock."
      },
      {
        "type": "heading",
        "text": "Know When to Update Your View"
      },
      {
        "type": "paragraph",
        "text": "Evidence-based conviction is not stubbornness."
      },
      {
        "type": "paragraph",
        "text": "If new information weakens the original thesis, the view should change. Good research includes the ability to admit when the evidence no longer supports the idea."
      },
      {
        "type": "heading",
        "text": "How Obtriq Helps"
      },
      {
        "type": "paragraph",
        "text": "Obtriq is designed to help investors organise official and credible market information so they can evaluate evidence more efficiently."
      },
      {
        "type": "paragraph",
        "text": "By focusing on source documents, filings, company announcements and structured research, Obtriq supports a more disciplined approach to market analysis."
      },
      {
        "type": "heading",
        "text": "Key Takeaways"
      },
      {
        "type": "paragraph",
        "text": "Evidence-based conviction comes from verified information, context and market confirmation."
      },
      {
        "type": "paragraph",
        "text": "It does not guarantee that an investment or trade will work, but it helps investors avoid making decisions based only on emotion, hype or incomplete information."
      },
      {
        "type": "paragraph",
        "text": "A repeatable process is more valuable than a single lucky decision."
      },
      {
        "type": "heading",
        "text": "Frequently Asked Questions"
      },
      {
        "type": "subheading",
        "text": "Does conviction mean being certain?"
      },
      {
        "type": "paragraph",
        "text": "No. Conviction means having a reasoned view based on evidence. It does not mean certainty."
      },
      {
        "type": "subheading",
        "text": "What is the first step in building conviction?"
      },
      {
        "type": "paragraph",
        "text": "The first step is to find and read the original source of the information."
      },
      {
        "type": "subheading",
        "text": "Can price action be part of the evidence?"
      },
      {
        "type": "paragraph",
        "text": "Yes. Price action and volume can show how the market is responding to the information."
      },
      {
        "type": "subheading",
        "text": "Should I change my view if new evidence appears?"
      },
      {
        "type": "paragraph",
        "text": "Yes. Evidence-based conviction should update when the facts change."
      }
    ]
  }
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides[slug];

  if (!guide) {
    return {
      title: "Guide Not Found | Obtriq",
      description: "The requested Obtriq guide could not be found.",
    };
  }

  return {
    title: guide.seoTitle,
    description: guide.metaDescription,
  };
}


function getSectionVisualKind(text: string): VisualKind | null {
  const value = text.toLowerCase();

  if (value.includes("dilution") || value.includes("shareholders")) return "dilution";
  if (value.includes("press release") || value.includes("sec filing")) return "comparison";
  if (value.includes("catalyst") || value.includes("materiality")) return "catalyst";
  if (value.includes("news") || value.includes("market")) return "news";
  if (value.includes("mistake") || value.includes("weak") || value.includes("negative")) return "warning";
  if (value.includes("takeaway") || value.includes("check") || value.includes("question")) return "checklist";
  if (value.includes("conviction") || value.includes("evidence")) return "conviction";
  if (value.includes("8-k") || value.includes("timing") || value.includes("source")) return "filing";

  return null;
}

function GuideVisual({
  kind,
  title,
  compact = false,
}: {
  kind: VisualKind;
  title: string;
  compact?: boolean;
}) {
  const height = compact ? "h-48" : "h-72";

  return (
    <div
      className={`relative my-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm ${height}`}
      aria-label={title}
      role="img"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.20),_transparent_36%),linear-gradient(135deg,_#ffffff_0%,_#eef5ff_48%,_#f8fafc_100%)]" />
      <div className="absolute right-8 top-8 h-28 w-28 rounded-full bg-[#2563eb]/10" />
      <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-[#071a3d]/10" />

      {kind === "filing" && (
        <div className="absolute inset-0 flex items-center justify-center px-8">
          <div className="grid w-full max-w-2xl grid-cols-3 items-center gap-5">
            {["Company event", "SEC 8-K", "Market reaction"].map((label, i) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white/90 p-5 text-center shadow-sm">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563eb]/10 text-xl font-bold text-[#2563eb]">
                  {i + 1}
                </div>
                <p className="text-sm font-semibold text-[#071a3d]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "news" && (
        <div className="absolute inset-0 flex items-center justify-center px-8">
          <div className="w-full max-w-2xl rounded-3xl bg-white/90 p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2563eb]">Market News</p>
                <p className="mt-1 text-2xl font-semibold text-[#071a3d]">Expectations change</p>
              </div>
              <div className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">Volume ↑</div>
            </div>
            <div className="flex h-28 items-end gap-3">
              {[34, 58, 44, 76, 52, 92, 68, 108].map((h, i) => (
                <div key={i} className="flex-1 rounded-t-lg bg-[#2563eb]/80" style={{ height: `${h}px` }} />
              ))}
            </div>
          </div>
        </div>
      )}

      {kind === "comparison" && (
        <div className="absolute inset-0 grid grid-cols-2 gap-5 p-8">
          <div className="rounded-3xl bg-white/90 p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2563eb]">SEC Filing</p>
            <p className="mt-4 text-2xl font-semibold text-[#071a3d]">Formal detail</p>
            <div className="mt-6 space-y-3">
              <div className="h-3 rounded bg-slate-200" />
              <div className="h-3 w-5/6 rounded bg-slate-200" />
              <div className="h-3 w-2/3 rounded bg-slate-200" />
            </div>
          </div>
          <div className="rounded-3xl bg-[#071a3d] p-6 text-white shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">Press Release</p>
            <p className="mt-4 text-2xl font-semibold">Headline story</p>
            <div className="mt-6 space-y-3">
              <div className="h-3 rounded bg-white/25" />
              <div className="h-3 w-4/5 rounded bg-white/25" />
              <div className="h-3 w-3/5 rounded bg-white/25" />
            </div>
          </div>
        </div>
      )}

      {kind === "dilution" && (
        <div className="absolute inset-0 grid grid-cols-2 items-center gap-6 px-8">
          <div className="rounded-3xl bg-white/90 p-6 text-center shadow-sm">
            <div className="mx-auto h-32 w-32 rounded-full bg-[conic-gradient(#2563eb_0_36deg,#dbeafe_36deg_360deg)]" />
            <p className="mt-4 text-sm font-semibold text-[#071a3d]">Before: larger ownership slice</p>
          </div>
          <div className="rounded-3xl bg-white/90 p-6 text-center shadow-sm">
            <div className="mx-auto h-32 w-32 rounded-full bg-[conic-gradient(#2563eb_0_18deg,#dbeafe_18deg_360deg)]" />
            <p className="mt-4 text-sm font-semibold text-[#071a3d]">After: smaller ownership slice</p>
          </div>
        </div>
      )}

      {kind === "catalyst" && (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="grid w-full max-w-2xl grid-cols-2 gap-4">
            {["Official source", "Material impact", "Surprise", "Volume response"].map((label) => (
              <div key={label} className="rounded-2xl bg-white/90 p-5 shadow-sm">
                <div className="mb-3 h-2 w-16 rounded-full bg-[#2563eb]" />
                <p className="text-lg font-semibold text-[#071a3d]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "conviction" && (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="w-full max-w-2xl rounded-3xl bg-white/90 p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2563eb]">Evidence Checklist</p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {["Original source", "Materiality", "Market reaction", "Contradicting evidence"].map((label) => (
                <div key={label} className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2563eb] text-sm font-bold text-white">✓</span>
                  <span className="text-sm font-semibold text-[#071a3d]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {kind === "checklist" && (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="w-full max-w-xl rounded-3xl bg-white/90 p-6 shadow-sm">
            {["Find the source", "Check the detail", "Compare the reaction"].map((label) => (
              <div key={label} className="mb-4 flex items-center gap-4 last:mb-0">
                <span className="h-8 w-8 rounded-lg bg-[#2563eb]/15" />
                <span className="text-lg font-semibold text-[#071a3d]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "warning" && (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="max-w-xl rounded-3xl border border-amber-200 bg-amber-50/90 p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-200 text-3xl font-bold text-amber-800">!</div>
            <p className="text-2xl font-semibold text-[#071a3d]">Check the detail before reacting</p>
          </div>
        </div>
      )}

      {kind === "market" && (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="flex h-36 w-full max-w-2xl items-end gap-3 rounded-3xl bg-white/90 p-6 shadow-sm">
            {[60, 84, 54, 110, 92, 130, 96].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-xl bg-[#071a3d]/80" style={{ height: `${h}px` }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RenderBlock({
  block,
  index,
}: {
  block: ContentBlock;
  index: number;
}) {
  switch (block.type) {
    case "heading": {
      const visualKind = getSectionVisualKind(block.text);

      return (
        <section key={index}>
          <h2 className="mt-12 text-3xl font-semibold tracking-tight text-[#071a3d]">
            {block.text}
          </h2>

          {visualKind && (
            <GuideVisual
              kind={visualKind}
              title={`${block.text} illustration`}
              compact
            />
          )}
        </section>
      );
    }

    case "subheading":
      return (
        <h3
          key={index}
          className="mt-8 text-2xl font-semibold tracking-tight text-[#071a3d]"
        >
          {block.text}
        </h3>
      );

    case "list":
      return (
        <ul
          key={index}
          className="ml-6 list-disc space-y-2 text-lg leading-8 text-slate-700"
        >
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );

    case "quote":
      return (
        <blockquote
          key={index}
          className="border-l-4 border-[#2563eb] bg-white px-5 py-4 text-lg font-medium text-[#071a3d]"
        >
          “{block.text}”
        </blockquote>
      );

    default:
      return (
        <p key={index} className="text-lg leading-8 text-slate-700">
          {block.text}
        </p>
      );
  }
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = guides[slug];

  if (!guide) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-4xl font-semibold text-[#071a3d]">
          Guide not found
        </h1>

        <p className="mt-4 text-slate-600">Slug: {slug}</p>

        <Link href="/" className="mt-6 inline-block text-[#2563eb]">
          Back to Obtriq
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-[#f7f9fc]">
      <article className="mx-auto max-w-4xl px-6 py-20">
        <Link href="/#learn" className="text-sm font-semibold text-[#2563eb]">
          ← Back to Research Library
        </Link>

        <h1 className="mt-8 text-5xl font-semibold tracking-tight text-[#071a3d]">
          {guide.title}
        </h1>

        <p className="mt-6 text-xl leading-8 text-slate-600">
          {guide.metaDescription}
        </p>

        <GuideVisual kind={guide.heroVisual} title={`${guide.title} illustration`} />

        <div className="mt-10 space-y-6">
          {guide.content.map((block, index) => (
            <RenderBlock key={index} block={block} index={index} />
          ))}
        </div>
      </article>
    </main>
  );
}
