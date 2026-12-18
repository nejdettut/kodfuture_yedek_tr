import Link from "next/link";
import { SITE } from "@kodfuture/content";
import { ALANLAR, durumRozeti } from "@/lib/alanlar";

// Üst menü sade tutulur (4 bağlantı + Eğitimler); SSS, İletişim ve Gizlilik alt bilgide ve mobil menüde.
const nav = [
  { href: "/ucretsiz-dersler", label: "Ücretsiz dersler" },
  { href: "/ipuclari", label: "İpuçları" },
  { href: "/egitmen", label: "Eğitmen" },
  { href: "/hakkimizda", label: "Hakkımızda" },
];
const navEk = [
  { href: "/sss", label: "SSS" },
  { href: "/iletisim", label: "İletişim" },
];

function Durum({ a }: { a: (typeof ALANLAR)[number] }) {
  return a.durum === "acik" ? (
    <span className="rounded-full bg-sari px-2 py-0.5 text-[11px] font-bold text-lacivert">Açık</span>
  ) : (
    <span className="rounded-full bg-zemin px-2 py-0.5 text-[11px] font-semibold text-soluk">{durumRozeti(a)}</span>
  );
}

function Ok({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M5 5l7 7-7 7M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export { Ok };

// Resmî logo: marka/logo/kodfuture-yatay-mavi-zemin.svg kopyası (public/kodfuture-logo-mavi.svg).
export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-mavi text-beyaz">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 lg:h-[76px]">
        <Link href="/" className="-ml-2 shrink-0" aria-label="Kodfuture ana sayfa">
          <img src="/kodfuture-logo-mavi.svg" alt="Kodfuture" width={792} height={219} className="h-10 w-auto sm:h-11 lg:h-12" />
        </Link>

        <nav className="hidden flex-1 items-center gap-1 text-[15px] font-semibold lg:flex" aria-label="Ana menü">
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-xl px-3 py-2 hover:bg-beyaz/15 [&::-webkit-details-marker]:hidden">
              Eğitimler
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="transition group-open:rotate-180">
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </summary>
            <div className="kf-kart absolute left-0 mt-3 w-[480px] bg-beyaz p-2 text-lacivert">
              {ALANLAR.map((a) => (
                <Link key={a.slug} href={a.href} className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-zemin">
                  <span className="w-5 shrink-0 text-center text-sm font-extrabold text-mavi">{a.sira}</span>
                  <img src={a.maskot.src} alt="" loading="lazy" decoding="async" className="h-11 w-11 shrink-0 object-contain" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-bold">
                      {a.kisaAd} <Durum a={a} />
                    </span>
                    <span className="block truncate text-sm font-normal text-soluk">{a.kisa}</span>
                  </span>
                </Link>
              ))}
              <div className="mt-1 grid grid-cols-2 gap-2">
                <Link href="/egitimler" className="block rounded-2xl bg-zemin px-4 py-3 font-bold hover:bg-mavi-zemin">
                  Tüm programlar ve yol haritası
                </Link>
                <Link href="/hangi-egitim" className="block rounded-2xl bg-sari px-4 py-3 font-bold hover:brightness-95">
                  Bana hangisi uygun? 3 soru
                </Link>
              </div>
            </div>
          </details>
          {nav.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-xl px-3 py-2 hover:bg-beyaz/15">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a href={SITE.lmsUrl} className="hidden rounded-xl px-3 py-2 text-[15px] font-semibold hover:bg-beyaz/15 sm:inline-flex">
            Atölyeye gir
          </a>
          <Link href="/ucretsiz-dersler" className="kf-btn kf-btn-sari kf-btn-kucuk">
            Ücretsiz başla
          </Link>
          <details className="relative lg:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-xl bg-beyaz/15 [&::-webkit-details-marker]:hidden" aria-label="Menüyü aç">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </summary>
            <nav className="kf-kart absolute right-0 z-10 mt-3 w-[min(88vw,340px)] bg-beyaz p-2 text-lacivert" aria-label="Mobil menü">
              <p className="px-3 pb-1 pt-2 text-xs font-semibold text-soluk">Eğitimler</p>
              {ALANLAR.map((a) => (
                <Link key={a.slug} href={a.href} className="flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 hover:bg-zemin">
                  <span className="font-semibold">{a.kisaAd}</span>
                  <Durum a={a} />
                </Link>
              ))}
              <div className="my-2 border-t-2 border-zemin" />
              {[...nav, ...navEk].map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl px-3 py-2.5 font-semibold hover:bg-zemin">
                  {l.label}
                </Link>
              ))}
              <a href={SITE.lmsUrl} className="block rounded-xl px-3 py-2.5 font-semibold hover:bg-zemin">
                Atölyeye gir
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-lacivert text-beyaz">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <img src="/kodfuture-logo-koyu.svg" loading="lazy" decoding="async" alt="Kodfuture" width={201} height={40} className="h-9 w-auto" />
          <p className="mt-5 max-w-xs text-[15px] leading-7 text-beyaz/70">Yazılım, yapay zekâ ve teknolojiyi üreterek öğrenmek için.</p>
          <p className="mt-2 text-lg font-bold text-sari">{SITE.slogan}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-beyaz/50">Eğitimler</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {ALANLAR.map((a) => (
              <li key={a.slug}>
                <Link href={a.href} className="text-beyaz/85 hover:text-sari">
                  {a.kisaAd}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-beyaz/50">Kodfuture</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {[...nav, ...navEk, { href: "/gizlilik", label: "Gizlilik" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-beyaz/85 hover:text-sari">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-beyaz/50">Takip et</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {SITE.social.map((s) => (
              <li key={s.name}>
                <a href={s.href} className="text-beyaz/85 hover:text-sari" rel="noopener" target="_blank">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-sari">{SITE.handle}</p>
        </div>
      </div>
      <div className="border-t border-beyaz/10">
        <p className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-6 text-sm text-beyaz/50">
          <span>© {new Date().getFullYear()} Kodfuture</span>
          <span>
            Eğitmen:{" "}
            <a href="https://www.nejdettut.com" className="text-beyaz/80 hover:text-sari" rel="noopener" target="_blank">
              Nejdet Tut · nejdettut.com
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}

/** İç sayfa başlığı: üst menünün mavisini sürdürür, alt köşeleri yuvarlak biter. */
export function PageHero({
  eyebrow,
  title,
  children,
  maskot,
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  children?: React.ReactNode;
  maskot?: string;
}) {
  return (
    <section className="kf-desen-sakin relative overflow-hidden rounded-b-[40px] text-beyaz">
      <div className="mx-auto flex max-w-6xl items-end gap-8 px-5 pb-14 pt-10 lg:pb-16 lg:pt-14">
        <div className="min-w-0 flex-1">
          <p className="inline-block rounded-full bg-lacivert px-3.5 py-1.5 text-sm font-semibold text-sari">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-[40px] font-extrabold leading-[1.02] tracking-[-.04em] sm:text-6xl">{title}</h1>
          {children ? <div className="mt-5 max-w-2xl text-lg leading-8 text-beyaz/90">{children}</div> : null}
        </div>
        {maskot ? <img src={maskot} alt="" loading="lazy" decoding="async" className="-mb-14 hidden h-56 w-auto shrink-0 md:block lg:-mb-16 lg:h-64" /> : null}
      </div>
    </section>
  );
}

export function SocialCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {SITE.social.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noopener" className="kf-kart flex items-center justify-between bg-beyaz px-5 py-4">
          <span>
            <span className="block font-bold">{s.name}</span>
            <span className="mt-0.5 block text-sm text-soluk">{s.label}</span>
          </span>
          <Ok className="h-5 w-5 text-mavi" />
        </a>
      ))}
    </div>
  );
}
