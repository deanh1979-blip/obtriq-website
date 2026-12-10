import { boundedFetch } from "./bounded-fetch";
import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// Construct only when an enabled authentication flow actually requests a client.
export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseKey, {
    global: { fetch: boundedFetch },
  });
}
