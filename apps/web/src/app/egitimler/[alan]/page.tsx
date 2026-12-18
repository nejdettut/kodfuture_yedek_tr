import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SITE, mufredatDersSayisi } from "@kodfuture/content";
import { Gorusler } from "@/components/Gorusler";
import { BeklemeListesi, type Alan } from "@/components/BeklemeListesi";
import { ALANLAR, durumRozeti, getAlan } from "@/lib/alanlar";

// Programla ilgili önceki eğitim görüşleri (yoksa bölüm görünmez).
const ALAN_GORUS: Record<string, { kategoriler: string[]; baslik: string }> = {
  "yapay-zeka": { kategoriler: ["Python + Yapay Zekâ"], baslik: "Yapay zekâ eğitimlerimden görüşler" },
  "uretken-yapay-zeka": { kategoriler: ["Üretken Yapay Zekâ"], baslik: "Üretken yapay zekâ eğitimlerimden görüşler" },
  "robotik-kodlama": { kategoriler: ["Veli"], baslik: "Velilerden görüşler" },
};

export function generateStaticParams() {
  return ALANLAR.filter((a) => a.durum !== "acik").map((a) => ({ alan: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ alan: string }> }): Promise<Metadata> {
  const a = getAlan((await params).alan);
  if (!a) return {};
  return { title: a.ad, description: `${a.ad}: ${a.kisa}. ${a.durumMetni}.`, alternates: { canonical: `/egitimler/${a.slug}` } };
}

export default async function AlanSayfasi({ params }: { params: Promise<{ alan: string }> }) {
  const a = getAlan((await params).alan);
  if (!a) notFound();
  if (a.durum === "acik") redirect(a.href);
  const whatsapp = SITE.social.find((s) => s.href.includes("whatsapp"));
  const dersSayisi = mufredatDersSayisi(a);

  return (
    <>
      {/* Başlık */}
      <section className="kf-desen-sakin rounded-b-[40px] text-beyaz">
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-5 pb-14 pt-10 md:grid-cols-[1fr_auto] lg:pt-14">
          <div>
            <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
              <span className="rounded-full bg-lacivert px-3.5 py-1.5 text-sari">{a.sira}. program</span>
              <span className={`rounded-full px-3.5 py-1.5 ${a.durum === "planlandi" ? "bg-sari text-lacivert" : "bg-beyaz/15"}`}>{durumRozeti(a)}</span>
            </p>
            <h1 className="mt-5 max-w-3xl text-[38px] font-extrabold leading-[1.04] tracking-[-.04em] sm:text-6xl">{a.ad}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-beyaz/90">{a.aciklama}</p>
            <p className="mt-3 text-sm font-semibold text-beyaz/75">Kimler için: {a.kitle}</p>
          </div>
          <img src={a.maskot.src} alt={a.maskot.alt} className="-mb-14 mx-auto hidden h-60 w-auto md:block lg:-mb-16 lg:h-72" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-14">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          {/* Hedefler ve konular */}
          <div className="space-y-6">
            {a.hedefler.length ? (
              <div className="kf-kart bg-beyaz p-7">
                <h2 className="text-2xl font-extrabold tracking-[-.03em]">Bu programda</h2>
                <ul className="mt-4 space-y-2.5">
                  {a.hedefler.map((h) => (
                    <li key={h} className="flex gap-3 leading-7">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-mavi" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {a.konular.length ? (
              <div className="kf-kart bg-beyaz p-7">
                <h2 className="text-2xl font-extrabold tracking-[-.03em]">Temel konular</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {a.konular.map((k) => (
                    <li key={k} className="rounded-full bg-mavi-zemin px-3.5 py-1.5 text-sm font-semibold text-mavi-derin">
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {!a.hedefler.length && !a.konular.length ? (
              <div className="kf-kart bg-beyaz p-7">
                <h2 className="text-2xl font-extrabold tracking-[-.03em]">Program hazırlanıyor</h2>
                <p className="mt-3 leading-7 text-soluk">Konu başlıkları kesinleşince bu sayfada yayımlanacak.</p>
              </div>
            ) : null}
          </div>

          {/* Haber al */}
          <aside className="kf-kart h-fit bg-sari p-7">
            <h2 className="text-2xl font-extrabold tracking-[-.03em]">Açılınca haber al</h2>
            <p className="mt-2 leading-7">{a.durumMetni}. Kayıtlar açıldığında ilk sana yazalım.</p>
            <div className="mt-5">
              <BeklemeListesi alan={a.slug as Alan} dugme="Haber ver" />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/python" className="kf-btn kf-btn-beyaz-lacivert kf-btn-kucuk">
                Şimdilik Python ile başla
              </Link>
              {whatsapp ? (
                <a href={whatsapp.href} target="_blank" rel="noopener" className="kf-btn kf-btn-beyaz-lacivert kf-btn-kucuk">
                  WhatsApp kanalı
                </a>
              ) : null}
            </div>
          </aside>
        </div>

        {/* Planlanmış müfredat (Rust) */}
        {a.mufredat ? (
          <div className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-extrabold tracking-[-.04em] sm:text-5xl">Müfredat</h2>
                <p className="mt-2 text-lg text-soluk">
                  {a.mufredat.length} modül, {dersSayisi} ders. Başlıklar planlandı; ders içerikleri hazırlanıyor.
                </p>
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {a.mufredat.map((m, i) => (
                <details key={m.slug} className="kf-kart group bg-beyaz p-5 sm:p-6" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lacivert font-extrabold text-sari">{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold leading-6">{m.title.replace(/^Modül \d+ · /, "")}</span>
                      <span className="text-sm text-soluk">{m.topics.length} ders</span>
                    </span>
                    <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true" className="shrink-0 transition group-open:rotate-180">
                      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </summary>
                  <ol className="mt-4 space-y-1.5 border-t-2 border-zemin pt-4 text-[15px]">
                    {m.topics.map((t) => (
                      <li key={t.no} className="flex gap-3 leading-6">
                        <span className="w-7 shrink-0 text-right font-mono text-sm text-soluk">{t.no}</span>
                        <span>{t.title}</span>
                      </li>
                    ))}
                  </ol>
                </details>
              ))}
            </div>
          </div>
        ) : null}

        {a.projeler ? (
          <div className="kf-kart mt-10 bg-lacivert p-7 text-beyaz sm:p-10">
            <h2 className="text-2xl font-extrabold tracking-[-.03em] sm:text-3xl">Eğitim sonunda geliştireceğin projeler</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {a.projeler.map((p) => (
                <li key={p} className="rounded-2xl bg-beyaz/10 p-4 leading-7">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        {ALAN_GORUS[a.slug] ? (
          <Gorusler tur="onceki" kategoriler={ALAN_GORUS[a.slug].kategoriler} baslik={ALAN_GORUS[a.slug].baslik} className="mt-20 overflow-hidden" />
        ) : null}

        <h2 className="mt-16 text-2xl font-extrabold">Diğer programlar</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ALANLAR.filter((x) => x.slug !== a.slug).map((x) => (
            <li key={x.slug}>
              <Link href={x.href} className="kf-kart flex items-center gap-3 bg-beyaz p-4">
                <img src={x.maskot.src} alt="" loading="lazy" decoding="async" className="h-12 w-10 object-contain" />
                <span>
                  <span className="block font-semibold">
                    {x.sira}. {x.kisaAd}
                  </span>
                  <span className="text-sm text-soluk">{durumRozeti(x)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
