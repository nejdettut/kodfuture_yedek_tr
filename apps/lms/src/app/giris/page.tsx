import type { Metadata } from "next";
import Link from "next/link";
import { SITE, freeLessons } from "@kodfuture/content";

export const metadata: Metadata = { title: "Öğrenci girişi", robots: { index: false } };

// Kimlik doğrulama Kodfuture Supabase projesi kurulunca bağlanır (PLAN_FAZ1 §2.2). Bu sayfa veri toplamaz.
export default function Login() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-5 py-16 text-center">
      <img src="/maskot/robot-20.webp" alt="" className="h-40 w-auto" />
      <h1 className="mt-6 text-3xl font-extrabold">Öğrenci girişi yakında</h1>
      <p className="mt-4 leading-7 text-soluk">
        Hesap, kurs kaydı ve ilerleme takibi Modül 2–8 kayıtlarıyla birlikte açılacak. Ücretsiz Modül 1 derslerini hesap açmadan hemen izleyebilirsin.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={`/kurslar/python-giris/ders/${freeLessons[0].slug}`} className="rounded-full bg-sari px-6 py-3 font-bold text-lacivert">
          Ücretsiz derslere git ↗
        </Link>
        <a href={SITE.youtubeChannel} target="_blank" rel="noopener" className="rounded-full border border-cizgi bg-beyaz px-6 py-3 font-bold hover:border-mavi">
          Duyurular: {SITE.handle}
        </a>
      </div>
    </section>
  );
}
