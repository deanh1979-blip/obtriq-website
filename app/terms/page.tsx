import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { canonical } from "../../lib/site";
export const metadata: Metadata = {
  title: "Terms & membership conditions",
  description: "How accounts, research access and subscriptions work.",
  alternates: { canonical: canonical("/terms") },
};
export default function Page() {
  return <LegalPage kind="terms" />;
}
