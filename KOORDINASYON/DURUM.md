# DURUM — her oturum sonunda güncelle

_Son güncelleme: 29.11.2026 · Claude_

## Marka geçişi
- Aktif eğitim markası: **Kodfuture**
- Slogan: **Gelecek bugünden başlar.**
- Hedef sosyal kullanıcı adı: **@KodfutureTR**
- Hedef ana site: `kodfuture.com` · LMS: `atolye.kodfuture.com`
- Marka raporu: Nejdet'in 29.11.2026 tarihli metni incelendi. Kaynak: Nejdet'in 29.11.2026 tarihli marka raporu (depoya eklenmedi).
- Alan adı ve hesap sahipliği, GitHub repo rename ve DNS henüz bu çalışma kapsamında doğrulanmadı; yalnızca Nejdet işlem yapar.
- Logo Yön 1 ve Palet A önerilen yönler; nihai görsel onay bekleniyor.
- Ahlas AI ayrı proje; bu marka geçişinde değiştirilmez.

| Kim | Şu an | Bekleyen | Sıradaki |
|---|---|---|---|
| Nejdet | Kodfuture marka adını ve sloganını belirledi | Domain/hesap satın alma kanıtları; GitHub repo rename; logo/palet nihai onayı; marka vekili kontrolü | 29–30 Kasım hesap/domain; 1–7 Aralık logo yönü |
| Claude | Kodfuture geçiş yönergesi hazırlandı | Nejdet'in logo/palet onayı ve varlık dosyaları | Animasyonlar, Modül 1 video marka revizyonları, thumbnail/açıklamalar, nejdettut.com kartı |
| ChatGPT | Faz 1 planı ve Claude inceleme düzeltmeleri için PR #8 açıldı | PR #8 Claude incelemesi ve Nejdet'in merge kararı; repo rename sonrası erişim teyidi | PR #8 merge edilirse 7 Aralık'ta yalnızca web/LMS iskeleti |

## Teknik PR durumu
- PR #3, #4, #6 ve #7: 29.11.2026 itibarıyla merge edildi.
- PR #8: merge edildi (29.11.2026).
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
- [ ] `kodfuture.com`, `kodfuture.net`, `kodfuture.com.tr` alan adlarının satın alındığı doğrulansın.
- [ ] Instagram, YouTube, TikTok, X, GitHub, LinkedIn `@KodfutureTR` hesapları açıldı mı doğrulansın.
- [ ] GitHub depo adı `nejdettut/kodfuture` olarak Nejdet tarafından değiştirildi mi doğrulansın.
- [ ] Logo Yön 1 ve Palet A nihai olarak onaylandı mı?
- [ ] Marka vekili 41. sınıf ve ilgili sınıflar için son kontrol yaptı mı?
- [ ] Ahlas AI adı ayrı projede korunuyor mu? (Bu PR karar vermez; değişiklik yapılmaz.)
- [x] PR #3, #4, #6 ve #7 merge edildi.
- [x] PLAN_FAZ1.md Nejdet tarafından 29.11.2026'da onaylandı.
- [x] PR #8 merge edildi.
- [ ] PR #9 gözden geçirilip Nejdet tarafından onaylansın.


## Faz 1 uygulama durumu — 29.11.2026
- [x] PR #8 merge edildi; Faz 1 kodlaması için plan kapısı açıldı (merge commit: b0cc002).
- [x] `feat/faz1-monorepo-iskelet` dalında iki Next.js uygulamasının ilk arayüz iskeleti oluşturuldu: `apps/web` ve `apps/lms`.
- [x] pnpm workspace ve ortak `packages/content-schema` Zod şeması eklendi.
- [x] GitHub Actions: pnpm install, typecheck ve Next.js build başarılı.
- [x] pnpm lockfile ayrı commit ile eklensin ve CI frozen-lockfile moduna geçirilsin.
- [ ] Vercel bağlantısı/projeleri ve iki Preview URL'si doğrulansın; bu çalışma ortamında Vercel erişimi bulunmuyor.
- Not: Bu PR'da Supabase, DNS, domain, Vercel proje ayarları veya canlı sistem değiştirilmedi. Video yayın tarihleri Nejdet'in yetkisindedir.
