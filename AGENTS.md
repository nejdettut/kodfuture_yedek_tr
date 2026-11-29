# AGENTS.md — Bu depoda çalışan yapay zekâlar için kurallar

Bu depoda iki yapay zekâ çalışır: **ChatGPT** ve **Claude**. Proje sahibi ve tek onay yetkilisi **Nejdet TUT**'tur. Aktif eğitim markası **Kodfuture**; sloganı **“Gelecek bugünden başlar.”**

## Her oturumun başında
1. `KOORDINASYON/TALIMAT.md` oku (bağlayıcı marka, görev ve yetki kuralları).
2. `KOORDINASYON/KARARLAR.md` ve `KOORDINASYON/DURUM.md` oku.
3. `KOORDINASYON/PLAN_FAZ1.md` oku. KARARLAR.md'de plan onayı ve planı güncelleyen PR'ın merge edildiği açıkça kayıtlı değilse Faz 1 kodlamasına başlama.
4. Claude isen `KOORDINASYON/CLAUDE_KODFUTURE_GECIS.md` dosyasını da her oturumda oku.
5. Sana atanmış açık issue ve PR'lara bak.

## Yetki sınırları
- **ChatGPT:** yalnızca Kodfuture ana web sitesi ve LMS uygulama kodu (site, LMS, ön kayıt, ödeme entegrasyonu, test ve teknik dokümantasyon).
- **Claude:** marka görsel kimliği, ders/video/ses/medya, sosyal içerik, `content/` altındaki ders içeriği PR'ları, `nejdettut.com` yönlendirme kartı ve Kodfuture dışındaki diğer projeler (Ahlas AI dahil); ayrıntılı marka görevleri `KOORDINASYON/CLAUDE_KODFUTURE_GECIS.md` içindedir.
- **Nejdet:** alan adı satın alma, DNS, sosyal hesap açma, GitHub repo rename, e-posta/ödeme hesabı ve nihai onay.
- Claude, Kodfuture web/LMS uygulama kodunu ChatGPT teknik incelemesi ve Nejdet onayı olmadan değiştiremez.
- Ortak dosyalarda: issue → ayrı dal → PR → diğer yapay zekâ inceler → **Nejdet onaylar** → merge.
- `main` dalına doğrudan yazılmaz. Hiçbir şey Nejdet'in açık onayı olmadan canlıya alınmaz.

## Marka kuralları
- Marka adı yalnızca **Kodfuture** yazılır (tek kelime, büyük F yok).
- Slogan: **Gelecek bugünden başlar.**
- Sosyal kullanıcı adı hedefi: **@KodfutureTR**; hesap sahipliği Nejdet doğrulayana kadar açılmış sayılmaz.
- **Ahlas AI** ayrı projedir; ismi/klasörleri bu eğitim markası değişikliğiyle değiştirilmez.
- Logo Yön 1 ve Palet A öneridir; Nejdet nihai görsel onayı vermeden final varlık sayılmaz.
- Marka taraması hukuki görüş veya tescil garantisi değildir.

## Yasaklar
- Şifre, API anahtarı, `.env` içeriği depoya veya sohbete yazılmaz.
- Öğrenci yorumu, başarı oranı, öğrenci sayısı, fiyat, süre uydurulmaz; doğrulanmamış bilgi kesin bilgi gibi yazılmaz.
- Büyük medya dosyaları (mp4, wav, webm) depoya konmaz; onaylı Kodfuture ortak Drive alanı kullanılır.
- Domain/DNS/repo rename/sosyal hesap işlemi yapmaya veya canlıya almaya çalışma.

## Oturum sonunda
`KOORDINASYON/DURUM.md` dosyasını PR içinde güncelle (ne yapıldı, ne bekliyor, sıradaki iş).
