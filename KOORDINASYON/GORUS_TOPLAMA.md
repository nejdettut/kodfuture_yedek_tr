# Öğrenci ve veli görüşleri: toplama ve yayımlama

Karar (Nejdet, 30.11.2026): Sitede yalnızca **gerçek** ve **yazılı izni alınmış** görüşler yer alır. Uydurma, birleştirilmiş veya anlamı değiştirilmiş görüş kullanılmaz.

## İki tür görüş

| Tür | Nerede görünür | Kaynak |
|---|---|---|
| `onceki` | Ana sayfada eğitmen bölümünün altı ve /egitmen sayfası, "Daha önceki eğitimlerimden görüşler" başlığıyla | Nejdet'in Kodfuture öncesi kurumlarda (okullar, kurslar, özel ders) verdiği eğitimler |
| `kodfuture` | Ana sayfada "Öğrencilerimiz ne diyor?" | Kodfuture öğrencileri (Modül 1 izleyicileri, ileride kayıtlı öğrenciler) |

İzinli görüş yoksa bölüm sitede hiç görünmez.

## Kurallar

1. **İzin:** Her görüş için sahibinden yazılı izin (WhatsApp/e-posta yeterli) alınır ve saklanır. 18 yaş altındaki öğrenciler için izni **veli** verir.
2. **Ad:** Yetişkinler isterse ad + soyadın baş harfi ("Ayşe Y."). 18 yaş altı için yalnızca baş harfler veya "8. sınıf öğrencisi velisi" gibi ifade. Fotoğraf kullanılmaz.
3. **Kurum adı:** Eğitimin verildiği kurum ve yıl yazılabilir; kurumun Kodfuture'u desteklediği izlenimi verilmez. Çekince varsa "Ankara'da bir özel okul · 2024" gibi genel ifade kullanılır.
4. **Metin:** Kısaltılabilir ama anlamı değiştirilmez, ekleme yapılmaz. Yazım hataları düzeltilebilir.
5. **Herkese açık yorumlar** (ör. ozelders.com, YouTube): Bağlantısı `kaynak` alanına yazılır. Yine de mümkünse sahibine haber verilir.
6. **Geri çekme:** Görüş sahibi isterse görüş hemen kaldırılır.

## İzin mesajı (kopyala, gönder)

> Merhaba, ben Nejdet Tut. Daha önce birlikte yaptığımız [ders/eğitim adı, yıl] hakkında bana yazdığınız görüşü, yeni eğitim sitem kodfuture.com'da "Daha önceki eğitimlerimden görüşler" bölümünde paylaşmak istiyorum. Görüş, adınızın [baş harfleri / adı ve soyadının baş harfi] ve "[unvan]" bilgisiyle yer alacak; fotoğraf kullanılmayacak. İzin verirseniz "evet" yazmanız yeterli. İstediğiniz zaman kaldırılmasını isteyebilirsiniz. Teşekkür ederim.

18 yaş altındaki öğrenci için mesaj veliye gönderilir ve "öğrencinizin/sizin görüşünüz" şeklinde düzenlenir.

## Siteye ekleme

`packages/content/data/gorusler.json` dosyasına her görüş için bir kayıt eklenir:

```json
{
  "tur": "onceki",
  "metin": "Görüşün kendisi (anlamı değiştirilmeden).",
  "ad": "A. Y.",
  "unvan": "8. sınıf öğrencisi velisi",
  "baglam": "Vektörel Bilişim · Python, 2024",
  "kaynak": "https://… (varsa)",
  "izin": true
}
```

Görüşleri bana (Claude) metin veya ekran görüntüsü olarak iletmen yeterli; kaydı ben eklerim. `izin: false` olan kayıtlar sitede görünmez, izin beklerken bu şekilde tutulabilir.

## Kodfuture öğrencilerinden görüş toplama

- **Şimdi:** Modül 1 videoları yayınlandıkça YouTube yorumlarından olumlu ve öğretici olanlar, sahibine YouTube'da yanıt olarak izin sorularak alınır.
- **Supabase kurulunca:** LMS'te ders sonunda "Bu ders nasıldı?" formu (puan + kısa görüş + "sitede paylaşılabilir" onay kutusu). Onay kutusu işaretli görüşler buraya eklenmeye aday olur; yayımlama yine Nejdet'in onayıyla yapılır.
