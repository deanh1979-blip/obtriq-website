/**
 * SYNTHETIC ONLY. A loopback GoTrue/PostgREST-shaped protocol harness.
 * No Supabase/Stripe request, production credential, database or email delivery.
 * This file is not imported by the application and must never be deployed.
 */
import http from "node:http";
import { createHmac, randomBytes, randomUUID, scryptSync, timingSafeEqual, createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import demoAgreement from "../lib/agreement-demo.json" with { type: "json" };

const QA_EMAIL = "qa@example.invalid";
const QA_PASSWORD = "PreviewOnly-2026!";
const APP_ORIGINS = new Set(["http://127.0.0.1:4320", "http://localhost:4320"]);
const SCENARIOS = new Set(["active", "past_due", "cancelled", "canceled", "expired", "inactive", "cancel_at_period_end"]);
const BILLING_MODES = new Set(["success", "denied", "malformed", "invalid_destination", "unavailable"]);
const CREATED = "2026-11-28T10:00:00.000Z";
const json64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");

export function createFixtureServer({ port = 4319 } = {}) {
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw Error("Invalid fixture port");
  const signingKey = randomBytes(32);
  const users = new Map();
  const sessions = new Map();
  const refreshTokens = new Map();
  const pendingCodes = new Map();
  const counters = {};
  const emails = [];
  const agreementLedger = new Map();
  const trialLedger = new Map();
  let agreementMode = "current";
  let scenario = "active";
  let billingMode = "success";
  let requestNumber = 0;
  let listenPort = port;

  const passwordHash = (password) => scryptSync(password, "obtriq-synthetic-fixture-only", 32);
  const safeEmail = (value) => typeof value === "string" && value.length <= 254 && /^[^\s@]+@[^\s@]+\.invalid$/i.test(value);
  const safeRedirect = (value, fallback = "http://127.0.0.1:4320/auth/callback") => {
    try { const u = new URL(value); if (APP_ORIGINS.has(u.origin) && u.pathname === "/auth/callback") return u.href; } catch {}
    return fallback;
  };
  function addUser(email, password, fullName = "Synthetic QA Researcher", confirmed = true) {
    const user = {
      id: email === QA_EMAIL ? "11111111-1111-4111-8111-111111111111" : randomUUID(),
      instance_id: "00000000-0000-0000-0000-000000000000",
      aud: "authenticated", role: "authenticated", email,
      email_confirmed_at: confirmed ? CREATED : null,
      phone: "", confirmed_at: confirmed ? CREATED : null,
      last_sign_in_at: confirmed ? CREATED : null,
      app_metadata: { provider: "email", providers: ["email"] },
      user_metadata: { full_name: String(fullName).slice(0,128), synthetic_fixture: true },
      identities: [], created_at: CREATED, updated_at: CREATED, is_anonymous: false,
    };
    user.identities = [{ identity_id: randomUUID(), id: user.id, user_id: user.id, identity_data: { sub: user.id, email }, provider: "email", last_sign_in_at: CREATED, created_at: CREATED, updated_at: CREATED }];
    users.set(email.toLowerCase(), { user, hash: passwordHash(password) });
    return user;
  }
  function reset() {
    users.clear(); sessions.clear(); refreshTokens.clear(); pendingCodes.clear(); emails.length = 0;
    scenario = "active"; billingMode = "success"; agreementMode = "current"; agreementLedger.clear();trialLedger.clear();
    addUser(QA_EMAIL, QA_PASSWORD);
  }
  reset();
  const nowSeconds = () => Math.floor(Date.now() / 1000);
  function agreementDocument() { return {
    ...demoAgreement,version:agreementMode==="new_version"?"synthetic-review-v2":demoAgreement.version,
    content_sha256:createHash("sha256").update(demoAgreement.content_text).digest("hex"),
    published_at:CREATED,synthetic:true,requires_immediate_supply:agreementMode==="requires_supply",
    supply_request_text:"Test request for immediate supply — non-binding synthetic scenario.",
    supply_acknowledgement_text:"Test acknowledgement of supply terms — non-binding synthetic scenario.",
  }; }
  function sign(payload) { const body = `${json64({alg:"HS256",typ:"JWT"})}.${json64(payload)}`; return `${body}.${createHmac("sha256", signingKey).update(body).digest("base64url")}`; }
  function issue(user, priorSessionId = null) {
    const sessionId = priorSessionId || randomUUID();
    const issued = nowSeconds();
    const accessToken = sign({iss:`http://127.0.0.1:${listenPort}/auth/v1`,sub:user.id,aud:"authenticated",exp:issued+3600,iat:issued,email:user.email,role:"authenticated",aal:"aal1",amr:[{method:"password",timestamp:issued}],session_id:sessionId,is_anonymous:false});
    const refreshToken = `fixture-refresh-${randomBytes(24).toString("hex")}`;
    sessions.set(sessionId, {userId:user.id,expires:issued+3600});
    refreshTokens.set(refreshToken, {userId:user.id,sessionId});
    return {access_token:accessToken,token_type:"bearer",expires_in:3600,expires_at:issued+3600,refresh_token:refreshToken,user:{...user}};
  }
  function userForId(id) { return [...users.values()].find(x => x.user.id === id)?.user || null; }
  function bearer(req) {
    const token = String(req.headers.authorization || "").replace(/^Bearer /i, "");
    try {
      const parts = token.split("."); if(parts.length!==3) return null;
      const expected = createHmac("sha256",signingKey).update(`${parts[0]}.${parts[1]}`).digest();
      const signature = Buffer.from(parts[2],"base64url");
      if(signature.length!==expected.length || !timingSafeEqual(signature,expected))return null;
      const claim=JSON.parse(Buffer.from(parts[1],"base64url").toString());
      if(claim.exp<=nowSeconds() || !sessions.has(claim.session_id))return null;
      const user=userForId(claim.sub); return user?{user,sessionId:claim.session_id}:null;
    }catch{return null;}
  }
  function rows(user) {
    const end = new Date(Date.now() + (scenario === "expired" ? -86400000 : 30*86400000)).toISOString();
    const trial=trialLedger.get(user.id);
    const live = scenario === "active" || scenario === "cancel_at_period_end" || (trial&&Date.parse(trial)>Date.now());
    const subscriptionStatus = scenario === "cancel_at_period_end" ? "active" : scenario === "cancelled" ? "canceled" : scenario;
    return {
      profiles: { id:user.id,full_name:user.user_metadata.full_name,created_at:user.created_at,updated_at:user.updated_at },
      entitlements: {user_id:user.id,plan_code:trial?"obtriq-card-free-trial":"obtriq-pro",status:live || scenario === "expired" ? "active" : scenario === "past_due" ? "past_due" : scenario === "inactive" ? "inactive" : "expired",desktop_access:live || scenario === "expired",research_access:live || scenario === "expired",access_expires_at:trial|| (scenario === "inactive" ? null:end),updated_at:new Date().toISOString()},
      subscriptions: {user_id:user.id,provider:"stripe",provider_customer_id:scenario === "inactive" ? null:"cus_fixture_synthetic_only",provider_subscription_id:scenario === "inactive"?null:"sub_fixture_synthetic_only",plan_code:"obtriq-pro",status:subscriptionStatus,current_period_start:CREATED,current_period_end:end,cancel_at_period_end:scenario === "cancel_at_period_end",updated_at:new Date().toISOString()},
    };
  }
  const authError = (res, status, code, message) => send(res,status,{code:status,error_code:code,msg:message,message});
  function send(res,status,body,headers={}) {res.writeHead(status,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Obtriq-Fixture":"synthetic-only",...headers});res.end(body===undefined?undefined:JSON.stringify(body));}
  async function body(req) {
    let value=""; for await (const chunk of req) {value+=chunk;if(Buffer.byteLength(value)>16384)throw Object.assign(Error("Body too large"),{status:413});}
    if(!value)return {};try{return JSON.parse(value);}catch{throw Object.assign(Error("Invalid JSON"),{status:400});}
  }
  function addEmail(type,user,challenge,redirectTo) {
    const code=`fixture-${type}-${++requestNumber}`;
    pendingCodes.set(code,{userId:user.id,challenge:challenge||null,expires:Date.now()+600000,type});
    const link=new URL(safeRedirect(redirectTo));link.searchParams.set("code",code);
    if(type==="recovery")link.searchParams.set("next","/reset-password");
    const event={type,email:user.email,callback_url:link.href,created_at:new Date().toISOString(),synthetic:true};
    emails.push(event);if(emails.length>20)emails.shift();return event;
  }
  const server=http.createServer(async(req,res)=>{
    try {
      const remote=req.socket.remoteAddress;
      if(!["127.0.0.1","::1","::ffff:127.0.0.1"].includes(remote))return send(res,403,{error:"Loopback only"});
      const host=String(req.headers.host||"");
      if(!new RegExp(`^(127\\.0\\.0\\.1|localhost):${listenPort}$`).test(host))return send(res,403,{error:"Invalid local host"});
      const origin=req.headers.origin;
      if(origin && !APP_ORIGINS.has(origin))return send(res,403,{error:"Fixture origin denied"});
      if(origin){res.setHeader("Access-Control-Allow-Origin",origin);res.setHeader("Vary","Origin");res.setHeader("Access-Control-Allow-Credentials","true");}
      res.setHeader("Access-Control-Allow-Headers","authorization,apikey,content-type,x-client-info,x-supabase-api-version,prefer,accept,range");
      res.setHeader("Access-Control-Allow-Methods","GET,POST,PUT,PATCH,OPTIONS");
      if(req.method==="OPTIONS"){res.writeHead(204);res.end();return;}
      const url=new URL(req.url,`http://127.0.0.1:${listenPort}`); const path=url.pathname;
      const countKey=`${req.method} ${path}`;counters[countKey]=(counters[countKey]||0)+1;
      if(path==="/health")return send(res,200,{ok:true,synthetic:true,production:false});
      if(path==="/__fixture/state" && req.method==="GET")return send(res,200,{synthetic:true,scenario,billing:billingMode,users:[...users.values()].map(x=>({email:x.user.email,confirmed:!!x.user.email_confirmed_at})),emails:[...emails],counters:{...counters}});
      if(path==="/__fixture/control" && req.method==="POST"){
        const input=await body(req);
        if(input.reset===true)reset();
        if(input.scenario!==undefined){if(!SCENARIOS.has(input.scenario))return send(res,400,{error:"Unsupported scenario"});scenario=input.scenario;}
        if(input.billing!==undefined){if(!BILLING_MODES.has(input.billing))return send(res,400,{error:"Unsupported billing mode"});billingMode=input.billing;}
        if(input.agreement!==undefined){if(!["current","unpublished","new_version","requires_supply"].includes(input.agreement))return send(res,400,{error:"Unsupported agreement mode"});agreementMode=input.agreement;}
        if(input.clearAgreements===true)agreementLedger.clear();
        if(input.revokeSessions===true){sessions.clear();refreshTokens.clear();}
        return send(res,200,{ok:true,synthetic:true,scenario,billing:billingMode});
      }
      if(path==="/auth/v1/signup" && req.method==="POST"){
        const input=await body(req);const email=String(input.email||"").toLowerCase();
        if(!safeEmail(email)||typeof input.password!=="string"||input.password.length<8)return authError(res,400,"validation_failed","Use a synthetic .invalid email and an 8-character password");
        const existing=users.get(email);const user=existing?.user||addUser(email,input.password,input.data?.full_name||"Synthetic new member",false);
        addEmail("confirmation",user,input.code_challenge,url.searchParams.get("redirect_to"));
        return send(res,200,{...user});
      }
      if(path==="/auth/v1/recover" && req.method==="POST"){
        const input=await body(req);const stored=users.get(String(input.email||"").toLowerCase());
        if(stored)addEmail("recovery",stored.user,input.code_challenge,url.searchParams.get("redirect_to"));
        return send(res,200,{});
      }
      if(path==="/auth/v1/token" && req.method==="POST"){
        const input=await body(req);const grant=url.searchParams.get("grant_type");
        if(grant==="password"){
          const stored=users.get(String(input.email||"").toLowerCase());
          if(!stored||typeof input.password!=="string"||!timingSafeEqual(stored.hash,passwordHash(input.password)))return authError(res,400,"invalid_credentials","Invalid login credentials");
          if(!stored.user.email_confirmed_at)return authError(res,400,"email_not_confirmed","Email not confirmed");
          stored.user.last_sign_in_at=new Date().toISOString();return send(res,200,issue(stored.user));
        }
        if(grant==="refresh_token"){
          const old=refreshTokens.get(input.refresh_token);if(!old||!sessions.has(old.sessionId))return authError(res,400,"refresh_token_not_found","Invalid refresh token");
          const user=userForId(old.userId);if(!user)return authError(res,400,"user_not_found","User not found");
          refreshTokens.delete(input.refresh_token);return send(res,200,issue(user,old.sessionId));
        }
        if(grant==="pkce"){
          const pending=pendingCodes.get(input.auth_code);
          if(!pending||pending.expires<Date.now())return authError(res,400,"flow_state_not_found","Invalid or expired confirmation code");
          if(pending.challenge){const computed=createHash("sha256").update(String(input.code_verifier||"")).digest("base64url");if(computed!==pending.challenge)return authError(res,400,"bad_code_verifier","Code verifier mismatch");}
          const user=userForId(pending.userId);if(!user)return authError(res,400,"user_not_found","User not found");
          user.email_confirmed_at=new Date().toISOString();user.confirmed_at=user.email_confirmed_at;pendingCodes.delete(input.auth_code);
          return send(res,200,issue(user));
        }
        return authError(res,400,"unsupported_grant_type","Unsupported grant");
      }
      const auth=bearer(req);
      if(path.startsWith("/rest/v1/rpc/obtriq_")){
        if(!auth)return send(res,401,{message:"Synthetic session required"});
        if(req.method!=="POST")return send(res,405,{message:"RPC requires POST"});
        const input=await body(req),doc=agreementDocument();
        const current=agreementMode!=="unpublished"&&input.p_version===doc.version&&input.p_sha256===doc.content_sha256;
        const key=`${auth.user.id}:${doc.version}`;
        const history=[...agreementLedger.values()].filter(a=>a.user_id===auth.user.id);
        if(path.endsWith("/obtriq_agreement_state"))return send(res,200,{available:current&&input.p_allow_synthetic===true,accepted:current&&agreementLedger.has(key),document:current?doc:undefined,acceptance:agreementLedger.get(key)||null,history});
        if(path.endsWith("/obtriq_accept_purchase_agreement")){
          if(!current||input.p_agree!==true||input.p_synthetic_acknowledgement!==true||
            (doc.requires_immediate_supply&&(input.p_supply_request!==true||input.p_supply_acknowledgement!==true)))return send(res,400,{message:"Current explicit synthetic acknowledgement required"});
          if(!agreementLedger.has(key))agreementLedger.set(key,{id:randomUUID(),user_id:auth.user.id,document_version:doc.version,content_sha256:doc.content_sha256,accepted_at:new Date().toISOString(),supply_requested:input.p_supply_request===true,supply_acknowledged:input.p_supply_acknowledgement===true,synthetic_acknowledged:true,document:{...doc}});
          const {document,...acceptance}=agreementLedger.get(key);return send(res,200,acceptance);
        }
        if(path.endsWith("/obtriq_agreement_receipt")){
          const a=history.find(x=>x.id===input.p_acceptance_id);if(!a)return send(res,403,{message:"Owned receipt required"});
          const {document,...acceptance}=a;return send(res,200,{document,acceptance});
        }
        return send(res,403,{message:"No service-only RPC is exposed to fixture browser roles"});
      }
      if(path==="/auth/v1/user"){
        if(!auth)return authError(res,401,"bad_jwt","Invalid JWT");
        if(req.method==="GET")return send(res,200,auth.user);
        if(req.method==="PUT"){
          const input=await body(req);if(input.password!==undefined){if(typeof input.password!=="string"||input.password.length<8)return authError(res,422,"weak_password","Password too short");users.get(auth.user.email).hash=passwordHash(input.password);}
          if(input.data?.full_name!==undefined)auth.user.user_metadata.full_name=String(input.data.full_name).slice(0,128);
          auth.user.updated_at=new Date().toISOString();return send(res,200,auth.user);
        }
      }
      if(path==="/auth/v1/logout" && req.method==="POST"){
        if(auth){sessions.delete(auth.sessionId);for(const [key,value]of refreshTokens){if(value.sessionId===auth.sessionId)refreshTokens.delete(key);}}
        res.writeHead(204,{"Cache-Control":"no-store","X-Obtriq-Fixture":"synthetic-only"});res.end();return;
      }
      if(path.startsWith("/rest/v1/")){
        if(!auth)return send(res,401,{code:"PGRST301",message:"Synthetic session required"});
        const table=path.slice("/rest/v1/".length);const row=rows(auth.user)[table];if(!row)return send(res,404,{code:"42P01",message:"Unknown synthetic table"});
        const filter=url.searchParams.get(table==="profiles"?"id":"user_id");if(filter&&filter!==`eq.${auth.user.id}`)return send(res,403,{code:"42501",message:"Synthetic ownership restriction"});
        if(req.method==="PATCH"&&table==="profiles"){const input=await body(req);if(typeof input.full_name!=="string"||input.full_name.length>128)return send(res,400,{message:"Invalid profile"});auth.user.user_metadata.full_name=input.full_name;return send(res,200,[rows(auth.user).profiles]);}
        if(req.method!=="GET")return send(res,405,{error:"Unsupported fixture mutation"});
        const fields=url.searchParams.get("select");const selected=fields&&fields!=="*"?Object.fromEntries(fields.split(",").filter(k=>Object.hasOwn(row,k)).map(k=>[k,row[k]])):row;
        const singular=String(req.headers.accept||"").includes("application/vnd.pgrst.object+json");return send(res,200,singular?selected:[selected],{"Content-Range":"0-0/1"});
      }
      if(path==="/api/account/me"||path==="/api/account/entitlement"){
        if(!auth)return send(res,401,{ok:false,error:"Synthetic session required"});const r=rows(auth.user);
        return send(res,200,path.endsWith("/entitlement")?{ok:true,entitlement:r.entitlements}:{ok:true,user:auth.user,profile:r.profiles,subscription:r.subscriptions,entitlement:r.entitlements});
      }
      if(path==="/api/billing/catalog"&&req.method==="GET"){
        if(!auth)return send(res,401,{error:"Synthetic session required"});
        return send(res,200,{currency:"gbp",standard:{month:2499,year:24900},founding:{month:1999,year:19900,limit:100,available:true},trial:{days:14,cardRequired:false,available:true,eligible:scenario==="inactive"&&!trialLedger.has(auth.user.id)},qualification:{enabled:true},sharedDesktopMobile:true,synthetic:true});
      }
      if(["/api/billing/checkout","/api/billing/portal","/api/billing/trial"].includes(path)&&req.method==="POST"){
        if(!auth)return send(res,401,{ok:false,error:"Synthetic session required"});
        if(!path.endsWith("portal")&&(agreementMode==="unpublished"||!agreementLedger.has(`${auth.user.id}:${agreementDocument().version}`)))return send(res,409,{ok:false,error:"Synthetic agreement acknowledgement required"});
        if(path.endsWith("checkout")){const input=await body(req);if(input.interval!==undefined&&!["month","year"].includes(input.interval))return send(res,400,{error:"Invalid synthetic interval"});}
        if(billingMode==="denied")return send(res,403,{ok:false,error:"Synthetic billing denial"});
        if(billingMode==="unavailable")return send(res,503,{ok:false,error:"Synthetic billing outage"});
        if(billingMode==="malformed"){res.writeHead(200,{"Content-Type":"application/json","Cache-Control":"no-store"});res.end("not-json");return;}
        if(path.endsWith("trial")){
          if(scenario!=="inactive"||trialLedger.has(auth.user.id)||!auth.user.email_confirmed_at)return send(res,409,{error:"Synthetic trial ineligible"});
          const expiresAt=new Date(Date.now()+14*86400000).toISOString();trialLedger.set(auth.user.id,expiresAt);
          return send(res,200,{ok:true,expiresAt,days:14,cardRequired:false,automaticBilling:false,synthetic:true});
        }
        if(billingMode==="invalid_destination")return send(res,200,{ok:true,url:"https://example.invalid/not-stripe"});
        return send(res,200,{ok:true,synthetic:true,url:path.endsWith("checkout")?"https://checkout.stripe.com/c/pay/cs_test_obtriq_fixture_only_DO_NOT_PAY":"https://billing.stripe.com/p/session/test_obtriq_fixture_only_DO_NOT_PAY"});
      }
      return send(res,404,{error:"Unknown synthetic fixture endpoint"});
    }catch(error){return send(res,error.status||500,{error:error.status?error.message:"Synthetic fixture failure"});}
  });
  return {
    server,
    listen:()=>new Promise((resolve,reject)=>{server.once("error",reject);server.listen(port,"127.0.0.1",()=>{listenPort=server.address().port;resolve({port:listenPort,url:`http://127.0.0.1:${listenPort}`});});}),
    close:()=>new Promise(resolve=>server.close(resolve)),
  };
}

async function selfTest() {
  const assert=await import("node:assert/strict");
  const fixture=createFixtureServer({port:0});const{url}=await fixture.listen();let count=0;
  const request=async(path,options={})=>fetch(url+path,options);
  const post=(path,value,headers={})=>request(path,{method:"POST",headers:{"Content-Type":"application/json",...headers},body:JSON.stringify(value)});
  try {
    assert.equal((await request("/health")).status,200);count++;
    assert.equal((await request("/health",{headers:{Origin:"https://example.invalid"}})).status,403);count++;
    assert.equal((await post("/auth/v1/token?grant_type=password",{email:QA_EMAIL,password:"wrong"})).status,400);count++;
    const login=await post("/auth/v1/token?grant_type=password",{email:QA_EMAIL,password:QA_PASSWORD});assert.equal(login.status,200);const session=await login.json();assert.ok(session.access_token);count++;
    const headers={Authorization:`Bearer ${session.access_token}`};assert.equal((await request("/auth/v1/user",{headers})).status,200);count++;
    const row=await(await request(`/rest/v1/entitlements?user_id=eq.${session.user.id}&select=status,desktop_access`,{headers})).json();assert.equal(row[0].status,"active");count++;
    assert.equal((await request("/rest/v1/entitlements?user_id=eq.someone-else",{headers})).status,403);count++;
    await post("/__fixture/control",{scenario:"past_due"});const overdue=await(await request("/rest/v1/entitlements",{headers})).json();assert.equal(overdue[0].desktop_access,false);count++;
    assert.equal((await post("/api/billing/checkout",{},headers)).status,409);count++;
    const agreementHash=createHash("sha256").update(demoAgreement.content_text).digest("hex");
    assert.equal((await post("/rest/v1/rpc/obtriq_accept_purchase_agreement",{p_version:demoAgreement.version,p_sha256:agreementHash,p_agree:true,p_synthetic_acknowledgement:true},headers)).status,200);count++;
    assert.equal((await post("/api/billing/checkout",{},headers)).status,200);count++;
    await post("/__fixture/control",{billing:"denied"});assert.equal((await post("/api/billing/portal",{},headers)).status,403);count++;
    const recovery=await post("/auth/v1/recover?redirect_to=http%3A%2F%2F127.0.0.1%3A4320%2Fauth%2Fcallback",{email:QA_EMAIL});assert.equal(recovery.status,200);count++;
    const state=await(await request("/__fixture/state")).json();assert.match(state.emails.at(-1).callback_url,/next=%2Freset-password/);count++;
    await post("/auth/v1/signup",{email:"new@example.invalid",password:QA_PASSWORD,data:{full_name:"Synthetic New Member"}});assert.equal((await post("/auth/v1/token?grant_type=password",{email:"new@example.invalid",password:QA_PASSWORD})).status,400);count++;
    const latest=await(await request("/__fixture/state")).json();const code=new URL(latest.emails.at(-1).callback_url).searchParams.get("code");assert.equal((await post("/auth/v1/token?grant_type=pkce",{auth_code:code,code_verifier:""})).status,200);count++;
    const refreshed=await post("/auth/v1/token?grant_type=refresh_token",{refresh_token:session.refresh_token});assert.equal(refreshed.status,200);count++;
    await post("/auth/v1/logout",{},headers);assert.equal((await request("/auth/v1/user",{headers})).status,401);count++;
    // Exercise the installed real SDK as well as direct HTTP protocol shapes.
    await post("/__fixture/control",{reset:true});
    const { createClient }=await import("@supabase/supabase-js");
    const memory=new Map();
    const sdk=createClient(url,"fixture-anon-not-a-real-credential",{auth:{flowType:"pkce",autoRefreshToken:false,persistSession:true,storage:{getItem:key=>memory.get(key)||null,setItem:(key,value)=>memory.set(key,value),removeItem:key=>memory.delete(key)}}});
    const signedIn=await sdk.auth.signInWithPassword({email:QA_EMAIL,password:QA_PASSWORD});assert.equal(signedIn.error,null);assert.equal(signedIn.data.user.email,QA_EMAIL);count++;
    assert.equal((await sdk.auth.getUser()).data.user.email,QA_EMAIL);count++;
    const rpcArgs={p_version:demoAgreement.version,p_sha256:agreementHash,p_allow_synthetic:true};
    assert.equal((await sdk.rpc("obtriq_agreement_state",rpcArgs)).data.accepted,false);count++;
    assert.equal((await sdk.rpc("obtriq_accept_purchase_agreement",{...rpcArgs,p_agree:true,p_synthetic_acknowledgement:true})).error,null);count++;
    assert.equal((await sdk.rpc("obtriq_agreement_state",rpcArgs)).data.accepted,true);count++;
    const single=await sdk.from("entitlements").select("status,desktop_access").eq("user_id",signedIn.data.user.id).maybeSingle();assert.equal(single.error,null);assert.equal(single.data.desktop_access,true);count++;
    assert.equal((await sdk.auth.refreshSession()).error,null);count++;
    assert.equal((await sdk.auth.signOut()).error,null);assert.equal((await sdk.auth.getSession()).data.session,null);count++;
    const signup=await sdk.auth.signUp({email:"sdk@example.invalid",password:QA_PASSWORD,options:{data:{full_name:"Synthetic SDK Member"},emailRedirectTo:"http://127.0.0.1:4320/auth/callback"}});assert.equal(signup.error,null);assert.equal(signup.data.session,null);count++;
    const signupState=await(await request("/__fixture/state")).json();const signupCode=new URL(signupState.emails.at(-1).callback_url).searchParams.get("code");const exchanged=await sdk.auth.exchangeCodeForSession(signupCode);assert.equal(exchanged.error,null);assert.equal(exchanged.data.user.email,"sdk@example.invalid");count++;
    assert.equal((await sdk.auth.resetPasswordForEmail("sdk@example.invalid",{redirectTo:"http://127.0.0.1:4320/auth/callback?next=/reset-password"})).error,null);const recoveryState=await(await request("/__fixture/state")).json();const recoveryCode=new URL(recoveryState.emails.at(-1).callback_url).searchParams.get("code");assert.equal((await sdk.auth.exchangeCodeForSession(recoveryCode)).error,null);count++;
    assert.equal((await sdk.auth.updateUser({password:"SyntheticChanged-2026!"})).error,null);await sdk.auth.signOut();assert.equal((await sdk.auth.signInWithPassword({email:"sdk@example.invalid",password:"SyntheticChanged-2026!"})).error,null);count++;
    await sdk.auth.signOut();
    console.log(`Synthetic protocol and installed-Supabase-SDK self-test: ${count} checks PASS. No external request or real provider used.`);
  }finally{await fixture.close();}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  if(process.argv.includes("--self-test")){await selfTest();}
  else {const fixture=createFixtureServer();await fixture.listen();console.log("SYNTHETIC ONLY auth/billing contract fixture listening on http://127.0.0.1:4319; no real email, Supabase or Stripe. Control/state endpoints are loopback-only.");for(const signal of ["SIGINT","SIGTERM"])process.once(signal,async()=>{await fixture.close();process.exit(0);});}
}
