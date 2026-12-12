/** Videonun konuşma metni: kapalı <details>; metin sunucuda HTML'e yazılır (SEO, erişilebilirlik). */
export function DersMetni({ paragraflar }: { paragraflar: string[] }) {
  return (
    <details className="kf-kart group mt-6 max-w-3xl bg-beyaz">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-lg font-extrabold">Ders metni</span>
          <span className="block text-sm text-soluk">Videonun konuşma metnini oku</span>
        </span>
        <span aria-hidden className="text-2xl font-extrabold transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="max-w-[68ch] space-y-4 border-t-2 border-cizgi px-6 pb-6 pt-5 text-[1.0625rem] leading-8">
        {paragraflar.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </details>
  );
}
