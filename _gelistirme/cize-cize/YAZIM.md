# Çize Çize ders yazım kılavuzu
Oku (bir kez): `motor.js`, `kalip.js`, `dersler/5.js` ve kendi yüzeyine yakın bir örnek (`0/1/2.js` boya, `3/4/5.js` tebeşir, `6/7/8.js` ışık). Var olan dosyalara (motor, kalip, ekran, dersler/0..8.js) DOKUNMA; yalnız `konular/<sınıf>-<ders>.json` ve `dersler/<sınıf>-<ders>.js` yaz (dosyanın tamamı `{ … }` bloğu içinde; yardımcıların `const` olarak blokta).

## Ders
`D({id,g,d,t,kanca,kapak(){},async anlat(){},ozet:[2–3 satır],son,merak:[[soru,async()=>{…}]]})`
- `id` konular JSON'undaki id; `d` JSON'daki ders adı; `t` merak uyandıran kısa başlık (en çok ~34 harf), konunun kendisi anlaşılsın. `son` = 1–2 cümle özet. `ozet` 1. sınıftan itibaren zorunlu. `merak` 1 (en çok 2) soru.
- Bir ders 3–5 dk: 2–4 anlatım sahnesi + EN AZ BİR gerçek etkileşim (`kaydir` ya da `dokun`/`bul`) + 2–3 `sor` + özet + merak. Yaklaşık 1,6–2,6 KB sık kod.
- **Şablon yasak:** her ders KENDİ konusunu, o konuya uyan çizimle öğretir (kesirde şerit, basınçta batan ayak, haritada ölçek…). "Yazı + 3 soru" dersi olmaz; tahtada konuyu GÖSTEREN çizim olur ve etkileşim o çizimi değiştirir (sayı büyüdükçe şekil değişir, parça taşınır, evre döner). Aynı dosyada iki ders aynı kurguyu tekrar etmesin; değişik etkileşimler kullan (sürükle-değiştir, sıraya göre dokun, yanlışı bul, ayır/grupla `hareket` ile, tahmin et-dene).
- `anlat` içinde sahneler arasında `temizle()`. `sor` öncesi tahtada soruyla ilgili bir çizim/yazı bulunsun. `kaydir` kendi çizimini yapar (`ciz(v)` her değerde sıfırdan çizer), sonra `temizle()`.
- `kaydir`: `hedef` başlangıçta sağlanmasın, `tamam` yaz. `dokun`: `ogeler` `grup()`/kalıp dönüşleri; `adlar` yaz; `olay` içinde `await soyle`/`hareket`/`zipla`.
- `sor`: ilk şık DOĞRU (ekranda karışır; tahtada doğru cevap yazılı durmasın). Yanlış şıklar makul yanılgılar olsun, "hepsi" yok. `ipucu` düşündürsün, `acik` nedenini söylesin. Şıklar kısa (en çok ~40 harf).
- Tahta 1000×600. Yazı en az 26 punto (`Y(x,y,m,boy,renk,{en})`), başlangıç kapağı da 1000×600. `Y` ortalar; `{hiza:'sol'}`.
- Üst/alt simge: Y'de ve sözde `10^{5}`, `H_{2}O`. Ok karakteri (→) yok, `C(ok(x1,y1,x2,y2))` çiz.
- **Ses:** `soyle/sor/kaydir/ipucu/acik/tamam/kanca/son` metinleri sesli okunur. Cümleler kısa (1–3 cümle, ≤ 170 harf), çocuğa konuşur gibi. Simge ve işlemleri okunur yaz: `[3 × 4|üç kere dört]`, `[½|bir bölü iki]`, `[%20|yüzde yirmi]`, `[25 °C|yirmi beş derece]` = [görünen|okunan]. Düz sayı (125) olduğu gibi kalabilir. `sor.s` da okunur; şıklar okunmaz.
- İngilizce sözler: sesli metinde `{en:apple}` (İngiliz sesiyle okunur; Türkçe cümle içinde kullanılabilir). `[…|…]` içinde {en:} kullanma. Y ve adlar'da düz yaz.
- Renkler yalnız: ak sari mavi pembe yesil turuncu mor kirmizi kahve gri. `C(yol,renk,dolgu,{k,kes,op})`.
- Tuzaklar: `Y`/`C`/`K.x` sıraya girer, `getBBox` gerekiyorsa önce `await bekle()`. `K.x(x,y,ölçek,{r:renk})`. `paralel(()=>{…})` çok parçayı aynı anda çizer (çok parçalı sahnelerde kullan, yoksa çizim uzar). `hareket(g,{x,y,s,d},ms)` yalnız `grup`/`K` dönüşünde anlamlı.

## İçerik kuralları (Barış Öğretmen)
- Yaş düzeyi ve programın sınırı aşılmaz (kavram alanına bak). Bilgi ve cevaplar kesin doğru; emin olmadığın olgusal bilgiyi (tarih, sayı, ad) WebSearch ile doğrula ya da kullanma.
- Türkçe yazım kusursuz (TDK), kesme ’ işareti; sade, sıcak dil; alay/korku/utandırma yok; abartılı fayda vaadi yok.
- "Savaş" sözcüğü hiçbir yerde geçmez (Millî Mücadele, cephe, harp, mücadele). Şiddet, kan yok. Okul adı, gerçek öğrenci adı, marka yok. "Öğrenme stilleri" yok. Telifli şiir/şarkı/kitap metni yok; metinleri kendin yaz (İstiklal Marşı'ndan yalnız çok kısa alıntı).
- Okul öncesi (g:0): okuma bilmez → şıklar çizim (`{ciz,ad}`), yalnız 2 şık, tahtada yazı en az; rakamla işlem yok; önce çok/az/eşit, toplama yalnız nesneleri bir araya getirme. 1. sınıfta kısa cümle.
- Yön öğretiliyorsa: İLERİ (yukarı) yeşil, GERİ (aşağı) kırmızı, SOL sarı, SAĞ mavi.
- Okuma-yazma harf öğretiminde harfler `{temel:1}` yazı tipiyle; sıra a n e t i l · o k u r ı m · ü s ö y d z · ç b g c ş · p h v ğ f j; 1. grupta cümle kurulmaz; heceler farklı renkte gösterilmez.
- Din içerikleri: Peygamber, sahabe, melek, Allah'ı temsil eden hiçbir figür çizilmez; ayet meali yalnız Diyanet mealinden birebir ve sure-ayet numarasıyla; hadis yalnız sahih ve kaynağıyla.

## Deneme (tarayıcı yok, aranmaz/kurulmaz)
`cd /home/claude/arac && node dene.js --cikti=/tmp/oz-<adın> /home/claude/site-1/_gelistirme/cize-cize/dersler/<dosya>.js [id öneki]` → hata, taşma, yazı çakışması, okunuş uyarıları; her dersin sahne levhası `/tmp/oz-<adın>/<id>.png`, soru ve sesli metinler `.txt`. Bütün uyarıları gider (gerçekten zararsızsa bırak ve raporda söyle). HER dersin PNG'sini Read ile gözünle incele: çizim konuya benziyor mu, üst üste binen var mı, boş/yarım sahne var mı, doğru cevap tahtada açık mı? Düzelt. (Masraf az olsun: levhaları bitmiş dosya için bir turda aç.)
