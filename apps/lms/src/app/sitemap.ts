import type { MetadataRoute } from "next";

import { SITE, openLessons } from "@kodfuture/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/kurslar/python-giris", ...openLessons.map((l) => `/kurslar/python-giris/ders/${l.slug}`)].map((p) => ({ url: `${SITE.lmsUrl}${p}` }));
}
