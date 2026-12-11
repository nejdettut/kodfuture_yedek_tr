import Link from "next/link";
import { SITE, isOpenTopic, pythonCourse, videoAcik, yayinTarihi } from "@kodfuture/content";
import { TamamIsareti } from "./Ilerleme";

export function Video({ youtubeVideoId, videoYayin, title }: { youtubeVideoId: string; videoYayin: string; title: string }) {
  if (videoAcik({ youtubeVideoId, videoYayin })) {
    return (
      <div className="kf-kart aspect-video overflow-hidden bg-lacivert">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?rel=0`}
          title={title}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }
  const gelecek = new Date(videoYayin).getTime() > Date.now();
  return (
    <div className="kf-kart relative flex aspect-video flex-col justify-end overflow-hidden bg-lacivert p-7 text-beyaz">
      <img src="/maskot/robot-26.webp" alt="" className="absolute right-6 top-6 h-2/3 w-auto" />
      <span className="relative w-fit rounded-full bg-sari px-3 py-1 text-xs font-bold text-lacivert">{gelecek ? "Video yakında" : "YouTube'da"}</span>
      <span className="relative mt-3 max-w-[60%] text-lg font-bold leading-tight sm:text-2xl">{title}</span>
      <span className="relative mt-2 text-sm text-beyaz/70">
        {gelecek ? `YouTube'da yayın: ${yayinTarihi(videoYayin)}` : <a href={SITE.youtubeChannel} target="_blank" rel="noopener" className="underline">YouTube kanalında izle</a>}
      </span>
    </div>
  );
}

export function Sidebar({ current }: { current?: string }) {
  return (
    <nav aria-label="Kurs içeriği" className="space-y-5 text-sm">
      {pythonCourse.modules.map((m) => {
        const acik = m.free || m.topics.some((t) => t.slug === current || isOpenTopic(t.slug));
        return (
          <details key={m.slug} open={acik} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-bold [&::-webkit-details-marker]:hidden">
              <span>{m.title}</span>
              {!m.free ? <span className="rounded-full bg-lacivert px-2 py-0.5 text-[11px] font-bold text-beyaz">Yakında</span> : null}
            </summary>
            <ol className="mt-2 space-y-0.5 border-l-2 border-mavi/30 pl-3">
              {m.topics.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/kurslar/python-giris/ders/${t.slug}`}
                    aria-current={t.slug === current ? "page" : undefined}
                    className={`block rounded-lg px-2 py-1.5 leading-snug ${t.slug === current ? "bg-mavi font-semibold text-beyaz" : m.free || isOpenTopic(t.slug) ? "hover:bg-beyaz hover:text-mavi" : "text-soluk hover:bg-beyaz"}`}
                  >
                    {t.title}
                    {!m.free && isOpenTopic(t.slug) ? <span className="ml-1.5 rounded-full bg-sari px-1.5 py-0.5 align-middle text-[10px] font-bold text-lacivert">Ücretsiz</span> : null}
                    <TamamIsareti slug={t.slug} />
                  </Link>
                </li>
              ))}
            </ol>
          </details>
        );
      })}
    </nav>
  );
}
