import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { canonical } from "../../lib/site";
export const metadata: Metadata = {
  title: "Research, risk & data disclosures",
  description:
    "Understand what scores, predictions, market data and historical outcomes can \u2014 and cannot \u2014 establish.",
  alternates: { canonical: canonical("/risk-disclaimer") },
};
export default function Page() {
  return <LegalPage kind="risk-disclaimer" />;
}
