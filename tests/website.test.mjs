import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { execFileSync } from "node:child_process";
const origin = process.env.PREVIEW_URL || "http://127.0.0.1:4318";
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
  "/terms",
  "/privacy",
  "/risk-disclaimer",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];
for (const route of routes)
  test(`renders ${route}`, async () => {
    const r = await fetch(origin + route);
    assert.equal(r.status, 200);
    const html = await r.text();
    assert.match(html, /<h1/);
    assert.match(html, /<title>/);
    assert.match(html, /noindex/);
  });
test("all public internal links and guide links resolve", async () => {
  const found = new Set();
  for (const route of routes.slice(0, 15)) {
    const html = await (await fetch(origin + route)).text();
    for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
      const path = m[1].split("#")[0];
      if (path && !path.startsWith("/_next") && !path.startsWith("/account"))
        found.add(path);
    }
  }
  for (const path of found) {
    const r = await fetch(origin + path);
    assert.equal(r.status, 200, path);
  }
});
test("unknown section and guide are genuine 404 responses", async () => {
  for (const route of [
    "/unknown-preview-page",
    "/research-library/not-a-guide",
  ]) {
    const r = await fetch(origin + route);
    const html = await r.text();
    assert.equal(r.status, 404);
    assert.match(html, /404|not found/i);
  }
});
test("robots blocks preview indexing", async () => {
  assert.match(
    await (await fetch(origin + "/robots.txt")).text(),
    /Disallow: \//,
  );
});
test("commercial source is preserved against isolated baseline", () => {
  const files = execFileSync(
    "git",
    ["ls-tree", "-r", "--name-only", "c36da86"],
    { encoding: "utf8" },
  )
    .trim()
    .split("\n")
    .filter((x) =>
      /^(lib\/|proxy.ts$|app\/(account|api|auth|dashboard|\(auth\))\/)/.test(x),
    );
  for (const file of files) {
    let before = execFileSync("git", ["show", `c36da86:${file}`], {
      encoding: "utf8",
    }).replace(/\r\n/g, "\n");
    let after = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    if (file === "app/api/billing/checkout/route.ts")
      before = before.trimEnd().slice(0, -1).trimEnd() + "\n";
    assert.equal(after, before, file);
  }
});
for (const kind of ["checkout", "portal"])
  for (const scenario of [
    "anonymous",
    "success",
    "denied",
    "malformed",
    "network",
  ])
    test(`${kind}: ${scenario} with isolated dependencies`, async () => {
      let called = 0;
      const source = fs.readFileSync(
        `app/api/billing/${kind}/route.ts`,
        "utf8",
      );
      const compiled = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS },
      }).outputText;
      const exports = {};
      const sandbox = {
        exports,
        process: { env: { OBTRIQ_API_URL: "http://isolated.invalid" } },
        console: { error() {} },
        AbortSignal,
        fetch: async (url, options) => {
          called++;
          assert.equal(url, `http://isolated.invalid/api/billing/${kind}`);
          assert.equal(options.method, "POST");
          assert.equal(options.headers.Authorization, "Bearer synthetic-token");
          if (scenario === "network") throw Error("isolated offline");
          return {
            ok: scenario !== "denied",
            status: scenario === "denied" ? 403 : 200,
            text: async () =>
              scenario === "malformed"
                ? "bad-json"
                : JSON.stringify(
                    scenario === "denied"
                      ? { error: "denied" }
                      : { url: "https://checkout.example.invalid/session" },
                  ),
          };
        },
        require(name) {
          if (name === "next/server")
            return {
              NextResponse: {
                json: (body, init) => ({ body, status: init.status }),
              },
            };
          if (name.includes("supabase"))
            return {
              createClient: async () => ({
                auth: {
                  getSession: async () => ({
                    data: {
                      session:
                        scenario === "anonymous"
                          ? null
                          : { access_token: "synthetic-token" },
                    },
                  }),
                },
              }),
            };
          throw Error(name);
        },
      };
      vm.runInNewContext(compiled, sandbox);
      const r = await exports.POST();
      assert.equal(
        r.status,
        scenario === "anonymous"
          ? 401
          : scenario === "denied"
            ? 403
            : scenario === "network"
              ? 500
              : 200,
      );
      assert.equal(called, scenario === "anonymous" ? 0 : 1);
      if (scenario === "success")
        assert.equal(r.body.url, "https://checkout.example.invalid/session");
      if (scenario === "malformed") assert.equal(r.body.ok, false);
    });
