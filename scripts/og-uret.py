#!/usr/bin/env python3
"""Sayfaya özel Open Graph görselleri (1200x630). Çalıştır: python3 scripts/og-uret.py
Logo ve zemin apps/web/public/og.png'den alınır (logo yeniden çizilmez)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

KOK = Path(__file__).resolve().parent.parent
PUB = KOK / "apps/web/public"
FONT = KOK / "marka/kilavuz/fonts"
CIKTI = PUB / "og"
BG, SARI, ACIK, MAVI, BEYAZ = "#0B1B45", "#FBC20F", "#C8D2EB", "#8CAAFA", "#FFFFFF"

def f(ad, px): return ImageFont.truetype(str(FONT / f"Poppins-{ad}.ttf"), px)

def maskot(dosya, yukseklik=400):
    im = Image.open(PUB / "maskot" / dosya).convert("RGBA")
    a = im.getchannel("A").point(lambda v: 255 if v > 24 else 0)
    # kenardaki serseri çizgi/gölge parçalarını at: boş satır/sütunlarla bantlara böl, küçük kütleli bantları ele
    w, h = im.size
    px = a.load()
    satir = [sum(1 for x in range(w) if px[x, y]) for y in range(h)]
    sut = [sum(1 for y in range(h) if px[x, y]) for x in range(w)]
    def aralik(v):
        bant, b0 = [], None
        for i, n in enumerate(v + [0]):
            if n and b0 is None: b0 = i
            if not n and b0 is not None: bant.append((b0, i, sum(v[b0:i]))); b0 = None
        top = sum(b[2] for b in bant)
        bant = [b for b in bant if b[2] >= 0.03 * top]
        return bant[0][0], bant[-1][1]
    y0, y1 = aralik(satir); x0, x1 = aralik(sut)
    im = im.crop((x0, y0, x1, y1))
    o = yukseklik / im.height
    return im.resize((round(im.width * o), yukseklik), Image.LANCZOS)

def foto(yaricap=36, boyut=360):
    im = Image.open(PUB / "nejdet-tut.jpg").convert("RGB").resize((boyut, boyut), Image.LANCZOS).convert("RGBA")
    m = Image.new("L", (boyut * 4,) * 2, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, boyut * 4 - 1, boyut * 4 - 1), yaricap * 4, fill=255)
    im.putalpha(m.resize((boyut, boyut), Image.LANCZOS))
    return im

def uret(ad, satirlar, alt, yol, gorsel, gx, gy):
    """satirlar: [[(metin, renk), ...], ...]"""
    img = Image.open(PUB / "og.png").convert("RGB")
    d = ImageDraw.Draw(img)
    d.rectangle((0, 150, 1200, 630), fill=BG)      # eski başlık, alt satır, maskot
    d.rectangle((900, 0, 1200, 150), fill=BG)
    y = 178
    for s in satirlar:
        x = 80
        for metin, renk in s:
            d.text((x, y), metin, font=f("Bold", 66), fill=renk)
            x += d.textlength(metin, font=f("Bold", 66))
        y += 80
    for k, t in enumerate(alt):
        d.text((80, y + 22 + k * 40), t, font=f("Regular", 29), fill=ACIK)
    d.text((80, 555), f"kodfuture.com/{yol}  ·  @kodfuturetr", font=f("Regular", 26), fill=MAVI)
    img.paste(gorsel, (gx, gy), gorsel)
    CIKTI.mkdir(parents=True, exist_ok=True)
    img.save(CIKTI / f"{ad}.png", optimize=True)

def sag(g, ortala_x=950, alt=590):
    return ortala_x - g.width // 2, alt - g.height

m = maskot("robot-08.webp"); uret("python", [[("Sıfırdan", BEYAZ)], [("kendi web", BEYAZ)], [("uygulamana.", SARI)]],
    ["8 modüllük Python eğitimi.", "Modül 1 ücretsiz."], "python", m, *sag(m))
g = foto(); uret("egitmen", [[("Eğitmen:", BEYAZ)], [("Nejdet", SARI), (" Tut", BEYAZ)]],
    ["Bilişim öğretmeni, Python ve", "yapay zekâ eğitmeni."], "egitmen", g, 800, 135)
m = maskot("robot-07.webp"); uret("hangi-egitim", [[("Hangi eğitim", BEYAZ)], [("bana ", BEYAZ), ("uygun?", SARI)]],
    ["3 soruda, 30 saniyede sana en", "uygun yolu bul. Sen de dene!"], "hangi-egitim", m, *sag(m))
m = maskot("robot-20.webp"); uret("hakkimizda", [[("Teknolojiyi", BEYAZ)], [("kullanan değil,", BEYAZ)], [("üreten insanlar.", SARI)]],
    ["Kodfuture'ın misyonu ve değerleri."], "hakkimizda", m, *sag(m))
