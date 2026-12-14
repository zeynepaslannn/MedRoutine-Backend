# Postman Test Kanıtları

Bu klasörde henüz güncel TaskFlow API'sinden alınmış Postman ekran görüntüsü bulunmamaktadır. Ekran görüntüsü yerine sahte veya eski MedRoutine görseli kullanılmamalıdır.

Sunucu çalışırken Postman'dan gerçek ekran görüntülerini aşağıdaki adlarla kaydedin:

- `01-create-task.png` — POST /tasks, 201 ve oluşturulan görev yanıtı.
- `02-list-tasks.png` — GET /tasks, 200 ve görev listesi.
- `03-get-task.png` — GET /tasks/:id, 200 ve görev detayı.
- `04-update-task.png` — PUT /tasks/:id, 200 ve güncel görev verisi.
- `05-delete-task.png` — DELETE /tasks/:id, 200 ve silme yanıtı.
- `06-logger.png` — terminalde method, endpoint ve timestamp satırları.

Her görüntüde mümkünse metot, URL, HTTP durum kodu, response body ve Postman test sonuçları okunabilir olmalıdır. Ekran görüntülerini gerçek formatıyla PNG olarak kaydedin.
