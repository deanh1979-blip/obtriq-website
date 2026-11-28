import { boundedFetch } from "./bounded-fetch";
import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createBrowserClient(supabaseUrl, supabaseKey, {
  global: { fetch: boundedFetch },
});

export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseKey, {
    global: { fetch: boundedFetch },
  });
}
