"use client";

import { useState } from "react";
import { useIlerleme } from "@/lib/ilerleme";
import { ekle } from "@/lib/supabase";

/** Ders sonu: "Dersi tamamladım" + "Bu ders nasıldı?" geri bildirimi. */
export function DersSonu({ slug, baslik }: { slug: string; baslik: string }) {
  const { tamam, degistir } = useIlerleme();
  const bitti = tamam.includes(slug);
  const [puan, setPuan] = useState(0);
  const [gorus, setGorus] = useState("");
  const [ad, setAd] = useState("");
  const [izin, setIzin] = useState(false);
  const [durum, setDurum] = useState<"bos" | "gonderiliyor" | "tamam" | "hata">("bos");

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    if (!puan) return;
    setDurum("gonderiliyor");
    const s = await ekle("ders_geri_bildirim", {
      ders_slug: slug,
      puan,
      gorus: gorus.trim() || null,
      ad: ad.trim() || null,
      paylasim_izni: izin && !!gorus.trim(),
    });
    setDurum(s === "tamam" ? "tamam" : "hata");
  }

  return (
    <section className="kf-kart mt-12 max-w-3xl bg-mavi-zemin p-6 sm:p-8" aria-label="Ders sonu">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xl font-extrabold">{bitti ? "Bu dersi tamamladın!" : "Dersi bitirdin mi?"}</p>
          <p className="mt-1 text-sm text-soluk">{baslik}</p>
        </div>
        <button type="button" onClick={() => degistir(slug, !bitti)} className={`kf-btn ${bitti ? "kf-btn-beyaz-lacivert" : "kf-btn-sari"}`} aria-pressed={bitti}>
          {bitti ? "Tamamlandı (geri al)" : "Dersi tamamladım"}
        </button>
      </div>

      <div className="mt-6 border-t-2 border-lacivert/10 pt-6">
        {durum === "tamam" ? (
          <p role="status" className="font-semibold">
            Teşekkürler! Görüşün dersleri geliştirmemize yardım edecek.
          </p>
        ) : (
          <form onSubmit={gonder}>
            <fieldset>
              <legend className="font-extrabold">Bu ders nasıldı?</legend>
              <div className="mt-3 flex gap-2">
                {[1, 2, 3, 4, 5].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPuan(p)}
                    aria-label={`${p} / 5`}
                    aria-pressed={puan === p}
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 border-lacivert text-lg font-extrabold transition ${p <= puan ? "bg-sari" : "bg-beyaz hover:bg-sari/40"}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </fieldset>
            {puan ? (
              <div className="mt-5 space-y-3">
                <label className="block">
                  <span className="text-sm font-semibold">Eklemek istediğin bir şey var mı? (isteğe bağlı)</span>
                  <textarea
                    value={gorus}
                    onChange={(e) => setGorus(e.target.value)}
                    maxLength={1000}
                    rows={3}
                    className="mt-1 w-full rounded-2xl border-2 border-lacivert bg-beyaz p-3 outline-none focus-visible:ring-4 focus-visible:ring-sari/60"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold">Adın (isteğe bağlı)</span>
                  <input
                    value={ad}
                    onChange={(e) => setAd(e.target.value)}
                    maxLength={60}
                    className="mt-1 w-full max-w-xs rounded-2xl border-2 border-lacivert bg-beyaz px-3 py-2 outline-none focus-visible:ring-4 focus-visible:ring-sari/60"
                  />
                </label>
                <label className="flex items-start gap-2.5 text-sm leading-6">
                  <input type="checkbox" checked={izin} onChange={(e) => setIzin(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#1663F5]" />
                  <span>Görüşüm adımın baş harfleriyle Kodfuture sitesinde paylaşılabilir. (18 yaşından küçüksen velinin onayı gerekir.)</span>
                </label>
                <button type="submit" disabled={durum === "gonderiliyor"} className="kf-btn kf-btn-mavi disabled:opacity-60">
                  {durum === "gonderiliyor" ? "Gönderiliyor…" : "Gönder"}
                </button>
                {durum === "hata" ? (
                  <p role="alert" className="text-sm font-semibold text-red-700">
                    Gönderilemedi. Bağlantını kontrol edip tekrar dene.
                  </p>
                ) : null}
              </div>
            ) : null}
          </form>
        )}
      </div>
    </section>
  );
}
