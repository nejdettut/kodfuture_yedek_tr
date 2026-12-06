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
      <section className="mx-auto grid max-w-6xl items-start gap-12 px-5 py-14 lg:grid-cols-[.8fr_1.2fr] lg:py-20">
        <div className="relative mx-auto w-full max-w-sm">
          <img src="/nejdet-tut.jpg" alt={i.name} width={640} height={640} className="aspect-square w-full rounded-[28px] object-cover" />
          <img src="/maskot/robot-09.webp" alt="" className="absolute -bottom-6 -right-6 h-32 w-auto" />
        </div>
        <div>
          <p className="text-sm font-semibold text-mavi">Eğitmen</p>
          <h1 className="mt-2 text-4xl font-bold tracking-[-.04em] sm:text-5xl">{i.name}</h1>
          <p className="mt-2 text-lg text-soluk">{i.role}</p>
          {i.bio.map((p) => (
            <p key={p} className="mt-6 max-w-2xl text-lg leading-8">
              {p}
            </p>
          ))}
          <h2 className="mt-10 text-xl font-semibold">Eğitim verdiği alanlar</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {alanlar.map((a) => (
              <li key={a} className="rounded-full border border-cizgi bg-beyaz px-4 py-2 text-[15px]">
                {a}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/python" className="rounded-xl bg-mavi px-6 py-3.5 font-semibold text-beyaz hover:bg-mavi-koyu">
              Python programını incele
            </Link>
            <a href={SITE.youtubeChannel} target="_blank" rel="noopener" className="rounded-xl border border-cizgi bg-beyaz px-6 py-3.5 font-semibold hover:border-lacivert">
              YouTube kanalı
            </a>
          </div>
        </div>
      </section>
      <Gorusler tur="onceki" className="mx-auto max-w-6xl px-5 pb-20" />
    </>
  );
}
