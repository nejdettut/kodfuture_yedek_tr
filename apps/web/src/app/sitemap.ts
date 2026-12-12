import type { MetadataRoute } from "next";

import { SITE } from "@kodfuture/content";
import { getYazilar } from "@kodfuture/content/yazilar";
import { ALANLAR } from "@/lib/alanlar";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/egitimler", "/python", "/ucretsiz-dersler", "/egitmen", "/hakkimizda", "/hangi-egitim", "/ipuclari", "/sss", "/iletisim", ...getYazilar().map((y) => `/ipuclari/${y.slug}`), ...ALANLAR.filter((a) => a.durum === "yakinda").map((a) => a.href)].map((p) => ({ url: `${SITE.siteUrl}${p}`, changeFrequency: "weekly", priority: p ? 0.7 : 1 }));
}
