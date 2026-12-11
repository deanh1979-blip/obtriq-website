export const audiencePreferenceKey = "obtriq-audience-measurement";
export const audiencePreferenceVersion = 1;
export function audienceChoice(raw: string | null, now = Date.now()): "yes" | "no" | null {
  if (!raw) return null;
  try { const p=JSON.parse(raw); return p.version===audiencePreferenceVersion && (p.choice==="yes"||p.choice==="no") && Number.isFinite(p.at) && p.at<=now && now-p.at<180*86400000 ? p.choice : null; } catch { return null; }
}
export function saveAudienceChoice(choice: "yes" | "no", now=Date.now()) {
  if(typeof window!=="undefined") { localStorage.setItem(audiencePreferenceKey,JSON.stringify({version:audiencePreferenceVersion,choice,at:now})); window.dispatchEvent(new Event("obtriq-audience-choice")); }
}
export function isMeasurementPage(path: string) {
 return !/^\/(api|account|auth|reset|reset-password|forgot-password|login|register|signup|dashboard|design-lab|marketing)(\/|$)/.test(path) && !/^\/project-updates\/(confirm|unsubscribe|maintenance|signup)(\/|$)/.test(path);
}
export const pageGroups = ["home", "research-library", "methodology", "platform", "pricing", "learn", "project-updates", "other"] as const;
export const trafficSources = ["direct", "search", "bluesky", "youtube", "linkedin", "instagram", "tiktok", "x", "facebook", "threads", "reddit", "stocktwits", "discord", "partner", "other"] as const;
export const trafficCampaigns = ["unassigned", "education", "research-methods", "profile", "project-updates", "notebook", "verification", "other"] as const;
export function pageGroup(pathname: string) {
  if (pathname === "/") return "home";
  const first = pathname.split("/")[1];
  return (pageGroups as readonly string[]).includes(first) ? first : "other";
}
export function classifyTraffic(source: string | null, campaign: string | null) {
  const aliases: Record<string,string> = {ig:"instagram",yt:"youtube",twitter:"x",bsky:"bluesky",google:"search",bing:"search"};
  const normal = aliases[source || ""] || source;
  return {source: normal ? (trafficSources as readonly string[]).includes(normal) ? normal : "other" : "direct",campaign: campaign ? (trafficCampaigns as readonly string[]).includes(campaign) ? campaign : "other" : "unassigned"};
}
// Reduce a referrer to an approved source label; never send or store its URL.
export function classifyReferrer(referrer:string,siteOrigin:string) {
 try {
  if(!referrer)return "direct";
  const url=new URL(referrer),own=new URL(siteOrigin);
  if(!["http:","https:"].includes(url.protocol))return "other";
  if(url.origin===own.origin)return "direct";
  const h=url.hostname.toLowerCase().replace(/^www\./,"");
  const host=(domain:string)=>h===domain||h.endsWith("."+domain);
  if(host("google.com")||host("google.co.uk")||host("bing.com")||host("duckduckgo.com"))return "search";
  const domains:Record<string,string>={"bsky.app":"bluesky","youtube.com":"youtube","youtu.be":"youtube","linkedin.com":"linkedin","instagram.com":"instagram","tiktok.com":"tiktok","x.com":"x","t.co":"x","facebook.com":"facebook","threads.net":"threads","threads.com":"threads","reddit.com":"reddit","stocktwits.com":"stocktwits","discord.com":"discord","discord.gg":"discord"};
  for(const [domain,label]of Object.entries(domains))if(host(domain))return label;
  return "other";
 }catch{return "other";}
}

type EventConfig = { enabled: boolean; approved: boolean; origin: string; supabaseUrl?: string; serviceKey?: string };
export function createSiteEventHandler(config: EventConfig, fetchImpl: typeof fetch = fetch) {
  return async (request: Request) => {
    const reply = (status: number) => new Response(null,{status,headers:{"Cache-Control":"no-store"}});
    if (!config.enabled || !config.approved) return reply(204);
    if (request.method !== "POST") return reply(405);
    if (new URL(request.url).origin !== config.origin || request.headers.get("Origin") !== config.origin || request.headers.get("Sec-Fetch-Site") !== "same-origin") return reply(403);
    if (request.headers.get("DNT") === "1" || request.headers.get("Sec-GPC") === "1") return reply(204);
    if (request.headers.get("Content-Type") !== "application/json" || Number(request.headers.get("Content-Length") || 0) > 512) return reply(400);
    let text = "";
    const reader = request.body?.getReader();
    if (reader) for (;;) {const {value,done}=await reader.read();if(done) break;text+=new TextDecoder().decode(value);if(new TextEncoder().encode(text).length>512){await reader.cancel();return reply(413);}}
    let body; try {body=JSON.parse(text);} catch {return reply(400);}
    if (!body || body.consent !== true || Object.keys(body).some(k=>!["group","source","campaign","consent"].includes(k)) || !(pageGroups as readonly unknown[]).includes(body.group) || !(trafficSources as readonly unknown[]).includes(body.source) || !(trafficCampaigns as readonly unknown[]).includes(body.campaign)) return reply(400);
    if (!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(config.supabaseUrl || "") || !config.serviceKey) return reply(503);
    try {const response=await fetchImpl(config.supabaseUrl+"/rest/v1/rpc/obtriq_site_pageview",{method:"POST",redirect:"error",signal:AbortSignal.timeout(5000),headers:{apikey:config.serviceKey,...(config.serviceKey.startsWith("sb_secret_")?{}:{Authorization:"Bearer "+config.serviceKey}),"Content-Type":"application/json"},body:JSON.stringify({p_group:body.group,p_source:body.source,p_campaign:body.campaign})});return reply(response.ok?204:503);} catch {return reply(503);}
  };
}
