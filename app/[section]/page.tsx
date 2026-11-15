import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages } from "../lib/pages";
import { Shell, Action, ProductImage } from "../components/ResearchSite";
import AvailabilityTable from "../components/AvailabilityTable";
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
  return p ? { title: p.title, description: p.description } : {};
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
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">OBTRIQ / {section.toUpperCase()}</p>
          <h1>{p.title}</h1>
          <p className="intro">{p.description}</p>
        </div>
      </section>
      <div className="article-body wrap">
        {section === "pricing" && (
          <div className="price-panel">
            <p className="eyebrow">OBTRIQ PRO / EXISTING LAUNCH PRESENTATION</p>
            <div className="price">
              £10 <small>/ month</small>
            </div>
            <p>
              Confirm the current price and terms in checkout before payment.
            </p>
            <div className="actions">
              <Action href="/account">View membership in your account</Action>
              <Action secondary href="/register">
                Create an account
              </Action>
            </div>
          </div>
        )}
        {(section === "platform" || section === "desktop") && (
          <ProductImage
            kind={section === "desktop" ? "research" : "discover"}
          />
        )}
        {p.sections.map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        {(section === "roadmap" || section === "platform") && (
          <AvailabilityTable />
        )}
        {section === "pricing" && (
          <div className="notice">
            Public release gate: existing terms and privacy notices are
            incomplete. Owner/legal completion is required before public
            release. This preview does not supersede existing customer
            agreements.
          </div>
        )}
        <div className="actions">
          <Action href="/contact">Contact Obtriq</Action>
          <Action
            secondary
            href={section === "roadmap" ? "/methodology" : "/roadmap"}
          >
            {section === "roadmap"
              ? "Read the methodology"
              : "Check feature availability"}
          </Action>
        </div>
      </div>
    </Shell>
  );
}
