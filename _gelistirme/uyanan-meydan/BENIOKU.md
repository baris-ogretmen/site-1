# Uyanan Meydan — kaynak
`oyunlar/uyanan-meydan.html` elle düzeltilmez. Kaynağı düzelt → `python3 kur.py`.
- `mantik.js` bulmaca motoru (aday bulma, çözücü, üretici, sıkı yazım). `node bolum-uret.js` → `bolumler.js` (3 düzey × 8 dünya × 8 bölüm; Minik Sayı Pazarı hariç hepsi tek çözümlü).
- `sahne.js` three.js r128 sahnesi: taşlar, canlılar (Can), dünyalar (DUNYA, SUS), dev (devKur), kamera (sigdir ekran bölgesine oturtur).
- `ses.js` bütün sesler Web Audio ile üretilir. `oyun.js` oyun akışı, menüler, kayıt. `dis/` gömülen modüller (three, qrcode, ZGIRIS, yazı tipleri).
- Yeni dünya: mantik.js KURAL + ayar(), sahne.js DUNYA + SUS, oyun.js DN.
- Kayıt: `zirve_uyananmeydan_<öğrenci özeti>` (+`_yedek`), ayar `zirve_uyananmeydan_ayar`, ortak `zirve_cocuk_boyu`. Bölüm bağlantısı `#m=<kod>`.
