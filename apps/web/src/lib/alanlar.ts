// Kodfuture eğitim alanları (Nejdet, 06.12.2026). Sıra ve metinler onaylı yapıdan.
// "acik": satışa/derse açık alan; diğerleri "yakinda" olarak gösterilir.

export type Alan = {
  slug: string;
  ad: string;
  kisa: string;
  aciklama: string;
  kitle: string;
  durum: "acik" | "yakinda";
  href: string;
  maskot: { src: string; alt: string };
  /** Kartın açık zemin tonu (globals.css'teki türetilmiş token sınıfı). */
  ton: string;
};

export const ALANLAR: Alan[] = [
  {
    slug: "python",
    ad: "Python ve Yazılım",
    kisa: "Programlama, proje geliştirme, veri bilimi",
    aciklama:
      "Hiç kod yazmadıysan buradan başla. Python'ın temellerinden kendi web uygulamana kadar 8 modül; ilk modül ücretsiz.",
    kitle: "Yeni başlayan yetişkinler, üniversite öğrencileri ve öğretmenler",
    durum: "acik",
    href: "/python",
    maskot: { src: "/maskot/robot-08.webp", alt: "Kod tabelası tutan Kodfuture robotu" },
    ton: "bg-lacivert",
  },
  {
    slug: "yapay-zeka",
    ad: "Yapay Zekâ",
    kisa: "Üretken yapay zekâ, makine öğrenmesi, uygulamalar",
    aciklama:
      "Yapay zekâ araçlarını bilerek kullanmayı ve onlarla kendi uygulamalarını geliştirmeyi öğreneceğin alan. Şu an hazırlanıyor.",
    kitle: "Öğrenciler, öğretmenler ve meraklı yetişkinler",
    durum: "yakinda",
    href: "/egitimler/yapay-zeka",
    maskot: { src: "/maskot/robot-07.webp", alt: "Ampul tutan Kodfuture robotu" },
    ton: "bg-mavi-zemin",
  },
  {
    slug: "egitmen-egitimleri",
    ad: "Eğitmen Eğitimleri",
    kisa: "Öğretmenler için bilişim ve yapay zekâ",
    aciklama:
      "Derslerinde teknolojiyi ve yapay zekâyı güvenle kullanmak isteyen öğretmenler için uygulamalı eğitimler. Şu an hazırlanıyor.",
    kitle: "Öğretmenler ve eğitim kurumları",
    durum: "yakinda",
    href: "/egitimler/egitmen-egitimleri",
    maskot: { src: "/maskot/robot-26.webp", alt: "Grafik sunan Kodfuture robotu" },
    ton: "bg-sari-zemin",
  },
  {
    slug: "robotik-stem",
    ad: "Robotik ve STEM",
    kisa: "Çocuklar ve gençler için üretim odaklı eğitim",
    aciklama:
      "Kodlama, robotik ve tasarımla elleriyle üreten çocuklar ve gençler için atölyeler. Şu an hazırlanıyor.",
    kitle: "Çocuklar ve gençler; karar veren veliler",
    durum: "yakinda",
    href: "/egitimler/robotik-stem",
    maskot: { src: "/maskot/m-disli.webp", alt: "Dişli tutan Kodfuture robotu" },
    ton: "bg-lacivert-zemin",
  },
];

export const getAlan = (slug: string) => ALANLAR.find((a) => a.slug === slug);
