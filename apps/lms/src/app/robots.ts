import type { MetadataRoute } from "next";
import { SITE } from "@kodfuture/content";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/giris" }, sitemap: `${SITE.lmsUrl}/sitemap.xml` };
}
