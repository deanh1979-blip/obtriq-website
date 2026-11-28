import type { Metadata } from "next";
import AuthForm from "../../components/AuthForm";
export const metadata: Metadata = {
  title: "Create an account",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <AuthForm mode="register" registrationEnabled={process.env.NEXT_PUBLIC_PREVIEW_MODE==="synthetic"||process.env.OBTRIQ_LEGAL_APPROVED==="true"} />;
}
