import Link from "next/link";
import { SITE } from "@kodfuture/content";
import { ALANLAR } from "@/lib/alanlar";

const nav = [
  { href: "/ucretsiz-dersler", label: "Ücretsiz dersler" },
  { href: "/egitmen", label: "Eğitmen" },
  { href: "/sss", label: "SSS" },
];

const ilkDers = "/ucretsiz-dersler";

function Durum({ acik }: { acik: boolean }) {
  return acik ? (
    <span className="rounded-full bg-sari px-2 py-0.5 text-[11px] font-bold text-lacivert">Açık</span>
  ) : (
    <span className="rounded-full bg-zemin px-2 py-0.5 text-[11px] font-semibold text-soluk">Yakında</span>
  );
}

// Resmî logo: marka/logo/kodfuture-yatay-yalin.svg kopyası (public/kodfuture-logo.svg).
export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-cizgi/80 bg-beyaz/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 lg:h-[72px]">
        <Link href="/" className="shrink-0" aria-label="Kodfuture ana sayfa">
          <img src="/kodfuture-logo.svg" alt="Kodfuture" width={201} height={40} className="h-7 w-auto sm:h-8 lg:h-9" />
        </Link>

        <nav className="hidden flex-1 items-center gap-1 text-[15px] font-medium lg:flex" aria-label="Ana menü">
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-lg px-3 py-2 hover:bg-zemin [&::-webkit-details-marker]:hidden">
              Eğitimler
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="transition group-open:rotate-180">
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </summary>
            <div className="absolute left-0 mt-2 w-[440px] rounded-2xl border border-cizgi bg-beyaz p-2 shadow-[0_20px_50px_-20px_rgba(11,27,69,.35)]">
              {ALANLAR.map((a) => (
                <Link key={a.slug} href={a.href} className="flex items-center gap-4 rounded-xl p-3 hover:bg-zemin">
                  <img src={a.maskot.src} alt="" className="h-12 w-12 shrink-0 object-contain" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-semibold">
                      {a.ad} <Durum acik={a.durum === "acik"} />
                    </span>
                    <span className="block truncate text-sm text-soluk">{a.kisa}</span>
                  </span>
                </Link>
              ))}
            </div>
          </details>
          {nav.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 hover:bg-zemin">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={SITE.lmsUrl} className="hidden rounded-lg px-3 py-2 text-[15px] font-medium hover:bg-zemin sm:inline-flex">
            Atölyeye gir
          </a>
          <Link href={ilkDers} className="whitespace-nowrap rounded-xl bg-mavi px-3.5 py-2.5 text-sm font-semibold text-beyaz hover:bg-mavi-koyu lg:px-5">
            Ücretsiz başla
          </Link>
          <details className="relative lg:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-xl border border-cizgi [&::-webkit-details-marker]:hidden" aria-label="Menüyü aç">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </summary>
            <nav className="absolute right-0 z-10 mt-2 w-[min(88vw,340px)] rounded-2xl border border-cizgi bg-beyaz p-2 shadow-xl" aria-label="Mobil menü">
              <p className="px-3 pb-1 pt-2 text-xs font-semibold text-soluk">Eğitimler</p>
              {ALANLAR.map((a) => (
                <Link key={a.slug} href={a.href} className="flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 hover:bg-zemin">
                  <span className="font-medium">{a.ad}</span>
                  <Durum acik={a.durum === "acik"} />
                </Link>
              ))}
              <div className="my-2 border-t border-cizgi" />
              {nav.map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl px-3 py-2.5 font-medium hover:bg-zemin">
                  {l.label}
                </Link>
              ))}
              <a href={SITE.lmsUrl} className="block rounded-xl px-3 py-2.5 font-medium hover:bg-zemin">
                Atölyeye gir
              </a>
              <Link href="/iletisim" className="block rounded-xl px-3 py-2.5 font-medium hover:bg-zemin">
                İletişim
              </Link>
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
          <img src="/kodfuture-logo-koyu.svg" alt="Kodfuture" width={201} height={40} className="h-9 w-auto" />
          <p className="mt-5 max-w-xs text-[15px] leading-7 text-beyaz/70">
            Yazılım, yapay zekâ ve teknolojiyi üreterek öğrenmek için. {SITE.slogan}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-beyaz/50">Eğitimler</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {ALANLAR.map((a) => (
              <li key={a.slug}>
                <Link href={a.href} className="text-beyaz/85 hover:text-sari">
                  {a.ad}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-beyaz/50">Kodfuture</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {[...nav, { href: "/iletisim", label: "İletişim" }, { href: "/gizlilik", label: "Gizlilik" }].map((l) => (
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
        <p className="mx-auto max-w-6xl px-5 py-6 text-sm text-beyaz/50">© {new Date().getFullYear()} Kodfuture</p>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-10 pt-14 lg:pt-20">
      <p className="text-sm font-semibold text-mavi">{eyebrow}</p>
      <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-[1.1] tracking-[-.03em] sm:text-5xl">{title}</h1>
      {children ? <div className="mt-5 max-w-2xl text-lg leading-8 text-soluk">{children}</div> : null}
    </section>
  );
}

export function SocialCards() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {SITE.social.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noopener"
          className="flex items-center justify-between rounded-2xl border border-cizgi bg-beyaz px-5 py-4 hover:border-mavi"
        >
          <span>
            <span className="block font-semibold">{s.name}</span>
            <span className="mt-0.5 block text-sm text-soluk">{s.label}</span>
          </span>
          <span className="text-mavi" aria-hidden="true">
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}
