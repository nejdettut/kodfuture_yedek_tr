import Link from "next/link";
import { freeLessons, pythonCourse, videoCount } from "@kodfuture/content";

export default function LmsHome() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-lacivert p-8 text-beyaz sm:p-14">
        <img src="/maskot/robot-04.webp" alt="" className="absolute -bottom-4 right-4 hidden h-60 w-auto md:block" />
        <span className="rounded-full bg-beyaz/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-sari">Kodfuture Atölye</span>
        <h1 className="mt-8 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">Öğrenme yolculuğuna hoş geldin.</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-beyaz/75">
          Videoyu izle, kodu bu sayfada çalıştır, alıştırmaları Colab defterinde tamamla. Modül 1 herkese açık.
        </p>
        <Link href={`/kurslar/python-giris/ders/${freeLessons[0].slug}`} className="mt-8 inline-flex rounded-full bg-sari px-7 py-4 font-bold text-lacivert hover:brightness-95">
          İlk derse başla ↗
        </Link>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-[1.3fr_.7fr]">
        <Link href="/kurslar/python-giris" className="rounded-3xl border border-cizgi bg-beyaz p-8 hover:border-mavi">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-mavi">Kurs</p>
          <h2 className="mt-4 text-2xl font-bold">{pythonCourse.shortTitle}</h2>
          <p className="mt-3 leading-7 text-soluk">{pythonCourse.summary}</p>
          <p className="mt-5 text-sm font-semibold">
            {pythonCourse.modules.length} modül · {videoCount()} ders · Modül 1 ücretsiz
          </p>
        </Link>
        <aside className="rounded-3xl border border-cizgi bg-beyaz p-8">
          <h2 className="text-xl font-bold">Öğrenci paneli</h2>
          <p className="mt-3 text-sm leading-6 text-soluk">
            Giriş, kurs kayıtları ve ilerleme takibi Modül 2–8 kayıtlarıyla birlikte açılacak. Ücretsiz dersler için hesap gerekmez.
          </p>
          <Link href="/giris" className="mt-5 inline-flex text-sm font-bold text-mavi hover:underline">
            Ayrıntılar →
          </Link>
        </aside>
      </div>
    </section>
  );
}
