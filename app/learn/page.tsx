import ProjectUpdateInvite from "../components/ProjectUpdateInvite";
import type {Metadata} from "next";
import Link from "next/link";
import {Shell} from "../components/ResearchSite";
import {guideEntries,guideWords} from "../lib/research-guides";
import {canonical} from "../../lib/site";
import {jsonLd,socialMetadata,breadcrumbs} from "../../lib/seo";
export const metadata:Metadata=socialMetadata("Stock Research Education: SEC Filings & Research Methods","Explore source-linked guides to SEC filings, financial statements, catalysts and evidence-based stock research. Free educational reading from Obtriq.","/learn");
const paths=[
 {title:"Investigate company catalysts",description:"Read event stage, conditions and economic meaning before drawing a conclusion.",slugs:["acquisition-announcement-vs-completion","reading-fda-company-announcements","researching-commercial-contract-announcements"]},
 {title:"Start with original sources",description:"Find an issuer’s disclosure and understand which document you are reading.",slugs:["finding-company-filings-on-edgar","what-is-an-8-k-filing","sec-filings-vs-press-releases"]},
 {title:"Connect the financial picture",description:"Read reporting periods, business context and accounting measures together.",slugs:["how-to-read-a-10-k","10-k-vs-10-q","cash-flow-vs-profit","non-gaap-earnings-reconciliation","what-is-dilution"]},
 {title:"Investigate before concluding",description:"Question materiality, selection and the strength of the evidence.",slugs:["why-do-stocks-move-on-news","what-makes-a-catalyst-worth-studying","how-to-build-evidence-based-conviction","historical-examples-vs-track-record"]}
];
export default function Page(){
 const collection={"@context":"https://schema.org","@type":"CollectionPage",name:"Obtriq Research Library",description:"Original educational guides to financial research methods.",url:canonical("/learn"),inLanguage:"en-GB",mainEntity:{"@type":"ItemList",numberOfItems:guideEntries.length,itemListElement:guideEntries.map(([slug,g],index)=>({"@type":"ListItem",position:index+1,name:g.title,url:canonical("/research-library/"+slug)}))}};
 return <Shell><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(collection)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(breadcrumbs([{name:"Obtriq",path:"/"},{name:"Research library",path:"/learn"}]))}}/>
 <section className="page-hero"><div className="wrap"><p className="eyebrow">THE RESEARCH LIBRARY</p><h1>Understand what you are researching.</h1><p className="intro">Source-linked guides to company disclosures, financial statements and a disciplined research process. Start with a question, keep the evidence in view and know what remains uncertain.</p><nav className="topic-nav" aria-label="Research learning paths">{paths.map((p,index)=><a key={p.title} href={"#path-"+index}>{p.title}</a>)}</nav></div></section>
 <div className="article-body wrap"><ProjectUpdateInvite/>{paths.map((path,index)=><section key={path.title} id={"path-"+index} className="guide-learning-path"><h2>{path.title}</h2><p>{path.description}</p><div className="learn-list">{path.slugs.map(slug=>{const guide=guideEntries.find(([s])=>s===slug)?.[1];return guide?<Link className="guide-entry" key={slug} href={guide.slug}><span className="eyebrow">{guide.category}</span><h3>{guide.title}</h3><p>{guide.metaDescription}</p><span className="guide-link">Read guide · {Math.max(2,Math.ceil(guideWords(guide)/220))} min</span></Link>:null;})}</div></section>)}<section className="guide-sources"><h2>Read with the source in view</h2><p>These guides offer research education, not personalised advice or performance claims. Links lead to the relevant official material and related topics so you can investigate beyond a summary.</p><p><Link href="/methodology">How Obtriq approaches evidence and uncertainty</Link> · <Link href="/risk-disclaimer">Research limitations</Link></p></section></div></Shell>;
}
