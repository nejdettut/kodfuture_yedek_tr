import { SITE, videoAcik, yayinTarihi } from "@kodfuture/content";

/** YouTube videosu: yayın zamanı geçmiş ve kimliği doluysa gömülür; değilse yayın tarihi gösterilir. */
export function Video({ youtubeVideoId, videoYayin, title }: { youtubeVideoId: string; videoYayin: string; title: string }) {
  if (videoAcik({ youtubeVideoId, videoYayin })) {
    return (
      <div className="aspect-video overflow-hidden rounded-3xl bg-lacivert shadow-2xl">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <a
      href={SITE.youtubeChannel}
      target="_blank"
      rel="noopener"
      className="relative flex aspect-video flex-col justify-end overflow-hidden rounded-3xl bg-linear-to-br from-mavi to-lacivert p-7 text-beyaz shadow-2xl ring-1 ring-beyaz/15"
    >
      <img src="/maskot/robot-26.webp" alt="" className="absolute right-6 top-6 h-2/3 w-auto opacity-95" />
      <span className="relative inline-flex w-fit rounded-full bg-sari px-3 py-1 text-xs font-bold text-lacivert">YouTube&apos;da</span>
      <span className="relative mt-3 max-w-[60%] text-xl font-bold leading-tight sm:text-2xl">{title}</span>
      <span className="relative mt-2 text-sm text-beyaz/70">
        {new Date(videoYayin).getTime() > Date.now() ? yayinTarihi(videoYayin) : "YouTube kanalında izle ↗"}
      </span>
    </a>
  );
}
