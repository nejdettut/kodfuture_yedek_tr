import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mufredatDersSayisi } from "@kodfuture/content";
import { durumRozeti, getKurs, HAZIRLANAN, KURSLAR } from "@/lib/kurslar";

// Henüz açılmamış kurslar. Ders sayfası yok; müfredat varsa başlıklar kilitli gösterilir.
export function generateStaticParams() {
  return HAZIRLANAN.map((k) => ({ program: k.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ program: string }> }): Promise<Metadata> {
  const k = getKurs((await params).program);
  if (!k) return {};
  return { title: k.ad, description: `${k.ad}: ${k.kisa}. ${k.durumMetni}.`, alternates: { canonical: `/kurslar/${k.slug}` } };
}

export default async function HazirlananKurs({ params }: { params: Promise<{ program: string }> }) {
  const k = getKurs((await params).program);
  if (!k) notFound();
  const python = KURSLAR[0];

  return (
    <>
      <section className="kf-desen-sakin rounded-b-[40px] text-beyaz">
        <div className="mx-auto flex max-w-6xl items-end gap-8 px-5 pb-14 pt-10 lg:px-8 lg:pt-14">
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap gap-2 text-sm font-semibold">
              <span className="rounded-full bg-lacivert px-3.5 py-1.5 text-sari">{k.sira}. kurs</span>
              <span className={`rounded-full px-3.5 py-1.5 ${k.durum === "planlandi" ? "bg-sari text-lacivert" : "bg-beyaz/15"}`}>{durumRozeti(k)}</span>
            </p>
            <h1 className="mt-5 max-w-3xl text-[36px] font-extrabold leading-[1.04] tracking-[-.04em] sm:text-6xl">{k.ad}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-beyaz/90">{k.aciklama}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={k.siteHref} className="kf-btn kf-btn-sari">
                Açılınca haber al
              </a>
              <Link href={python.href} className="kf-btn kf-btn-beyaz">
                Şimdilik Python ile başla
              </Link>
            </div>
          </div>
          <img src={k.maskot} alt="" className="-mb-14 hidden h-60 w-auto shrink-0 md:block lg:-mb-16" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        {k.mufredat ? (
          <>
            <h2 className="text-3xl font-extrabold tracking-[-.04em]">Müfredat</h2>
            <p className="mt-2 text-soluk">
              {k.mufredat.length} modül, {mufredatDersSayisi(k)} ders. Ders içerikleri hazırlanıyor; kurs açıldığında her ders burada olacak.
            </p>
            <div className="mt-8 space-y-5">
              {k.mufredat.map((m) => (
                <article key={m.slug} className="kf-kart bg-beyaz/70 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-xl font-extrabold">{m.title}</h3>
                    <span className="rounded-full bg-lacivert px-3 py-1 text-xs font-bold text-beyaz">Hazırlanıyor</span>
                  </div>
                  <ol className="mt-4 grid gap-1 sm:grid-cols-2">
                    {m.topics.map((t) => (
                      <li key={t.no} className="flex gap-2 rounded-xl px-3 py-2 text-sm text-soluk">
                        <span className="w-6 shrink-0 text-right font-mono">{t.no}</span>
                        <span>{t.title}</span>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {k.hedefler.length ? (
              <div className="kf-kart bg-beyaz p-7">
                <h2 className="text-2xl font-extrabold">Bu kursta</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
                  {k.hedefler.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {k.konular.length ? (
              <div className="kf-kart bg-beyaz p-7">
                <h2 className="text-2xl font-extrabold">Temel konular</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {k.konular.map((x) => (
                    <li key={x} className="rounded-full bg-zemin px-3.5 py-1.5 text-sm font-semibold">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="kf-kart bg-beyaz p-7">
                <h2 className="text-2xl font-extrabold">Kurs hazırlanıyor</h2>
                <p className="mt-3 leading-7 text-soluk">Modül ve bölüm başlıkları kesinleşince burada yayımlanacak.</p>
              </div>
            )}
          </div>
        )}
        <p className="mt-10">
          <Link href="/kurslar" className="font-bold text-mavi hover:underline">
            ← Tüm kurslar
          </Link>
        </p>
      </section>
    </>
  );
}
