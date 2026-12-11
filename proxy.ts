import type { NextRequest } from "next/server";
import { updateSession } from "./lib/supabase/proxy";
import { NextResponse } from "next/server";
import { educationOnly, unavailableInEducation } from "./lib/public-release";

export async function proxy(request: NextRequest) {
  if (educationOnly) {
    const path = request.nextUrl.pathname;
    if (path === "/privacy" || path === "/terms") return NextResponse.redirect(new URL(`/marketing/${path.slice(1)}.html`, request.url), 307);
    const projectUpdates = path === "/project-updates" || path.startsWith("/project-updates/");
    if (path.startsWith("/api/") || (projectUpdates && process.env.OBTRIQ_PROJECT_UPDATES_ACTIVE !== "true")) {
      return NextResponse.json({ error: "This service is not available on the educational website." }, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
    if (unavailableInEducation(path)) return NextResponse.redirect(new URL("/roadmap", request.url), 303);
    return NextResponse.next();
  }
  if (!/^\/(account|dashboard|login|register)(\/|$)/.test(request.nextUrl.pathname)) return NextResponse.next();
  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
