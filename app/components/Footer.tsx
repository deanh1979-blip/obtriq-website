export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <a href="/" className="brand">
              ◈ OBTRIQ.
            </a>
            <p>Signal over noise.</p>
          </div>
          <div>
            <h2>Explore</h2>
            <a href="/platform">The platform</a>
            <a href="/desktop">Desktop</a>
            <a href="/mobile">Mobile</a>
            <a href="/live">Obtriq LIVE</a>
          </div>
          <div>
            <h2>Research</h2>
            <a href="/methodology">Methodology & IQ</a>
            <a href="/performance">Outcomes & evidence</a>
            <a href="/learn">Research library</a>
            <a href="/roadmap">Product roadmap</a>
          </div>
          <div>
            <h2>Obtriq</h2>
            <a href="/pricing">Membership</a>
            <a href="/about">About</a>
            <a href="/contact">Support & FAQs</a>
            <a href="/account">Your account</a>
          </div>
        </div>
        <p className="risk-note">
          Research and educational information only. No investment advice or
          buy/sell recommendations. Markets involve risk. Historical outcomes
          and IQ scores do not guarantee future returns.
        </p>
        <div className="footer-bottom">
          <span>© 2026 Obtriq</span>
          <div>
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
            <a href="/risk-disclaimer">Risk disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
