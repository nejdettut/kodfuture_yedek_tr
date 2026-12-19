# DURUM — her oturum sonunda güncelle

> **CANLI (11.12.2026, Nejdet onayıyla): Bu depo artık kodfuture.com ve atolye.kodfuture.com'u yayınlıyor.**
> Vercel: kodfuture-web (apps/web) → kodfuture.com · kodfuture-atolye (apps/lms) → atolye.kodfuture.com · kodfuture-yedek-tr (KF_NOINDEX=1) → kodfuture.com.tr · kodfuture-atolye-tr (KF_NOINDEX=1) → atolye.kodfuture.com.tr. `main`'e her birleştirme dördüne de yayınlanır.
> Eski depo ahlasegitim yayından kaldırıldı (silinmedi). Taşımada eksik olan #24 (3 öğrenci görüşü) buraya aktarıldı. Geri dönüş: kodfuture-web → Deployments → 7feebb8 → Instant Rollback.
> 12.12.2026: gizlilik metni Nejdet onayıyla yayımlandı (taslak kaldırıldı, indekslenebilir); 49 Google yorumu Nejdet'in 11.12 taşıma talimatıyla yayında. Altbilgiye nejdettut.com bağlantısı, rozet sayfasına "Modül 2'ye geç" düğmesi eklendi.
> 13.12.2026: Vercel Web Analytics (panelden açılması bekleniyor), JSON-LD, sayfa OG görselleri, hız iyileştirmeleri yayında. Yeni kayıt e-posta bildirimi Supabase'de kurulu; Resend anahtarı bekleniyor (KOORDINASYON/BILDIRIM_KURULUM.md).
> 13.12.2026 (gece): Web Analytics açık; bildirimler bildirim@kodfuture.com'dan; Playwright kalite kapısı (Kontrol workflow) + haftalık bağlantı taraması; Colab'da aç; ders metinleri (M1 + M2 Giriş, video açılınca); atölye PWA; İpuçları bölümü (3 yazı, Nejdet onayı).
> 13.12.2026: **`gelistirme` dalı** açıldı (test sitesi kodfuture.com.tr için). Test bandı, formların test sitesinde kayıt yapmaması, .com.tr iç bağlantıları ve dal için Kontrol. Ayrıntı ve Nejdet'in Vercel adımı: `KOORDINASYON/GELISTIRME_DALI.md`. `main` değişmedi.
> 18–19.12.2026 (`gelistirme`, test sitesi): yeni arayüz 1. tur (sade menü, "Nereden başlamak istersin?", e-posta formu, maskot artıkları temizlendi) ve **Eğitim Programları ve Yol Haritası** (Nejdet, 10.12 raporu): 6 program (`packages/content/src/programlar.ts`; Eğitmen Eğitimleri 6. sırada, Nejdet 19.12), Rust 8 modül/58 ders müfredatı, Öğren→Kodla→Geliştir→Üret; Atölye çok kurslu katalog. Bekleme listesi formu yeni program adını veritabanı reddederse "genel" + `kaynak=...|program:<slug>` olarak kaydeder. Supabase MCP 19.12'de veritabanına bağlanamadı (parola reddi); `bekleme_listesi.alan` kısıtı kontrol edilemedi. `main`'e geçiş yalnızca Nejdet'in açık onayıyla.
> **Açık iş:** ahlasegitim PR #22 (Modül 2 Giriş, 25.12) bitince buraya taşınacak; Sidebar/ders sayfası/ücretsiz dersler yeni tasarımla elle birleştirilecek.

_Son güncelleme: 05.12.2026 11:30 · Claude_

**Rol değişikliği (29.11):** Tüm üretim işi Claude'da; ChatGPT yalnızca PR inceler. Nejdet'in yapacağı: ChatGPT'nin GitHub erişimini yalnızca okuma/yorum olacak şekilde sınırlamak.

## Marka geçişi
- Aktif eğitim markası: **Kodfuture**
- Slogan: **Gelecek bugünden başlar.**
- Hedef sosyal kullanıcı adı: **@kodfuturetr**
- Hedef ana site: `kodfuture.com` · LMS: `atolye.kodfuture.com`
- Marka raporu: Nejdet'in 29.11.2026 tarihli metni incelendi. Kaynak: Nejdet'in 29.11.2026 tarihli marka raporu (depoya eklenmedi).
- Alan adı ve hesap sahipliği, GitHub repo rename ve DNS henüz bu çalışma kapsamında doğrulanmadı; yalnızca Nejdet işlem yapar.
- Resmî renk/tipografi kararlaştırıldı (KARARLAR 29.11). Resmî logo paketi alındı; yazılı logolarda K harfi K simgesiyle değiştirildi (`marka/logo/`, güncel paket `Kodfuture_Logo_Vektor_v2.zip`).
- Ahlas AI ayrı proje; bu marka geçişinde değiştirilmez.

| Kim | Şu an | Bekleyen | Sıradaki |
|---|---|---|---|
| Nejdet | Marka, alan adı yapısı ve rol değişikliği kararları verildi | Domain/hesap satın alma kanıtları; GitHub repo rename; video klasörü erişimi (Claude için); ChatGPT erişimini okuma/yorum yapmak; Modül 1 yayın tarihi; marka vekili kontrolü | Supabase test projesi (20 Aralık'a kadar) |
| Claude | Tüm üretim: web/LMS iskeleti (PR #9), marka paketi (PR #10), koordinasyon | Video dosyalarına bilgisayar klasör erişimi | İçerik şeması, animasyon geçiş önizlemesi, Modül 1 marka revizyonları, nejdettut.com kartı |
| ChatGPT | Yalnızca PR incelemesi (29.11'den itibaren) | Erişimin okuma/yorum olarak sınırlanması | Açık PR'lara inceleme yorumu |

## Teknik PR durumu
- PR #3, #4, #6 ve #7: 29.11.2026 itibarıyla merge edildi.
- PR #8: merge edildi (Faz 1 planı onaylı).
- PR #9: ilk uygulama iskeleti açık PR olarak hazırlandı; Claude devraldı; marka düzeltmeleri yapıldı, CI yeşil, bağımsız inceleme tamam.
- Hiçbir PR DNS, Supabase, Vercel veya canlı sistemi değiştirmez; web/LMS kodu yalnızca PR ile değişir.
- Faz 1 planı Nejdet tarafından 29.11.2026'da onaylandı; ilk iskelet kodlaması başladı.

## İçerik ve video
- **Video yayın tarihleri yalnızca Nejdet tarafından belirlenir.** PR #7'deki 15 Aralık'a erteleme önerisi uygulanmadı; mevcut yayın takviminde değişiklik yapılmadı.
- Modül 1: 7 bölüm + modül girişi + tanıtım videosu (rapordaki kapsam); yeni intro, isim bandı, kapanış ve logo ile yeniden render planı.
- “Ahlas” geçen ses cümleleri yalnızca gerekli yerlerde yeniden üretilir; tüm videoların yeniden çekilmesi varsayılmaz.
- Colab/OBS dosya başlıkları ve dosya adları kontrol edilir; dosya yeniden adlandırma Nejdet onayı ve yedek sonrası.
- İçerik katmanına girecek ders/kurs dosyaları Claude tarafından doğrudan `content/` altında PR ile eklenir; `TESLIM/` yalnızca içerik dışı üretim/koordinasyon teslimleri içindir.

## Açık sorular / doğrulamalar
- [x] `kodfuture.com`, `kodfuture.com.tr` ve `kodfuture.xyz` Natro'da aktif (01.12.2026 – 01.12.2027), Nejdet'in panel listesiyle doğrulandı (04.12.2026). Otomatik yenileme talimatı verilmeli.
- [x] **Canlı (05.12.2026):** kodfuture.com ve atolye.kodfuture.com Vercel'de yayında; www → apex 308. Ayrıntı `CANLIYA_ALMA.md`.
- [ ] kodfuture.com.tr / kodfuture.xyz yönlendirmesi: nameserver Vercel'e alındı, yayılma bekleniyor.
- [ ] Google Search Console + sitemap; Google Workspace (Natro kurumsal e-posta kayıtları değişecek).
- [ ] Yönlendirme alan adlarında (`.com.tr`, `.xyz`) e-posta sahteciliğine karşı MX kaydı olmasın; `v=spf1 -all` ve `DMARC p=reject` kayıtları eklensin (DNS işlemi Nejdet'te).
- [ ] Instagram, YouTube, TikTok, X, GitHub, LinkedIn hesapları açıldı mı ve kullanıcı adı `@kodfuturetr` mı doğrulansın (hesap işlemi Nejdet).
- [ ] GitHub depo adı `nejdettut/kodfuture` olarak Nejdet tarafından değiştirildi mi doğrulansın.
- [x] Resmî logo paketi alındı; K değişikliği yapıldı (`marka/logo/`).
- [ ] Modül 1 videoları yeni logo ile yeniden render (hedef Salı 1 Aralık) — video klasörüne erişim gerekiyor.
- [ ] Marka vekili 41. sınıf ve ilgili sınıflar için son kontrol yaptı mı?
- [ ] Ahlas AI adı ayrı projede korunuyor mu? (Bu PR karar vermez; değişiklik yapılmaz.)
- [x] PR #3, #4, #6 ve #7 merge edildi.
- [x] PLAN_FAZ1.md Nejdet tarafından 29.11.2026'da onaylandı.
- [x] PR #8 merge edildi.
- [x] PR #9 bağımsız inceleme + yeşil CI ile Claude tarafından merge edildi (rol değişikliği yetkisi).


## Faz 1 uygulama durumu — 29.11.2026
- [x] PR #8 merge edildi; Faz 1 kodlaması için plan kapısı açıldı (merge commit: b0cc002).
- [x] `feat/faz1-monorepo-iskelet` dalında iki Next.js uygulamasının ilk arayüz iskeleti oluşturuldu: `apps/web` ve `apps/lms`.
- [x] pnpm workspace ve ortak `packages/content-schema` Zod şeması eklendi.
- [x] GitHub Actions: pnpm install, typecheck ve Next.js build başarılı.
- [x] pnpm lockfile ayrı commit ile eklensin ve CI frozen-lockfile moduna geçirilsin.
- [x] Vercel projeleri `kodfuture-web` (apps/web) ve `kodfuture-atolye` (apps/lms) açıldı, 05.12.2026.
- Not: Bu PR'da Supabase, DNS, domain, Vercel proje ayarları veya canlı sistem değiştirilmedi. Video yayın tarihleri Nejdet'in yetkisindedir.
