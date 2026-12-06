import { gorusler, type Gorus } from "@kodfuture/content";
import { GorusSeridi } from "./GorusSeridi";

const BASLIK: Record<Gorus["tur"], { baslik: string; not: string }> = {
  kodfuture: { baslik: "Öğrencilerimiz ne diyor?", not: "Görüşler, sahiplerinin izniyle yayımlanmıştır." },
  onceki: {
    baslik: "Önceki eğitimlerimden görüşler",
    not: "Bu görüşler, Nejdet Tut'un Kodfuture öncesinde ders verdiği kurslar için Google'da herkese açık olarak yazılmıştır. Metinler değiştirilmemiştir.",
  },
};

/**
 * Görüş şeridi. Gösterilecek görüş yoksa hiçbir şey çizmez.
 * kategoriler: yalnızca bu eğitim türlerindeki görüşler. anasayfa: yalnızca ana sayfaya uygun olanlar.
 */
export function Gorusler({
  tur,
  className = "",
  baslik,
  kategoriler,
  anasayfa = false,
  suzgec = false,
}: {
  tur: Gorus["tur"];
  className?: string;
  baslik?: string;
  kategoriler?: string[];
  anasayfa?: boolean;
  suzgec?: boolean;
}) {
  let liste = gorusler(tur);
  if (anasayfa) liste = liste.filter((g) => g.anasayfa !== false);
  if (kategoriler) liste = liste.filter((g) => kategoriler.includes(g.kategori ?? "Genel"));
  if (liste.length === 0) return null;
  const b = BASLIK[tur];
  return (
    <section className={className} aria-labelledby={`gorus-${tur}`}>
      <h2 id={`gorus-${tur}`} className="text-4xl font-extrabold tracking-[-.04em] sm:text-[56px] sm:leading-[1.02]">
        {baslik ?? b.baslik}
      </h2>
      <div className="mt-8">
        <GorusSeridi liste={liste.map((g) => ({ ad: g.ad, metin: g.metin, kategori: g.kategori, baglam: g.baglam }))} suzgec={suzgec} />
      </div>
      <p className="mt-2 max-w-3xl text-xs leading-5 text-soluk">{b.not}</p>
    </section>
  );
}
