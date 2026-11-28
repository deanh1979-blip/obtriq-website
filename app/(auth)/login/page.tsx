import type { Metadata } from "next";
import AuthForm from "../../components/AuthForm";
export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <AuthForm mode="login" />;
}
