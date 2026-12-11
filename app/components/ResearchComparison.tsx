import Link from 'next/link';
import {ArrowRight} from 'lucide-react';

const rows=[
 ['An announcement','Catalyst discovery and structured interpretation'],
 ['An isolated event','Ranked priorities for further research'],
 ['A familiar headline','Historical comparisons with context'],
 ['The initial reaction','Outcome tracking and verification'],
 ['A passing observation','A growing, searchable research record'],
];
export default function ResearchComparison(){return <section className="section research-comparison"><div className="wrap"><div className="section-row"><div><p className="eyebrow">BUILT AROUND EVIDENCE, NOT NOISE</p><h2>More than another news feed.</h2></div><p>Discover catalysts, prioritise investigations and revisit outcomes in your regular research routine.</p></div><div className="table-scroll"><table className="approach-table"><caption>From headlines to connected research</caption><thead><tr><th scope="col">A headline in isolation</th><th scope="col">Obtriq’s intended research approach</th></tr></thead><tbody>{rows.map(([headline,research])=><tr key={headline}><td>{headline}</td><td><ArrowRight aria-hidden="true"/>{research}</td></tr>)}</tbody></table></div><div className="comparison-end"><p>Research approaches, not competitor claims. Software in development.</p><Link className="text-link" href="/methodology">Explore the methodology →</Link></div></div></section>}
