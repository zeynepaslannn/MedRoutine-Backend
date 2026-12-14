# TASKFLOW - Gorev ve Proje Yonetim Sistemi API'si

**Ogrenci:** Zeynep Aslan  
**Egitmen:** Musa Kolçuk  
**Teknolojiler:** Node.js, Express.js, REST API, JSON, Logger Middleware

## 1. Projenin Amaci
TaskFlow, bir yazilim sirketinin ekip icindeki gorevleri olusturmasini, calisanlara atamasini ve gorev durumlarini takip etmesini saglayan bir REST API projesidir. Proje; Node.js ve Express.js ile sunucu gelistirme, routing, JSON veri alisverisi, CRUD islemleri ve temel middleware kullanimi becerilerini uygulamali olarak gosterir.

## 2. Proje Senaryosu
Bir yazilim sirketinde proje yoneticileri ve ekip uyeleri yapilacak isleri ortak bir sistem uzerinden takip etmek ister. Her gorev icin baslik, aciklama, oncelik, sorumlu calisan ve mevcut durum bilgileri tutulur. Boylece gorevlerin kime atandigi ve hangi asamada oldugu API uzerinden goruntulenebilir ve guncellenebilir.

## 3. Temel Ozellikler
- Yeni gorev olusturma ve bir calisana atama.
- Tum gorevleri listeleme ve ID ile gorev detayini goruntuleme.
- Gorev bilgilerini, sorumlusunu, onceligini ve durumunu guncelleme.
- Gorev silme.
- Her istegin yontemini, endpoint bilgisini ve zaman damgasini kaydeden Logger middleware.

## 4. Gorev Veri Modeli
| Alan | Aciklama |
|---|---|
| id | Otomatik olusturulan gorev numarasi |
| title | Gorev basligi |
| description | Gorev aciklamasi |
| priority | low, medium veya high |
| assignee | Gorevden sorumlu ekip uyesi |
| status | pending, in_progress veya completed |
| createdAt | Olusturulma zamani |
| updatedAt | Son guncellenme zamani |

## 5. REST API Endpoint'leri
| HTTP yontemi | Endpoint | Islev | Basarili yanit |
|---|---|---|---|
| POST | /tasks | Gorev olusturma | 201 Created |
| GET | /tasks | Gorevleri listeleme | 200 OK |
| GET | /tasks/:id | Gorev detayi | 200 OK |
| PUT | /tasks/:id | Gorev guncelleme | 200 OK |
| DELETE | /tasks/:id | Gorev silme | 200 OK |

Gecersiz istek verileri 400 Bad Request, bulunmayan gorev kimlikleri 404 Not Found yaniti uretir.

## 6. Middleware ve Veri Saklama
Logger middleware gelen her istegin HTTP yontemini, endpoint bilgisini ve ISO zaman damgasini terminale yazar. Egitim kapsamini sade tutmak icin gorevler bellek dizisinde saklanir; sunucu yeniden baslatildiginda oturum sirasinda eklenen veya guncellenen kayitlar sifirlanir.

## 7. Test ve Teslim
Postman koleksiyonu gorev ekleme, listeleme, detay goruntuleme, guncelleme ve silme isteklerini icerir. Proje kaynak kodu, package.json, README kurulum notu, bu proje tanitim dokumani ve Postman test kanitlari tek bir public GitHub deposunda sunulur.