import Link from "next/link";
import { freeLessons } from "@kodfuture/content";
import { KursKarti } from "@/components/KursKarti";
import { KURSLAR } from "@/lib/kurslar";
import { IlerlemeCubugu } from "@/components/Ilerleme";

export default function LmsHome() {
  return (
    <>
      <section className="kf-desen-sakin relative overflow-hidden rounded-b-[40px] text-beyaz">
        <div className="mx-auto flex max-w-6xl items-end gap-8 px-5 pb-14 pt-10 lg:px-8 lg:pb-16 lg:pt-14">
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-full bg-lacivert px-3.5 py-1.5 text-sm font-semibold text-sari">Kodfuture Atölye</span>
            <h1 className="mt-5 max-w-2xl text-[40px] font-extrabold leading-[1.02] tracking-[-.04em] sm:text-6xl">Öğrenme yolculuğuna hoş geldin.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-beyaz/90">
              Öğren, kodla, geliştir, üret: videoyu izle, kodu bu sayfada çalıştır, alıştırmaları Colab defterinde tamamla. Python Modül 1 herkese açık.
            </p>
            <Link href={`/kurslar/python-giris/ders/${freeLessons[0].slug}`} className="kf-btn kf-btn-sari mt-8 text-lg">
              İlk derse başla
            </Link>
          </div>
          <img src="/maskot/robot-04.webp" alt="" className="-mb-16 hidden h-72 w-auto shrink-0 md:block" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14 lg:px-8">
        <IlerlemeCubugu />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">Kurslar</h2>
          <Link href="/kurslar" className="text-sm font-bold text-mavi hover:underline">
            Tümünü gör
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {KURSLAR.map((k) => (
            <KursKarti key={k.slug} k={k} />
          ))}
        </div>
        <aside className="kf-kart mt-8 flex flex-wrap items-center justify-between gap-4 bg-beyaz p-6">
          <span>
            <span className="block font-extrabold">Öğrenci paneli</span>
            <span className="mt-1 block text-sm text-soluk">
              Giriş, kurs kayıtları ve ilerleme takibi kayıtlarla birlikte açılacak. Ücretsiz dersler için hesap gerekmez.
            </span>
          </span>
          <Link href="/giris" className="kf-btn kf-btn-beyaz-lacivert kf-btn-kucuk">
            Ayrıntılar
          </Link>
        </aside>
      </section>
    </>
  );
}
