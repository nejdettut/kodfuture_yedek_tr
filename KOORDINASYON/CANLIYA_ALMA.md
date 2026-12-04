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

## 3. Natro → DNS kayıtları

Natro paneli → Alan Adlarım → alan adı → **DNS Yönetimi**. Varsayılan Natro A/CNAME kayıtları (park sayfası) silinir; aşağıdakiler girilir. Vercel Domains ekranı farklı bir değer gösterirse **Vercel'in gösterdiği değer** geçerlidir.

### kodfuture.com
| Tür | Ad | Değer |
|---|---|---|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |
| CNAME | `atolye` | `cname.vercel-dns.com` |

E-posta kayıtları (MX/SPF/DKIM/DMARC) Google Workspace açılınca eklenecek; o zamana kadar bu alan adında MX yok.

### kodfuture.com.tr ve kodfuture.xyz (ikisinde aynı)
| Tür | Ad | Değer |
|---|---|---|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |
| TXT | `@` | `v=spf1 -all` |
| TXT | `_dmarc` | `v=DMARC1; p=reject` |

MX kaydı olmaz (bu alan adları e-posta göndermez/almaz).

## 4. Kontrol listesi
- [ ] Vercel'de iki proje deploy oldu, önizleme adresleri açılıyor.
- [ ] `https://kodfuture.com` açılıyor, SSL geçerli.
- [ ] `https://www.kodfuture.com` → `kodfuture.com`'a gidiyor.
- [ ] `https://atolye.kodfuture.com` açılıyor; Modül 1 dersinde "Çalıştır" kodu çalıştırıyor.
- [ ] `kodfuture.com.tr/python` ve `kodfuture.xyz/python` → `kodfuture.com/python`.
- [ ] Videolardaki/açıklamalardaki linkler açılıyor.
- [ ] Google Search Console'a `kodfuture.com` eklendi, `sitemap.xml` gönderildi.
- [ ] nejdettut.com ana sayfasına Kodfuture kartı (Claude'un işi, ayrı depo).

DNS yayılması genelde 5–30 dk, en geç 48 saat.
