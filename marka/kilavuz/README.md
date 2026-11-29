> **Not (30.11.2026, Nejdet):** Geçerli maskot yalnızca `marka/maskot-3b/` klasöründeki 28 pozluk 3B robottur. Bu kılavuzdaki 14 pozluk vektör maskot ve maskotlu rozet kullanılmaz.

# Kodfuture: Marka Kılavuzu

**Kodfuture**, çocuklara ve gençlere kodlama, robotik ve yapay zekâ öğreten bir eğitim markası. Slogan: **"Gelecek bugünden başlar."**

Kimlik üç parçalı bir sistem: **yatay logo** (ana imza), **K amblemi** (lacivert gövde + mavi < + sarı oynat üçgeni) ve **robot maskot**. Amblem her logoda yazının yanında ya da üstünde yer alır; sarı » yalnızca grafik öğe ve maskotun tepe süsü olarak kalır.

![Kodfuture yatay logo](/_blob/8c3b94d5f0d5d27c692a9772e37d1ed4)

---

## 1. Logo seti

| Parça | Dosya | Ne zaman |
| --- | --- | --- |
| Yatay logo (sloganlı) | `kodfuture-yatay.svg` | Varsayılan. Açık zemin: amblem + lacivert "Kod" + sarı "future" |
| Yatay logo (yalın) | `kodfuture-yatay-yalin.svg` | Slogan okunamayacak kadar küçük yerler |
| Koyu zemin kartı | `kodfuture-yatay-koyu-zemin.svg`, `kodfuture-yatay-yalin-koyu-zemin.svg` | Lacivert kart: beyaz "Kod", sarı "future", beyaz slogan |
| Mavi zemin kartı | `kodfuture-yatay-mavi-zemin.svg` | Mavi kapak ve bannerlar; amblemde < beyaz |
| Tek renk | `kodfuture-yatay-tek-renk.svg`, `-tek-renk-beyaz.svg` | Damga, lazer kesim, fotoğraf üstü beyaz baskı |
| Dikey / kare | `kodfuture-dikey.svg`, `kodfuture-kare-koyu-zemin.svg`, `kodfuture-kare-acik-zemin.svg` | Kare alanlar, sosyal medya kartları, roll-up |
| K amblemi | `kodfuture-k-ikon.svg` | Favicon, video filigranı, slayt köşesi |
| Uygulama ikonu | `kodfuture-uygulama-ikonu.svg` | Mobil uygulama, PWA |
| Profil fotoğrafı | `kodfuture-profil-koyu.svg`, `-mavi.svg`, `-beyaz.svg` | Instagram, YouTube, X, LinkedIn (@kodfuturetr) |
| Ok (») | `kodfuture-ok.svg` | Grafik öğe: madde işareti, geçiş animasyonu |

Kullanmadan önce `Logolar` grubundaki vektör dosyaları alın. `Taslaklar` grubu yalnızca yapay zekâ ile üretilmiş orijinal referanslardır; baskıya ya da web'e gönderilmez.

### Koruma alanı
Logonun çevresinde en az **"K" harfinin yüksekliği** kadar boşluk bırakın. Bu alana metin, kenar ya da başka logo girmez.

### En küçük boyut
- Yatay logo (sloganlı): ekranda **160 px**, baskıda **35 mm** genişlik
- Yatay logo (yalın): ekranda **100 px**, baskıda **22 mm**
- K ikonu: **16 px** (favicon). Bundan küçüğü yok

### Yapılmayacaklar
- Logoyu esnetmeyin, eğmeyin, döndürmeyin.
- "Kod" ile "future" renklerini yer değiştirmeyin, araya boşluk koymayın. Marka adı **tek kelime**: *Kodfuture* (Kod Future, KodFuture, KODFUTURE değil).
- Gölge, parlama, gradyan ya da 3D efekt eklemeyin.
- Sarı oku logodan ayırıp yerine başka bir simge koymayın.
- Mavi zemine lacivert logo, sarı zemine beyaz logo koymayın; okunmaz.
- Maskotu logonun yerine kullanmayın. Maskot logoya **eşlik eder**, onun yerine geçmez.

---

## 2. Renkler

| Token | HEX | RGB | Rol |
| --- | --- | --- | --- |
| `kod-lacivert` | `#0B1B45` | 11, 27, 69 | Ana renk: metin, "Kod", koyu zeminler |
| `future-mavi` | `#1663F5` | 22, 99, 245 | İkinci renk: "future", butonlar, bağlantılar |
| `gelecek-sari` | `#FBC20F` | 251, 194, 15 | Vurgu: ok, rozet, küçük detaylar |
| `zemin-alt` | `#F5F7FB` | 245, 247, 251 | Kart ve kutu zemini |
| `murekkep-soluk` | `#4A5578` | 74, 85, 120 | İkincil metin |

**Oran:** yüzeyin yaklaşık %60'ı beyaz/açık, %25'i lacivert, %10'u mavi, %5'i sarı. Sarı az kullanıldıkça daha çok dikkat çeker.

**Okunabilirlik kuralları**
- Beyaz üzerinde lacivert metin (16.7:1) ve mavi metin (5.1:1) serbest.
- Lacivert üzerinde beyaz ya da sarı metin serbest (sarı 10.2:1).
- **Beyaz üzerinde sarı metin** okunurluğu düşüktür (1.6:1). Logodaki sarı "future" bu kuralın tek istisnasıdır; logo 160 px'ten küçük kullanılacaksa koyu zemin sürümünü seçin. Gövde metni ve başlıklarda beyaz üstüne sarı yazı kullanılmaz.
- **Lacivert üzerinde mavi metin** küçük boyutta yasak (3.3:1); 24 px üstü başlıkta kabul.
- Sarı buton/etiket üzerinde metin her zaman lacivert (`sari-ustu`).

Baskı için yaklaşık CMYK karşılıkları (matbaa prova ile doğrulanmalı): Lacivert C100 M85 Y35 K45 · Mavi C85 M60 Y0 K0 · Sarı C0 M25 Y95 K0.

---

## 3. Yazı tipleri

- **Poppins** (Bold 700 / SemiBold 600 / Medium 500 / Regular 400): Logo, başlık ve gövde metni. Logodaki yazı da Poppins Bold ile çizildi. Türkçe karakterlerin tamamını (ğ, ş, ı, İ, ç, ö, ü) destekler, ücretsizdir (OFL lisansı).
- **JetBrains Mono**: Kod örnekleri, terminal görselleri, ders kodu blokları.

| Stil | Boyut / Satır | Ağırlık | Kullanım |
| --- | --- | --- | --- |
| `vitrin` | 56 / 60 | 700 | Afiş ana başlığı, slayt kapağı |
| `baslik-1` | 40 / 48 | 700 | Sayfa başlığı |
| `baslik-2` | 28 / 36 | 600 | Bölüm başlığı |
| `baslik-3` | 20 / 28 | 600 | Kart başlığı |
| `govde` | 16 / 26 | 400 | Paragraf |
| `slogan` | 16 / 24 | 500 | Slogan, alt başlık |
| `kucuk` | 14 / 22 | 400 | Not, dipnot |
| `kod` | 14 / 22 | 400 mono | Kod bloğu |

Word, PowerPoint ya da Canva'da Poppins yoksa yedek olarak **Montserrat**, o da yoksa **Arial** kullanın.

---

## 4. Maskot: robot

![Kodfuture maskot](/_blob/865da2202b894cb1fdbf539d82d8ee12)

Beyaz parlak gövdeli, lacivert vizörlü, camgöbeği (#5FE3FF) parlayan gözlü, sarı kulaklıklı robot. Başında sarı » tepe, göğsünde K amblemi taşır. Tam vücut, 3B görünümlü çizilmiştir (logo kuralındaki gradyan/3B yasağı maskota uygulanmaz). Kişiliği: **meraklı, cesaretlendirici, sabırlı.** Hata yapan öğrenciye kızmaz, "Bir daha deneyelim!" der.

- Ders materyallerinde ipucu kutularının, "Biliyor muydun?" köşelerinin ve tebrik ekranlarının sahibi.
- Logoyla aynı karede olacaksa logonun **yanında ya da üstünde** durur; logonun harflerine değmez.
- **Maskot** grubunda 14 poz var: harika, merhaba, başardım, kutlama, hedefe ulaştım, fikrim var, düşünüyor, kod yazıyoruz, öğreniyorum, sen de yapabilirsin, başaracağız, şaşkın, üzgün, heyecanlı. Yeni pozlar aynı çizgi kalınlığı (5–6 px lacivert kontur) ve renklerle üretilmeli.

---

## 5. Ses ve dil

- **Kısa ve net.** "Bugün ilk robotunu programlıyorsun." "Yapay zekâ ile tanışma zamanı."
- **Sen dili**: öğrenciye doğrudan seslenir. Velilere yönelik metinlerde "siz".
- **Merak uyandıran, abartısız.** "Dünyanın en iyi kodlama okulu" yerine "Çocuğunuz ilk oyununu 4 haftada yapsın."
- Teknik terimler Türkçe karşılığıyla birlikte: "döngü (loop)", "değişken (variable)".
- Ünlem en fazla bir tane, emoji yok (çocuk materyallerinde maskot bu işi görür).

---

## 6. Uygulama örnekleri

- **Sertifika:** beyaz zemin, üstte yatay logo, altta lacivert bant içinde sarı ok, köşede maskot rozeti.
- **YouTube / Instagram:** profil fotoğrafı = uygulama ikonu; kapak = lacivert zemin + koyu zemin logosu + maskot.
- **Sunum:** kapak lacivert, iç sayfalar beyaz; sağ alt köşede K ikonu; madde işaretleri sarı ok.
- **Tişört / merch:** lacivert tişört + koyu zemin logosu (göğüs) veya beyaz tişört + dikey logo.

---

## 7. Sonraki adımlar

1. Vektör dosyalar Poppins Bold ile yeniden çizildi; bir grafiker gözüyle son harf aralığı (kerning) kontrolü önerilir.
2. **TÜRKPATENT**'te "Kodfuture" adı için 41. sınıf (eğitim) ve 9. sınıf (yazılım) marka araştırması yapılmalı.
3. Alan adı ve sosyal medya kullanıcı adları (kodfuture.com, .com.tr, @kodfuture) kontrol edilip alınmalı.
