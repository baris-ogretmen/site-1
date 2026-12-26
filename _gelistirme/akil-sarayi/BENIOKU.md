# Akıl Sarayı 2 (26 Aralık 2026)
`akil-sarayi.html` elle düzeltilmez: `python3 kur.py` (eski sürüm `../yedek/akil-sarayi-v1.html` üstüne yama).
- `icerik/<sınıf>.json`: Maarif dersleri (kurallar SEMA.md, denetim `denetle.py`). Yıldız kaydı `id` ile; id değiştirilmez. Eski 56 dersin sırası da değiştirilmez (kayıt sıra numarasıyla).
- `mars.json`: İstiklâl Marşı, MEB kitabındaki yazımla (tymm destekleme-10-edebiyat.pdf s.3); DEĞİŞTİRİLMEZ. TBMM ve Dışişleri metinleriyle kelime kelime karşılaştırıldı.
- `mars-bilgi.json`: resim ipuçları, açıklama, sözlük. `sahne.js`: 10 SVG. `mars.js`: dört adım, yolu gez, hangi kıta nerede.
- Kıta basamağı: MEB İlkokul Türkçe Programı 2026, 1.2 madde 12 (1: 2, 2: 4, 3: 6, 4: tamamı).
- `dene.js`: gerçek tarayıcı denemesi (playwright-core + @sparticuz/chromium npm ile kurulur, sayfa yolu içinde). `?ders=mars&sinif=4` doğrudan marşı açar.
