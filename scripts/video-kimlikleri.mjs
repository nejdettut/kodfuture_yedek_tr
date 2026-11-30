// YouTube'a yüklenen videoların kimliklerini ders içeriğine yazar.
// Kullanım: node scripts/video-kimlikleri.mjs <yukleme_durumu.json>
//   yukleme_durumu.json: ahlas-python-video-egitim/yayin/yukleme_durumu.json (youtube_yukle.py yazar)
//   { "tanitim": {"video": "..."}, "bolum_00": {"video": "..."}, ... }
import { readFileSync, writeFileSync } from "node:fs";

const durum = JSON.parse(readFileSync(process.argv[2], "utf8"));
const slug = { bolum_00: "modul-1-giris", bolum_01: "merhaba-python", bolum_02: "algoritma", bolum_03: "ilk-kod", bolum_04: "degiskenler", bolum_05: "kullaniciyla-konus", bolum_06: "operatorler", bolum_07: "uygulamalar-odev-1" };

const dersYolu = "packages/content/data/python-giris/modul-1.json";
const dersler = JSON.parse(readFileSync(dersYolu, "utf8"));
let n = 0;
for (const [id, s] of Object.entries(slug)) {
  const v = durum[id]?.video;
  const d = dersler.find((x) => x.slug === s);
  if (v && d && d.youtubeVideoId !== v) { d.youtubeVideoId = v; n++; }
}
writeFileSync(dersYolu, JSON.stringify(dersler, null, 1) + "\n");

const kursYolu = "packages/content/src/index.ts";
const t = durum.tanitim?.video;
if (t) {
  const k = readFileSync(kursYolu, "utf8").replace(/introVideo: \{ youtubeVideoId: "[^"]*"/, `introVideo: { youtubeVideoId: "${t}"`);
  writeFileSync(kursYolu, k);
  n++;
}
console.log(`${n} video kimliği güncellendi.`);
