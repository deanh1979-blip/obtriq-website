# Synthetic auth and billing protocol fixture

28 November 2026. Fixture: `tests/premium-auth-service.mjs`. This is isolated functional test support, not a production replacement or evidence of genuine Supabase/Stripe acceptance.

## Boundaries

The service binds **127.0.0.1:4319 only**, permits browser origins `http://127.0.0.1:4320` and `http://localhost:4320`, validates Host to resist DNS rebinding, and uses no production URL, secret, database, account, market data or email delivery. All user/session/state data is process memory and disappears on restart. The signing secret is randomly generated in memory and never printed. Only synthetic `.invalid` addresses can be registered. Request counters contain method/path only, not passwords, JWTs or personal information.

The application continues using its installed real Supabase SDK and normal cookie/session flow. The fixture emulates the remote HTTP protocol; no application authentication bypass or alternate auth implementation is installed. Do not deploy this script, control endpoints or fixture environment to a public host. The fixture's permissive synthetic account issuance does not model Supabase password policy, abuse controls, email delivery, MFA, production database RLS, provider security or availability.

## Run

From `C:/Obtriq/obtriq-website-redesign`:

```powershell
node tests/premium-auth-service.mjs --self-test
node tests/premium-auth-service.mjs
```

The first command starts an ephemeral loopback port and exits after 25 passing checks. It verifies direct HTTP cases plus actual installed Supabase SDK sign-in, user retrieval, PostgREST `maybeSingle`, refresh, logout, signup, PKCE confirmation, recovery and password update. No external provider is contacted.

For browser testing, use a separately configured website build on **port 4320** with:

```text
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:4319
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=fixture-anon-not-a-real-credential
OBTRIQ_API_URL=http://127.0.0.1:4319
```

Keep these values in the existing isolated preview environment only. Do not overwrite a real environment without preserving it. Public browser values are embedded during build, so rebuild/restart the preview after changing them. Start the candidate using its normal Next script, with hostname 127.0.0.1 and port 4320. A production environment must use its actual authorised provider configuration instead.

Synthetic pre-confirmed login:

```text
qa@example.invalid
PreviewOnly-2026!
```

These strings are public disposable fixture values, not real credentials. Never use a real email or password in this test service.

## Browser journeys

1. Open `/account` without a session. It should route to `/login`; invalid login should display a safe error and recover from pending state.
2. Sign in with the synthetic credentials. Inspect `/account`, entitlement state, subscription and billing controls; refresh the page to test cookie restoration.
3. Use the fixture control endpoint to set `past_due`, reload the account and confirm access is unavailable and overdue guidance is visible.
4. Set `cancel_at_period_end`: subscription remains active and the end date/cancellation state should be clear.
5. Set `cancelled`: access must be inactive. Set `expired`: the entitlement deliberately still says active/desktop true but its expiry is in the past. Website server-side expiry checks must deny current access.
6. Sign out and revisit a protected page. It should route back to sign-in.
7. Register a unique synthetic `.invalid` email. Signup returns no session and an unconfirmed user. Read the synthetic confirmation callback URL from fixture state and open it **in the same browser/profile** so the real SDK's PKCE verifier cookie is present. Reusing the code or opening a code with a mismatched verifier should fail.
8. On `/forgot-password`, submit a registered synthetic email. Read the last recovery callback URL from fixture state, open in the same browser/profile and update to a new disposable synthetic password. Sign in with the new value; the old value should fail. Missing/invalid recovery sessions must not show an enabled password-update flow.
9. For profile editing, update the name if that UI exists; `/auth/v1/user` PUT and profiles PATCH support a bounded synthetic name. No actual account deletion provider route is emulated.
10. Exercise billing outage/denial/invalid-response states and verify safe error/retry behaviour. The success URL only tests the application's Stripe-host allowlist and redirect plumbing, **not genuine hosted checkout**.

## Control and state (read-only or synthetic mutation only)

Only the local process/browser can access these; no authentication secret is needed because there is no real data. Test scripts may use HTTP requests; the user-facing app must never call the controls.

```powershell
Invoke-RestMethod http://127.0.0.1:4319/health
Invoke-RestMethod http://127.0.0.1:4319/__fixture/state
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:4319/__fixture/control -ContentType application/json -Body '{"scenario":"past_due"}'
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:4319/__fixture/control -ContentType application/json -Body '{"billing":"unavailable"}'
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:4319/__fixture/control -ContentType application/json -Body '{"revokeSessions":true}'
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:4319/__fixture/control -ContentType application/json -Body '{"reset":true}'
```

`/__fixture/state` returns the scenario, billing mode, synthetic email/confirmation records, callback URLs and endpoint counts. It does not return login passwords, access JWTs, refresh tokens or the signing secret. Synthetic callback URLs are intentionally visible for test completion. `reset` restores seed credentials and invalidates previous sessions/codes. Reset after changing a seed password.

Scenarios: `active`, `past_due`, `cancelled` (or `canceled`), `expired`, `inactive`, `cancel_at_period_end`.

Billing modes: `success`, `denied` (403), `unavailable` (503), `malformed` (200 with invalid JSON), `invalid_destination` (non-Stripe destination). Success returns deliberately invalid `checkout.stripe.com`/`billing.stripe.com` session paths labelled fixture-only. There is **no real checkout/portal session**, no charge, renewal, refund, webhook or receipt. Do not count a visit to the real Stripe host's error page as successful checkout acceptance, and do not attempt a payment. The service itself makes no outbound network requests.

## Protocol support

- `/auth/v1/token`: password, rotating refresh token and one-time PKCE code exchange; future-expiry HS256 JWT/session shape.
- `/auth/v1/signup`, `/recover`: synthetic email events, no delivery; invalid/unknown recovery emails do not reveal account existence.
- `/auth/v1/user`: authenticated GET, bounded metadata/password PUT.
- `/auth/v1/logout`: invalidates the session and its refresh tokens.
- `/rest/v1/profiles`, `/entitlements`, `/subscriptions`: authenticated owner-filtered GET, projection and singular/array response handling; profiles PATCH for a bounded name.
- `/api/account/me`, `/api/account/entitlement`: synthetic aggregate responses.
- `/api/billing/checkout`, `/portal`: authenticated synthetic success/failure response modes.
- All responses use no-store; API responses identify the fixture with `X-Obtriq-Fixture: synthetic-only`.

## Acceptance language

Appropriate: “Browser journeys passed against an isolated protocol fixture using the real installed Supabase client and normal website session/cookie code.”

Inappropriate: “Supabase authentication, email verification, Stripe billing and production webhook integration are certified working.” Those require separately authorised genuine staging/provider execution and the actual backend/webhook/database configuration. This fixture cannot establish legal notices, licensing or customer communications readiness.
