import type { Course, CourseModule, Gorus, Lesson } from "./types";
import modul1 from "../data/python-giris/modul-1.json";
import modul2Acik from "../data/python-giris/modul-2-acik.json";
import modul3Acik from "../data/python-giris/modul-3-acik.json";
import modul4Acik from "../data/python-giris/modul-4-acik.json";
import moduller from "../data/python-giris/moduller.json";
import gorusVerisi from "../data/gorusler.json";
import dersMetinleri from "../data/python-giris/ders-metinleri.json";

export type * from "./types";
export * from "./programlar";

export const SITE = {
  name: "Kodfuture",
  slogan: "Gelecek bugünden başlar.",
  description: "Python, yapay zekâ ve bilişim eğitimleri. Gelecek bugünden başlar.",
  /** Nejdet, 30.11.2026: bağlantılar şimdiden kodfuture.com adresine verilir; alan adı bağlanınca aktif olur. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || (process.env.KF_TEST === "1" ? "https://kodfuture.com.tr" : "https://kodfuture.com"),
  lmsUrl: process.env.NEXT_PUBLIC_LMS_URL?.trim() || (process.env.KF_TEST === "1" ? "https://atolye.kodfuture.com.tr" : "https://atolye.kodfuture.com"),
  handle: "@kodfuturetr",
  social: [
    { name: "YouTube", href: "https://www.youtube.com/@kodfuturetr", label: "Ücretsiz ders videoları" },
    { name: "Instagram", href: "https://www.instagram.com/kodfuturetr", label: "Kısa videolar ve duyurular" },
    { name: "WhatsApp Kanalı", href: "https://whatsapp.com/channel/0029VaAFQq11HspuvmfpRd1x", label: "Ders ve duyurular ilk burada" },
  ],
  youtubeChannel: "https://www.youtube.com/@kodfuturetr",
  instructor: {
    name: "Nejdet Tut",
    role: "Bilişim Teknolojileri Öğretmeni · Python ve Yapay Zekâ Eğitmeni",
    bio: [
      "Anaokulundan üniversiteye kadar 10 yılı aşkın sınıf deneyimi olan bir bilişim teknolojileri öğretmeniyim. Python, yapay zekâ, robotik kodlama ve üretken yapay zekâ eğitimleri veriyorum.",
      "Grafik tasarım ve medya geçmişimi eğitimle birleştirerek dersleri sade, görsel ve uygulamalı hazırlıyorum. Kodfuture'da amacım, teknolojiyi yalnızca kullanan değil, onunla üreten insanlar yetiştirmek.",
    ],
  },
} as const;

const modul1Lessons = modul1 as Lesson[];
/** Modül 2'nin herkese açık dersi: yalnızca Giriş (Nejdet 11.12.2026). Bölüm 1–5 kilitli; içerikleri modul-2-kayitli.json'da
 * (sitede içe aktarılmaz), videoları YouTube'da liste dışı — kayıt sistemiyle Nejdet açar. */
const modul2AcikLessons = modul2Acik as Lesson[];
/** Modül 3'ün herkese açık dersi: yalnızca Giriş (video 5 Ocak 2027 18:00; Nejdet 12.12.2026). Bölüm 1–5 kilitli; içerikleri
 * modul-3-kayitli.json'da (sitede içe aktarılmaz), videoları YouTube'da liste dışı. */
const modul3AcikLessons = modul3Acik as Lesson[];
/** Modül 4 Giriş (video 12 Ocak 2027 18:00); Bölüm 1–5 kilitli, içerik modul-4-kayitli.json'da. */
const modul4AcikLessons = modul4Acik as Lesson[];

const ucretliModuller: CourseModule[] = (moduller as Omit<CourseModule, "free">[]).map((m) => ({ ...m, free: false }));

export const pythonCourse: Course = {
  slug: "python-giris",
  title: "Python Eğitim Programı: Sıfırdan Web Uygulamasına",
  shortTitle: "Python Eğitim Programı",
  summary:
    "Hiç kod yazmadıysan tam yerindesin. Python'ın temellerinden başlayıp karar yapıları, döngüler, veri yapıları, fonksiyonlar, dosyalar, Git, nesne tabanlı programlama ve en sonunda kendi web uygulamana kadar 8 modül.",
  audience: ["Öğretmenler", "Üniversite öğrencileri", "Programlamaya yeni başlayan yetişkinler"],
  tools: ["Tarayıcı ve Google Colab (kurulum yok)", "Gmail hesabı", "Modül 6'dan itibaren VS Code"],
  outcomes: [
    "Bir programı girdi → işlem → çıktı mantığıyla planlar, algoritma ve akış diyagramı çizer.",
    "Değişken, veri tipi, input() ve f-string ile kullanıcıyla konuşan programlar yazar.",
    "if ve döngülerle karar veren, tekrar eden programlar kurar.",
    "Liste, sözlük, fonksiyon ve dosyalarla gerçek hayattan uygulamalar geliştirir.",
    "Nesne tabanlı programlama, SQLite, API ve Streamlit ile kendi web uygulamasını yapar.",
  ],
  capstone: "Veritabanı, API ve Streamlit arayüzü olan kendi web uygulaman (Modül 8 projesi).",
  notebook: { file: "Modul_01_Python_Giris_ve_Temeller.ipynb", title: "Modül 1 defteri" },
  introVideo: { youtubeVideoId: "cgGOjY5cnsc", videoYayin: "2026-12-01T18:00:00+03:00", title: "Python Eğitim Programı Tanıtımı" },
  modules: [
    {
      slug: "modul-1",
      title: "Modül 1 · Python'a Giriş ve Temeller",
      free: true,
      topics: modul1Lessons.map((l) => ({ slug: l.slug, title: l.title })),
    },
    ...ucretliModuller,
  ],
};

export const courses: Course[] = [pythonCourse];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export const freeLessons: Lesson[] = modul1Lessons;

/** Ücretsiz izlenebilen tüm dersler: Modül 1 + Modül 2–3'ün açık dersleri (sırayla, önceki/sonraki gezintisi için). */
export const openLessons: Lesson[] = [...modul1Lessons, ...modul2AcikLessons, ...modul3AcikLessons, ...modul4AcikLessons];

/** Modül 2'nin ücretsiz dersleri (site ve atölyede ayrıca gösterilir). */
export const modul2OpenLessons: Lesson[] = modul2AcikLessons;

/** Modül 3'ün ücretsiz dersleri. */
export const modul3OpenLessons: Lesson[] = modul3AcikLessons;

/** Modül 4'ün ücretsiz dersleri. */
export const modul4OpenLessons: Lesson[] = modul4AcikLessons;

/** Bir açık dersin modül numarası (1, 2 ya da 3). */
export const lessonModulNo = (slug: string) =>
  modul4AcikLessons.some((l) => l.slug === slug) ? 4 : modul3AcikLessons.some((l) => l.slug === slug) ? 3 : modul2AcikLessons.some((l) => l.slug === slug) ? 2 : 1;

/** Ücretli modüldeki bir konu yine de herkese açık mı? */
export const isOpenTopic = (slug: string) => [...modul2AcikLessons, ...modul3AcikLessons, ...modul4AcikLessons].some((l) => l.slug === slug);

/** Videonun konuşma metni (erişilebilirlik + SEO). Yalnızca onaylı dersler için vardır. */
export const getDersMetni = (slug: string): string[] | undefined => (dersMetinleri as Record<string, string[]>)[slug];

export const getLesson = (slug: string) => openLessons.find((l) => l.slug === slug);

/** Ücretli bir konu mu? (Modül 2–8; açık dersler hariç) — sayfası kilitli gösterilir. */
export function getLockedTopic(slug: string) {
  if (isOpenTopic(slug)) return undefined;
  for (const m of ucretliModuller) {
    const t = m.topics.find((x) => x.slug === slug);
    if (t) return { module: m, topic: t };
  }
  return undefined;
}

export const allTopicSlugs = () => pythonCourse.modules.flatMap((m) => m.topics.map((t) => t.slug));

export const videoCount = () => pythonCourse.modules.reduce((n, m) => n + m.topics.length, 0);

/** Video sayfada görünür mü? (kimlik dolu ve yayın zamanı geçmiş) */
export function videoAcik(v: { youtubeVideoId: string; videoYayin: string }, simdi = Date.now()) {
  return Boolean(v.youtubeVideoId) && new Date(v.videoYayin).getTime() <= simdi;
}

export function yayinTarihi(iso: string) {
  return new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", weekday: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" }).format(new Date(iso));
}

export const lessonUrl = (slug: string) => `${SITE.lmsUrl}/kurslar/python-giris/ders/${slug}`;

/** Bir defteri GitHub üzerinden doğrudan Google Colab'da açan bağlantı (depo herkese açık olmalı). */
export const colabUrl = (file: string) =>
  `https://colab.research.google.com/github/nejdettut/kodfuture_yedek_tr/blob/main/apps/lms/public/defterler/${encodeURIComponent(file)}`;

/** Yalnızca izni alınmış görüşler. */
export const gorusler = (tur: Gorus["tur"]) => (gorusVerisi as Gorus[]).filter((g) => g.izin && g.tur === tur && g.metin.trim());
