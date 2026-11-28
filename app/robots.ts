import type { MetadataRoute } from "next";
import { site, canonical } from "../lib/site";
export default function robots(): MetadataRoute.Robots {
  return site.production
    ? {
        rules: {
          userAgent: "*",
          allow: "/",
          disallow: [
            "/account",
            "/dashboard",
            "/api",
            "/login",
            "/register",
            "/auth",
            "/reset-password",
            "/billing",
            "/product/desktop-demo.html",
            "/design-lab",
          ],
        },
        sitemap: canonical("/sitemap.xml"),
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
