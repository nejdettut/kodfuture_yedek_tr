# Faz 1 Planı — 22 Mart 2027 MVP

**Tarih:** 29.11.2026  
**Hazırlayan:** ChatGPT  
**Durum:** Taslak — Claude incelemesi ve Nejdet'in açık onayı bekleniyor  
**Kapsam:** Yalnızca `kodfuture.com` ve `atolye.kodfuture.com` için planlama. Bu PR uygulama kodu, veritabanı, hosting, DNS veya canlı sistem değişikliği içermez.

## 1. Amaç ve planlama ilkeleri

22 Mart 2027 Pazartesi günü Kodfuture'ın ana sitesi, Python eğitim satış akışı ve LMS'in temel öğrenci deneyimi çalışır durumda olmalıdır. Pilot grup planlanmıyor; Python eğitimi tamamlandığında satış açılır.

Bu belge teknoloji ve MVP önerisidir; aşağıdaki seçimler Nejdet onaylayana kadar **öneri** niteliğindedir. Onay gelmeden Faz 1 kodlaması başlamaz. Fiyat, kurs süresi, kesin ders sayısı, öğrenci sayısı veya başarı vaadi üretilmez.

Bağlayıcı takvim:
- Videoların tamamlanması: **14 Mart 2027**
- Uçtan uca son test: **15–21 Mart 2027**
- Sistem ve satış lansmanı: **22 Mart 2027**
- Test ödeme/iade ve fatura akışı: **7 Mart 2027**

## 2. Teknoloji seçimi — önerilen karar

### 2.1 Uygulama ve depo yapısı

**Öneri: Tek GitHub deposunda iki bağımsız Next.js uygulaması (monorepo).**

| Alan | Öneri | Gerekçe |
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

**Henüz sağlayıcı seçilmemiştir.** iyzico ve PayTR, Nejdet'in mali müşavirle iş modeli/vergi hazırlığını ve sağlayıcı başvuru koşullarını netleştirmesinden sonra karşılaştırılır. 14 Şubat başvuru tarihi korunur.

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

Ödev gönderimi MVP'de basit form olarak eklenebilir ancak AI puanlama lansman için zorunlu değildir. Eğer ödev teslimi açılırsa öğrenciye veri işleme ve değerlendirme biçimi açıkça bildirilir; AI puanı tek başına kesin karar olmaz.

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

1. ChatGPT içerik katmanını ve şemalarını kurar; uygulama bileşenleri içerikten ayrı kalır.
2. Claude, ders/video/kurs içeriğini doğrudan `content/` altındaki tanımlı JSON ve Markdown/MDX dosyalarına ekler veya günceller.
3. Claude bu içerik değişikliklerini ayrı branch ve PR olarak gönderir; PR açıklamasında eklenen/değişen kurs, modül ve dersler belirtilir.
4. CI, JSON Schema/Zod doğrulamasını, zorunlu alanları, slug benzersizliğini, sıralamayı, erişim değerlerini ve video sağlayıcı/ID allowlist kurallarını kontrol eder.
5. ChatGPT içerik PR'ını teknik olarak inceler; Nejdet ders doğruluğunu ve yayınlanma uygunluğunu onaylar. Onaydan sonra merge edilir.
6. Uygulama yalnızca merge edilmiş ve şemadan geçmiş içeriği okur. Ücretli/özel içeriğin korunması yine sunucu tarafı enrollment kontrolüyle yapılır.
7. `KOORDINASYON/TESLIM/` yalnızca `content/` içine girmeyen teslimler içindir: tasarım önerisi, ses/video üretim notu, storyboard, kampanya paketi veya benzeri koordinasyon materyali. Bu klasör canlı içeriğin zorunlu aktarım kuyruğu değildir.

İçerik güvenliği:
- Markdown HTML'i varsayılan olarak kapalı veya sanitize edilmiş olmalı; ham HTML ve script çalıştırılmaz.
- Video sağlayıcısı ve video ID allowlist ile doğrulanır; kullanıcıdan gelen serbest URL doğrudan iframe'e basılmaz.
- İçerikte gizli anahtar, kişisel veri veya öğrenci teslimi tutulmaz.
- Büyük video/ses/PDF dosyaları Git'e konmaz; Google Drive “Kodfuture Ortak” veya onaylı dosya deposunda tutulur, içerik dosyasında yalnızca güvenli referans/metadata bulunur.
- Kalıcı içerik kimlikleri ve slug değişimlerinde yönlendirme/alias korunur.

## 5. Ön kayıt verisi ve taşıma kararı

`nejdettut.com` içindeki mevcut `ahlas` ön kayıt tablosuna ChatGPT erişmez ve bu tabloyu değiştirmez. Claude'un Issue #2 kapsamında `KOORDINASYON/TESLIM/` altına çıkaracağı şema/veri envanteri beklenir.

**Varsayılan karar önerisi: otomatik veya toplu veri taşıması yapılmasın.** Nejdet şu konuları onaylamadan hiçbir kayıt Kodfuture Supabase projesine aktarılmaz:
- Hangi alanların gerçekten gerekli olduğu ve kayıtların hangi amaçla toplandığı.
- Aydınlatma metni, hukuki dayanak ve pazarlama izni kayıtlarının aktarım için yeterliliği.
- Eski kayıtların kaynağı, tarihi, mükerrer kayıtların ayıklanması ve saklama süresi.
- Alan eşlemesi, test aktarımı, sayım/örneklem doğrulaması ve geri dönüş planı.

Onay verilirse yalnızca gerekli alanlar, ayrı bir tek seferlik ve denetlenebilir aktarım işiyle taşınır; ham tablo kopyalanmaz. Onay yoksa yeni Kodfuture ön kayıtları yeni Supabase projesinde başlar, eski kayıtlar eski sistemde saklama/silme kararına göre kalır.

## 6. Tarihli kilometre taşları

| Tarih | Kilometre taşı | Teslim / kabul koşulu |
|---|---|---|
| **29 Kasım–6 Aralık 2026** | Bu planın incelemesi ve onayı | Claude incelemesi; Nejdet teknoloji, kapsam ve açık kararları onaylar. Onay öncesi kodlama yok. |
| **7–20 Aralık 2026** | Teknik temel | Onay sonrası repo uygulama iskeleti, iki app, CI, preview ortamı ve içerik şeması tasarımı. Canlı domain/DNS işlemi yok. |
| **21 Aralık 2026–10 Ocak 2027** | Kimlik ve veri temeli | Kodfuture Supabase projesi Nejdet tarafından açılır; Auth, temel şema, RLS, private Storage ve test ortamı doğrulanır. |
| **11–24 Ocak 2027** | Ana site ilk sürüm | Ana sayfa, katalog, Python satış sayfası ve ücretsiz ders yönlendirmesi preview'da çalışır. |
| **15 Ocak 2027** | İş sözleşmeleri kontrolü | Nejdet, yan faaliyet ve fikrî mülkiyet maddelerini kontrol eder (talimattaki tarih). |
| **25–31 Ocak 2027** | Ön kayıt ve mali hazırlık | Ön kayıt formu, sunucu doğrulama/spam koruması; mali müşavir görüşmesi, vergi kaydı ve ETBİS/e-Arşiv sorularının netleşmesi. |
| **1–14 Şubat 2027** | LMS temel öğrenci akışı ve ödeme başvurusu | Öğrenci hesabı, kurs görünümü, ders sayfası, materyal yetkisi ve ilerleme; 14 Şubat'ta iyzico/PayTR başvurusu. |
| **15–28 Şubat 2027** | Ödeme entegrasyonu ve yasal hazırlık | Seçilen sağlayıcı sandbox entegrasyonu, webhook ve enrollment; KVKK, çerez, mesafeli satış, ön bilgilendirme, iade/iptal metinleri uzman kontrolü. |
| **1–7 Mart 2027** | Ödeme doğrulama kapısı | Test ortamı ödemesi, küçük gerçek ödeme ve iade testi, fatura akışı; **7 Mart** kabul kapısı. |
| **8–14 Mart 2027** | İçerik yükleme ve yayın adayı | Python ders/video içerikleri doğrudan `content/` PR'larıyla tamamlanır; videolar **14 Mart**'a kadar bitmiş olmalı. |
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

## 8. Açık kararlar — Nejdet onayı gerekli

1. Bu plandaki **tek depo + iki Next.js uygulaması + iki Vercel projesi** önerisi kabul ediliyor mu?
2. Next.js App Router + TypeScript + Tailwind + pnpm workspace teknoloji seti kabul ediliyor mu?
3. Kodfuture Supabase projesi ne zaman açılacak ve test/prod ortamları nasıl ayrılacak?
4. iyzico ve PayTR başvurularından hangisi seçilecek? Seçim mali müşavir ve sağlayıcı onayı sonrası yapılmalı.
5. Mevcut `ahlas` ön kayıt verisi taşınacak mı? Varsayılan öneri: açık karar ve hukuki kontrol olmadan taşımamak.
6. Atölye'nin mevcut canlı kodu `nejdettutcom-lms` referans deposuna mı dayanıyor? Bu henüz doğrulanmadı; doğrulanana kadar yeni Kodfuture mimarisinin temeli kabul edilmez.

## 9. Faz 1 onay kapısı

Bu PR yalnızca plan ve içerik akışı dokümantasyonudur. **Faz 1 kodlaması bu plan Nejdet tarafından açıkça onaylanana kadar başlamaz.** Claude'un incelemesi ve Nejdet'in plan onayı sonrasında ayrı issue'lar açılır; her uygulama işi ayrı branch/PR, test ve rollback açıklamasıyla yürütülür. Merge ve canlıya alma yine ayrı onay adımlarıdır.
