import { SITE_URL } from "@/lib/site";

export default function LmsHome() {
  return (
    <main className="min-h-screen bg-zemin px-6 py-8 sm:px-10">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Resmî SVG logo teslim edilene kadar yalnızca yazılı marka adı. */}
        <a href="/" className="flex items-end gap-2" aria-label="Kodfuture Atölye ana sayfa">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/kodfuture-logo.svg" alt="Kodfuture" width={150} height={32} className="h-10 w-auto" />
          <span className="text-sm font-semibold tracking-normal text-soluk">Atölye</span>
        </a>
        {SITE_URL ? (
          <a href={SITE_URL} className="text-sm font-bold text-mavi hover:underline">
            Ana site ↗
          </a>
        ) : null}
      </header>

      <section className="mx-auto max-w-6xl py-20">
        <div className="rounded-[2rem] bg-lacivert p-8 text-beyaz sm:p-14">
          <span className="rounded-full bg-beyaz/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-sari">Öğrenme alanı</span>
          <h1 className="mt-8 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">Öğrenme yolculuğuna hoş geldin.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-beyaz/70">Kursların, derslerin ve ilerlemen burada bir araya gelecek.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-[1.3fr_.7fr]">
          <article className="rounded-3xl border border-cizgi bg-beyaz p-8">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-mavi">Eğitim kataloğu</p>
            <h2 className="mt-4 text-2xl font-bold">Python&apos;a Giriş</h2>
            <p className="mt-3 leading-7 text-soluk">Python öğrenme yolculuğunun ders ve modül alanı burada sunulacak.</p>
            <span className="mt-6 inline-flex rounded-full bg-sari-zemin px-4 py-2 text-sm font-bold text-sari-koyu">İçerik hazırlık aşamasında</span>
          </article>
          <aside className="rounded-3xl border border-cizgi bg-beyaz p-8">
            <h2 className="text-xl font-bold">Öğrenci paneli</h2>
            <p className="mt-3 text-sm leading-6 text-soluk">Giriş, kurs kayıtları ve ders ilerlemesi sonraki geliştirme adımında bağlanacak.</p>
            <p className="mt-6 rounded-2xl bg-zemin p-4 text-xs leading-5 text-soluk">
              Bu önizleme sürümünde kimlik doğrulama veya öğrenci verisi işlenmez.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
