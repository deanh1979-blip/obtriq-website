import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { createServerClient } from "@supabase/ssr";
const origin = process.env.PREVIEW_URL || "http://127.0.0.1:4320";
const fixture = "http://127.0.0.1:4319";
const routes = [
  "/",
  "/platform",
  "/desktop",
  "/methodology",
  "/performance",
  "/mobile",
  "/live",
  "/roadmap",
  "/pricing",
  "/about",
  "/contact",
  "/learn",
  "/downloads",
  "/terms",
  "/privacy",
  "/cookies",
  "/cancellation",
  "/risk-disclaimer",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/billing/success",
  "/billing/cancel",
];
for (const route of routes)
  test(`renders and protects preview ${route}`, async () => {
    const r = await fetch(origin + route);
    assert.equal(r.status, 200);
    const html = await r.text();
    assert.match(html, /<h1/);
    assert.match(html, /<title>/);
    assert.match(html, /noindex/);
    assert.match(r.headers.get("x-robots-tag"), /noindex/);
    assert.equal(r.headers.get("x-content-type-options"), "nosniff");
    assert.equal(r.headers.get("x-frame-options"), "DENY");
  });
test("all public internal page links resolve, including six retained guides", async () => {
  const found = new Set();
  for (const route of routes.slice(0, 18)) {
    const html = await (await fetch(origin + route)).text();
    for (const m of html.matchAll(/href="(\/[^"?]*)"/g)) {
      const path = m[1].split("#")[0];
      if (
        path &&
        !path.startsWith("/_next") &&
        !path.startsWith("/account") &&
        !path.startsWith("/api")
      )
        found.add(path);
    }
  }
  for (const path of found) {
    const r = await fetch(origin + path);
    assert.equal(r.status, 200, path);
  }
});
test("unknown routes and guide return 404", async () => {
  for (const path of ["/does-not-exist", "/research-library/not-a-guide"])
    assert.equal((await fetch(origin + path)).status, 404);
});
test("deprecated diagnostic APIs removed", async () => {
  for (const path of ["/api/account-test", "/api/entitlement-test"])
    assert.equal((await fetch(origin + path)).status, 404);
});
test("preview robots and sitemap", async () => {
  assert.match(
    await (await fetch(origin + "/robots.txt")).text(),
    /Disallow: \//,
  );
  const xml = await (await fetch(origin + "/sitemap.xml")).text();
  assert.match(xml, /www.obtriq.com\/platform/);
  assert.doesNotMatch(xml, /<loc>[^<]*\/(account|api|login)/);
});
test("redirect aliases retain incoming URLs", async () => {
  for (const [from, to] of [
    ["/features", "/platform"],
    ["/membership", "/pricing"],
    ["/refunds", "/cancellation"],
    ["/cookie-policy", "/cookies"],
  ]) {
    const r = await fetch(origin + from, { redirect: "manual" });
    assert.equal(r.status, 308);
    assert.equal(new URL(r.headers.get("location"), origin).pathname, to);
  }
});
function compile(path, requireStub, env={}) {
  const exports = {};
  vm.runInNewContext(
    ts.transpileModule(fs.readFileSync(path, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS },
    }).outputText,
    {
      exports,
      require: requireStub,
      URL,
      Request,
      Response,
      AbortSignal,
      Date,
      fetch,
      process: { env: { OBTRIQ_API_URL: fixture,...env } },
    },
  );
  return exports;
}
const security = compile("lib/security.ts", () => {
  throw Error("unexpected import");
});
for (const value of [
  "https://evil.invalid",
  "//evil.invalid",
  "/\\evil.invalid",
  "/a b",
  "javascript:alert(1)",
  "/\n/evil.invalid",
])
  test(`reject unsafe redirect ${JSON.stringify(value)}`, () =>
    assert.equal(security.safeNext(value), "/account"));
test("safe local redirect preserved", () =>
  assert.equal(
    security.safeNext("/account/settings?from=login"),
    "/account/settings?from=login",
  ));
for (const value of [
  "https://checkout.stripe.com.evil.invalid/s",
  "javascript:alert(1)",
  "http://checkout.stripe.com/s",
  "https://user:pass@checkout.stripe.com/s",
  "https://billing.stripe.com/s",
])
  test(`checkout destination rejected ${value}`, () =>
    assert.equal(security.stripeRedirect(value, "checkout"), null));
test("valid Stripe hosts preserved", () => {
  assert.equal(
    security.stripeRedirect(
      "https://checkout.stripe.com/c/pay/test",
      "checkout",
    ),
    "https://checkout.stripe.com/c/pay/test",
  );
  assert.equal(
    security.stripeRedirect(
      "https://billing.stripe.com/p/session/test",
      "portal",
    ),
    "https://billing.stripe.com/p/session/test",
  );
});
test("expiry, invalid date and inactive state deny entitlement", () => {
  for (const e of [
    { status: "inactive", desktop_access: true },
    { status: "active", desktop_access: false },
    { status: "active", desktop_access: true, access_expires_at: "2020-01-01" },
    { status: "active", desktop_access: true, access_expires_at: "bad-date" },
  ])
    assert.equal(security.activeEntitlement(e), false);
  assert.equal(
    security.activeEntitlement({
      status: "active",
      desktop_access: true,
      access_expires_at: "2099-01-01",
    }),
    true,
  );
});
test("active desktop rows without an explicit expiry do not grant indefinite access", () => {
  for (const expiry of [undefined, null, "", " "]) {
    assert.equal(
      security.activeEntitlement({
        status: "active",
        desktop_access: true,
        access_expires_at: expiry,
      }),
      false,
      `unbounded entitlement: ${JSON.stringify(expiry)}`,
    );
  }
});

test("actual download handler rejects active rows with missing expiry before release lookup", async () => {
  let entitlement;
  let identityChecks = 0;
  const client = {
    auth: {
      getUser: async () => {
        identityChecks++;
        return { data: { user: { id: "synthetic-download-reviewer" } }, error: null };
      },
    },
    from: () => ({
      select: () => ({
        eq: () => ({ maybeSingle: async () => ({ data: entitlement, error: null }) }),
      }),
    }),
  };
  const handler = compile("app/api/downloads/desktop/route.ts", (name) => {
    if (name === "next/server")
      return { NextResponse: { json: Response.json, redirect: Response.redirect } };
    if (name.endsWith("/supabase/server")) return { createClient: async () => client };
    if (name.endsWith("/security")) return security;
    throw Error(`Unexpected download dependency: ${name}`);
  });
  for (const expiry of [undefined, null, "", " "]) {
    entitlement = { status: "active", desktop_access: true, access_expires_at: expiry };
    const response = await handler.GET(new Request(origin + "/api/downloads/desktop"));
    assert.equal(response.status, 403, `unbounded download: ${JSON.stringify(expiry)}`);
    assert.match((await response.json()).error, /active desktop entitlement/);
  }
  entitlement = { status: "active", desktop_access: true, access_expires_at: "2099-01-01" };
  const valid = await handler.GET(new Request(origin + "/api/downloads/desktop"));
  assert.equal(valid.status, 503);
  assert.match((await valid.json()).error, /No approved desktop release/);
  assert.equal(identityChecks, 5);
});

test("agreement verification rejects malformed booleans, altered document and foreign acceptance subject",async()=>{
  const crypto=await import("node:crypto");
  const demo=JSON.parse(fs.readFileSync("lib/agreement-demo.json","utf8"));
  const hash=crypto.createHash("sha256").update(demo.content_text).digest("hex");
  const agreements=compile("lib/agreements.ts",name=>{
    if(name==="node:crypto")return crypto;
    if(name==="./agreement-demo.json")return {default:demo};
    throw Error(`Unexpected agreement dependency: ${name}`);
  },{NEXT_PUBLIC_PREVIEW_MODE:"synthetic",NEXT_PUBLIC_SUPABASE_URL:fixture});
  const user="11111111-1111-4111-8111-111111111111";
  const valid={available:true,accepted:true,document:{...demo,content_sha256:hash,published_at:new Date().toISOString(),synthetic:true,requires_immediate_supply:false},acceptance:{id:"33333333-3333-4333-8333-333333333333",user_id:user,document_version:demo.version,content_sha256:hash,accepted_at:new Date().toISOString(),supply_requested:false,supply_acknowledged:false,synthetic_acknowledged:true}};
  const read=value=>agreements.readAgreementState({rpc:async()=>({data:value,error:null})},user);
  assert.equal((await read(valid)).accepted,true);
  for(const mutated of [
    {...valid,accepted:"yes"}, {...valid,available:"yes"},
    {...valid,document:{...valid.document,content_text:"Altered"}},
    {...valid,acceptance:{...valid.acceptance,user_id:"someone-else"}},
    {...valid,acceptance:{...valid.acceptance,accepted_at:"not-a-date"}},
  ])await assert.rejects(()=>read(mutated),/Invalid|does not match/);
  let receiptRecord={document:valid.document,acceptance:valid.acceptance};
  const route=compile("app/api/account/agreements/route.ts",name=>{
    if(name==="next/server")return {NextResponse:{json:Response.json}};
    if(name.endsWith('/supabase/server'))return {createClient:async()=>({auth:{getUser:async()=>({data:{user:{id:user}},error:null})},rpc:async rpc=>({data:rpc==='obtriq_agreement_state'?valid:rpc==='obtriq_agreement_receipt'?receiptRecord:receiptRecord.acceptance,error:null})})};
    if(name.endsWith('/security'))return security;
    if(name.endsWith('/agreements'))return agreements;
    throw Error(`Unexpected receipt dependency: ${name}`);
  });
  const receiptUrl=origin+'/api/account/agreements?receipt='+valid.acceptance.id;
  assert.equal((await route.GET(new Request(receiptUrl))).status,200);
  assert.equal((await route.GET(new Request(origin+'/api/account/agreements?receipt=44444444-4444-4444-8444-444444444444'))).status,404);
  receiptRecord={...receiptRecord,acceptance:{...valid.acceptance,user_id:'someone-else'}};
  assert.equal((await route.GET(new Request(receiptUrl))).status,404);
  assert.equal((await route.POST(new Request(origin+'/api/account/agreements',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({version:demo.version,sha256:hash,agree:true,syntheticAcknowledgement:true})}))).status,409);
});

test("same-origin request allowed, cross-origin or cross-site denied", () => {
  assert.equal(
    security.sameOrigin(
      new Request(origin + "/api", {
        headers: { origin, host: new URL(origin).host },
      }),
    ),
    true,
  );
  assert.equal(
    security.sameOrigin(
      new Request(origin + "/api", {
        headers: { origin: "https://evil.invalid", host: new URL(origin).host },
      }),
    ),
    false,
  );
  assert.equal(
    security.sameOrigin(
      new Request(origin + "/api", {
        headers: { "sec-fetch-site": "cross-site" },
      }),
    ),
    false,
  );
});
const control = async (data) => {
  const r = await fetch(fixture + "/__fixture/control", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  assert.equal(r.status, 200);
};
test("real SDK cookies through Next account, settings, exports and billing errors (synthetic protocol)", async () => {
  const jar = new Map();
  const c = createServerClient(fixture, "fixture-anon-not-a-real-credential", {
    cookies: {
      getAll: () => [...jar].map(([name, value]) => ({ name, value })),
      setAll: (values) =>
        values.forEach(({ name, value }) => jar.set(name, value)),
    },
  });
  const signed = await c.auth.signInWithPassword({
    email: "qa@example.invalid",
    password: "PreviewOnly-2026!",
  });
  assert.equal(signed.error, null);
  const headers = () => ({
    Cookie: [...jar].map(([k, v]) => `${k}=${v}`).join("; "),
    Origin: origin,
  });
  try {
    let r = await fetch(origin + "/account", { headers: headers() });
    assert.equal(r.status, 200);
    assert.match(await r.text(), /Desktop entitlement/);
    r = await fetch(origin + "/api/account/settings", {
      method: "POST",
      headers: { ...headers(), "Content-Type": "application/json" },
      body: JSON.stringify({ fullName: "Synthetic Automated Reviewer" }),
    });
    assert.equal(r.status, 200);
    r = await fetch(origin + "/api/account/export", { headers: headers() });
    assert.equal(r.status, 200);
    assert.match(r.headers.get("content-disposition"), /attachment/);
    const data = await r.json();
    assert.equal(data.account.email, "qa@example.invalid");
    assert.equal(data.account.display_name, "Synthetic Automated Reviewer");
    assert.equal(data.access_token, undefined);
    await control({agreement:"current",clearAgreements:true});
    const agreement=await (await fetch(origin+"/api/account/agreements",{headers:headers()})).json();
    assert.equal(agreement.document.synthetic,true);
    assert.equal((await fetch(origin+"/api/account/agreements",{
      method:"POST",headers:{...headers(),"Content-Type":"application/json"},
      body:JSON.stringify({version:agreement.document.version,sha256:agreement.document.content_sha256,agree:true,syntheticAcknowledgement:true}),
    })).status,200);
    for (const scenario of [
      "active",
      "past_due",
      "cancel_at_period_end",
      "cancelled",
      "expired",
      "inactive",
    ]) {
      await control({ scenario });
      const membershipPage = await (await fetch(origin + "/account", { headers: headers() })).text();
      assert.equal(membershipPage.includes("Review a new membership"), scenario === "cancelled", `new purchase option for ${scenario}`);
      if (scenario === "cancelled") assert.ok(membershipPage.includes("Manage subscription &amp; invoices"), "ended customers retain their existing billing portal");
      r = await fetch(origin + "/api/account/status", { headers: headers() });
      assert.equal(r.status, 200);
      assert.equal(
        (await r.json()).active,
        ["active", "cancel_at_period_end"].includes(scenario),
        scenario,
      );
      if (["past_due", "cancelled", "expired", "inactive"].includes(scenario))
        assert.equal(
          (
            await fetch(origin + "/api/downloads/desktop", {
              headers: headers(),
              redirect: "manual",
            })
          ).status,
          403,
        );
    }
    for (const [billing, status] of [
      ["denied", 403],
      ["malformed", 502],
      ["invalid_destination", 502],
      ["unavailable", 503],
      ["success", 200],
    ]) {
      await control({ billing });
      for (const type of ["checkout", "portal"]) {
        r = await fetch(origin + "/api/billing/" + type, {
          method: "POST",
          headers: headers(),
        });
        assert.equal(r.status, status, `${type}/${billing}`);
        const payload = await r.json();
        if (status === 200)
          assert.ok(security.stripeRedirect(payload.url, type));
        else assert.ok(payload.error);
      }
    }
    r = await fetch(origin + "/api/account/settings", {
      method: "POST",
      headers: { ...headers(), "Content-Type": "application/json" },
      body: JSON.stringify({ fullName: "x".repeat(129) }),
    });
    assert.equal(r.status, 400);
    r = await fetch(origin + "/api/billing/checkout", {
      method: "POST",
      headers: { Cookie: headers().Cookie, Origin: "https://evil.invalid" },
    });
    assert.equal(r.status, 403);
  } finally {
    await control({ scenario: "active", billing: "success" });
    await c.auth.signOut({ scope: "local" });
  }
});
test("published agreement, explicit non-binding acknowledgement and owned durable receipt gate only new checkout",async()=>{
  const jar=new Map();
  const client=createServerClient(fixture,"fixture-anon-not-a-real-credential",{cookies:{
    getAll:()=>[...jar].map(([name,value])=>({name,value})),
    setAll:values=>values.forEach(({name,value})=>jar.set(name,value)),
  }});
  assert.equal((await client.auth.signInWithPassword({email:"qa@example.invalid",password:"PreviewOnly-2026!"})).error,null);
  const headers=()=>({Cookie:[...jar].map(([k,v])=>`${k}=${v}`).join("; "),Origin:origin,"Content-Type":"application/json"});
  const post=(path,body={})=>fetch(origin+path,{method:"POST",headers:headers(),body:JSON.stringify(body)});
  try{
    await control({agreement:"current",clearAgreements:true,billing:"success"});
    const state=await (await fetch(origin+"/api/account/agreements",{headers:headers()})).json();
    assert.equal(state.available,true);assert.equal(state.accepted,false);assert.equal(state.document.synthetic,true);
    assert.equal((await post("/api/billing/checkout")).status,409);
    const choices={version:state.document.version,sha256:state.document.content_sha256,agree:true,syntheticAcknowledgement:true};
    for(const invalid of [{version:"wrong"},{sha256:"0".repeat(64)},{agree:false},{syntheticAcknowledgement:false}])
      assert.equal((await post("/api/account/agreements",{...choices,...invalid})).status,400);
    const before=Date.now();
    let response=await post("/api/account/agreements",{...choices,user_id:"someone-else",accepted_at:"2000-01-01"});
    assert.equal(response.status,200);const accepted=await response.json();
    assert.equal(accepted.acceptance.user_id,"11111111-1111-4111-8111-111111111111");
    assert.ok(Date.parse(accepted.acceptance.accepted_at)>=before-1000);
    const again=await (await post("/api/account/agreements",choices)).json();assert.equal(again.acceptance.id,accepted.acceptance.id);
    response=await fetch(origin+accepted.receipt,{headers:headers()});assert.equal(response.status,200);
    assert.match(response.headers.get("content-disposition"),/attachment/);assert.equal(response.headers.get("cache-control"),"no-store");
    const copy=await response.text();assert.ok(copy.includes(state.document.content_text));assert.ok(copy.includes(choices.sha256));assert.match(copy,/not a payment receipt/);
    assert.equal((await fetch(origin+accepted.receipt)).status,401);
    assert.equal((await post("/api/billing/checkout")).status,200);
    await control({agreement:"unpublished"});
    assert.equal((await post("/api/billing/checkout")).status,503);
    assert.equal((await post("/api/billing/portal")).status,200);
    assert.equal((await fetch(origin+accepted.receipt,{headers:headers()})).status,200);
    await control({agreement:"new_version"});assert.equal((await post("/api/billing/checkout")).status,503);
    await control({agreement:"requires_supply",clearAgreements:true});
    assert.equal((await post("/api/account/agreements",choices)).status,409);
    assert.equal((await post("/api/account/agreements",{...choices,supplyRequest:true})).status,409);
    assert.equal((await post("/api/account/agreements",{...choices,supplyRequest:true,supplyAcknowledgement:true})).status,200);
    const cross=await fetch(origin+"/api/account/agreements",{method:"POST",headers:{...headers(),Origin:"https://evil.invalid"},body:JSON.stringify(choices)});
    assert.equal(cross.status,403);
  }finally{await control({agreement:"current",clearAgreements:true,billing:"success",scenario:"active"});await client.auth.signOut({scope:"local"});}
});

test("approved GBP intervals, guarded card-free trial and account entitlement use the synthetic service contract",async()=>{
  const jar=new Map();
  const client=createServerClient(fixture,"fixture-anon-not-a-real-credential",{cookies:{getAll:()=>[...jar].map(([name,value])=>({name,value})),setAll:values=>values.forEach(({name,value})=>jar.set(name,value))}});
  assert.equal((await client.auth.signInWithPassword({email:"qa@example.invalid",password:"PreviewOnly-2026!"})).error,null);
  const headers=()=>({Cookie:[...jar].map(([k,v])=>`${k}=${v}`).join("; "),Origin:origin,"Content-Type":"application/json"});
  const post=(path,body={})=>fetch(origin+path,{method:"POST",headers:headers(),body:JSON.stringify(body)});
  try{
    await control({reset:true,scenario:"inactive",agreement:"current",billing:"success"});
    // Reset invalidates sessions, so authenticate against the fresh fixture.
    assert.equal((await client.auth.signInWithPassword({email:"qa@example.invalid",password:"PreviewOnly-2026!"})).error,null);
    let response=await fetch(origin+"/api/billing/catalog",{headers:headers()});assert.equal(response.status,200);assert.equal(response.headers.get("cache-control"),"no-store");
    const catalog=await response.json();assert.deepEqual(catalog.standard,{month:2499,year:24900});assert.equal(catalog.founding.month,1999);assert.equal(catalog.founding.year,19900);assert.equal(catalog.founding.limit,100);assert.equal(catalog.trial.eligible,true);
    assert.equal((await post("/api/billing/trial")).status,409);
    const state=await(await fetch(origin+"/api/account/agreements",{headers:headers()})).json();
    assert.equal((await post("/api/account/agreements",{version:state.document.version,sha256:state.document.content_sha256,agree:true,syntheticAcknowledgement:true})).status,200);
    for(const interval of ["month","year"])assert.equal((await post("/api/billing/checkout",{interval,priceId:"client-must-not-control",founding:true})).status,200);
    for(const interval of ["day",false,{},0])assert.equal((await post("/api/billing/checkout",{interval})).status,400);
    response=await post("/api/billing/trial");assert.equal(response.status,200);const trial=await response.json();assert.equal(trial.cardRequired,false);assert.equal(trial.automaticBilling,false);assert.ok(Math.abs(Date.parse(trial.expiresAt)-Date.now()-14*86400000)<10000);
    assert.equal((await post("/api/billing/trial")).status,409);
    assert.equal((await(await fetch(origin+"/api/account/status",{headers:headers()})).json()).active,true);
    const trialPage=await(await fetch(origin+"/account",{headers:headers()})).text();assert.match(trialPage,/card-free trial is active/);assert.match(trialPage,/Review secure checkout/);
    assert.equal((await fetch(origin+"/api/billing/trial",{method:"POST",headers:{...headers(),Origin:"https://evil.invalid"}})).status,403);
    await control({agreement:"unpublished"});assert.equal((await post("/api/billing/trial")).status,503);
  }finally{await control({reset:true});await client.auth.signOut({scope:"local"});}
});

test("anonymous status, billing, export and settings fail closed", async () => {
  for (const [path, method] of [
    ["/api/account/status", "GET"],
    ["/api/account/export", "GET"],
    ["/api/account/agreements", "GET"],
    ["/api/account/agreements", "POST"],
    ["/api/account/settings", "POST"],
    ["/api/billing/checkout", "POST"],
    ["/api/billing/catalog", "GET"],
    ["/api/billing/trial", "POST"],
    ["/api/billing/portal", "POST"],
  ])
    assert.equal(
      (await fetch(origin + path, { method, headers: { Origin: origin } }))
        .status,
      401,
    );
  const r = await fetch(origin + "/account", { redirect: "manual" });
  assert.equal(r.status, 307);
  assert.match(r.headers.get("location"), /login/);
});

test("request origin uses browser-facing trusted host and rejects unknown host", () => {
  assert.equal(
    security.requestOrigin(
      new Request("http://localhost:4320/auth/callback", {
        headers: { host: "127.0.0.1:4320" },
      }),
    ),
    "http://127.0.0.1:4320",
  );
  assert.throws(() =>
    security.requestOrigin(
      new Request("http://localhost:4320/auth/callback", {
        headers: { host: "evil.invalid" },
      }),
    ),
  );
});
test("legacy home anchors retained", async () => {
  const html = await (await fetch(origin + "/")).text();
  for (const id of [
    "product",
    "research",
    "ask",
    "pricing",
    "learn",
    "waitlist",
  ])
    assert.ok(html.includes(`id="${id}"`), id);
});

test("authentication fetch deadline covers a stalled response body after headers", async () => {
  const { createServer } = await import("node:http");
  const server = createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.write("{");
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const bounded = compile("lib/bounded-fetch.ts", () => {
      throw Error("import");
    });
    const response = await bounded.deadlineFetch(
      `http://127.0.0.1:${server.address().port}`,
      {},
      80,
    );
    await assert.rejects(() => response.json(), /abort|timeout/i);
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});
