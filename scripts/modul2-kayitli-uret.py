# Modül 2 kayıtlı öğrenci ders içeriği (Bölüm 2–5) v2 öğretmen defterinden üretilir; Bölüm 1 olduğu gibi korunur.
# Çıktı modul-2-kayitli.json — sitede İÇE AKTARILMAZ; kayıt sistemi gelince Nejdet açar (11.12.2026).
# Kullanım: python3 scripts/modul2-kayitli-uret.py <Modul_02_..._OGRETMEN.ipynb>
# Kurallar: bölüm başlığı hücresi atlanır; markdown/code olduğu gibi; "Pekiştirme" anlatımı + çözüm hücresi →
# alıştırma (çözüm yayınlanmaz); "Ödev 2 Çözümünüz" + öğretmen çözümü → boş alıştırma; bölüm sonuna kısa test.
import json, sys
YOL = "packages/content/data/python-giris/modul-2-kayitli.json"
YAYIN = "2026-12-25T18:00:00+03:00"
NOT = "Modül 2 defteri kayıtlı öğrencilere açılır."
B = {
 2: dict(slug="m2-b2-for-dongusu-ve", title="Bölüm 2 · for Döngüsü ve range()",
   goal="Bir işi istediğin kadar tekrar ettireceksin: for döngüsü, range(), toplam-sayaç kalıpları ve metin üzerinde döngü.",
   hint="Döngüden önce toplam ve sayaç değişkenlerini hazırla; döngünün içinde güncelle.",
   quiz=[("range(2, 10, 3) hangi sayıları üretir?", ["2, 5, 8", "2, 5, 8, 11", "3, 6, 9", "2, 3, 4 … 9"], 0, "range(baş, bitiş, adım): 2'den başlar, 3'er artar ve 10'a ulaşmadan durur; bitiş dahil değildir."),
         ("Faktöriyel hesabında çarpım değişkeni neden 1 ile başlar?", ["0 ile çarpılan her şey 0 olur", "Python 0'ı kabul etmez", "range 1'den başladığı için", "Fark etmez"], 0, "Çarpımın etkisiz elemanı 1'dir; 0 ile başlayan çarpım hep 0 kalır. Toplam ise 0'dan başlar."),
         ("for harf in \"Kod\": döngüsü kaç kez döner?", ["1", "2", "3", "4"], 2, "Metin üzerinde for döngüsü her karakter için bir tur döner: K, o, d.")]),
 3: dict(slug="m2-b3-while-break-continue", title="Bölüm 3 · while, break, continue, pass",
   goal="Kaç tur döneceği belli olmayan döngüler yazacaksın: while, sonsuz döngüden kaçınma, break, continue ve pass.",
   hint="Döngünün koşulunu değiştiren satırı unutma; gerekirse while True ile kurup break ile çık.",
   quiz=[("while döngüsü ne zaman durur?", ["Koşul False olduğunda", "10 turdan sonra", "Koşul True olduğunda", "Hiç durmaz"], 0, "while, koşul True olduğu sürece döner; koşul False olunca döngüden çıkılır."),
         ("break ile continue arasındaki fark nedir?", ["break döngüyü bitirir, continue o turu atlar", "İkisi de döngüyü bitirir", "break turu atlar, continue döngüyü bitirir", "Fark yoktur"], 0, "break döngüden tamamen çıkar; continue yalnızca o turun kalanını atlayıp sıradaki tura geçer."),
         ("pass ne işe yarar?", ["Hiçbir şey yapmaz, yer tutar", "Döngüyü bitirir", "Programı kapatır", "Bir sonraki tura geçer"], 0, "Python boş blok kabul etmez; pass sonradan doldurulacak bir bloğun yerini tutar.")]),
 4: dict(slug="m2-b4-ic-ice-donguler", title="Bölüm 4 · İç İçe Döngüler",
   goal="Döngü içinde döngü kuracaksın: çarpım tablosu, koltuk planı, yıldızlarla desen ve piramit.",
   hint="Dış döngü satırları, iç döngü bir satırdaki öğeleri yönetir; satır sonunda boş print() ile alt satıra geç.",
   quiz=[("Dış döngü 4, iç döngü 6 tur dönerse iç bloktaki satır kaç kez çalışır?", ["10", "24", "6", "4"], 1, "Dış döngünün her turunda iç döngü baştan çalışır: 4 × 6 = 24."),
         ("İç döngüdeki break hangi döngüyü bitirir?", ["Yalnızca iç döngüyü", "İki döngüyü de", "Yalnızca dış döngüyü", "Programı"], 0, "break, içinde bulunduğu en yakın döngüyü bitirir; dış döngü sonraki turuyla devam eder."),
         ("print(\"*\", end=\"\") ne yapar?", ["Yıldızı yazar, alt satıra geçmez", "Yıldızı yazmaz", "İki satır boşluk bırakır", "Hata verir"], 0, "end=\"\" satır sonu karakterini kaldırır; sonraki print aynı satırdan devam eder.")]),
 5: dict(slug="m2-b5-modul-2-uygulamalari", title="Bölüm 5 · Modül 2 Uygulamaları ve Ödev 2",
   goal="Kararları ve döngüleri birleştireceksin: ATM simülasyonu, haftalık adım analizi ve Ödev 2: Mini Market Kasası.",
   hint="Önce akışı adım adım yaz: hangi döngü, hangi koşulda bitecek, hangi değişkenler güncellenecek?",
   quiz=[("Menü döngüsü kullanıcı 4'ü seçene kadar tekrar etsin. En uygun yapı hangisi?", ["while True + break", "for i in range(4)", "Tek bir if", "pass"], 0, "Kaç tur döneceği belli değilse while True kurulur, çıkış seçeneğinde break ile bitirilir."),
         ("Bir listedeki en büyük değeri bulurken ne yaparız?", ["Her elemanı o ana kadarki en büyükle karşılaştırıp güncelleriz", "Elemanları toplarız", "İlk elemanı alırız", "Eleman sayısını sayarız"], 0, "Karşılaştır-güncelle kalıbı: daha büyük bir değer gelince en_yuksek değişkeni güncellenir."),
         ("ATM'de 3 şifre hakkını sayan döngü hangisidir?", ["while hak > 0", "while True", "for harf in SIFRE", "if hak == 3"], 0, "Haklar bitince döngü kendiliğinden durur: koşul hak > 0 False olduğunda çıkılır.")]),
}
def main(nbyol):
    c = json.load(open(nbyol, encoding="utf-8"))["cells"]
    src = lambda i: "".join(c[i]["source"]).strip()
    bas = {n: next(i for i in range(len(c)) if c[i]["cell_type"] == "markdown" and src(i).startswith(f"# **BÖLÜM {n} ")) for n in range(1, 6)}
    bas[6] = len(c)
    ders = json.load(open(YOL, encoding="utf-8"))
    ders = [d for d in ders if d["bolum"] == 1]
    for d in ders:
        for b in d["blocks"]:
            if b["type"] == "download": b["note"] = NOT
    for n in range(2, 6):
        m = B[n]
        blok = [{"type": "download", "file": "Modul_02_Karar_ve_Dongu_Yapilari.ipynb", "title": "Modül 2 defteri", "note": NOT, "locked": True}]
        i = bas[n] + 1
        while i < bas[n + 1]:
            t, s = c[i]["cell_type"], src(i)
            if not s: i += 1; continue
            if t == "markdown" and ("**Pekiştirme" in s or "Ödev 2 Çözümünüz" in s):
                blok.append({"type": "exercise", "prompt": s, "starter": "# Kodunu buraya yaz\n", "hint": m["hint"]})
                i += 2 if i + 1 < len(c) and c[i + 1]["cell_type"] == "code" else 1   # çözüm hücresi yayınlanmaz
                continue
            blok.append({"type": "markdown", "markdown": s} if t == "markdown" else {"type": "code", "code": s})
            i += 1
        blok.append({"type": "quiz", "questions": [{"question": q, "options": o, "answer": a, "explanation": e} for q, o, a, e in m["quiz"]]})
        ders.append({"slug": m["slug"], "bolum": n, "title": m["title"], "goal": m["goal"], "youtubeVideoId": "", "videoYayin": YAYIN, "blocks": blok})
    assert not any("ÖĞRETMEN ÇÖZÜMÜ" in json.dumps(d, ensure_ascii=False) for d in ders), "öğretmen çözümü sızdı"
    json.dump(ders, open(YOL, "w", encoding="utf-8"), ensure_ascii=False, indent=1); open(YOL, "a").write("\n")
    for d in ders: print(d["bolum"], d["slug"], len(d["blocks"]), "blok")
main(sys.argv[1])
