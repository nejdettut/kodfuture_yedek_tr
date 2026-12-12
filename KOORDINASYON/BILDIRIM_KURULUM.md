> **DURUM (13.12.2026, Nejdet onayıyla):** Edge Function `yeni-kayit-bildirim` Supabase'e kuruldu (verify_jwt kapalı, gizli başlık kontrolü açık; gizli değer kurulu sürümde ve veritabanı tetikleyicisinde gömülü, git'te YOK). İki tabloya AFTER INSERT tetikleyicileri uygulandı. Gizlilik metni ve form onay metni güncellendi.
> **Kalan tek adım:** Supabase → Edge Functions → Secrets'a `RESEND_API_KEY` ve `BILDIRIM_EPOSTA` eklemek. `BILDIRIM_GONDEREN` boşsa `Kodfuture <bildirim@kodfuture.com>` kullanılır (13.12: kodfuture.com Resend'de doğrulandı, bölge eu-west-1; Natro DNS: TXT resend._domainkey, CNAME rsend, CNAME send). API anahtarı `kodfuture-bildirim` yalnızca kodfuture.com alanına yetkili. Aşağıdaki 3–4. adımlar (deploy ve migration) artık gerekmez.

# Yeni kayıt e-posta bildirimi — kurulum

_Hazırlayan: Claude · 13.12.2026 · Durum: HAZIR, ETKİNLEŞTİRİLMEDİ (hesap/gizli değer/Supabase işlemi Nejdet'e ait)_

Amaç: `bekleme_listesi` veya `ders_geri_bildirim` tablosuna yeni satır eklenince Nejdet'e kısa bir Türkçe e-posta gelir.
Alıcı adres koda yazılı değildir; `BILDIRIM_EPOSTA` gizli değerinden okunur (info@kodfuture.com Şubat 2027'ye kadar kullanılamıyor).

Akış: form → Supabase tablosu → tetikleyici (pg_net) → Edge Function `yeni-kayit-bildirim` → Resend → senin e-postan.
Bildirim başarısız olursa ziyaretçinin kaydı yine de alınır.

## 1. Gerekli hesap
- **Resend** (resend.com), ücretsiz plan (günde 100 / ayda 3.000 e-posta; bu iş için fazlasıyla yeterli).
- Test için alan adı doğrulaması gerekmez: gönderen `onboarding@resend.dev` olur. Bu durumda Resend yalnızca **kendi hesabına kayıtlı e-posta adresine** gönderir; yani `BILDIRIM_EPOSTA` Resend'e üye olduğun adres olmalı (örn. kişisel Gmail).
- Kalıcı kullanım için (isteğe bağlı): Resend → Domains → `kodfuture.com` ekle, verdiği DNS kayıtlarını Natro'da gir, doğrulanınca gönderen `bildirim@kodfuture.com` olur. (DNS işlemi onay gerektirir.)

## 2. Gizli değerler (Edge Function Secrets)
| Ad | Değer |
|---|---|
| `RESEND_API_KEY` | Resend → API Keys → Create (yalnızca "Sending access") |
| `BILDIRIM_EPOSTA` | Bildirimin geleceği adres |
| `BILDIRIM_GONDEREN` | `onboarding@resend.dev` (test) veya `bildirim@kodfuture.com` (alan adı doğrulanınca). İstersen `Kodfuture <onboarding@resend.dev>` biçimi de olur |
| `WEBHOOK_SECRET` | Uzun rastgele değer; üretmek için: `openssl rand -hex 32` |

Gizli değerleri sohbete/depoya yazma.

## 3. Adımlar (CLI)
```bash
supabase login
supabase link --project-ref tzicmfqpqxrrbcljepvu
supabase secrets set RESEND_API_KEY=... BILDIRIM_EPOSTA=... BILDIRIM_GONDEREN=onboarding@resend.dev WEBHOOK_SECRET=...
supabase functions deploy yeni-kayit-bildirim --no-verify-jwt
```
`--no-verify-jwt` gerekli: çağıran veritabanıdır, kimlik doğrulaması `WEBHOOK_SECRET` başlığıyla yapılır.

Panel ile: Edge Functions → Deploy a new function → `index.ts` içeriğini yapıştır, adı `yeni-kayit-bildirim`, "Verify JWT" **kapalı**; Edge Functions → Secrets bölümünden dört değeri gir.

Sonra tetikleyiciler: `supabase/migrations/20261213120000_yeni_kayit_bildirim.sql` dosyasını aç, `<WEBHOOK_SECRET>` yerine aynı değeri koy (**değiştirilmiş hâli depoya commit'leme**), Supabase → SQL Editor'de çalıştır. (`pg_net` uzantısını dosya kendisi açar.)

## 4. Test
1. SQL Editor'de (geçici satır; test e-postasıyla):
   `insert into public.bekleme_listesi (email, alan, kaynak) values ('test@example.com', 'python', 'kurulum-testi');`
   Not: `alan` için tabloda kısıt varsa geçerli bir değer kullan.
2. 1 dakika içinde e-posta gelmeli. Ardından satırı sil:
   `delete from public.bekleme_listesi where email = 'test@example.com';`
3. Gelmezse: Edge Functions → yeni-kayit-bildirim → Logs (401 = gizli değerler uyuşmuyor; 500 = secret eksik; 502 = Resend reddetti, örn. alıcı Resend hesabındaki adres değil). Gönderim denemeleri için SQL: `select status_code, error_msg from net._http_response order by created desc limit 5;`
4. Gerçek form testi: kodfuture.com'dan kendi adresinle kayıt ol, sonra sil.

## 5. Kapatma
SQL Editor:
```sql
drop trigger if exists bekleme_listesi_bildirim on public.bekleme_listesi;
drop trigger if exists ders_geri_bildirim_bildirim on public.ders_geri_bildirim;
drop function if exists public.yeni_kayit_bildirim();
```
İstersen `supabase functions delete yeni-kayit-bildirim` ve Resend'de API anahtarını sil. Kayıtlar etkilenmez.
Adres değişince (Şubat 2027, info@kodfuture.com): yalnızca `BILDIRIM_EPOSTA` secret'ını güncelle, yeniden dağıtım gerekmez.

## 6. Gizlilik (KVKK) — yayından ÖNCE
E-posta içeriği (adres, görüş, ad) Resend'e (ABD) gönderilir; Resend yeni bir veri işleyici ve yurt dışı aktarımı olur. `gizlilik/page.tsx` bu işlem etkinleşmeden güncellenmeli. Mevcut "Nerede ve ne kadar saklanıyor?" bölümüne eklenecek cümle önerisi:

> Formu gönderdiğinde, kaydından haberdar olabilmemiz için e-posta adresin, seçtiğin alan ve (geri bildirimde) yazdığın bilgiler, bildirim e-postası göndermek amacıyla Amerika Birleşik Devletleri'nde bulunan Resend e-posta hizmeti üzerinden yalnızca Kodfuture yöneticisine iletilir; bu hizmet bilgilerini başka bir amaçla kullanmaz ve verdiğin onay bu yurt dışı aktarımı da kapsar.

Ayrıca formlardaki açık rıza metninde yurt dışı aktarım ifadesi varsa aynı kapsama uyduğunu kontrol et. Resend'in veri işleme sözleşmesi (DPA) hesap panelinden/sitesinden imzalanabilir; etkinleştirirken imzala.
