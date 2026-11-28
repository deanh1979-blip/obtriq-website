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
            <a href="/platform">Overview</a>
            <a href="/desktop">Desktop</a>
            <a href="/mobile">Mobile</a>
            <a href="/live">Obtriq LIVE</a>
            <a href="/downloads">Downloads</a>
          </div>
          <div>
            <h2>Research</h2>
            <a href="/methodology">Methodology & IQ</a>
            <a href="/performance">Outcomes & verification</a>
            <a href="/learn">Research library</a>
            <a href="/roadmap">Availability</a>
          </div>
          <div>
            <h2>Company</h2>
            <a href="/about">About Obtriq</a>
            <a href="/pricing">Membership</a>
            <a href="/contact">Support & FAQs</a>
            <a href="/account">Your account</a>
          </div>
        </div>
        <div className="footer-disclosure">
          <p>
            For research and education. Financial markets involve risk,
            including loss of capital. Scores, historical matches and predicted
            opportunities are research outputs, not guarantees of future
            returns. No independently validated trading edge is claimed.
          </p>
          <a href="/risk-disclaimer">Read the research disclosures</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Obtriq</span>
          <nav aria-label="Legal">
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
            <a href="/cookies">Cookies</a>
            <a href="/cookies#preferences">Cookie preferences</a>
            <a href="/cancellation">Cancellation & refunds</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
