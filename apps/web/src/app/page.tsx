import Link from "next/link";
import { SITE, freeLessons, lessonUrl, pythonCourse, videoCount } from "@kodfuture/content";
import { Ok } from "@/components/Chrome";
import { CanliKod } from "@/components/CanliKod";
import { Gorusler } from "@/components/Gorusler";
import { BeklemeListesi } from "@/components/BeklemeListesi";
import { ALANLAR, durumRozeti } from "@/lib/alanlar";
import { Felsefe } from "@/components/Felsefe";

export const revalidate = 600;

// Yakında programların kart renkleri: her program kendi rengiyle ayrışır.
const yakindaTon: Record<string, { kart: string; metin: string; rozet: string; no: string }> = {
  "yapay-zeka": { kart: "bg-mavi text-beyaz", metin: "text-beyaz/85", rozet: "bg-beyaz text-mavi", no: "bg-lacivert text-sari" },
  rust: { kart: "bg-lacivert text-beyaz", metin: "text-beyaz/75", rozet: "bg-sari text-lacivert", no: "bg-mavi text-beyaz" },
  "uretken-yapay-zeka": { kart: "bg-beyaz text-lacivert", metin: "text-soluk", rozet: "bg-lacivert text-beyaz", no: "bg-sari text-lacivert" },
  "robotik-kodlama": { kart: "bg-mavi-zemin text-lacivert", metin: "text-soluk", rozet: "bg-mavi text-beyaz", no: "bg-lacivert text-sari" },
  "egitmen-egitimleri": { kart: "bg-beyaz text-lacivert", metin: "text-soluk", rozet: "bg-lacivert text-beyaz", no: "bg-mavi text-beyaz" },
};

// Giriş bölümündeki "Nereden başlamak istersin?" yönlendirmeleri: ziyaretçi kendini seçer, doğru alana gider.
const yollar = (ilkDers: string) => [
  { metin: "Hiç kod yazmadım, sıfırdan başlamak istiyorum", href: ilkDers, dis: true },
  { metin: "Yapay zekâyı öğrenmek istiyorum", href: "/egitimler/yapay-zeka" },
  { metin: "Öğretmenim, derslerimde kullanmak istiyorum", href: "/egitimler/egitmen-egitimleri" },
  { metin: "Çocuğum için robotik kodlama arıyorum", href: "/egitimler/robotik-kodlama" },
];

/** Ana sayfada gösterilen ücretsiz ders sayısı; kalanı "Tüm ücretsiz dersler"e bağlanır (mobilde sayfa kısalır). */
const ANASAYFA_DERS = 4;

export default function Home() {
  const [python, ...digerleri] = ALANLAR;
  const ilkDers = lessonUrl(freeLessons[0].slug);

  return (
    <>
      {/* Giriş: üst menünün mavisi devam eder */}
      <section className="kf-desen-sakin relative overflow-hidden rounded-b-[48px] text-beyaz">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 md:grid-cols-[1.1fr_.9fr] lg:pb-28 lg:pt-16">
          <div>
            <p className="inline-block rounded-full bg-lacivert px-4 py-2 text-sm font-semibold text-beyaz sm:text-[15px]">
              Yazılım <span className="text-sari">•</span> Yapay Zekâ <span className="text-sari">•</span> Teknoloji
            </p>
            <h1 className="mt-6 text-[52px] font-extrabold leading-[.95] tracking-[-.05em] sm:text-7xl lg:text-[92px]">
              Gelecek bugünden başlar.
            </h1>
            <p className="mt-7 max-w-[32rem] text-lg leading-8 text-beyaz/90">
              Kod yazmayı, yapay zekâyı ve teknolojiyi izleyip geçerek değil, deneyip üreterek öğren. İlk adım ücretsiz.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href={ilkDers} className="kf-btn kf-btn-sari text-lg">
                Modül 1&apos;e ücretsiz başla
              </a>
              <a href="#alanlar" className="kf-btn kf-btn-beyaz text-lg">
                Eğitim programları
              </a>
            </div>
            <p className="mt-5 text-sm font-medium text-beyaz/80">Kurulum yok · Türkçe ve uygulamalı · Kendi hızında</p>

            {/* Ziyaretçiyi kendi durumuna göre doğru alana yönlendirir */}
            <div className="mt-10 max-w-xl">
              <p className="text-sm font-bold uppercase tracking-wider text-sari">Nereden başlamak istersin?</p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {yollar(ilkDers).map((y) => (
                  <li key={y.metin}>
                    {y.dis ? (
                      <a href={y.href} className="kf-yol h-full text-[15px]">
                        {y.metin}
                        <Ok className="h-4 w-4 shrink-0" />
                      </a>
                    ) : (
                      <Link href={y.href} className="kf-yol h-full text-[15px]">
                        {y.metin}
                        <Ok className="h-4 w-4 shrink-0" />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[380px] md:max-w-[460px]">
            <div className="absolute inset-[4%] rounded-full bg-sari" aria-hidden="true" />
            <Ok className="absolute -left-2 top-[6%] h-14 w-14 text-lacivert" />
            <img
              src="/maskot/robot-09.webp"
              alt="El sallayan Kodfuture robotu"
              width={520}
              height={620}
              className="kf-giris absolute inset-x-0 bottom-[3%] mx-auto h-[94%] w-auto object-contain drop-shadow-[0_22px_24px_rgba(11,27,69,.35)]"
            />
            {/* Tarayıcıda çalışan gerçek Python: ziyaretçi kodu değiştirip çalıştırabilir */}
            <CanliKod className="absolute -bottom-10 -left-3 w-[260px] sm:-left-10 sm:w-[300px]" />
                    </div>
        </div>
      </section>

      {/* Eğitim alanları */}
      <section id="alanlar" className="scroll-mt-20 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-extrabold tracking-[-.04em] sm:text-[56px] sm:leading-[1.02]">Eğitim programları</h2>
            <p className="mt-4 text-lg leading-8 text-soluk">
              Birbirini tamamlayan altı program, sırayla açılıyor. Python ile programlamanın temelini at; yapay zekâ, Rust, üretken yapay zekâ ve
              robotikle ilerle.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/egitimler" className="kf-btn kf-btn-beyaz-lacivert kf-btn-kucuk">
                Yol haritasını gör
              </Link>
              <Link href="/hangi-egitim" className="kf-btn kf-btn-beyaz-lacivert kf-btn-kucuk">
                Emin değil misin? 3 soruluk test
              </Link>
            </div>
          </div>

          {/* Açık alan: Python */}
          <article className="kf-kart relative mt-12 overflow-hidden bg-sari p-7 sm:p-10">
            <div className="max-w-[40rem]">
              <span className="inline-block rounded-full bg-lacivert px-3.5 py-1.5 text-sm font-bold text-sari">1. program · Şimdi açık, Modül 1 ücretsiz</span>
              <h3 className="mt-5 text-4xl font-extrabold tracking-[-.04em] sm:text-5xl">{python.ad}</h3>
              <p className="mt-2 text-lg font-semibold">{python.kisa}</p>
              <p className="mt-4 max-w-md leading-7">{python.aciklama}</p>

              <p className="mt-7 text-sm font-semibold">
                {pythonCourse.modules.length} modül, {videoCount()} ders
              </p>
              <ol className="mt-3 grid max-w-md grid-cols-8 gap-1.5" aria-label="Modüller">
                {pythonCourse.modules.map((m, i) => (
                  <li
                    key={m.slug}
                    title={m.title}
                    className={`flex h-10 items-center justify-center rounded-xl text-sm font-bold ${
                      m.free ? "bg-lacivert text-sari" : "border-2 border-lacivert/25 text-lacivert/60"
                    }`}
                  >
                    {i + 1}
                  </li>
                ))}
              </ol>

              <div className="mt-9 flex flex-wrap gap-4">
                <a href={ilkDers} className="kf-btn kf-btn-lacivert">
                  İlk derse başla
                </a>
                <Link href={python.href} className="kf-btn kf-btn-beyaz-lacivert">
                  Programı incele
                </Link>
              </div>
            </div>
            <img
              src={python.maskot.src}
              alt={python.maskot.alt}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute -bottom-2 right-6 hidden h-72 w-auto md:block lg:right-14 lg:h-[340px]"
            />
          </article>

          {/* Sıradaki programlar (2–6) */}
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {digerleri.map((a) => {
              const t = yakindaTon[a.slug];
              return (
                <Link key={a.slug} href={a.href} className={`kf-kart group relative flex min-h-[230px] flex-col overflow-hidden p-7 md:min-h-[270px] ${t.kart}`}>
                  <span className="flex items-center gap-2">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-extrabold ${t.no}`}>{a.sira}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${t.rozet}`}>{durumRozeti(a)}</span>
                  </span>
                  <h3 className="mt-5 max-w-[16rem] text-2xl font-extrabold leading-tight tracking-[-.03em]">{a.kisaAd}</h3>
                  <p className={`mt-2 max-w-[62%] leading-6 md:max-w-[15rem] ${t.metin}`}>{a.kisa}</p>
                  <span className="mt-auto pt-6 text-sm font-bold underline-offset-4 group-hover:underline">{a.mufredat ? "Müfredatı incele" : "Açılınca haber al"}</span>
                  <img src={a.maskot.src} alt="" loading="lazy" decoding="async" className="pointer-events-none absolute -bottom-3 -right-3 h-32 w-auto transition group-hover:-translate-y-1 md:h-36" />
                </Link>
              );
            })}
            <Link href="/egitimler" className="kf-kart group flex min-h-[230px] flex-col justify-between bg-sari p-7 md:min-h-[270px]">
              <span className="text-sm font-bold">Yol haritası</span>
              <span>
                <span className="block text-2xl font-extrabold leading-tight tracking-[-.03em]">Programlar hangi sırayla açılıyor?</span>
                <span className="mt-4 flex items-center gap-2 text-sm font-bold underline-offset-4 group-hover:underline">
                  Tüm programları gör <Ok className="h-4 w-4" />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Eğitim felsefesi */}
      <Felsefe />

      {/* Ücretsiz Modül 1 */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl font-extrabold tracking-[-.04em] sm:text-[56px] sm:leading-[1.02]">Python&apos;a ücretsiz başla</h2>
              <p className="mt-3 text-lg text-soluk">
                Modül 1: Python&apos;a Giriş ve Temeller, {freeLessons.length} ders
              </p>
            </div>
            <Link href="/ucretsiz-dersler" className="kf-btn kf-btn-beyaz-lacivert">
              Tüm ücretsiz dersler
            </Link>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {freeLessons.slice(0, ANASAYFA_DERS).map((l, i) => (
              <li key={l.slug}>
                <a href={lessonUrl(l.slug)} className="kf-kart group flex items-center gap-4 bg-beyaz p-4 pr-5">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold ${
                      i === 0 ? "bg-sari text-lacivert" : "bg-mavi text-beyaz"
                    }`}
                  >
                    {i}
                  </span>
                  <span className="flex-1 font-semibold leading-6">{l.title.replace(/^Bölüm \d+ · /, "")}</span>
                  <Ok className="h-5 w-5 shrink-0 text-mavi transition group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ol>
          {freeLessons.length > ANASAYFA_DERS ? (
            <Link href="/ucretsiz-dersler" className="mt-4 flex items-center justify-center gap-2 rounded-[1.75rem] border-2 border-dashed border-lacivert/30 p-4 font-semibold text-lacivert/80 hover:border-mavi hover:text-mavi">
              +{freeLessons.length - ANASAYFA_DERS} ders daha: Modül 1&apos;in tamamını gör
              <Ok className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
      </section>

      {/* Eğitmen */}
      <section className="bg-beyaz py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[auto_1fr]">
          <div className="relative">
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[32px] bg-sari" aria-hidden="true" />
            <img src="/nejdet-tut.webp" loading="lazy" decoding="async" alt="Nejdet Tut" width={240} height={240} className="relative h-48 w-48 rounded-[32px] border-2 border-lacivert object-cover sm:h-60 sm:w-60" />
          </div>
          <div>
            <p className="font-bold text-mavi">Eğitmen</p>
            <h2 className="mt-1 text-4xl font-extrabold tracking-[-.04em]">{SITE.instructor.name}</h2>
            <p className="mt-1 text-soluk">{SITE.instructor.role}</p>
            <p className="mt-5 max-w-2xl text-lg leading-8">{SITE.instructor.bio[0]}</p>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
              {["Python ve yazılım", "Yapay zekâ", "Robotik kodlama", "Uygulamalı öğrenme"].map((e) => (
                <li key={e} className="rounded-full bg-mavi-zemin px-3.5 py-1.5 text-mavi-derin">
                  {e}
                </li>
              ))}
            </ul>
            <Link href="/egitmen" className="kf-btn kf-btn-mavi mt-7">
              Eğitmeni tanı
            </Link>
          </div>
        </div>
        <Gorusler tur="onceki" anasayfa suzgec baslik="Nejdet Tut'un önceki kurslarından görüşler" className="mx-auto mt-20 max-w-6xl overflow-hidden px-5" />
        <Gorusler tur="kodfuture" className="mx-auto mt-12 max-w-6xl px-5" />
      </section>

      {/* Kapanış */}
      <section className="px-5 py-20 lg:py-24">
        <div className="kf-kart relative mx-auto max-w-6xl overflow-hidden bg-sari px-8 py-12 sm:px-12 sm:py-16">
          <div className="max-w-xl">
            <h2 className="text-4xl font-extrabold tracking-[-.04em] sm:text-5xl">Yeni dersleri ilk sen duy.</h2>
            <p className="mt-4 text-lg leading-8">
              Python dersleri her Salı ve Cuma yayında. Yeni alanlar ve kayıt duyuruları önce WhatsApp kanalında, Instagram ve YouTube&apos;da paylaşılır.
            </p>
            <div className="mt-8">
              <BeklemeListesi alan="genel" dugme="Haber ver" kaynak="anasayfa" />
            </div>
            <p className="mt-8 text-sm font-semibold">Ya da takip et:</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {SITE.social.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener" className="kf-btn kf-btn-beyaz-lacivert kf-btn-kucuk">
                  {s.name}
                </a>
              ))}
            </div>
          </div>
          <img src="/maskot/robot-10.webp" alt="" loading="lazy" decoding="async" className="pointer-events-none absolute -bottom-2 right-8 hidden h-72 w-auto md:block" />
        </div>
      </section>
    </>
  );
}
