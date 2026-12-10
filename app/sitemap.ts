import type {MetadataRoute} from "next";
import {canonical} from "../lib/site";
import {pages} from "./lib/pages";
import {guideEntries} from "./lib/research-guides";
export default function sitemap():MetadataRoute.Sitemap{
 const routes=["/",...Object.keys(pages).map(p=>"/"+p),"/learn","/contact","/downloads","/terms","/privacy","/cookies","/cancellation","/risk-disclaimer",...guideEntries.map(([,guide])=>guide.slug)];
 return [...new Set(routes)].map(path=>({url:canonical(path)}));
}
