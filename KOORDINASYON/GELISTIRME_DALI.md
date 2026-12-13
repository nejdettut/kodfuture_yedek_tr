# Geliştirme dalı ve test sitesi (13.12.2026)

`gelistirme` dalı, yeni arayüz denemesinin ve her türlü denemenin yapıldığı yerdir.
`main` = canlı site (kodfuture.com). `gelistirme` = test sitesi (kodfuture.com.tr).

| Dal | Yayınlandığı yer | Vercel projesi |
|---|---|---|
| `main` | kodfuture.com, atolye.kodfuture.com | kodfuture-web, kodfuture-atolye |
| `gelistirme` | kodfuture.com.tr, atolye.kodfuture.com.tr | kodfuture-yedek-tr, kodfuture-atolye-tr |

## Vercel bağlantısı

**Yapıldı (13.12.2026 09:10, Nejdet'in talimatıyla Claude):** kodfuture-yedek-tr ve kodfuture-atolye-tr Production Branch = `gelistirme`.

### Adımlar (kayıt için)

İki test projesinde (kodfuture-yedek-tr ve kodfuture-atolye-tr):

1. Settings → Environments → **Production** → Branch Tracking: `main` yerine **`gelistirme`** yaz, kaydet.
2. Deployments → en üstteki `gelistirme` yayınının ⋯ menüsü → **Redeploy** (ya da dala yeni bir değişiklik gelmesini bekle).
3. Environment Variables'da **KF_NOINDEX=1** olduğunu kontrol et (zaten var).

Canlı projelere (kodfuture-web, kodfuture-atolye) dokunulmaz; onlar `main`'de kalır.

## Test sitesinde kendiliğinden olanlar (KF_NOINDEX=1)

- Sayfanın üstünde sarı **TEST SİTESİ** şeridi: yayındaki dal ve sürüm (commit) görünür.
- Bekleme listesi ve ders sonu formları **veritabanına yazmaz, e-posta bildirimi göndermez**; form başarılı görünür.
- Google'a kapalı (noindex + robots disallow).
- Site içi bağlantılar .com.tr adreslerine gider (NEXT_PUBLIC_SITE_URL / NEXT_PUBLIC_LMS_URL tanımlı değilse).

Canlı sitede bu kodun hiçbir etkisi yoktur (derlemede tamamen atılır).

## Çalışma akışı

1. Deneme işleri `gelistirme`'den açılan dallarda yapılır (`arayuz/...`), PR ile **`gelistirme`'ye** birleştirilir → kodfuture.com.tr güncellenir.
2. `main`'e gelen acil düzeltmeler (video kimliği, yazım vb.) Claude tarafından `gelistirme`'ye de aktarılır (`git merge main`), böylece test sitesi geride kalmaz.
3. Nejdet test sitesini onaylayınca `gelistirme` → `main` PR'ı açılır. **Bu birleştirme yalnızca Nejdet'in açık onayıyla** yapılır; o an yeni arayüz kodfuture.com'a geçer.
4. Kontrol (tip denetimi, derleme, Playwright) `gelistirme`'ye her gönderimde ve her PR'da çalışır.

## Notlar

- Eski `onizleme` dalı artık kullanılmaz (main'in 24 değişiklik gerisinde); silinmedi.
- Geri dönüş: test projesinde Deployments → önceki yayın → Instant Rollback.
