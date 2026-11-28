
import Link from "next/link";
import type { Metadata } from "next";
import { Shell } from "../components/ResearchSite";
import CookiePreferences from "../components/CookiePreferences";
import { canonical } from "../../lib/site";
export const metadata: Metadata = {
  title: "Cookies & preferences",
  description: "Necessary account storage and your cookie preferences.",
  alternates: { canonical: canonical("/cookies") },
};
export default function Page() {
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">PRIVACY CONTROLS</p>
          <h1>Cookies & your preferences.</h1>
          <p className="intro">
            Account storage has a job to do. Optional tracking should be a
            choice.
          </p>
        </div>
      </section>
      <div className="article-body wrap">
        <h2>What this website uses</h2>
        <p>
          Supabase authentication uses browser cookies for the session and token
          refresh. The service’s cookie names are based on its configured
          project, commonly beginning with “sb-”. Session persistence and expiry
          depend on the configured authentication service. Signing out clears
          the local authentication session.
        </p>
        <p>
          Account confirmation and recovery can also use temporary PKCE
          verification storage. This protects the sign-in flow. Necessary
          storage is not used to enable advertising.
        </p>
        <h2>Optional tracking</h2>
        <p>
          No optional analytics, advertising pixel or marketing-tracking
          integration is active in this implementation. No consent is requested
          for trackers that are not present. Additional tracking must be
          inventoried and reviewed before activation.
        </p>
        <CookiePreferences />
        <h2>Preference storage</h2><p>The “Save necessary-only preference” control stores <code>obtriq:privacy</code> in this browser’s local storage, including the preference version and save time. It has no automatic expiry and remains until you clear site storage or overwrite it by saving again. It is not transmitted to an analytics or advertising service.</p><h2>Hosted checkout and billing</h2>
        <p>
          Stripe is a separate hosted service and can use storage needed for
          payments and security. Its own notices apply there. Our controls do
          not claim to manage another website’s cookies.
        </p>
        <h2>Browser controls</h2>
        <p>
          You can remove cookies or browser storage through your browser
          settings. Blocking necessary authentication storage can prevent
          sign-in, confirmation or recovery. Clearing storage does not itself
          cancel a subscription.
        </p>
        <div className="notice">
          Before commercial release, verify the final deployed cookie inventory,
          session durations, hosting configuration and provider notices. Read
          the <Link href="/privacy">privacy notice</Link> for the remaining review
          facts.
        </div>
      </div>
    </Shell>
  );
}
