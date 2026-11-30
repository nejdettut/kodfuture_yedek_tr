"use client";

import { useRef, useState } from "react";

// Pyodide (tarayıcıda Python) kendi sunucumuzdan yüklenir (public/pyodide, derlemede npm paketinden kopyalanır); ilk "Çalıştır"da yüklenir.
const PYODIDE = process.env.NEXT_PUBLIC_PYODIDE_URL || "/pyodide/";

type Pyodide = {
  runPythonAsync: (code: string, o?: { globals?: unknown }) => Promise<unknown>;
  globals: { get: (name: string) => () => { destroy?: () => void } };
  setStdout: (o: { batched: (s: string) => void }) => void;
  setStderr: (o: { batched: (s: string) => void }) => void;
  setStdin: (o: { stdin: () => string | null }) => void;
};

declare global {
  interface Window {
    loadPyodide?: (o: { indexURL: string }) => Promise<Pyodide>;
    __kfPyodide?: Promise<Pyodide>;
  }
}

// Aynı anda tek çalıştırma: bloklar stdout'u paylaşır, çıktılar karışmasın.
let kuyruk: Promise<unknown> = Promise.resolve();

function pyodideYukle(): Promise<Pyodide> {
  if (window.__kfPyodide) return window.__kfPyodide;
  window.__kfPyodide = new Promise<Pyodide>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = `${PYODIDE}pyodide.js`;
    s.onload = () => window.loadPyodide!({ indexURL: PYODIDE }).then(resolve, reject);
    s.onerror = () => reject(new Error("Python yüklenemedi. İnternet bağlantını kontrol et."));
    document.head.appendChild(s);
  });
  return window.__kfPyodide;
}

export function PythonRunner({ code, editable = false, note }: { code: string; editable?: boolean; note?: string }) {
  const [src, setSrc] = useState(code);
  const [cikti, setCikti] = useState<string | null>(null);
  const [durum, setDurum] = useState<"bos" | "yukleniyor" | "calisiyor">("bos");
  const hata = useRef(false);

  async function calistir() {
    setDurum("yukleniyor");
    hata.current = false;
    let out = "";
    const is = kuyruk.then(async () => {
      const py = await pyodideYukle();
      setDurum("calisiyor");
      py.setStdout({ batched: (s) => (out += s + "\n") });
      py.setStderr({ batched: (s) => (out += s + "\n") });
      py.setStdin({ stdin: () => (window.prompt("input() bir değer bekliyor:") ?? "") + "\n" });
      // Her çalıştırma temiz bir ad alanında: önceki bloğun değişkenleri alıştırmayı etkilemesin.
      const ns = py.globals.get("dict")();
      try {
        const sonuc = await py.runPythonAsync(src, { globals: ns });
        if (sonuc !== undefined && sonuc !== null && !out) out = String(sonuc);
      } finally {
        ns.destroy?.();
      }
    });
    kuyruk = is.catch(() => undefined);
    try {
      await is;
    } catch (e) {
      hata.current = true;
      const m = String((e as Error).message || e);
      const satirlar = m.trim().split("\n").filter((s) => !/^\s*[\^~]+\s*$/.test(s));
      out += satirlar.slice(-2).join("\n");
    }
    setCikti(out.trimEnd() || "(çıktı yok)");
    setDurum("bos");
  }

  return (
    <div data-kf-runner="" className="my-5 overflow-hidden rounded-2xl border border-lacivert/10 bg-lacivert text-beyaz">
      <div className="flex items-center justify-between border-b border-beyaz/10 px-4 py-2">
        <span className="font-mono text-xs text-beyaz/50">python</span>
        <div className="flex gap-2">
          {editable && src !== code ? (
            <button type="button" onClick={() => setSrc(code)} className="rounded-full px-3 py-1 text-xs font-bold text-beyaz/70 hover:text-beyaz">
              Sıfırla
            </button>
          ) : null}
          <button
            type="button"
            onClick={calistir}
            disabled={durum !== "bos"}
            className="rounded-full bg-sari px-4 py-1 text-xs font-bold text-lacivert hover:brightness-95 disabled:opacity-60"
          >
            {durum === "yukleniyor" ? "Python yükleniyor…" : durum === "calisiyor" ? "Çalışıyor…" : "▶ Çalıştır"}
          </button>
        </div>
      </div>
      {editable ? (
        <textarea
          value={src}
          onChange={(e) => setSrc(e.target.value)}
          spellCheck={false}
          aria-label="Kod düzenleyici"
          rows={Math.max(4, src.split("\n").length + 1)}
          className="block w-full resize-y bg-transparent p-4 font-mono text-sm leading-6 text-beyaz outline-none focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-sari"
        />
      ) : (
        <pre className="overflow-x-auto p-4 font-mono text-sm leading-6">
          <code>{src}</code>
        </pre>
      )}
      {cikti !== null ? (
        <pre aria-live="polite" className={`overflow-x-auto border-t border-beyaz/10 bg-black/25 p-4 font-mono text-sm leading-6 ${hata.current ? "text-[#ffb4a8]" : "text-sari"}`}>
          {cikti}
        </pre>
      ) : null}
      {note ? <p className="border-t border-beyaz/10 px-4 py-3 text-sm text-beyaz/70">{note}</p> : null}
    </div>
  );
}
