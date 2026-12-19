// YouTube'a yüklenen videoların kimliklerini ders içeriğine yazar.
// Kullanım: node scripts/video-kimlikleri.mjs <yukleme_durumu.json>
//   yukleme_durumu.json: ahlas-python-video-egitim/yayin/yukleme_durumu.json (youtube_yukle.py yazar)
//   { "tanitim": {"video": "..."}, "bolum_00": {"video": "..."}, ... }
import { existsSync, readFileSync, writeFileSync } from "node:fs";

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

// Modül 2–3: Giriş herkese açık (modul-2-acik.json); Bölüm 1–5 kilitli, liste dışı videolar (modul-2-kayitli.json, sitede içe aktarılmaz)
for (const [yol, eslesme] of [
  ["packages/content/data/python-giris/modul-2-acik.json", { m02_00: "modul-2-giris" }],
  ["packages/content/data/python-giris/modul-4-acik.json", { m04_00: "modul-4-giris" }],
  ["packages/content/data/python-giris/modul-4-kayitli.json", { m04_01: "m4-b1-fonksiyonlar-parametreler-ve", m04_02: "m4-b2-return-kapsam-ve", m04_03: "m4-b3-args-kwargs-lambda", m04_04: "m4-b4-hazir-moduller-ve", m04_05: "m4-b5-modul-4-projesi" }],
  ["packages/content/data/python-giris/modul-3-acik.json", { m03_00: "modul-3-giris" }],
  ["packages/content/data/python-giris/modul-3-kayitli.json", { m03_01: "m3-b1-listeler-list", m03_02: "m3-b2-tuple-ve-set", m03_03: "m3-b3-sozlukler-dict", m03_04: "m3-b4-string-metin-islemleri", m03_05: "m3-b5-veri-yapisi-secimi" }],
  ["packages/content/data/python-giris/modul-2-kayitli.json", { m02_01: "m2-b1-kosullu-ifadeler-if", m02_02: "m2-b2-for-dongusu-ve", m02_03: "m2-b3-while-break-continue", m02_04: "m2-b4-ic-ice-donguler", m02_05: "m2-b5-modul-2-uygulamalari" }],
]) {
  if (!existsSync(yol)) continue;
  const m2 = JSON.parse(readFileSync(yol, "utf8"));
  for (const [id, s] of Object.entries(eslesme)) {
    const v = durum[id]?.video;
    const d = m2.find((x) => x.slug === s);
    if (v && d && d.youtubeVideoId !== v) { d.youtubeVideoId = v; n++; }
  }
  writeFileSync(yol, JSON.stringify(m2, null, 1) + "\n");
}

const kursYolu = "packages/content/src/index.ts";
const t = durum.tanitim?.video;
if (t) {
  const k = readFileSync(kursYolu, "utf8").replace(/introVideo: \{ youtubeVideoId: "[^"]*"/, `introVideo: { youtubeVideoId: "${t}"`);
  writeFileSync(kursYolu, k);
  n++;
}
console.log(`${n} video kimliği güncellendi.`);
