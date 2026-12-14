# TaskFlow Postman Test Kontrol Listesi

1. Proje klasorunde npm install komutunu calistirin.
2. Sunucuyu npm start ile baslatin.
3. Terminalde TaskFlow API is running at http://localhost:3000 mesajini dogrulayin.
4. postman/TaskFlow-Postman-Collection.json dosyasini Postman'a import edin.
5. Istekleri koleksiyon sirasiyla calistirin.

| Sira | Istek | Beklenen durum |
|---:|---|---:|
| 1 | POST /tasks | 201 Created |
| 2 | GET /tasks | 200 OK |
| 3 | GET /tasks/:id | 200 OK |
| 4 | PUT /tasks/:id | 200 OK |
| 5 | DELETE /tasks/:id | 200 OK |
| 6 | GET /tasks/999999 | 404 Not Found |
| 7 | Gecersiz POST /tasks | 400 Bad Request |

Postman CRUD ekran goruntulerini ve Logger terminal kaydini guncel TaskFlow API'siyle test ettikten sonra postman/evidence/ klasorune ekleyin. Eski hatirlatici API surumune ait ekran goruntuleri TaskFlow kaniti degildir.
