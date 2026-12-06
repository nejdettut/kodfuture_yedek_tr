import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SITE } from "@kodfuture/content";
import { ALANLAR, getAlan } from "@/lib/alanlar";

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
      <div className={`grid items-center gap-10 rounded-[28px] ${a.ton} p-8 sm:p-12 md:grid-cols-[1fr_auto]`}>
        <div>
          <span className="rounded-full bg-beyaz px-3 py-1 text-sm font-semibold text-soluk">Yakında</span>
          <h1 className="mt-5 text-4xl font-bold tracking-[-.03em] sm:text-5xl">{a.ad}</h1>
          <p className="mt-3 text-lg text-soluk">{a.kisa}</p>
          <p className="mt-6 max-w-xl text-lg leading-8">{a.aciklama}</p>
          <p className="mt-2 text-soluk">Kimler için: {a.kitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {whatsapp ? (
              <a href={whatsapp.href} target="_blank" rel="noopener" className="rounded-xl bg-mavi px-5 py-3 font-semibold text-beyaz hover:bg-mavi-koyu">
                Açılınca haber al
              </a>
            ) : null}
            <Link href="/python" className="rounded-xl border border-lacivert/20 bg-beyaz px-5 py-3 font-semibold hover:border-lacivert">
              Şimdilik Python ile başla
            </Link>
          </div>
        </div>
        <img src={a.maskot.src} alt={a.maskot.alt} className="mx-auto h-56 w-auto sm:h-72" />
      </div>

      <h2 className="mt-16 text-2xl font-semibold">Diğer alanlar</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        {ALANLAR.filter((x) => x.slug !== a.slug).map((x) => (
          <li key={x.slug}>
            <Link href={x.href} className="flex items-center gap-3 rounded-2xl border border-cizgi bg-beyaz p-4 hover:border-mavi">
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
