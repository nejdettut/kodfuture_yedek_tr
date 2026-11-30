import type { Metadata } from "next";
import { SITE } from "@kodfuture/content";
import { PageHero } from "@/components/Chrome";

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

export default function Faq() {
  return (
    <>
      <PageHero eyebrow="SSS" title="Sıkça sorulan sorular" />
      <section className="mx-auto max-w-4xl px-6 pb-20 lg:px-10">
        <div className="space-y-3">
          {sorular.map(([s, c], i) => (
            <details key={s} className="rounded-3xl border border-cizgi bg-beyaz p-6 open:border-mavi" open={i === 0}>
              <summary className="cursor-pointer list-none text-lg font-bold [&::-webkit-details-marker]:hidden">{s}</summary>
              <p className="mt-3 leading-7 text-soluk">{c}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
