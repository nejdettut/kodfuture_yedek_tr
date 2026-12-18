import type { MetadataRoute } from "next";

import { SITE, openLessons } from "@kodfuture/content";
import { HAZIRLANAN } from "@/lib/kurslar";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/kurslar", "/kurslar/python-giris", ...HAZIRLANAN.map((k) => `/kurslar/${k.slug}`), ...openLessons.map((l) => `/kurslar/python-giris/ders/${l.slug}`)].map((p) => ({ url: `${SITE.lmsUrl}${p}` }));
}
