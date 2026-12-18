# Ben Ali 7 sayfasını ben-ali-6.html kalıbından üretir. Kullanım (site-1 içinde): python3 _gelistirme/benali7/sayfa.py && python3 _gelistirme/benali4/sozluk.py
import re
s=open('ben-ali-6.html',encoding='utf-8').read()
for a,b in [('Ben Ali 6 - Vadideki Paylaşma','Ben Ali 7 - Emanetlerin Bekçisi'),('ben-ali-6.html','ben-ali-7.html'),('BEN ALİ 6','BEN ALİ 7'),
 ('#fff7ed','#f7fee7'),('#ea580c','#4d7c0f'),('rgba(234, 88, 12','rgba(77, 124, 15'),('#c2410c, #fb923c','#3f6212, #65a30d'),('#fed7aa','#d9f99d')]:
    assert a in s,a; s=s.replace(a,b)
I=lambda t:f'<span class="c-isim">{t}</span>'
K=lambda t:f'<span class="c-kutsal">{t}</span>'
A=lambda t:f'<span class="c-anne">{t}</span>'
V=lambda t:f'<span class="c-vurgu">{t}</span>'
P=lambda t:f'                <p class="p-text">{t}</p>\n'
D=lambda k,t:f'                <span class="diyalog">{k}: "{t}"</span>\n'
PEY=K('Peygamberimiz (s.a.v)')
kart=[
('ali38.jpg',"Akşam göğünün altında Mekke'nin evleri; iki pencerede sıcak bir ışık",
 P(f"Vadideki zor günler bitmişti. Ama bir süre sonra çok üzücü iki şey oldu. {I('Ali')}'nin babası {I('Ebû Tâlib')} ve Peygamberimizin sevgili eşi {A('Hatice Annemiz')} kısa arayla {V('vefat etti')}, yani öldü. İkisi de yaşlanmıştı; bedenleri artık çalışamaz olmuştu. Bu, hiç kimsenin suçu değildi.")+
 P(f"{PEY} çok üzüldü. Ali de ağladı. O yıla {V('Hüzün Yılı')} dendi.")+
 D(I('Ali'),'Anneciğim, babamı çok özlüyorum.')+
 D(A('Annesi Fâtıma'),'Ben de çok özlüyorum oğlum. Gel, yanıma otur. Onu birlikte analım.')+
 P(f"Peygamberimiz, yıllar geçse de Hatice Annemizi hiç unutmadı. Onu hep güzel sözlerle andı, arkadaşlarına ikramlar gönderdi. Sevdiklerini ve yapılan iyiliği unutmamaya {V('vefa')} denir.")),
('ali39.jpg','Açık ahşap sandıkta renkli kurdeleli keseler; önünde gümüş bir bilezik ve eski bir anahtar',
 P(f"Aradan iki yıldan uzun bir zaman geçti. Ali artık yirmi iki yaşlarında bir gençti. Mekkeliler Peygamberimize {V('El-Emîn')} derdi; çünkü ona çok güvenirlerdi. Değerli eşyalarını korusun diye ona getirirlerdi. Onun anlattıklarına inanmayanlar bile eşyalarını ona bırakırdı.")+
 P(f"Böyle bırakılan eşyaya {V('emanet')} denir. Sandıkta neler yoktu ki: bir gümüş bilezik, eski bir anahtar, rengârenk kurdeleli {V('kese')}ler…")+
 P('Ali sandığa bakıp düşündü: <i>"Güvenilir olmak ne güzel bir şey. İnsan, kendisine güvenilince çok dikkatli oluyor."</i>')),
('ali40.jpg','Ay ışığında sessiz evler ve dağların arasına uzanan yol',
 P(f"Mekke'de Müslümanlar inançlarını rahatça yaşayamıyordu. Medine'deki Müslümanlar ise onları şehirlerine davet etti. Müslümanlar küçük gruplar hâlinde Medine'ye göç etti. Bu göçe {V('hicret')} denir.")+
 P(f"Sıra Peygamberimize geldi. Mekke'nin bazı büyükleri buna engel olmak istiyordu. Bu yüzden Peygamberimiz, yakın arkadaşı {I('Ebû Bekir')} ile birlikte sessizce yola çıktı. Gitmeden önce Ali'ye önemli bir görev verdi: Emanetler sahiplerine ulaşacaktı.")+
 P("Ali o gece Peygamberimizin evinde kaldı, onun yatağında uyudu. Böylece Peygamberimizin yola çıktığı hemen anlaşılmadı. Peygamberimiz ona, başına kötü bir şey gelmeyeceğini söylemişti. Ali ona güveniyordu. Sabah oldu, güneş doğdu. Ali iyiydi ve görevine hazırdı:")+
 D(I('Ali'),'Emanet, sahibine ulaşana kadar bende!')),
('ali41.jpg','Sabah güneşinde aralık duran yeşil bir kapı; önünde, sepetin içinde iki kurdeleli kese ve gümüş bir bilezik',
 P(f"Ali kapı kapı dolaşmaya başladı. İlk kapıyı yaşlı bir teyze açtı.")+
 D(A('Yaşlı teyze'),'Onun Medine’ye gittiğini duydum. Bileziğim ne olacak diye düşünüyordum.')+
 D(I('Ali'),'Bileziğiniz burada teyzeciğim. Peygamberimiz onu size ulaştırmamı istedi.')+
 P("Sonraki kapıyı açan adam, kesesini görünce şaşırdı.")+
 D(I('Komşu adam'),'Ben ona hiç iyi davranmadım. Yine de kesemi geri mi gönderdi?')+
 D(I('Ali'),f"Evet. Bu sizin {V('hak')}kınız.")+
 P("Adam keseyi aldı, biraz düşündü. Sonra yumuşak bir sesle \"Teşekkür ederim\" dedi.")),
('ali42.jpg','Kandil ışığında açık sandıkta kalan son kese; kurdelesi kırmızı',
 P("Akşam olunca sandıkta tek bir kese kaldı: kırmızı kurdeleli olan. Ali kapıyı çaldı ama evde kimse yoktu. Çok yorulmuştu. Sevdiklerini özlüyor, bir an önce yola çıkmak istiyordu.")+
 D(I('Yan komşu'),'Keseyi kapının önüne bırak, git. Nasıl olsa bulur.')+
 D(I('Ali'),f"Teşekkür ederim ama {V('söz')} verdim, kendi elimle teslim edeceğim. Şimdi dinleneyim, yarın yine gelirim.")+
 P("Ali o gece güzelce dinlendi. Ertesi gün yine geldi. Kapı bu kez açıldı! Kesenin sahibi yolculuktan yeni dönmüştü.")+
 D(I('Kesenin sahibi'),'Demek benim için beklediniz!')+
 P(f"Ali gülümsedi. Üç gün içinde bütün emanetler sahiplerine ulaşmıştı. Sandık bomboştu; Ali'nin içi ise {V('huzur')} doluydu.")),
('ali43.jpg',"Gün doğarken hurma ağaçları, kerpiç evler ve Kubâ'ya gelen yol",
 P(f"Artık yola çıkma zamanıydı. Ali, yanındakilerle birlikte günlerce yol aldı. Dağlar, kumlar, yıldızlı geceler geçti. Sonunda uzakta hurma ağaçlarını gördü. Burası Medine'nin yanındaki {V('Kubâ')} köyüydü.")+
 P(f"{PEY} oradaydı! Ali ona kavuştu. Yorgunluğunu unuttu, içi sevinçle doldu. Verdiği sözü tutmuş, bütün emanetleri sahiplerine ulaştırmıştı.")+
 P('O gece Ali şunu düşündü: <i>"Babamı da Hatice Annemizi de hep sevgiyle anacağım. Verdiğim sözü de tuttum. İşte <span class="c-vurgu">vefa</span> bu!"</i>')),
]
kh=''
for img,alt,t in kart:
    kh+=f'''        <div class="story-card">
            <div class="story-img-box"><img src="{img}" class="story-img" alt="{alt}" loading="lazy"></div>
            <div class="story-text-box">
{t}            </div>
        </div>

'''
a=s.index('        <div class="story-card">'); b=s.index('        <div class="ebeveyn-box">'); s=s[:a]+kh+s[b:]
s=re.sub(r'<img src="ali33.jpg" alt="[^"]*"','<img src="ali39.jpg" alt="Açık ahşap sandıkta renkli kurdeleli keseler"',s,count=1)
s=s.replace('VADİDEKİ PAYLAŞMA</div>','EMANETLERİN BEKÇİSİ</div>').replace('Paylaşmak ve sabretmek: Birlikte olursak zorluk hafifler','Vefa ve emanet: Sevdiklerini ve sözünü unutmamak')
eb='''        <div class="ebeveyn-box">
            <h2>🌱 Evde Konuşalım</h2>
            <ul>
                <li>Ali babasını özleyince bunu annesine söyledi; birlikte oturup onu andılar. Sen birini özlediğinde ne yapmak istersin?</li>
                <li>Arkadaşın sana en sevdiği oyuncağını emanet etse onu nasıl korursun?</li>
                <li>Ali söz verdiği için ertesi gün yine gitti. Sana verilen bir söz tutulduğunda ne hissedersin? Tutulmadığında?</li>
                <li>Anne-babalara not (emanet): Kur'an'da şöyle buyrulur: <b>"Allah, size, emanetleri mutlaka ehline vermenizi (…) emrediyor."</b> (Nisâ, 58) Çocuk güvenilir olmayı küçük, yaşına uygun sorumluluklarla öğrenir. Bir şey kaybolur ya da unutulursa utandırmadan "Bunu nasıl düzeltebiliriz?" diye birlikte düşünmek yeter. Ali bu görevi yaptığında yetişkin bir gençti; çocuğunuza hatırlatabilirsiniz: "Tanımadığımız birinin kapısına yalnız gitmeyiz, yanımızda bir büyüğümüz olur."</li>
                <li>Anne-babalara not (kayıp): Kitabın başında iki vefat anlatılıyor. Çocuğunuz ölümü sorarsa "uyudu" ya da "uzağa gitti" demek yerine kısa ve doğru sözler kullanın: "Öldü; bedeni artık çalışmıyor. Biz buradayız, yanındayız." Yakın zamanda kayıp yaşadıysanız ve çocuğun üzüntüsü günlük hayatını uzun süre zorlaştırıyorsa bir uzmandan destek alın.</li>
                <li>Bu hafta ailece, uzun zamandır görüşmediğimiz bir sevdiğimizi arayalım ya da ona bir resim yapalım.</li>
            </ul>
            <p style="font-size:1rem; margin-bottom:0;">Bu kitabın değeri: <b>Vefa ve emanet</b> (sevdiklerini, iyiliği ve verdiği sözü unutmamak).</p>
        </div>

        <div class="teaser-box">
            <i class="fas fa-book-open" style="font-size:3rem; margin-bottom:20px; color:#fbbf24;"></i>
            <h2>8. KİTAP GELİYOR!</h2>
            <h1 style="color:#fbbf24;">"KARDEŞLER ŞEHRİ"</h1>
            <p style="font-size:1.2rem; line-height:1.6;">
                Mekke'den gelenlerin çoğu evini, eşyasını geride bırakmıştı. Medineliler onlara kapılarını açtı; Peygamberimiz onları birbirine kardeş yaptı. Hep birlikte yeni bir hayat kuracaklar:<br>
                <span style="background:white; color:#7c3aed; padding:0 5px; font-weight:bold;">"Hoş geldin kardeşim!"</span><br>
                Macera devam ediyor!
            </p>
            <a class="onceki" href="ben-ali-6.html">← 6. Kitap: Vadideki Paylaşma</a>
        </div>

        <p class="kaynak">Kaynaklar: Buhârî, Menâkıbü'l-ensâr 20 (no. 3818) (Peygamberimizin Hz. Hatice'yi sıkça anması ve dostlarına ikram göndermesi) · Buhârî, Menâkıbü'l-ensâr 45 (no. 3905) (hicret izni ve Hz. Ebû Bekir'le yolculuk) · İbn Hişâm, <i>es-Sîre</i> (Mekkelilerin emanetlerini Peygamberimize bırakması; Ali'nin o gece Peygamberimizin yatağında kalması ve ona zarar gelmeyeceği güvencesi; Ali'nin üç gün Mekke'de kalıp emanetleri sahiplerine vermesi ve Kubâ'da Peygamberimize yetişmesi) · Nisâ 4/58 (Diyanet İşleri Meali [Yeni]) · TDV İslâm Ansiklopedisi, "Ali", "Senetü'l-hüzn", "Hicret", "Fâtıma bint Esed". Ebû Tâlib ve Hz. Hatice nübüvvetin 10. yılında (620) vefat etmiş, hicret ise 622'de gerçekleşmiştir. Olaylar kaynaklara dayanır; Ali'nin duygu ve düşünceleri, annesiyle konuşması, sandık ve içindeki eşyalar, kapı kapı dolaşması ve ertesi gün yeniden gitmesi, kapıdaki kişiler (yaşlı teyze, komşular, kesenin sahibi) ve bütün karşılıklı konuşmalar çocuklar için kurgulanmıştır.</p>
'''
a=s.index('        <div class="ebeveyn-box">'); b=s.index('    </div>\n\n<script id="bo-siteye-don">') if '    </div>\n\n<script id="bo-siteye-don">' in s else s.rindex('    </div>',0,s.index('<script id="bo-siteye-don">'))
s=s[:a]+eb+'\n'+s[b:]
k=re.search(r'<div class="cover-subtitle">.*?</div>\n        </div>\n',s)
s=s[:k.end()]+'''
        <p style="font-size:.95rem; line-height:1.5; color:#3f6212; background:#fff; border:2px dashed #bef264; border-radius:16px; padding:12px 16px; margin:-15px 0 30px;"><b>Anne-babalara:</b> İlk sayfada iki vefat anlatılıyor. Kitabı önce kendiniz okumak isteyebilirsiniz; sondaki "kayıp" notu size yardımcı olur.</p>
'''+s[k.end():]
open('ben-ali-7.html','w',encoding='utf-8').write(s)
