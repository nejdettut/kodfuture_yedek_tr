import { LMS_URL } from "@/lib/site";

const steps = [
  ["01", "Kodlama", "Temel programlama becerilerini adım adım geliştir."],
  ["02", "Yapay zekâ", "Yeni nesil araçları anlayarak ve üreterek kullan."],
  ["03", "Uygulama", "Öğrendiklerini gerçek projelere dönüştür."],
] as const;

const navLinks = [
  { href: "#yaklasim", label: "Yaklaşımımız" },
  { href: "#egitimler", label: "Eğitimler" },
];

// Resmî SVG logo marka kılavuzundan teslim edilene kadar yalnızca yazılı marka adı kullanılır
// (sembol/nokta eklenmez). Teslimde bu bileşen resmî SVG ile değiştirilecek.
function Wordmark() {
  return (
    <a href="/" className="block" aria-label="Kodfuture ana sayfa">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/kodfuture-logo.svg" alt="Kodfuture" width={160} height={34} className="h-10 w-auto sm:h-12" />
    </a>
  );
}

function StudentLink({ className = "" }: { className?: string }) {
  if (LMS_URL) {
    return (
      <a href={LMS_URL} className={className}>
        Öğrenci girişi ↗
      </a>
    );
  }
  return (
    <span className={`${className} cursor-default text-soluk`}>
      Öğrenci girişi <span className="text-xs">(yakında)</span>
    </span>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-zemin">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Wordmark />
        <nav className="hidden gap-8 text-sm font-semibold md:flex" aria-label="Ana menü">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-mavi">
              {l.label}
            </a>
          ))}
          <StudentLink className="hover:text-mavi" />
        </nav>
        <div className="flex items-center gap-3">
          <a href="#egitimler" className="group hidden rounded-full bg-lacivert px-5 py-3 text-sm font-bold text-beyaz hover:bg-mavi sm:inline-flex">
            Keşfet <span className="ml-1 text-sari group-hover:text-beyaz" aria-hidden="true">↗</span>
          </a>
          <details className="relative md:hidden">
            <summary className="list-none rounded-full border border-cizgi bg-beyaz px-4 py-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
              Menü <span aria-hidden="true">☰</span>
            </summary>
            <nav className="absolute right-0 z-10 mt-2 flex w-56 flex-col gap-1 rounded-2xl border border-cizgi bg-beyaz p-3 text-sm font-semibold shadow-xl" aria-label="Mobil menü">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="rounded-xl px-3 py-2 hover:bg-zemin">
                  {l.label}
                </a>
              ))}
              <StudentLink className="rounded-xl px-3 py-2 hover:bg-zemin" />
            </nav>
          </details>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-16 lg:grid-cols-2 lg:items-center lg:px-10 lg:pt-24">
        <div>
          <div className="mb-7 inline-flex rounded-full border border-cizgi bg-beyaz px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-mavi">
            Python · Yapay zekâ · Bilişim
          </div>
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.04] tracking-[-.045em] sm:text-6xl lg:text-7xl">
            Gelecek <span className="text-mavi">bugünden</span> başlar.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-soluk">
            Teknolojiyi yalnızca tüketme. Kodlamayı öğren, yapay zekâyı keşfet ve kendi fikirlerini çalışan projelere dönüştür.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#egitimler" className="rounded-full bg-sari px-7 py-4 font-bold text-lacivert hover:brightness-95">
              Eğitimleri keşfet ↗
            </a>
            <a href="#yaklasim" className="rounded-full border border-cizgi bg-beyaz px-7 py-4 font-bold hover:border-mavi">
              Nasıl öğreniyoruz?
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-5 rounded-[3rem] bg-mavi/10 blur-2xl" aria-hidden="true" />
          <div className="relative rounded-[2rem] bg-lacivert p-7 text-beyaz shadow-2xl sm:p-10">
            <div className="flex justify-between border-b border-beyaz/10 pb-5">
              <span className="text-xs text-beyaz/40" aria-hidden="true">● ● ●</span>
              <span className="font-mono text-xs text-beyaz/50">gelecek.py</span>
            </div>
            <figure className="m-0 py-10 font-mono text-sm leading-8 sm:text-base" aria-label="Örnek Python kodu">
              <p className="text-mavi-acik"># fikirlerini gerçeğe dönüştür</p>
              <p>
                gelecek = <span className="text-sari">"senin ellerinde"</span>
              </p>
              <p>
                <span className="text-mavi-acik">while</span> merak:
              </p>
              <p className="pl-6">öğren()</p>
              <p className="pl-6">üret()</p>
              <p className="pl-6">paylaş()</p>
              <p className="mt-6 text-sari">▶ Program başarıyla çalıştı.</p>
            </figure>
            <div className="flex items-center justify-between rounded-2xl bg-beyaz/10 p-4 text-sm text-beyaz/75">
              <span>Sıradaki adım senin.</span>
              <b className="text-xl text-sari" aria-hidden="true">{"{ }"}</b>
            </div>
          </div>
        </div>
      </section>

      <section id="yaklasim" className="bg-beyaz py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-mavi">Kodfuture yaklaşımı</p>
          <div className="mt-4 grid gap-8 md:grid-cols-2 md:items-end">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Bilgiyi beceriye, fikri projeye dönüştür.</h2>
            <p className="text-lg leading-8 text-soluk">
              Öğrenme sürecini anlaşılır adımlara böler; deneyerek, yanılarak ve yeniden üreterek ilerlemeyi merkeze alırız.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {steps.map(([n, t, d]) => (
              <article key={n} className="rounded-3xl border border-cizgi bg-zemin p-7">
                <span className="font-mono text-sm font-bold text-mavi">{n} /</span>
                <h3 className="mt-8 text-2xl font-bold">{t}</h3>
                <p className="mt-3 leading-7 text-soluk">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="egitimler" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="rounded-[2rem] bg-lacivert p-8 text-beyaz sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-sari">İlk öğrenme yolculuğu</p>
          <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl">Python ile üretmeye başla.</h2>
          <p className="mt-4 max-w-2xl leading-7 text-beyaz/70">
            Temel programlama kavramlarından kendi küçük projelerine uzanan öğrenme yolculuğu üzerinde çalışıyoruz.
          </p>
          <p className="mt-8 border-t border-beyaz/15 pt-5 text-xs text-beyaz/55">
            Eğitim süresi, fiyatı ve açılış tarihi kesinleştiğinde duyurulacaktır.
          </p>
        </div>
      </section>

      <footer className="border-t border-cizgi bg-beyaz px-6 py-8 text-center text-sm text-soluk">
        Kodfuture · Gelecek bugünden başlar. · © {new Date().getFullYear()}
      </footer>
    </main>
  );
}
