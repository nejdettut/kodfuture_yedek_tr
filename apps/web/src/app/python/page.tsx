import type { Metadata } from "next";
import Link from "next/link";
import { SITE, lessonUrl, pythonCourse, videoCount } from "@kodfuture/content";
import { Gorusler } from "@/components/Gorusler";
import { BeklemeListesi } from "@/components/BeklemeListesi";
import { Video } from "@/components/Video";
import { JsonLd } from "@/components/JsonLd";
import { Ok } from "@/components/Chrome";
import { ALANLAR } from "@/lib/alanlar";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Python Eğitim Programı",
  description: "Sıfırdan web uygulamasına 8 modüllük Python eğitimi. Modül 1 ücretsiz; dersler Google Colab'da, kurulum yok.",
  alternates: { canonical: "/python" },
  openGraph: { siteName: "Kodfuture", locale: "tr_TR", type: "website", images: [{ url: "/og/python.png", width: 1200, height: 630, alt: "Kodfuture Python Eğitim Programı" }] },
};

function Tik() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" className="mt-1 shrink-0 text-mavi">
      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PythonPage() {
  const c = pythonCourse;
  const ilk = lessonUrl(c.modules[0].topics[0].slug);
  const sonraki = ALANLAR[1];
  const bilgiler: [string, string][] = [
    ["Modül", String(c.modules.length)],
    ["Ders", String(videoCount())],
    ["Ücretsiz", "Modül 1"],
    ["Ortam", "Google Colab"],
  ];

  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.title,
    description: c.summary,
    inLanguage: "tr",
    provider: { "@type": "Organization", name: "Kodfuture", url: "https://kodfuture.com" },
    instructor: { "@type": "Person", name: "Nejdet Tut", url: "https://www.nejdettut.com" },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
    offers: { "@type": "Offer", name: c.modules[0].title, price: "0", priceCurrency: "TRY", category: "Free" },
  };

  return (
    <>
      <JsonLd data={courseLd} />
      <section className="kf-desen-sakin rounded-b-[40px] text-beyaz">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-10 lg:grid-cols-[1fr_1fr] lg:pb-20 lg:pt-14">
        <div>
          <Link href="/egitimler" className="inline-block rounded-full bg-lacivert px-3.5 py-1.5 text-sm font-semibold text-sari hover:text-beyaz">
            1. program · Python ile Programlamaya Giriş
          </Link>
          <h1 className="mt-4 text-[40px] font-extrabold leading-[1.02] tracking-[-.04em] sm:text-6xl">Sıfırdan kendi web uygulamana.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-beyaz/90">{c.summary}</p>
          <dl className="mt-8 grid max-w-lg grid-cols-4 gap-4 border-y-2 border-beyaz/25 py-5">
            {bilgiler.map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-beyaz/75">{k}</dt>
                <dd className="mt-1 text-lg font-extrabold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={ilk} className="kf-btn kf-btn-sari">
              Modül 1&apos;e ücretsiz başla
            </a>
            <a href="#mufredat" className="kf-btn kf-btn-beyaz">
              Müfredatı gör
            </a>
          </div>
        </div>
        <Video {...c.introVideo} />
      </div>
      </section>

      <section className="bg-beyaz py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold tracking-[-.04em] sm:text-5xl">Program sonunda neler yapabileceksin?</h2>
            <ul className="mt-8 space-y-4">
              {c.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-lg leading-7">
                  <Tik />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl bg-sari-zemin p-6 leading-7">
              <p className="font-semibold">Bitirme projesi</p>
              <p className="mt-1">{c.capstone}</p>
            </div>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-semibold">Kimler için?</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.audience.map((a) => (
                  <li key={a} className="rounded-full bg-zemin px-4 py-2 text-[15px]">
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-4 leading-7 text-soluk">Ön bilgi gerekmez. Hiç kod yazmadıysan tam yerindesin.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Ne gerekiyor?</h3>
              <ul className="mt-4 space-y-3">
                {c.tools.map((t) => (
                  <li key={t} className="flex gap-3 leading-7">
                    <Tik />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="mufredat" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <h2 className="text-3xl font-extrabold tracking-[-.04em] sm:text-5xl">{c.modules.length} modül, adım adım.</h2>
        <p className="mt-3 text-lg text-soluk">Modül 1 herkese açık. Diğer modüllerin kayıt tarihi ve fiyatı kesinleşince duyurulacak.</p>
        <ol className="mt-10 kf-kart divide-y-2 divide-zemin overflow-hidden bg-beyaz">
          {c.modules.map((m, i) => (
            <li key={m.slug}>
              <details className="group" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center gap-5 px-6 py-5 hover:bg-zemin [&::-webkit-details-marker]:hidden">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold ${
                      m.free ? "bg-sari text-lacivert" : "bg-lacivert-zemin text-lacivert"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold">{m.title.replace(/^Modül \d+ · /, "")}</span>
                    <span className="text-sm text-soluk">{m.topics.length} ders</span>
                  </span>
                  <span className={`hidden shrink-0 rounded-full px-3 py-1 text-sm font-semibold sm:inline ${m.free ? "bg-sari-zemin text-sari-koyu" : "bg-zemin text-soluk"}`}>
                    {m.free ? "Ücretsiz" : "Yakında"}
                  </span>
                  <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true" className="shrink-0 text-soluk transition group-open:rotate-180">
                    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </summary>
                <ol className="grid gap-x-8 px-6 pb-6 sm:grid-cols-2 sm:pl-[88px]">
                  {m.topics.map((t) => (
                    <li key={t.slug} className="border-t border-cizgi/70">
                      {m.free ? (
                        <a href={lessonUrl(t.slug)} className="block py-2.5 hover:text-mavi">
                          {t.title}
                        </a>
                      ) : (
                        <span className="block py-2.5 text-soluk">{t.title}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <Gorusler tur="onceki" kategoriler={["Python", "Python + Yapay Zekâ"]} baslik="Python eğitimlerimden görüşler" className="mx-auto max-w-6xl overflow-hidden px-5 pb-20" />

      <section className="px-5 pb-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 kf-kart bg-sari p-8 text-lacivert sm:flex-row sm:items-center sm:p-12">
          <div>
            <h2 className="text-4xl font-extrabold tracking-[-.04em]">İlk adımı bugün at.</h2>
            <p className="mt-2 text-lacivert/80">Modül 1 herkese açık: {c.modules[0].topics.length} ders, Colab defteri ve alıştırmalar.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={ilk} className="kf-btn kf-btn-lacivert">
              İlk derse başla
            </a>
            <a href={SITE.youtubeChannel} target="_blank" rel="noopener" className="kf-btn kf-btn-beyaz-lacivert">
              YouTube&apos;da abone ol
            </a>
          </div>
        </div>
        <div className="kf-kart mx-auto mt-6 max-w-6xl bg-lacivert p-8 text-beyaz sm:p-12">
          <h2 className="text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">Modül 2–8 açılınca haber al</h2>
          <p className="mt-2 max-w-2xl leading-7 text-beyaz/80">Kayıt, fiyat ve başlangıç tarihi kesinleşince ilk sana e-posta gönderelim.</p>
          <div className="mt-6">
            <BeklemeListesi alan="python" koyu />
          </div>
        </div>
        {/* Yol haritasında sonraki program */}
        <Link href={sonraki.href} className="kf-kart group mx-auto mt-6 flex max-w-6xl items-center gap-5 bg-beyaz p-6 sm:p-8">
          <img src={sonraki.maskot.src} alt="" loading="lazy" decoding="async" className="h-20 w-auto shrink-0" />
          <span className="min-w-0 flex-1">
            <span className="text-sm font-bold text-mavi">Python&apos;dan sonra · {sonraki.sira}. program</span>
            <span className="mt-1 block text-2xl font-extrabold tracking-[-.03em]">{sonraki.ad}</span>
            <span className="mt-1 block text-soluk">{sonraki.kisa}</span>
          </span>
          <Ok className="h-6 w-6 shrink-0 text-mavi transition group-hover:translate-x-1" />
        </Link>
      </section>
    </>
  );
}
