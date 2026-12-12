import type { Metadata } from "next";
import { PageHero } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "Gizlilik",
  description: "Kodfuture web sitesinde kişisel verilerin işlenmesi hakkında aydınlatma metni.",
  alternates: { canonical: "/gizlilik" },
};

// Nejdet 12.12.2026'da yayımlanmasını onayladı; 13.12.2026'da Resend bildirim paragrafını onayladı. Kayıt ve ödeme sistemi açıldığında güncellenecek (PLAN_FAZ1 §3.1).
export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Gizlilik" title="Gizlilik ve kişisel veriler" />
      <section className="mx-auto max-w-3xl space-y-5 px-6 pb-20 pt-14 text-lg leading-8 lg:px-10">
        <h2 className="text-2xl font-extrabold">Veri sorumlusu</h2>
        <p>
          Bu sitede kişisel verilerin işlenmesinden 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında Kodfuture adına Nejdet Tut sorumludur.
          İletişim: <a href="mailto:info@kodfuture.com" className="font-semibold text-mavi underline">info@kodfuture.com</a>
        </p>

        <h2 className="pt-4 text-2xl font-extrabold">Hangi bilgileri, neden alıyoruz?</h2>
        <p>Bu sitede üyelik ve ödeme bulunmuyor. Yalnızca iki durumda senden bilgi alıyoruz ve ikisi de isteğe bağlı:</p>
        <ul className="list-disc space-y-3 pl-6">
          <li>
            <b>&quot;Açılınca haber al&quot; formu:</b> E-posta adresin ve ilgilendiğin eğitim alanı. Yalnızca o eğitim açıldığında sana duyuru göndermek için
            kullanılır; başka amaçla kullanılmaz, kimseyle paylaşılmaz ve satılmaz. Formu göndermeden önce verdiğin onaya (açık rıza) dayanır.
          </li>
          <li>
            <b>Ders sonu geri bildirimi:</b> Verdiğin puan, yazdığın görüş ve istersen adın. Dersleri geliştirmek için kullanılır. Görüşün yalnızca
            &quot;paylaşılabilir&quot; kutusunu işaretlersen ve eğitmenin onayıyla, adının baş harfleriyle sitede yayımlanabilir.
          </li>
        </ul>

        <h2 className="pt-4 text-2xl font-extrabold">Nerede ve ne kadar saklanıyor?</h2>
        <p>
          Bu bilgiler Avrupa Birliği&apos;ndeki (Almanya, Frankfurt) Supabase sunucularında saklanır; bu nedenle yurt dışına aktarılmış olur. Formu gönderirken
          verdiğin onay bu aktarımı da kapsar. E-posta adresin ilgili eğitim duyurusu yapılana ya da sen silinmesini isteyene kadar, geri bildirimler ise
          dersler yayında olduğu sürece saklanır.
        </p>
        <p>
          Formu gönderdiğinde, kaydından haberdar olabilmemiz için e-posta adresin, seçtiğin alan ve (geri bildirimde) yazdığın bilgiler, bildirim e-postası
          göndermek amacıyla Amerika Birleşik Devletleri&apos;nde bulunan Resend e-posta hizmeti üzerinden yalnızca Kodfuture yöneticisine iletilir; bu
          hizmet bilgilerini başka bir amaçla kullanmaz ve verdiğin onay bu yurt dışı aktarımı da kapsar.
        </p>
        <p>Atölyedeki ders ilerlemen ve rozet bilgilerin yalnızca kendi tarayıcında saklanır; bize gönderilmez.</p>

        <h2 className="pt-4 text-2xl font-extrabold">Haklarını nasıl kullanırsın?</h2>
        <p>
          KVKK&apos;nın 11. maddesi uyarınca verilerinin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme ve onayını geri alma
          hakların var. Bunun için <a href="mailto:info@kodfuture.com" className="font-semibold text-mavi underline">info@kodfuture.com</a> adresine,
          sosyal medya hesaplarımıza ya da www.nejdettut.com üzerinden yazman yeterli; talebin en geç 30 gün içinde sonuçlandırılır.
        </p>

        <h2 className="pt-4 text-2xl font-extrabold">Çerezler ve videolar</h2>
        <p>Sitede reklam veya takip amaçlı çerez kullanılmıyor. Yazı tipleri kendi sunucumuzdan yüklenir.</p>
        <p>
          Ders videoları YouTube&apos;un gizlilik odaklı <code className="rounded bg-beyaz px-1.5 py-0.5 font-mono text-base">youtube-nocookie.com</code> oynatıcısıyla gösterilir. Bir videoyu oynattığında YouTube&apos;un kendi gizlilik koşulları geçerlidir.
        </p>

        <p className="kf-kart bg-sari-zemin p-5 text-base">
          Son güncelleme: 13 Aralık 2026. Kayıt ve ödeme sistemi açıldığında bu metin güncellenecek; mesafeli satış sözleşmesi ve iade koşulları ayrıca
          yayımlanacaktır.
        </p>
      </section>
    </>
  );
}
