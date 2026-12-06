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
        <div className="kf-kart mt-10 flex flex-wrap items-center justify-between gap-6 bg-sari p-7 sm:p-9">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold">Kurum eğitimi, atölye veya özel ders mi istiyorsun?</h2>
            <p className="mt-2 leading-7">Eğitmen Nejdet Tut ile kişisel sitesi üzerinden doğrudan iletişime geçebilirsin.</p>
          </div>
          <a href="https://www.nejdettut.com" target="_blank" rel="noopener" className="kf-btn kf-btn-lacivert">
            www.nejdettut.com
          </a>
        </div>
      </section>
    </>
  );
}
