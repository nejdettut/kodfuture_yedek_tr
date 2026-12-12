---
baslik: "print() ile ilk 5 dakikan: Python'da ekrana yazdırmanın temelleri"
ozet: "Python'a yeni başlıyorsan ilk komutun print() olacak. Metin ile sayı farkını, sep ve end ayarlarını ve ilk hata mesajını 5 dakikada öğren."
tarih: 2026-12-13
etiketler: [Python, print, Başlangıç]
okumaDk: 3
---
Python öğrenmeye başladığında ilk tanışacağın komut `print()`. Parantezin içine yazdığın bilgiyi ekrana yazdırır. Bu yazıda 5 dakikada onu rahatça kullanır hâle geleceksin. Aşağıdaki örnekleri Google Colab'da ya da herhangi bir Python ortamında kendin çalıştırabilirsin.

## İlk programın

```python
print("Merhaba Dünya!")
```

Çıktı:

```
Merhaba Dünya!
```

Metinleri tırnak içinde yazarız. Tırnak, Python'a "bu bir yazı, olduğu gibi yazdır" demenin yolu.

## Metin mi sayı mı?

Sayıları tırnaksız yazarsan Python onları hesaplar. Tırnak içine alırsan metin olarak görür:

```python
print(2026)
print(10 + 5)
print("10 + 5")
```

Çıktı:

```
2026
15
10 + 5
```

Üçüncü satırda tırnak olduğu için Python toplama yapmadı, yazıyı aynen yazdırdı. Başlangıçta en sık karışan nokta bu.

## Virgülle birden fazla şey yazdır

`print()` içine virgülle ayırarak birden çok değer verebilirsin. Python aralarına otomatik olarak birer boşluk koyar:

```python
print("Adım:", "Elif")
```

Çıktı:

```
Adım: Elif
```

## sep ve end ile çıktıyı ayarla

`sep` değerlerin **arasına** ne konacağını, `end` ise satırın **sonuna** ne konacağını belirler:

```python
print(15, 11, 2026, sep="/")

print("Yükleniyor", end="")
print(".", end="")
print(".")
print("Tamamlandı!")
```

Çıktı:

```
15/11/2026
Yükleniyor..
Tamamlandı!
```

Normalde `print()` her çağrıdan sonra alt satıra geçer. `end=""` dediğinde alt satıra geçmez, sonraki yazı aynı satırdan devam eder.

## Alt satır ve sekme

`\n` alt satıra geçer, `\t` sekme boşluğu bırakır:

```python
print("Ürün\tAdet\tFiyat")
print("Ekmek\t2\t20 TL")
```

## Yorum satırı

`#` işaretinden sonrasını Python çalıştırmaz. Yorumlar, kodu okuyan insanlar içindir:

```python
# Bu satır çalışmaz, sadece not
print("Hoş geldiniz!")  # Satır sonuna da yorum yazılabilir
```

## İlk hatan

Hata almak normal; her programcı sürekli hata alır. Önemli olan mesajı okumak. Şunu dene:

```python
pirnt("Merhaba")
```

Python `NameError` verir, çünkü `pirnt` adında bir şey tanımlı değil. Hata mesajını **en alt satırdan** okumaya başla: hatanın türü ve açıklaması orada yazar. Eksik tırnak ise `SyntaxError` verir.

## Küçük görev

Kendini 3 satırda tanıt: adın, yaşadığın şehir ve Python'u neden öğrenmek istediğin. Sonra `sep` ile `08:30:00` yazdırmayı dene.

İpucu: `print("08", "30", "00", sep=":")`

`print()` ilk adım; ardından değişkenler, `input()` ve f-string geliyor. Bunların hepsini videolu anlatımla, alıştırmalarla birlikte ücretsiz Modül 1'de bulabilirsin.
