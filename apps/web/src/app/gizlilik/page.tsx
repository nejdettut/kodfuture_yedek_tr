import type { Metadata } from "next";
import { PageHero } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "Gizlilik",
  description: "Kodfuture web sitesinde kişisel veri işlenmesi hakkında bilgi.",
  alternates: { canonical: "/gizlilik" },
  robots: { index: false },
};

// TASLAK (06.12: form ve geri bildirim eklendi, yalnızca test sitesi; kodfuture.com'a taşımadan önce Nejdet onayı): Hukuki inceleme (KVKK aydınlatma metni, çerez politikası) kayıt ve ödeme açılmadan önce tamamlanacak (PLAN_FAZ1 §3.1).
export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Gizlilik" title="Gizlilik hakkında kısa bilgi" />
      <section className="mx-auto max-w-3xl space-y-5 px-6 pb-20 pt-14 text-lg leading-8 lg:px-10">
        <p>Bu sitede üyelik ve ödeme bulunmuyor. Yalnızca iki durumda senden bilgi alıyoruz ve ikisi de isteğe bağlı:</p>
        <ul className="list-disc space-y-3 pl-6">
          <li>
            <b>&quot;Açılınca haber al&quot; formu:</b> E-posta adresin ve ilgilendiğin eğitim alanı. Yalnızca o eğitim açıldığında sana duyuru göndermek için
            kullanılır; başka amaçla kullanılmaz, kimseyle paylaşılmaz ve satılmaz.
          </li>
          <li>
            <b>Ders sonu geri bildirimi:</b> Verdiğin puan, yazdığın görüş ve istersen adın. Dersleri geliştirmek için kullanılır. Görüşün yalnızca
            &quot;paylaşılabilir&quot; kutusunu işaretlersen ve eğitmenin onayıyla, adının baş harfleriyle sitede yayımlanabilir.
          </li>
        </ul>
        <p>
          Bu bilgiler Avrupa Birliği&apos;ndeki (Frankfurt) Supabase sunucularında saklanır. Kaydının silinmesini istersen sosyal medya hesaplarımızdan
          ya da www.nejdettut.com üzerinden yazman yeterli; en geç 30 gün içinde silinir.
        </p>
        <p>Atölyedeki ders ilerlemen ve rozet bilgilerin yalnızca kendi tarayıcında saklanır; bize gönderilmez.</p>
        <p>Sitede reklam veya takip amaçlı çerez kullanılmıyor. Yazı tipleri kendi sunucumuzdan yüklenir.</p>
        <p>
          Ders videoları YouTube&apos;un gizlilik odaklı <code className="rounded bg-beyaz px-1.5 py-0.5 font-mono text-base">youtube-nocookie.com</code> oynatıcısıyla gösterilir. Bir videoyu oynattığında YouTube&apos;un kendi gizlilik koşulları geçerlidir.
        </p>
        <p className="rounded-2xl bg-sari-zemin p-5 text-base text-sari-koyu">
          Bu metin taslaktır. Kayıt ve ödeme sistemi açılmadan önce tam KVKK aydınlatma metni, çerez politikası ve mesafeli satış sözleşmesi bu sayfada yayımlanacaktır.
        </p>
      </section>
    </>
  );
}
