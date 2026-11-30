import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@kodfuture/content";
import { Gorusler } from "@/components/Gorusler";

export const metadata: Metadata = {
  title: "Eğitmen: Nejdet Tut",
  description: "Bilişim Teknolojileri öğretmeni, Python ve yapay zekâ eğitmeni Nejdet Tut.",
  alternates: { canonical: "/egitmen" },
};

const alanlar = ["Python ve veri okuryazarlığı", "Yapay zekâ ve derin öğrenme", "Üretken yapay zekâ araçları", "Robotik kodlama ve Arduino", "Öğretmenlere teknoloji eğitimi"];

export default function Instructor() {
  const i = SITE.instructor;
  return (
    <>
    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[.8fr_1.2fr] lg:px-10 lg:py-24">
      <div className="relative mx-auto w-full max-w-sm">
        <img src="/nejdet-tut.jpg" alt={i.name} width={640} height={640} className="aspect-square w-full rounded-[2rem] object-cover shadow-2xl" />
        <img src="/maskot/robot-01.webp" alt="" className="absolute -bottom-8 -right-8 h-36 w-auto" />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-mavi">Eğitmen</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{i.name}</h1>
        <p className="mt-2 text-lg font-semibold text-soluk">{i.role}</p>
        {i.bio.map((p) => (
          <p key={p} className="mt-6 text-lg leading-8">
            {p}
          </p>
        ))}
        <h2 className="mt-10 text-xl font-bold">Eğitim alanları</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {alanlar.map((a) => (
            <li key={a} className="rounded-full border border-cizgi bg-beyaz px-4 py-2 text-sm font-semibold">
              {a}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/python" className="rounded-full bg-lacivert px-6 py-3 font-bold text-beyaz hover:bg-mavi">
            Python programı
          </Link>
          <a href={SITE.youtubeChannel} target="_blank" rel="noopener" className="rounded-full border border-cizgi bg-beyaz px-6 py-3 font-bold hover:border-mavi">
            YouTube kanalı ↗
          </a>
        </div>
      </div>
    </section>
    <Gorusler tur="onceki" className="mx-auto max-w-7xl px-6 pb-20 lg:px-10" />
    </>
  );
}
