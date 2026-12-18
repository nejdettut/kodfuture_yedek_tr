import type { Metadata } from "next";
import { KursKarti } from "@/components/KursKarti";
import { KURSLAR } from "@/lib/kurslar";

export const metadata: Metadata = {
  title: "Kurslar",
  description: "Kodfuture Atölye kursları: Python, Yapay Zekâ, Rust, Üretken Yapay Zekâ, Robotik Kodlama ve Eğitmen Eğitimleri.",
  alternates: { canonical: "/kurslar" },
};

export default function Kurslar() {
  return (
    <>
      <section className="kf-desen-sakin rounded-b-[40px] text-beyaz">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-10 lg:px-8 lg:pt-14">
          <span className="inline-block rounded-full bg-lacivert px-3.5 py-1.5 text-sm font-semibold text-sari">Kurslar</span>
          <h1 className="mt-5 max-w-3xl text-[40px] font-extrabold leading-[1.02] tracking-[-.04em] sm:text-6xl">Altı kurs, tek atölye.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-beyaz/90">
            Her kurs aynı düzende ilerler: modüller, bölümler, video dersler, kodlama uygulamaları, ödev ve projeler. Python şimdi açık; diğerleri sırayla açılacak.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-14 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {KURSLAR.map((k) => (
          <KursKarti key={k.slug} k={k} />
        ))}
      </section>
    </>
  );
}
