# Yapay Zekâ Atölyesi · sınıf içeriği şeması (icerik/s1.json … s8.json)

Amaç: 1–8. sınıf öğrencisi (Türkiye) adım adım **site kurma mantığını** ve **yapay zekâyla akıllıca çalışmayı** öğrenir; sonunda kendi küçük sitesini kurar.
Her sınıfın içeriği o yaşa ÖZGÜ olmalı: aynı metnin kolay/zor hali değil, farklı konu, farklı beceri. Sınıflar birbirini tekrar etmez, üstüne koyar.

## Yazım kuralları (hepsi zorunlu)
- Türkçe, sıcak, sade, kusursuz yazım. Çocuğa "sen". Abartı, vaat, utandırma, korkutma yok. Yanlışta "bir daha bakalım" tonu.
- "savaş" kelimesi, silah, dövüş, marka/ticari ürün adı, gerçek kişi, okul adı, dinî/siyasi içerik YOK. "Öğrenme stilleri" yok.
- Yalnız kesin doğru bilgiler (hayvan, uzay, bitki vb.). Bilerek konan yanlışlar yalnız `av` türünde ve `hata` alanında açıklanır.
- Robotun adı **Robi**. Çocuk adı gerekiyorsa çok az ve yalnız ad: Elif, Can, Zeynep, Efe.
- 1. sınıf: yönerge en çok 7 kelime, seçenek/kart 1–4 kelime (yeni okumaya başladılar; metinler sesli okunur). 2. sınıf: cümle en çok 9 kelime. 3–4: en çok 15. 5–8: en çok 25.
- 1–2. sınıfta seçim hep 2'li (ayir'da 2 kutu, soruda 2 şık).
- Emoji: yalnız yaygın, Unicode 12 ve öncesi (birleşik/ten renkli emoji yok).
- Yapay zekâ hakkında dürüst dil: "Robi örneklerden tahmin eder", "yanılabilir", "her zaman kontrol et". Yapay zekâ "düşünür/hisseder/bilir" deme.
- Kişisel bilgi paylaşmama teması her sınıfta yaşına göre işlenir.

## Dosya
{"sinif":1,"slogan":"≤60 karakter, bu sınıfta ne yapacak","istasyonlar":[İSTASYON,…]}
İSTASYON = {"id":"s1-parca","ik":"🧩","ad":"≤22 karakter","kisa":"≤70 karakter","tur":"…","neden":"İstasyon bitince okunan 1–2 cümle: bunu neden öğrendik, site kurarken ne işe yarar","turlar":[TUR,…]}

## Türler ve TUR şekilleri
**parca** — Boş sayfadaki yuvalara doğru parçayı koy.
{"yonerge":"","baslik":"sayfanın konusu","renk":"#açık zemin rengi","yuvalar":[{"p":"baslik","ic":"Kedim Pamuk","ipucu":"Sitenin adı buraya"}],"fazla":["menu"]}
 p: baslik | resim | yazi | dugme | menu | link | liste | altbilgi | arama · ic: metin; resim için 1 emoji; menu/liste için "Ana Sayfa|Oyunlar|Resimler". `fazla`: tepside duran ama yuvası olmayan 0–2 parça türü. Yuva sırası sayfada yukarıdan aşağı. `ipucu` parçanın İŞİNİ anlatır, adını söylemez. Bir turda aynı p en çok 2 kez.
**egit** — Çocuk örnekleri iki gruba koyar, Robi yeni kartları gerçekten bu örneklerden (en yakın örnek) tahmin eder.
{"yonerge":"","gruplar":[{"ad":"Hayvan","ik":"🐾"},{"ad":"Taşıt","ik":"🚗"}],"ornekler":[{"e":"🐶","ad":"köpek","o":[1,0,0.8,0.1],"g":0}],"yeni":[{"e":"🐱","ad":"kedi","o":[1,0,0.7,0.1],"g":0}],"soz":"bitince ders cümlesi"}
 o: 4 sayı (0–1), gruplar bu sayılarla gerçekten ayrışmalı; ornekler 6–8 (gruplar dengeli), yeni 4. En az bir turda konu site ile ilgili olsun (ör. "Uzay sitesine uyan resimler" / "uymayan").  İlginç nokta: yeni kartlardan biri, çocuk yalnız benzer örnekler verdiyse karışabilecek bir kart olsun (ör. 🐧 yarasa/uçak gibi), ama tüm örnekler doğru yerleştirilirse en yakın komşu DOĞRU çıkmalı (hesapla!).
**tarif** — Robi'ye kartlarla tarif verilir; boş bırakılanı Robi rastgele uydurur. Sonuç istenen sayfayla karşılaştırılır.
{"yonerge":"","istek":"Elif'in istediği: deniz sitesi, mavi, balık düğmesi…","alanlar":[{"tur":"konu","ad":"Konu","sec":[{"e":"🐟","t":"Deniz","baslik":"Mavi Deniz","yazi":"Balıklar solungaçla solur."}]},{"tur":"renk","ad":"Renk","sec":[{"e":"🔵","t":"Mavi","renk":"#cfe8ff"}]},{"tur":"dugme","ad":"Düğme","sec":[{"e":"🔔","t":"Ses çıkar"}]}],"hedef":[0,0,0],"soz":""}
 alan tur: konu | renk | dugme | sayi ({"t":"3 resim","n":3}) | kime ({"t":"Küçük kardeşler","yazi":"yazının o kitleye uygun hali"}) | parca ({"t":"Menü","p":"menu","ic":"A|B"}). 1. sınıf 3 alan×2 seçenek, 2. sınıf 3×3, 3. sınıf 4×3, 4. sınıf 5×3. Konu her zaman ilk alan. hedef = her alan için doğru seçenek sırası (hep 0 OLMASIN).
**av** — "Robi (yapay zekâ) bu sayfayı yaptı. Yanlış yerleri bul."
{"yonerge":"","istek":"Robi'den istenen","renk":"#fff","sayfa":[{"p":"baslik","ic":"","hata":"neden yanlış (varsa)","duzelt":"doğru hali"},{"p":"yazi","ic":"","dogru":"dokununca: burası neden doğru (isteğe bağlı)"}],"soz":""}
 p yukarıdakiler + "kod" (tek satır kod; 7–8) . 5–7 parça, 1. sınıfta 1 hata, 2–3'te 2, 4–6'da 2–3, 7–8'de 3. Hata çeşitleri sınıfa göre: konu dışı resim · yanlış bilgi · yanlış yere giden düğme · kişisel bilgi · eksik/yanlış resim açıklaması · okunmayan renk · uydurma kaynak · kodda hata · tek taraflı/yanlı anlatım. `duzelt` aynı p için yeni ic. Yanlışlar kesin yanlış olmalı, tartışmalı olmamalı; doğru parçalar kesin doğru.
**ayir** — Kartları iki kutuya ayır.
{"yonerge":"","kutular":[{"ad":"Siteye koy","ik":"✅"},{"ad":"Koyma","ik":"🔒"}],"kartlar":[{"e":"🐱","t":"Çizdiğim kedi","k":0,"n":"neden (kısa)"}]}  8 kart (1. sınıf 6), kutular dengeli.
**yol** — Hangi düğme hangi sayfaya gitsin?
{"yonerge":"","sayfalar":[{"ad":"Ana Sayfa","ik":"🏠","yazi":"kısa içerik"},…],"dugmeler":[{"t":"Oyunlarım","s":0,"h":1}],"soz":""}  s: düğmenin durduğu sayfa, h: gitmesi gereken sayfa. 2. sınıf 3 sayfa/3 düğme, 3: 4/4, 4: 4/6 (geri dön düğmeleri dahil). Düğme metni hedefi açıkça belli etmeli.
**sirala** — Adımları sıraya koy. {"yonerge":"","adimlar":[{"e":"","t":""}],"soz":""}  2. sınıf 4 adım, 4: 5, 8: 6. Doğru sıra tek ve tartışmasız olmalı.
**kart** — Durum soruları. {"yonerge":"","sorular":[{"e":"","s":"","a":["DOĞRU","yanlış","yanlış"],"n":"açıklama"}]}  5–6 soru; doğru şık en uzun olan olmasın, uzunluklar benzer.
**kod** — 4–8. sınıf. Her TUR bir görev:
{"yonerge":"","tip":"bosluk","kod":"{{0}}Kedim{{1}}","parcalar":["<h1>","</h1>","<p>","</p>"],"cozum":["<h1>","</h1>"],"soz":"bu kod ne yaptı"}
{"yonerge":"","tip":"yaz","dil":"html|css|js","sabit":{"html":"","css":"","js":""},"basla":"çocuğun düzenleyeceği başlangıç","cozum":"örnek tam çözüm","kontrol":[KONTROL,…],"ipucu":["1. ipucu","2. ipucu"],"soz":"bu kod ne yaptı"}
 `dil` çocuğun yazdığı bölümdür; `sabit` diğer iki bölümü verir (dil ile aynı alan boş kalır). html yalnız <body> içidir (doctype/head yazılmaz).
 KONTROL = {"ad":"çocuğa görünen ölçüt","sec":"CSS seçici","en":1 (en az kaç tane),"metin":"düzenli ifade (isteğe bağlı, içerik)","oz":"alt" (dolu olması gereken öznitelik),"stil":"background-color" (varsayılandan FARKLI olmalı),"deger":"tomato" (isteğe bağlı kesin CSS değeri),"kod":"yazılan kodda aranacak düzenli ifade","tikla":"#dugme" (varsa önce buna tıklanır, sonra ölçülür),"kez":1}
 Aynı görevin başlangıcı kontrollerin en az birini GEÇMEMELİ, cozum hepsini geçmeli. Kontroller çocuğun farklı ama doğru çözümünü de kabul etsin (gereksiz katı olmasın). Kod ES6, dış dosya/ağ/localStorage/alert/prompt yok; `document.querySelector`, `addEventListener`, `textContent`, `classList` kullanılır.
**istem** — 5–8. Çocuk yapay zekâya site tarifi (istem) yazar.
{"yonerge":"","senaryo":"kim için ne gerekiyor (2–3 cümle)","zayif":"kötü örnek istem (ör. Bana site yap)","guclu":"iyi örnek istem","gerek":["konu","kime","parca","gorunum","kural"],"soz":""}
 gerek: bu turda aranacak ölçütler (5. sınıf 2→4, 6: 3→4, 7: 4→5, 8: 5). kural = "yazı kısa olsun / Türkçe / kişisel bilgi olmasın / kaynağını yaz" gibi sınır. guclu istem şu konulardan birini kullanmalı: kediler, köpekler, uzay, gezegenler, dinozorlar, deniz canlıları, arılar, kuşlar, ağaçlar, geri dönüşüm, su tasarrufu, satranç, robotlar, futbol, müzik, kitaplar, uçurtma, mevsimler.

## Teslim
Yalnız istenen JSON dosyası (geçerli JSON, UTF-8). Bitince `python3 -c "import json;json.load(open('…'))"` ile doğrula, sonra her maddeyi bir kez daha oku: bilgi doğru mu, sınıf düzeyi uygun mu, tek doğru cevap var mı, kurallar tamam mı.
