import { requestOrigin } from "../security";
import { boundedFetch } from "../bounded-fetch";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const c = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      global: { fetch: boundedFetch },
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(values) {
          values.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          values.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );
  let user = null;
  try {
    user = (await c.auth.getUser()).data.user;
  } catch {}
  const path = request.nextUrl.pathname;
  const protectedPage =
    path === "/account" ||
    path.startsWith("/account/") ||
    path === "/dashboard";
  function move(url: URL) {
    const redirect = NextResponse.redirect(url);
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    redirect.headers.set("Cache-Control", "no-store");
    return redirect;
  }
  if (!user && protectedPage) {
    const url = new URL("/login", requestOrigin(request));
    url.searchParams.set("next", path);
    return move(url);
  }
  if (user && (path === "/login" || path === "/register")) {
    const url = new URL("/account", requestOrigin(request));
    return move(url);
  }
  return response;
}
