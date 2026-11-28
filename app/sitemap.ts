import type { MetadataRoute } from "next";
import { canonical } from "../lib/site";
import { pages } from "./lib/pages";
const guides = [
  "what-is-an-8-k-filing",
  "why-do-stocks-move-on-news",
  "sec-filings-vs-press-releases",
  "what-is-dilution",
  "what-makes-a-catalyst-worth-studying",
  "how-to-build-evidence-based-conviction",
];
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...Object.keys(pages).map((p) => "/" + p),
    "/learn",
    "/contact",
    "/downloads",
    "/terms",
    "/privacy",
    "/cookies",
    "/cancellation",
    "/risk-disclaimer",
    ...guides.map((s) => "/research-library/" + s),
  ].map((path) => ({ url: canonical(path) }));
}
