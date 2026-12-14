# TaskFlow – Görev ve Proje Yönetim Sistemi API

TaskFlow, bir yazılım şirketindeki ekip görevlerinin oluşturulması, çalışanlara atanması, önceliklendirilmesi ve durumlarının takip edilmesi için Node.js ve Express.js ile geliştirilmiş bir REST API bitirme projesidir.

> **Repository notu:** GitHub deposu henüz `MedRoutine-Backend` adını taşımaktadır. Depo adı GitHub ayarlarından `TaskFlow-Backend` olarak değiştirildiğinde aşağıdaki yeni URL kullanılabilir. Şu an geçerli adres `https://github.com/zeynepaslannn/MedRoutine-Backend.git` şeklindedir.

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

Mevcut repository adı korunurken:

```bash
git clone https://github.com/zeynepaslannn/MedRoutine-Backend.git
cd MedRoutine-Backend
npm install
```

GitHub deposu `TaskFlow-Backend` olarak yeniden adlandırıldıktan sonra:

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
│   └── evidence/README.md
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

### Örnek hata yanıtları

```json
{ "message": "Validation failed.", "errors": ["priority must be one of: low, medium, high."] }
```

Geçersiz JSON veya ID için 400, bulunamayan görev ya da endpoint için 404, beklenmeyen sunucu hatası için 500 döndürülür.

## Logger middleware

Logger tüm HTTP isteklerini terminale aşağıdaki biçimde yazar:

```text
[2026-12-14T12:00:00.000Z] POST /tasks
[2026-12-14T12:00:01.000Z] GET /tasks
```

Hatalı JSON gövdelerinin de loglanabilmesi için logger, `express.json()` middleware'inden önce çalışır.

## Postman testlerinin çalıştırılması

1. Sunucuyu `npm start` ile başlatın.
2. `postman/TaskFlow.postman_collection.json` dosyasını Postman'a import edin.
3. `baseUrl` collection variable değerini `http://localhost:3000` olarak doğrulayın.
4. Collection Runner ile istekleri sırayla çalıştırın. İlk POST isteği oluşturulan ID'yi `taskId` collection variable olarak kaydeder.
5. Pozitif CRUD ve negatif 400/404 assertion'larını kontrol edin.

## Test ekran görüntüleri

Güncel API'den alınmış gerçek Postman ekran görüntüleri `postman/evidence/` klasörüne eklenmelidir. Dosya isimleri ve çekim yönergeleri bu klasörün README dosyasında listelenir. Eski MedRoutine ilaç hatırlatma API'si görselleri TaskFlow kanıtı olarak kullanılmamalıdır.

## Verilerin saklanma yöntemi

Görevler veritabanında değil, bellekteki JavaScript dizisinde tutulur. Sunucu yeniden başlatıldığında çalışma sırasında eklenen veya değiştirilen kayıtlar kalıcı olmaz; örnek görev listesi yeniden yüklenir.
