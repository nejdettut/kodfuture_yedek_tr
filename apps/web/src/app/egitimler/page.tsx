import type { Metadata } from "next";
import Link from "next/link";
import { FELSEFE } from "@kodfuture/content";
import { Ok, PageHero } from "@/components/Chrome";
import { ALANLAR, durumRozeti } from "@/lib/alanlar";

export const metadata: Metadata = {
  title: "Eğitim programları ve yol haritası",
  description:
    "Kodfuture eğitim programları ve yayın sırası: Python, Yapay Zekâ, Rust ile Programlama ve Yapay Zekâ Mühendisliği, Üretken Yapay Zekâ, Robotik Kodlama ve Eğitmen Eğitimleri.",
  alternates: { canonical: "/egitimler" },
};

export default function Egitimler() {
  return (
    <>
      <PageHero eyebrow="Eğitim programları" title="Birbirini tamamlayan altı program, tek yol haritası." maskot="/maskot/robot-26.webp">
        <p>
          Python ile programlamanın temelini atar, yapay zekâ ve Rust ile ilerlersin; üretken yapay zekâ ve robotik kodlamayla öğrendiğini
          gerçek dünyaya taşırsın. Programlar aşağıdaki sırayla açılır.
        </p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-14">
        <ol className="relative space-y-5 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-1 before:rounded-full before:bg-lacivert/10 sm:before:left-[31px]">
          {ALANLAR.map((a) => {
            const acik = a.durum === "acik";
            return (
              <li key={a.slug} className="relative flex gap-4 sm:gap-6">
                <span
                  className={`z-[1] flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-lacivert text-xl font-extrabold sm:h-16 sm:w-16 sm:text-2xl ${
                    acik ? "bg-sari" : a.durum === "planlandi" ? "bg-mavi text-beyaz" : "bg-beyaz"
                  }`}
                >
                  {a.sira}
                </span>
                <Link href={a.href} className={`kf-kart group relative flex flex-1 items-center gap-5 overflow-hidden p-5 sm:p-7 ${acik ? "bg-sari" : "bg-beyaz"}`}>
                  <span className="min-w-0 flex-1">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${acik ? "bg-lacivert text-sari" : a.durum === "planlandi" ? "bg-mavi text-beyaz" : "bg-zemin text-soluk"}`}>
                      {durumRozeti(a)}
                    </span>
                    <span className="mt-2.5 block text-xl font-extrabold tracking-[-.03em] sm:text-2xl">{a.ad}</span>
                    <span className="mt-1 block leading-7 text-lacivert/85">{a.kisa}</span>
                    <span className="mt-2 block text-sm font-semibold text-mavi">
                      {a.rol} · {a.durumMetni}
                    </span>
                  </span>
                  <img src={a.maskot.src} alt="" loading="lazy" decoding="async" className="hidden h-24 w-auto shrink-0 object-contain transition group-hover:-translate-y-1 sm:block" />
                  <Ok className="h-5 w-5 shrink-0 text-mavi sm:hidden" />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="kf-kart bg-lacivert p-7 text-beyaz sm:p-10">
          <h2 className="text-2xl font-extrabold tracking-[-.03em] sm:text-3xl">Her programın yapısı aynı</h2>
          <p className="mt-3 max-w-2xl leading-7 text-beyaz/80">
            Modüller, modüllere bağlı bölümler, video dersler, kodlama uygulamaları, modül sonu çalışmaları, ödevler ve projeler. Python&apos;da
            kullandığın düzen diğer programlarda da aynı.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-2 text-lg font-extrabold">
            {FELSEFE.map((f, i) => (
              <span key={f} className="flex items-center gap-2">
                <span className={i === FELSEFE.length - 1 ? "text-sari" : ""}>{f}</span>
                {i < FELSEFE.length - 1 ? <Ok className="h-4 w-4 text-sari" /> : null}
              </span>
            ))}
          </p>
          <Link href="/hangi-egitim" className="kf-btn kf-btn-sari mt-8">
            Bana hangisi uygun? 3 soruluk test
          </Link>
        </div>
      </section>
    </>
  );
}
