# Kodfuture üretim planı — marka v3 geçişi

_Hazırlayan: Claude · 30.11.2026 · Karar sahibi: Nejdet_

**Sıra (Nejdet, 30.11):** 1) videolar ve shortlar → 2) sosyal medya → 3) web sitesi.
**Takvim (Nejdet, 30.11):** 1 Aralık Salı yayını yok. Sıradaki video **Cuma 4 Aralık 18:00**.
Kaynak dosyalar: `marka/` (logo, maskot, kılavuz). 29.11'deki K'li ara logo ve onunla üretilen videolar kullanılmaz.

---

## Faz A — Videolar ve shortlar (30 Kasım – 4 Aralık)

| # | İş | Ne yapılacak | Kim | Bitiş |
|---|---|---|---|---|
| A1 | Animasyon paketi v3 | Intro: K amblemi kurulur → Kodfuture yazısı → slogan, köşede maskot "merhaba". Ders başlangıcı (9) ve konu geçişleri (45) yeni yatay-yalın koyu zemin logosuyla. Köşe filigranı: K amblemi (kılavuz kuralı). Kapanış: profil logosu + maskot + eğitmen kartı. Bilgi kutuları, isim bandı, beğen/abone: resmî renkler; kutulara uygun maskot pozu (ipucu → fikrim var, dikkat → şaşkın, kodlama zamanı → kod yazıyoruz, test et → düşünüyor) | Claude | 1 Ara Salı |
| A2 | 9 uzun video | Tanıtım, Modül 1 giriş, Bölüm 1–7 yeni paketle yeniden montaj (kayıtlar ve sesler aynı; giriş cümlesi "Kodfuture" sesiyle) | Claude | 1 Ara Salı |
| A3 | Kapaklar | 15 YouTube kapağı v3 logo + maskot ile | Claude | 2 Ara Çarşamba |
| A4 | Shortlar | 9 bölüm shortu: maskot (3B set) açılış/kapanış kartında ve köşede. 4 merak shortu: çizgi maskot yerine resmî maskot pozları | Claude | 2 Ara Çarşamba |
| A5 | Kalite kontrol | Her videodan kare paftası, ses seviyesi, altyazı, süre; giriş cümlesi ses birleşimini dinleme | Claude + Nejdet onayı | 3 Ara Perşembe |
| A6 | YouTube'a yükleme | Planlı Bölüm 2–7'nin eski sürümleri silinir (Nejdet onayıyla), yenileri `youtube_yukle.py` ile yüklenir (Windows'ta Nejdet çalıştırır). Yayındaki 3 video için karar Nejdet'te | Nejdet + Claude | 3 Ara Perşembe |
| A7 | Cuma yayını | Sıradaki video 4 Aralık 18:00 | — | 4 Ara Cuma |

## Faz B — Sosyal medya (5 – 11 Aralık)

| # | İş | Not |
|---|---|---|
| B1 | YouTube kanalı | Kanal adı Kodfuture, @kodfuturetr hazır. Profil fotoğrafı ve kapak v3'e (`kodfuture-profil-koyu.svg`, mavi zemin kapak) çevrilecek; video filigranı = K amblemi |
| B2 | Instagram @kodfuturetr | Nejdet tarayıcıda giriş yapar; kullanıcı adı, profil, bio, öne çıkanlar Claude |
| B3 | TikTok, X, LinkedIn | Hesap açma/doğrulama Nejdet; profil ve bio metinleri Claude |
| B4 | İçerik takvimi | Salı/Cuma 18:00 uzun video + teaser, Çarşamba ≤60 sn short, Cumartesi trend reels |

## Faz C — Web sitesi (alan adı ve hesaplar doğrulanınca)

| # | İş | Not |
|---|---|---|
| C1 | Site ve LMS v3 marka | Logo ve favicon v3'e çevrildi (30.11) |
| C2 | Sosyal hesap ve YouTube gömme | Hesaplar ve alan adı doğrulanınca |
| C3 | İçerik şeması, LMS, Supabase test | 20 Aralık'a kadar Supabase test projesi (Nejdet) |
| C4 | Canlıya alma | Yalnızca Nejdet onayıyla |

---

## Nejdet'in vermesi gereken kararlar

1. **Maskot stili:** Kılavuzdaki 14 pozluk vektör set (sarı kulaklı) ile ayrı gönderilen 28 pozluk 3B set (mavi kulaklı) birbirinden farklı. Öneri: videolarda ve kapaklarda vektör set, shortlarda 3B set — ya da tek set.
2. **Cuma hangi video:** Öneri Bölüm 2. Sonraki planlı tarihler kaydırılsın mı?
3. **Yayındaki 3 video** (tanıtım, Modül 1 giriş, Bölüm 1): yeniden yüklensin mi (izlenme/yorum sıfırlanır) yoksa yalnızca kapak ve açıklama mı değişsin?
4. **ElevenLabs kredisi:** giriş cümleleri şu an birleştirme ile; temiz ses için kredi yüklenmeli.
5. **Hedef kitle:** kılavuz "çocuklara ve gençlere" diyor; 28.11 kararı öğretmen, üniversite öğrencisi ve yetişkin. Kılavuz metni düzeltilsin mi?
