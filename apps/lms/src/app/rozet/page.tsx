import type { Metadata } from "next";
import { Rozet } from "@/components/Rozet";

export const metadata: Metadata = {
  title: "Modül 1 rozeti",
  description: "Modül 1'i bitirenlere paylaşılabilir katılım rozeti.",
  robots: { index: false },
};

export default function RozetPage() {
  return (
    <>
      <section className="kf-desen-sakin rounded-b-[40px] text-beyaz">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-10 lg:px-8 lg:pt-14">
          <span className="inline-block rounded-full bg-lacivert px-3.5 py-1.5 text-sm font-semibold text-sari">Rozet</span>
          <h1 className="mt-5 text-[40px] font-extrabold leading-[1.02] tracking-[-.04em] sm:text-6xl">Modül 1 rozetin</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <Rozet />
      </section>
    </>
  );
}
