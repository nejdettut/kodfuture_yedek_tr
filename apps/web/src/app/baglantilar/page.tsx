import type { Metadata } from "next";
import Link from "next/link";
import { SITE, freeLessons, lessonUrl } from "@kodfuture/content";

export const metadata: Metadata = {
  title: "Bağlantılar",
  description: "Kodfuture bağlantıları: ücretsiz Python dersleri, YouTube, Instagram ve WhatsApp kanalı.",
  alternates: { canonical: "/baglantilar" },
};

// Instagram profilindeki "link" için tek sayfa (kodfuture.com/baglantilar).
export default function Links() {
  const items = [
    { href: lessonUrl(freeLessons[0].slug), title: "Ücretsiz Python dersleri", sub: `Modül 1 · ${freeLessons.length} ders + Colab defteri`, primary: true },
    { href: "/python", title: "Python Eğitim Programı", sub: "Müfredat ve modüller" },
    { href: "/egitimler", title: "Eğitim alanları", sub: "Python, Yapay Zekâ, Eğitmen Eğitimleri, Robotik ve STEM" },
    ...SITE.social.map((s) => ({ href: s.href, title: s.name, sub: s.label })),
    { href: SITE.lmsUrl, title: "Kodfuture Atölye", sub: "Ders alanı" },
  ];
  return (
    <section className="mx-auto flex max-w-md flex-col items-center px-6 py-14 text-center">
      <img src="/maskot/robot-09.webp" alt="Kodfuture maskotu" className="h-36 w-auto" />
      <h1 className="mt-4 text-2xl font-bold">Kodfuture</h1>
      <p className="mt-1 text-sm text-soluk">
        {SITE.handle} · {SITE.slogan}
      </p>
      <ul className="mt-8 w-full space-y-3">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              {...(i.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
              className={`block rounded-xl px-5 py-4 font-semibold ${"primary" in i && i.primary ? "bg-sari text-lacivert" : "border border-cizgi bg-beyaz hover:border-mavi"}`}
            >
              {i.title}
              <span className="block text-xs font-medium opacity-70">{i.sub}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
