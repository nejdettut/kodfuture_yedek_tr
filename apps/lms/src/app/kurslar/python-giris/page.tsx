import type { Metadata } from "next";
import Link from "next/link";
import { SITE, pythonCourse, videoCount } from "@kodfuture/content";
import { Video } from "@/components/Sidebar";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Python Eğitim Programı",
  description: pythonCourse.summary,
  alternates: { canonical: "/kurslar/python-giris" },
};

export default function CoursePage() {
  const c = pythonCourse;
  return (
    <section className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-mavi">Kurs</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{c.shortTitle}</h1>
          <p className="mt-5 text-lg leading-8 text-soluk">{c.summary}</p>
          <p className="mt-5 text-sm font-semibold">
            {c.modules.length} modül · {videoCount()} ders · Modül 1 ücretsiz
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/kurslar/python-giris/ders/${c.modules[0].topics[0].slug}`} className="rounded-full bg-sari px-6 py-3 font-bold text-lacivert hover:brightness-95">
              Modül 1&apos;e başla ↗
            </Link>
            <a href={`/defterler/${c.notebook.file}`} download className="rounded-full border border-cizgi bg-beyaz px-6 py-3 font-bold hover:border-mavi">
              📓 Defteri indir
            </a>
          </div>
        </div>
        <Video {...c.introVideo} />
      </div>

      <div className="mt-14 space-y-4">
        {c.modules.map((m, i) => (
          <article key={m.slug} className="rounded-3xl border border-cizgi bg-beyaz p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold">{m.title}</h2>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${m.free ? "bg-sari text-lacivert" : "bg-zemin text-soluk"}`}>
                {m.free ? "Ücretsiz" : "Kayıtla açılır"}
              </span>
            </div>
            <ol className="mt-4 grid gap-1 sm:grid-cols-2">
              {m.topics.map((t) => (
                <li key={t.slug}>
                  <Link href={`/kurslar/python-giris/ders/${t.slug}`} className={`block rounded-xl px-3 py-2 text-sm ${m.free ? "hover:bg-zemin hover:text-mavi" : "text-soluk hover:bg-zemin"}`}>
                    {m.free ? "▶" : "🔒"} {t.title}
                  </Link>
                </li>
              ))}
            </ol>
            {i === 0 ? null : (
              <p className="mt-3 text-xs text-soluk">Modülün giriş videosu YouTube&apos;da herkese açık yayınlanır.</p>
            )}
          </article>
        ))}
      </div>

      <p className="mt-10 rounded-3xl bg-sari-zemin p-6 text-sari-koyu">
        Modül 2–8 kayıtları, fiyat ve başlangıç tarihi kesinleştiğinde duyurulacak. Duyurular için {SITE.handle} hesaplarını takip et.
      </p>
    </section>
  );
}
