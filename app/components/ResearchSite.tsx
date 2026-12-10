import Image from "next/image";
import { educationOnly, unavailableInEducation } from "../../lib/public-release";
import Navbar from "./Navbar";
import Footer from "./Footer";
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="content" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}
export function Action({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  if (educationOnly && unavailableInEducation(href)) { href = "/roadmap"; children = "Current availability"; }
  return (
    <a className={secondary ? "button secondary" : "button"} href={href}>
      {children}
    </a>
  );
}
export function Heading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className="intro">{children}</p>}
    </div>
  );
}
export function Status({ children }: { children: React.ReactNode }) {
  return <span className="status">{children}</span>;
}
export function ProductImage({ kind = "discover" }: { kind?: string }) {
  return (
    <figure className="product-frame">
      <Image
        src={`/screenshots/${kind}.png`}
        width={kind === "research" ? 1655 : kind === "ticker" ? 1320 : 1551}
        height={kind === "research" ? 794 : kind === "ticker" ? 823 : 799}
        sizes="(max-width: 800px) 100vw, 1100px"
        alt={`Obtriq ${kind} workspace. Historical capture; values are not current or independently validated performance.`}
      />
      <figcaption>
        Existing software capture. Historical data; scores and outcomes are not
        independently validated performance.
      </figcaption>
    </figure>
  );
}
