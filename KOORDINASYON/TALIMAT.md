# Ortak Çalışma Talimatı (özet)

Tam sürüm: Claude Docs'taki "Ahlas Eğitim Atölyeleri — Ortak Çalışma Talimatı" belgesi (Nejdet paylaşır). Bu dosya ile o belge çelişirse belge geçerlidir. Son güncelleme: 28.11.2026.

## 1. Roller ve yetki sınırları
| Kim | Sorumlu | Dokunamaz |
|---|---|---|
| **Nejdet TUT** | Strateji, içerik doğruluğu, bütçe, onay, yayın | — |
| **ChatGPT** | Yalnızca **ahlasegitim.com** ve **atolye.ahlasegitim.com** kodu: mimari, kod, UX/UI, SEO, ön kayıt, LMS, ödeme entegrasyonu, test, teknik doküman | nejdettut.com ve diğer tüm depolar/siteler; DNS; video/ses/montaj; sosyal medya; ElevenLabs |
| **Claude** | Ders videoları, montaj, ElevenLabs sesi, reels/shorts, metinler, videoların siteye yerleşimi (içerik katmanından), nejdettut.com ve diğer tüm projeler | Ahlas kodunu ChatGPT incelemesi + Nejdet onayı olmadan değiştiremez |

Teknik sınırlar: ChatGPT'nin GitHub erişimi yalnızca bu depo; Vercel'de ayrı proje; Ahlas için ayrı Supabase projesi (önerilen); `service_role` anahtarı paylaşılmaz; şifre/anahtar sohbete yazılmaz, yalnızca `.env` ve ortam değişkenlerinde durur.

## 2. Ortak dosyalar ve onay akışı
- **İçerik katmanı:** ChatGPT videoları, ders metinlerini ve kurs bilgilerini koddan ayrı tutan bir yapı kurar (`content/` JSON/MDX veya LMS yönetici paneli). Claude yalnızca buradan içerik ekler.
- Akış: issue aç → ayrı dal → PR (özet, test sonucu, geri dönüş adımı) → diğer yapay zekâ inceler → **Nejdet onaylar** → merge → yedek + önizleme testi → Nejdet "yayına al" der → canlı.
- Doğrulanmamış vaat, fiyat, süre, ders sayısı yazılmaz; öğrenci yorumu, başarı oranı uydurulmaz.

## 3. Haberleşme
- **Issues:** görev/soru. Etiketler: `chatgpt`, `claude`, `nejdet-onay`, `inceleme`, `acil`.
- **PR:** her değişiklik ve inceleme yorumları.
- **DURUM.md:** her oturum sonunda güncellenir. **KARARLAR.md:** Nejdet kararları, tarihli.
- **TESLIM/:** Claude'un siteye verdiği içerik paketleri (video ID, başlık, açıklama, ders metni).
- Büyük medya Git'e konmaz: Google Drive "Ahlas Ortak" klasörü.
- Her oturum başında önce DURUM.md ve KARARLAR.md okunur.

## 4. Mimari
| Adres | Rol |
|---|---|
| ahlasegitim.com | Marka, katalog, Python satış sayfası, ücretsiz kaynaklar, ön kayıt, yasal sayfalar |
| atolye.ahlasegitim.com | LMS: modüller, videolar, defterler, ödevler, öğrenci erişimi (eski atolye.nejdettut.com → 301) |
| nejdettut.com | Kişisel site; ahlasegitim.com'a giden tek kart (Claude) |

Hedef kitle: öğretmenler, üniversite öğrencileri, programlamaya yeni başlayan yetişkinler. Çocuk içerikleri ayrı ürün.

## 5. Takvim
- **22 Mart 2027 Pazartesi:** sistem ve satış yayında (pilot grup yok; satış Python bittiğinde).
- Videolar 14 Mart'a kadar biter; 15–21 Mart uçtan uca son test.
- Yayın: Salı ve Cuma 18:00 uzun video + tanıtım reels'i; Çarşamba ≤60 sn merak short'u; Cumartesi 90 sn–3 dk günlük hayat/gündem reels'i.
- Modül 2–8'in yalnızca ilk bölümü YouTube'da açık; tüm bölümler LMS'te.

## 6. Yasal ve ödeme takvimi
- 15 Oca: iş sözleşmeleri kontrolü · 31 Oca: mali müşavir, vergi kaydı, ETBİS sorusu
- 14 Şub: iyzico/PayTR başvurusu · 28 Şub: KVKK, açık rıza, çerez, mesafeli satış, ön bilgilendirme, iade metinleri (uzman kontrolü)
- 7 Mar: test + küçük gerçek ödeme/iade testi · 15–21 Mar: uçtan uca test · 22 Mar: satış
- Ön kayıt formu: asgari alan; pazarlama izni ayrı ve isteğe bağlı; sunucu doğrulama, spam koruması, saklama/silme politikası.

## 7. ChatGPT'nin ilk görevi — Faz 0 (salt okunur)
1. `nejdettutcom-lms` kaynağını ve `TESLIM/` altındaki Ahlas parçalarını incele.
2. Teknik durum raporu: yapı, eksikler, güvenlik ve KVKK riskleri.
3. ahlasegitim.com site haritası ve sayfa yapısı önerisi.
4. İçerik katmanı önerisi.
5. Veritabanı planı (ayrı Supabase projesi, tablolar, yetkiler, yedek).
6. Raporu PR olarak `KOORDINASYON/` altına koy → Claude inceler → Nejdet onaylar → Faz 1.
