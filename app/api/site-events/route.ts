import { createSiteEventHandler } from "../../../lib/site-events";
import { site } from "../../../lib/site";
export const runtime = "nodejs";
export async function POST(request: Request) {
  return createSiteEventHandler({enabled:process.env.OBTRIQ_AUDIENCE_MEASUREMENT_ENABLED==="true",approved:process.env.OBTRIQ_AUDIENCE_MEASUREMENT_APPROVAL==="approved-consent-and-privacy",origin:site.origin,supabaseUrl:process.env.OBTRIQ_AUDIENCE_SUPABASE_URL,serviceKey:process.env.OBTRIQ_AUDIENCE_SERVICE_KEY})(request);
}
