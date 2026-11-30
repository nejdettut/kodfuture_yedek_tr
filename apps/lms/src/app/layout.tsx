import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@kodfuture/content";
import "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.lmsUrl),
  title: { default: "Kodfuture Atölye", template: "%s | Kodfuture Atölye" },
  description: "Kodfuture ders alanı: ücretsiz Python dersleri, Colab defterleri ve alıştırmalar.",
  openGraph: { siteName: "Kodfuture Atölye", locale: "tr_TR", type: "website", images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <header className="sticky top-0 z-30 border-b border-cizgi/70 bg-zemin/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-8">
            {/* Resmî logo: marka/logo/kodfuture-yatay-yalin.svg kopyası. */}
            <Link href="/" className="flex items-center gap-2" aria-label="Kodfuture Atölye ana sayfa">
              <img src="/kodfuture-logo.svg" alt="Kodfuture" width={201} height={40} className="h-9 w-auto" />
              <span className="hidden rounded-full bg-lacivert px-2.5 py-0.5 text-xs font-bold text-sari sm:inline">Atölye</span>
            </Link>
            <nav className="flex items-center gap-1 text-sm font-semibold sm:gap-4" aria-label="Ana menü">
              <Link href="/kurslar/python-giris" className="rounded-full px-3 py-2 hover:text-mavi">
                Python
              </Link>
              <a href={SITE.siteUrl} className="hidden rounded-full px-3 py-2 hover:text-mavi sm:inline">
                kodfuture.com ↗
              </a>
              <Link href="/giris" className="rounded-full bg-lacivert px-4 py-2 font-bold text-beyaz hover:bg-mavi">
                Giriş
              </Link>
            </nav>
          </div>
        </header>
        <main className="min-h-[70vh]">{children}</main>
        <footer className="border-t border-cizgi bg-beyaz px-6 py-8 text-center text-sm text-soluk">
          <a href={SITE.siteUrl} className="font-semibold hover:text-mavi">
            Kodfuture
          </a>{" "}
          · {SITE.slogan} · {SITE.handle}
        </footer>
      </body>
    </html>
  );
}
