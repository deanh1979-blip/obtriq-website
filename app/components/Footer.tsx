
import Link from "next/link";
import { educationOnly } from "../../lib/public-release";
import Brand from "./Brand";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Brand />
            <p className="footer-tagline">Signal over noise.</p>
            <p className="footer-description">
              Company events. Structured research.
              <br />A record worth investigating.
            </p>
          </div>
          <div>
            <h2>Platform</h2>
            <Link href="/platform">Overview</Link>
            <Link href="/desktop">Desktop</Link>
            <Link href="/mobile">Mobile</Link>
            <Link href="/live">Obtriq LIVE</Link>
            <Link href={educationOnly ? "/roadmap" : "/downloads"}>{educationOnly ? "Availability" : "Downloads"}</Link>
          </div>
          <div>
            <h2>Research</h2>
            <Link href="/methodology">Methodology & IQ</Link>
            <Link href="/performance">Outcomes & verification</Link>
            <Link href="/learn">Research library</Link>
            <Link href="/roadmap">Availability</Link>
          </div>
          <div>
            <h2>Company</h2>
            <Link href="/about">About Obtriq</Link>
            {!educationOnly && <Link href="/pricing">Membership</Link>}
            <Link href="/contact">Support & FAQs</Link>
            <Link href={educationOnly ? "/learn" : "/account"}>{educationOnly ? "Educational guides" : "Your account"}</Link>
          </div>
        </div>
        <div className="footer-disclosure">
          <p>
            For research and education. Financial markets involve risk,
            including loss of capital. Scores, historical matches and predicted
            opportunities are research outputs, not guarantees of future
            returns. No independently validated trading edge is claimed.
          </p>
          <Link href="/risk-disclaimer">Read the research disclosures</Link>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Obtriq</span>
          <nav aria-label="Legal">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/cookies">Cookies</Link>
            <Link href="/cookies#preferences">Cookie preferences</Link>
            {!educationOnly && <Link href="/cancellation">Cancellation & refunds</Link>}
          </nav>
        </div>
      </div>
    </footer>
  );
}
