# TaskFlow – Postman Test Kanıtları

Bu klasör, güncel TaskFlow API'si için hazırlanmış 17 numaralandırılmış PNG kanıtını içerir.

| Dosya | İçerik |
|---|---|
| [01-create-task.png](01-create-task.png) | POST /tasks – 201 Created |
| [02-list-tasks.png](02-list-tasks.png) | GET /tasks – 200 OK |
| [03-get-task.png](03-get-task.png) | GET /tasks/:id – 200 OK |
| [04-update-task.png](04-update-task.png) | PUT /tasks/:id – 200 OK |
| [05-delete-task.png](05-delete-task.png) | DELETE /tasks/:id – 200 OK |
| [06-logger.png](06-logger.png) | Terminal logger çıktısı |
| [07-collection-run.png](07-collection-run.png) | Postman Collection Runner |
| [08-verify-updated-task.png](08-verify-updated-task.png) | Güncellenen görev doğrulaması |
| [09-empty-update-400.png](09-empty-update-400.png) | Boş güncelleme – 400 |
| [10-verify-deleted-task-404.png](10-verify-deleted-task-404.png) | Silinen görev – 404 |
| [11-not-found-id-404.png](11-not-found-id-404.png) | Bulunamayan ID – 404 |
| [12-invalid-id-400.png](12-invalid-id-400.png) | Geçersiz ID – 400 |
| [13-missing-fields-400.png](13-missing-fields-400.png) | Eksik alanlar – 400 |
| [14-invalid-priority-400.png](14-invalid-priority-400.png) | Geçersiz priority – 400 |
| [15-invalid-status-400.png](15-invalid-status-400.png) | Geçersiz status – 400 |
| [16-invalid-data-types-400.png](16-invalid-data-types-400.png) | Geçersiz veri tipleri – 400 |
| [17-malformed-json-400.png](17-malformed-json-400.png) | Hatalı JSON – 400 |

Ana proje açıklaması ve kurulum bilgileri repository kökündeki [README.md](../../README.md) dosyasındadır. Test senaryolarının listesi [Postman kontrol listesinde](../../docs/Postman-Test-Checklist.md) bulunur.
