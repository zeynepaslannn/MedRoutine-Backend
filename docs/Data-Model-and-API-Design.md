# TaskFlow - Veri Modeli ve API Tasarimi

## Gorev veri modeli
| Alan | Tur | Aciklama |
|---|---|---|
| id | Integer | Otomatik gorev kimligi |
| title | String | Gorev basligi |
| description | String | Gorev aciklamasi |
| priority | low / medium / high | Gorev onceligi |
| assignee | String | Gorev sorumlusu |
| status | pending / in_progress / completed | Gorev durumu |
| createdAt / updatedAt | ISO date-time | Olusturulma ve son guncellenme zamanlari |

## REST endpoint'leri
| HTTP | Yol | Islev |
|---|---|---|
| POST | /tasks | Gorev olusturur ve atar |
| GET | /tasks | Gorevleri listeler |
| GET | /tasks/:id | Gorev detayini getirir |
| PUT | /tasks/:id | Gorevi gunceller |
| DELETE | /tasks/:id | Gorevi siler |

Basarili olusturma 201, basarili okuma/guncelleme/silme 200, gecersiz istek 400, bulunmayan gorev 404 yaniti verir.

## Middleware
Logger middleware her istegin HTTP yontemini, endpoint'ini ve ISO zaman damgasini terminale yazar.

## Kapsam
Gorev verileri egitim projesinde bellek dizisinde tutulur. Veritabani, kimlik dogrulama, filtreleme, arama, sayfalama ve raporlama zorunlu kapsam disindadir.
