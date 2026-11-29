# Faz 0 — Salt Okunur Teknik İnceleme Raporu

**Tarih:** 28.11.2026  
**Hazırlayan:** ChatGPT  
**Durum:** İnceleme tamamlandı; uygulama kodunda, ayarlarda ve canlı sistemde değişiklik yapılmadı.  
**İlgili görev:** [ahlasegitim #1 — Faz 0](https://github.com/nejdettut/ahlasegitim/issues/1)

## 1. Kapsam, kaynaklar ve doğrulama sınırı

Bu rapor, `nejdettut/ahlasegitim` deposunun `main` dalındaki koordinasyon dosyaları ve Ahlas teslim paketi ile `nejdettut/nejdettutcom-lms` deposunun `main` dalındaki kaynak kodun statik okunmasına dayanır.

- Ahlas koordinasyon: `AGENTS.md`, `KOORDINASYON/TALIMAT.md`, `KOORDINASYON/KARARLAR.md`, `KOORDINASYON/DURUM.md`, `KOORDINASYON/TESLIM/README.md`.
- Ahlas teslimi: `KOORDINASYON/TESLIM/2026-11-28_ogrenci-gorusleri/NOT.md`, `yorumlar.json`, `onizleme.html`.
- Referans LMS: `nejdettut/nejdettutcom-lms` deposundaki README, Next.js sayfaları, API route'ları, bileşenler, Supabase yardımcıları, ortam değişkeni örneği ve yapılandırma dosyaları.

**Önemli:** Referans LMS deposunun bugünkü `atolye.nejdettut.com` üzerinde çalışan kod olduğu doğrulanmış değildir. Bu rapor bunu varsaymaz. Ayrıca canlı alan adı, Vercel ayarları, Supabase dashboard, gerçek veritabanı şeması/RLS politikaları, depolanan veriler, yedekler ve üretim logları incelenmedi. Rapor bir kod incelemesidir; canlı sistem penetrasyon testi veya hukuki uygunluk görüşü değildir.

Referans deponun README'si sistemi Next.js 16 + Supabase (`lms` schema) + Groq olarak tanımlar. README'ye göre Supabase projesi `nejdettut.com` ana projesidir; Ahlas için kararlaştırılan ayrı Supabase projesi değildir. README, migration dosyasının ana `nejdettut.com` deposunda bulunduğunu söylüyor. Yetki sınırı gereği o depo ve migration incelenmedi.

## 2. Yönetici özeti

Referans koddan yeniden kullanılabilecek önemli bir MVP işlev seti vardır: kurs/modül/ders hiyerarşisi, eğitmen paneli, ders metni ve AI özeti, ödev tanımı ve AI geri bildirimi, ders materyali, sertifika PDF'i ve doğrulama sayfası.

Bununla birlikte kod Ahlas LMS'ine doğrudan kopyalanmaya hazır kabul edilmemelidir. En kritik ayrımlar:

1. **Veri izolasyonu:** Referans uygulama ana kişisel site Supabase projesinin `lms` şemasını kullanacak şekilde belgelenmiş. Ahlas ayrı Supabase projesi kullanmalı; eski bağlantı, anahtar veya şema varsayımı taşınmamalı.
2. **Eğitmen kimliği:** Google OAuth + e-posta whitelist kodda mevcut olsa da `LMS_INSTRUCTOR_SECRET` header tabanlı eski kimlik doğrulama yolu hâlâ etkin. Tek paylaşılan sırın ele geçirilmesi bu yolu kullanan tüm API işlemlerini etkileyebilir.
3. **Öğrenci mahremiyeti:** “Anonim öğrenci” ifadesi gerçeği tam yansıtmıyor. Ödev tesliminde ad zorunlu, e-posta isteğe bağlı; cevap metni ve AI değerlendirmesi veritabanına kaydediliyor ve Groq'a gönderiliyor.
4. **İçerik erişimi:** Kurs sayfası herkese açık yayınlanan ders metinlerini, ödevleri ve materyal kayıtlarını getiriyor. Materyal URL'si üretme endpoint'i kimlik doğrulaması olmadan çalışıyor. Ücretli/özel ders içeriği için bu model uygun değil.
5. **Operasyonel sağlamlık:** Rate limit uygulama belleğindeki Map üzerinde; çoklu instance/serverless dağıtımda paylaşımlı ve kalıcı limit sağlamaz.

**Öneri:** Ahlas için ayrı kimlik, ayrı Supabase projesi, erişim seviyesi tanımlı içerik modeli ve öğrenci hesabı/ilerleme tasarımı oluşturulsun. Referans LMS'den yalnızca bağımsız bileşenler ve iş akışları seçilerek yeniden tasarlansın.

## 3. Referans LMS — mevcut yapı

### 3.1 Uygulama ve işlevler

- Next.js App Router tabanlı uygulama.
- Ana sayfa yayınlanmış kursları listeliyor (`app/page.tsx`).
- Kurs sayfası slug üzerinden kurs, modül, ders, ödev ve materyal verilerini getiriyor (`app/kurs/[slug]/page.tsx`).
- Eğitmen girişi Google OAuth/Supabase session ve whitelist ile sağlanıyor (`app/giris/*`, `app/auth/callback/route.ts`, `lib/admin.ts`).
- Eğitmen paneli kurs/modül/ders/ödev oluşturuyor (`components/instructor-panel.tsx`, `app/api/courses/route.ts`).
- Ders metni için Groq üzerinden AI özet üretiliyor (`app/api/courses/route.ts`).
- Öğrenci ödevi gönderimi, AI puanlama ve geri bildirim (`components/submit-assignment.tsx`, `app/api/submit/route.ts`).
- Eğitmen materyal yükleme/silme; öğrenci tarafında imzalı URL ile indirme (`app/api/materials/route.ts`, `app/api/materials/[id]/url/route.ts`).
- Sertifika oluşturma, PDF üretimi/depolama ve herkese açık doğrulama endpoint'i (`app/api/certificates/*`, `lib/certificate-*.ts`).

### 3.2 Ortam değişkenleri ve veri bağlantısı

`.env.example` içinde Supabase URL, anon key, service role key, Groq API key, `LMS_INSTRUCTOR_SECRET` ve eğitmen e-posta whitelist değişkenleri listeleniyor. README, `SUPABASE_SERVICE_ROLE_KEY` ile sunucu tarafında `lms` şemasına yazıldığını belirtiyor. `lib/supabase.ts` service-role istemcisini `server-only` ile sunucu tarafında tutuyor; `lib/supabase-server.ts` ise kullanıcı session'ını anon key ve cookie üzerinden okuyor.

Gerçek ortam değişkenleri veya secret değerleri rapora alınmadı. İncelenen `.env.example` bir şablondur; canlı değerlerin güvenli veya mevcut olduğunu kanıtlamaz.

## 4. Ahlas LMS için yeniden kullanılabilecek kısımlar

| Referans parça | Ahlas için olası kullanım | Yeniden kullanım koşulu / risk |
|---|---|---|
| Kurs → modül → ders hiyerarşisi | Python ve sonraki kursların temel içerik ağacı | Ahlas DB'sinde yeni şema; erişim seviyesi, sıralama, yayın durumu ve sürümleme eklenmeli |
| Eğitmen paneli UI yaklaşımı | İçerik oluşturma ve düzenleme arayüzü | Google OAuth + Ahlas'a özel eğitmen rolleri; legacy ortak secret kaldırılmalı |
| Ders materyali bileşeni | PDF, kod dosyası, çalışma kâğıdı sunumu | Dosya yetkisi dersten/kayıttan türetilmeli; özel materyaller public signed URL endpoint'inden açılmamalı |
| Ödev formu ve rubrik modeli | Öğrenci ödevleri ve rubrikli değerlendirme | Öğrenci hesabı/anonimlik tercihi, saklama, AI sağlayıcı bildirimi, insan incelemesi ve itiraz akışı tasarlanmalı |
| AI özet/geri bildirim akışı | Ders özeti ve taslak geri bildirim | Prompt injection, yanlış değerlendirme, maliyet/limit, veri minimizasyonu ve öğretmen onayı eklenmeli |
| Sertifika PDF üretimi | Kurs tamamlama belgesi | Ahlas markası, doğrulama, iptal, benzersiz kod üretimi ve kişisel veri görünürlüğü yeniden tasarlanmalı |
| Supabase server/client ayrımı | Server-only admin istemcisi + kullanıcı oturumu yaklaşımı | Ahlas'ın ayrı Supabase projesi, RLS ve en az yetki ilkesiyle kurulmalı |

Bunlar kodun işlevsel olarak sunduğu örneklerdir; doğrudan kopyalama veya mevcut üretim sisteminde kullanılabilirlik garantisi değildir.

## 5. Eksikler ve teknik riskler

### 5.1 Ürün ve LMS işlevleri

- README kapsamı MVP: öğrenci hesapları/üyelik, kayıt/ödeme, kursa erişim yetkilendirmesi, öğrenci ilerlemesi ve yönetilebilir abonelik/kayıt modeli tarif edilmiyor.
- Öğrenci tarafı anonim teslim odaklı; öğrenci paneli, ders tamamlama takibi, kayıt geçmişi, devam/ilerleme, kişisel öğrenme alanı görülmüyor.
- Kurs sayfası tüm modül ve dersleri yayınlanmış kursun parçası olarak getiriyor. “İlk ders ücretsiz, devamı LMS/ücretli erişim” gibi ders bazlı görünürlük ve entitlement kontrolü görülmüyor.
- İçerik yükleme API'si kursu/modülleri/dersleri bir işlem dizisiyle ekliyor; adımlar arasında hata olduğunda kısmi kayıt kalabilir. İşlemsel/atomik toplu kayıt akışı görünmüyor.
- README'de bahsedilen SQL migration bu depoda bulunmuyor; gerçek tablo kolonları, constraint'ler, index'ler, RLS ve Storage bucket politikaları bu incelemede doğrulanamadı.
- Otomatik test dosyaları ve CI test iş akışı, incelenen dosya ağacında görünmüyor. Çalıştırma/build testi yapılmadı.

### 5.2 Güvenlik bulguları

**Yüksek öncelik — herkese açık materyal URL endpoint'i:** `app/api/materials/[id]/url/route.ts` içindeki GET, materyal ID'sini alıp 5 dakikalık signed URL üretiyor; eğitmen/öğrenci oturumu veya kurs kaydı kontrolü yapmıyor. ID biliniyorsa materyal erişimi sağlanabilir. Ahlas'ta özel/ücretli materyaller için her istekte kullanıcının kurs erişimi kontrol edilmeli.

**Yüksek öncelik — ortak eğitmen sırrı:** `lib/admin.ts` içindeki `assertInstructorDual`, `x-instructor-secret` header'ını `LMS_INSTRUCTOR_SECRET` ile karşılaştırıyor; eşleşme Google OAuth whitelist kontrolünden bağımsız olarak yetki veriyor. Bu tek sır, kullanan API route'larında ortak yetki anahtarıdır. Bir istemciye, tarayıcı koduna, log'a veya yanlışlıkla paylaşılan ortama sızarsa eğitmen işlemleri yapılabilir. Ahlas'ta bu legacy yol kaldırılmalı; kişi bazlı OAuth, rol ve gerektiğinde MFA kullanılmalı. Secret değerinin depoda bulunduğuna dair bir iddia yoktur.

**Yüksek öncelik — yayınlanmamış kurs API yanıtı:** `app/api/courses/route.ts` GET, `is_published` filtresi olmadan kurs listesini döndürüyor. Ana sayfa filtre uygulasa da endpoint tüm kursları ve yayın durumlarını açığa çıkarabilir. Public API yalnızca yayınlanmış ve herkese açık alanları döndürmeli; yönetim listelemesi ayrı yetkilendirilmeli.

**Orta/yüksek — öğrenci gönderimi ve servis kötüye kullanımı:** `app/api/submit/route.ts` herkese açık; her istek Groq değerlendirmesi başlatabilir ve service-role üzerinden kayıt oluşturur. Kodda IP başına saatte 30 limit var; ancak `lib/rate-limit.ts` Map'i süreç belleğinde tutuyor. Serverless instance'lar arasında ortak değil, yeniden başlatmada sıfırlanır; güvenlik sınırı olarak tek başına yeterli değildir. Paylaşımlı Redis/DB tabanlı limit, bot koruması, günlük maliyet kotası ve kötüye kullanım izlemesi gerekir.

**Orta — dosya yükleme doğrulaması:** `app/api/materials/route.ts` MIME türü ve 50 MB boyut kontrolü yapıyor; ancak MIME değeri istemciden gelir ve tek başına dosya içeriğinin güvenli olduğunu kanıtlamaz. Gerçek dosya imzası kontrolü, virüs/malware taraması, indirme başlıkları, dosya saklama sınırı ve yükleme logları değerlendirilmelidir.

**Orta — sertifika kimlik bilgileri:** Sertifika doğrulama endpoint'i sertifika kodunu bilen herkese öğrenci adını, kursu, eğitmeni ve tarihleri döndürüyor. PDF endpoint'i de kodla belgeyi açıyor. Kodlar tahmin edilmesi zor olmalı; doğrulama sayfasında hangi kişisel verinin kamuya açılacağı açıkça belirlenmeli ve öğrenciye bildirilmelidir. Kod üretiminde `Math.random()` yerine kriptografik rastgelelik kullanılmalı.

**Orta — yönlendirme parametresi:** OAuth callback `next` parametresini doğrulamadan origin ile birleştiriyor. Yönlendirme yalnızca izin verilen dahili path'lere sınırlandırılmalı.

**Olumlu kontroller:** Service-role istemcisi `server-only` modülü içinde; `.gitignore` env dosyalarını dışlıyor; `next.config.ts` nosniff ve Referrer-Policy başlıkları ekliyor. Bunlar olumlu işaretlerdir ancak tek başına güvenlik güvencesi değildir. CSP yalnızca `frame-ancestors` direktifini içeriyor; tam bir script/style CSP'si değil.

## 6. Özellikle: LMS_INSTRUCTOR_SECRET ve anonim öğrenci modeli

### 6.1 Tek paylaşılan eğitmen anahtarı

README, eğitmen auth için `LMS_INSTRUCTOR_SECRET` header'ını tarif ediyor. Kodda yeni Google OAuth + whitelist akışı eklenmiş olsa da eski header yolu `assertInstructorDual` ile aktif kalmış. Bu nedenle README'deki tek anahtar yaklaşımı yalnızca tarihsel açıklama değildir; kodda gerçek bir alternatif kimlik doğrulama yolu olarak duruyor.

Riskler:
- Anahtarın kim tarafından kullanıldığı kişi bazında ayırt edilemez.
- Anahtarın paylaşılması/ele geçirilmesi tüm ortak kullanıcıları etkiler.
- Rotasyon, iptal ve erişim denetimi kullanıcı bazında yapılamaz.
- Header'ın tarayıcıda veya istemci bundle'ında tutulması halinde sızıntı riski büyür. İncelenen arayüzde değerinin istemciye gömüldüğü görülmedi; yine de kullanım yüzeyi kaldırılmalı.
- API erişim log'larında kimlik bazlı iz sürme zayıflar.

**Ahlas önerisi:** Legacy header auth kullanılmasın. Google OAuth veya Supabase Auth ile doğrulanmış kullanıcı ID'si, Ahlas eğitmen tablosu/rolü ve sunucu tarafı yetki kontrolü kullanılsın. En az bir yedek yönetici hesabı, MFA, oturum iptali ve denetlenebilir audit log tasarlansın.

### 6.2 “Anonim öğrenciler” gerçekte ne anlama geliyor?

Kodda öğrencinin LMS hesabı açması zorunlu görünmüyor; ancak `components/submit-assignment.tsx` ad soyad alanı gösteriyor ve `app/api/submit/route.ts` bunu zorunlu tutuyor. E-posta isteğe bağlı. Teslim içeriği, ad, varsa e-posta, puan ve AI geri bildirimi `submissions` tablosuna yazılıyor. Dolayısıyla bu model **hesapsız/oturumsuz teslim** olabilir; veri açısından anonim değildir.

Ayrıca:
- Öğrenci cevabı AI puanlaması için Groq modeline prompt olarak gönderiliyor.
- Saklama süresi, silme akışı, veri sahibi başvuru mekanizması ve AI sağlayıcı veri işleme şartları bu kaynak kodda görünmüyor.
- Kullanıcıya gönderim öncesi aydınlatma, AI değerlendirme bilgisi ve gerekli hukuki dayanak/izin akışı görünmüyor.
- Öğrenci küçük yaştaysa veli/kanuni temsilci ve çocuk verisi süreçleri ayrıca değerlendirilmelidir.

**Ahlas önerisi:** “Anonim” ifadesi kullanılacaksa gerçekten kimliksiz/ilişkilendirilemez veri modeli kurulmalı. Ad soyad gerekiyorsa “hesap açmadan teslim” olarak tanımlanmalı; hangi verinin niçin toplandığı açıklanmalı. E-posta varsayılan olarak toplanmamalı. AI sağlayıcısına gönderim, saklama ve silme kuralları önceden belirlenmeli. AI puanı tek başına yüksek etkili karar veya kesin başarı ölçütü yapılmamalı; eğitmen incelemesi ve itiraz olanağı bulunmalı.

## 7. KVKK ve mahremiyet değerlendirmesi

Bu bölüm teknik kod gözlemi ve ürün önerisidir; hukuki görüş değildir.

| Veri / işlem | Kodda görülen durum | Ahlas için gerekli kontrol |
|---|---|---|
| Eğitmen e-postası | Google OAuth kullanıcı e-postası whitelist kontrolünde | Aydınlatma, erişim yetkisi, hesap silme/çıkarma ve log saklama |
| Öğrenci adı | Ödev tesliminde zorunlu; sertifikada da kullanılıyor | Amaçla sınırlılık, saklama süresi, erişim ve silme |
| Öğrenci e-postası | Ödevde isteğe bağlı; sertifika API'sinde opsiyonel | Gerçekten gerekli mi; ayrı ve açık bilgilendirme |
| Ödev cevabı | Veritabanına kaydediliyor, Groq'a gönderiliyor | Veri minimizasyonu, sağlayıcı sözleşmesi/konum, aktarım hukuku, saklama/silme |
| AI puanı ve geri bildirim | Kalıcı olarak teslim kaydıyla tutuluyor | AI kullanımının açıklanması, insan incelemesi, itiraz ve düzeltme |
| Sertifika bilgileri | Kodla public doğrulama endpoint'inden ad/kurs/tarih dönüyor | Kamuya açık alanları asgariye indirme, kod paylaşımının etkisini açıklama |
| Materyal dosyaları | Storage'a yükleniyor; ID ile signed URL alınabiliyor | Bucket private, erişim kontrolü, zararlı dosya taraması, silme/retention |
| Teknik log/IP | Rate-limit için IP header'ları okunuyor | Logların amacı, erişimi, saklama süresi ve güvenilir proxy yapılandırması |

Ahlas lansmanı öncesi en azından KVKK aydınlatma metni, gerekiyorsa açık rıza/diğer uygun hukuki dayanak, çerez bildirimi, saklama-imha politikası, veri sahibi başvuru süreci, hizmet sağlayıcılarla veri işleme şartları ve yurt dışına veri aktarımı değerlendirmesi uzman tarafından tamamlanmalı. Açık rıza her işlem için otomatik çözüm değildir; amaç ve hukuki dayanak ayrı belirlenmelidir.

## 8. “Atölye bu koda dayanıyorsa / dayanmıyorsa” karar ağacı

### A. Bugünkü atolye.nejdettut.com bu koda dayanıyorsa

1. Önce Vercel projesi, domain alias, deploy commit SHA ve kullanılan Supabase URL'si Nejdet tarafından doğrulansın. Bu eşleştirme yapılmadan DNS veya yönlendirme değişikliği yapılmasın.
2. Uygulama kodu Ahlas deposuna doğrudan taşınmasın. Önce kişisel site Supabase bağlantısı ve tüm secret'lar ayrıştırılsın.
3. Ahlas için ayrı Supabase projesi, yeni tablolar, yeni Storage bucket'ları, RLS ve ayrı environment variables oluşturulsun.
4. Öğrenci ve kurs verisi aktarılacaksa yalnızca gerekli alanlar taşınsın; veri sahibi bilgilendirmesi, hukuki dayanak, erişim, doğrulama ve rollback planı önceden onaylansın.
5. Legacy `LMS_INSTRUCTOR_SECRET` yolu kaldırılmadan ve materyal/ödev API yetkileri düzeltilmeden yeni alan adında ücretli/özel içerik açılmasın.
6. Önce preview/staging ortamında uçtan uca test; sonra Nejdet'in açık onayıyla domain geçişi.

**Risk:** Kişisel site veritabanı veya anahtarlarının Ahlas'a taşınması, eski uygulamanın iki marka arasında istemeden ortak veri/erişim kullanması ve öğrenci dosyalarının yanlışlıkla herkese açılması.

### B. Bugünkü atolye.nejdettut.com bu koda dayanmıyorsa

1. Bu repo yalnızca referans/örnek olarak tutulmalı; canlı sistemin gerçek deposu, commit'i, Vercel projesi ve Supabase kaynağı Nejdet tarafından gösterilmeli.
2. Gerçek Ahlas LMS kaynağı Ahlas deposuna veya yetki verilen ayrı bir salt-okunur paket olarak sağlanmalı; kişisel site deposuna erişim istenmemeli.
3. Faz 0 raporundaki mimari ve güvenlik değerlendirmesi gerçek kaynakla yeniden yapılmalı.
4. Referans LMS'den yalnızca seçilen işlevler yeniden tasarlanmalı; canlı veriye veya mevcut üretim ayarlarına müdahale edilmemeli.

**Risk:** Yanlış kod tabanına göre mimari karar verilmesi, gerçek uygulamadaki güvenlik açıklarının gözden kaçması ve gereksiz yeniden yazım.

## 9. ahlasegitim.com için önerilen site haritası

Ana site satış, tanıtım, ücretsiz kaynak ve ön kayıt merkezidir. LMS ayrı alt alan adında kalır.

- `/` — Ana sayfa: marka vaadi, hedef kitle, öne çıkan Python eğitimi, ücretsiz başlangıç, eğitmen tanıtımı, SSS, iletişim. Ana sayfanın en altında, footer/iletişimden hemen önce öğrenci görüşleri bölümü.
- `/egitimler` — Eğitim kataloğu: Python, Yapay Zekâ, Eğitmen Eğitimleri; çocuk/robotik içerikleri ayrı ürün kategorisi.
- `/kurslar/python-giris` — Python kurs satış sayfası: doğrulanmış kazanımlar, içerik akışı, format, eğitmen, ücretsiz ders, ön kayıt/başvuru.
- `/ucretsiz-dersler` — Ücretsiz ders ve kaynaklar; YouTube yönlendirmeleri.
- `/egitmen` veya `/hakkimizda` — Eğitmen biyografisi ve yaklaşım.
- `/blog` ve `/blog/[slug]` — SEO ve eğitim içerikleri.
- `/sss` — Sık sorulan sorular.
- `/iletisim` — İletişim kanalları.
- `/on-kayit` — Asgari alanlı form; pazarlama izni ayrı ve isteğe bağlı.
- `/gizlilik`, `/kvkk-aydinlatma`, `/cerez-politikasi`, `/mesafeli-satis`, `/on-bilgilendirme`, `/iade-ve-iptal` — İş modeli ve hukuki süreç netleşince uzman kontrolünden geçmiş sayfalar.

LMS: `atolye.ahlasegitim.com` — giriş, öğrenci paneli, kurslarım, kurs/modül/ders, materyaller, ödevler, ilerleme, sertifika, profil/hesap ve destek. Üyelik/ödeme tamamlanmadan özel kurs içeriği sunucu tarafında korunmalı.

### Öğrenci görüşleri teslimi

Teslim paketindeki `yorumlar.json` 49 kayıt içeriyor; 44 kayıtta `anasayfada_goster: true`. `NOT.md` ise 47 kişi sayısının gösterilmesini söylüyor. Bu sayı farkı Nejdet tarafından doğrulanmadan kişi sayısı/puan gösterilmemeli.

`NOT.md` kaynak notları gereği kurum isimleri yazılmamalı; Google puanı/ortalaması ve Google'a bağlantı eklenmemeli; başlık “Nejdet TUT'un önceki kursları” olmalı, bu yorumlar Ahlas öğrencisiymiş gibi sunulmamalı. Yorumların yayımlanması için kaynak, izin ve kişisel verilerin görünürlüğü ayrıca kontrol edilmeli. Referans tasarımın scroll-snap, mobil kaydırma, klavye erişimi, uzun metin açma ve reduced-motion gereksinimleri korunmalı. `AggregateRating`/`Review` structured data eklenmemeli.

## 10. İçerik katmanı önerisi

> Bu bölümdeki içerik akışı `KOORDINASYON/PLAN_FAZ1.md` §4 ile değiştirildi. Güncel akışta Claude içerikleri doğrudan `content/` altına PR ile ekler; `TESLIM/` canlı içerik için ara kuyruk değildir.

Claude'un video, ders metni ve açıklama ekleyebilmesi için uygulama koduna dokunması gerekmemeli.

Önerilen yapı:
- `content/courses/python-giris/course.json`
- `content/courses/python-giris/modules/modul-01/module.json`
- `content/courses/python-giris/modules/modul-01/lessons/01-giris/lesson.md`
- `content/courses/python-giris/modules/modul-01/lessons/01-giris/lesson.json`

Her ders metadata'sı:
- sabit `course_slug`, `module_slug`, `lesson_slug`, `position`
- başlık, kısa açıklama, öğrenme kazanımları
- `video_provider`, `video_id` (gizli/unlisted video URL'si yerine gerektiğinde ID)
- `visibility`: `public` | `enrolled` | `draft`
- ders metni/markdown yolu
- materyal metadata'sı (dosya Drive/Git dışı depoda; repo'ya büyük medya koyulmaz)
- son güncelleme ve içerik sürümü.

İş akışı:
1. Claude yalnızca `KOORDINASYON/TESLIM/` altında paket hazırlar.
2. Paket şemaya göre doğrulanır; içerik yayınlanmadan önce Nejdet doğruluğu onaylar.
3. Yetkili içerik yöneticisi/pipeline paketi içeri aktarır; içerik değişikliği ile uygulama kodu ayrılır.
4. İçerik ID'leri kalıcı tutulur; slug değişiklikleri yönlendirme/alias mekanizmasıyla yönetilir.

**Risk:** JSON/MDX içeriğini doğrudan çalıştırılabilir kod gibi işlemek XSS/uzaktan kod çalıştırma riskleri doğurabilir. Markdown HTML'i sanitize edilmeli; video ID ve URL allowlist doğrulamasından geçmeli. Ücretli ders içerikleri yalnızca istemci tarafında gizlenmemeli; sunucu tarafı yetkilendirme zorunlu.

## 11. Ahlas için ayrı Supabase veri modeli önerisi

Bu şema öneridir; mevcut migration veya canlı DB'de bulunduğu iddia edilmez.

| Tablo | Amaç | Temel alanlar / ilişkiler |
|---|---|---|
| `profiles` | Auth kullanıcı profili | `id = auth.users.id`, ad, soyad, created_at |
| `user_roles` | Yetkiler | user_id, role (`student`, `instructor`, `admin`), granted_by |
| `courses` | Kurs katalogu | slug, title, description, status, visibility |
| `modules` | Kurs modülleri | course_id, title, position |
| `lessons` | Dersler | module_id, title, markdown/content, video_ref, visibility, position |
| `enrollments` | Kurs kayıt/erişim | user_id, course_id, status, source, started_at, expires_at |
| `lesson_progress` | Ders ilerleme | user_id, lesson_id, status, last_seen_at, completed_at |
| `materials` | Ders dosyaları | lesson_id, storage_path, mime, size, visibility |
| `assignments` | Ödevler | lesson_id, prompt, rubric, due_at |
| `submissions` | Öğrenci teslimleri | assignment_id, user_id veya pseudonymous_id, content, submitted_at |
| `evaluations` | AI/öğretmen değerlendirmesi | submission_id, evaluator_type, score, feedback, reviewed_by |
| `pre_registrations` | Ön kayıt | minimum iletişim alanı, consent flags, source, created_at |
| `payments` | Ödeme kayıtları | provider, provider_reference, amount, currency, status; kart verisi tutulmaz |
| `certificates` | Sertifika ve doğrulama | user_id, course_id, code_hash, issued_at, revoked_at |
| `audit_logs` | Yönetim işlemleri | actor_id, action, entity, timestamp, minimal metadata |

### Yetkilendirme ve RLS

- `anon`: yalnızca yayınlanmış herkese açık katalog ve `visibility=public` ders metadata'sı.
- `authenticated`: kendi profilini, kendi enrollment ve progress kayıtlarını okuyabilir/güncelleyebilir; başka öğrencinin kaydına erişemez.
- `instructor`: yalnızca atanmış kurslardaki içerik/ödev/teslimleri yönetebilir; öğrenci verisi yalnızca eğitim amacıyla ve yetkisi dahilinde.
- `admin`: açıkça tanımlanmış yönetim işlemleri; tüm admin işlemleri audit log'a.
- `service_role`: yalnızca sunucu ortamında, dar kapsamlı servis işlemleri için; istemciye asla gönderilmez.
- Storage bucket'ları varsayılan private. Signed URL yalnızca enrollment/rol doğrulamasından sonra, kısa süreli üretilir.
- Ön kayıt pazarlama izni ayrı nullable/boolean alan ve zaman damgası ile tutulur; izin vermemek hizmet başvurusunu engellemez.

### Yedekleme ve kurtarma

- Supabase planına uygun otomatik günlük yedek ve mümkünse PITR; saklama süresi ve maliyet Nejdet tarafından onaylanmalı.
- Migration'lar Git'te sürümlenir; üretim değişiklikleri PR ve onaylı migration üzerinden.
- Storage dosyaları için ayrı yedek/versiyonlama ve geri yükleme prosedürü.
- Düzenli geri yükleme tatbikatı; yalnızca “backup açık” olması yeterli değildir.
- Secret rotasyonu, erişim envanteri, ihlal müdahale ve log saklama prosedürü.

## 12. Önceliklendirilmiş aksiyonlar

| Öncelik | İş | Neden / kabul koşulu |
|---|---|---|
| P0 | Canlı LMS'nin gerçek repo/deploy/DB eşleşmesini doğrula | Yanlış kaynak üzerinden karar alınmasını önler |
| P0 | Ahlas için ayrı Supabase projesi ve secret sınırı | Kişisel site verisinin/erişiminin karışmasını önler |
| P0 | Legacy `LMS_INSTRUCTOR_SECRET` yaklaşımını Ahlas'ta kullanmama | Tek ortak anahtar riskini kaldırır |
| P0 | Ücretli/özel içerikte sunucu tarafı enrollment kontrolü | Ders ve materyal URL'si sızıntısını engeller |
| P0 | KVKK veri envanteri, AI sağlayıcı ve saklama/silme kararları | Öğrenci verisi ve AI değerlendirmesi için gerekli |
| P1 | Öğrenci hesabı, kayıt, ilerleme ve kurs erişim modeli | Ahlas'ın ücretli LMS ihtiyacını karşılar |
| P1 | Paylaşımlı rate limit, bot önleme ve maliyet alarmı | Açık endpoint kötüye kullanımını sınırlar |
| P1 | Ön kayıt + ödeme + webhook + erişim açma/iptal akışı | Satış ve LMS erişimini güvenilir bağlar |
| P1 | Migration, test ve staging/preview hattı | Kontrollü sürüm ve geri dönüş sağlar |
| P2 | İçerik katmanı ve Claude teslim şeması | İçerik eklerken kod değişikliğini önler |
| P2 | Sertifika mahremiyeti ve güvenli kod üretimi | Kişisel veri ifşasını azaltır |

## 13. Test ve inceleme sınırı

- Bu aşama salt okunur statik kaynak incelemesidir.
- Uygulama çalıştırılmadı; build, lint, unit/integration/e2e veya canlı test yapılmadı.
- Supabase RLS, Storage policy, gerçek ortam değişkenleri, Vercel domain/preview ayarları, Groq veri işleme koşulları ve yedekler doğrulanmadı.
- Kodda gizli anahtar değerleri rapora kopyalanmadı. İncelenen örnek env dosyası değişken adları/boş placeholder'lardan oluşuyor. Gerçek üretim secret'larının güvenli yönetildiği sonucuna varılamaz.

## 14. Sonuç ve onay kapısı

Faz 0'ın amacı uygulama geliştirmek değil, güvenli ve doğru başlangıç mimarisini belirlemektir. Referans LMS'den faydalı işlevler alınabilir; ancak Ahlas'ın ayrı Supabase projesi, ayrı kimlik/yetki modeli, özel içerik erişimi ve öğrenci verisi ilkeleri kurulmadan doğrudan devreye alınması önerilmez.

**Bu PR yalnızca rapor ekler.** Referans `nejdettutcom-lms` deposunda hiçbir dosya, PR, issue veya ayar değiştirilmemiştir. `ahlasegitim` deposunda da yalnızca bu rapor dosyası ayrı dalda sunulmaktadır. Claude incelemesi ve Nejdet'in açık onayı beklenmelidir; merge, canlıya alma veya Faz 1 çalışması bu raporla otomatik olarak başlamaz.
