import type { Metadata } from "next";
import { SITE, freeLessons, lessonUrl, pythonCourse, videoAcik, yayinTarihi } from "@kodfuture/content";
import { PageHero } from "@/components/Chrome";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Ücretsiz Python Dersleri",
  description: "Python'a Giriş ve Temeller: 8 ücretsiz video ders, Colab defteri, alıştırmalar ve mini testler.",
  alternates: { canonical: "/ucretsiz-dersler" },
};

export default function FreeLessons() {
  const defter = `${SITE.lmsUrl}/defterler/${pythonCourse.notebook.file}`;
  return (
    <>
      <PageHero eyebrow="Modül 1 · ücretsiz" title={<>Python&apos;a <span className="text-mavi">ücretsiz</span> başla.</>}>
        <p>
          Programlamanın mantığından operatörlere kadar {freeLessons.length} ders. Her derste video, açıklamalar, tarayıcıda çalışan kod örnekleri, alıştırmalar ve kısa bir test var.
        </p>
      </PageHero>

      <section className="mx-auto max-w-7xl px-6 pb-8 lg:px-10">
        <a href={defter} className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-cizgi bg-beyaz p-6 hover:border-mavi">
          <span>
            <span className="block text-lg font-bold">📓 {pythonCourse.notebook.title} (.ipynb)</span>
            <span className="mt-1 block text-sm text-soluk">Tüm Modül 1 alıştırmaları tek defterde. İndir, Google Colab&apos;a yükle ve derslerle birlikte doldur.</span>
          </span>
          <span className="rounded-full bg-lacivert px-5 py-2.5 text-sm font-bold text-beyaz">İndir ↓</span>
        </a>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <ol className="grid gap-4 md:grid-cols-2">
          {freeLessons.map((l) => (
            <li key={l.slug}>
              <a href={lessonUrl(l.slug)} className="flex h-full gap-5 rounded-3xl border border-cizgi bg-beyaz p-6 hover:border-mavi">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-lacivert font-mono text-lg font-bold text-sari">
                  {l.bolum === 0 ? "M1" : l.bolum}
                </span>
                <span>
                  <span className="block text-lg font-bold leading-snug">{l.title.replace(/^Bölüm \d+ · /, "")}</span>
                  <span className="mt-2 block text-sm leading-6 text-soluk">{l.goal}</span>
                  <span className="mt-3 inline-block text-xs font-semibold text-mavi">
                    {videoAcik(l) ? "▶ Video yayında" : new Date(l.videoYayin).getTime() > Date.now() ? `▶ Video: ${yayinTarihi(l.videoYayin)}` : "▶ Video YouTube kanalında"}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
