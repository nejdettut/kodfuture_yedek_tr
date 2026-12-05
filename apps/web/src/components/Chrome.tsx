import Link from "next/link";
import { SITE } from "@kodfuture/content";

const nav = [
  { href: "/python", label: "Python Eğitimi" },
  { href: "/ucretsiz-dersler", label: "Ücretsiz Dersler" },
  { href: "/egitmen", label: "Eğitmen" },
  { href: "/sss", label: "SSS" },
];

// Resmî logo: marka/logo/kodfuture-yatay-yalin.svg kopyası (public/kodfuture-logo.svg).
export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-cizgi/70 bg-zemin/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
        <Link href="/" className="block shrink-0" aria-label="Kodfuture ana sayfa">
          <img src="/kodfuture-logo.svg" alt="Kodfuture" width={201} height={40} className="h-9 w-auto sm:h-10" />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold lg:flex" aria-label="Ana menü">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-mavi">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={SITE.lmsUrl} className="hidden rounded-full border border-cizgi bg-beyaz px-4 py-2.5 text-sm font-bold hover:border-mavi sm:inline-flex">
            Atölye ↗
          </a>
          <Link href="/python" className="group hidden rounded-full bg-lacivert px-5 py-2.5 text-sm font-bold text-beyaz hover:bg-mavi sm:inline-flex">
            Programı incele <span className="ml-1 text-sari group-hover:text-beyaz" aria-hidden="true">↗</span>
          </Link>
          <details className="relative lg:hidden">
            <summary className="list-none rounded-full border border-cizgi bg-beyaz px-4 py-2.5 text-sm font-bold [&::-webkit-details-marker]:hidden">
              Menü <span aria-hidden="true">☰</span>
            </summary>
            <nav className="absolute right-0 z-10 mt-2 flex w-60 flex-col gap-1 rounded-2xl border border-cizgi bg-beyaz p-3 text-sm font-semibold shadow-xl" aria-label="Mobil menü">
              {nav.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-xl px-3 py-2 hover:bg-zemin">
                  {l.label}
                </Link>
              ))}
              <a href={SITE.lmsUrl} className="rounded-xl px-3 py-2 hover:bg-zemin">
                Atölye (ders alanı) ↗
              </a>
              <Link href="/iletisim" className="rounded-xl px-3 py-2 hover:bg-zemin">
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
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
        <div>
          <img src="/kodfuture-logo-koyu.svg" alt="Kodfuture" width={201} height={40} className="h-10 w-auto" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-beyaz/65">{SITE.description}</p>
          <p className="mt-4 font-mono text-sm text-sari">{SITE.handle}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-beyaz/45">Kodfuture</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[...nav, { href: "/iletisim", label: "İletişim" }, { href: "/gizlilik", label: "Gizlilik" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-beyaz/80 hover:text-sari">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-beyaz/45">Takip et</p>
          <ul className="mt-4 space-y-2 text-sm">
            {SITE.social.map((s) => (
              <li key={s.name}>
                <a href={s.href} className="text-beyaz/80 hover:text-sari" rel="noopener" target="_blank">
                  {s.name} ↗
                </a>
              </li>
            ))}
            <li>
              <a href={SITE.lmsUrl} className="text-beyaz/80 hover:text-sari">
                Atölye (ders alanı) ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-beyaz/10 px-6 py-6 text-center text-xs text-beyaz/50">
        Kodfuture · {SITE.slogan} · © {new Date().getFullYear()}
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-10 lg:pt-20">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-mavi">{eyebrow}</p>
      <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-[-.03em] sm:text-5xl lg:text-6xl">{title}</h1>
      {children ? <div className="mt-6 max-w-2xl text-lg leading-8 text-soluk">{children}</div> : null}
    </section>
  );
}

export function SocialCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SITE.social.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noopener"
          className="group flex items-center justify-between rounded-3xl border border-cizgi bg-beyaz p-6 hover:border-mavi"
        >
          <span>
            <span className="block text-xl font-bold">{s.name}</span>
            <span className="mt-1 block text-sm text-soluk">
              {s.href.includes("whatsapp.com") ? s.label : `${SITE.handle} · ${s.label}`}
            </span>
          </span>
          <span className="text-2xl text-mavi group-hover:translate-x-1" aria-hidden="true">
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}
