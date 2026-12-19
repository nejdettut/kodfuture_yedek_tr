import Link from "next/link";
import { pythonCourse, videoCount } from "@kodfuture/content";
import { durumRozeti, type AtolyeKursu } from "@/lib/kurslar";

/** Atölye kurs kataloğu kartı. Açık kurs sarı ve geniş; hazırlananlar beyaz. */
export function KursKarti({ k }: { k: AtolyeKursu }) {
  const acik = k.durum === "acik";
  return (
    <Link href={k.href} className={`kf-kart group relative flex min-h-[220px] flex-col overflow-hidden p-6 sm:p-7 ${acik ? "bg-sari md:col-span-2" : "bg-beyaz"}`}>
      <span className="flex items-center gap-2">
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-extrabold ${acik ? "bg-lacivert text-sari" : "bg-zemin text-lacivert"}`}>{k.sira}</span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            acik ? "bg-lacivert text-sari" : k.durum === "planlandi" ? "bg-mavi text-beyaz" : "bg-zemin text-soluk"
          }`}
        >
          {durumRozeti(k)}
        </span>
      </span>
      <h3 className={`mt-4 max-w-[72%] font-extrabold leading-tight tracking-[-.03em] ${acik ? "text-3xl" : "text-xl"}`}>{acik ? pythonCourse.shortTitle : k.ad}</h3>
      <p className={`mt-2 leading-6 ${acik ? "sm:max-w-[62%]" : "max-w-[62%] text-soluk"}`}>{acik ? pythonCourse.summary : k.kisa}</p>
      <p className={`mt-auto pt-5 text-sm font-bold ${acik ? "" : "max-w-[60%]"}`}>
        {acik ? `${pythonCourse.modules.length} modül, ${videoCount()} ders · Modül 1 ücretsiz` : k.durumMetni}
      </p>
      <img
        src={k.maskot}
        alt=""
        loading="lazy"
        decoding="async"
        className={`pointer-events-none absolute -bottom-3 -right-3 w-auto transition group-hover:-translate-y-1 ${acik ? "hidden h-52 sm:block" : "h-28 sm:h-32"}`}
      />
    </Link>
  );
}
