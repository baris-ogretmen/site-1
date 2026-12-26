# Çize Çize — kaynak
- `motor.js` çizim/ses/etkileşim motoru · `kalip.js` el çizimi kalıplar (K.elma, K.kus…) · `ekran.js` ana ekran + ders akışı · `dersler/<sınıf>.js` dersler · `stil.css` · `iskelet.html`
- HTML elle düzeltilmez. Kaynak düzelt → `python3 kur.py` → `oyunlar/cize-cize.html`.
- Deneme: `python3 onizle.py [id öneki]` bütün sahneleri `/tmp/oz/*.jpg` levhalarına çıkarır ve taşmayı denetler · `python3 dene.py` gerçek hızda 4 ekran boyutu · `python3 kapak.py` kapak.
- Yeni ders: `D({id,g,d,t,kanca,kapak(){},async anlat(){},ozet:[],son,merak:[[soru,async()=>{}]]})`. Tahta 1000×600. `sor` içinde ilk şık doğrudur (karıştırılır). `[görünen|okunan]` altyazı/ses ayrımı.
- Kural: anaokulunda iki şık, toplama yok; 1. sınıf okuma dersinde yalnız a n e t i l.
- Bağlantı: `?ders=8-pisagor`, `?sinif=5`. Kayıt: localStorage `cize_cize_1` (ad, sınıf, biten); dışarı veri gitmez.

## Sürüm 2 (26 Aralık 2026): 953 ders, Maarif programının bütün konuları
- Menü: sınıf > ders > tema. Plan `konular/<sınıf>-<ders>.json` (MEB tema, içerik maddesi, çıktı kodu → ders id); kur.py menüye koyar. Yeni ders: önce konu JSON'u, sonra `dersler/<sınıf>-<ders>.js`. Kurallar YAZIM.md, liste kuralı konular/KURAL.md, bağımsız kontrol KONTROL.md, din kaynakları konular/DIN-KAYNAK.md.
- Ses: `{en:apple}` İngilizce okunur; Din Kültürü'nde yalnız erkek ses, yoksa yazıyla. Alt/üst simge `H_{2}O`, `10^{5}`. Ω yazı tipinde bozuk görünür, elle çiz.
- Bağlantı: `?sinif=5&alan=Matematik`, `?ders=5-mat-cember`. Kayıt anahtarı aynı (`cize_cize_1`).
- Kapsam dışı: Görsel Sanatlar, Müzik (1–8), Beden Eğitimi, Teknoloji ve Tasarım, seçmeli dersler. 8. sınıf Maarif'te fiilimsi ve cümle türleri yok (LGS için istenirse ek ders).
- v1: /oyunlar/cize-cize.html git geçmişinde.
