# TaskFlow Postman Test Kontrol Listesi

## Çalıştırma

1. Depo klasöründe `npm install` komutunu çalıştırın.
2. API'yi `npm start` ile başlatın.
3. Postman'a `postman/TaskFlow.postman_collection.json` dosyasını aktarın.
4. Collection değişkeni `baseUrl` değerini `http://localhost:3000` olarak bırakın.
5. Collection Runner'da istekleri tanımlı sırayla çalıştırın. İlk POST isteği ID'yi `taskId` collection değişkenine kaydeder.

## Olumlu senaryolar

| Sıra | İstek | Beklenen durum |
|---:|---|---:|
| 1 | POST /tasks | 201 |
| 2 | GET /tasks | 200 |
| 3 | GET /tasks/:id | 200 |
| 4 | PUT /tasks/:id | 200 |
| 5 | Güncellenen görevi yeniden GET ile doğrula | 200 |
| 6 | DELETE /tasks/:id | 200 |
| 7 | Silinen görevi yeniden GET ile sorgula | 404 |

## Olumsuz senaryolar

| Senaryo | Beklenen durum |
|---|---:|
| Var olmayan görev ID'si | 404 |
| Sayı olmayan görev ID'si | 400 |
| Eksik zorunlu alan | 400 |
| Geçersiz priority | 400 |
| Geçersiz status | 400 |
| Hatalı veri tipi veya boş metin | 400 |
| Boş PUT gövdesi | 400 |
| Hatalı JSON gövdesi | 400 |

Her istekte durum kodu ve response body assertion'ları bulunur. Negatif isteklerde 400/404 dönmesi beklenen bir sonuçtur; bu assertion'lar PASS olmalıdır.
