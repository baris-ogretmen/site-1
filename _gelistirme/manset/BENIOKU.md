# Manşet · Yapay Zekâ Haber Merkezi

Barış Öğretmen'in "Robotik ve YZ bülteni" haberlerini oynanır görevlere çeviren tek dosya oyun: `oyunlar/manset.html`.
Akış: haber oku → 3 turluk görev → doğru manşeti seç → gazeteyi bas (PNG / yazdır). Ayrıca sorusuz Serbest Atölye.

**Haftalık yapılışın tamamı tek yerde:** Barış'ın Claude proje klasöründe `/mnt/project-files/haftalik-tarifler/MANSET.md` (haber bulma, yazma, kontrol, yayın, kayıt). Önce onu oku. Erişemiyorsan aşağıdaki alanlar ve `python3 kur.py` → `node test/tam.js` → bağımsız kaynak kontrolü → `python3 yayin.py` sırası yeter.

## Dosyalar
- `bultenler/YYYY-AA-GG.json`: sayılar (tek veri kaynağı).
- `kur.py`: `oyunlar/manset.html`, `yapay-zeka-manseti.html` ve `veri/manset.json` dosyalarını üretir. Üretilenler elle düzeltilmez.
- `sayfa.py, sayfa.css, sayfa.js`: Yapay Zekâ Manşeti bölümü. `#2026-12-27` bir sayıyı, `#haber-id` bir haberi açar.
- `konu.js`: konu resimleri; yeni çizimden sonra `python3 kur.py --oyun` → `node test/resim.js` → `gorseller/manset/` → `python3 kur.py`.
- `yayin.py`: site kartını haftalık yeniler. `test/kapak.js`, `test/sayfakapak.js`: kapaklar.
- Oyun `?haber=ID` ile tek haberi, `?sayi=YYYY-AA-GG` ile bir sayıyı açar.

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
| öteki bütün haberler | `bes` (5N1K soruları) | `{}`, `"tur":1` |

**v3 alanları (3 Ocak 2027'den beri zorunlu):** `n5` [[soru, kolay metinde birebir ve bir kez geçen parça], …] en az 3; `sozcuk` {ad, anlam}; `konus` (sınıfta konuşma sorusu). Okul haberinde `kademe`: ["anaokulu","ilkokul","ortaokul","lise"] içinden uyanlar; bu haberler hem sayfadaki kademe sekmelerinde hem oyunun Okul Haberleri ekranında kendiliğinden birikir. Kademe yalnız 21 Aralık 2026 ve sonrası yayınlanan haberlere verilir (Barış, 2 Oca 2027). `oku` motoru eski uyum için duruyor.


Yeni pano ve kaynak soruları `icerik/havuz.json` içindedir (`d`: 0=1–2, 1=3–4, 2=5–6, 3=7–8. sınıf).
qrcode ve ZGIRIS dosyaları `../uyanan-meydan/dis/` klasöründen gömülür.
