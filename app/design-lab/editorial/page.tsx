
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import s from "./editorial.module.css";

export const metadata = {
  title: "Obtriq — The Research Edition · Concept B",
  robots: { index: false, follow: false },
};

const topics = [
  ["SEC intelligence", "From the original disclosure.", "Filings, amendments and company announcements. Start with what was actually said, and understand the economic event behind it.", "/platform#filings"],
  ["Historical context", "Beyond the isolated headline.", "Investigate comparable catalysts, their sample depth and the conditions surrounding them. Put the present event in perspective.", "/methodology"],
  ["Outcome review", "A record that stays accountable.", "Follow the event through outcome maturity and market-data reconciliation. Distinguish recorded observations from validated conclusions.", "/performance"],
];

export default function EditorialConcept() {
  if (process.env.OBTRIQ_RELEASE_ENV === "production") notFound();
  return (
    <div className={s.page}>
      <a className={s.skip} href="#editorial-main">Skip to content</a>
      <div className={s.preview}><Link href="/design-lab">Design collection</Link><span>THE RESEARCH EDITION</span><span>CONCEPT B</span></div>
      <header className={s.header}>
        <Link href="/" className={s.brand} aria-label="Obtriq home"><Image src="/product/obtriq-mark.png" alt="" width={40} height={40} /><span>OBTRIQ</span></Link>
        <nav aria-label="Main navigation"><Link href="/platform">The platform</Link><Link href="/methodology">Our methodology</Link><Link href="/learn">Research library</Link></nav>
        <Link className={s.headerAction} href="/pricing">Explore membership</Link>
        <Link className={s.signin} href="/login">Sign in</Link>
        <details className={s.compactMenu}><summary>Menu</summary><div role="navigation" aria-label="Mobile navigation"><Link href="/platform">The platform</Link><Link href="/methodology">Our methodology</Link><Link href="/pricing">Membership</Link><Link href="/learn">Research library</Link></div></details>
      </header>

      <main id="editorial-main">
        <section className={s.hero}>
          <div className={s.heroLabel}><span>FINANCIAL RESEARCH & INTELLIGENCE</span><span>AN INDEPENDENT PERSPECTIVE</span></div>
          <h1>Signal{" "}<em>over</em>{" "}noise.</h1>
          <div className={s.heroBottom}>
            <div className={s.heroIntro}><p>See the event.<br />Understand the context.</p><a className={s.primary} href="#research-workspace">Discover the platform</a></div>
            <div className={s.heroDescription}><p>Company disclosures. Catalyst intelligence. A research record worth investigating.</p><p>Obtriq connects the original source to historical context and the outcome that follows.</p></div>
            <div className={s.heroIndex}><span>THE RESEARCH VIEW</span><Link href="/platform">Source intelligence</Link><Link href="/methodology">Historical comparison</Link><Link href="/performance">Outcome accountability</Link></div>
          </div>
        </section>

        <section className={s.product} id="research-workspace" aria-labelledby="workspace-title">
          <div className={s.productHeader}><div><p className={s.eyebrow}>INSIDE OBTRIQ</p><h2 id="workspace-title">The research is{" "}<em>the product.</em></h2></div><div><p>A connected workspace for investigating US equity events — from the first filing to the deeper question.</p><Link href="/desktop" className={s.textLink}>Explore the desktop platform</Link></div></div>
          <div className={s.productStage}>
            <div className={s.productRail}><span className={s.railBrand}>O</span><span>INTELLIGENCE</span><span>RESEARCH</span><span>8-K SCANNER</span><span>TITAN</span><span>CALIBRATION</span></div>
            <figure className={s.productImage}><p className={s.swipeCue}>Swipe to explore the interface</p><div className={s.productViewport} role="region" aria-label="Illustrative Obtriq Intelligence interface. Scroll horizontally to explore the full view." tabIndex={0}><div className={s.nativeCanvas}><Image src="/product/intelligence-native.jpg" width={1440} height={1000} sizes="(max-width: 800px) 100vw, 1100px" alt="Actual Obtriq Intelligence interface populated with fictional SYNTH-A research, illustrative IQ score and contextual explanation fields." loading="eager" /></div></div><figcaption>Actual Obtriq Intelligence interface · Fictional company and synthetic values. Not market evidence or performance.</figcaption></figure>
          </div>
          <div className={s.productBelow}><p>One investigation. More of the picture.</p><span>SEC filings</span><span>Company news</span><span>IQ research</span><span>Historical events</span></div>
        </section>

        <section className={s.principles}>
          <div className={s.principlesIntro}><p className={s.eyebrow}>THE DISCIPLINE BEHIND THE PLATFORM</p><h2>Clarity isn’t<br />a shortcut.</h2><p>A headline is a beginning. Obtriq gives the investigation a structure.</p></div>
          <div className={s.principleList}>{topics.map(([label,title,description,url])=><article key={label}><p className={s.topicLabel}>{label}</p><h3>{title}</h3><p>{description}</p><a className={s.textLink} href={url}>Explore {label.toLowerCase()}</a></article>)}</div>
        </section>

        <section className={s.evidence}>
          <div className={s.evidenceTop}><p className={s.eyebrow}>EVIDENCE, WITH ITS LIMITATIONS IN VIEW</p><span>THE OBTRIQ APPROACH</span></div>
          <div className={s.evidenceBody}><h2>A prediction<br />deserves<br /><em>a question.</em></h2><div><p className={s.evidenceLead}>What happened next?<br />And how do we know?</p><p>Research scores and historical matches help organise an investigation. They do not establish a validated probability or guarantee a return.</p><p>Obtriq’s outcome workflow includes maturity checks, Databento reconciliation and T+1 review. Provenance matters as much as the result.</p><Link className={s.lightLink} href="/performance">Read about outcomes & verification</Link></div></div>
          <p className={s.evidenceNote}>For research and education. No independently validated trading edge is claimed.</p>
        </section>

        <section className={s.library}>
          <div className={s.libraryHead}><p className={s.eyebrow}>THE RESEARCH LIBRARY</p><h2>A sharper understanding.</h2><Link className={s.textLink} href="/learn">Explore the library</Link></div>
          <div className={s.readingList}>
            <Link href="/research-library/what-is-an-8-k-filing"><span>DISCLOSURES</span><h3>What an 8-K<br />really tells you.</h3><p>Read the original filing in its proper context.</p><span className={s.readGuide}>Read guide</span></Link>
            <Link href="/research-library/what-is-dilution"><span>CAPITAL STRUCTURE</span><h3>Understand<br />what changes.</h3><p>The mechanics and implications of dilution.</p><span className={s.readGuide}>Read guide</span></Link>
            <Link href="/research-library/how-to-build-evidence-based-conviction"><span>RESEARCH DISCIPLINE</span><h3>Conviction,<br />built on evidence.</h3><p>Separate an interesting idea from a supported thesis.</p><span className={s.readGuide}>Read guide</span></Link>
          </div>
        </section>

        <section className={s.membership}><p className={s.eyebrow}>MAKE ROOM FOR BETTER RESEARCH</p><h2>Look closer.</h2><div><p>Explore Obtriq’s software, membership and current availability.</p><Link href="/pricing" className={s.membershipAction}>Explore membership</Link><Link href="/contact" className={s.membershipContact}>Talk to Obtriq</Link></div></section>
      </main>

      <footer className={s.footer}><div className={s.footerTop}><Link href="/" className={s.brand}><Image src="/product/obtriq-mark.png" width={40} height={40} alt="" /><span>OBTRIQ</span></Link><p>Signal over noise.</p><nav aria-label="Footer navigation"><Link href="/platform">Platform</Link><Link href="/mobile">Mobile</Link><Link href="/roadmap">Availability</Link><Link href="/contact">Support</Link><Link href="/login">Your account</Link></nav></div><div className={s.footerBottom}><p>Research and education. Financial markets involve risk, including loss of capital.</p><nav aria-label="Legal"><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><Link href="/cookies">Cookies</Link><Link href="/cancellation">Cancellation & refunds</Link></nav><span>© 2026 Obtriq</span></div></footer>
    </div>
  );
}
