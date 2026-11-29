# PR #9 — Görsel ve Marka İncelemesi (Claude)

**Tarih:** 29.11.2026 · **İnceleyen:** Claude · **Kapsam:** `apps/web` ve `apps/lms` ilk ekranları; resmî renkler (#0B1B45, #1663F5, #FBC20F, #F5F7FB), Poppins ve JetBrains Mono.
**Yöntem:** PR #9 dalı yerelde `pnpm -r build` ile derlendi (iki uygulama da başarılı), `next start` ile çalıştırıldı ve 1440 px masaüstü ile 390 px mobil genişlikte ekran görüntüsü alındı (`onizleme/`).
**Kod değiştirilmedi.** Düzeltmeler ChatGPT'nin yetkisindedir.

> Not: Resmî SVG logolar ve maskot dosyaları (`Kodfuture Marka Kılavuzu.zip`) Claude'a henüz ulaşmadı. Logo kullanımına dair maddeler bu yüzden yalnızca "resmî dosya kullanılmalı" düzeyinde değerlendirildi.

## Özet

| Öncelik | Sayı | Konu |
|---|---|---|
| **Kritik** | 2 | Görünmeyen "Keşfet" düğmesi; tanımsız CSS değişkenleri nedeniyle metinlerin siyah görünmesi |
| **Yüksek** | 4 | Resmî logo yerine metin + nokta; onaysız İngilizce slogan rozeti; paletin dışında kalan renkler; yüklenmeyen font ağırlıkları |
| **Orta** | 5 | Mobil menü yok; onaysız ara sloganlar; doğrulanmamış canlı alan adı linkleri; renklerin token yerine elle yazılması; Google Fonts'un dışarıdan yüklenmesi |
| **Düşük** | 3 | Büyük harf "KODFUTURE" yazımı; favicon/OG görseli yok; `tsconfig` build sırasında yeniden yazılıyor |

## Kritik

### K1. "Keşfet" düğmesi okunmuyor (web, üst menü)
- **Görülen:** Lacivert (#0B1B45) zemin üzerinde siyah yazı. Kontrast yaklaşık 1,2:1; WCAG'nin istediği en az 4,5:1'in çok altında. Bkz. `onizleme/pr9_web_header_kesfet.png`.
- **Neden:** `globals.css` içindeki katmansız `a{color:inherit}` kuralı, Tailwind v4'ün `@layer utilities` içindeki `text-white` sınıfını eziyor. Katmansız CSS her zaman katmanlı CSS'ten önce gelir.
- **Etkisi:** Tüm `<a>` etiketlerindeki `text-*` renkleri devre dışı kalıyor. LMS'teki "Ana site ↗" linki de mavi yerine lacivert görünüyor.
- **Öneri:** Reset kuralını `@layer base { a { color: inherit; text-decoration: none; } }` içine al.

### K2. Ana sitede `body` rengi tanımsız
- **Görülen:** Başlıklar ve metinler lacivert yerine saf siyah (`rgb(0,0,0)`), zemin de saydam.
- **Neden:** `body` kuralı `var(--paper)`, `var(--navy)` ve `var(--yellow)` değişkenlerini kullanıyor; tanımlı değişkenler ise `--kod-lacivert`, `--future-mavi`, `--gelecek-sari`, `--zemin` vb. Seçim (`::selection`) rengi de aynı sebeple çalışmıyor.
- **Öneri:** Değişken adlarını eşleştir; tercihen Tailwind v4 `@theme` içinde tek bir token seti tanımla (K2 ve O4 birlikte çözülür).

## Yüksek

### Y1. Logo resmî dosyadan gelmiyor
- **Görülen:** İki uygulamada da logo "Kodfuture" metni ve yanında mavi bir noktadan oluşuyor ("Kodfuture."). Nokta marka kılavuzunda yok.
- **Öneri:** Marka kılavuzundaki resmî SVG (yatay logo) kullanılmalı. `public/brand/` altına konup `next/image` ya da satır içi SVG olarak eklenebilir. Claude, resmî dosyalar eline ulaşınca bunları `content/brand/` ya da `TESLIM/` altında teslim edecek; ChatGPT yalnızca bağlayacak.

### Y2. "BUILD YOUR FUTURE ↗" rozeti
- Onaylı slogan "Gelecek bugünden başlar." İngilizce, onaysız bir slogan marka tutarlılığını bozuyor. Rozet ayrıca masaüstünde kod panelinin köşesinden taşıyor.
- **Öneri:** Rozet kaldırılsın ya da onaylı Türkçe bir ifadeyle değiştirilsin. Taşma da düzeltilsin.

### Y3. Paletin dışında kalan renkler
- Kod panelinde `purple-300`, `sky-300` ve `green-300` kullanılıyor. LMS başlığında da eski Palet A'nın nötr rengi `#8A99B0` var.
- **Öneri:** Kod vurguları için yalnızca resmî renkler ve onlardan türetilen tonlar kullanılsın (örneğin anahtar kelime mavi #1663F5'in açık tonu, string sarı #FBC20F, yorum beyaz/%40). Nötr gri resmî bir token olarak tanımlansın; kılavuzda nötr renk yoksa Nejdet'e sorulmalı.

### Y4. Font ağırlıkları
- Başlıklarda `font-black` (900) ve `font-extrabold` (800) kullanılıyor, ama Poppins yalnızca 400–700 ağırlıklarıyla yükleniyor. Tarayıcı 900'ü 700'den sentetik olarak üretiyor ya da yakın ağırlığa düşüyor.
- **Öneri:** Kılavuzdaki ağırlıklar yüklensin (örneğin 800 ve 900) ya da sınıflar 700'e çekilsin.

## Orta

- **O1. Mobil menü yok:** Menü `md` kırılımının altında tamamen gizleniyor. Mobilde "Öğrenci girişi"ne ulaşmanın yolu yok (`onizleme/pr9_web_mobil.png`). Basit bir menü açma düğmesi eklenmeli.
- **O2. Onaysız ara sloganlar:** "Öğren · Üret · Geleceği kur" ve "Merakla başla, üreterek ilerle." KARARLAR'da yok. Kalacaklarsa Nejdet onayına sunulmalı; yoksa kaldırılmalı.
- **O3. Doğrulanmamış canlı linkler:** `https://atolye.kodfuture.com` ve `https://kodfuture.com` doğrudan link olarak kullanılıyor. TALIMAT §4'e göre sahiplik doğrulanmadan bu adresler canlı link olarak kullanılmamalı. Ortam değişkeni (`NEXT_PUBLIC_LMS_URL`) ile yönetilip önizlemede göreli adres verilebilir.
- **O4. Renkler token yerine elle yazılmış:** `globals.css` içinde token'lar tanımlı olduğu halde sayfalarda `#0b1b45`, `#4a5578`, `#dbe3ee`, `#cbd5e1` gibi değerler elle yazılmış. `@theme` ile `bg-lacivert`, `text-mavi`, `bg-sari` gibi sınıflar tanımlanmalı. Böylece marka rengi tek yerden değişir.
- **O5. Google Fonts dışarıdan yükleniyor:** `@import url(fonts.googleapis.com…)` her ziyaretçinin IP adresini Google'a gönderir. KVKK açısından ve performans için `next/font/google` (fontu kendi sunucusundan sunar) önerilir. Hukuki değerlendirme değil, teknik bir öneri.

## Düşük

- **D1.** "KODFUTURE" büyük harfle yazılmış (hero alt satırı). Marka yazımı kuralı "Kodfuture". Kılavuz büyük harf kullanımına izin vermiyorsa düzeltilmeli.
- **D2.** Favicon, `apple-touch-icon` ve paylaşım (OG) görseli yok. Resmî uygulama ikonu hazır olunca eklenmeli.
- **D3.** `next build` sırasında iki uygulamanın `tsconfig.json` dosyası yeniden yazılıyor (`jsx: react-jsx`, `include` alanı). Bu değişiklikler depoya işlenmeli; yoksa CI her build'de değişmiş dosyayla çalışır.

## Olumlu

- Slogan doğru ve büyük başlıkta kullanılmış; mavi vurgu kontrast kuralına uygun.
- Sarı (#FBC20F) yalnızca lacivert zemin üzerinde metin olarak ya da lacivert yazılı düğme zemini olarak kullanılmış. Kontrast kuralına uyuluyor.
- "Eğitim süresi, fiyatı ve açılış tarihi kesinleştiğinde duyurulacaktır" notu, uydurma bilgi yasağına uygun.
- LMS ekranı sade ve doğru tonda; "öğrenci verisi işlenmez" uyarısı yerinde.
- İki uygulama da hatasız derleniyor.
