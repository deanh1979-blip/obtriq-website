import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { canonical } from "../../lib/site";
export const metadata: Metadata = {
  title: "Cancellation & refunds",
  description:
    "Manage renewal, understand your rights, and contact support about a payment.",
  alternates: { canonical: canonical("/cancellation") },
};
export default function Page() {
  return <LegalPage kind="cancellation" />;
}
