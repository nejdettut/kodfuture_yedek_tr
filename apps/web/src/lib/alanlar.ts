// Kodfuture eğitim programları (site görünümü). Program bilgisi @kodfuture/content → PROGRAMLAR'dan gelir
// (yol haritası, 10.12.2026; 6. program Eğitmen Eğitimleri, Nejdet 19.12.2026). Burada yalnızca sitenin
// kendi ek bilgisi (adres ve maskot) eklenir.
import { PROGRAMLAR, type Program } from "@kodfuture/content";

export type Alan = Program & {
  href: string;
  maskot: { src: string; alt: string };
};

const MASKOT: Record<string, Alan["maskot"]> = {
  python: { src: "/maskot/robot-08.webp", alt: "Kod tabelası tutan Kodfuture robotu" },
  "yapay-zeka": { src: "/maskot/robot-07.webp", alt: "Ampul tutan Kodfuture robotu" },
  rust: { src: "/maskot/m-laptop.webp", alt: "Dizüstü bilgisayarda çalışan Kodfuture robotu" },
  "uretken-yapay-zeka": { src: "/maskot/robot-20.webp", alt: "Sevinçle zıplayan Kodfuture robotu" },
  "robotik-kodlama": { src: "/maskot/m-disli.webp", alt: "Dişli tutan Kodfuture robotu" },
  "egitmen-egitimleri": { src: "/maskot/robot-26.webp", alt: "Grafik sunan Kodfuture robotu" },
};

export const ALANLAR: Alan[] = PROGRAMLAR.map((p) => ({
  ...p,
  href: p.durum === "acik" ? `/${p.slug}` : `/egitimler/${p.slug}`,
  maskot: MASKOT[p.slug],
}));

export const getAlan = (slug: string) => ALANLAR.find((a) => a.slug === slug);

/** Durum rozeti metni */
export const durumRozeti = (a: Alan) => (a.durum === "acik" ? "Şimdi açık" : a.durum === "planlandi" ? "Müfredat hazır" : "Yakında");
