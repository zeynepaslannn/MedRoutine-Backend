# TaskFlow – Proje Tanıtım Dokümanı

**Proje:** Görev ve Proje Yönetim Sistemi API  
**Teknolojiler:** Node.js, Express.js, JavaScript, REST API, JSON  
**Öğrenci:** Zeynep Aslan

## 1. Projenin amacı

TaskFlow, bir yazılım şirketinin ekip içindeki görevleri merkezi bir API üzerinden yönetebilmesi amacıyla geliştirilmiştir. Proje, beş günlük Node.js Backend Programlama eğitimi kapsamında öğrenilen temel backend kavramlarını uygulamalı olarak bir araya getirir. Sistem; görev oluşturma, listeleme, detay görüntüleme, güncelleme ve silme işlemlerini REST API yaklaşımıyla sunar.

## 2. Proje senaryosu

Bir yazılım ekibinde proje yöneticisi, yapılacak işleri çalışanlara atamak ve görevlerin hangi aşamada olduğunu takip etmek ister. TaskFlow'da her görev için başlık, açıklama, öncelik, sorumlu çalışan ve durum bilgileri tutulur. Ekip üyeleri HTTP istekleri aracılığıyla görevleri yönetebilir.

## 3. Kullanılan teknolojiler

- **Node.js:** Sunucu tarafında JavaScript çalıştırma ortamı.
- **Express.js:** HTTP sunucusu, middleware ve routing yapısı.
- **REST API:** Kaynaklara HTTP metotlarıyla erişim.
- **JSON:** İstek ve yanıt veri biçimi.
- **Node.js node:test:** Otomatik test altyapısı.

## 4. Temel sistem özellikleri

TaskFlow yeni görev oluşturabilir, tüm görevleri listeleyebilir ve ID üzerinden tekil görev detayını döndürebilir. Görev alanları PUT isteğiyle güncellenebilir ve görevler DELETE isteğiyle silinebilir. Görevler çalışanlara atanır; öncelik değerleri low, medium veya high, durum değerleri pending, in_progress veya completed olabilir. Eksik veya geçersiz girişler 400, bulunamayan görevler 404 durum koduyla yanıtlanır.

## 5. Görev veri modeli

Her kayıt; otomatik oluşturulan id, title, description, priority, assignee, status, createdAt ve updatedAt alanlarını içerir. ID pozitif tam sayıdır. Tarih alanları ISO 8601 biçimindedir. Oluşturma anında iki tarih alanı aynı zamanı taşır; güncellemede updatedAt yenilenir.

## 6. API ve middleware

Temel uç noktalar POST /tasks, GET /tasks, GET /tasks/:id, PUT /tasks/:id ve DELETE /tasks/:id şeklindedir. Logger middleware her isteğin HTTP metodunu, endpoint'ini ve ISO timestamp bilgisini terminale yazar. Logger, hatalı JSON isteklerinin de kaydedilmesi için JSON body parser'dan önce çalıştırılır.

## 7. Veri saklama ve test

Eğitim kapsamını sade tutmak amacıyla görevler bellek dizisinde saklanır. Kalıcı veritabanı kullanılmaz; sunucu yeniden başlatıldığında çalışma sırasında eklenen veya değiştirilen kayıtlar kaybolur ve başlangıç örnek verileri yüklenir. Postman Collection olumlu CRUD akışını ve hatalı ID, eksik alan, geçersiz öncelik/durum, hatalı veri tipi, boş güncelleme ve hatalı JSON gibi olumsuz durumları kapsar.

Proje; kaynak kod, kurulum notu (README), veri modeli ve API tasarımı, otomatik testler ve Postman koleksiyonu ile teslim edilmektedir. Gerçek Postman ekran görüntüleri ayrıca postman/evidence klasörüne eklenmelidir.
