import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";
import AccountFrame from "../../components/AccountFrame";
import AccountSettings from "../../components/AccountSettings";
export const metadata: Metadata = {
  title: "Account settings",
  robots: { index: false, follow: false },
};
export default async function Page() {
  const c = await createClient();
  const {
    data: { user },
  } = await c.auth.getUser();
  if (!user) redirect("/login?next=/account/settings");
  return (
    <AccountFrame selected="settings">
      <h1>Account settings</h1>
      <AccountSettings
        name={user.user_metadata?.full_name || ""}
        email={user.email || ""}
      />
    </AccountFrame>
  );
}
