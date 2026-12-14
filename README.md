# TaskFlow – Görev ve Proje Yönetim Sistemi API

TaskFlow, bir yazılım şirketindeki ekip görevlerinin oluşturulması, çalışanlara atanması, önceliklendirilmesi ve durumlarının takip edilmesi için Node.js ve Express.js ile geliştirilmiş bir REST API bitirme projesidir.

## Projenin amacı ve senaryosu

Beş günlük Node.js Backend Programlama eğitimi kapsamında REST API, Express routing, CRUD işlemleri, JSON veri alışverişi ve logger middleware konularını uygulamalı olarak gösterir. Bir yazılım ekibindeki görevler başlık, açıklama, öncelik, sorumlu çalışan ve durum alanlarıyla yönetilir.

## Kullanılan teknolojiler

- Node.js 18 veya üzeri, Express.js 4
- JavaScript (CommonJS), REST API ve JSON
- Node.js yerleşik `node:test` test çalıştırıcısı

## Sistem özellikleri

Görev oluşturma, listeleme, ID ile detay görüntüleme, PUT ile kısmi güncelleme ve silme işlemleri bulunur. Öncelikler `low`, `medium`, `high`; durumlar `pending`, `in_progress`, `completed` değerlerini alır. Yeni görevde status belirtilmezse `pending` kullanılır. Hatalı girişler 400, bulunamayan görevler 404 döndürür.

## Gereksinimler ve kurulum

Gereksinimler: Node.js 18+, npm ve isteğe bağlı Postman.

```bash
git clone https://github.com/zeynepaslannn/TaskFlow-Backend.git
cd TaskFlow-Backend
npm install
```

## Projeyi çalıştırma ve otomatik test

```bash
npm start
npm test
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır. Geliştirme için `npm run dev` kullanılabilir. `npm test`, Node.js'in yerleşik test çalıştırıcısını ve Fetch API'sini kullanır.

## Klasör yapısı

```text
TaskFlow-Backend/
├── middleware/logger.js
├── routes/tasks.js
├── tests/tasks.test.js
├── docs/
│   ├── Project-Introduction.md
│   ├── Data-Model-and-API-Design.md
│   └── Postman-Test-Checklist.md
├── postman/
│   ├── TaskFlow.postman_collection.json
│   └── evidence/
│       ├── 01-create-task.png
│       ├── 02-list-tasks.png
│       ├── 03-get-task.png
│       ├── 04-update-task.png
│       ├── 05-delete-task.png
│       ├── 06-logger.png
│       ├── 07-collection-run.png
│       ├── 08-verify-updated-task.png
│       ├── 09-empty-update-400.png
│       ├── 10-verify-deleted-task-404.png
│       ├── 11-not-found-id-404.png
│       ├── 12-invalid-id-400.png
│       ├── 13-missing-fields-400.png
│       ├── 14-invalid-priority-400.png
│       ├── 15-invalid-status-400.png
│       ├── 16-invalid-data-types-400.png
│       ├── 17-malformed-json-400.png
│       └── README.md
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Veri modeli

| Alan | Tür | Açıklama |
|---|---|---|
| `id` | Number | Otomatik pozitif tam sayı |
| `title` | String | Görev başlığı |
| `description` | String | Görev açıklaması |
| `priority` | String | low / medium / high |
| `assignee` | String | Sorumlu çalışan |
| `status` | String | pending / in_progress / completed |
| `createdAt` | ISO date-time | Oluşturulma zamanı |
| `updatedAt` | ISO date-time | Son güncellenme zamanı |

## API endpoint'leri

| HTTP | Endpoint | İşlev | Başarı kodu |
|---|---|---|---:|
| GET | `/` | API bilgisi ve endpoint listesi | 200 |
| POST | `/tasks` | Görev oluşturur ve çalışan atar | 201 |
| GET | `/tasks` | Görevleri listeler | 200 |
| GET | `/tasks/:id` | Görev detayını getirir | 200 |
| PUT | `/tasks/:id` | Gönderilen alanları günceller | 200 |
| DELETE | `/tasks/:id` | Görevi siler | 200 |

PUT mevcut uyumluluk için kısmi güncelleme yapar; boş gövde 400 döndürür.

### Örnek POST isteği

`POST /tasks`

```json
{
  "title": "Sprint değerlendirmesini hazırla",
  "description": "Tamamlanan işleri topla ve ekip değerlendirmesine hazırla.",
  "priority": "high",
  "assignee": "Zeynep Aslan"
}
```

Başarılı yanıt 201 durum kodu ile `{ "message": "...", "data": { ... } }` yapısındadır. Görev ID'si ve tarih alanları sunucu tarafından oluşturulur.

### Örnek hata yanıtı

```json
{
  "message": "Validation failed.",
  "errors": ["priority must be one of: low, medium, high."]
}
```

Geçersiz JSON veya ID için 400, bulunamayan görev ya da endpoint için 404, beklenmeyen sunucu hatası için 500 döndürülür.

## Logger middleware

Logger tüm HTTP isteklerini terminale aşağıdaki biçimde yazar:

```text
[2026-12-14T12:00:00.000Z] POST /tasks
[2026-12-14T12:00:01.000Z] GET /tasks
```

Hatalı JSON gövdelerinin de loglanabilmesi için logger, `express.json()` middleware'inden önce çalışır.

## Postman testleri

Postman koleksiyonu `postman/TaskFlow.postman_collection.json` konumundadır. Koleksiyonu Postman'a import edin, `baseUrl` değerini `http://localhost:3000` olarak doğrulayın ve Collection Runner ile istekleri sırasıyla çalıştırın. İlk POST isteği oluşturulan ID'yi `taskId` collection variable olarak kaydeder.

## Test sonuçları

- **13/13 otomatik test:** başarılı.
- **15/15 Postman testi:** başarılı.

## Postman ekran görüntüleri

17 numaralandırılmış Postman ve logger kanıtı `postman/evidence/` klasöründedir. Görseller aşağıdaki bağlantılardan açılabilir:

| Kanıt | Dosya |
|---|---|
| Görev oluşturma | [01-create-task.png](postman/evidence/01-create-task.png) |
| Görevleri listeleme | [02-list-tasks.png](postman/evidence/02-list-tasks.png) |
| Görev detayı | [03-get-task.png](postman/evidence/03-get-task.png) |
| Görev güncelleme | [04-update-task.png](postman/evidence/04-update-task.png) |
| Görev silme | [05-delete-task.png](postman/evidence/05-delete-task.png) |
| Logger kaydı | [06-logger.png](postman/evidence/06-logger.png) |
| Collection Runner | [07-collection-run.png](postman/evidence/07-collection-run.png) |
| Güncellenen görev doğrulaması | [08-verify-updated-task.png](postman/evidence/08-verify-updated-task.png) |
| Boş güncelleme – 400 | [09-empty-update-400.png](postman/evidence/09-empty-update-400.png) |
| Silinen görev – 404 | [10-verify-deleted-task-404.png](postman/evidence/10-verify-deleted-task-404.png) |
| Bulunamayan ID – 404 | [11-not-found-id-404.png](postman/evidence/11-not-found-id-404.png) |
| Geçersiz ID – 400 | [12-invalid-id-400.png](postman/evidence/12-invalid-id-400.png) |
| Eksik alanlar – 400 | [13-missing-fields-400.png](postman/evidence/13-missing-fields-400.png) |
| Geçersiz öncelik – 400 | [14-invalid-priority-400.png](postman/evidence/14-invalid-priority-400.png) |
| Geçersiz durum – 400 | [15-invalid-status-400.png](postman/evidence/15-invalid-status-400.png) |
| Geçersiz veri tipleri – 400 | [16-invalid-data-types-400.png](postman/evidence/16-invalid-data-types-400.png) |
| Hatalı JSON – 400 | [17-malformed-json-400.png](postman/evidence/17-malformed-json-400.png) |

## Verilerin saklanma yöntemi

Görevler veritabanında değil, bellekteki JavaScript dizisinde tutulur. Sunucu yeniden başlatıldığında çalışma sırasında eklenen veya değiştirilen kayıtlar kalıcı olmaz; örnek görev listesi yeniden yüklenir.
