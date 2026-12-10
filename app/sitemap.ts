import type {MetadataRoute} from "next";
import {educationOnly, unavailableInEducation} from "../lib/public-release";
import {canonical} from "../lib/site";
import {pages} from "./lib/pages";
import {guideEntries} from "./lib/research-guides";
export default function sitemap():MetadataRoute.Sitemap{
 const routes=["/",...Object.keys(pages).map(p=>"/"+p),"/learn","/contact","/downloads","/terms","/privacy","/cookies","/cancellation","/risk-disclaimer",...guideEntries.map(([,guide])=>guide.slug)];
 const publicRoutes=educationOnly?[...routes.filter(path=>!["/privacy","/terms"].includes(path)),"/marketing/privacy.html","/marketing/terms.html"]:routes; return [...new Set(publicRoutes)].filter(path=>!educationOnly || !unavailableInEducation(path)).map(path=>({url:canonical(path)}));
}
