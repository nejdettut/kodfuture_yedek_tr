import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Çevrimdışı",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-5 py-20 text-center">
      <img src="/maskot/robot-07.webp" alt="" className="h-40 w-auto" />
      <h1 className="mt-6 text-3xl font-extrabold">İnternet bağlantın yok gibi.</h1>
      <p className="mt-3 text-soluk">Bağlantını kontrol edip tekrar dene. Dersler çevrimiçi çalışır.</p>
      <a href="/" className="kf-btn kf-btn-mavi mt-8">
        Tekrar dene
      </a>
    </section>
  );
}
