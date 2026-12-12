import type { Metadata } from "next";
import { SITE } from "@kodfuture/content";
import { PageHero } from "@/components/Chrome";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Sıkça Sorulan Sorular",
  description: "Kodfuture Python eğitimi hakkında sık sorulan sorular.",
  alternates: { canonical: "/sss" },
};

const sorular: [string, string][] = [
  ["Hiç kod yazmadım, başlayabilir miyim?", "Evet. Program sıfırdan başlar; ilk derste bilgisayarın bir problemi nasıl çözdüğünü konuşarak ilerliyoruz. Ön bilgi gerekmez."],
  ["Bilgisayarıma bir şey kurmam gerekiyor mu?", "Hayır. Dersler Google Colab'da yapılır; tarayıcı ve bir Gmail hesabı yeterli. Modül 6'dan itibaren VS Code kurulumunu birlikte yapıyoruz."],
  ["Hangi kısmı ücretsiz?", "Modül 1 (Python'a Giriş ve Temeller) tamamen ücretsiz: 8 video ders, Colab defteri, alıştırmalar ve testler. Ayrıca Modül 2–8'in her birinin ilk videosu YouTube'da herkese açık olacak."],
  ["Modül 2–8'e nasıl kayıt olurum?", `Kayıt, fiyat ve başlangıç tarihi kesinleştiğinde duyurulacak. Duyuruyu kaçırmamak için YouTube ve Instagram'da ${SITE.handle} hesabını takip et.`],
  ["Yeni dersler ne zaman yayınlanıyor?", "Uzun ders videoları her Salı ve Cuma 18:00'de YouTube kanalında yayınlanır; ders sayfaları da aynı anda güncellenir."],
  ["Takıldığım yerde nereye sorabilirim?", "Ders videosunun altına YouTube'da yorum olarak yazabilirsin."],
  ["Sertifika var mı?", "Sertifika ve değerlendirme ayrıntıları kayıtlarla birlikte duyurulacak."],
];

const sssLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: sorular.map(([soru, cevap]) => ({
    "@type": "Question",
    name: soru,
    acceptedAnswer: { "@type": "Answer", text: cevap },
  })),
};

export default function Faq() {
  return (
    <>
      <JsonLd data={sssLd} />
      <PageHero eyebrow="SSS" title="Sıkça sorulan sorular" maskot="/maskot/robot-07.webp" />
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-14">
        <div className="max-w-3xl kf-kart divide-y-2 divide-zemin overflow-hidden bg-beyaz">
          {sorular.map(([s, c], i) => (
            <details key={s} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-lg font-semibold hover:bg-zemin [&::-webkit-details-marker]:hidden">
                {s}
                <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true" className="shrink-0 text-soluk transition group-open:rotate-180">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="px-6 pb-6 leading-7 text-soluk">{c}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
