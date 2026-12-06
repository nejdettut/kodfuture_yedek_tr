import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
      <img src="/maskot/robot-07.webp" alt="" className="h-44 w-auto" />
      <p className="mt-6 text-sm font-semibold text-mavi">Sayfa bulunamadı (404)</p>
      <h1 className="mt-2 text-4xl font-bold tracking-[-.03em]">Bu sayfa bulunamadı.</h1>
      <p className="mt-3 text-soluk">Adres değişmiş olabilir. Ana sayfadan devam edebilirsin.</p>
      <Link href="/" className="mt-8 rounded-xl bg-mavi px-6 py-3.5 font-semibold text-beyaz hover:bg-mavi-koyu">
        Ana sayfa
      </Link>
    </section>
  );
}
