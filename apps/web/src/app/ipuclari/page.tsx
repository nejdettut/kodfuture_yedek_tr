import type { Metadata } from "next";
import Link from "next/link";
import { getYazilar } from "@kodfuture/content/yazilar";
import { Ok, PageHero } from "@/components/Chrome";
import { tarihTr } from "@/lib/yazi-md";

export const metadata: Metadata = {
  title: "İpuçları: Python için kısa yazılar",
  description: "Python'a yeni başlayanlar için kısa, uygulamalı yazılar: print(), input(), f-string ve daha fazlası.",
  alternates: { canonical: "/ipuclari" },
  openGraph: { title: "İpuçları | Kodfuture", description: "Python'a yeni başlayanlar için kısa, uygulamalı yazılar.", url: "/ipuclari", images: ["/og.png"] },
};

export default function Ipuclari() {
  const yazilar = getYazilar();
  return (
    <>
      <PageHero eyebrow="İpuçları" title="Python için kısa ipuçları." maskot="/maskot/robot-07.webp">
        <p>Python&apos;a yeni başlayanlar için kısa, uygulamalı yazılar. Her yazıdaki kodu kendin çalıştırıp deneyebilirsin.</p>
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-14">
        <ul className="grid gap-5 md:grid-cols-2">
          {yazilar.map((y) => (
            <li key={y.slug}>
              <Link href={`/ipuclari/${y.slug}`} className="kf-kart flex h-full flex-col bg-beyaz p-6">
                <span className="flex flex-wrap gap-2">
                  {y.etiketler.map((e) => (
                    <span key={e} className="rounded-full bg-mavi-zemin px-2.5 py-0.5 text-xs font-semibold text-mavi">
                      {e}
                    </span>
                  ))}
                </span>
                <h2 className="mt-4 text-xl font-bold leading-snug">{y.baslik}</h2>
                <p className="mt-2 flex-1 leading-7 text-soluk">{y.ozet}</p>
                <span className="mt-5 flex items-center justify-between text-sm text-soluk">
                  <span>
                    {tarihTr(y.tarih)} · {y.okumaDk} dk okuma
                  </span>
                  <Ok className="h-5 w-5 text-mavi" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
