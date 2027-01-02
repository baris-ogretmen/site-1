# Barış Öğretmen Sitesi — Devir Notu (Claude için)

Bu notu okuyan Claude: Barış Öğretmen'in eğitim sitesi ve yönetici paneli üzerinde aylardır birlikte çalışıldı. Aşağıdakiler sistemi bozmadan devam etmen için gereken her şey. **Önce bunu baştan sona oku.**

## 1. Kim, ne istiyor
- **Barış İlkan (Barış Öğretmen):** okul öncesi öğretmeni. Ayrıca anaokulu–8. sınıfta robotik-kodlama, yapay zekâ, satranç ve akıl-zekâ oyunları dersleri veriyor; özel eğitim deneyimi var.
- Telefondan ve dizüstünden çalışıyor; kod bilmiyor ama çok net geri bildirim veriyor. **Türkçe** yaz, sade anlat.
- **Teslim kuralları (ZİRVE):**
  1. Güncellenen/eklenen her şeyin **ekran görüntüsü, koddan ÖNCE** gönderilir.
  2. Her teslimin sonunda sürüm satırı yazılır:
     `📦 Sürüm: vX (önceki vY) · Site N satır/KB → N satır/KB · Panel N satır/KB → N satır/KB`
  3. Dosya adları birebir aynı kalır: `index.html`, `yonetici.html`.
  4. Abartı yok, kanıtsız fayda vaadi yok; sınırlamalar dürüstçe söylenir.
  5. **Hiçbir içerik silinmez** (gizlemek = `arsivlendi`). Mevcut özellikler birebir korunur.
  6. Bağlantı ve adresler tıklanabilir ve kopyalama kutusunda verilir.
  7. Her çalışmaya (oyun, uygulama) ayrı bir **PNG kapak görseli** ve başlık + kısa açıklama verilir.

## 2. Sistem
- **Depo:** `github.com/baris-ogretmen/site-1` (GitHub Pages). Site: `https://baris-ogretmen.github.io/site-1/`
- `index.html` = site; `yonetici.html` = yönetici paneli. Tek dosya HTML'ler, ~600 KB.
- **Firebase (8 compat):** proje `shaped-totem-481514-c5`.
  - Koleksiyonlar: `projeler` (oyunlar), `videolar`, `kitaplar`, `yazilar`, `kaynaklar` (PDF).
  - Alanlar: `site_ayarlari/genel` ve `site_ayarlari/ozel_duyuru` (Acil Buton).
  - Kayıt alanları: `baslik, aciklama, link, kapak, kategoriler[], tarih, arsivlendi`.
- **GitHub bağlantısı:** panel, GitHub token'ı tarayıcıda `localStorage bi_ghToken` olarak tutar; token asla paylaşılmaz.
  - Claude oturumunda GitHub bağlıysa doğrudan `main`'e commit/push yapılır. Barış buna izin verdi ("her şeyi sen yükle").
  - Push öncesi her zaman `git fetch` + `reset --hard origin/main`. Barış başka oturumlardan da yükleme yapıyor.
- **Sürüm:** üç yerde birlikte güncellenir:
  - `<meta name="surum" content="X">` (iki dosyada)
  - site alt bilgisindeki `· vX</span>`
  - panelde `const PANEL_SURUM='X'` ve `SITE_GEREKEN='X'`

  **Sürüm artık TAM SAYI (Barış'ın isteği, 22 Kasım 2026):** 12, 13, 14… Ondalık (11.8 gibi) kullanma; teslim satırında da "v12 (önceki v11)" yaz. Site ve panel her zaman aynı sürümde yüklensin.
- **Son durum (22 Kasım 2026): v18.**
- v13: `kpss-merkezi.html` (8 KPSS/AGS/ÖABT çalışması gzip+base64 gömülü tek dosya; kaynak depolar: kpss-zirve, t-m-s-navlar, ags2, oabt, kpss-2026-3, kpss2026-1, baris-kpss, kpss2026-4) — sitede KPSS/ÖABT/AGS bölümleri `page:'kpss-merkezi.html'`. `ozel-ders.html` + `ozel-ders/ornek-ogrenci-1.html` (mete-dill-konusma deposundan, ad/veli/tanı bilgisi çıkarılmış; hikâye karakteri “Kemal”) ve `ornek-ogrenci-2.html` (enes-icin deposundan, ad çıkarılmış). **Öğrenci adları (gerçek) sitede ASLA geçmesin.** Ana sayfa KARTLAR'a `kp` ve `od` kartları eklendi.
- 22 Kasım eklemeleri: KVKK aydınlatma metni; 🧭 **Öğrenme Yolları** (index.html sonunda `YOL_VARSAYILAN`: rob/sat/akl/yz, 9 basamak = okul öncesi…8. sınıf, `?yol=rob`); **Robi'yi Eğit** (`robiyi-egit.html`, YZ yolunun 9 basamağı, `?kademe=0..8`); ⚡ **hafif mod** (`html.bo-hafif`, telefon/tablet/tahtada otomatik, `localStorage bo_hiz`); kaydırma/izleyici işleri requestAnimationFrame ile birleştirildi.
- **v14 (22 Kasım 2026):** KPSS / ÖABT / AGS menüden tıklanınca `showArea` sarmalayıcısıyla doğrudan `kpss-merkezi.html#zirve|oabt|ags` açılır (yanlış etiketli Firestore içerikleri araya girmez). Akademik Köşe ızgarasına "KPSS · AGS · ÖABT Merkezi" ve "Özel Ders Çalışmalarım" kartları eklendi.
- **PANELSİZ ÇALIŞMA (v14):** GitHub Actions `.github/workflows/icerik-yedek.yml`:
  - `_gelistirme/arac/firestore_uygula.py`: `veri/claude-istekleri.json`'daki yeni istekleri Firestore REST ile işler (yalnız `guncelle` = alan güncelleme ve `ekle` = yeni kayıt; SİLME YOK). Eski değerler `veri/claude-istekleri-uygulanan.json`'a yazılır, geri alınabilir.
  - `_gelistirme/arac/firestore_yedek.py`: bütün içerik koleksiyonlarını `veri/icerik-yedek.json`'a yedekler.
  - Tetik: istek dosyası push'lanınca, elle (workflow_dispatch) ve her gece 03:17 UTC. Sonucu `gh api repos/baris-ogretmen/site-1/actions/runs` ile izle, sonra `git fetch` ile yedeği oku.
  - Böylece içerik düzeltmesi için Barış'ın panele girmesi gerekmez. Firebase kurallarına dokunulmadı (wildcard create/update açık).
- **v15:** Aynı iş akışı artık (1) `_gelistirme/arac/google_paketi.js` ile Google sayfalarını (`sayfa/*.html`, `sitemap.xml`, `robots.txt`) panelin üretici kodunu `yonetici.html`'den okuyup Node'da çalıştırarak üretir — panel ile birebir aynı; (2) `_gelistirme/arac/saglik.py` ile her gün sağlık kontrolü yapar → `veri/saglik.json` (`iyi`/`uyari`/`acil`). `acil` ya da 48 saatten eski kontrol → sitede (yalnız `bo_yonetici` olan cihazda) ve panelde yanıp sönen kırmızı "🚨 SİTEDE ACİL SORUN" düğmesi; panelde Site Karnesi'nin üstünde 🟢/🟠/🔴 durum satırı. Uyarı (kırık bağlantı, eksik kapak) gelirse Claude bir sonraki oturumda düzeltir.
- **v16:** 🧮 **Tane Tane Matematik** seti: `tane-tane-matematik.html` (set sayfası: nereden başlamalı yönlendirmesi, dokunarak onluk çerçeve, "bir bakışta kaç tane" oyunu) + `matematik/*.pdf` (0 Rehber 19 s, 1: 1–5 37 s, 2: 6–10 45 s, 3: toplama-çıkarma 51 s, 4: şekil-örüntü-ölçme 45 s, 5: kes-kullan 22 s = 219 s) + `gorseller/tane-tane-kapak-*.png`. Kaynak üreticiler Hesap A oturumunda (`/home/claude/mat/`, lib.py + k1..k4, kes, rehber; HTML→PDF Playwright). Ana sayfa KARTLAR `tt`, Akademik Köşe'de kart. Firestore'a 6 kaynak + 1 proje kaydı claude-istekleri ile eklendi.
- **v16 panel:** 📁 **Yüklenen Dosyalar** görünümü (`showView('dosyalar')`): `veri/dosya-listesi.json` (Actions'ta `_gelistirme/arac/dosya_listesi.py`, tam git geçmişi) → son yüklenen / en eski / A→Z, tür filtresi, arama; kayıtlı içerikte ▶ Aç · 👪 Veliye · 🌍 Paylaş kartı · ✏️ Düzenle, kayıtsız dosyada ➕ Siteye ekle.
- **v18 (Hesap A):** 🛟 Yedekten açılış: Firestore koleksiyon okuması hata verirse (kota/429, ağ) `window.boYedekDoldur(col)` depodaki `veri/icerik-yedek.json`'dan içerikleri doldurur (`html[data-yedek="1"]`). İş akışına 08:27 UTC ikinci tur eklendi (kota sıfırlandıktan sonra bekleyen istekler). Tane Tane Matematik setler kuralına uyduruldu: sitede yalnız `matematik/Tane_Tane_Matematik_ORNEK.pdf` (ÖRNEKTİR damgalı) + iletişim; tam PDF'ler bu depoda durmaz, Barış'ın özel arşivindedir.
- **QR kapısı (Hesap A, 22 Kasım):** Basılı setlerdeki QR'lar `q.html?KOD`'a gider (ör. `q.html?tt1-parmak`). Hedefler `veri/qr.json`'da (kod silinmez, hedef güncellenir). Kapı ayrıca `veri/icerik-yedek.json`'dan konu + kademe eşleşen oyunları/videoları "İlgili diğer çalışmalar" olarak kendiliğinden ekler → yeni çalışmaya doğru kategori (ör. "Matematik" + "Anaokulu") verilirse eski kitapların QR'ları onu da gösterir. Set önekleri: tt Tane Tane, hh Hece Hece, aa Adım Adım, hm Hamle Hamle.
- Boş basamaklar: Satranç 8–9 ("Oyun Sonu Laboratuvarı", "Maçını İncele"), Akıl-Zekâ 9 ("Kural Dedektifi").
- Barış'a söylenecek riskler kuralı: bulunan her sorunu "Barış, şu sıkıntılı" diye bildir. Firebase kurallarına DOKUNMA (Barış istemedi).

- **v39 (19 Aralık 2026):** 🔒 **Sadece ben / 🌍 Herkes.** "Sadece ben" = mevcut `arsivlendi:true` (yeni alan YOK). Panelde menüde Özet altında "Sadece ben / Herkes" bölümü (`#view-sadeceben`, script `bo-v39-sadece-ben-panel`): gizliler ve herkese açıklar iki sekmede, her satırda iki düğme. Vitrinde (`bo-v39-sadece-ben`) yalnız `bo_yonetici` olan cihazda sol altta anahtar; açıkken (`sessionStorage bo_sadeceben`, sekme kapanınca söner) gizliler başlıkta "🔒 " ile görünür; `visible`, `rebuild`, `track` sarmalandı (istatistiğe 🔒 yazılmaz); iframe/`?onizleme=1` içinde çalışmaz. SINIR: gizlilik görünümde; Firestore herkese okunur ve `veri/icerik-yedek.json` gizli kayıtları da içerir.
- Not: `_` ile başlayan klasörler (ör. `_gelistirme/`) GitHub Pages'te YAYINLANMAZ (Jekyll). Bu ortamda yerel tarayıcı indirilemiyor; jsdom (npm) ile mantık testi + kök dizinde geçici önizleme sayfası (sahte Firebase) + remote-browser ekran görüntüsü, sonra önizleme silinir.

- **Google 10 madde (20 Aralık 2026):** `google_paketi.js` içinde `googleDuzelt`: aynı koleksiyon + aynı bağlantı + aynı başlıklı kopya kayıtların sayfaları asıl sayfaya canonical verir ve site haritasından çıkar (127 kopya; asıl = `-2` eki olmayan, sonra en kısa ad); 50 karakterden kısa açıklamalar başlık + etiketlerle tamamlanır. Panelin "Sayfaları oluştur" düğmesi bunu yapmaz; Actions bir sonraki turda yeniden uygular. **IndexNow:** `_gelistirme/arac/indexnow.py` (iş akışında, continue-on-error) site haritasındaki yeni/değişen ve yayında olan adresleri api.indexnow.org'a (Bing, Yandex…) bildirir; anahtar dosyası `9205ff5f1bf7ba31bb999a324b9e4678.txt` hem kökte (baris-ogretmen.github.io deposu) hem site-1'de — SİLİNMEZ. Durum `veri/indexnow.json`. İlk denemelerde yanıt 403 (yeni anahtar); her gün kendiliğinden yeniden dener. anaokulu/ilkokul/ortaokul/ebeveyn-kosesi.html başlık/açıklama/canonical/og:image düzeltildi. Mobil PageSpeed (20 Ara): Performans 74, SEO 100, LCP 8,3 sn (ilk ziyaret karşılama penceresi).

- **21 Aralık 2026:** 127 kopya kayıt Sadece ben'e alındı (claude-istekleri 2026-12-21-kopya-*, hepsi tamam; Bilgi Gezegeni A2Kje56iaJUDk2vY2ogh 10 bölümü tek kayıtta). Gizli kopyaların eski sayfaları aynı bağlantıdaki asıl sayfaya yönlenir. `googleDuzelt` site haritasına görsel ekler (ana sayfa = profil.jpg.jpeg, öbürleri og:image). Kök sitede (baris-ogretmen.github.io) fotoğraflı sitemap.xml + robots.txt satırı; IndexNow kök adresi de bildiriyor (etiket "kok-2026-12-21"; kök sayfa değişince değiştir). Bing'de site henüz yoktu (21 Ara); Bing Webmaster içe aktarma Barış'ın girişini ister.

- **2. Yazılı Provası (22 Aralık 2026):** `yazili-provasi.html`, kaynak `_gelistirme/yazili-provasi/` (icerik/*.json soru bankası, iskelet.json = MEB senaryo tablosu, cekirdek/ekran/roller.js, stil.css). HTML elle düzeltilmez: JSON ya da JS düzeltilir → `python3 arac/denetle.py` (yolları içinde) → `python3 kur.py`. Bağlantı: `?sinif=6`, `?d=7-fen&s=2`, `?sn=5-mat.3,5-fen.2`. 7. sınıf Türkçe kılavuzu yayımlanınca 7-tur.json `sen` alanı güncellenecek.

- **Canlanan Hikâyeler (27 Aralık 2026, v61; kucaklaşma ve konuşma sahneleri v64; Ben Ali 2 "Gül Kokulu Ev" 28 Aralık, v67; Ben Ali 3 "İlk İnanan Çocuk" v69, 4 "Safâ Tepesindeki Çağrı" v70, 5 "Adil Kralın Ülkesi" v71, 6 "Vadideki Paylaşma" v73, 7 "Emanetlerin Bekçisi" v74, 8 "Kardeşler Şehri" v77, "Kalplerin Kandili" v77, "Kalplerin Kandili" v78, "Dağların Bilgesi" v79, "En Güçlü Çocuk Halid" v80, 9 "Medine'de İlk Ezan" v81):** sol menüde yeni bölüm `canlanan-hikayeler.html`; ilk film `canlanan-ben-ali-1.html` (Ben Ali 1, 4 dakika). Kaynak ve yeni kitap ekleme adımları `_gelistirme/canlanan-hikaye/BENIOKU.md`. HTML elle düzeltilmez; `python3 kur.py`.
- **Haftalık yazı + kitap, 1 Ocak 2027: YAPILDI** (Ben Ali 9 "Medine'de İlk Ezan" + 13. yazı "Düşünen Çocuk"). Tekrar yazılmaz; sıradaki Ben Ali 10 "Sade Bir Yuva" + 14. yazı "Kalbi Doyan Çocuk". Ayrıntı ve yeni WhatsApp durum tasarımı: `_gelistirme/haftalik/HAFTALIK.md` sonu.
- **Akıl Sarayı 2 (26 Aralık 2026):** `akil-sarayi.html`, kaynak `_gelistirme/akil-sarayi/` (BENIOKU.md): İstiklâl Marşı 10 kıta + 136 Maarif dersi. HTML elle düzeltilmez; `python3 kur.py`. Bu ortamda gerçek tarayıcı denemesi `@sparticuz/chromium` + `playwright-core` (npm) ile çalışıyor.
- **Çize Çize 2 (26 Aralık 2026):** 953 ders, Maarif konularının tamamı (konular/*.json); tarayıcısız deneme `_gelistirme/cize-cize/dom/`.
- **Çize Çize (22 Aralık 2026):** `oyunlar/cize-cize.html`, kaynak `_gelistirme/cize-cize/` (BENIOKU.md). HTML elle düzeltilmez; `python3 kur.py`.

- **Uyanan Meydan (23 Aralık 2026):** `oyunlar/uyanan-meydan.html`, kaynak `_gelistirme/uyanan-meydan/` (BENIOKU.md). HTML elle düzeltilmez; `python3 kur.py`.

## 3. Çalışma yöntemi (yama)
- Dosyalar elle baştan yazılmaz. Canlı dosya okunur, küçük ve **tam bir kez eşleşen** metin değişiklikleri yapılır. Yeni özellikler `</body>`'den hemen önce ayrı `<script>` / `<style>` bloğu olarak eklenir.
- Mevcut fonksiyonlar "sarmalanarak" genişletilir (ör. `applySettings`, `renderOriginalCollections`, `freshEditor`, `fillEditor`, `previewSpecial`).
- Her `<script>` bloğu `node --check` ile denetlenir.
- **Test:** `_gelistirme/` klasöründeki `mockfb.js` (sahte Firebase) ve `harness.py` (Playwright). Gerçek depo dosyaları sahte verilerle açılır, ekran görüntüleri buradan alınır. GitHub API için testlerde sahte yanıt kullanılır.
- Sitede global olanlar: `allItems, getItem, itemKey, openItem, openModal, closeModal, esc, safeURL, base, settings, applySettings, showArea, areaDefinitions, kapakSrc, thumbOf, videoSource`.
- Panelde global olanlar: `records, keyOf, db, showView, openModal, closeModal, toast, busy, local, SITE_HOME, freshEditor, fillEditor, window.boGH (gh(), repo(), tok())`.
  - **Dikkat:** `loadRepoTree` ve `PANEL_SURUM` panelde global DEĞİL (IIFE içinde).

## 4. v10.6 → v11.4 arasında eklenenler (bunları koru)
- **Acil Buton** (sitede sağ alttaki "EN YENİ" baloncuğu):
  - Görünüm: ikon, alt yazı, 10 şekil, hareketler, boyut, tarih aralığı. Dokununca kapaklı tanıtım penceresi açılır ya da içerik doğrudan açılır.
  - **Otomatik mod** en son içeriği gösterir; bağlantı elle değişince kendiliğinden kapanır, açıkken sarı uyarı çıkar.
  - **Bölüme göre akıllı mod:** Robotik, Akıl Zekâ, Satranç, BİLSEM… ikon, renk ve alt yazı bölümden gelir.
  - 34 hazır şablon üç sekmede: İçerik / Duyuru & sınıf / Özel günler. Özel günlerde tarih otomatik, sarı öneri de çıkar.
  - v11.3'te **sade düzen:** önizleme + "👁 Sitede:" özeti + en fazla 3 öneri + temel alanlar; gerisi kapalı bölümlerde.
  - Video bağlantısında (.mp4) site içinde oynatılır.
- **Panel düzenleyici:**
  - Bağlantı yazılınca başlık, açıklama, etiketler ve kapak **dosyanın içinden otomatik** dolar; dosya yayında değilse GitHub API'den okunur.
  - Sarı **kategori önerileri**, oyun dosyasının içinden de çıkar.
  - **Son yüklenen dosyalar** en üstte; `sayfa/` ve `gorseller/` hariç.
  - Aynı dosya iki kez eklenirse uyarı; kapak çakışması uyarısı.
- **Kapak adları benzersiz** (`-kapak-xxxxx`). Eskiden aynı ad kullanılınca kapaklar birbirinin üzerine yazılıyordu: `gorseller/kapak-kapak.jpg` şu an "Atmaya Devam" kapağı. "hikayem devamı…" videosundan bu kapak kaldırılmalı; Barış'a söylendi.
- **Sitede video kartları:** kendi kapağını gösterir; kapak başka içerikle ortaksa videonun kendi karesi gösterilir.
- **Google paketi (panel):**
  - Her içeriğe ayrı sayfa üretir (`sayfa/*.html`), ayrıca `sitemap.xml` ve bölüm sayfaları (`sayfa/kademe-*.html`).
  - v11.4'te Satranç, Akıl Zekâ ve Özel Eğitim bölüm sayfaları eklendi. Barış'ın panelde "Sayfaları oluştur ve yükle"ye bir kez basması gerekiyor.
  - Eskiden doğrulama dosyası yüklenirken bütün `sayfa/` dosyaları siliniyordu; düzeltildi, artık yalnızca `sitemap.xml` içeren tam pakette eski sayfalar temizlenir.
- **📊 Site Karnesi (panel ana ekranı):** 10 üzerinden puan verir. İçerik bilgileri (açıklama, kapak, kademe, branş), kırık bağlantılar, kapak çakışması, Google doğrulaması, sayfaların güncelliği ve sürüm uyumunu ölçer; tek dokunuşla düzenlemeye götürür.
- **Sitede Google için:** başlık ve açıklama robotik kodlama, yapay zekâ, satranç, akıl zekâ, okul öncesi ve özel eğitim odaklı; alt bilgide JavaScript'siz içerik dizini.
- **v47 · 🆕 Yeni bandı** (`bo-v47-yeni-bant`): üst yazı şeridinin yerine açılışta 60 sn son 7 günün en yeni 6 içeriği (5'er sn, aşağıdan yukarı) gelir; sonra şerit eski hâline döner. Yeni içerik yoksa çıkmaz; ✕ sekme boyunca kapatır.
- **v48 · Uygulama simgesi + bant 5 dk:** BI simgesi yerine Barış'ın fotoğrafı (`simge-foto-*.png`; manifest, apple-touch, favicon, sayfa/*.html ve panelin ürettiği sayfalar). Eski `icon-*.png` dosyaları duruyor. Simge bir daha değişirse YENİ dosya adı ver (Chrome adresi değişmeyen simgeyi yenilemez). iPhone'da ana ekrandaki eski simge kendiliğinden değişmez. 🆕 Yeni bandı 60 sn → 5 dakika.
- **v53 · 🔐 PANEL KAPISI (24 Ara):** Panel, Firebase'de herhangi bir oturum görünce açılıyordu; okul sistemi ve bazı oyunlar aynı adreste anonim oturum açtığı için onları kullanan biri `yonetici.html`'e şifresiz girebiliyordu. Artık yalnız `PANEL_SAHIBI` e-postası girer. `dijital_kitaplar` da güvenli listeye alındı (kitap-oku.html?id=… veritabanından kitap açmaz); hikaye-yukle ve tamir sayfalarının yükleme düğmesi kapatıldı. Bu denetim TARAYICIDA; veritabanı kuralı hâlâ açık.
- **v55 · şifre kutusunda sınırsız deneme, her açılışta yeni şifre (25 Ara):** 5 yanlışta 10 dakika bekletme kalktı (eski kayıt da silinir). `kutu(true)` her çağrıda `yeni(true)` ile yeni şifre + kutuyu TEK yazımda kaydeder; üst üste basış tek şifre üretir. Site her denemede `sadece_ben` belgesini sunucudan yeniden okur; açık kalmış sayfada eski şifre geçmez. 3 saat, Kutuyu kapat, sekme kuralı aynen.
- **v58 · Örnek Öğrenci 1 (Sürüm 23, 27 Ara):** yayınevi kitaplarının içeriği ve Model kitaplık kodu/bağlantıları çıktı; yerine Hece Hece seti (19 hikâye, 1. ve 2. kitap). Sihirli Okuyucu dosyası sihirli-okuyucu.html oldu (eskisi yönlendirir). ezgi_*.m4a Barış'a ait (kendisi söyledi).
- **v57 · ⚖️ TELİF TARAMASI (27 Ara):** egitim_mario.html → bilgi-kosusu.html (yeni ad, karakter, bloklar, sesler; eski adres yönlendirir). mBot → Sanal Robot; Code.org/Scratch/mBlock/VEX/Wordwall/MathPlayground/Mentimeter adları tanıtımlardan çıktı; DIR Floortime 101-201 → "Oyunla Etkileşim", sahte duran "uluslararası klinik sertifika" → katılım belgesi; Yedi Masa'ya ad notu; telif.html'e kaynaklar, marka notu, "hak sahibiyseniz". KURAL: kartta/kapakta başkasının marka ya da oyun adı kullanılmaz; başkasının videosu siteye YÜKLENMEZ, bağlantı verilir; yayınevi kitabı içeriği konmaz. Bekleyen (Barış onayı): 7 yabancı video, ornek-ogrenci-1 içindeki Basara/Model içeriği, ezgi_*.m4a.
- **v56 · 📁 Yapay Zekâ klasörü (27 Ara):** gizli (arsivlendi) videoların HEPSİ tek klasörde; ayrı alan yok, gizlenen video kendiliğinden girer, Herkes yapılan çıkar. Sitede yalnız şifreyle açılınca ana sayfanın en üstünde ve Videolarım'da `.gk-kart` (`bo-v56-gizli-klasor`, `window.boGizliVideo`); açık video ızgarası gizlilerle karışmaz, oynatıcıda klasöre dön düğmesi var. Panelde "Sadece ben" listesinin başında `#sb-kls`. Şifre kutusuna dokunulmadı. Yerel tarayıcı: npm `@sparticuz/chromium` + `playwright-core` ile ekran görüntüsü alınabiliyor.
- **ROTA-X 3 (25 Ara):** dünyalar gerçek 3 boyutlu; robot içinde yürür, parmakla gezer; kamerada çocuk dünyanın içine girer. Kaynak ve kurulum `_gelistirme/rota-x/BENIOKU.md`; eski sürüm `rota-x/index-v2.html`.
- **v54 · panelde Herkes / Sadece ben siteye geçer (25 Ara):** v52'den sonra bu düğme yalnız veritabanını değiştiriyordu, site değişmiyordu. Artık `boSiteyeGecir` (yonetici.html, `bo-v54-siteye-gecir`) Barış'ın GitHub anahtarıyla `veri/claude-istekleri.json`'a `panel-*` isteği ekler; güvenli liste kuralı aynen durur. Yalnız arşivleme alanı; panelden yeni kart ekleme hâlâ kendiliğinden geçmez. 25 Ara'dan ÖNCE yapılmış görünürlük değişiklikleri `veri/bekleyen-degisiklikler.json`'da, Barış'ın onayını bekler.
- **v52 · 🛡️ GÜVENLİ LİSTE (23 Ara):** Barış'ın haberi olmayan "Tank" kartı çıktı, bu haftanın kartları listeden düştü. Site artık 7 koleksiyonu (projeler, videolar, kitaplar, yazilar, kaynaklar, duyurular, tavsiyeler) veritabanından değil `veri/icerik-yedek.json`'dan okur (`firebase-config.js` içindeki sarmalayıcı, `window.boGuvenli`). Liste yalnız `veri/claude-istekleri.json` ile değişir (`_gelistirme/arac/guvenli_liste.py`). Veritabanındaki farklar `veri/bekleyen-degisiklikler.json`'a yazılır; Barış onaylarsa istekle eklenir. **Panelden eklenen kart artık kendiliğinden görünmez.** Ana sayfa ayarları da listeden okunur; yalnız beğeni, popüler sırası ve oturum kayıtları canlıdır. Firebase kurallarına ve okul sistemine DOKUNULMADI (Barış: "okul sistemi varsa ona hiç karışma").
- **v50 · bölümler içeriğe göre + 🧭 Bölüm Ajanı (23 Ara):** Yapay Zekâ bölümü artık yalnız `Yapay Zeka` kategorisine bakar (eskiden açıklamasında "yapay zekâ" geçen her oyunu alıyordu; paneldeki öneri kuralı da daraltıldı). Yeni bölüm adı `Akademik` = kademe sayfalarında en üstteki "📖 Dersler". Sınıf seçilince o sınıfa özel olanlar (en çok 3 sınıf) üstte. `_gelistirme/arac/bolum_ajani.py` her yayında sınıfsız kartı açıklamasındaki aralığa göre yerleştirir, kalanları `veri/bolum-raporu.json`'a yazar. (Her akşamki Claude denetim görevi henüz kurulmadı, Barış'ın onayı bekleniyor.)
  **⚠️ 24 Ara 15:01 (Barış, daha yeni söz):** v50'nin Yapay Zekâ'dan çıkardığı 13 çalışma + "Kendi Modelini Eğit" kartı geri kondu (istekler `2026-12-24-yz-geri-*`). Bunlar Yapay Zekâ'dan BİR DAHA ÇIKARILMAZ. Aşağıdaki kural yalnız yeni eklenen kartlar içindir; bölümden kart çıkarmadan önce Barış'a sorulur.
  **BÖLÜM KURALLARI:** Yapay Zeka = yalnız konusu yapay zekâyı öğretmek olan · BİLSEM = 1–3. sınıfta genel yetenek çalıştıran (örüntü, döndürme, simetri, görsel hafıza, parça-bütün, mantık); Pusula BİLSEM'de (Barış) · Akademik = ders/kazanım öğreten (Çize Çize, Pusula, yazılılar, okuma-yazma, matematik…) · uygun olduğu bütün sınıflar yazılır · öğretmen araçlarına ve Bana Özel'e sınıf yazılmaz.
- **v49 · 🆕 Yeni İçerikler + kademeler (23 Ara):** soldaki "Güncel İçerikler" (yalnız 6 iş gösteriyordu) → "Yeni İçerikler": bütün içerikler tarih sırasıyla, süzgeç + arama (`bo-v49-yeni-js`). En Yeniler penceresinde "Bütün yeni içerikler" düğmesi. `ilkokul.html`, `ortaokul.html`, `anaokulu.html` listesi artık ortak `kademe.js`: `kategoriler` listesine bakar, Sadece ben (arsivlendi) kayıtları göstermez, önce yedekten sonra yalnız yenileri Firestore'dan okur. 119 çalışmaya sınıf eklendi (`_gelistirme/kademe/kademe_yaz.py`). **KURAL: yeni kart açılırken uygun olduğu bütün sınıflar `kategoriler`e yazılır** (Oyunlar/branş bölümü ayrıca kalır), yoksa İlkokul/Ortaokul Akademi'de görünmez.
- **22 Ara · Bütün oyunların taraması:** `_gelistirme/tarama/tara.js` (228 çalışmayı tahta 1920×1080 dokunmatik ve telefon boyutunda açar, düğmelere basar, hata + ekran görüntüsü toplar) ve `ic_baglantilar.py` (kırık iç bağlantılar). Ders: oyun dosyasının adı değişirse `baris ogretmen evreni.html` içindeki DUNYA listesi de güncellenir. Dışarıdan yüklenen dosyalar `veri/oyun/` ve `gorseller/satranc-taslari/` içine alındı.

## 5. Google Search Console (22 Kasım 2026)
- Mülk: **URL ön eki** `https://baris-ogretmen.github.io/site-1/`. Doğrulandı (HTML dosyası yöntemi).
- Doğrulama dosyası: `google2d4ad73791266272.html`. **ASLA SİLİNMEZ.**
- `sitemap.xml` gönderildi: 327 adres, XML geçerli, hepsinin dosyası var. İlk durum "Getirilemedi" idi; yeni sitelerde normal.
- Ana sayfa ve `sayfa/index.html` için "Dizine eklenmesini iste" yapıldı.
- Not: `robots.txt` alt klasörde olduğu için Google onu okumaz; zararı yok. "sitemap (1).xml" fazladan bir dosya, zararsız.

## 6. Bekleyen / fikir
- KVKK aydınlatma metnini güçlendirmek: öğrenci adı ve sınıfı toplanıyor.
- Ana sayfayı hızlandırmak: 580 KB tek dosya.
- Öğrencilere yapay zekâyı öğreten bir oyun (anaokulu–8. sınıf kademeli). Sitede şu an böyle bir içerik yok.
- Özel Kasa için Firestore kuralları bekleniyor; alan adı (barisogretmen.com) taşıma daha sonra; Charon sesi baris-kasa üzerinden.

## 7. Uyarılar
- Firestore'a bu ortamdan erişilemiyor (ağ izin listesi). İçerik verisini yalnızca panel okur.
- `baris-ogretmen.github.io` adresine bu ortamın kabuğundan ulaşılamıyor. Testler yerel harness ile yapılır; GitHub API'nin `pages/builds` yolu da kapalı.
- Panelde birden fazla eski yama katmanı var (v10.x). Bir şeyi değiştirmeden önce `grep` ile aynı işi yapan eski kod var mı bak; çift iş olmasın.
- **Yapay Zekâ Atölyesi v2 (24 Ara):** `yapay-zeka-atolyesi.html` 1–8. sınıf site kurma yolu + eski altı istasyon. **HTML elle düzeltilmez:** kaynak `_gelistirme/yz-atolye/` (kurallar `SEMA.md`, içerik `icerik/*.json`) → `python3 kur.py`; sonra `test/` altındaki deneme. `laboratuvarlar/kur.py` içindeki yz.js satırı artık bu dosyayı üretmek için ÇALIŞTIRILMAZ (v1'i geri yazar).
- **v51 · Lise 2. Yazılı Provası (23 Ara):** `yazili-provasi-lise.html` (9-10-11), kaynak `_gelistirme/yazili-provasi-lise/` → `python3 kur.py`. 5-6-7 sayfasından bağımsız kopya. İçeriğin esası `icerik/*.json` (üretici betikler çalıştırılmaz). Kart TYT+AYT'de. TYT/AYT kutusu kart yokken doğrudan `ozel-ders/ornek-ogrenci-2.html`e gidiyordu; artık alan listesi açılır, o sayfa `areaDefinitions` içinde `page` olarak “Alan sayfasını aç”ta durur.

- **Haftalık köşe yazısı + Ben Ali kitabı:** plan, kurallar ve kayıt `_gelistirme/haftalik/` (27 Ara 2026'da buraya alındı).
- **v59 · 📰 Yapay Zekâ Manşeti (27 Ara 2026):** sol menü ve ana sayfa kartı `BRANS` içinde `mn` (alanı `git`: ayrı sayfa açar). Sayfa `yapay-zeka-manseti.html` üretilen dosyadır; kaynak `_gelistirme/manset`. Her pazar yeni sayı; adımlar `_gelistirme/manset/BENIOKU.md`.
- **Manşet · Yapay Zekâ Haber Merkezi (27 Ara):** `oyunlar/manset.html`, bülten haberlerinden 7 görev oyunu + gazete. **HTML elle düzeltilmez:** kaynak `_gelistirme/manset/` → `python3 kur.py`. Yeni bülten = `bultenler/` klasörüne bir JSON (tarif `BENIOKU.md`). `uyanan-meydan/dis/` içindeki qrcode ve zgiris dosyalarını kullanır.

- **v60 · 🔊 Yazılarda Dinle (27 Ara 2026):** düğme artık cihazın okuma sesine değil hazır ses dosyasına bağlı: `ses/yazi/<id>.mp3`, liste `veri/yazi-ses.json`, üretici `_gelistirme/arac/yazi_sesi.py` (Piper tr_TR-fahrettin, erkek ses, kayıtları CC0). Yeni ya da metni değişen yazının sesi `icerik-yedek.yml` içinde kendiliğinden üretilir. Okuma sırası ve kaynakça seslendirilmez. Dosya yoksa cihaz sesi (`boCihazSes`) okur; kitap okuyucu ve dokun-oku da aynı işlevi kullanır. Yazı başlığının telefonda dar sütuna sıkışması düzeltildi (`.yz-ust` adı yazdırma ekranıyla çakışıyordu).

- **v62 · Çalışma numarası (27 Ara 2026, Barış seçimi Claude'a bıraktı):** herkese açık her çalışmanın kalıcı numarası `veri/calisma-no.json` (`_gelistirme/arac/calisma_no.py`, iş akışında kendiliğinden). Verilen numara değişmez, başkasına verilmez. Ara kutusuna sayı yazınca çalışma çıkar, Enter açar; bağlantı `?no=259`. Rozet: `window.boNoRozet(i)`. Ana sayfa düzeni Barış'ın isteğiyle DEĞİŞTİRİLMEDİ.

- **v63 · Bana Özel vitrini (27 Ara 2026):** `ogrenme-dnasi.html` (8 soruluk mini profil; cevap kaydedilmez, ad sorulmaz, yapay zekâ yok; tam raporun tanıtımı) ve `matbaa-vitrini.html` (duvar düzeni, 26 örnek kâğıt görünümü, dil-konuşma önde; çalışmaların kendisi YOK). Kaynak rakamlar `asistan-m` S18: 11 başlık/119 gözlem maddesi, 49 grup/367 şablon, 62 dil-konuşma. `ozel-ders.html` başında iki vitrin kartı, ana sayfada `#dna-giris` ve `.mat-giris`. Yazı tipleri `yazitipi/` içinde (dışarıdan yüklenmez).

- **v65 · Matbaa sayfası baştan (27 Ara 2026):** Barış: öne çıkan dil-konuşma değil, Matbaa'nın kendisi. Üstte çalışan makine (asistan-m `MUFREDAT`: 13 düzey, 95 ders, 647 konu × 39 biçim → örnek görünüm basar), rakamlar, 46 örnek kâğıt, 74 uyarlama + 148 ekleme düğmesi, 12 araç. Gerçek çalışma üretmez. Asistanda sayılar değişirse sayfa da güncellenir.

- **v66 · Matbaa dev duvar + DNA yönlendirme (27 Ara 2026):** `matbaa-vitrini.html` artık gerçek örnek kâğıt basar: `veri/matbaa-ornek.json` (724 konu; 647 ders + 77 özel eğitim/dil-konuşma; hepsi bu sayfa için yazıldı, bağımsız denetlendi) × 12 biçim = 8.408 kâğıt. Kaynak ve kurucu `_gelistirme/matbaa/` (içerik `icerik/`, şartname `SARTNAME.md`, `mat2.py` yolları /home/claude/aa altını gösterir; taşınırsa düzelt). Bağlantı: `?duzey=…&ders=…&konu=…&bicim=…`. "Bu çalışmayı istiyorum" → istek listesi + öneriler → WhatsApp. **WhatsApp bağlantısı site içi pencerede (iframe) açılmaz, siyah ekran olur: her zaman target=_blank.** `ogrenme-dnasi.html`: sonuçta "bu bir kısmı", 119 noktalı harita, profile göre 3 örnek kâğıt, mini özetli WhatsApp mesajı. "savaş" kelimesi başlıklarda da kullanılmaz.

- **v75 · Google'dan gelenler sayacı (31 Ara 2026):** Barış yalnız Google aramasından gelenleri görmek istedi. `google-sayac.js` (kökte, tek dosya): `document.referrer` Google araması ya da telefondaki Google uygulamasıysa Firestore `istatistik/<gün>` belgesindeki `googleArama` alanını 1 artırır; cihaz başına günde bir (`localStorage bo_google_gun`), gün Türkiye saatine göre, Barış'ın kendi cihazı (`bi_sahip_cihaz`) sayılmaz. Ekli olduğu yerler: ana sayfa, bütün `sayfa/*.html` (`google_paketi.js` ekler), site haritasındaki 12 kök sayfa, zeka-arenasi, cizim-atolyesi, kup adasi. Öbür oyun dosyalarında (180 MB) yok; yeni bir oyun Google'da doğrudan çıkıyorsa `</body>` önüne `<script src="/site-1/google-sayac.js" async></script>` eklenir. Eski `kaynaklar.Google` sayacı yalnız ana sayfayı sayar, olduğu gibi durur.

- **v76 · En Yeniler'de süre yazısı yok (1 Oca 2027):** Barış istemedi; "🕒 Bugün · 1 saat önce / Dün / 2 gün önce" etiketi En Yeniler penceresinden kalktı (yalnız görünüm; sıralama ve `tarih` alanları aynı). Yeniden ekleme. "Yeni İçerikler" listesindeki Bugün/Dün ve tarih grupları duruyor (saat göstermez).

- **Manşet v3 (2 Oca 2027):** 3 Ocak sayısı 12 haber. Haberlere `kademe` geldi: `yapay-zeka-manseti.html` üstünde Anaokulu/İlkokul/Ortaokul/Lise sekmeleri (`#ortaokul` gibi açılır), oyunda Okul Haberleri ekranı. Oyunu olmayan her habere 5N1K görevi (`motor/bes.js`). Sayı başına Haftanın sözcükleri ve Sınıfta konuşalım. Alanlar `_gelistirme/manset/BENIOKU.md`.
