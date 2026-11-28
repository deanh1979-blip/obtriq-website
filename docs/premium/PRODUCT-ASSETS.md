# Product demonstration asset provenance

28 November 2026. These assets are illustrative product presentation, not a live market feed or verified outcome record.

## Desktop

Correction after owner visual review: the former `intelligence-demo.png` was an invalid, almost blank browser capture. Previous visual acceptance did not identify this; it must not be treated as evidence of a correctly rendered showcase. That file has been removed. The replacement `intelligence-native.jpg` is an unedited browser capture at a requested 1440×1000 viewport (returned image 1425×990) of the populated native synthetic interface in `desktop-demo.html`, showing SYNTH-A, its example score, context and cautions. It was reopened from disk and visually inspected. Website framing uses CSS; the native software itself has not been restyled. Prior screenshots/reports remain historical and are superseded for design acceptance by the three-direction review.

`desktop-demo.html` is a static render of the actual Obtriq IntelligenceEngine.jsx component from the qualified workspace. `docs/premium/desktop-demo.provenance.json` records the exact original source and output SHA256. Reproduce from the website root with `node scripts/render-product-demo.mjs`.

The script reads application source only. It loads no environment, credentials, captured research JSON, market data, article, provider feed or customer record. Four fictional identifiers SYNTH-A through SYNTH-D and all numbers are invented inline. The application’s own component layout renders them. Only React and MUI imports are allowed; source services are replaced by throw-only stubs; effects do not execute in static rendering; fetch is prohibited during rendering. The output contains no script or external URL. Controls are deliberately non-interactive, and the visible banner/footer identify this as a synthetic capture.

The native light layout is preserved because the actual source hardcodes light root/card backgrounds. A dark MUI wrapper alone would create unreadable contrast. This asset does not claim a redesigned dark desktop application exists. A screenshot may be framed within the premium website, with the synthetic disclosure kept visible or repeated immediately beside it. Do not crop away the disclosure without equivalent adjacent text.

Only view-state initialization, environment flags, network/bookkeeping imports and the misleading Live-from-database badge are adapted for the isolated render; actual product render components remain the source. Source is not modified on disk. No research/scoring engine is executed. This is a software-interface illustration, not evidence that synthetic scores were calculated or that the metrics predict returns.

## Android

`mobile-android.png` is copied byte-for-byte from `C:/Obtriq/obtriq-mobile/evidence/phase5/emulator-runtime/net-3006-delivery-research.png`. It was visually inspected: actual Android native 0.5 private build with LOCAL HTTPS TEST / Synthetic server records clearly visible, no login/account identifiers, no restricted article/provider content. It is historical interface evidence, not current0.7 runtime evidence or a public app-store release. Caption it “Actual Android private build · historical interface capture · synthetic records”. The screenshot is unedited.

## Rights boundary

These local product sources and synthetic fixtures avoid republishing genuine provider or customer material. The existing Obtriq logo remains the user’s established brand asset. This provenance does not grant additional market-data or news redistribution rights. Genuine phase7 research captures, captured feed archives, article bodies, account screenshots and private diagnostic records are deliberately excluded.
