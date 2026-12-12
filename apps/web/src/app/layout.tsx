import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SITE } from "@kodfuture/content";
import { Footer, Header } from "@/components/Chrome";
import { JsonLd } from "@/components/JsonLd";
import "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: { default: `Kodfuture | ${SITE.slogan}`, template: "%s | Kodfuture" },
  description: SITE.description,
  openGraph: { siteName: "Kodfuture", locale: "tr_TR", type: "website", images: ["/og.png"] },
  alternates: { canonical: "/" },
  // Test sitesi (kodfuture.com.tr) arama motorlarına kapalı: Vercel'de KF_NOINDEX=1.
  ...(process.env.KF_NOINDEX === "1" ? { robots: { index: false, follow: false } } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Kodfuture",
            url: "https://kodfuture.com",
            logo: "https://kodfuture.com/kodfuture-logo.svg",
            sameAs: SITE.social.map((s) => s.href),
          }}
        />
        <a href="#icerik" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-beyaz focus:px-4 focus:py-2">
          İçeriğe geç
        </a>
        <Header />
        <main id="icerik" className="min-h-[60vh] overflow-hidden">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
