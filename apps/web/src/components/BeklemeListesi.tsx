"use client";

import { useState } from "react";
import { ekle } from "@/lib/supabase";

// Program slug'ları @kodfuture/content → PROGRAMLAR ile aynı. "robotik-stem" eski kayıtlar için tutulur.
export type Alan = "genel" | "python" | "yapay-zeka" | "rust" | "uretken-yapay-zeka" | "robotik-kodlama" | "egitmen-egitimleri" | "robotik-stem";

/** "Açılınca haber ver" e-posta formu. Koyu (lacivert/mavi) ya da açık zemine uyar. */
export function BeklemeListesi({
  alan,
  dugme = "Haber ver",
  koyu = false,
  kaynak,
  gizlilikUrl = "/gizlilik",
}: {
  alan: Alan;
  dugme?: string;
  koyu?: boolean;
  kaynak?: string;
  gizlilikUrl?: string;
}) {
  const [email, setEmail] = useState("");
  const [onay, setOnay] = useState(false);
  const [durum, setDurum] = useState<"bos" | "gonderiliyor" | "tamam" | "zaten" | "hata">("bos");

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    if (!onay) return;
    setDurum("gonderiliyor");
    const s = await ekle("bekleme_listesi", { email: email.trim().toLowerCase(), alan, kaynak: kaynak ?? (typeof location !== "undefined" ? location.pathname : null) });
    setDurum(s === "tamam" ? "tamam" : s === "zaten-var" ? "zaten" : "hata");
  }

  if (durum === "tamam" || durum === "zaten") {
    return (
      <p role="status" className={`rounded-2xl p-4 font-semibold ${koyu ? "bg-beyaz/10 text-beyaz" : "bg-beyaz text-lacivert"}`}>
        {durum === "tamam" ? "Tamam! Açıldığında ilk sana e-posta göndereceğiz." : "Bu e-posta zaten listede; açıldığında haber vereceğiz."}
      </p>
    );
  }

  return (
    <form onSubmit={gonder} className="max-w-lg">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor={`bl-${alan}`}>
          E-posta adresin
        </label>
        <input
          id={`bl-${alan}`}
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="e-posta adresin"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-w-0 flex-1 rounded-2xl border-2 border-lacivert bg-beyaz px-4 py-3 text-lacivert outline-none placeholder:text-soluk focus-visible:ring-4 focus-visible:ring-sari/60"
        />
        <button type="submit" disabled={durum === "gonderiliyor" || !onay} className={`kf-btn ${koyu ? "kf-btn-sari" : "kf-btn-lacivert"} disabled:opacity-60`}>
          {durum === "gonderiliyor" ? "Kaydediliyor…" : dugme}
        </button>
      </div>
      <label className={`mt-3 flex items-start gap-2.5 text-sm leading-6 ${koyu ? "text-beyaz/85" : ""}`}>
        <input type="checkbox" checked={onay} onChange={(e) => setOnay(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#1663F5]" required />
        <span>
          E-postamın yalnızca bu duyuru için kullanılmasını, AB&apos;deki (Frankfurt) sunucularda saklanmasını ve kaydımın bildirim e-postasıyla (Resend, ABD) Kodfuture yöneticisine iletilmesini kabul ediyorum. İstediğim zaman silinmesini isteyebilirim.{" "}
          <a href={gizlilikUrl} className="font-semibold underline">
            Gizlilik
          </a>
        </span>
      </label>
      {durum === "hata" ? (
        <p role="alert" className={`mt-2 text-sm font-semibold ${koyu ? "text-sari" : "text-red-700"}`}>
          Kaydedilemedi. Bağlantını kontrol edip tekrar dene ya da WhatsApp kanalını takip et.
        </p>
      ) : null}
    </form>
  );
}
