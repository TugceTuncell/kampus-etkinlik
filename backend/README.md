# Kampüs Etkinlikleri API — Sprint 9

Tuğçe Tuncel · 2311012063

Express ve Mongoose ile MongoDB üzerinde etkinlik listeleme,
oluşturma, güncelleme, silme, arama ve yaklaşan etkinlikleri listeleme.

## Kurulum

Komutları backend klasöründe çalıştırın:

```powershell
npm.cmd install
```

.env dosyası yoksa .env.example dosyasını .env adıyla kopyalayın.
MONGODB_URI alanına kendi MongoDB bağlantınızı yazın.
Gerçek bağlantı adresini GitHub'a eklemeyin.

## Başlangıç verisi ve sunucu

```powershell
npm.cmd run seed
npm.cmd run dev
```

Seed komutu mevcut etkinlikleri silerek altı başlangıç kaydını yükler.
Başlangıç verisinde iki geçmiş, dört Aralık 2026 tarihli etkinlik vardır.

Varsayılan sunucu adresi: http://localhost:3000

## REST sözleşmesi

| Metot | Endpoint | Başarılı | Hata | Durum |
|---|---|---|---|---|
| GET | /health | 200 | — | Çalışıyor |
| GET | /events?search=&category= | 200 | 400: geçersiz sorgu türü | Çalışıyor |
| GET | /events/upcoming | 200 | — | Çalışıyor |
| GET | /events/:id | 200 | 404 | Çalışıyor |
| POST | /events | 201 | 400 | Çalışıyor |
| PATCH | /events/:id | 200, güncel kayıt | 400, 404 | Çalışıyor |
| DELETE | /events/:id | 204, boş gövde | 404 | Çalışıyor |

Geçersiz veya bulunamayan kimlikler detay, PATCH ve DELETE
işlemlerinde 404 döndürür.

Hata biçimi:

```json
{
  "error": {
    "message": "Event not found"
  }
}
```

## Tarih biçimi

Etkinlik tarihleri API'de GG-AA-YYYY biçimindedir.

Örnek: 20-12-2026

MongoDB'de date alanı gerçek Date türündedir.
Geçersiz biçimler ve 31-02-2026 gibi tarihler 400 döndürür.
createdAt ve updatedAt zaman damgaları ISO biçiminde kalır.

## PATCH

Yalnızca gönderilen alanlar güncellenir.

```json
{
  "capacity": 55
}
```

returnDocument: "after" güncellenmiş kaydı döndürür.
runValidators: true model doğrulamalarını çalıştırır.

Boş body, geçersiz alan değerleri ve _id, createdAt,
updatedAt, __v alanlarını değiştirme girişimleri 400 döndürür.

## Arama ve kategori

/events?search=atölye

Başlıkta büyük/küçük harf duyarsız arama yapar.
Regex özel karakterleri metin olarak aranır.

/events?category=Atölye

Kategoriye göre filtreler.

/events?search=atölye&category=Atölye

Arama ve kategori filtresini birlikte uygular.

## Yaklaşan etkinlikler

/events/upcoming

UTC'ye göre bugün ve sonrasındaki etkinlikleri getirir.
Önce tarihe, aynı tarihte saate göre artan sıralama yapar.
/upcoming route'u /:id route'undan önce tanımlıdır.

## Postman ve Newman

Hocanın koleksiyonu:

https://webdersi.vercel.app/test.json

Postman'da bu adresi Import ile içeri aktarın.
Run collection ile bütün istekleri sırayla çalıştırın.

Beklenen: 18 istek, 45 test, 0 başarısızlık.

Koleksiyonu backend/requests/kampus-api.json olarak dışarı aktarın.
Runner sonuçlarını backend/requests/run-results.json olarak kaydedin.

Sunucu açıkken ayrı terminalde:

```powershell
newman.cmd run https://webdersi.vercel.app/test.json
```

Koleksiyon oluşturduğu deneme kaydını PATCH ile günceller ve
DELETE ile siler. Başlangıç kayıtlarını silmez.

## Teslim

Her uygulama adımı ayrı commit ile kaydedilir.
Kod ve test sonuçları GitHub'a push edilir.
Bu hafta ders sitesine ayrıca teslim yapılmaz.

.env, node_modules ve gerçek Atlas bağlantısı GitHub'da bulunmamalıdır.
.env.example güvenli örnek olarak kalır.

Derse katılım gerekir. Masada backend açıkken hocanın
koleksiyonuyla Newman çalıştırılır.
Push edilen kod ile bilgisayarda çalışan kod aynı olmalıdır.