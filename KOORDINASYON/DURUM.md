# DURUM — her oturum sonunda güncelle

_Son güncelleme: 29.11.2026 21:30 · Claude_

**Rol değişikliği (29.11):** Tüm üretim işi Claude'da; ChatGPT yalnızca PR inceler. Nejdet'in yapacağı: ChatGPT'nin GitHub erişimini yalnızca okuma/yorum olacak şekilde sınırlamak.

## Marka geçişi
- Aktif eğitim markası: **Kodfuture**
- Slogan: **Gelecek bugünden başlar.**
- Hedef sosyal kullanıcı adı: **@kodfuturetr**
- Hedef ana site: `kodfuture.com` · LMS: `atolye.kodfuture.com`
- Marka raporu: Nejdet'in 29.11.2026 tarihli metni incelendi. Kaynak: Nejdet'in 29.11.2026 tarihli marka raporu (depoya eklenmedi).
- Alan adı ve hesap sahipliği, GitHub repo rename ve DNS henüz bu çalışma kapsamında doğrulanmadı; yalnızca Nejdet işlem yapar.
- Resmî renk/tipografi kararlaştırıldı (KARARLAR 29.11). Logo ve maskot için resmî “Kodfuture Marka Kılavuzu.zip” SVG dosyaları bekleniyor.
- Ahlas AI ayrı proje; bu marka geçişinde değiştirilmez.

| Kim | Şu an | Bekleyen | Sıradaki |
|---|---|---|---|
| Nejdet | Marka, alan adı yapısı ve rol değişikliği kararları verildi | Domain/hesap satın alma kanıtları; GitHub repo rename; resmî kılavuz ZIP'i; ChatGPT erişimini okuma/yorum yapmak; Modül 1 yayın tarihi; marka vekili kontrolü | Supabase test projesi (20 Aralık'a kadar) |
| Claude | Tüm üretim: web/LMS iskeleti (PR #9), marka paketi (PR #10), koordinasyon | Resmî SVG'ler; video dosyalarına bilgisayar klasör erişimi | İçerik şeması, animasyon geçiş önizlemesi, Modül 1 marka revizyonları, nejdettut.com kartı |
| ChatGPT | Yalnızca PR incelemesi (29.11'den itibaren) | Erişimin okuma/yorum olarak sınırlanması | Açık PR'lara inceleme yorumu |

## Teknik PR durumu
- PR #3, #4, #6 ve #7: 29.11.2026 itibarıyla merge edildi.
- PR #8: merge edildi (Faz 1 planı onaylı).
- PR #9: ilk uygulama iskeleti açık PR olarak hazırlandı; Claude devraldı; marka düzeltmeleri yapıldı, CI yeşil, bağımsız inceleme tamam.
- Bu marka geçişi PR'ı yalnızca koordinasyon/marka yönergesi dokümanlarını günceller; web/LMS uygulama kodu, DNS, Supabase, Vercel veya canlı sistem değiştirmez.
- Faz 1 planı Nejdet tarafından 29.11.2026'da onaylandı; ilk iskelet kodlaması başladı.

## İçerik ve video
- **Video yayın tarihleri yalnızca Nejdet tarafından belirlenir.** PR #7'deki 15 Aralık'a erteleme önerisi uygulanmadı; mevcut yayın takviminde değişiklik yapılmadı.
- Modül 1: 7 bölüm + modül girişi + tanıtım videosu (rapordaki kapsam); yeni intro, isim bandı, kapanış ve logo ile yeniden render planı.
- “Ahlas” geçen ses cümleleri yalnızca gerekli yerlerde yeniden üretilir; tüm videoların yeniden çekilmesi varsayılmaz.
- Colab/OBS dosya başlıkları ve dosya adları kontrol edilir; dosya yeniden adlandırma Nejdet onayı ve yedek sonrası.
- İçerik katmanına girecek ders/kurs dosyaları Claude tarafından doğrudan `content/` altında PR ile eklenir; `TESLIM/` yalnızca içerik dışı üretim/koordinasyon teslimleri içindir.

## Açık sorular / doğrulamalar
- [ ] `kodfuture.com`, `kodfuture.com.tr` ve `kodfuture.xyz` alan adlarının satın alındığı ve kayıt sahibinin Nejdet olduğu doğrulansın (KARARLAR 29.11: alan adı yapısı).
- [ ] Yönlendirme alan adlarında (`.com.tr`, `.xyz`) e-posta sahteciliğine karşı MX kaydı olmasın; `v=spf1 -all` ve `DMARC p=reject` kayıtları eklensin (DNS işlemi Nejdet'te).
- [ ] Instagram, YouTube, TikTok, X, GitHub, LinkedIn `@kodfuturetr` hesapları açıldı mı doğrulansın.
- [ ] GitHub depo adı `nejdettut/kodfuture` olarak Nejdet tarafından değiştirildi mi doğrulansın.
- [x] Resmî logo paketi alındı; K değişikliği yapıldı (`marka/logo/`).
- [ ] Modül 1 videoları yeni logo ile yeniden render (hedef Salı 1 Aralık) — video klasörüne erişim gerekiyor.
- [ ] Sosyal hesap adları @kodfuturetr olarak değiştirildi mi? (hesap işlemi Nejdet)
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
- [ ] Vercel bağlantısı/projeleri ve iki Preview URL'si doğrulansın; bu çalışma ortamında Vercel erişimi bulunmuyor.
- Not: Bu PR'da Supabase, DNS, domain, Vercel proje ayarları veya canlı sistem değiştirilmedi. Video yayın tarihleri Nejdet'in yetkisindedir.
