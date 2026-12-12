"use client";

import { useMemo, useRef, useState } from "react";

export type SeritGorus = { ad: string; metin: string; kategori?: string; baglam: string };

const RENK = ["bg-sari", "bg-beyaz", "bg-mavi-zemin"];

function Kart({ g, i }: { g: SeritGorus; i: number }) {
  const [acik, setAcik] = useState(false);
  const uzun = g.metin.length > 220;
  return (
    <figure className={`kf-kart flex h-full w-[300px] shrink-0 snap-start flex-col p-6 sm:w-[340px] ${RENK[i % RENK.length]}`}>
      <svg viewBox="0 0 32 24" aria-hidden="true" className="h-6 w-8 text-mavi">
        <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h6v12H0zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h6v12H19z" fill="currentColor" />
      </svg>
      <blockquote className={`mt-4 flex-1 leading-7 ${uzun && !acik ? "line-clamp-6" : ""}`}>{g.metin}</blockquote>
      {uzun ? (
        <button type="button" onClick={() => setAcik(!acik)} className="mt-2 self-start text-sm font-bold text-mavi hover:underline" aria-expanded={acik}>
          {acik ? "Daha az göster" : "Devamını oku"}
        </button>
      ) : null}
      <figcaption className="mt-5 flex items-center gap-3 border-t-2 border-lacivert/10 pt-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lacivert text-sm font-bold text-sari" aria-hidden="true">
          {g.ad.charAt(0)}
        </span>
        <span className="min-w-0 text-sm">
          <span className="block font-bold">{g.ad}</span>
          <span className="block text-lacivert/75">{g.kategori && g.kategori !== "Genel" ? g.kategori : "Önceki eğitimler"}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Yatay kaydırmalı görüş şeridi. Kategori süzgeci isteğe bağlı. */
export function GorusSeridi({ liste, suzgec = false }: { liste: SeritGorus[]; suzgec?: boolean }) {
  const kategoriler = useMemo(() => {
    const sira = ["Python", "Python + Yapay Zekâ", "Üretken Yapay Zekâ", "Genel", "Veli", "Grafik Tasarım"];
    const var_ = new Set(liste.map((g) => g.kategori ?? "Genel"));
    return sira.filter((k) => var_.has(k));
  }, [liste]);
  const [secili, setSecili] = useState<string>("Tümü");
  const gorunen = secili === "Tümü" ? liste : liste.filter((g) => (g.kategori ?? "Genel") === secili);
  const serit = useRef<HTMLUListElement>(null);
  const kaydir = (yon: 1 | -1) => {
    const el = serit.current;
    if (!el) return;
    const azalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: yon * Math.min(el.clientWidth * 0.9, 720), behavior: azalt ? "auto" : "smooth" });
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        {suzgec && kategoriler.length > 1 ? (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Görüşleri eğitim türüne göre süz">
            {["Tümü", ...kategoriler].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setSecili(k);
                  serit.current?.scrollTo({ left: 0 });
                }}
                aria-pressed={secili === k}
                className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition ${
                  secili === k ? "border-lacivert bg-lacivert text-beyaz" : "border-lacivert/20 bg-beyaz hover:border-lacivert"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        ) : (
          <span />
        )}
        <div className="hidden gap-3 md:flex">
          <button type="button" onClick={() => kaydir(-1)} className="kf-btn kf-btn-beyaz-lacivert kf-btn-kucuk" aria-label="Önceki görüşler">
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" onClick={() => kaydir(1)} className="kf-btn kf-btn-lacivert kf-btn-kucuk" aria-label="Sonraki görüşler">
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
      <ul
        ref={serit}
        tabIndex={0}
        aria-label="Görüşler"
        className="-mx-5 mt-8 flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto px-5 pb-6 pt-1 [scrollbar-width:none] focus-visible:outline-2 [&::-webkit-scrollbar]:hidden"
      >
        {gorunen.map((g, i) => (
          <li key={g.ad + i} className="flex">
            <Kart g={g} i={i} />
          </li>
        ))}
      </ul>
    </div>
  );
}
