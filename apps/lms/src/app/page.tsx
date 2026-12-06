import Link from "next/link";
import { freeLessons, pythonCourse, videoCount } from "@kodfuture/content";
import { IlerlemeCubugu } from "@/components/Ilerleme";

export default function LmsHome() {
  return (
    <>
      <section className="kf-desen relative overflow-hidden rounded-b-[40px] text-beyaz">
        <div className="mx-auto flex max-w-6xl items-end gap-8 px-5 pb-14 pt-10 lg:px-8 lg:pb-16 lg:pt-14">
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-full bg-lacivert px-3.5 py-1.5 text-sm font-semibold text-sari">Kodfuture Atölye</span>
            <h1 className="mt-5 max-w-2xl text-[40px] font-extrabold leading-[1.02] tracking-[-.04em] sm:text-6xl">Öğrenme yolculuğuna hoş geldin.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-beyaz/90">
              Videoyu izle, kodu bu sayfada çalıştır, alıştırmaları Colab defterinde tamamla. Modül 1 herkese açık.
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

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-10 md:grid-cols-[1.3fr_.7fr] lg:px-8">
        <Link href="/kurslar/python-giris" className="kf-kart block bg-sari p-8">
          <span className="inline-block rounded-full bg-lacivert px-3 py-1 text-xs font-bold text-sari">Kurs</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-[-.03em]">{pythonCourse.shortTitle}</h2>
          <p className="mt-3 leading-7">{pythonCourse.summary}</p>
          <p className="mt-5 text-sm font-bold">
            {pythonCourse.modules.length} modül, {videoCount()} ders, Modül 1 ücretsiz
          </p>
        </Link>
        <aside className="kf-kart bg-beyaz p-8">
          <h2 className="text-xl font-extrabold">Öğrenci paneli</h2>
          <p className="mt-3 text-sm leading-6 text-soluk">
            Giriş, kurs kayıtları ve ilerleme takibi Modül 2–8 kayıtlarıyla birlikte açılacak. Ücretsiz dersler için hesap gerekmez.
          </p>
          <Link href="/giris" className="mt-5 inline-flex text-sm font-bold text-mavi hover:underline">
            Ayrıntılar
          </Link>
        </aside>
      </section>
    </>
  );
}
