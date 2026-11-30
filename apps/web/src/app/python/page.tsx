import type { Metadata } from "next";
import Link from "next/link";
import { SITE, lessonUrl, pythonCourse, videoCount } from "@kodfuture/content";
import { PageHero } from "@/components/Chrome";
import { Video } from "@/components/Video";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Python Eğitim Programı",
  description: "Sıfırdan web uygulamasına 8 modüllük Python eğitimi. Modül 1 ücretsiz; dersler Google Colab'da, kurulum yok.",
  alternates: { canonical: "/python" },
};

export default function PythonPage() {
  const c = pythonCourse;
  return (
    <>
      <PageHero eyebrow="Python Eğitim Programı" title={<>Sıfırdan <span className="text-mavi">kendi web uygulamana</span>.</>}>
        <p>{c.summary}</p>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 lg:grid-cols-[1.2fr_.8fr] lg:px-10">
        <Video {...c.introVideo} />
        <aside className="rounded-3xl border border-cizgi bg-beyaz p-7">
          <dl className="grid grid-cols-2 gap-5">
            <div>
              <dt className="text-xs font-bold uppercase tracking-[.15em] text-soluk">Modül</dt>
              <dd className="mt-1 text-3xl font-extrabold">{c.modules.length}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[.15em] text-soluk">Ders</dt>
              <dd className="mt-1 text-3xl font-extrabold">{videoCount()}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[.15em] text-soluk">Ücretsiz</dt>
              <dd className="mt-1 font-bold">Modül 1 ({c.modules[0].topics.length} ders)</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[.15em] text-soluk">Ortam</dt>
              <dd className="mt-1 font-bold">Google Colab</dd>
            </div>
          </dl>
          <div className="mt-7 rounded-2xl bg-sari-zemin p-4 text-sm leading-6 text-sari-koyu">
            Modül 2–8 kayıtları, fiyat ve başlangıç tarihi kesinleştiğinde duyurulacak. Haberdar olmak için {SITE.handle} hesaplarını takip et.
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <a href={lessonUrl(c.modules[0].topics[0].slug)} className="rounded-full bg-sari px-6 py-3 text-center font-bold text-lacivert hover:brightness-95">
              Ücretsiz Modül 1&apos;e başla ↗
            </a>
            <a href={SITE.youtubeChannel} target="_blank" rel="noopener" className="rounded-full border border-cizgi px-6 py-3 text-center font-bold hover:border-mavi">
              YouTube&apos;da abone ol
            </a>
          </div>
        </aside>
      </section>

      <section className="bg-beyaz py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <h2 className="text-3xl font-extrabold">Program sonunda neler yapabileceksin?</h2>
            <ul className="mt-6 space-y-3">
              {c.outcomes.map((o) => (
                <li key={o} className="flex gap-3 leading-7">
                  <span className="mt-1 text-mavi" aria-hidden="true">✓</span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-zemin p-5 leading-7">
              <b>Bitirme projesi:</b> {c.capstone}
            </p>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl border border-cizgi bg-zemin p-7">
              <h3 className="text-xl font-bold">Kimler için?</h3>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                {c.audience.map((a) => (
                  <li key={a} className="rounded-full bg-beyaz px-4 py-2 font-semibold">
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-6 text-soluk">Ön bilgi gerekmez. Hiç kod yazmadıysan tam yerindesin.</p>
            </div>
            <div className="rounded-3xl border border-cizgi bg-zemin p-7">
              <h3 className="text-xl font-bold">Ne gerekiyor?</h3>
              <ul className="mt-3 space-y-2 leading-7">
                {c.tools.map((t) => (
                  <li key={t}>• {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-mavi">Müfredat</p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{c.modules.length} modül, adım adım.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {c.modules.map((m, i) => (
            <details key={m.slug} className="group rounded-3xl border border-cizgi bg-beyaz p-6 open:border-mavi" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block font-mono text-xs font-bold text-mavi">MODÜL {i + 1}</span>
                  <span className="mt-1 block text-lg font-bold">{m.title.replace(/^Modül \d+ · /, "")}</span>
                  <span className="mt-1 block text-sm text-soluk">{m.topics.length} ders</span>
                </span>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${m.free ? "bg-sari text-lacivert" : "bg-zemin text-soluk"}`}>
                  {m.free ? "Ücretsiz" : "Kayıtla"}
                </span>
              </summary>
              <ol className="mt-4 space-y-1 border-t border-cizgi pt-4 text-sm">
                {m.topics.map((t) => (
                  <li key={t.slug}>
                    {m.free ? (
                      <a href={lessonUrl(t.slug)} className="block rounded-lg px-2 py-1.5 hover:bg-zemin hover:text-mavi">
                        {t.title}
                      </a>
                    ) : (
                      <span className="block px-2 py-1.5 text-soluk">🔒 {t.title}</span>
                    )}
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-lacivert p-8 text-beyaz sm:flex-row sm:items-center sm:p-12">
          <div>
            <h2 className="text-3xl font-extrabold">İlk adımı bugün at.</h2>
            <p className="mt-2 text-beyaz/70">Modül 1 herkese açık: {c.modules[0].topics.length} ders, Colab defteri ve alıştırmalar.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/ucretsiz-dersler" className="rounded-full bg-sari px-6 py-3 font-bold text-lacivert hover:brightness-95">
              Ücretsiz dersler ↗
            </Link>
            <Link href="/sss" className="rounded-full border border-beyaz/25 px-6 py-3 font-bold hover:border-sari">
              SSS
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
