import type { Metadata } from "next";
import { SITE, freeLessons, lessonUrl, pythonCourse, videoAcik, yayinTarihi } from "@kodfuture/content";
import { PageHero } from "@/components/Chrome";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Ücretsiz Python Dersleri",
  description: "Python'a Giriş ve Temeller: 8 ücretsiz video ders, Colab defteri, alıştırmalar ve mini testler.",
  alternates: { canonical: "/ucretsiz-dersler" },
};

function videoDurumu(l: (typeof freeLessons)[number]) {
  if (videoAcik(l)) return { metin: "Video yayında", acik: true };
  if (new Date(l.videoYayin).getTime() > Date.now()) return { metin: `Video ${yayinTarihi(l.videoYayin)}`, acik: false };
  return { metin: "Video YouTube kanalında", acik: true };
}

export default function FreeLessons() {
  const defter = `${SITE.lmsUrl}/defterler/${pythonCourse.notebook.file}`;
  return (
    <>
      <PageHero eyebrow="Python · Modül 1 · Ücretsiz" title="Python'a ücretsiz başla.">
        <p>
          Programlamanın mantığından operatörlere kadar {freeLessons.length} ders. Her derste video, tarayıcıda çalışan kod örnekleri, alıştırmalar ve kısa bir test var.
        </p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 pb-10">
        <a href={defter} className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-mavi-zemin p-6 hover:ring-2 hover:ring-mavi/40">
          <span>
            <span className="block text-lg font-semibold">{pythonCourse.notebook.title}</span>
            <span className="mt-1 block text-soluk">Modül 1 alıştırmaları tek defterde. İndir, Google Colab&apos;a yükle ve derslerle birlikte doldur.</span>
          </span>
          <span className="rounded-xl bg-lacivert px-5 py-3 font-semibold text-beyaz">Defteri indir (.ipynb)</span>
        </a>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <ol className="grid gap-4 md:grid-cols-2">
          {freeLessons.map((l) => {
            const d = videoDurumu(l);
            return (
              <li key={l.slug}>
                <a href={lessonUrl(l.slug)} className="flex h-full gap-5 rounded-[22px] border border-cizgi bg-beyaz p-6 hover:border-mavi">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lacivert text-lg font-bold text-sari">
                    {l.bolum}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold leading-snug">{l.title.replace(/^Bölüm \d+ · /, "")}</span>
                    <span className="mt-2 block leading-6 text-soluk">{l.goal}</span>
                    <span className={`mt-3 inline-block rounded-full px-2.5 py-0.5 text-sm font-medium ${d.acik ? "bg-mavi-zemin text-mavi" : "bg-zemin text-soluk"}`}>
                      {d.metin}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
