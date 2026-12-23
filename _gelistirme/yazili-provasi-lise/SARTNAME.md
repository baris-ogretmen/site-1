# İçerik şartnamesi · LİSE · 1. Dönem 2. Yazılı Provası (9-10-11. sınıf)

Amaç: MEB'in 2026-2027 1. dönem 2. ortak yazılısına (4–12 Ocak 2027) hazırlanan öğrencinin sınavda ZORLANMAMASI. Sınav tamamen AÇIK UÇLU (6–9 soru, 40 dk, puanlama anahtarıyla). Sorular beceri temelli, bağlamlı (günlük hayat durumu, tablo, grafik, metin, deney) ve Türkiye Yüzyılı Maarif Modeli düzeyinde olmalı. Ezber tanım sorusu en fazla 5'te 1.

Resmî kapsam: `/home/claude/is/lise/iskelet.json` → `["9-fiz"].kaz` (kod, ünite, resmî ifade, d = senaryolara göre soru sayısı). YALNIZ buradaki öğrenme çıktıları yazılır, HEPSİ yazılır, `k` kodu birebir aynı olur, sıra aynı kalır.

## Dosya: `/home/claude/is/lise/icerik/<id>.json` (ör. 9-fiz.json) — geçerli JSON, UTF-8
```
{"id":"9-fiz","g":9,"ders":"Fizik","tema":"kısa: ünite adları · ile",
 "metinler":{"M1":{"b":"Başlık","tur":"oyku|bilgi|siir|diyalog|ilan","t":"metin… satır sonu \n"}},
 "kaz":[{
   "k":"FİZ.9.2.3",
   "ad":"öğrencinin anlayacağı kısa ad (en çok 60 karakter)",
   "oz":["4-6 kısa, net, tam doğru konu özeti maddesi (her biri ≤ 170 karakter)"],
   "hata":["öğrencinin yazılıda en sık puan kaybettiği 2 hata ve doğrusu"],
   "taktik":"bu çıktıdan soru gelince cevabı nasıl yazmalı (tek cümle)",
   "veli":"velinin evde 5 dakikada, malzemesiz ya da ev eşyasıyla yapabileceği tek somut etkinlik/soru",
   "q":[{
     "z":1,                      // 1 kolay 2 orta 3 zor
     "set":"A",                  // A, B, C … aynı sette aynı metin/bağlam kullanılır
     "m":"M1",                   // yalnız metinli sorularda (metinler anahtarı)
     "g":{…},                    // yalnız görsel/tablo/grafik varsa (aşağıda)
     "s":"Soru kökü. Çok adımlıysa a) … b) … ayrı satırda (\n).",
     "ip":"cevabı vermeyen, düşündüren ipucu",
     "olcut":[{"p":4,"t":"Tam puan için beklenen ölçüt (öğretmen anahtarı dili)","a":[["72","yetmiş iki"],["cm"]]}],
     "cv":"Tam puan alacak, öğrenci dilinde örnek cevap (işlemli sorularda adım adım)"
   }]}]}
```
### Kurallar
- Soru sayısı: iskelette çıktının en büyük d değeri 1 ise EN AZ 3, 2 ise 5 (tercihen 6), 3 ise 7 (tercihen 9), 4 ise 10, 5 ise 12 soru. Setler A, B, C; her sette soru bulunsun ve sorular setlere eşit dağılsın. Zorluklar karışık (1-2-3). Aynı sorunun sayı değiştirilmiş kopyası olmaz.
- DÜZEY LİSE: çok adımlı akıl yürütme, analiz, kanıt kullanma, modelleme, yorumlama ve eleştirel değerlendirme. Ortaokul düzeyinde kalan soru olmaz; ama sınavda bir soru 4-6 dakikada çözülebilmeli. Resmî ifadedeki beceri fiiline (muhakeme, çıkarım, karşılaştırma, sorgulama, model oluşturma…) uy.
- Kapsam sınırı için MEB'in Türkiye Yüzyılı Maarif Modeli programına uy (tymm.meb.gov.tr); eski (2018) müfredattan kalan ama yeni programda olmayan konuyu sorma. 
- `olcut` puanlarının toplamı TAM 10; 2–4 ölçüt. Her ölçüt birbirinden bağımsız puanlanabilir.
- `a`: otomatik ön puanlama için anahtar gruplar. Dış liste VE, iç liste VEYA: her gruptan en az biri öğrencinin cevabında geçerse ölçüt "bulundu" önerilir. Küçük harfle, KÖK hâlinde yaz (“sürtün”, “azal”). Sayılar tam sayı/ondalık olarak ("72", "4,5"). Kök çok genel olmasın; yanlış cevap da tutturmasın. Yorum/yazma sorularında güvenilir anahtar yoksa `"a":[]`.
- Cevaplar KESİN doğru olacak: her işlem Python ile hesaplanıp denetlenecek; her olgu MEB müfredatıyla uyumlu olacak. Emin olunmayan bilgi yazılmaz.
- Cevabın görselden/metinden/verilenlerden çıkarılabildiğini denetle. Soruda eksik bilgi, iki doğru cevap, belirsizlik olmaz.
- LaTeX, HTML, Markdown YOK. Düz metin + Unicode (× ÷ ² ³ ½ ° √ − …). Kesirler 3/4 biçiminde. Vurgu gerekiyorsa tırnak “ ”.
- Türkçe imla kusursuz. Sorular “… yazınız / açıklayınız / hesaplayınız” diliyle. Gerçek kişi, okul, öğrenci, marka adı yok (tarihî kişiler hariç). “savaş” kelimesi KULLANILMAZ (yerine mücadele, sefer, fetih…). Korkutucu, şiddetli, siyasi, taraflı ifade yok. Kız/erkek adları dengeli.
- Telif: hiçbir ders kitabından, siteden, yayınevinden cümle/soru/şiir/metin KOPYALANMAZ. Bütün metin, şiir ve sorular özgün. İnternet yalnız bilgi doğrulamak için.
- `metinler` yalnız Türkçe, İngilizce ve gerekiyorsa diğer derslerde ortak bağlam için.

### Görsel `g` (üç türden biri; en az her 4 soruda 1 görsel hedefle, dersin doğasına göre)
1. Tablo: `{"tip":"tablo","ad":"başlık","b":["sütun1","sütun2"],"r":[["a","b"],["c","d"]]}`
2. Sütun grafiği: `{"tip":"sutun","ad":"başlık","e":["Pzt","Sal"],"d":[12,18],"y":"dikey eksen adı","x":"yatay eksen adı"}` · Çizgi: aynı alanlarla `"tip":"cizgi"` · Histogram: `{"tip":"histogram","ad":"…","s":["0-10","10-20"],"d":[3,7],"y":"…","x":"…"}`
3. SVG: `{"tip":"svg","alt":"görme engelliye de yeten açıklama","k":"<svg viewBox='0 0 340 H' xmlns='http://www.w3.org/2000/svg'>…</svg>"}` 
   - Genişlik 340 birim, H ≤ 260. Yazı boyu en az 13, `font-family` verme. Renkler: çizgi/yazı #14213d, dolgu #dbeafe #fde68a #bbf7d0 #fecaca #e9d5ff, vurgu #e4572e. Yazılar çizgilere/birbirine binmez, taşmaz. script, style, dış kaynak, id YOK. JSON içinde tek tırnaklı öznitelik kullan.
   - Çizim ölçüye uygun ve soruyla tutarlı olmalı (verilen sayı şekilde de aynı).

## Denetim (zorunlu, teslimden önce)
1. `python3 /home/claude/is/lise/arac/denetle.py 9-fiz` → 0 hata olana kadar düzelt.
2. `python3 /home/claude/is/lise/arac/onizle.py 9-fiz` → `/home/claude/is/lise/onizleme/9-fiz-*.png` görsellerin tamamını basar. PNG'leri Read ile AÇIP bak; taşan, çakışan, yanlış çizilen şekilleri düzelt.
3. Kendi cevaplarını yeniden çözerek doğrula (matematik/fen işlemleri Python ile).
Çıktıyı JSON'a Python betiğiyle yazabilirsin (json.dump), tırnak hataları böyle önlenir. Betiklerini `/home/claude/is/lise/uretici/` altına koy. Depolara, GitHub'a ve başka dosyalara dokunma.

## Web kullanımı
Firecrawl kredisi AZ: Firecrawl'ı ajan başına en çok 6 kez kullan (yalnız program sayfaları gibi vazgeçilmez okumalar için). Diğer doğrulamalar için WebSearch (mode standard) kullan. WebFetch KULLANMA (kullanıcı iznini bekletir). Doğrulayamadığın bilgiyi yazma ya da güvenli ifade kullan.

## Önceki turda en çok çıkan kusurlar (baştan yapma)
- Otomatik anahtar `a`: soru kökünde zaten geçen sözcük tek başına anahtar olamaz; eşleştirmede yer değiştirmiş cevap tutmamalı ("1-C", "k: atardamar" gibi harf+cevap birlikte aransın); kök başka sözcüğün içinde geçmesin ("tek"→"tekrar"); yanlış seçeneği yazan tutmamalı. Güvenilir anahtar yoksa `[]`.
- Ölçüt, soruda istenmeyen şeyi istemez. Soru "4-5 cümle" diyorsa örnek cevap da 4-5 cümle olur. İpucu cevabı söylemez. SVG `alt` metni cevabı vermez ama gerekli veriyi verir.
- Uyduran değil doğrulanan bilgi: tarih, eser, yazar, sayı kesin olmalı; kurgu veri "temsilî" diye belirtilir.

## Devam notu (23 Aralık 12:00)
Firecrawl kredisi bitti: kullanma. Kapalı ağ adreslerini curl vb. yollarla dolanmayı deneme. Yalnız WebSearch (standard) ve yerel dosyalar var. Teyit edemediğin alıntıyı/bilgiyi KULLANMA, yerine özgün metin yaz. Kullanım hakkı sınırlı: gereksiz uzun düşünme ve tekrar okuma yapma; her dosyayı bitirir bitirmez yaz, denetle.py'yi geçir, PNG'lere toplu bak (kontak tabloları halinde birleştirip), sonrakine geç.
