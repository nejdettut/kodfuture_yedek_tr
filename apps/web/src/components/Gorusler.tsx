import { gorusler, type Gorus } from "@kodfuture/content";

const BASLIK: Record<Gorus["tur"], { ust: string; baslik: string; not: string }> = {
  kodfuture: { ust: "Öğrenciler", baslik: "Öğrencilerimiz ne diyor?", not: "Görüşler, sahiplerinin izniyle yayımlanmıştır." },
  onceki: {
    ust: "Önceki eğitimler",
    baslik: "Daha önceki eğitimlerimden görüşler",
    not: "Bu görüşler eğitmenin Kodfuture öncesinde farklı kurumlarda verdiği eğitimlerden, sahiplerinin izniyle alınmıştır.",
  },
};

/** İzinli görüş yoksa hiçbir şey göstermez. */
export function Gorusler({ tur, className = "" }: { tur: Gorus["tur"]; className?: string }) {
  const liste = gorusler(tur);
  if (liste.length === 0) return null;
  const b = BASLIK[tur];
  return (
    <section className={className} aria-labelledby={`gorus-${tur}`}>
      <p className="text-xs font-bold uppercase tracking-[.2em] text-mavi">{b.ust}</p>
      <h2 id={`gorus-${tur}`} className="mt-3 text-3xl font-extrabold sm:text-4xl">
        {b.baslik}
      </h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {liste.map((g) => (
          <li key={g.ad + g.metin.slice(0, 20)}>
            <figure className="flex h-full flex-col rounded-3xl border border-cizgi bg-beyaz p-6">
              <blockquote className="flex-1 leading-7">“{g.metin}”</blockquote>
              <figcaption className="mt-5 border-t border-cizgi pt-4 text-sm">
                <span className="block font-bold">{g.ad}</span>
                <span className="block text-soluk">{g.unvan}</span>
                <span className="mt-1 block text-xs text-soluk">
                  {g.baglam}
                  {g.kaynak ? (
                    <>
                      {" · "}
                      <a href={g.kaynak} target="_blank" rel="noopener" className="text-mavi hover:underline">
                        kaynak ↗
                      </a>
                    </>
                  ) : null}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-soluk">{b.not}</p>
    </section>
  );
}
