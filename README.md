# Kodfuture — Gelecek bugünden başlar.

**Yapay zekâ • Yazılım • Teknoloji**

Bu depo, Kodfuture ana web sitesi, LMS ve **Nejdet TUT · Claude · ChatGPT** arasındaki teknik koordinasyon merkezidir.

- Ana site hedefi: `https://kodfuture.com`
- LMS hedefi: `https://atolye.kodfuture.com`
- Marka: **Kodfuture**
- Slogan: **Gelecek bugünden başlar.**
- Sosyal kullanıcı adı hedefi: **@kodfuturetr**
- Lansman hedefi: **22 Mart 2027**

> Alan adları, sosyal hesaplar ve GitHub repo adı için raporlanan müsaitlik; satın alma/açılış/sahiplik kanıtı değildir. Nejdet doğrulayana kadar adresler hedef olarak değerlendirilir.

## Önce bunları oku
1. [`KOORDINASYON/TALIMAT.md`](KOORDINASYON/TALIMAT.md) — marka, roller, yetki sınırları ve onay akışı
2. [`KOORDINASYON/DURUM.md`](KOORDINASYON/DURUM.md) — mevcut durum ve bekleyen doğrulamalar
3. [`KOORDINASYON/KARARLAR.md`](KOORDINASYON/KARARLAR.md) — Nejdet'in tarihli kararları
4. [`KOORDINASYON/CLAUDE_KODFUTURE_GECIS.md`](KOORDINASYON/CLAUDE_KODFUTURE_GECIS.md) — Claude için uygulanabilir marka geçiş görevi
5. [`KOORDINASYON/PLAN_FAZ1.md`](KOORDINASYON/PLAN_FAZ1.md) — onaylı teknik plan

## Geliştirme
Node.js 22 ve pnpm 10 gerekir. `pnpm install` ardından ana site için `pnpm dev:web`, LMS için ayrı terminalde `pnpm dev:lms` çalıştırın. İki uygulamayı aynı anda başlatırken LMS komutuna `-- --port 3001` ekleyin.

- `apps/web`: ana web sitesi
- `apps/lms`: öğrenci öğrenme alanı
- `packages/content`: Python kursu içeriği (Modül 1 dersleri, Modül 2–8 müfredatı), site adresleri ve sosyal hesaplar — iki uygulama da buradan okur
- `packages/content-schema`: kurs/modül/ders içerik şemaları
- `scripts/video-kimlikleri.mjs`: YouTube'a yüklenen videoların kimliklerini ders içeriğine yazar (`node scripts/video-kimlikleri.mjs <yukleme_durumu.json>`)

LMS derlemesinde tarayıcıda Python çalıştıran Pyodide dosyaları npm paketinden `apps/lms/public/pyodide` altına kopyalanır (Git'e girmez, dış CDN kullanılmaz).

### Vercel kurulumu (Nejdet yapar)
İki ayrı proje: Root Directory `apps/web` → `kodfuture.com`, `apps/lms` → `atolye.kodfuture.com`. Framework: Next.js, kurulum komutu varsayılan (pnpm). Ortam değişkeni gerekmez; adresler farklı olacaksa `NEXT_PUBLIC_SITE_URL` ve `NEXT_PUBLIC_LMS_URL` verilir.

## Altın kural
`main` dalına doğrudan yazılmaz; değişiklikler `AGENTS.md` “Değişiklik akışı”na göre PR, yeşil CI ve inceleme ile girer. Nejdet'in açık onayı olmadan hiçbir şey canlıya alınmaz; ödeme, yasal metin, nihai marka varlığı, video tarihleri ve hesap/DNS işlemleri Nejdet'e aittir.

### Test önizlemesi (canlı değil)
`KF_ONIZLEME=1` ile statik dışa aktarma yapılır, `scripts/onizleme/donustur.py` çıktıyı Claude yapıtı önizlemesine çevirir (göreli yollar; ders alanı `atolye/` altında). Önizlemede "Çalıştır" Brython ile çalışır; gerçek sitede Pyodide (CPython) kullanılır.
