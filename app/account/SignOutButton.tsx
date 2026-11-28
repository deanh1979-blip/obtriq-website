"use client";
import { useState } from "react";
import { createClient } from "../../lib/supabase";
export default function SignOutButton() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <div>
      <button
        className="link-button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setError("");
          try {
            const { error } = await createClient().auth.signOut({
              scope: "local",
            });
            if (error) throw error;
            location.assign("/login");
          } catch {
            setError("Sign-out failed. Please try again.");
            setBusy(false);
          }
        }}
      >
        {busy ? "Signing out…" : "Sign out"}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
