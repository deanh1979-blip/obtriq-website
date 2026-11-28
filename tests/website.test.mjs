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
function compile(path, requireStub) {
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
      process: { env: { OBTRIQ_API_URL: fixture } },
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
    for (const scenario of [
      "active",
      "past_due",
      "cancel_at_period_end",
      "cancelled",
      "expired",
      "inactive",
    ]) {
      await control({ scenario });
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
test("anonymous status, billing, export and settings fail closed", async () => {
  for (const [path, method] of [
    ["/api/account/status", "GET"],
    ["/api/account/export", "GET"],
    ["/api/account/settings", "POST"],
    ["/api/billing/checkout", "POST"],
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
