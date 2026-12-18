import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@kodfuture/content";
import { Gorusler } from "@/components/Gorusler";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Eğitmen: Nejdet Tut",
  description: "Bilişim Teknolojileri öğretmeni, Python ve yapay zekâ eğitmeni Nejdet Tut.",
  alternates: { canonical: "/egitmen" },
  openGraph: { siteName: "Kodfuture", locale: "tr_TR", type: "website", images: [{ url: "/og/egitmen.png", width: 1200, height: 630, alt: "Kodfuture eğitmeni Nejdet Tut" }] },
};

const deneyim = [
  { yil: "2012", baslik: "Bilgisayar ve Öğretim Teknolojileri Eğitimi", metin: "Trakya Üniversitesi BÖTE bölümünden mezun oldu." },
  { yil: "2012–2023", baslik: "Grafik tasarım ve medya", metin: "Reklam ve medya şirketlerinde, bir ulusal gazetenin reklam biriminde grafik tasarımcı ve sayfa operatörü olarak çalıştı; grafik tasarım dersleri verdi." },
  { yil: "2021'den beri", baslik: "Okullarda Bilişim Teknolojileri öğretmeni", metin: "Anaokulundan liseye kadar her kademede bilişim, yazılım, robotik kodlama ve teknoloji tasarım dersleri veriyor." },
  { yil: "2023'ten beri", baslik: "Python ve yapay zekâ eğitmeni", metin: "Yetişkinlere ve gençlere Python, yapay zekâ, makine öğrenmesi, veri bilimi ve robotik kodlama eğitimleri veriyor." },
  { yil: "2025", baslik: "Öğretmenlere üretken yapay zekâ", metin: "Öğretmenler için uygulamalı üretken yapay zekâ araçları eğitimleri hazırladı ve verdi." },
  { yil: "2026", baslik: "Kodfuture", metin: "Deneyimini, herkesin üreterek öğrenebileceği Kodfuture eğitimlerine dönüştürdü." },
];

const egitim = [
  "Trakya Üniversitesi, Bilgisayar ve Öğretim Teknolojileri Eğitimi (lisans, 2012)",
  "Anadolu Üniversitesi, Yapay Zekâ Destekli Kodlama (2026, devam ediyor)",
  "ODTÜ ve Global AI Hub sertifika programları",
];

const calismalar = [
  "TEKNOFEST ve robotik yarışmalarında öğrenci takımlarına danışmanlık",
  "Arduino ile öğrenci projeleri: yangın alarmı, akıllı otopark, sensör uygulamaları",
  "Görüntü sınıflandırma (TensorFlow) ve duygu analizi gibi yapay zekâ ders projeleri",
  "60 ve 160 saatlik Python ve yapay zekâ eğitim programları",
];

const alanlar = ["Python ve veri okuryazarlığı", "Yapay zekâ ve derin öğrenme", "Üretken yapay zekâ araçları", "Robotik kodlama ve Arduino", "Öğretmenlere teknoloji eğitimi"];

export default function Instructor() {
  const i = SITE.instructor;
  const kisiLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: i.name,
    jobTitle: i.role,
    url: "https://kodfuture.com/egitmen",
    sameAs: ["https://www.nejdettut.com"],
    image: "https://kodfuture.com/nejdet-tut.jpg",
  };
  return (
    <>
      <JsonLd data={kisiLd} />
      <section className="kf-desen-sakin rounded-b-[40px] text-beyaz">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 py-14 lg:grid-cols-[.8fr_1.2fr] lg:py-20">
        <div className="relative mx-auto w-full max-w-sm">
          <img src="/nejdet-tut.webp" alt={i.name} width={640} height={640} fetchPriority="high" decoding="async" className="aspect-square w-full rounded-[32px] border-2 border-lacivert object-cover shadow-[10px_10px_0_var(--color-sari)]" />
          <img src="/maskot/robot-09.webp" alt="" loading="lazy" decoding="async" className="absolute -bottom-6 -right-6 h-32 w-auto" />
        </div>
        <div>
          <p className="inline-block rounded-full bg-lacivert px-3.5 py-1.5 text-sm font-semibold text-sari">Eğitmen</p>
          <h1 className="mt-4 text-[40px] font-extrabold tracking-[-.04em] sm:text-6xl">{i.name}</h1>
          <p className="mt-2 text-lg text-beyaz/85">{i.role}</p>
          {i.bio.map((p) => (
            <p key={p} className="mt-6 max-w-2xl text-lg leading-8">
              {p}
            </p>
          ))}
          <h2 className="mt-10 text-xl font-semibold">Eğitim verdiği alanlar</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {alanlar.map((a) => (
              <li key={a} className="rounded-full bg-lacivert px-4 py-2 text-[15px] font-semibold text-beyaz">
                {a}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/python" className="kf-btn kf-btn-sari">
              Python programını incele
            </Link>
            <a href="https://www.nejdettut.com" target="_blank" rel="noopener" className="kf-btn kf-btn-beyaz">
              nejdettut.com
            </a>
          </div>
        </div>
      </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 pt-20 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <h2 className="text-4xl font-extrabold tracking-[-.04em] sm:text-5xl">Yolculuğu</h2>
          <ol className="mt-10 space-y-0 border-l-4 border-mavi/25 pl-8">
            {deneyim.map((d) => (
              <li key={d.baslik} className="relative pb-9 last:pb-0">
                <span className="absolute -left-[46px] top-1 h-5 w-5 rounded-full border-4 border-zemin bg-mavi" aria-hidden="true" />
                <p className="inline-block rounded-full bg-lacivert px-3 py-0.5 text-sm font-bold text-sari">{d.yil}</p>
                <h3 className="mt-2 text-xl font-extrabold">{d.baslik}</h3>
                <p className="mt-1 max-w-xl leading-7 text-soluk">{d.metin}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="space-y-6">
          <div className="kf-kart bg-beyaz p-7">
            <h2 className="text-xl font-extrabold">Eğitim ve sertifikalar</h2>
            <ul className="mt-4 space-y-3 leading-7">
              {egitim.map((e) => (
                <li key={e} className="flex gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-mavi" aria-hidden="true" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="kf-kart bg-mavi-zemin p-7">
            <h2 className="text-xl font-extrabold">Öğrencileriyle yaptıkları</h2>
            <ul className="mt-4 space-y-3 leading-7">
              {calismalar.map((e) => (
                <li key={e} className="flex gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-lacivert" aria-hidden="true" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="kf-kart relative overflow-hidden bg-sari p-8 sm:p-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">Daha fazla bilgi ve eğitim için</h2>
            <p className="mt-4 text-lg leading-8">
              Kurum eğitimleri, öğretmen atölyeleri, özel dersler ve iş birlikleri için Nejdet Tut ile kişisel sitesi üzerinden iletişime geçebilirsin. Projeleri ve
              ayrıntılı özgeçmişi de orada.
            </p>
            <a href="https://www.nejdettut.com" target="_blank" rel="noopener" className="kf-btn kf-btn-lacivert mt-8 text-lg">
              www.nejdettut.com
            </a>
          </div>
          <img src="/maskot/robot-01.webp" alt="" loading="lazy" decoding="async" className="pointer-events-none absolute -bottom-4 right-8 hidden h-64 w-auto md:block" />
        </div>
      </section>

      <Gorusler tur="onceki" suzgec className="mx-auto max-w-6xl overflow-hidden px-5 py-20" />
    </>
  );
}
