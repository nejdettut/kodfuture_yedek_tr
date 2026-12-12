# Kodfuture duman testleri (Playwright)

Üretime kırık sayfa gitmesin diye `kontrol.yml` iş akışı her PR ve `main` push'unda bu testleri çalıştırır.

## Yerelde çalıştırma

```bash
pnpm install
pnpm --filter @kodfuture/web build && pnpm --filter @kodfuture/lms build
(cd apps/web && pnpm exec next start -p 3000) &
(cd apps/lms && pnpm exec next start -p 3001) &
pnpm --filter @kodfuture/tests exec playwright install chromium   # bir kez
pnpm --filter @kodfuture/tests test
```

- Adresler: `WEB_URL` (varsayılan `http://localhost:3000`), `LMS_URL` (varsayılan `http://localhost:3001`).
- Tarayıcı indirilemiyorsa: `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/google-chrome`.
- Tek proje: `--project=web` ya da `--project=lms`.

## Kapsam

- **web**: tüm rotalar (`/`, `/egitimler`, `/python`, `/egitmen`, `/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik`, `/ucretsiz-dersler`, `/hangi-egitim`, `/baglantilar`, `/egitimler/<alan>`) için 200, tek `<h1>`, `<title>`, `og:image`, konsol hatası yok; `/hangi-egitim` testi sonuca kadar; 390px mobil menü; bekleme listesi formu (Supabase isteği `page.route` ile taklit edilir, gerçek kayıt YAPILMAZ; onay kutusu zorunlu); 404 durum kodu.
- **lms**: `/`, kurs sayfası, Modül 1'in tüm dersleri + `modul-2-giris` (200, video ya da "yayın" yer tutucusu), "Dersi tamamladım" → `localStorage` `kf-ilerleme-v1`, `/rozet`, 404.

Yeni Modül 1 dersi eklenince `packages/content`'ten otomatik gelir. Yeni web rotası eklenince `web.sayfalar.spec.ts` içindeki `YOLLAR` listesine ekle.

## Bağlantı izleme

`link-kontrol.yml` her Pazartesi 06:00 UTC'de (ve elle) iki sitenin sitemap sayfalarını lychee ile tarar; kırık bağlantı varsa "Kırık bağlantı raporu" sorununu açar/günceller (GitHub sahibine e-posta gönderir). YouTube, Instagram, WhatsApp, LinkedIn hariçtir.
