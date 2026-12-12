---
baslik: "input() neden hep metin (str) döndürür? int() ile dönüşüm"
ozet: "İki sayıyı toplatınca 5050 çıkıyorsa yalnız değilsin. input() her zaman str döndürür; int() ve float() ile doğru dönüşümü öğren."
tarih: 2026-12-13
etiketler: [Python, input, Veri tipleri]
okumaDk: 3
---
Python'da ilk toplama programını yazdın, iki kez 50 girdin ve ekranda **100** yerine **5050** gördün. Python yanlış toplamadı; sen ona metin verdin. Gelelim nedenine.

## input() ne yapar?

`input()` programı durdurur, kullanıcının bir şey yazıp Enter'a basmasını bekler ve yazılanı geri verir:

```python
ad = input("Adın nedir? ")
print("Hoş geldin,", ad)
```

Buradaki kritik bilgi şu: `input()` kullanıcı ne yazarsa yazsın sonucu **her zaman metin (`str`)** olarak verir. Kullanıcı `25` yazsa bile Python bunu "25" yazısı olarak saklar.

## Neden 5050 çıkıyor?

Metinlerde `+` işareti toplama yapmaz, iki metni yan yana ekler:

```python
print("50" + "50")
print(50 + 50)
```

Çıktı:

```
5050
100
```

Tırnaklı olanlar metin, tırnaksız olanlar sayı. `input()` ile aldığın değer de tırnaklı gruba giriyor. Şu program bu yüzden yanlış çalışır:

```python
sayi1 = input("Birinci sayı: ")
sayi2 = input("İkinci sayı: ")
print("Toplam:", sayi1 + sayi2)
```

İkisine de 50 yazarsan çıktı `Toplam: 5050` olur.

## Çözüm: int() ile dönüştür

`int()` bir metni tam sayıya çevirir:

```python
sayi1 = int(input("Birinci sayı: "))
sayi2 = int(input("İkinci sayı: "))
print("Toplam:", sayi1 + sayi2)
```

Şimdi 50 ve 50 girince sonuç 100 olur. `int(input(...))` yazımı içten dışa okunur: önce `input()` çalışır ve metni alır, sonra `int()` onu sayıya çevirir.

Dönüşümü tek başına da deneyebilirsin:

```python
print(int("250") + 50)
print(type("250"))
print(type(int("250")))
```

Çıktı:

```
300
<class 'str'>
<class 'int'>
```

## Ondalıklı sayılar için float()

Fiyat, kilo, mesafe gibi ondalıklı değerler için `float()` kullan. `int()` ondalıklı bir metni çeviremez:

```python
fiyat = float("849.90")
print(fiyat * 2)
```

Çıktı:

```
1699.8
```

Ondalıklı sayıda ondalık ayracı olarak **nokta** kullanılır; `849,90` yazarsan Python hata verir.

## Ters yönde dönüşüm: str()

Bir sayıyı metinle birleştirmek istersen `str()` kullanırsın:

```python
yas = 25
print("Yaşım: " + str(yas))
```

`"Yaşım: " + 25` yazsaydın `TypeError` alırdın, çünkü metinle sayı doğrudan toplanmaz.

## Hangi veriyi çevirmemelisin?

Telefon numarası, TC kimlik numarası, posta kodu gibi üzerinde matematik yapmayacağın değerleri metin olarak bırak. Sayıya çevirirsen baştaki sıfır kaybolur: `05551234567` yazısı `int()` ile `5551234567` olur.

## Hatırlaman gereken tek cümle

`input()` her zaman `str` döndürür; sayı lazımsa `int()` ya da `float()` ile sen çevirirsin.

Bu konuyu, f-string ile düzgün çıktı yazdırmayla birlikte ücretsiz Modül 1'in `input()` bölümünde videolu olarak ve alıştırmalarla çalışabilirsin.
