import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SITE } from "@kodfuture/content";
import { Gorusler } from "@/components/Gorusler";
import { BeklemeListesi, type Alan } from "@/components/BeklemeListesi";
import { ALANLAR, getAlan } from "@/lib/alanlar";

// Alanla ilgili önceki eğitim görüşleri (yoksa bölüm görünmez).
const ALAN_GORUS: Record<string, { kategoriler: string[]; baslik: string }> = {
  "yapay-zeka": { kategoriler: ["Python + Yapay Zekâ", "Üretken Yapay Zekâ"], baslik: "Yapay zekâ eğitimlerimden görüşler" },
  "robotik-stem": { kategoriler: ["Veli"], baslik: "Velilerden görüşler" },
};

export function generateStaticParams() {
  return ALANLAR.filter((a) => a.durum === "yakinda").map((a) => ({ alan: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ alan: string }> }): Promise<Metadata> {
  const a = getAlan((await params).alan);
  if (!a) return {};
  return { title: a.ad, description: `${a.ad}: ${a.kisa}. Kodfuture'da hazırlanıyor.`, alternates: { canonical: `/egitimler/${a.slug}` } };
}

export default async function AlanSayfasi({ params }: { params: Promise<{ alan: string }> }) {
  const a = getAlan((await params).alan);
  if (!a) notFound();
  if (a.durum === "acik") redirect(a.href);
  const whatsapp = SITE.social.find((s) => s.href.includes("whatsapp"));

  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-14 lg:pt-20">
      <div className={`grid items-center gap-10 kf-kart bg-sari p-8 sm:p-12 md:grid-cols-[1fr_auto]`}>
        <div>
          <span className="rounded-full bg-lacivert px-3 py-1 text-sm font-semibold text-sari">Yakında</span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-[-.04em] sm:text-6xl">{a.ad}</h1>
          <p className="mt-3 text-lg font-semibold">{a.kisa}</p>
          <p className="mt-6 max-w-xl text-lg leading-8">{a.aciklama}</p>
          <p className="mt-2 text-lacivert/75">Kimler için: {a.kitle}</p>
          <h2 className="mt-8 text-xl font-extrabold">Açılınca haber al</h2>
          <div className="mt-3">
            <BeklemeListesi alan={a.slug as Alan} dugme="Haber ver" />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/python" className="kf-btn kf-btn-beyaz-lacivert">
              Şimdilik Python ile başla
            </Link>
            {whatsapp ? (
              <a href={whatsapp.href} target="_blank" rel="noopener" className="kf-btn kf-btn-beyaz-lacivert">
                WhatsApp kanalı
              </a>
            ) : null}
          </div>
        </div>
        <img src={a.maskot.src} alt={a.maskot.alt} className="mx-auto h-56 w-auto sm:h-72" />
      </div>

      {ALAN_GORUS[a.slug] ? (
        <Gorusler tur="onceki" kategoriler={ALAN_GORUS[a.slug].kategoriler} baslik={ALAN_GORUS[a.slug].baslik} className="mt-20 overflow-hidden" />
      ) : null}

      <h2 className="mt-16 text-2xl font-extrabold">Diğer alanlar</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        {ALANLAR.filter((x) => x.slug !== a.slug).map((x) => (
          <li key={x.slug}>
            <Link href={x.href} className="flex items-center gap-3 kf-kart bg-beyaz p-4">
              <img src={x.maskot.src} alt="" className="h-12 w-10 object-contain" />
              <span>
                <span className="block font-semibold">{x.ad}</span>
                <span className="text-sm text-soluk">{x.durum === "acik" ? "Şimdi açık" : "Yakında"}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
