
import Link from "next/link";
import { FileText, ChartNoAxesColumnIncreasing, Target, TrendingUp, Radio, Monitor, Smartphone, Layers3, ArrowRight } from 'lucide-react';
import { Shell, Action } from './components/ResearchSite';
import { educationOnly } from "../lib/public-release";
import AnnotatedWorkspace from "./components/AnnotatedWorkspace";
import {ResearchFlow, LiveVisual, ArticleIllustration} from "./components/ResearchVisuals";
import ProductDevice from './components/ProductDevice';

const features=[
  {Icon:FileText,title:'Multi-Source Research',text:'SEC filings, company news and historical context',href:'/platform#filings'},
  {Icon:ChartNoAxesColumnIncreasing,title:'IQ Scoring',text:'Event context and historical comparisons',href:'/methodology#scoring'},
  {Icon:Target,title:'Ranked Opportunities',text:'Research priorities, with uncertainty in view',href:'/methodology'},
  {Icon:TrendingUp,title:'T+1 Outcome Review',text:'Follow the record of what happened next',href:'/performance'},
  {Icon:Radio,title:'Obtriq LIVE',text:'Research-led broadcasts and education',href:'/live'},
];
export default function Home(){return <Shell>
  <section className="approved-hero" id="research"><div className="wrap approved-hero-grid"><div className="approved-hero-copy"><p className="eyebrow">FINANCIAL RESEARCH & MARKET INTELLIGENCE</p><h1>Signal over <em>noise.</em></h1><p className="hero-description">Connect company disclosures, market catalysts and historical context. Spend less time piecing the story together — and more time investigating what matters.</p><div className="actions"><Action href="/platform">Explore the platform <ArrowRight aria-hidden="true"/></Action><Action secondary href={educationOnly ? "/learn" : "/pricing"}>{educationOnly ? "Explore research guides" : "View pricing"}</Action></div><div className="approved-hero-formats"><Link href="/desktop"><Monitor aria-hidden="true"/>Desktop app</Link><Link href="/mobile"><Smartphone aria-hidden="true"/>Mobile app</Link><Link href="/methodology"><Layers3 aria-hidden="true"/>Research platform</Link></div>{educationOnly && <p className="form-note">Software in development. Explore the approach and follow our research.</p>}</div><ProductDevice/></div></section>
  <section className="approved-feature-strip" id="product" aria-label="Obtriq research capabilities"><div className="wrap">{features.map(({Icon,title,text,href})=><a href={href} key={title}><Icon aria-hidden="true"/><h2>{title}</h2><p>{text}</p></a>)}</div></section>
  <section className="section research-story" id="ask"><div className="wrap"><div className="section-row"><div><p className="eyebrow">THE OBTRIQ APPROACH</p><h2>From events to opportunity.</h2></div><p>Bring the announcement, its context and the historical record into one connected investigation.</p></div><ResearchFlow/><Link className="text-link" href="/methodology">Discover the research methodology →</Link></div></section>
  <AnnotatedWorkspace/>
  <LiveVisual/>
  <section className="approved-evidence section"><div className="wrap approved-evidence-grid"><div><p className="eyebrow">EVIDENCE & ACCOUNTABILITY</p><h2>A score starts the question.<br/><span>The research comes next.</span></h2></div><div><p>A useful research score should open up the investigation. Explore the original event, its historical comparisons and the reasoning behind the result.</p><p>Follow the record of what happened next, with a clear distinction between measured observations and unanswered questions.</p><Action secondary href="/performance">Understand the evidence</Action></div></div></section>
  <section className="section approved-learning" id="learn"><div className="wrap"><div className="section-row"><div><p className="eyebrow">THE OBTRIQ RESEARCH LIBRARY</p><h2>A sharper understanding.</h2></div><Link className="text-link" href="/learn">Explore all guides</Link></div><div className="approved-guide-grid">{[['SEC FILINGS','What is an 8-K filing?','what-is-an-8-k-filing'],['CAPITAL STRUCTURE','What is dilution?','what-is-dilution'],['RESEARCH DISCIPLINE','Build evidence-based conviction','how-to-build-evidence-based-conviction']].map(([category,title,slug])=><a href={`/research-library/${slug}`} key={slug}><ArticleIllustration title={title} kind={category==='SEC FILINGS'?'filing':category==='CAPITAL STRUCTURE'?'capital':'evidence'}/><p className="eyebrow">{category}</p><h3>{title}</h3><span>Read guide</span></a>)}</div></div></section>
  <section className="approved-membership" id="pricing"><div className="wrap" id="waitlist"><div><p className="eyebrow">{educationOnly ? "EXPLORE OBTRIQ" : "OBTRIQ MEMBERSHIP"}</p><h2>Bring clarity to your research.</h2><p>Explore the research approach, educational guides and current software availability.</p></div><div className="actions"><Action href={educationOnly ? "/learn" : "/pricing"}>{educationOnly ? "Explore the research library" : "View pricing & membership"}</Action><Action secondary href="/contact">Contact Obtriq</Action></div></div></section>
</Shell>}
