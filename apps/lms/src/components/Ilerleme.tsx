"use client";

import Link from "next/link";
import { pythonCourse } from "@kodfuture/content";
import { useIlerleme } from "@/lib/ilerleme";

const MODUL1 = pythonCourse.modules[0].topics.map((t) => t.slug);

/** Modül 1 ilerleme çubuğu; tamamlanınca rozet bağlantısı. */
export function IlerlemeCubugu({ koyu = false }: { koyu?: boolean }) {
  const { tamam, hazir } = useIlerleme();
  const n = MODUL1.filter((s) => tamam.includes(s)).length;
  const yuzde = Math.round((n / MODUL1.length) * 100);
  const bitti = n === MODUL1.length;
  return (
    <div className={`kf-kart p-6 ${koyu ? "bg-lacivert text-beyaz" : "bg-beyaz"}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-extrabold">Modül 1 ilerlemen</p>
        <p className={`text-sm font-semibold ${koyu ? "text-beyaz/75" : "text-soluk"}`}>
          {hazir ? `${n} / ${MODUL1.length} ders, %${yuzde}` : " "}
        </p>
      </div>
      <div className={`mt-3 h-4 overflow-hidden rounded-full ${koyu ? "bg-beyaz/15" : "bg-zemin"}`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={yuzde} aria-label="Modül 1 ilerlemesi">
        <div className="h-full rounded-full bg-sari transition-[width] duration-500" style={{ width: `${yuzde}%` }} />
      </div>
      {bitti ? (
        <Link href="/rozet" className="kf-btn kf-btn-sari kf-btn-kucuk mt-4">
          Modül 1 tamam! Rozetini al
        </Link>
      ) : (
        <p className={`mt-3 text-sm ${koyu ? "text-beyaz/75" : "text-soluk"}`}>
          Her dersin sonunda &quot;Dersi tamamladım&quot;a bas. İlerlemen yalnızca bu tarayıcıda saklanır.
        </p>
      )}
    </div>
  );
}

/** Kenar çubuğundaki ders adının yanında küçük tamamlandı işareti. */
export function TamamIsareti({ slug }: { slug: string }) {
  const { tamam } = useIlerleme();
  if (!tamam.includes(slug)) return null;
  return (
    <span className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-sari align-middle text-lacivert" aria-label="tamamlandı">
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
        <path d="m2.5 6.2 2.2 2.2 4.8-4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
