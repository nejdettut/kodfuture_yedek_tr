import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Chrome";
import { Felsefe } from "@/components/Felsefe";
import { ALANLAR, durumRozeti } from "@/lib/alanlar";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "Kodfuture'ın misyonu, vizyonu ve değerleri.",
  alternates: { canonical: "/hakkimizda" },
  openGraph: { siteName: "Kodfuture", locale: "tr_TR", type: "website", images: [{ url: "/og/hakkimizda.png", width: 1200, height: 630, alt: "Kodfuture Hakkımızda" }] },
};

// Metinler: Kodfuture Strateji ve UX Dönüşüm Raporu (05.12.2026) §2; Nejdet 06.12.2026'da sitede kullanılmasını onayladı.
const degerler = [
  { ad: "Uygulama", metin: "Her konu mümkün olduğunca kod, deney, görev veya projeyle pekiştirilir." },
  { ad: "Erişilebilirlik", metin: "Teknik geçmişi olmayan kişi de ilk adımı atabilir." },
  { ad: "Üretkenlik", metin: "Öğrenmenin çıktısı çalışan kod, proje, portföy veya öğretim materyalidir." },
  { ad: "Şeffaflık", metin: "Seviye, süre, ön koşul, fiyat, kayıt ve teknik gereksinimler açıkça belirtilir." },
  { ad: "Etik ve sorumlu teknoloji", metin: "Yapay zekâ, veri ve dijital araçlar eleştirel ve güvenli biçimde kullanılır." },
  { ad: "Süreklilik", metin: "Öğrenme tek seferlik video tüketimi değil, geri bildirim ve gelişim sürecidir." },
];

const degerRenk = ["bg-sari", "bg-beyaz", "bg-mavi-zemin", "bg-beyaz", "bg-mavi-zemin", "bg-sari"];

export default function About() {
  return (
    <>
      <PageHero eyebrow="Hakkımızda" title="Teknolojiyi kullanan değil, üreten insanlar." maskot="/maskot/robot-20.webp">
        Kodfuture; çocuklardan yetişkinlere kadar farklı yaş ve deneyim seviyelerindeki öğrenenlere yazılım, yapay zekâ, robotik ve dijital üretim alanlarında
        uygulamalı eğitim deneyimleri sunan bir teknoloji eğitim markasıdır.
      </PageHero>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 pt-16 md:grid-cols-2">
        <article className="kf-kart bg-lacivert p-8 text-beyaz sm:p-10">
          <span className="inline-block rounded-full bg-sari px-3 py-1 text-sm font-bold text-lacivert">Misyonumuz</span>
          <p className="mt-6 text-xl font-semibold leading-9 sm:text-2xl sm:leading-10">
            Her yaştan öğrenenin yazılımı, yapay zekâyı ve dijital teknolojileri anlayarak kullanmasını; fikirlerini uygulamalı çalışmalar ve gerçek projelerle ürüne dönüştürmesini
            sağlayan erişilebilir, güvenilir ve üretim odaklı eğitim deneyimleri sunmak.
          </p>
        </article>
        <article className="kf-kart bg-mavi p-8 text-beyaz sm:p-10">
          <span className="inline-block rounded-full bg-lacivert px-3 py-1 text-sm font-bold text-sari">Vizyonumuz</span>
          <p className="mt-6 text-xl font-semibold leading-9 sm:text-2xl sm:leading-10">
            Türkiye&apos;de yazılım, yapay zekâ ve teknoloji eğitiminde; uygulamalı öğrenme yaklaşımı, nitelikli dijital içerikleri ve üreten bireyler yetiştiren topluluğuyla tanınan,
            sürdürülebilir ve ölçeklenebilir bir eğitim markası olmak.
          </p>
        </article>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-16">
        <div className="kf-kart bg-sari p-8 sm:p-12">
          <p className="text-sm font-bold">Sana sözümüz</p>
          <p className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight tracking-[-.03em] sm:text-4xl">
            Kodfuture&apos;da yalnızca izleyip geçmezsin; dener, hata yapar, geliştirir ve kendi ürününü ortaya çıkarırsın.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-4xl font-extrabold tracking-[-.04em] sm:text-[56px] sm:leading-[1.02]">Değerlerimiz</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {degerler.map((d, i) => (
            <li key={d.ad} className={`kf-kart p-7 ${degerRenk[i]}`}>
              <h3 className="text-xl font-extrabold">{d.ad}</h3>
              <p className="mt-2 leading-7">{d.metin}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="pt-16">
        <Felsefe baslik="Öğrenmek yetmez; kodlar, geliştirir ve üretiriz." />
      </div>

      <section className="px-3 py-16 sm:px-5">
        <div className="mx-auto max-w-[1240px] rounded-[40px] bg-mavi px-5 py-14 text-beyaz sm:px-10">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-extrabold tracking-[-.04em] sm:text-5xl">Altı eğitim programı</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ALANLAR.map((a) => (
                <li key={a.slug}>
                  <Link href={a.href} className="block h-full rounded-[24px] bg-beyaz/10 p-6 hover:bg-beyaz/15">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${a.durum === "acik" ? "bg-sari text-lacivert" : "bg-lacivert/40"}`}>
                      {durumRozeti(a)}
                    </span>
                    <span className="mt-3 block text-lg font-extrabold">
                      {a.sira}. {a.ad}
                    </span>
                    <span className="mt-1 block text-sm text-beyaz/75">{a.rol}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/egitmen" className="kf-btn kf-btn-sari">
                Eğitmeni tanı
              </Link>
              <Link href="/iletisim" className="kf-btn kf-btn-beyaz">
                Bize ulaş
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
