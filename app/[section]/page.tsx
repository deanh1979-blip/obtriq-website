import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { pages } from "../lib/pages";
import { Shell, Action } from "../components/ResearchSite";
import ProductExplorer from "../components/ProductExplorer";
import AvailabilityTable from "../components/AvailabilityTable";
import { canonical } from "../../lib/site";
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const p = pages[section];
  return p
    ? {
        title: p.title,
        description: p.description,
        alternates: { canonical: canonical("/" + section) },
        openGraph: {
          title: p.title,
          description: p.description,
          url: canonical("/" + section),
        },
      }
    : {};
}
export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const p = pages[section];
  if (!p) notFound();
  return (
    <Shell>
      <section className={`page-hero page-${section}`}>
        <div className="wrap">
          <p className="eyebrow">
            OBTRIQ /{" "}
            {section === "pricing" ? "MEMBERSHIP" : section.toUpperCase()}
          </p>
          <h1>{p.title}</h1>
          <p className="intro">{p.description}</p>
        </div>
      </section>
      {section === "desktop" ? (
        <div className="section wrap">
          <ProductExplorer compact />
        </div>
      ) : null}
      <div className={`article-body wrap detail-${section}`}>
        {section === "platform" && (
          <nav className="topic-nav" aria-label="Platform capabilities">
            {p.sections.map(([id, title]) => (
              <a key={id} href={"#" + id}>
                {title}
              </a>
            ))}
          </nav>
        )}
        {section === "pricing" && (
          <div className="price-panel">
            <p className="eyebrow">OBTRIQ PRO</p>
            <h2 className="price">Monthly research membership</h2>
            <p>
              {process.env.NEXT_PUBLIC_MEMBERSHIP_PRICE
                ? `${process.env.NEXT_PUBLIC_MEMBERSHIP_PRICE}. Confirm taxes and renewal terms at checkout.`
                : "The current price and full payment terms are confirmed in secure checkout before you pay."}
            </p>
            <div className="actions">
              <Action href="/account">Review membership in your account</Action>
              <Action secondary href="/register">
                Create an account
              </Action>
            </div>
            <p className="form-note">
              Already subscribed? Manage your existing membership through your
              account.
            </p>
          </div>
        )}
        {section === "mobile" ? (
          <div className="mobile-product">
            <figure>
              <Image
                src="/product/mobile-android.png"
                width={432}
                height={960}
                sizes="(max-width:600px) 70vw, 300px"
                alt="Actual Obtriq Android private build with prominently labelled synthetic research records"
              />
              <figcaption>
                Actual Android private build · historical 0.5 interface ·
                synthetic records
              </figcaption>
            </figure>
            <div>
              <p className="eyebrow">A REAL NATIVE INTERFACE</p>
              <h2>The research workflow, adapted for touch.</h2>
              <p>
                Company events, research context and opportunity rankings in a
                companion application. Public distribution is stated separately
                from private testing evidence.
              </p>
              <Action secondary href="/downloads">
                Mobile availability
              </Action>
            </div>
          </div>
        ) : null}
        {section === "performance" && (
          <div className="outcome-flow" aria-label="Outcome evidence stages">
            <span>Captured event</span>
            <span>Mature window</span>
            <span>Reconciled data</span>
            <span>Eligible outcome</span>
          </div>
        )}
        {section === "live" && (
          <div className="live-format">
            <div className="live-masthead">
              <strong>
                OBTRIQ <span>LIVE</span>
              </strong>
              <span>Broadcast format · in development</span>
            </div>
            <div className="live-format-body">
              <h2>
                A research broadcast,
                <br />
                with evidence in view.
              </h2>
              <p>Source context · market events · outcome review</p>
              <p className="form-note">
                Presentation of the broadcast format. No market data or live
                stream is connected here.
              </p>
            </div>
          </div>
        )}
        {p.sections.map(([id, title, text]) => (
          <section
            id={id}
            className={
              section === "methodology" ? "method-step" : "detail-section"
            }
            key={id}
          >
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        {section === "roadmap" && <AvailabilityTable />}
        {section === "platform" && (
          <div className="actions">
            <Action href="/desktop">Explore the workspace</Action>
            <Action secondary href="/roadmap">
              Feature availability
            </Action>
          </div>
        )}
        {section === "pricing" && (
          <div className="notice">
            Read the <a href="/terms">subscription terms</a>,{" "}
            <a href="/cancellation">cancellation and refund information</a> and{" "}
            <a href="/risk-disclaimer">research disclosures</a> before
            purchasing. New release features are not automatically included in a
            current subscription.
          </div>
        )}
        {section !== "platform" && (
          <div className="actions">
            <Action
              secondary
              href={section === "roadmap" ? "/contact" : "/roadmap"}
            >
              {section === "roadmap"
                ? "Ask about access"
                : "Check feature availability"}
            </Action>
            {section === "desktop" && (
              <Action href="/downloads">Software & access</Action>
            )}
          </div>
        )}
      </div>
    </Shell>
  );
}
