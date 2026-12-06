import type { MetadataRoute } from "next";

import { SITE } from "@kodfuture/content";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (process.env.KF_NOINDEX === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/giris" }, sitemap: `${SITE.lmsUrl}/sitemap.xml` };
}
