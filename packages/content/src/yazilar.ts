import fs from "node:fs";
import path from "node:path";

/** İpuçları (kısa yazılar). Yalnızca sunucuda (derleme/SSG) kullanılır; istemci kodundan içe aktarma. */
export type YaziMeta = {
  slug: string;
  baslik: string;
  ozet: string;
  /** ISO tarih (YYYY-MM-DD) */
  tarih: string;
  etiketler: string[];
  okumaDk: number;
};
export type Yazi = YaziMeta & { govde: string };

function yaziKlasoru(): string {
  const adaylar = [
    path.join(process.cwd(), "../../packages/content/data/yazilar"), // apps/web içinden
    path.join(process.cwd(), "packages/content/data/yazilar"), // depo kökünden
    path.join(process.cwd(), "../packages/content/data/yazilar"),
  ];
  const bulunan = adaylar.find((p) => fs.existsSync(p));
  if (!bulunan) throw new Error("packages/content/data/yazilar klasörü bulunamadı");
  return bulunan;
}

function tirnakSoy(s: string): string {
  const t = s.trim();
  if (t.length >= 2 && ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'")))) {
    return t.startsWith('"') ? (JSON.parse(t) as string) : t.slice(1, -1);
  }
  return t;
}

/** Çok küçük frontmatter ayrıştırıcı: `anahtar: değer` satırları; `[a, b]` dizi; tırnaklı metin. */
function ayristir(slug: string, ham: string): Yazi {
  const m = ham.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${slug}.md: frontmatter yok`);
  const alan: Record<string, string> = {};
  for (const satir of m[1].split("\n")) {
    const i = satir.indexOf(":");
    if (i < 1) continue;
    alan[satir.slice(0, i).trim()] = satir.slice(i + 1).trim();
  }
  for (const k of ["baslik", "ozet", "tarih", "etiketler", "okumaDk"]) {
    if (!alan[k]) throw new Error(`${slug}.md: '${k}' eksik`);
  }
  const etiketler = alan.etiketler
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((e) => tirnakSoy(e))
    .filter(Boolean);
  const okumaDk = Number(alan.okumaDk);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(alan.tarih) || !Number.isFinite(okumaDk)) throw new Error(`${slug}.md: tarih/okumaDk hatalı`);
  return { slug, baslik: tirnakSoy(alan.baslik), ozet: tirnakSoy(alan.ozet), tarih: alan.tarih, etiketler, okumaDk, govde: m[2].trim() };
}

/** Tüm yazılar, en yeni önce. */
export function getYazilar(): Yazi[] {
  const dir = yaziKlasoru();
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => ayristir(f.slice(0, -3), fs.readFileSync(path.join(dir, f), "utf8")))
    .sort((a, b) => (a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : a.slug.localeCompare(b.slug)));
}

export function getYazi(slug: string): Yazi | undefined {
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined;
  return getYazilar().find((y) => y.slug === slug);
}
