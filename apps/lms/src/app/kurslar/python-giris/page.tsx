import type { Metadata } from "next";
import Link from "next/link";
import { SITE, pythonCourse, videoCount } from "@kodfuture/content";
import { Video } from "@/components/Sidebar";
import { IlerlemeCubugu } from "@/components/Ilerleme";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Python Eğitim Programı",
  description: pythonCourse.summary,
  alternates: { canonical: "/kurslar/python-giris" },
};

export default function CoursePage() {
  const c = pythonCourse;
  return (
    <>
    <section className="kf-desen rounded-b-[40px] text-beyaz">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-8 lg:pt-14">
        <div>
          <p className="inline-block rounded-full bg-lacivert px-3.5 py-1.5 text-sm font-semibold text-sari">Kurs</p>
          <h1 className="mt-5 text-[40px] font-extrabold leading-[1.02] tracking-[-.04em] sm:text-6xl">{c.shortTitle}</h1>
          <p className="mt-5 text-lg leading-8 text-beyaz/90">{c.summary}</p>
          <p className="mt-5 text-sm font-semibold">
            {c.modules.length} modül, {videoCount()} ders, Modül 1 ücretsiz
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/kurslar/python-giris/ders/${c.modules[0].topics[0].slug}`} className="kf-btn kf-btn-sari">
              Modül 1&apos;e başla
            </Link>
            <a href={`/defterler/${c.notebook.file}`} download className="kf-btn kf-btn-beyaz">
              Defteri indir (.ipynb)
            </a>
          </div>
        </div>
        <Video {...c.introVideo} />
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
      <div className="mb-8">
        <IlerlemeCubugu />
      </div>
      <div className="space-y-5">
        {c.modules.map((m, i) => (
          <article key={m.slug} className={`kf-kart p-6 sm:p-8 ${m.free ? "bg-beyaz" : "bg-beyaz/70"}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold">{m.title}</h2>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${m.free ? "bg-sari text-lacivert" : "bg-lacivert text-beyaz"}`}>
                {m.free ? "Ücretsiz" : "Yakında"}
              </span>
            </div>
            <ol className="mt-4 grid gap-1 sm:grid-cols-2">
              {m.topics.map((t) => (
                <li key={t.slug}>
                  <Link href={`/kurslar/python-giris/ders/${t.slug}`} className={`block rounded-xl px-3 py-2 text-sm ${m.free ? "hover:bg-zemin hover:text-mavi" : "text-soluk hover:bg-zemin"}`}>
                    {t.title}
                  </Link>
                </li>
              ))}
            </ol>
            {i === 0 ? null : (
              <p className="mt-3 text-xs text-soluk">Bu modülün ilk videosu YouTube&apos;da herkese açık olacak.</p>
            )}
          </article>
        ))}
      </div>

      <p className="kf-kart mt-10 bg-sari p-6 font-semibold">
        Modül 2–8 kayıtları, fiyat ve başlangıç tarihi kesinleştiğinde duyurulacak. Duyurular için {SITE.handle} hesaplarını takip et.
      </p>
    </section>
    </>
  );
}
