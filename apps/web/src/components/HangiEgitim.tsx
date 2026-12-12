"use client";

import Link from "next/link";
import { useState } from "react";
import { BeklemeListesi, type Alan } from "./BeklemeListesi";

type AlanKodu = "python" | "yapay-zeka" | "egitmen-egitimleri" | "robotik-stem";
type Secenek = { metin: string; puan: Partial<Record<AlanKodu, number>> };

const SORULAR: { soru: string; secenekler: Secenek[] }[] = [
  {
    soru: "Seni en iyi hangisi anlatıyor?",
    secenekler: [
      { metin: "Öğretmenim", puan: { "egitmen-egitimleri": 3, "yapay-zeka": 1 } },
      { metin: "Lise ya da üniversite öğrencisiyim", puan: { python: 2, "yapay-zeka": 1 } },
      { metin: "Çalışıyorum, kendimi geliştirmek istiyorum", puan: { python: 2, "yapay-zeka": 2 } },
      { metin: "Çocuğum için bakıyorum", puan: { "robotik-stem": 3 } },
    ],
  },
  {
    soru: "En çok ne yapmak istiyorsun?",
    secenekler: [
      { metin: "Kod yazmayı sıfırdan öğrenmek", puan: { python: 3 } },
      { metin: "Yapay zekâ araçlarını işimde ya da derslerimde kullanmak", puan: { "yapay-zeka": 2, "egitmen-egitimleri": 2 } },
      { metin: "Kendi uygulamamı ya da yapay zekâ modelimi geliştirmek", puan: { python: 2, "yapay-zeka": 2 } },
      { metin: "Robot, devre gibi elle tutulur projeler üretmek", puan: { "robotik-stem": 3 } },
    ],
  },
  {
    soru: "Daha önce kod yazdın mı?",
    secenekler: [
      { metin: "Hiç yazmadım", puan: { python: 2 } },
      { metin: "Biraz denedim", puan: { python: 1, "yapay-zeka": 1 } },
      { metin: "Düzenli yazıyorum", puan: { "yapay-zeka": 2 } },
    ],
  },
];

const SONUC: Record<AlanKodu, { ad: string; neden: string; acik: boolean; href: string; maskot: string }> = {
  python: { ad: "Python ve Yazılım", neden: "Kodu sıfırdan, adım adım öğrenip kendi programlarını yazmak için en doğru başlangıç. Modül 1 şimdi ücretsiz.", acik: true, href: "/python", maskot: "/maskot/robot-08.webp" },
  "yapay-zeka": { ad: "Yapay Zekâ", neden: "Üretken yapay zekâ araçlarını bilinçli kullanmak ve kendi yapay zekâ uygulamalarını geliştirmek için. Python temeli bu yolu hızlandırır.", acik: false, href: "/egitimler/yapay-zeka", maskot: "/maskot/robot-07.webp" },
  "egitmen-egitimleri": { ad: "Eğitmen Eğitimleri", neden: "Derslerinde teknolojiyi ve yapay zekâyı güvenle, uygulamalı biçimde kullanmak isteyen öğretmenler için.", acik: false, href: "/egitimler/egitmen-egitimleri", maskot: "/maskot/robot-26.webp" },
  "robotik-stem": { ad: "Robotik ve STEM", neden: "Çocukların ve gençlerin kodlamayı robot ve devrelerle, üreterek öğrendiği atölyeler.", acik: false, href: "/egitimler/robotik-stem", maskot: "/maskot/m-disli.webp" },
};

export function HangiEgitim() {
  const [cevaplar, setCevaplar] = useState<number[]>([]);
  const adim = cevaplar.length;
  const bitti = adim === SORULAR.length;

  let sonuc: AlanKodu = "python";
  if (bitti) {
    const toplam: Record<AlanKodu, number> = { python: 0, "yapay-zeka": 0, "egitmen-egitimleri": 0, "robotik-stem": 0 };
    cevaplar.forEach((c, i) => Object.entries(SORULAR[i].secenekler[c].puan).forEach(([k, v]) => (toplam[k as AlanKodu] += v ?? 0)));
    // Eşitlikte açık olan Python önce gelir.
    sonuc = (Object.keys(toplam) as AlanKodu[]).reduce((a, b) => (toplam[b] > toplam[a] ? b : a), "python");
  }
  const r = SONUC[sonuc];

  return (
    <div className="kf-kart bg-beyaz p-6 sm:p-10">
      {!bitti ? (
        <>
          <div className="flex items-center gap-3" aria-hidden="true">
            {SORULAR.map((_, i) => (
              <span key={i} className={`h-2.5 flex-1 rounded-full ${i < adim ? "bg-mavi" : i === adim ? "bg-sari" : "bg-zemin"}`} />
            ))}
          </div>
          <p className="mt-6 text-sm font-semibold text-soluk">
            Soru {adim + 1} / {SORULAR.length}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-.03em]">{SORULAR[adim].soru}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {SORULAR[adim].secenekler.map((s, i) => (
              <li key={s.metin}>
                <button type="button" onClick={() => setCevaplar([...cevaplar, i])} className="kf-kart kf-kart-hover w-full bg-zemin p-5 text-left text-lg font-semibold">
                  {s.metin}
                </button>
              </li>
            ))}
          </ul>
          {adim > 0 ? (
            <button type="button" onClick={() => setCevaplar(cevaplar.slice(0, -1))} className="mt-6 text-sm font-bold text-mavi hover:underline">
              Önceki soru
            </button>
          ) : null}
        </>
      ) : (
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]" aria-live="polite">
          <div>
            <p className="font-bold text-mavi">Sana en uygun yol</p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-[-.04em] sm:text-5xl">{r.ad}</h2>
            <p className="mt-4 max-w-xl text-lg leading-8">{r.neden}</p>
            {r.acik ? (
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/ucretsiz-dersler" className="kf-btn kf-btn-sari">
                  Ücretsiz başla
                </Link>
                <Link href={r.href} className="kf-btn kf-btn-beyaz-lacivert">
                  Programı incele
                </Link>
              </div>
            ) : (
              <>
                <p className="mt-6 font-semibold">Bu alan yakında açılıyor. Açılınca haber verelim:</p>
                <div className="mt-3">
                  <BeklemeListesi alan={sonuc as Alan} kaynak="/hangi-egitim" />
                </div>
                <Link href="/python" className="kf-btn kf-btn-beyaz-lacivert mt-6">
                  Bu arada Python ile başla
                </Link>
              </>
            )}
            <button type="button" onClick={() => setCevaplar([])} className="mt-6 block text-sm font-bold text-mavi hover:underline">
              Testi yeniden çöz
            </button>
          </div>
          <img src={r.maskot} alt="" loading="lazy" decoding="async" className="mx-auto h-48 w-auto sm:h-60" />
        </div>
      )}
    </div>
  );
}
