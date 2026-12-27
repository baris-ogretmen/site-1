# Manşet · Yapay Zekâ Haber Merkezi

Barış Öğretmen'in "Robotik ve YZ bülteni" haberlerini oynanır görevlere çeviren tek dosya oyun: `oyunlar/manset.html`.
Akış: haber oku → 3 turluk görev → doğru manşeti seç → gazeteyi bas (PNG / yazdır). Ayrıca sorusuz Serbest Atölye.

## Yeni bülten eklemek (oyun koduna dokunmadan)
1. `bultenler/YYYY-AA-GG.json` dosyası ekle; en kolayı son bülteni kopyalamak. En yeni tarih oyunda en üstte çıkar.
2. Her haberi önce asıl kaynağında oku. `yayin` alanına haberin gerçek tarihini yaz (bültenin tarihini değil).
3. `python3 kur.py` çalıştır: eksik alanı, iki doğru manşeti, tekrar eden `id`'yi kendisi yakalar.
4. `node test/tam.js` ile bütün turlar oynanır (ARAC=jsdom ve @napi-rs/canvas olan node_modules/).

Haber alanları: `id, motor, veri, tur (1–3), baslik, kolay (1–4. sınıf metni), tam (5–8), kaynak, adres, yayin, bilgi (aklında kalsın), mansetler (3 tane: biri ok, ikisi nedenli)`.

| Haber neyi anlatıyorsa | motor | veri |
|---|---|---|
| robot, kodlama, komut | `yol` | `{"tur":"dagit"}`, `"blok"` (TEKRAR), `"sayi"` (matematik) |
| YZ yanlış yazabilir, özet, test | `dedektif` | `{"havuz":"ozet"}` ya da `"test"` |
| algılayıcı, hareketten öğrenme | `hareket` | `{}` |
| örnekle eğitme, eksik veri | `balik` | `{}` |
| örüntü, kural, sınıflama | `radar` | `{}` |
| arama, kaynak güveni | `kaynak` | `{}` |
| görsel üretme, istem yazma | `istem` | `{}` |

Yeni pano ve kaynak soruları `icerik/havuz.json` içindedir (`d`: 0=1–2, 1=3–4, 2=5–6, 3=7–8. sınıf).
qrcode ve ZGIRIS dosyaları `../uyanan-meydan/dis/` klasöründen gömülür.
