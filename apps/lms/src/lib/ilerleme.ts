"use client";

import { useEffect, useState } from "react";

// Ders ilerlemesi yalnızca bu tarayıcıda saklanır (hesap sistemi gelene kadar). Silinirse sıfırlanır; sunucuya gönderilmez.
const ANAHTAR = "kf-ilerleme-v1";
const OLAY = "kf-ilerleme";

function oku(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(ANAHTAR) || "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function yaz(liste: string[]) {
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(liste));
  } catch {
    /* gizli sekme vb.: ilerleme bu oturumda tutulmaz */
  }
  window.dispatchEvent(new Event(OLAY));
}

/** Tamamlanan ders slug'ları. İlk çizimde boş döner (sunucu çizimiyle uyum için), sonra tarayıcıdan okunur. */
export function useIlerleme() {
  const [tamam, setTamam] = useState<string[]>([]);
  const [hazir, setHazir] = useState(false);
  useEffect(() => {
    const guncelle = () => setTamam(oku());
    guncelle();
    setHazir(true);
    window.addEventListener(OLAY, guncelle);
    window.addEventListener("storage", guncelle);
    return () => {
      window.removeEventListener(OLAY, guncelle);
      window.removeEventListener("storage", guncelle);
    };
  }, []);
  const degistir = (slug: string, bitti: boolean) => {
    const simdi = oku().filter((s) => s !== slug);
    yaz(bitti ? [...simdi, slug] : simdi);
  };
  return { tamam, hazir, degistir };
}
