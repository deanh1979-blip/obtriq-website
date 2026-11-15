import Image from "next/image";
import Navbar from "./Navbar";
import Footer from "./Footer";
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="content">{children}</main>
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
  return (
    <a className={secondary ? "action secondary" : "action"} href={href}>
      {children}
      <span aria-hidden="true">↗</span>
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
export function ProductImage({ kind = "discover" }: { kind?: string }) {
  return (
    <figure className="product-frame">
      <div className="frame-bar">
        <span className="dots">● ● ●</span>
        <span>OBTRIQ / RESEARCH WORKSPACE</span>
        <span>INTERFACE PREVIEW</span>
      </div>
      <Image
        src={`/screenshots/${kind}.png`}
        width={kind === "research" ? 1655 : 1551}
        height={kind === "research" ? 794 : 799}
        sizes="(max-width: 800px) 100vw, 1100px"
        alt={`Existing Obtriq ${kind} interface showing the research workspace. Historical interface capture; values are not current or verified performance.`}
        priority={kind === "discover"}
      />
      <figcaption>
        Existing product interface · historical capture · displayed scores and
        outcomes are not independently verified performance.
      </figcaption>
    </figure>
  );
}
export function Status({ children }: { children: React.ReactNode }) {
  return <span className="status">{children}</span>;
}
