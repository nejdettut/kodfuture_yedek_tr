import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Chrome";
import { ALANLAR } from "@/lib/alanlar";

export const metadata: Metadata = {
  title: "Eğitimler",
  description: "Kodfuture eğitim alanları: Python ve Yazılım, Yapay Zekâ, Eğitmen Eğitimleri, Robotik ve STEM.",
  alternates: { canonical: "/egitimler" },
};

export default function Egitimler() {
  return (
    <>
      <PageHero eyebrow="Eğitimler" title="Dört alan, tek yaklaşım: üreterek öğren.">
        <p>Python ve Yazılım şimdi açık. Diğer alanlar hazırlanıyor; açıldıklarında önce sosyal kanallarımızda duyuracağız.</p>
      </PageHero>
      <section className="mx-auto grid max-w-6xl gap-5 px-5 pb-24 md:grid-cols-2">
        {ALANLAR.map((a) => {
          const acik = a.durum === "acik";
          return (
            <Link
              key={a.slug}
              href={a.href}
              className={`flex items-start gap-5 rounded-[24px] p-7 ${acik ? "bg-lacivert text-beyaz" : `${a.ton} hover:ring-2 hover:ring-mavi/40`}`}
            >
              <img src={a.maskot.src} alt="" className="h-28 w-24 shrink-0 object-contain" />
              <span>
                <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${acik ? "bg-sari text-lacivert" : "bg-beyaz text-soluk"}`}>
                  {acik ? "Şimdi açık" : "Yakında"}
                </span>
                <span className="mt-3 block text-2xl font-semibold">{a.ad}</span>
                <span className={`mt-1 block ${acik ? "text-beyaz/70" : "text-soluk"}`}>{a.kisa}</span>
                <span className={`mt-4 block leading-7 ${acik ? "text-beyaz/85" : ""}`}>{a.aciklama}</span>
              </span>
            </Link>
          );
        })}
      </section>
    </>
  );
}
