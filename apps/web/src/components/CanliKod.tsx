"use client";

import { useState } from "react";

// Pyodide kendi sunucumuzdan (public/pyodide, derlemede npm paketinden kopyalanır). Yalnızca "Çalıştır"a basılınca yüklenir.
type Pyodide = {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (o: { batched: (s: string) => void }) => void;
  setStderr: (o: { batched: (s: string) => void }) => void;
};
declare global {
  interface Window {
    loadPyodide?: (o: { indexURL: string }) => Promise<Pyodide>;
    __kfPy?: Promise<Pyodide>;
  }
}
function yukle(): Promise<Pyodide> {
  if (window.__kfPy) return window.__kfPy;
  window.__kfPy = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "/pyodide/pyodide.js";
    s.onload = () => window.loadPyodide!({ indexURL: "/pyodide/" }).then(resolve, reject);
    s.onerror = () => {
      window.__kfPy = undefined;
      reject(new Error("Python yüklenemedi. İnternet bağlantını kontrol et."));
    };
    document.head.appendChild(s);
  });
  return window.__kfPy;
}

const BASLANGIC = 'isim = "Gelecek"\nprint(f"Merhaba, {isim}!")';

/** Ana sayfadaki küçük, düzenlenebilir Python penceresi: "kurulum yok" sözünü ilk saniyede gösterir. */
export function CanliKod({ className = "" }: { className?: string }) {
  const [kod, setKod] = useState(BASLANGIC);
  const [cikti, setCikti] = useState<string>("");
  const [durum, setDurum] = useState<"bos" | "yukleniyor" | "calisiyor">("bos");

  async function calistir() {
    setDurum("yukleniyor");
    let out = "";
    try {
      const py = await yukle();
      setDurum("calisiyor");
      py.setStdout({ batched: (s) => (out += s + "\n") });
      py.setStderr({ batched: (s) => (out += s + "\n") });
      await py.runPythonAsync(kod);
    } catch (e) {
      const m = String((e as Error).message || e).trim().split("\n");
      out += m.slice(-1).join("\n");
    }
    setCikti(out.trimEnd() || "(çıktı yok)");
    setDurum("bos");
  }

  return (
    <div className={`kf-kart bg-lacivert p-4 text-beyaz ${className}`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-sari" />
          <span className="h-2.5 w-2.5 rounded-full bg-mavi" />
          <span className="h-2.5 w-2.5 rounded-full bg-beyaz/40" />
        </span>
        <button
          type="button"
          onClick={calistir}
          disabled={durum !== "bos"}
          className="rounded-lg bg-sari px-3 py-1 text-xs font-bold text-lacivert shadow-[0_3px_0_var(--color-sari-derin)] active:translate-y-[3px] active:shadow-none disabled:opacity-70"
        >
          {durum === "yukleniyor" ? "Python hazırlanıyor…" : durum === "calisiyor" ? "Çalışıyor…" : "Çalıştır"}
        </button>
      </div>
      <label className="sr-only" htmlFor="canli-kod">
        Python kodu
      </label>
      <textarea
        id="canli-kod"
        value={kod}
        onChange={(e) => setKod(e.target.value)}
        spellCheck={false}
        rows={2}
        className="w-full resize-none bg-transparent font-mono text-[13px] leading-6 text-beyaz outline-none focus-visible:ring-2 focus-visible:ring-sari/60"
      />
      <p className="min-h-6 border-t border-beyaz/15 pt-2 font-mono text-[13px] leading-6 text-sari" aria-live="polite">
        {cikti || <span className="text-beyaz/50">Kodu değiştir, sonra Çalıştır&apos;a bas.</span>}
      </p>
    </div>
  );
}
