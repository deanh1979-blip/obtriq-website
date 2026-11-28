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
          <a
            href="/account"
            aria-current={selected === "overview" ? "page" : undefined}
          >
            Account overview
          </a>
          <a
            href="/account/settings"
            aria-current={selected === "settings" ? "page" : undefined}
          >
            Account settings
          </a>
          <a href="/downloads">Software & access</a>
          <a href="/contact">Support</a>
        </nav>
        <div className="account-content">{children}</div>
      </div>
    </Shell>
  );
}
