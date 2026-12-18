import { FELSEFE } from "@kodfuture/content";

// Eğitim felsefesi: Öğren → Kodla → Geliştir → Üret (yol haritası, 10.12.2026).
const METIN: Record<(typeof FELSEFE)[number], string> = {
  Öğren: "Her konu kısa bir video dersle başlar. Kod ekranda, seninle birlikte satır satır yazılır.",
  Kodla: "Aynı kodu ders sayfasında ya da Colab defterinde kendin çalıştırırsın. Kurulum yok.",
  Geliştir: "Modül sonu çalışmaları ve ödevlerle öğrendiğini genişletir, kendi çözümünü kurarsın.",
  Üret: "Her modül, öğrendiklerini birleştiren gerçek hayattan bir proje veya uygulamayla biter.",
};
const TON = ["bg-sari text-lacivert", "bg-mavi text-beyaz", "bg-beyaz text-lacivert", "bg-sari text-lacivert"];

export function Felsefe({ baslik = "Öğren, kodla, geliştir, üret." }: { baslik?: string }) {
  return (
    <section className="px-3 sm:px-5">
      <div className="mx-auto max-w-[1240px] rounded-[40px] bg-lacivert px-5 py-16 text-beyaz sm:px-10 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-wider text-sari">Eğitim felsefemiz</p>
          <h2 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-[-.04em] sm:text-[56px] sm:leading-[1.02]">{baslik}</h2>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FELSEFE.map((ad, i) => (
              <li key={ad} className={`relative rounded-[28px] p-7 ${TON[i]}`}>
                <span className="text-5xl font-extrabold tracking-[-.05em] opacity-90">{i + 1}</span>
                <h3 className="mt-3 text-2xl font-extrabold">{ad}</h3>
                <p className="mt-2 leading-7">{METIN[ad]}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
