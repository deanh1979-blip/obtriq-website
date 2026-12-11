import { createProjectUpdatesHostedHandler } from "./project-updates/project-update-hosted.mjs";
import { site } from "./site";
// Must remain off until scoped publication, privacy/processor and sender approval.
export async function projectUpdateRoute(request: Request) {
  try {
    return await createProjectUpdatesHostedHandler({config:{measurementApproved:process.env.OBTRIQ_AUDIENCE_MEASUREMENT_ENABLED==="true"&&process.env.OBTRIQ_AUDIENCE_MEASUREMENT_APPROVAL==="approved-consent-and-privacy",active:process.env.OBTRIQ_PROJECT_UPDATES_ACTIVE==="true",ownerApprovalReference:process.env.OBTRIQ_PROJECT_UPDATES_APPROVAL||"",privacyAndTransfersApproved:process.env.OBTRIQ_PROJECT_UPDATES_PRIVACY_APPROVED==="true",abuseProtectionApproved:process.env.OBTRIQ_PROJECT_UPDATES_ABUSE_APPROVED==="true",freeProviderConfirmed:process.env.OBTRIQ_PROJECT_UPDATES_FREE_PROVIDER_CONFIRMED==="true",publicOrigin:site.origin},signingKey:process.env.OBTRIQ_PROJECT_UPDATES_SIGNING_KEY,serviceKey:process.env.OBTRIQ_AUDIENCE_SERVICE_KEY,supabaseUrl:process.env.OBTRIQ_AUDIENCE_SUPABASE_URL,resendKey:process.env.OBTRIQ_RESEND_API_KEY,workerKey:process.env.OBTRIQ_PROJECT_UPDATES_WORKER_KEY})(request);
  } catch {return new Response("Project-update subscriptions are not active yet.",{status:503,headers:{"Cache-Control":"no-store"}});}
}
