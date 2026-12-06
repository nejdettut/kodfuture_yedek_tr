import type { Metadata } from "next";
import { SITE } from "@kodfuture/content";
import { PageHero, SocialCards } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Kodfuture ile iletişim ve sosyal medya hesapları.",
  alternates: { canonical: "/iletisim" },
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="İletişim" title="Bize ulaş" maskot="/maskot/robot-10.webp">
        <p>
          Sorularını, iş birliği ve kurum eğitimi taleplerini sosyal medya hesaplarımızdan iletebilirsin. Ders içeriğiyle ilgili sorular için ilgili YouTube videosunun altına yorum bırakman en hızlı yol.
        </p>
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-14">
        <SocialCards />
        <p className="mt-6 text-sm text-soluk">
          Tüm platformlarda kullanıcı adımız: <b className="text-lacivert">{SITE.handle}</b>
        </p>
      </section>
    </>
  );
}
