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
            Approved releases and active entitlement are separate requirements.
            Download only through an authorised Obtriq channel.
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
              Private Android testing includes genuine cloud research
              integration on bounded devices. There is no confirmed public Play
              Store release.
            </p>
            <a href="/mobile">Read the mobile release scope</a>
          </div>
          <span>Private qualification</span>
        </section>
        <section className="download-row">
          <div>
            <h2>iOS companion</h2>
            <p>
              Earlier simulator qualification exists. Current-version/device
              testing and public distribution remain outstanding.
            </p>
            <a href="/roadmap">View current availability</a>
          </div>
          <span>In development</span>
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
