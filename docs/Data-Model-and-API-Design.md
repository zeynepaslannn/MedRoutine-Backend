# TaskFlow – Veri Modeli ve API Tasarımı

## Görev veri modeli

| Alan | Tür | Açıklama |
|---|---|---|
| id | Number | Otomatik oluşturulan pozitif tam sayı kimlik |
| title | String | Boş olmayan görev başlığı |
| description | String | Boş olmayan görev açıklaması |
| priority | String | low, medium veya high |
| assignee | String | Görevden sorumlu çalışan |
| status | String | pending, in_progress veya completed; varsayılan pending |
| createdAt | ISO 8601 String | Oluşturulma zamanı |
| updatedAt | ISO 8601 String | Son güncellenme zamanı |

ID ve tarih alanları sunucu tarafından oluşturulur. Güncelleme gövdesinde yalnızca title, description, priority, assignee ve status kabul edilir. PUT endpoint'i mevcut uygulama davranışına uygun olarak kısmi güncelleme yapar; boş gövde reddedilir.

## REST endpoint'leri

| HTTP | Endpoint | İşlev | Başarı kodu |
|---|---|---|---:|
| POST | /tasks | Görev oluşturur ve çalışana atar | 201 |
| GET | /tasks | Tüm görevleri listeler | 200 |
| GET | /tasks/:id | Tekil görev detayını getirir | 200 |
| PUT | /tasks/:id | Gönderilen desteklenen alanları günceller | 200 |
| DELETE | /tasks/:id | Görevi siler | 200 |

Geçersiz istek gövdesi veya ID için 400 Bad Request, bulunmayan görev için 404 Not Found kullanılır. Beklenmeyen sunucu hataları 500 Internal Server Error döndürür.

## Örnek istek

`POST /tasks`

```json
{
  "title": "Sprint değerlendirmesini hazırla",
  "description": "Tamamlanan işleri ekip toplantısı için topla.",
  "priority": "high",
  "assignee": "Zeynep Aslan"
}
```

Başarılı oluşturma yanıtı 201 durum kodu ile görev verisini ve oluşturulan ID'yi içerir. Varsayılan status değeri pending olur.

## Logger ve veri saklama

Logger middleware her isteğin HTTP method, endpoint ve ISO timestamp bilgilerini terminale yazar. Middleware, hatalı JSON istekleri de kaydedilsin diye express.json() öncesinde konumlandırılmıştır. Görevler bellekte tutulur; uygulama yeniden başlatıldığında başlangıç örnek verileri tekrar yüklenir.
