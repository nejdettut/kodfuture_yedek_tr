"""Next.js statik çıktısını (KF_ONIZLEME=1 ile `out/`) Claude yapıtı önizlemesine çevirir.

- Next.js betiklerini kaldırır (sayfalar sunucuda üretilmiş HTML olarak açılır), yerine kf-onizleme.js ekler.
- Mutlak yolları (/...) göreli yollara çevirir; klasör bağlantıları .../index.html olur.
- `_next` klasörünü `kf/` altına taşır (yapıt sunucusunda `_` ile başlayan adlar ayrılmış).
Kullanım: python3 scripts/onizleme/donustur.py apps/lms/out [brython_paket_klasoru]
Yalnızca Nejdet'in test önizlemesi içindir; canlı dağıtımda kullanılmaz.
"""
import os
import re
import shutil
import sys
from pathlib import Path

KOK = Path(sys.argv[1]).resolve()
BURADA = Path(__file__).resolve().parent

if (KOK / "_next").exists():
    (KOK / "kf").mkdir(exist_ok=True)
    shutil.move(str(KOK / "_next"), str(KOK / "kf" / "_next"))
for gereksiz in ["pyodide", "_not-found", "404"]:
    shutil.rmtree(KOK / gereksiz, ignore_errors=True)
for f in KOK.rglob("*.txt"):
    if f.name != "robots.txt":
        f.unlink()
shutil.copy(BURADA / "kf-onizleme.js", KOK / "kf" / "kf-onizleme.js")
# Brython (önizlemede tarayıcıda Python): `npm pack brython@3.15.0` ile alınan paket klasörü 2. argüman.
if len(sys.argv) > 2:
    for f in ["brython.min.js", "brython_stdlib.js"]:
        shutil.copy(Path(sys.argv[2]) / f, KOK / "kf" / f)

for css in (KOK / "kf").rglob("*.css"):
    css.write_text(css.read_text(encoding="utf-8").replace("/kf/_next/static/", "../"), encoding="utf-8")


def goreli(hedef: str, derinlik: int) -> str:
    on = "../" * derinlik
    yol, _, ek = hedef.partition("#")
    yol, _, sorgu = yol.partition("?")
    yol = yol.lstrip("/")
    if yol == "" or yol.endswith("/"):
        yol += "index.html"
    elif "." not in yol.rsplit("/", 1)[-1]:
        yol += "/index.html"
    return on + yol + ("#" + ek if ek else "")


for html in KOK.rglob("*.html"):
    derinlik = len(html.relative_to(KOK).parts) - 1
    s = html.read_text(encoding="utf-8")
    s = re.sub(r"<script\b[^>]*>.*?</script>", "", s, flags=re.S)
    s = re.sub(r'<link rel="preload" as="script"[^>]*/>', "", s)
    s = re.sub(r'<link rel="modulepreload"[^>]*/>', "", s)
    s = re.sub(r'((?:href|src)=")(/[^"/][^"]*|/)(")', lambda m: m.group(1) + goreli(m.group(2), derinlik) + m.group(3), s)
    s = s.replace("__web__/", "../")  # ders alanından ana siteye (önizlemede bir üst klasör)
    s = s.replace("</body>", f'<script src="{"../" * derinlik}kf/kf-onizleme.js"></script></body>')
    html.write_text(s, encoding="utf-8")

print("önizleme hazır:", sum(1 for _ in KOK.rglob("*") if _.is_file()), "dosya")
