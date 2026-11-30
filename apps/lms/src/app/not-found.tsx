import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-5 py-20 text-center">
      <img src="/maskot/robot-07.webp" alt="" className="h-40 w-auto" />
      <h1 className="mt-6 text-3xl font-extrabold">Bu ders bulunamadı.</h1>
      <p className="mt-3 text-soluk">Adres değişmiş olabilir.</p>
      <Link href="/kurslar/python-giris" className="mt-8 rounded-full bg-lacivert px-6 py-3 font-bold text-beyaz">
        Kurs içeriği
      </Link>
    </section>
  );
}
