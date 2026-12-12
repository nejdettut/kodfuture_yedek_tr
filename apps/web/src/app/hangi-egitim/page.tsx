import type { Metadata } from "next";
import { PageHero } from "@/components/Chrome";
import { HangiEgitim } from "@/components/HangiEgitim";

export const metadata: Metadata = {
  title: "Hangi eğitim bana uygun?",
  description: "Üç soruda sana en uygun Kodfuture eğitim yolunu bul.",
  alternates: { canonical: "/hangi-egitim" },
  openGraph: { siteName: "Kodfuture", locale: "tr_TR", type: "website", images: [{ url: "/og/hangi-egitim.png", width: 1200, height: 630, alt: "Hangi eğitim bana uygun? Kodfuture testi" }] },
};

export default function QuizPage() {
  return (
    <>
      <PageHero eyebrow="3 soru, 30 saniye" title="Hangi eğitim bana uygun?" maskot="/maskot/robot-04.webp">
        Kendini ve hedefini seç, sana en uygun öğrenme yolunu önerelim.
      </PageHero>
      <section className="mx-auto max-w-4xl px-5 pb-24 pt-14">
        <HangiEgitim />
      </section>
    </>
  );
}
