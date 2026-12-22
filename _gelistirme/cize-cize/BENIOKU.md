# Çize Çize — kaynak
- `motor.js` çizim/ses/etkileşim motoru · `kalip.js` el çizimi kalıplar (K.elma, K.kus…) · `ekran.js` ana ekran + ders akışı · `dersler/<sınıf>.js` dersler · `stil.css` · `iskelet.html`
- HTML elle düzeltilmez. Kaynak düzelt → `python3 kur.py` → `oyunlar/cize-cize.html`.
- Deneme: `python3 onizle.py [id öneki]` bütün sahneleri `/tmp/oz/*.jpg` levhalarına çıkarır ve taşmayı denetler · `python3 dene.py` gerçek hızda 4 ekran boyutu · `python3 kapak.py` kapak.
- Yeni ders: `D({id,g,d,t,kanca,kapak(){},async anlat(){},ozet:[],son,merak:[[soru,async()=>{}]]})`. Tahta 1000×600. `sor` içinde ilk şık doğrudur (karıştırılır). `[görünen|okunan]` altyazı/ses ayrımı.
- Kural: anaokulunda iki şık, toplama yok; 1. sınıf okuma dersinde yalnız a n e t i l.
- Bağlantı: `?ders=8-pisagor`, `?sinif=5`. Kayıt: localStorage `cize_cize_1` (ad, sınıf, biten); dışarı veri gitmez.
