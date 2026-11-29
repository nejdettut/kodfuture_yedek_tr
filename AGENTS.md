# AGENTS.md — Bu depoda çalışan yapay zekâlar için kurallar

Proje sahibi ve nihai onay yetkilisi **Nejdet TUT**'tur. Aktif eğitim markası **Kodfuture**; sloganı **“Gelecek bugünden başlar.”**

**29.11.2026 itibarıyla:** Tüm üretim işini **Claude** yapar (web sitesi, LMS, içerik, video, marka). **ChatGPT** yalnızca PR inceler; depoya kod yazmaz, PR açmaz, merge etmez.

## Her oturumun başında
1. `KOORDINASYON/TALIMAT.md` oku (bağlayıcı marka, görev ve yetki kuralları).
2. `KOORDINASYON/KARARLAR.md` ve `KOORDINASYON/DURUM.md` oku.
3. `KOORDINASYON/PLAN_FAZ1.md` oku (onaylı; KARARLAR 29.11).
4. Claude isen `KOORDINASYON/CLAUDE_KODFUTURE_GECIS.md` dosyasını da oku.
5. Açık issue ve PR'lara bak.

## Roller
- **Claude (üretici):** Kodfuture web sitesi ve LMS kodu, `content/` ders içeriği, marka varlıkları, ders videoları, ses, sosyal medya içerikleri, `nejdettut.com` yönlendirme kartı ve Kodfuture dışındaki diğer projeler (Ahlas AI dahil; adı değiştirilmez).
- **ChatGPT (incelemeci):** Açılan PR'ları okur, bulgularını PR yorumu olarak yazar. Dosya değiştirmez, dal/PR açmaz, merge etmez.
- **Nejdet:** alan adı, DNS, Vercel, Supabase, ödeme ve sosyal hesaplar; nihai marka onayı; video yayın tarihleri; canlıya alma onayı.

## Değişiklik akışı
1. `main` dalına doğrudan yazılmaz. Issue (gerekirse) → ayrı dal (`claude/...`) → PR (kapsam, test, geri dönüş).
2. CI (typecheck + build) yeşil olmalı.
3. İnceleme: ChatGPT'nin PR yorumu **veya** Claude'un işi görmemiş bağımsız bir inceleme ajanıyla yaptığı kontrol. Bulgular PR'da yanıtlanır.
4. **Merge:** Claude, 1–3 tamamsa kod, içerik ve doküman PR'larını merge edebilir (Nejdet'in 29.11.2026 yetkisi).
5. **Nejdet'in açık onayı olmadan yapılmayanlar:** canlıya alma / production deploy; ders içeriğinin doğruluk ve yayın uygunluğu onayı (Nejdet onaylamadan `content/` dersi yayımlanmış sayılmaz); ödeme akışı ve yasal metinlerin yayını; nihai logo, maskot ve renk varlıklarının "final" ilan edilmesi; video yayın tarihleri; alan adı, DNS, GitHub repo rename, sosyal hesap açma, hesap, Vercel ve Supabase işlemleri.
6. Ödeme, kimlik doğrulama ve kişisel veri işleyen kod PR'larında bağımsız ajan yetmez; ChatGPT incelemesi de alınır.

## Marka kuralları
- Marka adı yalnızca **Kodfuture** (tek kelime, büyük F yok). Slogan: **Gelecek bugünden başlar.**
- Sosyal kullanıcı adı hedefi **@kodfuturetr**; Nejdet doğrulayana kadar açılmış sayılmaz.
- Resmî renk ve tipografi: TALIMAT §3. Logo yeniden çizilmez; yalnızca resmî SVG dosyaları kullanılır.

## Yasaklar
- Şifre, API anahtarı ve `.env` içeriği depoya veya sohbete yazılmaz.
- Öğrenci yorumu, başarı oranı, öğrenci sayısı, fiyat ve süre uydurulmaz.
- Büyük medya dosyaları (mp4, wav, webm) depoya konmaz.
- Doğrulanmamış bilgi kesin bilgi gibi yazılmaz.
- Marka tarama raporu hukuki görüş değildir.

## Oturum sonunda
`KOORDINASYON/DURUM.md` dosyasını PR içinde güncelle (ne yapıldı, ne bekliyor, sıradaki iş).
