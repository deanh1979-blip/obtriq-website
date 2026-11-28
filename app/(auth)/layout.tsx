import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Navbar />
      <main id="content" className="auth-main">
        <div className="auth-layout">
          <aside className="auth-aside">
            <p className="eyebrow">YOUR OBTRIQ ACCOUNT</p>
            <h2>One place for your membership and access.</h2>
            <p>
              Manage your subscription, check your entitlement and find the
              right software release.
            </p>
            <p>
              Your account brings your membership and software access together.
              Payments are handled securely through Stripe.
            </p>
          </aside>
          <div className="auth-panel">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
