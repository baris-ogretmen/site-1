# Ben Ali 2-3-4: her hikâye kartının sağ altına "📖 Ne demek?" sözlük kutusu ekler (Barış, 29 Kas 2026).
# Tekrar çalıştırılırsa eski kutuyu yeniler (çift eklemez).
import re, sys
SOZ = {
 'ben-ali-2.html': [
  [('(s.a.v)', "Sallallâhu aleyhi ve sellem: “Allah'ın salât ve selamı onun üzerine olsun.” Peygamberimizin adı geçince söylenir.")],
  [('Hatice Annemiz', "Hz. Hatice: Peygamberimizin ilk eşi ve ona ilk inanan kişi. Müminlerin annesi olduğu için “annemiz” deriz."),
   ('Şerbet', "Meyve ya da şekerle yapılan tatlı, serin içecek.")],
  [('Talip ve Akil', "Ali'nin ağabeyleri; Ebû Tâlib'in oğulları. Bir ağabeyi daha var: Cafer.")],
  [('Abdullah ve Âmine', "Peygamberimizin babası ve annesi. Babası o doğmadan, annesi o altı yaşındayken vefat etti.")],
  [],
 ],
 'ben-ali-3.html': [
  [('El-Emîn', "“Güvenilir insan.” Mekkeliler Peygamberimize, peygamber olmadan önce bu adı vermişti."),
   ('Emanet', "Korunsun diye birine bırakılan eşya.")],
  [('Kâbe', "Mekke'de, Allah'a ibadet için yapılmış ilk ev."),
   ('Hacerülesved', "“Siyah taş.” Kâbe'nin bir köşesinde duran mübarek taş.")],
  [('Hira', "Mekke yakınındaki Nur Dağı'nda küçük bir mağara. Peygamberimiz peygamber olmadan önce burada yalnız kalıp ibadet eder, düşünürdü. İlk ayetler burada geldi."),
   ('Cebrâil', "Allah'ın emirlerini peygamberlere getiren melek."),
   ('“Oku!”', "İlk inen ayetin ilk kelimesi (Alak sûresi, 1. ayet).")],
  [('Secde', "Alnını yere koyarak Allah'a saygı göstermek; namazın bir parçası."),
   ('Put', "Taştan ya da ağaçtan yapılıp tapılan heykel. Duymaz, görmez, kimseye yardım edemez.")],
  [('Sır', "Şimdilik söylenmeyen, zamanı gelince anlatılacak güzel haber. Ama anne babamızdan sır saklamayız.")],
  [('İslâm', "Allah'a teslim olmak; Peygamberimizin getirdiği din."),
   ('Elçi', "Peygamber: Allah'ın mesajını insanlara ulaştıran kişi.")],
 ],
 'ben-ali-4.html': [
  [('Ayet', "Kur'an'daki her bir cümle. Ayetler bir araya gelince sûre olur."),
   ('Şuarâ', "Kur'an'ın 26. sûresi."),
   ('Uyarmak', "Birini bir tehlikeden önceden haberdar etmek.")],
  [('Safâ', "Kâbe'nin yakınındaki küçük tepe. Hacılar bugün Safâ ile Merve tepeleri arasında yürür."),
   ('Yâ sabâhâh!', "“Eyvah, sabah baskını!” Bir tehlike varken herkesi toplamak için yapılan çağrı.")],
  [('Kureyş', "Mekke'nin en büyük kabilesi. Peygamberimiz de bu kabiledendir."),
   ('Fihroğulları', "Kureyşlilerin hepsi. Fihr, Kureyş'in büyük dedesidir."),
   ('Adiyyoğulları', "Kureyş'in içindeki bir aile. Hz. Ömer de bu ailedendir.")],
  [('Vadi', "İki dağ ya da tepe arasındaki alçak yer."),
   ('Atlılar', "Ata binmiş, hızla gelen kişiler.")],
  [('Azap', "Kötülüklerin sonunda gelen büyük sıkıntı. Peygamberimiz, insanlar bu sıkıntıya düşmesin diye uyarırdı."),
   ('Ebû Leheb', "Peygamberimizin amcası. İslâm'a çok düşmanlık etti."),
   ('Tebbet sûresi', "Kur'an'ın 111. sûresi; Ebû Leheb hakkında indi.")],
  [('Doğru sözlü', "Hiç yalan söylemeyen, sözü ile içi bir olan kişi.")],
 ],
 'ben-ali-5.html': [
  [('Habeşistan', "Kızıldeniz'in karşı kıyısında, Afrika'da bir ülke. Bugünkü Etiyopya ve çevresi."),
   ('Hükümdar', "Bir ülkeyi yöneten kişi; kral."),
   ('Zulüm', "Birine haksızlık etmek, hakkını elinden almak."),
   ('Delikanlı', "Çocukluktan gençliğe geçen genç erkek.")],
  [('Cafer', "Ali'nin ağabeyi. Peygamberimiz ona “Sen yaratılışta da ahlakta da bana benziyorsun” demiştir."),
   ('Esmâ', "Cafer'in eşi Esmâ bint Umeys; o da Habeşistan'a gitti."),
   ('Veda', "Ayrılırken “hoşça kal” demek.")],
  [('Muhacir', "Allah için, inancını rahatça yaşayabilmek için yurdunu bırakıp göç eden kişi. Göçün adı: hicret."),
   ('Kızıldeniz', "Arabistan ile Afrika arasındaki uzun deniz."),
   ('Elçi', "Birinin sözünü ya da isteğini başka birine götüren kişi.")],
  [('Necâşî', "Habeşistan krallarına verilen ad. Bu kitaptaki adil kralın adı Ashame idi."),
   ('Teslim etmek', "Birini ya da bir şeyi başkasının eline vermek."),
   ('Emanet', "Birinin, geri almak üzere bize güvenip bıraktığı şey.")],
  [('Hristiyan', "Hz. Îsâ'nın getirdiği dine inanan kişi."),
   ('Meryem sûresi', "Kur'an'ın 19. sûresi; Hz. Meryem'i ve Hz. Îsâ'nın doğumunu anlatır.")],
  [('Adalet', "Herkese hakkını vermek; birini kayırıp ötekine haksızlık etmemek."),
   ('Terazi', "İki kefesi olan tartı aleti. Adaletin işareti olarak da kullanılır.")],
 ],
 'ben-ali-6.html': [
  [('Hâşimoğulları', "Peygamberimizin ve Ali'nin ailesi; büyük dedeleri Hâşim'in soyundan gelenler."),
   ('Boykot', "Birileriyle alışverişi, konuşmayı ve ilişkiyi kesmek."),
   ('Vadi', "İki dağ ya da tepe arasındaki alçak yer.")],
  [('Fâtıma', "Ali'nin annesi Fâtıma bint Esed. Peygamberimiz çocukken Ebû Tâlib'in evinde büyürken ona da annelik etmişti."),
   ('Sabır', "Zor bir durumda pes etmeden, umutla beklemek.")],
  [('Cömert', "Elindekini başkalarıyla gönülden paylaşan kişi."),
   ('Hurma', "Hurma ağacının tatlı, kahverengi meyvesi."),
   ('Kuzen', "Amcanın, halanın, dayının ya da teyzenin çocuğu.")],
  [('Yeğen', "Kardeşin çocuğu. Hakîm, Hatice Annemizin kardeşinin oğluydu; Hatice Annemiz de onun halasıydı."),
   ('Buğday', "Unundan ekmek yapılan tahıl.")],
  [('Haksızlık', "Birine hakkı olanı vermemek, ona yanlış davranmak."),
   ('Güve', "Kurtçukları kumaş, yün ve deri gibi şeyleri kemiren küçük bir böcek.")],
  [('Hayır', "İyilik, güzel olan şey."),
   ('Hicret', "Peygamberimizin ve Müslümanların Mekke'den Medine'ye göçü."),
   ('Paylaşmak', "Elindekini başkasıyla birlikte kullanmak, bölüşmek.")],
 ],
 'ben-ali-7.html': [
  [('Vefat etmek', "Ölmek; bu dünyadaki hayatın sona ermesi."),
   ('Hüzün', "Üzüntü."),
   ('Vefa', "Sevdiklerini, yapılan iyiliği ve verdiği sözü unutmamak.")],
  [('El-Emîn', "“Güvenilir insan.” Mekkelilerin Peygamberimize verdiği ad."),
   ('Emanet', "Birinin, geri almak üzere bize güvenip bıraktığı şey."),
   ('Kese', "İçine para ya da küçük eşya konan bez veya deri torba.")],
  [('Hicret', "Peygamberimizin ve Müslümanların Mekke'den Medine'ye göçü."),
   ('Medine', "Mekke'nin kuzeyinde, hurma bahçeleriyle ünlü şehir. Eski adı Yesrib'di."),
   ('Ebû Bekir', "Peygamberimizin en yakın arkadaşı ve yol arkadaşı.")],
  [('Hak', "Birinin olan, ona verilmesi gereken şey.")],
  [('Söz vermek', "Bir şeyi yapacağını söylemek. Sözünü tutmak: söylediğini yapmak."),
   ('Huzur', "İçimizin rahat ve sakin olması.")],
  [('Kubâ', "Medine'nin hemen yanındaki köy. Peygamberimiz hicrette önce burada konakladı.")],
 ],
 'ben-ali-8.html': [
  [('Dam', "Evin düz çatısı. Medine'de evlerin damına çıkılabiliyordu."),
   ('Yâ Resûlallah', "“Ey Allah'ın elçisi!” Peygamberimize böyle seslenilirdi.")],
  [('Yetim', "Babası ölmüş çocuk. Peygamberimizin babası da o doğmadan önce ölmüştü; Peygamberimiz yetimleri çok sever, korurdu."),
   ('Mescid', "Müslümanların birlikte namaz kıldığı yer."),
   ('Kerpiç', "Çamurla saman karıştırılıp kalıba dökülür, güneşte kurutulur. Böyle yapılan, fırında pişirilmemiş tuğlaya kerpiç denir.")],
  [('Muhacir', "Göç eden. Mekke'den Medine'ye göç eden Müslümanlar."),
   ('Ensâr', "Yardım edenler. Muhacirlere kapılarını açan Medineli Müslümanlar."),
   ('Fâtıma bint Esed', "Ali'nin annesi. Peygamberimizin kızı Fâtıma'dan başka biridir.")],
  [('Kardeşleştirme', "Peygamberimizin bir Mekkeliyi bir Medineliyle kardeş yapması. Arapçası: Muâhât.")],
  [('Bereket', "Bir şeyin bol, hayırlı ve faydalı olması."),
   ('Çarşı', "Dükkânların bulunduğu, alışveriş yapılan yer."),
   ('Emek', "Bir iş için harcanan çaba.")],
  [('Siyer', "Peygamberimizin hayatını anlatan bilgiler ve kitaplar.")],
 ],
 'ben-ali-9.html': [
  [('Mescid', "Müslümanların birlikte namaz kıldığı yer."),
   ('Kerpiç', "Çamurla saman karıştırılıp güneşte kurutularak yapılan, pişirilmemiş tuğla."),
   ('Vakit', "Bir işin yapılacağı zaman. Her namazın kendi vakti vardır.")],
  [('İstişare', "Bir karar vermeden önce başkalarına danışmak, fikirlerini sormak.")],
  [('Bilâl', "Bilâl-i Habeşî: Peygamberimizin müezzini, yani ezan okuyan kişi."),
   ('Habeşistan', "Afrika'da bir ülke. Bugünkü Etiyopya ve çevresi."),
   ('Köle', "Özgürlüğü elinden alınmış, başkasının emrinde çalışmak zorunda bırakılmış insan.")],
  [('Abdullah', "Abdullah b. Zeyd: Medineli bir sahabi. Rüyasında ezanın sözlerini gördü."),
   ('Gür', "Güçlü çıkan, uzaktan duyulan ses.")],
  [('Ezan', "Namaz vaktinin geldiğini haber veren çağrı. Günde beş kez okunur."),
   ('Kurtuluş', "İyiliğe, huzura ve mutluluğa kavuşmak."),
   ('Hamdolsun', "“Allah'a şükürler olsun” demek.")],
  [('Müezzin', "Ezanı okuyan kişi."),
   ('Ufuk', "Gökyüzü ile yerin birleşiyor gibi göründüğü çizgi.")],
 ],
}
CSS = """        .sozluk { align-self:flex-end; margin-top:auto; max-width:92%; background:#fffbeb; border:2px dashed #fbbf24; border-radius:16px; padding:10px 14px; font-size:.92rem; line-height:1.45; color:#78350f; }
        .sozluk b.sz-bas { display:block; font-size:.85rem; color:#b45309; margin-bottom:4px; }
        .sozluk p { margin:4px 0; }
        .sozluk i { font-style:normal; font-weight:800; color:#b45309; }
"""
def kutu(L):
    sat = ''.join(f'<p><i>{k}:</i> {v}</p>' for k, v in L)
    return f'\n                <div class="sozluk"><b class="sz-bas">📖 Ne demek?</b>{sat}</div>'
for f, kartlar in SOZ.items():
    s = open(f, encoding='utf-8').read()
    s = re.sub(r'\n\s*<div class="sozluk">.*?</div>(?=\n)', '', s)
    if '.sozluk {' not in s:
        s = s.replace('    </style>', CSS + '    </style>', 1)
    bas = [m.end() for m in re.finditer(r'<div class="story-text-box">', s)]
    assert len(bas) == len(kartlar), (f, len(bas), len(kartlar))
    for i in reversed(range(len(bas))):
        if not kartlar[i]: continue
        m = re.compile(r'\n\s*</div>\s*\n\s*</div>').search(s, bas[i])
        s = s[:m.start()] + kutu(kartlar[i]) + s[m.start():]
    open(f, 'w', encoding='utf-8').write(s)
    print(f, 'tamam')
