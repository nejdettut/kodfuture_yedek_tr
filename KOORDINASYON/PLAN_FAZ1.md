# Faz 1 Planı — 22 Mart 2027 MVP

**Tarih:** 29.11.2026  
**Hazırlayan:** ChatGPT (29.11'den itibaren bakım: Claude)  
**Durum:** Nejdet tarafından 29.11.2026 tarihinde onaylandı — bu PR merge edilmeden kodlama başlamaz  
**Kapsam:** Yalnızca `kodfuture.com` ve `atolye.kodfuture.com` için planlama. Bu PR uygulama kodu, veritabanı, hosting, DNS veya canlı sistem değişikliği içermez.

## 1. Amaç ve planlama ilkeleri

22 Mart 2027 Pazartesi günü Kodfuture'ın ana sitesi, Python eğitim satış akışı ve LMS'in temel öğrenci deneyimi çalışır durumda olmalıdır. Pilot grup planlanmıyor; Python eğitimi tamamlandığında satış açılır.

Bu plan Nejdet tarafından 29.11.2026 tarihinde onaylanmıştır. Uygulama iskeleti 7 Aralık 2026'da başlayabilir; ancak bu kararları içeren PR main dalına merge edilmeden kodlama başlamaz. Fiyat, kurs süresi, kesin ders sayısı, öğrenci sayısı veya başarı vaadi üretilmez.

Bağlayıcı takvim:
- Videoların tamamlanması: **14 Mart 2027**
- Uçtan uca son test: **15–21 Mart 2027**
- Sistem ve satış lansmanı: **22 Mart 2027**
- Test ödeme/iade ve fatura akışı: **7 Mart 2027**

## 2. Onaylanan teknoloji ve altyapı kararları

### 2.1 Uygulama ve depo yapısı

**Onaylandı: Tek GitHub deposunda iki bağımsız Next.js uygulaması (monorepo).**

| Alan | Onaylı seçim | Gerekçe |
|---|---|---|
| Dil | TypeScript | Ana site ve LMS arasında tip güvenli veri sözleşmeleri |
| Framework | Next.js App Router (kararlı sürüm; sürüm başlangıçta sabitlenir) | SEO gerektiren ana site, sunucu tarafı erişim kontrolü ve LMS aynı ekosistemde |
| Stil | Tailwind CSS + erişilebilir ortak bileşenler | Hızlı, tutarlı ve mobil uyumlu arayüz |
| Paket yönetimi | pnpm workspace | İki uygulamanın ortak şema/yardımcıları kontrollü paylaşması |
| İçerik | Git'te JSON + Markdown/MDX; JSON Schema/Zod doğrulaması | Claude'un kod bileşenlerine dokunmadan içerik PR'ı açabilmesi |
| Kimlik, DB, dosya | Kodfuture'a ait ayrı Supabase projesi: Auth, Postgres, RLS, private Storage | Kişisel site projesinden veri ve anahtar izolasyonu |
| Hosting | Vercel'de iki ayrı proje/deployment | Ana site ve LMS bağımsız yayınlanır; farklı domain ve ortam değişkenleri |
| Test | Vitest (birim), Playwright (kritik uçtan uca), CI | Ödeme, yetki ve kayıt akışlarının otomatik kontrolü |

Önerilen depo dizilimi:

```text
apps/
  web/                 # kodfuture.com
  lms/                 # atolye.kodfuture.com
packages/
  content-schema/      # ortak içerik şemaları ve doğrulayıcılar
  shared/              # yalnızca gerçekten ortak yardımcılar
content/
  courses/
    python-giris/
      course.json
      modules/
        modul-01/
          module.json
          lessons/
            01-giris/
              lesson.json
              lesson.md
```

İki ayrı depo önerilmiyor: ortak içerik sözleşmesi ve CI kuralları iki yerde tekrarlanır. İki ayrı Vercel projesi ise ana site ve LMS'in bağımsız deploy edilmesini sağlar. Vercel projeleri Kodfuture'a ait olmalı; nejdettut.com projesi veya ayarları kullanılmamalıdır.

### 2.2 Supabase ve güvenlik

- Kodfuture için **ayrı Supabase projesi** açılır; nejdettut.com Supabase projesi kullanılmaz.
- Supabase Auth ile öğrenci, eğitmen ve yönetici hesapları; rol tablosu ve sunucu tarafı yetki kontrolü.
- RLS tüm öğrenciye ait tablolarda varsayılan kapalı erişim yaklaşımıyla tasarlanır; kullanıcı yalnızca kendi profil, kayıt ve ilerlemesini görür.
- Eğitmen yalnızca atanmış kursları ve gerekli öğrenci teslimlerini görür; admin işlemleri audit log'a yazılır.
- `service_role` yalnızca sunucu ortamında kalır; tarayıcıya, Git'e veya sohbete girmez.
- Storage bucket'ları private olur. Materyal indirmede oturum + aktif kurs kaydı/rol kontrolünden sonra kısa ömürlü signed URL üretilir.
- Legacy `LMS_INSTRUCTOR_SECRET` benzeri paylaşılan header sırrı kullanılmaz.
- Rate limit uygulama belleğinde tutulmaz; dağıtık limit ve bot koruması tasarlanır.

### 2.3 Ödeme sağlayıcısı

**Ödeme sağlayıcısı 31 Ocak 2027'den sonra seçilecektir.** iyzico ve PayTR; mali müşavir görüşü, vergi/iş modeli ve sağlayıcı başvuru koşulları netleştikten sonra karşılaştırılır. Seçim sonrası başvuru/entegrasyon takvimi güncellenir.

Kod tarafında sağlayıcıdan bağımsız bir ödeme arayüzü önerilir:
1. Sunucuda sipariş/ödeme niyeti oluştur.
2. Sağlayıcı checkout oturumunu başlat.
3. İmzalı webhook'u doğrula; aynı olayın tekrarlanmasına dayanıklı (idempotent) işle.
4. Başarılı ödeme kesinleşince enrollment/erişim kaydını aç.
5. İade/iptal veya chargeback durumunda erişimi belirlenmiş kurala göre askıya al; ödeme ve erişim kayıtlarını denetlenebilir tut.

Kart numarası/CVV Kodfuture veritabanında tutulmaz. Tarayıcının “başarılı” dönüşü tek başına erişim açmak için yeterli sayılmaz; doğrulanmış webhook veya sağlayıcının sunucu tarafı doğrulaması gerekir.

## 3. 22 Mart 2027'ye kadar MVP kapsamı

### 3.1 Ana site — kodfuture.com

Lansmanda bulunması gerekenler:
- Ana sayfa ve eğitim kataloğu.
- Python eğitim satış sayfası: doğrulanmış içerik/kazanımlar, eğitmen tanıtımı, öğrenme biçimi, ücretsiz ders bağlantısı ve ön kayıt/satın alma çağrısı.
- Ücretsiz dersler/kaynaklar sayfası.
- Çalışan ön kayıt formu; yalnızca gerekli alanlar, pazarlama izni ayrı ve isteğe bağlı.
- Giriş/kayıt ve LMS'e yönlendirme.
- SSS, iletişim ve uzman kontrolünden geçmiş KVKK/gizlilik/çerez/mesafeli satış/ön bilgilendirme/iade sayfaları.
- Mobil uyum, temel SEO, erişilebilirlik ve analitik için mahremiyet gerekliliklerine uygun temel yapı.

Ön kayıt: sunucu tarafı doğrulama, spam koruması, açık rıza yerine uygun hukuki dayanağın uzmanla belirlenmesi, pazarlama izninin ayrı tutulması, saklama/silme süreci.

### 3.2 LMS — atolye.kodfuture.com

Lansmanda bulunması gerekenler:
- Öğrenci kayıt/giriş, oturum kapatma ve hesap profili.
- Öğrenci paneli ve “Kurslarım”.
- Python kursu için kurs → modül → ders görünümü.
- Ders sayfası: video oynatıcı/yerleştirme, ders metni ve yetkili materyal/defter indirme.
- Ücretsiz ders ile kayıtlı/ücretli ders ayrımı.
- Satın alma sonrası öğrenci hesabına kurs kaydı açılması.
- Ders ilerlemesi: en azından tamamlandı/tamamlanmadı ve son erişim bilgisi.
- Eğitmen/yönetici için temel kurs ve öğrenci kayıtlarını yönetme yetkisi.
- Özel ders ve dosyalara erişimde sunucu tarafı enrollment/RLS kontrolü.

**Lansmanda ödev teslim formu bulunmayacaktır.** Ders defterleri ve materyaller indirilebilir olacak; öğrenci kendi çalışmasını Colab'da yapmaya yönlendirilebilir. Ödev formu, teslim tablosu ve AI değerlendirme lansman kapsamı dışındadır.

### 3.3 Satın alma → kurs erişimi kabul akışı

1. Ziyaretçi Python satış sayfasına gelir.
2. Ön kayıt veya satın alma akışını başlatır.
3. Gerekliyse öğrenci hesabı oluşturur/giriş yapar.
4. Ödeme sağlayıcısında ödeme yapar.
5. Sunucu webhook imzasını ve ödeme durumunu doğrular.
6. Tekrarlanan webhook ikinci bir kayıt/ücret oluşturmaz.
7. Ödeme başarılıysa ilgili kurs için enrollment açılır.
8. Öğrenci LMS'te kursu görür; özel ders ve materyal erişimi kontrol edilir.
9. İade/iptal senaryosu test edilir ve erişim durumu tutarlı güncellenir.

### 3.4 Lansman için zorunlu olmayanlar

- AI ile otomatik ödev puanlama ve ayrıntılı geri bildirim.
- Otomatik sertifika üretimi, sertifika doğrulama portalı.
- AI ders özeti/kişiselleştirilmiş öğrenme asistanı.
- Gelişmiş sınav/soru bankası, rozet, liderlik tablosu ve gamification.
- Abonelik, taksit/kupon/kampanya motoru, çoklu kurs paketleri.
- Mobil uygulama, canlı ders altyapısı, forum/topluluk ve gelişmiş raporlama.
- Çoklu eğitmen/kurum yönetimi ve ayrıntılı LMS analitikleri.

Bunlar lansman sonrası ayrı issue ve PR'larla önceliklendirilir; güvenlik, ödeme ve öğrenci erişimi gereksinimlerinden önce yapılmaz.

## 4. İçerik akışı — Bölüm 10 düzeltmesi

Bölüm 10'daki eski “Claude TESLIM'e paket koyar → içe aktarma pipeline'ı paketi içeri alır” akışı **geçersizdir**. Ortak çalışma talimatının 2. ve 3. bölümlerine uygun doğru akış şöyledir:

1. Claude içerik katmanını ve şemalarını kurar (29.11 rol değişikliği); uygulama bileşenleri içerikten ayrı kalır.
2. Claude, ders/video/kurs içeriğini doğrudan `content/` altındaki tanımlı JSON ve Markdown/MDX dosyalarına ekler veya günceller.
3. Claude bu içerik değişikliklerini ayrı branch ve PR olarak gönderir; PR açıklamasında eklenen/değişen kurs, modül ve dersler belirtilir.
4. CI, JSON Schema/Zod doğrulamasını, zorunlu alanları, slug benzersizliğini, sıralamayı, erişim değerlerini ve video sağlayıcı/ID allowlist kurallarını kontrol eder.
5. İçerik PR'ı ChatGPT veya bağımsız ajanla teknik olarak incelenir; Nejdet ders doğruluğunu ve yayınlanma uygunluğunu onaylar. Bu onaydan sonra merge edilir.
6. Uygulama yalnızca merge edilmiş ve şemadan geçmiş içeriği okur. Ücretli/özel içeriğin korunması yine sunucu tarafı enrollment kontrolüyle yapılır.
7. `KOORDINASYON/TESLIM/` yalnızca `content/` içine girmeyen teslimler içindir: tasarım önerisi, ses/video üretim notu, storyboard, kampanya paketi veya benzeri koordinasyon materyali. Bu klasör canlı içeriğin zorunlu aktarım kuyruğu değildir.

İçerik güvenliği:
- Markdown HTML'i varsayılan olarak kapalı veya sanitize edilmiş olmalı; ham HTML ve script çalıştırılmaz.
- Video sağlayıcısı ve video ID allowlist ile doğrulanır; kullanıcıdan gelen serbest URL doğrudan iframe'e basılmaz.
- İçerikte gizli anahtar, kişisel veri veya öğrenci teslimi tutulmaz.
- Büyük video/ses/PDF dosyaları Git'e konmaz; Google Drive “Kodfuture Ortak” veya onaylı dosya deposunda tutulur, içerik dosyasında yalnızca güvenli referans/metadata bulunur.
- Kalıcı içerik kimlikleri ve slug değişimlerinde yönlendirme/alias korunur.

## 5. Ön kayıt verisi ve taşıma kararı

nejdettut.com içindeki mevcut Ahlas ön kayıt tablosuna ChatGPT erişmez ve bu tabloyu değiştirmez. **Onaylanan karar: Eski Ahlas ön kayıt verisi Kodfuture'a taşınmayacaktır.** Yeni Kodfuture ön kayıtları yeni Kodfuture Supabase projesinde sıfırdan başlar. Eski kayıtların saklama/silme işlemleri eski sistemin kurallarına ve Nejdet'in yönetimine tabidir. Bu kapsamda veri envanteri, alan eşlemesi veya aktarım işi yapılmayacaktır.

## 6. Tarihli kilometre taşları

| Tarih | Kilometre taşı | Teslim / kabul koşulu |
|---|---|---|
| **29 Kasım–6 Aralık 2026** | Onaylı plan PR'ının incelenmesi ve merge'i | Nejdet'in 29 Kasım onayı bu PR'da kayıtlıdır. PR merge edilmeden kodlama yok. |
| **7 Aralık 2026** | İskelet başlangıcı | Bu karar PR'ı merge edildiyse iki Next.js uygulamasının iskeleti, pnpm workspace ve CI başlatılır. Canlı domain/DNS işlemi yok. |
| **7–20 Aralık 2026** | Teknik temel ve içerik şeması | İki app, CI, preview ortamı ve JSON Schema/Zod doğrulaması hazırlanır. İçerik şeması 20 Aralık'ta hazır olur. |
| **20 Aralık 2026'ya kadar** | Test Supabase projesi | Test Supabase projesini Nejdet açar; bağlantı bilgileri güvenli ortam değişkenleriyle tanımlanır. |
| **20 Aralık 2026** | İçerik şeması kabulü | Kurs/modül/ders JSON şeması ve doğrulama kuralları hazır; Claude bundan sonra tamamladığı her modülün içeriğini ayrı PR ile ekler. |
| **21 Aralık 2026–10 Ocak 2027** | Test kimlik ve veri temeli | Test projesinde Auth, temel şema, RLS ve private Storage geliştirilir/doğrulanır. Canlı veritabanı henüz açılmaz. |
| **Mart başı 2027** | Canlı Supabase projesi | Canlı Kodfuture Supabase projesi ayrı olarak açılır ve ücretli plana alınır; test projesiyle anahtar/veri ayrımı korunur. |
| **11–24 Ocak 2027** | Ana site ilk sürüm | Ana sayfa, katalog, Python satış sayfası ve ücretsiz ders yönlendirmesi preview'da çalışır. |
| **15 Ocak 2027** | İş sözleşmeleri kontrolü | Nejdet, yan faaliyet ve fikrî mülkiyet maddelerini kontrol eder (talimattaki tarih). |
| **25–31 Ocak 2027** | Ön kayıt ve mali hazırlık | Ön kayıt formu, sunucu doğrulama/spam koruması; mali müşavir görüşmesi, vergi kaydı ve ETBİS/e-Arşiv sorularının netleşmesi. |
| **1–14 Şubat 2027** | LMS temel öğrenci akışı ve sağlayıcı başvurusu | Öğrenci hesabı, kurs görünümü, ders sayfası, materyal yetkisi ve ilerleme; 31 Ocak sonrası seçilen sağlayıcıya başvuru. |
| **15–28 Şubat 2027** | Ödeme entegrasyonu ve yasal hazırlık | Seçilen sağlayıcı sandbox entegrasyonu, webhook ve enrollment; KVKK, çerez, mesafeli satış, ön bilgilendirme, iade/iptal metinleri uzman kontrolü. |
| **1–7 Mart 2027** | Ödeme doğrulama kapısı | Test ortamı ödemesi, küçük gerçek ödeme ve iade testi, fatura akışı; **7 Mart** kabul kapısı. |
| **20 Aralık 2026–14 Mart 2027** | Sürekli içerik ekleme | İçerik şeması hazır olduktan sonra Claude, her modül tamamlandıkça içeriği doğrudan content/ altına ayrı PR ile ekler. Videolar **14 Mart**'a kadar bitmiş olmalı. |
| **8–14 Mart 2027** | Son içerik ve yayın adayı kontrolü | Son modülün içeriği, video eşleşmeleri, erişim seviyeleri ve bütünlük kontrolü tamamlanır. |
| **15–21 Mart 2027** | Uçtan uca son test | Ziyaret → ücretsiz ders → kayıt → ödeme → webhook → LMS erişimi; masaüstü/mobil, erişim kontrolleri, iade, yedek/geri yükleme ve kritik hata kontrolü. |
| **22 Mart 2027 Pazartesi** | Lansman ve satış | Yalnızca Nejdet'in açık “yayına al” onayı, yedek ve preview kabulünden sonra. |

Tarihler talimattaki sabit lansman ve yasal takvimi korur. Ara kilometre taşları planlama hedefidir; bir gecikme olursa güvenlik, ödeme doğruluğu, yasal metin ve özel içerik erişimi kapsam dışına çıkarılarak tarih korunmaz. Gerekirse Nejdet lansman kapsamını veya tarihi yeniden kararlaştırır.

## 7. Lansman öncesi çıkış kriterleri

- [ ] Ana site ve LMS Kodfuture'a ait ayrı Vercel projelerinde preview olarak çalışıyor.
- [ ] Kodfuture Supabase projesi ayrı; RLS ve private Storage test edildi.
- [ ] Öğrenci yalnızca kendi hesabını, kurs kaydını ve ilerlemesini görüyor.
- [ ] Eğitmen/yönetici yetkileri kişi bazlı; paylaşılan secret yok.
- [ ] Yayınlanmamış kurslar ve ücretli dersler public endpoint'lerden sızmıyor.
- [ ] Materyal indirme her istekte enrollment/rol kontrolünden geçiyor.
- [ ] Ödeme webhook imzası doğrulanıyor; tekrar gelen webhook idempotent.
- [ ] Ödeme, iade, fatura ve erişim açma/kapama akışları test edildi.
- [ ] Ön kayıt için veri minimizasyonu, pazarlama izninin ayrılığı ve saklama/silme süreci hazır.
- [ ] KVKK ve satış metinleri uzman kontrolünden ve Nejdet onayından geçti.
- [ ] Mobil/masaüstü, erişilebilirlik, temel SEO ve hata izleme kontrolleri tamamlandı.
- [ ] Yedek alındı, geri yükleme/rollback adımı yazıldı, preview son kez onaylandı.
- [ ] Nejdet açıkça “yayına al” dedi.

## 8. Onaylanmış kararların özeti

1. **Mimari:** tek depo + iki bağımsız Next.js uygulaması + iki ayrı Vercel projesi.
2. **Teknoloji:** Next.js App Router + TypeScript + Tailwind CSS + pnpm workspace.
3. **Supabase:** test projesini Nejdet 20 Aralık 2026'ya kadar açar; canlı proje Mart 2027 başında ücretli planda açılır.
4. **Ödeme sağlayıcısı:** 31 Ocak 2027'den sonra seçilir.
5. **Eski veri:** Ahlas ön kayıt verisi taşınmaz.
6. **Referans LMS:** nejdettutcom-lms kontrolünü Nejdet kendisi yapar; bu kontrol Faz 1 planına bağlı değildir.
7. **Ücretli video:** Vimeo, Bunny Stream ve Cloudflare Stream maliyet/özellikleri karşılaştırılır; Nejdet 31 Ocak 2027'ye kadar seçim yapar.
8. **Lansman:** ödev teslim formu yoktur.
9. **İçerik:** içerik şeması 20 Aralık 2026'ya kadar hazır olur; Claude her modül tamamlandıkça içeriği doğrudan content/ altına PR ile ekler.

KARARLAR.md dosyasındaki 29.11.2026 tarihli satırlar bu kararların kayıt kaynağıdır.

## 9. Aylık altyapı ve video maliyetleri — USD liste fiyatları

### 9.1 Vercel ve Supabase

| Hizmet | Liste maliyeti | Kodfuture planlama notu |
|---|---:|---|
| Vercel Pro | **$20/ay / takım** | Bir ücretli deploy koltuğu ve $20 kullanım kredisi içerir. Ana site ve LMS iki ayrı Vercel projesi aynı takımda tutulur; temel Pro ücreti proje başına iki kez alınmaz. Kullanım kredisi aşılırsa ek ücret doğabilir. Vergiler hariçtir. |
| Supabase Pro | **İlk proje $25/ay** | Canlı Kodfuture veritabanı Mart başında Pro plana alınır. Günlük yedekler 7 gün tutulur; dahil kota aşımı ve ek compute ayrıca ücretlenebilir. |
| Supabase ek ücretli proje | **$10/ay'dan başlayan ek proje ücreti** | Test ve canlı projelerin ikisi de ücretli planda tutulursa ek proje/compute maliyeti doğabilir. Test projesi için Nejdet'in 20 Aralık'a kadar açacağı plan ayrıca seçilecek; ücretsiz projeler 1 hafta etkinlik olmazsa duraklatılabilir. |

Fiyatlar 29.11.2026 tarihinde görüntülenen resmi USD liste fiyatlarıdır; vergi, kur, banka masrafı, kullanım aşımı ve bölgesel fiyatlandırma dahil değildir. Vercel Pro'nun $20 kullanım kredisi takım genelinde kullanılır; ek tüketim ücretsiz garanti edilmez.

### 9.2 Ücretli video barındırma karşılaştırması

Karşılaştırma varsayımı: yaklaşık **50 ders × 10–20 dakika = 500–1.000 dakika** toplam ücretli video arşivi. Aylık izlenme dakikası ve gerçek dosya boyutları henüz bilinmediğinden Bunny/Vimeo için tek bir sabit fatura hesaplanamaz.

| Sağlayıcı | Aylık fiyatlandırma | 500–1.000 dk arşiv için örnek maliyet | Güvenlik / not |
|---|---|---:|---|
| Vimeo | İşletme olarak sınıflandırılan hesaplar için **Studio $400/ay** (yıllık faturalama; aylık seçenek yok). Bireysel Professional $71/ay yıllık veya $120/ay aylık; ticari hesap için uygun olmayabilir. | Kodfuture ticari kullanımında planlama değeri **$400/ay**; hesap sınıflandırmasını Vimeo ile teyit et. | 10 TB yönetilen depolama, yıllık 36 TB yönetilen bant genişliği, 10 koltuk. İşletme hesapları bireysel planları kullanamaz. |
| Bunny Stream | Depolama **$0.01/GB'den**, CDN teslimi **$0.005/GB'den**; standart kodlama, oynatıcı ve güvenlik özellikleri ücretsiz; **$1/ay minimum**. | GB ve izlenme trafiği bilinmeden kesin tutar yok. Formül: depolanan GB × $0.01 + teslim edilen GB × seçilen CDN GB fiyatı; minimum $1. | Token authentication ve hotlink koruması mevcut. Fatura izlenme trafiğine göre değişir. |
| Cloudflare Stream | Depolama **her 1.000 saklanan dakika için $5/ay**; teslim **1.000 izlenme dakikası başına $1**. Kodlama ve ingress ücretsiz. | 500–1.000 dk arşiv için **$5–$10/ay** depolama. 1.000/5.000/10.000 izlenme dakikası için **$1/$5/$10** teslim ücreti. | Süre bazlı fiyatlandırma; bant genişliği ayrıca ücretlenmez. İmzalı URL/token erişimi entegrasyonda kullanılmalı. |

**Güvenlik ve içerik politikası:** Modül 1 ve her modülün herkese açık ilk bölümü YouTube'da kalabilir. Ücretli videolar liste dışı YouTube bağlantısıyla korunmuş sayılmaz; seçilecek sağlayıcıda token/imzalı erişim ve mümkünse alan adı kısıtlaması kullanılmalıdır. Video URL'si/ID'si tek başına yetki mekanizması değildir; LMS sunucu tarafında oturum ve kurs kaydını doğrulamalıdır.

**Karar:** Vimeo, Bunny Stream ve Cloudflare Stream karşılaştırılacak; sağlayıcıyı Nejdet **31 Ocak 2027'ye kadar** seçecek. Bu tabloda herhangi bir sağlayıcı seçilmiş sayılmaz.


Bu PR planın onaylı kararlarını, maliyet karşılaştırmasını ve Claude inceleme düzeltmelerini içerir. **Bu PR merge edilmeden kodlama başlamaz.** Merge sonrasında 7 Aralık 2026'da iskelet çalışması başlayabilir. Her uygulama işi ayrı issue/branch/PR, test ve rollback açıklamasıyla yürütülür. Canlıya alma ayrı onay gerektirir.
