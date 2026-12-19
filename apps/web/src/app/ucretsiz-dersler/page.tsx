import type { Metadata } from "next";
import { SITE, colabUrl, freeLessons, lessonUrl, modul2OpenLessons, modul3OpenLessons, modul4OpenLessons, pythonCourse, videoAcik, yayinTarihi } from "@kodfuture/content";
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
      <PageHero eyebrow="Python, Modül 1" title="Python'a ücretsiz başla." maskot="/maskot/robot-08.webp">
        <p>
          Programlamanın mantığından operatörlere kadar {freeLessons.length} ders. Her derste video, tarayıcıda çalışan kod örnekleri, alıştırmalar ve kısa bir test var.
        </p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-14">
        <div className="flex flex-wrap items-center justify-between gap-4 kf-kart bg-sari p-6">
          <span>
            <span className="block text-lg font-semibold">{pythonCourse.notebook.title}</span>
            <span className="mt-1 block text-soluk">Modül 1 alıştırmaları tek defterde. İndir ya da doğrudan Google Colab&apos;da aç; derslerle birlikte doldur.</span>
          </span>
          <span className="flex flex-wrap gap-2">
            <a href={defter} download className="kf-btn kf-btn-lacivert">
              Defteri indir (.ipynb)
            </a>
            <a href={colabUrl(pythonCourse.notebook.file)} target="_blank" rel="noopener" className="kf-btn kf-btn-beyaz-lacivert">
              Colab&apos;da aç
            </a>
          </span>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <ol className="grid gap-4 md:grid-cols-2">
          {freeLessons.map((l) => {
            const d = videoDurumu(l);
            return (
              <li key={l.slug}>
                <a href={lessonUrl(l.slug)} className="flex h-full gap-5 kf-kart bg-beyaz p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mavi text-lg font-extrabold text-beyaz">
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

      {[
        { no: 2, lessons: modul2OpenLessons, baslik: "Karar ve döngü yapılarına göz at" },
        { no: 3, lessons: modul3OpenLessons, baslik: "Veri yapıları ve metin işlemeye göz at" },
        { no: 4, lessons: modul4OpenLessons, baslik: "Fonksiyonlar ve modüllere göz at" },
      ]
        .filter((m) => m.lessons.length)
        .map((m) => (
          <section key={m.no} className="mx-auto max-w-6xl px-5 pb-24">
            <div className="kf-kart bg-lacivert p-7 text-beyaz sm:p-10">
              <span className="inline-block rounded-full bg-sari px-3 py-1 text-sm font-bold text-lacivert">Modül {m.no}, giriş dersi ücretsiz</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">{m.baslik}</h2>
              <ol className="mt-6 grid gap-4 md:grid-cols-2">
                {m.lessons.map((l) => {
                  const d = videoDurumu(l);
                  return (
                    <li key={l.slug}>
                      <a href={lessonUrl(l.slug)} className="flex h-full gap-5 rounded-[24px] bg-beyaz/10 p-6 hover:bg-beyaz/15">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sari text-lg font-extrabold text-lacivert">
                          {l.bolum === 0 ? `M${m.no}` : `${m.no}.${l.bolum}`}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-lg font-semibold leading-snug">{l.title.replace(/^Bölüm \d+ · /, "")}</span>
                          <span className="mt-2 block leading-6 text-beyaz/75">{l.goal}</span>
                          <span className="mt-3 inline-block rounded-full bg-beyaz/15 px-2.5 py-0.5 text-sm font-medium">{d.metin}</span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>
        ))}
    </>
  );
}
