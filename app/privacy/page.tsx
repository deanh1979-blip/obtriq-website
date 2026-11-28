import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { canonical } from "../../lib/site";
export const metadata: Metadata = {
  title: "Privacy & your information",
  description:
    "The account and billing information used to provide Obtriq, and how to make a privacy request.",
  alternates: { canonical: canonical("/privacy") },
};
export default function Page() {
  return <LegalPage kind="privacy" />;
}
