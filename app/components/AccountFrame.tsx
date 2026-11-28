
import Link from "next/link";
import { Shell } from "./ResearchSite";
export default function AccountFrame({
  children,
  selected = "overview",
}: {
  children: React.ReactNode;
  selected?: string;
}) {
  return (
    <Shell>
      <div className="wrap account-layout">
        <nav className="account-side" aria-label="Account navigation">
          <Link
            href="/account"
            aria-current={selected === "overview" ? "page" : undefined}
          >
            Account overview
          </Link>
          <Link
            href="/account/settings"
            aria-current={selected === "settings" ? "page" : undefined}
          >
            Account settings
          </Link>
          <Link href="/downloads">Software & access</Link>
          <Link href="/contact">Support</Link>
        </nav>
        <div className="account-content">{children}</div>
      </div>
    </Shell>
  );
}
