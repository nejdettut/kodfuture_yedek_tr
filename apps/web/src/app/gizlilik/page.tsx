import type { Metadata } from "next";
import { PageHero } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "Gizlilik",
  description: "Kodfuture web sitesinde kişisel veri işlenmesi hakkında bilgi.",
  alternates: { canonical: "/gizlilik" },
  robots: { index: false },
};

// TASLAK: Hukuki inceleme (KVKK aydınlatma metni, çerez politikası) kayıt ve ödeme açılmadan önce tamamlanacak (PLAN_FAZ1 §3.1).
export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Gizlilik" title="Gizlilik hakkında kısa bilgi" />
      <section className="mx-auto max-w-3xl space-y-5 px-6 pb-20 pt-14 text-lg leading-8 lg:px-10">
        <p>Bu sitede şu anda üyelik, form veya ödeme bulunmuyor; senden herhangi bir kişisel veri istemiyor ve saklamıyoruz.</p>
        <p>Sitede reklam veya takip amaçlı çerez kullanılmıyor. Yazı tipleri kendi sunucumuzdan yüklenir.</p>
        <p>
          Ders videoları YouTube&apos;un gizlilik odaklı <code className="rounded bg-beyaz px-1.5 py-0.5 font-mono text-base">youtube-nocookie.com</code> oynatıcısıyla gösterilir. Bir videoyu oynattığında YouTube&apos;un kendi gizlilik koşulları geçerlidir.
        </p>
        <p className="rounded-2xl bg-sari-zemin p-5 text-base text-sari-koyu">
          Kayıt ve ödeme sistemi açılmadan önce KVKK aydınlatma metni, çerez politikası ve mesafeli satış sözleşmesi bu sayfada yayımlanacaktır.
        </p>
      </section>
    </>
  );
}
