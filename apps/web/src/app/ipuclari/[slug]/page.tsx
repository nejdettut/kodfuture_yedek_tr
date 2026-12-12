import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE, freeLessons, lessonUrl } from "@kodfuture/content";
import { getYazi, getYazilar } from "@kodfuture/content/yazilar";
import { PageHero } from "@/components/Chrome";
import { JsonLd } from "@/components/JsonLd";
import { tarihTr, yaziHtml } from "@/lib/yazi-md";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getYazilar().map((y) => ({ slug: y.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const y = getYazi(slug);
  if (!y) return {};
  const url = `/ipuclari/${y.slug}`;
  return {
    title: y.baslik,
    description: y.ozet,
    alternates: { canonical: url },
    openGraph: { type: "article", title: y.baslik, description: y.ozet, url, publishedTime: y.tarih, images: ["/og.png"] },
  };
}

export default async function Yazi({ params }: Props) {
  const { slug } = await params;
  const y = getYazi(slug);
  if (!y) notFound();
  const ilkDers = lessonUrl(freeLessons[0].slug);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: y.baslik,
    description: y.ozet,
    datePublished: y.tarih,
    dateModified: y.tarih,
    inLanguage: "tr-TR",
    image: `${SITE.siteUrl}/og.png`,
    mainEntityOfPage: `${SITE.siteUrl}/ipuclari/${y.slug}`,
    keywords: y.etiketler.join(", "),
    author: { "@type": "Person", name: "Nejdet Tut", url: "https://www.nejdettut.com" },
    publisher: { "@type": "Organization", name: "Kodfuture", url: SITE.siteUrl, logo: { "@type": "ImageObject", url: `${SITE.siteUrl}/kodfuture-logo.svg` } },
  };
  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow={<>İpuçları · {y.okumaDk} dk okuma</>} title={y.baslik}>
        <p>
          {tarihTr(y.tarih)} · Nejdet Tut
        </p>
      </PageHero>
      <article className="mx-auto max-w-6xl px-5 pb-10 pt-14">
        <div className="kf-yazi mx-auto max-w-[70ch]" dangerouslySetInnerHTML={{ __html: yaziHtml(y.govde) }} />

        <aside className="kf-kart mx-auto mt-14 max-w-[70ch] bg-sari p-7">
          <p className="text-xl font-bold">Python&apos;u videolu ve alıştırmalı öğren</p>
          <p className="mt-2 leading-7 text-soluk">Modül 1 (Python&apos;a Giriş ve Temeller) ücretsiz: video dersler, tarayıcıda çalışan kod örnekleri, alıştırmalar ve kısa testler.</p>
          <a href={ilkDers} className="kf-btn kf-btn-lacivert mt-5">
            Ücretsiz Modül 1&apos;e başla
          </a>
        </aside>

        <p className="mx-auto mt-8 max-w-[70ch]">
          <Link href="/ipuclari" className="font-semibold text-mavi hover:underline">
            ← Tüm ipuçları
          </Link>
        </p>
      </article>
    </>
  );
}
