import type { Metadata } from "next";
import { Shell } from "../../components/ResearchSite";
import PaymentResult from "../../components/PaymentResult";
export const metadata: Metadata = {
  title: "Checkout status",
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <Shell>
      <div className="article-body wrap">
        <p className="eyebrow">MEMBERSHIP & BILLING</p>
        <PaymentResult kind="cancelled" />
      </div>
    </Shell>
  );
}
