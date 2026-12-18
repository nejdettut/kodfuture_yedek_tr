import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { SITE } from "@kodfuture/content";
import "./fonts";
import "./globals.css";
import { SwKayit } from "./sw-kayit";
import { TestBandi } from "@/components/TestBandi";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.lmsUrl),
  title: { default: "Kodfuture Atölye", template: "%s | Kodfuture Atölye" },
  description: "Kodfuture ders alanı: ücretsiz Python dersleri, Colab defterleri ve alıştırmalar.",
  openGraph: { siteName: "Kodfuture Atölye", locale: "tr_TR", type: "website", images: ["/og.png"] },
  appleWebApp: { capable: true, title: "Atölye", statusBarStyle: "default" },
  // Test kopyası (atolye.kodfuture.com.tr) arama motorlarına kapalı: Vercel'de KF_NOINDEX=1.
  ...(process.env.KF_NOINDEX === "1" ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = { themeColor: "#1663F5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <TestBandi />
        <header className="sticky top-0 z-30 bg-mavi text-beyaz">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-8">
            {/* Resmî logo: marka/logo/kodfuture-yatay-mavi-zemin.svg kopyası. */}
            <Link href="/" className="flex items-center gap-2" aria-label="Kodfuture Atölye ana sayfa">
              <img src="/kodfuture-logo-mavi.svg" alt="Kodfuture" width={792} height={219} className="-ml-2 h-10 w-auto sm:h-11" />
              <span className="hidden rounded-full bg-lacivert px-2.5 py-1 text-xs font-bold text-sari sm:inline">Atölye</span>
            </Link>
            <nav className="flex items-center gap-1 text-sm font-semibold sm:gap-4" aria-label="Ana menü">
              <Link href="/kurslar" className="rounded-xl px-3 py-2 hover:bg-beyaz/15">
                Kurslar
              </Link>
              <Link href="/kurslar/python-giris" className="hidden rounded-xl px-3 py-2 hover:bg-beyaz/15 md:inline">
                Python
              </Link>
              <a href={SITE.siteUrl} className="hidden rounded-xl px-3 py-2 hover:bg-beyaz/15 sm:inline">
                Ana site
              </a>
              <Link href="/giris" className="kf-btn kf-btn-sari kf-btn-kucuk">
                Giriş
              </Link>
            </nav>
          </div>
        </header>
        <main className="min-h-[70vh]">{children}</main>
        <footer className="bg-lacivert px-6 py-8 text-center text-sm text-beyaz/70">
          <a href={SITE.siteUrl} className="font-bold text-sari hover:underline">
            Kodfuture
          </a>{" "}
          {SITE.slogan} {SITE.handle}
        </footer>
        <Analytics />
        <SwKayit />
      </body>
    </html>
  );
}
