
import Link from "next/link";
import type { Metadata } from "next";
import { Shell, Action } from "../components/ResearchSite";
import { canonical } from "../../lib/site";
export const metadata: Metadata = {
  title: "Software & downloads",
  description:
    "Obtriq desktop and mobile software availability and account access.",
  alternates: { canonical: canonical("/downloads") },
};
export default function Page() {
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">SOFTWARE & ACCESS</p>
          <h1>The right release for your account.</h1>
          <p className="intro">
            Find the approved Obtriq release for your account. Check membership
            access, current availability and installation support in one place.
          </p>
        </div>
      </section>
      <div className="article-body wrap">
        <section className="download-row">
          <div>
            <h2>Obtriq desktop</h2>
            <p>
              The desktop research workspace. Check your account entitlement and
              approved release access.
            </p>
            <div className="actions">
              <Action
                href={
                  process.env.OBTRIQ_DESKTOP_DOWNLOAD_URL
                    ? "/api/downloads/desktop"
                    : "mailto:hello@obtriq.com?subject=Obtriq%20desktop%20release%20access"
                }
              >
                {process.env.OBTRIQ_DESKTOP_DOWNLOAD_URL
                  ? "Download approved desktop release"
                  : "Request desktop release access"}
              </Action>
              <Action secondary href="/account">
                Check your account
              </Action>
            </div>
          </div>
          <span>Controlled distribution</span>
        </section>
        <section className="download-row">
          <div>
            <h2>Android companion</h2>
            <p>
              Connected research and ranked opportunities are in private testing
              on selected devices. A public Play Store release is not yet confirmed.
            </p>
            <Link href="/mobile">Read the mobile release scope</Link>
          </div>
          <span>Private testing</span>
        </section>
        <section className="download-row">
          <div>
            <h2>iOS companion</h2>
            <p>
              Native development and device qualification continue. Earlier
              simulator testing exists; no approved public App Store release is
              available here.
            </p>
            <Link href="/roadmap">View current availability</Link>
          </div>
          <span>In development</span>
        </section>
        <section className="page-context">
          <h2>From account to workspace.</h2>
          <ol className="access-steps">
            <li><strong>Check your account.</strong> Confirm the membership and software access shown for your signed-in account.</li>
            <li><strong>Use the approved release.</strong> Download through an authorised Obtriq channel, or request release access above.</li>
            <li><strong>Sign in to the software.</strong> Use your existing Obtriq account. Software access is confirmed by the account service.</li>
          </ol>
        </section>
        <h2>Installation support</h2>
        <p>
          Do not use an unverified installer or share licence credentials.
          Contact <a href="mailto:hello@obtriq.com">hello@obtriq.com</a> if your
          entitlement is active but you cannot access an approved release.
        </p>
      </div>
    </Shell>
  );
}
