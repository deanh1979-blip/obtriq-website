import ProjectUpdateInvite from "../../components/ProjectUpdateInvite";
import {ArticleIllustration,ResearchFlow} from "../../components/ResearchVisuals";
import {notFound} from "next/navigation";
import Link from "next/link";
import type {Metadata} from "next";
import {guides,guideWords,sectionId} from "../../lib/research-guides";
import type {ContentBlock} from "../../lib/research-types";
import {canonical} from "../../../lib/site";
import {breadcrumbs,jsonLd,publisher,socialMetadata} from "../../../lib/seo";

type PageProps={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return Object.keys(guides).map(slug=>({slug}));}
export async function generateMetadata({params}:PageProps):Promise<Metadata>{
 const {slug}=await params;const guide=guides[slug];
 return guide?socialMetadata(guide.seoTitle,guide.metaDescription,guide.slug,"article"):{title:"Guide not found",robots:{index:false,follow:false}};
}
function RenderBlock({block,index}:{block:ContentBlock;index:number}){
 switch(block.type){
  case "heading":return <h2 id={sectionId(block.text,index)} className="guide-heading">{block.text}</h2>;
  case "subheading":return <h3>{block.text}</h3>;
  case "list":return <ul>{block.items.map((item,n)=><li key={n}>{item}</li>)}</ul>;
  case "quote":return <blockquote>“{block.text}”</blockquote>;
  default:return <p>{block.text}</p>;
 }
}
export default async function GuidePage({params}:PageProps){
 const {slug}=await params;const guide=guides[slug];if(!guide)notFound();
 const words=guideWords(guide),minutes=Math.max(2,Math.ceil(words/220));
 const headings=guide.content.flatMap((block,index)=>block.type==="heading"?[{text:block.text,id:sectionId(block.text,index)}]:[]);
 const related=(guide.related||[]).filter(s=>guides[s]);
 const structured={"@context":"https://schema.org","@type":"Article",headline:guide.title,description:guide.metaDescription,mainEntityOfPage:canonical(guide.slug),url:canonical(guide.slug),author:publisher,publisher,image:canonical("/social-preview.png"),inLanguage:"en-GB",articleSection:guide.category,wordCount:words,citation:guide.sources?.map(s=>s.url),isAccessibleForFree:true};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(structured)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(breadcrumbs([{name:"Obtriq",path:"/"},{name:"Research library",path:"/learn"},{name:guide.title,path:guide.slug}]))}}/>
  <section className="page-hero"><div className="wrap"><nav className="guide-breadcrumbs" aria-label="Breadcrumb"><Link href="/">Obtriq</Link><span aria-hidden="true"> / </span><Link href="/learn">Research library</Link><span aria-hidden="true"> / </span><span aria-current="page">{guide.category||"Research methods"}</span></nav><p className="eyebrow">{guide.category||"RESEARCH METHODS"}</p><h1>{guide.title}</h1><p className="intro">{guide.metaDescription}</p><p className="guide-byline">By Obtriq · {minutes} minute read · Educational research methods</p></div></section>
  <article className="article-body wrap guide-reading">{["what-is-an-8-k-filing","what-is-dilution","how-to-build-evidence-based-conviction"].includes(slug) && <ArticleIllustration title={guide.title} kind={slug==="what-is-dilution"?"capital":slug==="what-is-an-8-k-filing"?"filing":"evidence"}/>}<p className="notice">Educational guide. Check original disclosures and the applicable reporting rules. This is not an investment recommendation or evidence of Obtriq performance.</p>
   {["acquisition-announcement-vs-completion","reading-fda-company-announcements","researching-commercial-contract-announcements"].includes(slug) && <ResearchFlow/>}
   <nav className="guide-contents" aria-label="In this guide"><h2>In this guide</h2><ol>{headings.map(h=><li key={h.id}><a href={"#"+h.id}>{h.text}</a></li>)}</ol></nav>
   <div className="guide-prose">{guide.content.map((block,index)=><RenderBlock key={index} block={block} index={index}/>)}</div>
   {!!guide.sources?.length&&<section className="guide-sources" aria-labelledby="sources"><h2 id="sources">Original sources and further reading</h2><p>The linked official materials support further investigation. Obtriq’s checklists and research prompts are educational commentary; a source link is not endorsement by the SEC.</p><ul>{guide.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}<span className="sr-only"> (opens a new tab)</span></a></li>)}</ul></section>}
   <ProjectUpdateInvite/>
   <section className="guide-related" aria-labelledby="related-guides"><h2 id="related-guides">Continue your research</h2><div className="learn-list">{related.map(s=><Link key={s} className="guide-entry" href={guides[s].slug}><span className="eyebrow">{guides[s].category}</span><h3>{guides[s].title}</h3><p>{guides[s].metaDescription}</p></Link>)}</div><p><Link href="/methodology">Explore Obtriq’s research methodology</Link> · <Link href="/learn">All research guides</Link></p></section>
  </article></>;
}
