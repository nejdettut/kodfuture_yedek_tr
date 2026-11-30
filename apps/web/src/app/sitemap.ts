import type { MetadataRoute } from "next";
import { SITE } from "@kodfuture/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/python", "/ucretsiz-dersler", "/egitmen", "/sss", "/iletisim"].map((p) => ({ url: `${SITE.siteUrl}${p}`, changeFrequency: "weekly", priority: p ? 0.7 : 1 }));
}
