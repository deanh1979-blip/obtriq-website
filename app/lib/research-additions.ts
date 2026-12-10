import type {Guide} from "./research-types";
export const additionalGuides: Record<string,Guide> = {
  "how-to-read-a-10-k": {
    title: "How to read a 10-K: connect the business, risks and results",
    seoTitle: "How to Read a 10-K: A Practical Research Framework",
    slug: "/research-library/how-to-read-a-10-k", heroVisual: "filing",category: "Annual reports",
    metaDescription: "Read a company’s annual report with a practical framework linking Business, Risk Factors, MD&A and financial statements. Includes SEC source links.",
    sources:[{title:"SEC Investor Bulletin: How to Read a 10-K",url:"https://www.sec.gov/files/reada10k.pdf"}],
    related:["10-k-vs-10-q","cash-flow-vs-profit","finding-company-filings-on-edgar"],
    content:[
      {type:"paragraph",text:"A long annual report becomes more useful when you give each section a question. Start with what the company does, investigate what could disrupt it, then compare management’s explanation with the reported figures. The aim is a connected research note, not a reading-speed contest."},
      {type:"heading",text:"Start with the business model"},
      {type:"paragraph",text:"Form 10-K is an annual report used by most US public companies. Its Business section describes the company’s operations; Risk Factors discusses important risks; Management’s Discussion and Analysis, often shortened to MD&A, presents management’s perspective on the financial results. Non-US issuers may report on different forms. The SEC’s guide explains the sections and their limitations."},
      {type:"list",items:["Write a one-sentence description of what customers pay for.","Identify the part of the business most relevant to the question you are investigating.","Note terms you cannot yet explain. Follow references rather than substituting a familiar business model."]},
      {type:"heading",text:"Read the risks against that model"},
      {type:"paragraph",text:"Turn the business description into questions for the risk section. If your note depends on one customer relationship, look for the relevant concentration disclosure. If it depends on a new facility, ask what financing, construction or operating uncertainties remain. These are prompts for investigation, not assumptions about a particular company."},
      {type:"heading",text:"Compare explanation with evidence"},
      {type:"paragraph",text:"The report’s financial statements and notes supply context for management’s explanation. Keep the accounting period and units beside each figure. Follow a cited note before deciding what a change means. An attractive sentence and a useful research conclusion are different things."},
      {type:"list",items:["What changed, compared with which period?","Where is that change visible in the statements or notes?","Which part is reported fact, which is management’s interpretation, and which is your own inference?","What evidence would make you revise the explanation?"]},
      {type:"heading",text:"Finish with a short evidence map"},
      {type:"paragraph",text:"Record a source link, the relevant section, your interpretation and the unresolved question. Revisit the same map when a new quarterly or current report arrives. Do not turn this starting framework into an exhaustive checklist: the next useful question depends on the business and the disclosure."}
    ]
  },
  "10-k-vs-10-q": {
    title: "10-K vs 10-Q: what changes between annual and quarterly reports?",
    seoTitle: "10-K vs 10-Q: Annual and Quarterly Reports Explained",
    slug:"/research-library/10-k-vs-10-q",heroVisual:"comparison",category:"Reporting periods",
    metaDescription:"Understand the different roles of 10-K and 10-Q reports, compare consistent periods and build an annual-to-quarterly research workflow.",
    sources:[{title:"SEC Form 10-Q and its reporting instructions",url:"https://www.sec.gov/files/form10-q.pdf"},{title:"SEC Form 10-K",url:"https://www.sec.gov/files/form10-k.pdf"}],
    related:["how-to-read-a-10-k","cash-flow-vs-profit","what-is-an-8-k-filing"],
    content:[
      {type:"paragraph",text:"An annual report establishes a broad picture. A quarterly report helps you investigate how that picture is changing. Read them as connected documents rather than interchangeable snapshots."},
      {type:"heading",text:"Different reporting jobs"},
      {type:"paragraph",text:"Form 10-K is an annual report. Form 10-Q covers each of the first three fiscal quarters; a separate fourth-quarter 10-Q is not required. Its financial information includes interim financial statements and MD&A, alongside other disclosures such as changes in risk factors. The forms and applicable rules determine what an issuer must provide."},
      {type:"heading",text:"Check the period before the percentage"},
      {type:"paragraph",text:"Quarterly reports can present both a quarter and a year-to-date period. A useful comparison needs matching dates, durations, units and definitions. A fiscal quarter is not necessarily the same as a calendar quarter. Do not compare a cumulative figure with a single quarter and call the difference growth."},
      {type:"list",items:["Copy the exact column heading into your note.","Check whether a figure covers three months, six months or nine months.","Keep the prior-year comparison beside the current period.","Investigate changes in presentation, accounting treatment or business composition before drawing a like-for-like conclusion."]},
      {type:"heading",text:"Build an update note, not a second annual report"},
      {type:"paragraph",text:"Take one question from the annual report and trace it into the new quarter. Summarise what is newly disclosed, what remains uncertain and where you need a further source. For example, a research note about demand should identify the actual disclosed evidence rather than treating one favourable management phrase as a complete answer."},
      {type:"heading",text:"Keep current reports in the same timeline"},
      {type:"paragraph",text:"A company event can occur between periodic reports. When reading an 8-K alongside a 10-Q, keep the event date, report period and filing date separate. A later disclosure may clarify the earlier picture, but it was not information available to a researcher at the earlier time."}
    ]
  },
  "cash-flow-vs-profit": {
    title:"Cash flow vs profit: two questions for the same business",
    seoTitle:"Cash Flow vs Profit: Reading Financial Statements Together",
    slug:"/research-library/cash-flow-vs-profit",heroVisual:"checklist",category:"Financial statements",
    metaDescription:"Learn why reported profit and cash movement answer different questions, and how to connect the income statement, cash-flow statement and notes.",
    sources:[{title:"SEC Beginners’ Guide to Financial Statements",url:"https://www.sec.gov/investor/pubs/begfinstmtguide.htm"}],
    related:["10-k-vs-10-q","how-to-read-a-10-k","non-gaap-earnings-reconciliation"],
    content:[
      {type:"paragraph",text:"A profitable period and an increase in cash are not the same observation. Before treating either as a verdict on a business, identify which question the figure answers and what the other statements add."},
      {type:"heading",text:"What each statement tells you"},
      {type:"paragraph",text:"An income statement reports revenue, expenses and profit or loss over a period. A balance sheet describes assets, liabilities and shareholders’ equity at a point in time. A cash-flow statement explains cash movements, grouped into operating, investing and financing activities. Accounting income and cash movement can differ; the statements should be read together with their notes."},
      {type:"heading",text:"Start with a bridge, not a judgement"},
      {type:"paragraph",text:"Place the reported profit figure beside operating cash flow for the same period. Then investigate the reconciliation and notes. Ask which differences are explained by non-cash items or the timing of operating receipts and payments. A difference is a research question; its existence alone does not prove that reporting is poor or that a business is strong."},
      {type:"list",items:["Are the dates, currency and units consistent?","What items explain the difference between the starting income figure and operating cash flow?","Is a large cash movement connected to investment activity or financing rather than day-to-day operations?","What is explained in a note rather than on the face of the statement?"]},
      {type:"heading",text:"Keep a hypothetical example clearly hypothetical"},
      {type:"paragraph",text:"Imagine a fictional company reports a profitable period while customers have not yet paid some invoices. That illustration prompts a question about receivables and collection timing. It does not establish that any real company is experiencing a collection problem. The next step in a real investigation is the issuer’s statement and supporting notes, not extending the example into a prediction."},
      {type:"heading",text:"Compare definitions before comparing businesses"},
      {type:"paragraph",text:"If a presentation introduces a cash measure such as free cash flow, look for its definition and calculation. Write the definition in your note before making a comparison. Avoid silently treating a company-defined measure as interchangeable with a line item from another company’s financial statements."}
    ]
  },
  "finding-company-filings-on-edgar": {
    title:"How to find company filings on EDGAR",
    seoTitle:"How to Find SEC Filings on EDGAR: A Source-First Workflow",
    slug:"/research-library/finding-company-filings-on-edgar",heroVisual:"filing",category:"Original sources",
    metaDescription:"Find an issuer, select the relevant filing, follow its exhibits and retain a useful source reference using the SEC’s official EDGAR search tools.",
    sources:[{title:"SEC Search Filings: official EDGAR tools",url:"https://www.sec.gov/search-filings"},{title:"SEC EDGAR company search",url:"https://www.sec.gov/edgar/search/"}],
    related:["what-is-an-8-k-filing","sec-filings-vs-press-releases","how-to-read-a-10-k"],
    content:[
      {type:"paragraph",text:"A reusable research note should lead another reader back to the disclosure, not merely to a screenshot of a headline. EDGAR is the SEC’s public filing system; its official search tools provide a starting point for finding those documents."},
      {type:"heading",text:"Identify the issuer first"},
      {type:"paragraph",text:"Start from the SEC’s Search Filings page and choose the appropriate company or full-text search. Check the company name and identifier against the issuer you intended to investigate. A similar name is not sufficient evidence that you have found the right entity."},
      {type:"list",items:["Confirm the issuer rather than relying only on an abbreviated name.","Choose the filing type and date range relevant to your question.","Retain the filing date and the report or event period separately.","Check whether a later amendment changes the document you are using."]},
      {type:"heading",text:"Follow the document trail"},
      {type:"paragraph",text:"Open the relevant report, then follow its references and exhibits. Keep the document’s own scope in view: a referenced exhibit may contain conditions that a headline leaves out. If the evidence you need is missing, record the gap rather than filling it with an assumption."},
      {type:"heading",text:"Make the citation useful"},
      {type:"paragraph",text:"A practical source note records the issuer, filing type, filing date, document link and relevant item or section. Add a short description of the statement you are relying on. Separate a direct statement from your interpretation so that another person can reproduce the reading."},
      {type:"heading",text:"Keep this a reading workflow"},
      {type:"paragraph",text:"This guide describes using the SEC’s public research pages. It does not grant permission to redistribute third-party content or to run an automated collection service. Software collection has separate access and fair-access requirements; use the current SEC developer guidance when designing it. Finding a filing is also not independent verification of every assertion made by an issuer."}
    ]
  },
  "non-gaap-earnings-reconciliation": {
    title:"Reading adjusted earnings: start with the reconciliation",
    seoTitle:"GAAP vs Non-GAAP Earnings: Reading the Reconciliation",
    slug:"/research-library/non-gaap-earnings-reconciliation",heroVisual:"comparison",category:"Earnings research",
    metaDescription:"Investigate an adjusted earnings measure by finding the comparable GAAP figure, checking exclusions and comparing definitions across reporting periods.",
    sources:[{title:"SEC staff guidance: Non-GAAP Financial Measures",url:"https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"}],
    related:["cash-flow-vs-profit","sec-filings-vs-press-releases","how-to-build-evidence-based-conviction"],
    content:[
      {type:"paragraph",text:"An adjusted earnings figure becomes more useful when you can explain the bridge to its accounting counterpart. Treat the label as the beginning of the investigation, rather than assuming every company uses the same definition."},
      {type:"heading",text:"Find the comparable measure"},
      {type:"paragraph",text:"A non-GAAP measure adjusts a financial measure prepared under generally accepted accounting principles. SEC requirements and staff guidance address presentation, reconciliation and potentially misleading adjustments. The existence of a reconciliation does not by itself make every adjustment informative or every comparison appropriate."},
      {type:"heading",text:"Read each adjustment as a question"},
      {type:"paragraph",text:"Locate the company’s definition, the comparable GAAP measure and the reconciliation. Ask what each adjustment removes or adds, why management considers the measure useful and whether the same approach was used in the comparison period. Do not assume a recurring expense becomes irrelevant because a presentation excludes it."},
      {type:"list",items:["Which GAAP figure is the comparison starting point?","Which named adjustments explain the difference?","Did the definition or treatment change from the earlier period?","Does the discussion clearly distinguish the adjusted measure from the GAAP result?","What question does management say the measure helps answer?"]},
      {type:"heading",text:"Avoid a label-only peer comparison"},
      {type:"paragraph",text:"Two presentations can use similar adjusted labels while excluding different items. Place the definitions beside each other before comparing the figures. If you cannot explain the difference, say that the measures are not yet comparable rather than supplying a confident ranking."},
      {type:"heading",text:"Keep the research conclusion narrower than the headline"},
      {type:"paragraph",text:"A useful note might conclude that a particular adjustment explains part of the difference between two reported measures. That is narrower and easier to check than saying an earnings release was good or bad. Read the underlying statements and notes before extending that observation into a view of the business."}
    ]
  },
  "historical-examples-vs-track-record": {
    title:"A highlight is not a track record: questions for historical evidence",
    seoTitle:"Historical Examples vs a Track Record: Selection Bias Explained",
    slug:"/research-library/historical-examples-vs-track-record",heroVisual:"checklist",category:"Research discipline",
    metaDescription:"Evaluate historical examples by checking the full sample, selection rules, failures and measurement window. No Obtriq performance figures or predictions.",
    sources:[{title:"SEC Investor Bulletin: Performance Claims",url:"https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47"}],
    related:["how-to-build-evidence-based-conviction","what-makes-a-catalyst-worth-studying","methodology"],
    content:[
      {type:"paragraph",text:"One memorable example can explain an idea. It cannot tell you how reliably that idea worked across all the cases that mattered. Before evaluating a showcase, ask about the denominator: what belongs in the complete set?"},
      {type:"heading",text:"Define the sample before the outcome"},
      {type:"paragraph",text:"Write the inclusion rule before looking for successes. Record the period, event types and data availability you intended to study. If the rule changes after the results are visible, preserve the original version and explain the change rather than presenting the revised set as if it had always been the plan."},
      {type:"heading",text:"Look for the missing cases"},
      {type:"paragraph",text:"The SEC’s investor guidance warns that performance presentations can highlight favourable periods or profitable examples while omitting unfavourable ones. It also distinguishes actual performance from hypothetical back-tests and explains that past results cannot predict future results. These distinctions matter before any calculation is interpreted."},
      {type:"list",items:["Are failures and inconclusive outcomes retained?","Are missing observations clearly marked rather than silently removed?","Do repeated events from one company dominate the examples?","Would another researcher using the stated rule find the same sample?"]},
      {type:"heading",text:"Keep the measurement window consistent"},
      {type:"paragraph",text:"An example selected at its most flattering moment answers a different question from a result measured at a fixed interval. State when observation begins, when it ends and which price or outcome definition is used. If you compare windows, label them separately. An event-time research record is not automatically an achievable trading return."},
      {type:"heading",text:"Make uncertainty visible"},
      {type:"paragraph",text:"End a historical research note with what is known, what could not be measured and what the sample cannot establish. Similar-looking examples may help formulate a question; they do not prove causation or establish the probability of a future outcome. This guide contains no Obtriq performance record, recommendation or return projection."}
    ]
  }
};
