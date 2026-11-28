
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import styles from "./signal.module.css";

export const metadata = {
  title: "Signal — Obtriq homepage concept",
  robots: { index: false, follow: false },
};

function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/design-lab/signal" className={`${styles.brand} ${light ? styles.brandLight : ""}`} aria-label="Obtriq concept home"><Image src="/product/obtriq-mark.png" width={36} height={36} alt="" /><span>OBTRIQ</span></Link>;
}

function SignalField() {
  return <svg viewBox="0 0 720 440" fill="none" className={styles.signalField} aria-hidden="true">
    <defs><linearGradient id="signal-lines" x1="0" y1="220" x2="650" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="white" stopOpacity="0.04"/><stop offset=".7" stopColor="white" stopOpacity=".7"/><stop offset="1" stopColor="white"/></linearGradient></defs>
    {Array.from({length:23},(_,i)=>{const y=13+i*18; return <path key={i} d={`M0 ${y} H${100+(i%4)*25} C${290+(i%3)*20} ${y} 310 ${220+(i-11)*2.2} 460 ${220+(i-11)*2.2} H720`} stroke="url(#signal-lines)" strokeWidth={i===11?2:1}/>;})}
    <path d="M458 220H496L505 203L514 241L528 189L543 252L556 214L570 220H720" stroke="white" strokeWidth="3"/>
    <circle cx="461" cy="220" r="77" stroke="white" strokeOpacity=".16"/><circle cx="461" cy="220" r="113" stroke="white" strokeOpacity=".1"/>
    {[70,152,235,318].map((x,i)=><circle key={x} cx={x} cy={13+(i*6)*18} r="3" fill="white" fillOpacity=".8"/>)}
  </svg>;
}

export default function SignalConcept() {
  if (process.env.OBTRIQ_RELEASE_ENV === "production") notFound();
  return <div className={styles.page}>
    <a className={styles.skip} href="#signal-content">Skip to content</a>
    <div className={styles.blueOpening}>
      <header className={styles.header}>
        <Brand light />
        <nav aria-label="Primary navigation" className={styles.nav}><Link href="/platform">Platform</Link><Link href="/methodology">Research</Link><Link href="/performance">Outcomes</Link><Link href="/pricing">Membership</Link></nav>
        <Link href="/login" className={styles.signIn}>Sign in</Link>
        <details className={styles.mobileMenu}><summary>Menu</summary><nav aria-label="Mobile navigation"><Link href="/platform">Platform</Link><Link href="/methodology">Research</Link><Link href="/performance">Outcomes</Link><Link href="/pricing">Membership</Link></nav></details>
      </header>
      <main id="signal-content">
        <section className={styles.hero}>
          <div className={styles.heroTitle}><p className={styles.eyebrow}>INTELLIGENCE BEGINS WITH THE EVENT.</p><h1>Signal<br/><span>over noise.</span></h1></div>
          <div className={styles.heroRight}><SignalField/><div className={styles.heroCopy}><p>A clearer view of company events.<br/>A deeper understanding of what follows.</p><Link className={styles.whiteButton} href="/platform">Explore Obtriq <span aria-hidden="true">+</span></Link></div></div>
          <div className={styles.heroFoot}><span>FINANCIAL RESEARCH & INTELLIGENCE</span><span>US EQUITIES · SEC FILINGS · COMPANY NEWS</span></div>
        </section>
        <section className={styles.productSection} aria-labelledby="signal-product-title">
          <div className={styles.productIntro}><div><p className={styles.eyebrow}>THE OBTRIQ RESEARCH ENVIRONMENT</p><h2 id="signal-product-title">The event is only<br/>the beginning.</h2></div><p>Go beyond the headline. Explore catalyst classifications, historical comparisons and the context behind a research score.</p></div>
          <figure className={styles.productFigure}>
            <div className={styles.productBar}><span>OBTRIQ / INTELLIGENCE</span><span>Explore the pattern. Understand the evidence.</span></div>
            <div className={styles.productImage} tabIndex={0} role="region" aria-label="Actual product image; scroll horizontally on smaller screens"><div className={styles.productCrop}><Image src="/product/intelligence-native.jpg" alt="Actual Obtriq Intelligence interface showing the explicitly fictional SYNTH-A research example, IQ score, research context and uncertainty." width={1440} height={1000} sizes="(max-width: 800px) 100vw, 1240px" loading="eager"/></div></div>
            <figcaption>Actual software · Fictional company and synthetic figures. Not live market data or validated performance.<span className={styles.swipeHint}>Swipe to inspect the interface.</span></figcaption>
          </figure>
          <div className={styles.productLinks}><Link href="/desktop"><strong>Intelligence</strong><span>Rank and investigate research patterns.</span></Link><Link href="/methodology"><strong>Historical context</strong><span>See what makes an event comparable.</span></Link><Link href="/performance"><strong>Outcome review</strong><span>Follow the record beyond the announcement.</span></Link></div>
        </section>
        <section className={styles.methodSection} aria-labelledby="signal-method-title">
          <div className={styles.methodHeading}><p className={styles.eyebrow}>CONNECTED THINKING. CLEARER RESEARCH.</p><h2 id="signal-method-title">Less scattered information.<br/><span>More connected intelligence.</span></h2><Link className={styles.inkButton} href="/methodology">Inside the methodology <span aria-hidden="true">+</span></Link></div>
          <div className={styles.researchFlow}>
            <article><div className={styles.flowSymbol} aria-hidden="true"><span/><span/><span/><span/></div><h3>Start at the source.</h3><p>Company disclosures and source-linked news provide the foundation. Identify the original announcement, its timing and its economic context.</p><Link href="/platform#filings">Explore SEC intelligence</Link></article>
            <article><div className={`${styles.flowSymbol} ${styles.flowCompare}`} aria-hidden="true"><span/><span/><span/><span/></div><h3>Investigate the pattern.</h3><p>Bring classifications, IQ research scores and historical matches together. Understand the comparison, including the limits of the sample.</p><Link href="/methodology#scoring">Explore research & IQ</Link></article>
            <article><div className={`${styles.flowSymbol} ${styles.flowOutcome}`} aria-hidden="true"><span/><span/><span/><span/></div><h3>Keep the record honest.</h3><p>Outcome maturity, source provenance and market-data reconciliation matter. A recorded result needs evidence before it supports a claim.</p><Link href="/performance">Explore outcome review</Link></article>
          </div>
        </section>
        <section className={styles.statement} aria-labelledby="signal-evidence-title"><div className={styles.statementLabel}><span className={styles.plus}>+</span><p>BUILT AROUND<br/>THE EVIDENCE.</p></div><div><h2 id="signal-evidence-title">A score is a starting point.<br/><span>The research is what matters.</span></h2><p>Obtriq connects the event to the investigation. Scores and historical matches help organise research; they are not investment recommendations, validated probabilities or guarantees of returns.</p><Link href="/risk-disclaimer">Our research disclosures</Link></div></section>
        <section className={styles.formats} aria-labelledby="signal-format-title"><div className={styles.formatsIntro}><p className={styles.eyebrow}>ONE RESEARCH PERSPECTIVE</p><h2 id="signal-format-title">At the desk.<br/>Beyond the desk.</h2><p>Explore the platform across formats, with availability stated clearly.</p></div><div className={styles.formatRows}><Link href="/desktop"><div><h3>Obtriq Desktop</h3><p>The complete research workspace.</p></div><span>Existing software</span><b aria-hidden="true">+</b></Link><Link href="/mobile"><div><h3>Obtriq Mobile</h3><p>A native perspective on the research.</p></div><span>Private testing</span><b aria-hidden="true">+</b></Link><Link href="/live"><div><h3>Obtriq LIVE</h3><p>Research, built for presentation.</p></div><span>In development</span><b aria-hidden="true">+</b></Link></div></section>
        <section className={styles.closing}><p className={styles.eyebrow}>BUILD YOUR RESEARCH PERSPECTIVE.</p><h2>Find your signal.</h2><div><Link className={styles.whiteButton} href="/pricing">Explore membership <span aria-hidden="true">+</span></Link><Link className={styles.closingContact} href="/contact">Talk to Obtriq</Link></div><div className={styles.closingLine} aria-hidden="true"/></section>
      </main>
    </div>
    <footer className={styles.footer}><div className={styles.footerTop}><Brand/><p>Signal over noise.</p><nav aria-label="Footer"><Link href="/learn">Research library</Link><Link href="/contact">Support</Link><Link href="/account">Your account</Link><Link href="/design-lab">View all concepts</Link></nav></div><p className={styles.risk}>For research and education. Financial markets involve risk, including loss of capital. No independently validated trading edge is claimed.</p><div className={styles.footerBottom}><span>© 2026 Obtriq</span><nav aria-label="Legal"><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link><Link href="/cookies">Cookies</Link><Link href="/cancellation">Cancellation & refunds</Link></nav><span>PRIVATE DESIGN CONCEPT</span></div></footer>
  </div>;
}
