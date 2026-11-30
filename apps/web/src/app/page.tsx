import Link from "next/link";
import { SITE, freeLessons, lessonUrl, pythonCourse, videoCount } from "@kodfuture/content";
import { SocialCards } from "@/components/Chrome";
import { Gorusler } from "@/components/Gorusler";
import { Video } from "@/components/Video";

export const revalidate = 600;

const steps = [
  ["01", "İzle", "Her konu kısa, bölümlere ayrılmış bir videoyla başlar. Kod ekranda, seninle birlikte satır satır yazılır."],
  ["02", "Dene", "Aynı kodu Google Colab defterinde kendin çalıştırırsın. Kurulum yok, tarayıcı yeterli."],
  ["03", "Üret", "Her modül, öğrendiklerini birleştiren gerçek hayattan bir uygulamayla biter."],
] as const;

export default function Home() {
  const intro = pythonCourse.introVideo;
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-14 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-10 lg:pt-20">
        <div>
          <div className="mb-7 inline-flex rounded-full border border-cizgi bg-beyaz px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-mavi">
            Python · Yapay zekâ · Bilişim
          </div>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.04] tracking-[-.045em] sm:text-6xl lg:text-7xl">
            Gelecek <span className="text-mavi">bugünden</span> başlar.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-soluk">
            Teknolojiyi yalnızca tüketme. Kodlamayı öğren, yapay zekâyı keşfet ve kendi fikirlerini çalışan projelere dönüştür.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/ucretsiz-dersler" className="rounded-full bg-sari px-7 py-4 font-bold text-lacivert hover:brightness-95">
              Ücretsiz derslere başla ↗
            </Link>
            <Link href="/python" className="rounded-full border border-cizgi bg-beyaz px-7 py-4 font-bold hover:border-mavi">
              Python programını incele
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-5 rounded-[3rem] bg-mavi/10 blur-2xl" aria-hidden="true" />
          <div className="relative rounded-[2rem] bg-lacivert p-7 text-beyaz shadow-2xl sm:p-10">
            <div className="flex justify-between border-b border-beyaz/10 pb-5">
              <span className="text-xs text-beyaz/40" aria-hidden="true">● ● ●</span>
              <span className="font-mono text-xs text-beyaz/50">gelecek.py</span>
            </div>
            <figure className="m-0 py-8 font-mono text-sm leading-8 sm:text-base" aria-label="Örnek Python kodu">
              <p className="text-mavi-acik"># fikirlerini gerçeğe dönüştür</p>
              <p>
                gelecek = <span className="text-sari">&quot;senin ellerinde&quot;</span>
              </p>
              <p>
                <span className="text-mavi-acik">while</span> merak:
              </p>
              <p className="pl-6">öğren()</p>
              <p className="pl-6">üret()</p>
              <p className="pl-6">paylaş()</p>
              <p className="mt-6 text-sari">▶ Program başarıyla çalıştı.</p>
            </figure>
            <img src="/maskot/robot-09.webp" alt="Kodfuture maskotu el sallıyor" className="absolute -bottom-6 -right-4 hidden h-48 w-auto sm:block" />
          </div>
        </div>
      </section>

      <section id="yaklasim" className="bg-beyaz py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-mavi">Nasıl öğreniyoruz?</p>
          <div className="mt-4 grid gap-8 md:grid-cols-2 md:items-end">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Ezber yok. İzle, dene, üret.</h2>
            <p className="text-lg leading-8 text-soluk">
              Slayt yerine gerçek kod. Her derste aynı defteri birlikte doldurur, takıldığın yerde videoyu durdurup kendin denersin.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {steps.map(([n, t, d]) => (
              <article key={n} className="rounded-3xl border border-cizgi bg-zemin p-7">
                <span className="font-mono text-sm font-bold text-mavi">{n} /</span>
                <h3 className="mt-8 text-2xl font-bold">{t}</h3>
                <p className="mt-3 leading-7 text-soluk">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="egitimler" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-10 rounded-[2rem] bg-lacivert p-8 text-beyaz sm:p-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-sari">İlk öğrenme yolculuğu</p>
            <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl">{pythonCourse.shortTitle}</h2>
            <p className="mt-4 max-w-xl leading-7 text-beyaz/75">{pythonCourse.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm">
              <li className="rounded-full bg-beyaz/10 px-4 py-2">{pythonCourse.modules.length} modül</li>
              <li className="rounded-full bg-beyaz/10 px-4 py-2">{videoCount()} ders</li>
              <li className="rounded-full bg-beyaz/10 px-4 py-2">Modül 1 ücretsiz</li>
              <li className="rounded-full bg-beyaz/10 px-4 py-2">Google Colab</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/python" className="rounded-full bg-sari px-6 py-3 font-bold text-lacivert hover:brightness-95">
                Müfredatı gör ↗
              </Link>
              <a href={lessonUrl(freeLessons[0].slug)} className="rounded-full border border-beyaz/25 px-6 py-3 font-bold hover:border-sari">
                İlk derse git
              </a>
            </div>
          </div>
          <Video {...intro} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-mavi">Modül 1 · ücretsiz</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Python&apos;a giriş dersleri</h2>
          </div>
          <Link href="/ucretsiz-dersler" className="font-bold text-mavi hover:underline">
            Tüm ücretsiz dersler →
          </Link>
        </div>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {freeLessons.map((l) => (
            <li key={l.slug}>
              <a href={lessonUrl(l.slug)} className="flex h-full flex-col rounded-3xl border border-cizgi bg-beyaz p-6 hover:border-mavi">
                <span className="font-mono text-xs font-bold text-mavi">{l.bolum === 0 ? "GİRİŞ" : `BÖLÜM ${l.bolum}`}</span>
                <span className="mt-3 font-bold leading-snug">{l.title.replace(/^Bölüm \d+ · /, "")}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-beyaz py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:px-10">
          <div className="flex items-center gap-6">
            <img src="/nejdet-tut.jpg" alt="Nejdet Tut" width={160} height={160} className="h-32 w-32 rounded-full object-cover sm:h-40 sm:w-40" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-mavi">Eğitmen</p>
              <p className="mt-2 text-2xl font-extrabold">{SITE.instructor.name}</p>
              <p className="mt-1 text-sm text-soluk">{SITE.instructor.role}</p>
            </div>
          </div>
          <div>
            <p className="text-lg leading-8 text-soluk">{SITE.instructor.bio[0]}</p>
            <Link href="/egitmen" className="mt-4 inline-flex font-bold text-mavi hover:underline">
              Eğitmeni tanı →
            </Link>
          </div>
        </div>
        <Gorusler tur="onceki" className="mx-auto mt-16 max-w-7xl px-6 lg:px-10" />
      </section>

      <Gorusler tur="kodfuture" className="mx-auto max-w-7xl px-6 pt-20 lg:px-10" />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-mavi">Takipte kal</p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Her Salı ve Cuma yeni ders, hafta içi kısa videolar.</h2>
        <p className="mt-4 max-w-2xl leading-7 text-soluk">Yeni dersler ve kayıt duyuruları önce sosyal hesaplarımızda paylaşılır.</p>
        <div className="mt-8">
          <SocialCards />
        </div>
      </section>
    </>
  );
}
