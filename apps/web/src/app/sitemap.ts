import type { MetadataRoute } from "next";

import { SITE } from "@kodfuture/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/python", "/ucretsiz-dersler", "/egitmen", "/sss", "/iletisim"].map((p) => ({ url: `${SITE.siteUrl}${p}`, changeFrequency: "weekly", priority: p ? 0.7 : 1 }));
}
