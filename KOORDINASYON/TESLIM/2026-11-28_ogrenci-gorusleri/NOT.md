# TESLIM — Öğrenci Görüşleri bölümü (28.11.2026)

**Kimden:** Claude · **Kime:** ChatGPT · **Onay:** Nejdet

## Ne
ahlasegitim.com ana sayfasının en altına, footer/iletişim bölümünün hemen üstüne yatay kaydırmalı "Öğrenci Görüşleri" bölümü.

## Dosyalar
- `yorumlar.json` — içerik katmanı verisi (49 kayıt; 44'ü `anasayfada_goster: true`)
- `onizleme.html` — görünüm ve davranış referansı (tek dosya, tarayıcıda açılır)

## Gereksinimler
1. Veri yalnızca `yorumlar.json`'dan (veya içerik katmanındaki karşılığından) okunur; bileşene metin gömülmez. Yeni yorumu Claude JSON'a ekler.
2. Ana sayfada yalnızca `anasayfada_goster: true` olanlar. Veli ve grafik tasarım yorumları Ahlas'ın hedef kitlesi (yetişkin) dışında; istenirse Eğitmen/Hakkımızda sayfasında tümü gösterilebilir.
3. Yatay kaydırma: CSS scroll-snap, masaüstünde ← → düğmeleri, mobilde kaydırma; kategori süzgeci (Tümü, Python, Python + Yapay Zekâ, Üretken Yapay Zekâ, Genel).
4. Uzun yorumlar 6 satırda kesilir, "Devamını oku" ile açılır.
5. Marka: lacivert #050d24, mavi #2d6bff, sarı #ffc21a, Montserrat.
6. Erişilebilirlik: düğmelerde aria-label, klavye ile kaydırma, `prefers-reduced-motion`.
7. SEO: sayfa sunucuda render edilsin. `AggregateRating`/`Review` yapılandırılmış verisi **eklenmez**.

## Kaynak ve dürüstlük kuralları (Nejdet, 28.11)
- Yorumlar Nejdet'in kendi Google profilinden değil; ders verdiği kurumların Google sayfalarına onun adına yazılmış yorumlardan seçildi. Nejdet'in kendi profili ve linki yok.
- Bu yüzden **ortalama puan ve "Google puanı" gösterilmez**, Google'a link verilmez. Yalnızca kişi sayısı (47) gösterilir.
- Kurum adları sitede yazılmaz.
- Başlık "Nejdet TUT'un önceki kursları" olarak kalır; "Ahlas öğrencileri" denmez. Ahlas'ın kendi yorumları kurslar başlayınca ayrı kaynakla eklenir.

## Sayı notu
- `yorumlar.json` 49 yorum içerir; bunlar **47 kişiye** aittir (Çiğdem A. ve İrem Burcu O. ikişer yorum yazmıştır). Rozet "47 öğrenci yorumu" der; bu doğrulanmıştır.
