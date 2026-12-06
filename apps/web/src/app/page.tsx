import Link from "next/link";
import { SITE, freeLessons, lessonUrl, pythonCourse, videoCount } from "@kodfuture/content";
import { Gorusler } from "@/components/Gorusler";
import { ALANLAR } from "@/lib/alanlar";

export const revalidate = 600;

const adimlar = [
  { ad: "İzle", metin: "Her konu kısa bir videoyla başlar. Kod ekranda, seninle birlikte satır satır yazılır." },
  { ad: "Dene", metin: "Aynı kodu ders sayfasında ya da Colab defterinde kendin çalıştırırsın. Kurulum yok." },
  { ad: "Üret", metin: "Her modül, öğrendiklerini birleştiren gerçek hayattan bir uygulamayla biter." },
];

function Ok({ className = "" }: { className?: string }) {
  // Marka kılavuzundaki » motifi.
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M5 5l7 7-7 7M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  const [python, ...digerleri] = ALANLAR;
  const ilkDers = lessonUrl(freeLessons[0].slug);

  return (
    <>
      {/* Giriş */}
      <section className="relative">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-[1.15fr_.85fr] lg:pb-24 lg:pt-20">
          <div>
            <p className="text-[15px] font-medium text-soluk">Yazılım • Yapay Zekâ • Teknoloji</p>
            <h1 className="mt-4 text-[44px] font-bold leading-[1.02] tracking-[-.045em] sm:text-6xl lg:text-[76px]">
              Gelecek bugünden başlar.
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-8 text-soluk">
              Kod yazmayı, yapay zekâyı ve teknolojiyi izleyip geçerek değil, deneyip üreterek öğren. İlk adım ücretsiz.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={ilkDers} className="rounded-xl bg-mavi px-6 py-3.5 font-semibold text-beyaz hover:bg-mavi-koyu">
                Modül 1&apos;e ücretsiz başla
              </a>
              <a href="#alanlar" className="rounded-xl border border-cizgi bg-beyaz px-6 py-3.5 font-semibold hover:border-lacivert">
                Eğitim alanlarını keşfet
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-soluk">
              {["Kurulum yok, tarayıcın yeterli", "Türkçe ve uygulamalı", "Kendi hızında"].map((m) => (
                <li key={m} className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="text-mavi">
                    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[260px] sm:max-w-[340px] md:max-w-[420px]">
            <div className="absolute inset-[6%] rounded-full bg-lacivert" aria-hidden="true" />
            <Ok className="absolute left-[2%] top-[10%] h-16 w-16 text-sari" />
            <Ok className="absolute bottom-[12%] right-0 h-10 w-10 text-mavi" />
            <img
              src="/maskot/robot-09.webp"
              alt="El sallayan Kodfuture robotu"
              width={520}
              height={620}
              className="kf-giris absolute inset-x-0 bottom-[2%] mx-auto h-[92%] w-auto object-contain drop-shadow-[0_24px_30px_rgba(11,27,69,.35)]"
            />
          </div>
        </div>
      </section>

      {/* Eğitim alanları */}
      <section id="alanlar" className="scroll-mt-20 bg-beyaz py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-[-.03em] sm:text-[44px] sm:leading-[1.1]">Ne öğrenmek istiyorsun?</h2>
            <p className="mt-4 text-lg leading-8 text-soluk">
              Dört alanda eğitim hazırlıyoruz. Python ve Yazılım şimdi açık; diğerleri sırayla açılacak.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
            {/* Açık alan: Python */}
            <article className="relative flex flex-col overflow-hidden rounded-[28px] bg-lacivert p-8 text-beyaz sm:p-10">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-sari px-3 py-1 text-sm font-semibold text-lacivert">Şimdi açık</span>
                <span className="text-sm text-beyaz/60">Modül 1 ücretsiz</span>
              </div>
              <h3 className="mt-6 text-3xl font-bold tracking-[-.02em] sm:text-4xl">{python.ad}</h3>
              <p className="mt-2 text-beyaz/70">{python.kisa}</p>
              <p className="mt-6 max-w-sm leading-7 text-beyaz/85">{python.aciklama}</p>

              <div className="mt-8">
                <p className="text-sm text-beyaz/60">
                  {pythonCourse.modules.length} modül · {videoCount()} ders
                </p>
                <ol className="mt-3 grid grid-cols-8 gap-1.5" aria-label="Modüller">
                  {pythonCourse.modules.map((m, i) => (
                    <li
                      key={m.slug}
                      title={m.title}
                      className={`flex h-9 items-center justify-center rounded-lg text-sm font-semibold ${
                        m.free ? "bg-sari text-lacivert" : "bg-beyaz/10 text-beyaz/55"
                      }`}
                    >
                      {i + 1}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href={ilkDers} className="rounded-xl bg-sari px-5 py-3 font-semibold text-lacivert hover:brightness-95">
                  İlk derse başla
                </a>
                <Link href={python.href} className="rounded-xl border border-beyaz/25 px-5 py-3 font-semibold hover:border-beyaz">
                  Programı incele
                </Link>
              </div>
              <img
                src={python.maskot.src}
                alt={python.maskot.alt}
                className="pointer-events-none absolute right-6 top-6 hidden h-40 w-auto sm:block lg:right-8 lg:top-8 lg:h-48"
              />
            </article>

            {/* Yakında alanlar */}
            <div className="grid gap-5">
              {digerleri.map((a) => (
                <Link key={a.slug} href={a.href} className={`group flex items-center gap-5 rounded-[22px] ${a.ton} p-6 hover:ring-2 hover:ring-mavi/40`}>
                  <img src={a.maskot.src} alt="" className="h-24 w-20 shrink-0 object-contain" />
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-xl font-semibold">{a.ad}</span>
                      <span className="rounded-full bg-beyaz px-2.5 py-0.5 text-xs font-semibold text-soluk">Yakında</span>
                    </span>
                    <span className="mt-1 block leading-6 text-soluk">{a.kisa}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nasıl öğrenirsin */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold tracking-[-.03em] sm:text-[44px] sm:leading-[1.1]">Ezber yok. İzle, dene, üret.</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {adimlar.map((a, i) => (
              <li key={a.ad} className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-lacivert text-lg font-bold text-sari">{i + 1}</span>
                  <h3 className="text-2xl font-semibold">{a.ad}</h3>
                  {i < adimlar.length - 1 ? <Ok className="ml-auto hidden h-6 w-6 text-mavi md:block" /> : null}
                </div>
                <p className="mt-4 max-w-xs leading-7 text-soluk">{a.metin}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ücretsiz Modül 1 */}
      <section className="bg-beyaz py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-[-.03em] sm:text-[44px] sm:leading-[1.1]">Python&apos;a ücretsiz başla</h2>
              <p className="mt-3 text-lg text-soluk">Modül 1: Python&apos;a Giriş ve Temeller · {freeLessons.length} ders</p>
            </div>
            <Link href="/ucretsiz-dersler" className="font-semibold text-mavi hover:underline">
              Tüm ücretsiz dersler
            </Link>
          </div>
          <ol className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {freeLessons.map((l, i) => (
              <li key={l.slug} className="border-t border-cizgi">
                <a href={lessonUrl(l.slug)} className="group flex items-center gap-4 py-4">
                  <span className="w-6 shrink-0 text-right font-semibold text-soluk">{i}</span>
                  <span className="flex-1 font-medium group-hover:text-mavi">{l.title.replace(/^Bölüm \d+ · /, "")}</span>
                  <Ok className="h-4 w-4 shrink-0 text-cizgi group-hover:text-mavi" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Eğitmen */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[auto_1fr]">
          <img src="/nejdet-tut.jpg" alt="Nejdet Tut" width={220} height={220} className="h-44 w-44 rounded-[28px] object-cover sm:h-56 sm:w-56" />
          <div>
            <p className="text-sm font-semibold text-mavi">Eğitmen</p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-.03em]">{SITE.instructor.name}</h2>
            <p className="mt-1 text-soluk">{SITE.instructor.role}</p>
            <p className="mt-5 max-w-2xl text-lg leading-8">{SITE.instructor.bio[0]}</p>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm">
              {["Python ve yazılım", "Yapay zekâ", "Robotik kodlama", "Uygulamalı öğrenme"].map((e) => (
                <li key={e} className="rounded-full border border-cizgi bg-beyaz px-3 py-1.5">
                  {e}
                </li>
              ))}
            </ul>
            <Link href="/egitmen" className="mt-6 inline-block font-semibold text-mavi hover:underline">
              Eğitmeni tanı
            </Link>
          </div>
        </div>
        <Gorusler tur="onceki" className="mx-auto mt-16 max-w-6xl px-5" />
      </section>

      <Gorusler tur="kodfuture" className="mx-auto max-w-6xl px-5 pb-20" />

      {/* Kapanış */}
      <section className="px-5 pb-20 lg:pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-lacivert px-8 py-12 text-beyaz sm:px-12 sm:py-14">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-[-.03em] sm:text-4xl">Yeni dersleri ilk sen duy.</h2>
            <p className="mt-4 leading-7 text-beyaz/75">
              Python dersleri her Salı ve Cuma yayında. Yeni alanlar ve kayıt duyuruları önce WhatsApp kanalında, Instagram ve YouTube&apos;da paylaşılır.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {SITE.social.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener" className="rounded-xl bg-beyaz/10 px-5 py-3 font-semibold hover:bg-beyaz/20">
                  {s.name}
                </a>
              ))}
            </div>
          </div>
          <img src="/maskot/robot-10.webp" alt="" className="pointer-events-none absolute bottom-0 right-8 hidden h-60 w-auto md:block" />
        </div>
      </section>
    </>
  );
}

