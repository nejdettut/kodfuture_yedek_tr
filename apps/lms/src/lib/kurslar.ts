// Atölyedeki kurslar: her program ayrı bir kurs (yol haritası, bölüm 4). Python kursu mevcut adresinde
// (/kurslar/python-giris) aynen kalır; içerik, ders adresleri ve ilerleme kaydı değişmez. Diğer programlar
// /kurslar/<program> adresinde "hazırlanıyor" kursu olarak görünür.
import { PROGRAMLAR, SITE, type Program } from "@kodfuture/content";

export type AtolyeKursu = Program & {
  /** Atölyedeki adres */
  href: string;
  /** Ana sitedeki program sayfası (haber al formu orada) */
  siteHref: string;
  maskot: string;
};

const MASKOT: Record<string, string> = {
  python: "/maskot/robot-08.webp",
  "yapay-zeka": "/maskot/robot-07.webp",
  rust: "/maskot/m-laptop.webp",
  "uretken-yapay-zeka": "/maskot/robot-20.webp",
  "robotik-kodlama": "/maskot/m-disli.webp",
  "egitmen-egitimleri": "/maskot/robot-26.webp",
};

export const KURSLAR: AtolyeKursu[] = PROGRAMLAR.map((p) => ({
  ...p,
  href: p.kursSlug ? `/kurslar/${p.kursSlug}` : `/kurslar/${p.slug}`,
  siteHref: p.durum === "acik" ? `${SITE.siteUrl}/${p.slug}` : `${SITE.siteUrl}/egitimler/${p.slug}`,
  maskot: MASKOT[p.slug],
}));

/** Henüz açılmamış kurslar (dinamik sayfa bunlar için üretilir) */
export const HAZIRLANAN = KURSLAR.filter((k) => k.durum !== "acik");

export const getKurs = (slug: string) => HAZIRLANAN.find((k) => k.slug === slug);

export const durumRozeti = (k: AtolyeKursu) => (k.durum === "acik" ? "Açık" : k.durum === "planlandi" ? "Müfredat hazır" : "Hazırlanıyor");
