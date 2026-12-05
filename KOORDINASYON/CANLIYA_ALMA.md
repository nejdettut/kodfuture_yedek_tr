# Canlıya alma — kodfuture.com + atolye.kodfuture.com

_Hazırlayan: Claude · 04.12.2026 · Onay: Nejdet (04.12.2026, "hepsini yap")_

Alan adları (Natro, 01.12.2026 – 01.12.2027, sahibi Nejdet): `kodfuture.com`, `kodfuture.com.tr`, `kodfuture.xyz`.
Otomatik yenileme talimatı üçü için de verilmeli; .com.tr son yenileme 01.12.2027, diğerleri 02.12.2027.

Kodda adresler zaten `https://kodfuture.com` ve `https://atolye.kodfuture.com`; ortam değişkeni gerekmez.

## 1. Vercel — iki proje (tek depo)

Vercel → **Add New → Project** → GitHub'dan `nejdettut/ahlasegitim` seç. Aynı depoyu iki kez içe aktar:

| Ayar | Proje 1: `kodfuture-web` | Proje 2: `kodfuture-atolye` |
|---|---|---|
| Root Directory | `apps/web` | `apps/lms` |
| Framework | Next.js (otomatik) | Next.js (otomatik) |
| Install / Build | varsayılan (pnpm otomatik algılanır) | varsayılan |
| "Include files outside the root directory" | açık (varsayılan) | açık (varsayılan) |
| Ortam değişkeni | yok | yok |

İlk deploy bitince iki `*.vercel.app` önizleme adresi açılır; kontrol edilir.

## 2. Vercel → Domains

**kodfuture-web** projesi → Settings → Domains:
- `kodfuture.com` (ana)
- `www.kodfuture.com` → Redirect to `kodfuture.com` (308)
- `kodfuture.com.tr` → Redirect to `kodfuture.com` (308)
- `www.kodfuture.com.tr` → Redirect to `kodfuture.com`
- `kodfuture.xyz` → Redirect to `kodfuture.com`
- `www.kodfuture.xyz` → Redirect to `kodfuture.com`

**kodfuture-atolye** projesi → Settings → Domains:
- `atolye.kodfuture.com`

Vercel yönlendirmede adresin devamını korur (`kodfuture.com.tr/python` → `kodfuture.com/python`) ve SSL'i otomatik verir.

## 3. DNS — uygulanan (05.12.2026)

Vercel bu hesap için kendi değerlerini verdi; geçerli olanlar bunlar.

### kodfuture.com (Natro Profesyonel DNS, nameserver ns1/ns2.natrohost.com)
| Tür | Ad | Değer |
|---|---|---|
| A | `@` | `216.198.79.1` |
| CNAME | `www` | `ad569dc5a34bf724.vercel-dns-017.com` |
| CNAME | `atolye` | `2a482080ab03b4ac.vercel-dns-017.com` |

Bu alan adında Natro kurumsal e-posta kayıtları da duruyor (MX `mx-01/02.kurumsaleposta.com`, SPF, DKIM, `_dmarc p=none`, autodiscover). Dokunulmadı; Google Workspace kurulurken bunlar Workspace kayıtlarıyla değiştirilecek.

### kodfuture.com.tr ve kodfuture.xyz (nameserver → Vercel DNS)
Natro'da bu iki alan adında DNS yönetimi ücretli olduğu için nameserver'lar `ns1.vercel-dns.com` / `ns2.vercel-dns.com` yapıldı. Kayıtlar Vercel → Domains → DNS Records'ta:
- Vercel'in otomatik ALIAS kayıtları (apex ve `*`)
- TXT `@` → `v=spf1 -all`
- TXT `_dmarc` → `v=DMARC1; p=reject`
- MX yok.

## 4. Kontrol listesi
- [x] Vercel'de iki proje deploy oldu (`kodfuture-web`, `kodfuture-atolye`), 05.12.2026.
- [x] `https://kodfuture.com` açılıyor (05.12.2026).
- [x] `https://www.kodfuture.com` → `kodfuture.com`'a gidiyor.
- [x] `https://atolye.kodfuture.com` açılıyor; defter (200) ve Pyodide dosyaları (200) sunuluyor.
- [ ] `kodfuture.com.tr/python` ve `kodfuture.xyz/python` → `kodfuture.com/python` (nameserver yayılması bekleniyor; .tr birkaç saat sürebilir).
- [ ] Videolardaki/açıklamalardaki linkler açılıyor.
- [ ] Google Search Console'a `kodfuture.com` eklendi, `sitemap.xml` gönderildi.
- [ ] nejdettut.com ana sayfasına Kodfuture kartı (Claude'un işi, ayrı depo).

DNS yayılması genelde 5–30 dk, en geç 48 saat.
