---
baslik: "f-string ile düzgün çıktı yazdırmanın yolu"
ozet: "Değişkenleri yazının içine temiz biçimde yerleştirmek ve sayıları 2 ondalık basamak, binlik ayraç ve yüzde ile göstermek için f-string kullan."
tarih: 2026-12-13
etiketler: [Python, f-string, Çıktı biçimlendirme]
okumaDk: 3
---
Programın doğru hesap yapması yetmez; sonucu da okunaklı göstermesi gerekir. Python'da bunun en rahat yolu **f-string**. Hem kolay yazılır hem de kolay okunur.

## Virgülle yazdırmanın sınırı

Şimdiye kadar değişkenleri `print()` içinde virgülle ayırarak yazdırdın:

```python
ad = "Elif"
yas = 14
print("Adı:", ad, "Yaşı:", yas)
```

Çıktı:

```
Adı: Elif Yaşı: 14
```

Çalışıyor ama cümle kurmak zorlaşıyor. Araya boşluk koymayı Python'a bırakıyorsun ve istediğin biçimi veremiyorsun.

## f-string nasıl yazılır?

Metnin tırnağının önüne bir `f` koy, değişkenleri süslü parantez `{ }` içine yaz:

```python
ad = "Elif"
yas = 14
print(f"{ad} adlı öğrenci {yas} yaşında.")
```

Çıktı:

```
Elif adlı öğrenci 14 yaşında.
```

Metin tek parça gibi yazıldığı için cümleyi kodda da olduğu gibi görürsün. Sayıları `str()` ile metne çevirmene de gerek kalmaz.

## Süslü parantez içinde hesap yapabilirsin

```python
fiyat = 1250
adet = 2
print(f"Toplam: {fiyat * adet} TL")
```

Çıktı:

```
Toplam: 2500 TL
```

## Sayıları biçimlendir

İki nokta üst üste `:` işaretinden sonra biçim yazılır. En işine yarayacak üçü:

- `:.2f` virgülden sonra 2 basamak gösterir.
- `:,` binlik ayıracı koyar.
- `:.1%` sayıyı yüzde olarak gösterir.

```python
ortalama = 7 / 3
print(f"Ortalama: {ortalama:.2f}")

maas = 1234567.891
print(f"Maaş: {maas:,.2f} TL")

oran = 0.4567
print(f"Başarı oranı: {oran:.1%}")
```

Çıktı:

```
Ortalama: 2.33
Maaş: 1,234,567.89 TL
Başarı oranı: 45.7%
```

Dikkat: Python binlik ayıracı olarak virgül, ondalık ayracı olarak nokta kullanır. Türkçe alışkanlığımızdan farklı, ama bu Python'un standart davranışı.

## Küçük bir fiş yazdıralım

Şimdi hepsini birleştir:

```python
urun = "Kulaklık"
fiyat = 1250.5
adet = 3
toplam = fiyat * adet

print("-" * 30)
print(f"Ürün   : {urun}")
print(f"Adet   : {adet}")
print(f"Toplam : {toplam:,.2f} TL")
print("-" * 30)
```

Çıktı:

```
------------------------------
Ürün   : Kulaklık
Adet   : 3
Toplam : 3,751.50 TL
------------------------------
```

`"-" * 30` ifadesi tireyi 30 kez tekrarlayıp bir çizgi çiziyor.

## Sık yapılan hata

`f` harfini unutursan Python süslü parantezleri olduğu gibi yazdırır:

```python
ad = "Elif"
print("Merhaba {ad}")
```

Çıktı `Merhaba {ad}` olur. Metnin önüne `f` koymayı unutma.

## Sıra sende

Bir hesap tutarını, kişi sayısını ve bahşiş yüzdesini değişken olarak yaz; kişi başı ödenecek tutarı 2 ondalık basamakla f-string kullanarak yazdır. `input()` ile kullanıcıdan almak istersen önce `float()` ile dönüştürmeyi unutma.

f-string, ücretsiz Modül 1'de `input()` ile birlikte işleniyor; videolu anlatım ve alıştırmalarla pekiştirebilirsin.
