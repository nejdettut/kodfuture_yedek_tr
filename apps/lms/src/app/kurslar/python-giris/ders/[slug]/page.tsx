import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE, allTopicSlugs, freeLessons, getDersMetni, getLesson, getLockedTopic, isOpenTopic, lessonModulNo, openLessons, videoAcik } from "@kodfuture/content";
import { Blocks } from "@/components/Blocks";
import { BeklemeListesi } from "@/components/BeklemeListesi";
import { DersMetni } from "@/components/DersMetni";
import { DersSonu } from "@/components/DersSonu";
import { Sidebar, Video } from "@/components/Sidebar";

export const revalidate = 600;
export const dynamicParams = false;

export function generateStaticParams() {
  return allTopicSlugs().map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const l = getLesson(slug);
  const k = getLockedTopic(slug);
  const title = l?.title ?? k?.topic.title ?? "Ders";
  return {
    title,
    description: l?.goal ?? `${k?.module.title} · Kodfuture Python Eğitim Programı`,
    alternates: { canonical: `/kurslar/python-giris/ders/${slug}` },
    robots: l ? undefined : { index: false },
  };
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  const locked = lesson ? undefined : getLockedTopic(slug);
  if (!lesson && !locked) notFound();

  const i = lesson ? openLessons.indexOf(lesson) : -1;
  const onceki = i > 0 ? openLessons[i - 1] : undefined;
  const sonraki = i >= 0 && i < openLessons.length - 1 ? openLessons[i + 1] : undefined;

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-8 lg:grid-cols-[280px_1fr] lg:px-8">
      <aside className="order-2 lg:order-1 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-2">
        <Link href="/kurslar/python-giris" className="kf-btn kf-btn-beyaz-lacivert kf-btn-kucuk mb-6">
          Python Eğitim Programı
        </Link>
        <Sidebar current={slug} />
      </aside>

      <article className="order-1 min-w-0 lg:order-2">
        {lesson ? (
          <>
            <nav aria-label="Konum" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm font-semibold text-soluk">
              <Link href="/kurslar" className="hover:text-mavi">
                Kurslar
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/kurslar/python-giris" className="hover:text-mavi">
                Python
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-lacivert">Modül {lessonModulNo(lesson.slug)}</span>
            </nav>
            <p className="inline-block rounded-full bg-sari px-3 py-1 text-sm font-bold">Modül {lessonModulNo(lesson.slug)}, {lesson.bolum === 0 ? "Giriş" : `Bölüm ${lesson.bolum}`}</p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-[-.04em] sm:text-5xl">{lesson.title.replace(/^Bölüm \d+ · /, "")}</h1>
            <p className="mt-3 text-lg leading-8 text-soluk">{lesson.goal}</p>
            <div className="mt-6">
              <Video youtubeVideoId={lesson.youtubeVideoId} videoYayin={lesson.videoYayin} title={lesson.title} />
            </div>
            {videoAcik(lesson) && getDersMetni(lesson.slug) ? <DersMetni paragraflar={getDersMetni(lesson.slug)!} /> : null}
            <div className="mt-6 max-w-3xl">
              <Blocks blocks={lesson.blocks} notebookHref={(f) => `/defterler/${f}`} />
            </div>
            <DersSonu slug={lesson.slug} baslik={lesson.title} />
            <nav className="mt-12 flex max-w-3xl flex-wrap justify-between gap-3 border-t-2 border-cizgi pt-8" aria-label="Ders gezinme">
              {onceki ? (
                <Link href={`/kurslar/python-giris/ders/${onceki.slug}`} className="kf-btn kf-btn-beyaz-lacivert whitespace-normal text-left text-sm">
                  Önceki: {onceki.title.replace(/^Bölüm \d+ · /, "")}
                </Link>
              ) : (
                <span />
              )}
              {sonraki ? (
                <Link href={`/kurslar/python-giris/ders/${sonraki.slug}`} className="kf-btn kf-btn-mavi whitespace-normal text-left text-sm">
                  Sonraki: {sonraki.title.replace(/^Bölüm \d+ · /, "")}
                </Link>
              ) : (
                <Link href="/kurslar/python-giris" className="kf-btn kf-btn-sari text-sm">
                  Ücretsiz dersler tamam! Kurs sayfasına dön
                </Link>
              )}
            </nav>
          </>
        ) : locked ? (
          <div className="kf-kart bg-lacivert p-8 text-beyaz sm:p-12">
            <p className="inline-block rounded-full bg-sari px-3 py-1 text-sm font-bold text-lacivert">{locked.module.title}</p>
            <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{locked.topic.title}</h1>
            <p className="mt-4 max-w-xl leading-7 text-beyaz/75">
              Bu ders, Modül 2–8 kaydıyla açılır. Kayıtlar, fiyat ve başlangıç tarihi kesinleştiğinde duyurulacak. O zamana kadar ücretsiz Modül 1 ile başlayabilirsin.
            </p>
            <div className="mt-8 max-w-lg">
              <p className="font-semibold">Kayıtlar açılınca haber al:</p>
              <div className="mt-3">
                <BeklemeListesi alan="python" koyu kaynak={`/ders/${slug}`} gizlilikUrl={`${SITE.siteUrl}/gizlilik`} />
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/kurslar/python-giris/ders/${freeLessons[0].slug}`} className="kf-btn kf-btn-sari">
                Ücretsiz Modül 1
              </Link>
              <a href={SITE.youtubeChannel} target="_blank" rel="noopener" className="kf-btn kf-btn-beyaz">
                Duyurular için abone ol
              </a>
            </div>
          </div>
        ) : null}
      </article>
    </div>
  );
}
