import Link from "next/link";
import {site} from "../../lib/site";
// Preview is local only; production remains hidden until separate activation approval.
export default function ProjectUpdateInvite(){
 const enabled=process.env.OBTRIQ_PROJECT_UPDATES_ACTIVE==="true";
 if(!enabled && site.production)return null;
 return <aside className="guide-contents" aria-labelledby="project-note"><p className="eyebrow">THE OBTRIQ RESEARCH NOTEBOOK</p><h2 id="project-note">Keep the next research question in view.</h2><p>Occasional source-reading lessons and Obtriq project updates, delivered free. No launch promises, payment details or product-access commitment. Unsubscribe whenever you choose.</p>{enabled?<Link href="/project-updates?utm_source=website&amp;utm_campaign=research-methods" className="button">Explore free project updates</Link>:<><button className="button" type="button" disabled>Free subscription — activation preview</button><p className="form-note">Private preview only. Signup remains off until separately approved.</p></>}</aside>;
}
