# TASKFLOW – Gorev ve Proje Yonetim Sistemi API'si

TaskFlow, bir yazilim sirketindeki gorevlerin olusturulmasi, calisanlara atanmasi, takip edilmesi, guncellenmesi ve silinmesi icin Node.js ve Express.js ile gelistirilmis bir REST API'dir.

## Gereksinimler
- Node.js 18 veya uzeri
- npm
- Postman (API testleri icin)

## Kurulum ve calistirma

Depo klasorunde terminal acip su komutlari calistirin:

```bash
npm install
npm start
```

Sunucu `http://localhost:3000` adresinde calisir. Gelistirme modunda otomatik yeniden baslatma icin `npm run dev` komutu kullanilabilir.

## Otomatik test

```bash
npm test
```

Testler Node.js'in yerlesik `node:test` test calistiricisini ve yerlesik Fetch API'sini kullanir.

## API endpoint'leri

| HTTP | Endpoint | Aciklama | Basari yaniti |
|---|---|---|---|
| GET | `/` | API karsilama mesaji ve endpoint listesi | 200 OK |
| POST | `/tasks` | Yeni gorev olusturur ve sorumlu atar | 201 Created |
| GET | `/tasks` | Tum gorevleri listeler | 200 OK |
| GET | `/tasks/:id` | Gorev detayini getirir | 200 OK |
| PUT | `/tasks/:id` | Gorevi gunceller | 200 OK |
| DELETE | `/tasks/:id` | Gorevi siler | 200 OK |

### Ornek POST istegi

`POST http://localhost:3000/tasks`

```json
{
  "title": "Sprint degerlendirmesini hazirla",
  "description": "Tamamlanan isleri topla ve ekip degerlendirmesi icin hazirla.",
  "priority": "high",
  "assignee": "Zeynep Aslan"
}
```

`priority` degerleri: `low`, `medium`, `high`. `status` degerleri: `pending`, `in_progress`, `completed`. Yeni gorev icin `status` varsayilan olarak `pending` olur.

Gecersiz istek verileri `400 Bad Request`, bulunmayan gorev ID'si `404 Not Found` doner.

## Logger middleware

Logger middleware her istegin HTTP yontemini, endpoint'ini ve ISO zaman damgasini terminale yazar.

## Postman ile test

`postman/TaskFlow-Postman-Collection.json` dosyasini Postman'a **Import** edin. `baseUrl` degiskeni `http://localhost:3000` olarak ayarlanmistir. Koleksiyonu sirayla calistirin: POST istegi olusturulan gorev ID'sini kaydeder; GET detay, PUT ve DELETE istekleri bu ID'yi kullanir. Koleksiyonda bulunmayan gorev icin 404 ve gecersiz veri icin 400 negatif testleri de bulunur.

Yoner gedeki test kaniti icin guncel TaskFlow API'siyle basarili POST, GET liste, GET detay, PUT ve DELETE isteklerinin ekran goruntulerini ve terminalde Logger kayitlarini alip `postman/evidence/` klasorune ekleyin. Eski hatirlatici API surumune ait ekran goruntulerini TaskFlow kaniti olarak kullanmayin.

## Proje dokumanlari
- `docs/Project-Introduction.md`: 1-2 sayfalik proje tanitimi (Ogrenci: Zeynep Aslan; Egitmen: Musa Kolcuk).
- `docs/Data-Model-and-API-Design.md`: gorev veri modeli ve endpoint tasarimi.
- `docs/Postman-Test-Checklist.md`: test adimlari ve beklenen durum kodlari.

## Klasor yapisi

```text
MedRoutine-Backend/
├── docs/
│   ├── Data-Model-and-API-Design.md
│   ├── Postman-Test-Checklist.md
│   └── Project-Introduction.md
├── middleware/
│   └── logger.js
├── postman/
│   ├── evidence/
│   └── TaskFlow-Postman-Collection.json
├── routes/
│   └── tasks.js
├── tests/
│   ├── manual_route_smoke.cjs
│   └── tasks.test.js
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
└── server.js
```

## Veri saklama kapsami

Egitim projesinin kapsamini sade tutmak icin gorevler bellek dizisinde saklanir. Sunucu yeniden baslatildiginda oturum sirasinda eklenen veya guncellenen kayitlar sifirlanir. Veritabani, kimlik dogrulama, gelismis filtreleme, arama, sayfalama ve raporlama zorunlu bes gunluk egitim kapsaminin disindadir.
