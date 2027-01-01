# Ben Ali 9 sayfasını ben-ali-8.html kalıbından üretir. Kullanım (site-1 içinde): python3 _gelistirme/benali9/sayfa.py && python3 _gelistirme/benali4/sozluk.py
import re
s=open('ben-ali-8.html',encoding='utf-8').read()
s=re.sub(r'\n\s*<a class="onceki" href="ben-ali-9.html">[^\n]*','',s)
for a,b in [('Ben Ali 8 - Kardeşler Şehri',"Ben Ali 9 - Medine'de İlk Ezan"),('ben-ali-8.html','ben-ali-9.html'),('BEN ALİ 8','BEN ALİ 9'),
 ('#eef2ff','#f0fdfa'),('#4338ca','#0f766e'),('rgba(67, 56, 202','rgba(15, 118, 110'),('#312e81, #4f46e5','#134e4a, #0f766e'),('#a5b4fc','#5eead4')]:
    assert a in s,a; s=s.replace(a,b)
I=lambda t:f'<span class="c-isim">{t}</span>'
K=lambda t:f'<span class="c-kutsal">{t}</span>'
A=lambda t:f'<span class="c-anne">{t}</span>'
V=lambda t:f'<span class="c-vurgu">{t}</span>'
P=lambda t:f'                <p class="p-text">{t}</p>\n'
D=lambda k,t:f'                <span class="diyalog">{k}: "{t}"</span>\n'
PEY=K('Peygamberimiz (s.a.v)')
kart=[
('ali50.jpg',"Gündüz Medine'de sade kerpiç mescid, hurma ağaçları ve yerde uzayan gölgeler",
 P(f"{I('Ali')} yirmi iki yaşlarında bir gençti. Onun da {V('kerpiç')} taşıdığı {V('mescid')} artık bitmişti. Mekke'den gelenler ile Medineliler burada yan yana, kardeşçe namaz kılıyordu.")+
 P(f"Ama küçük bir sorun vardı. O zamanlar evlerde bugünkü gibi saatler yoktu. Herkes namaz {V('vaktini')} gölgelere bakarak tahmin ediyordu. Bu yüzden kimi çok erken geliyor, kimi geç kalıyordu.")+
 D(I('Medineli bir komşu'),'Ali kardeşim, hurma ağaçlarını suluyordum. Namaz vaktini fark etmemişim!')+
 D(I('Ali'),'Keşke hepimize aynı anda haber veren bir şey olsa.')),
('ali51.jpg',"Hasırın üstünde bir çan, bir boynuz boru ve bir bayrak; yanda küçük bir ateş",
 P(f"{PEY} Müslümanlarla birlikte bir çözüm aradı. Herkes fikrini söyledi. Buna {V('istişare')} denir.")+
 P("Biri \"Bayrak dikelim\" dedi. Biri \"Ateş yakalım\" dedi. Biri \"Boru üfleyelim\", bir başkası \"Çan çalalım\" dedi.")+
 P("Çan da boru da başka dinlerden insanların ibadet çağrısıydı. Müslümanlar kendilerine ait bir çağrı arıyordu.")+
 P(f"Ali dinlerken düşündü: <i>\"Herkesin fikri dinleniyor. Birlikte düşünmek ne güzel!\"</i>")),
('ali52.jpg',"Mescidin açık kapısından sokağa uzanan güneşli yol",
 P(f"{I('Ömer')} de bir fikir söyledi: \"Namaza çağıracak birini göndersek olmaz mı?\"")+
 P(f"Bu fikir güzeldi. {PEY} {I('Bilâl')}'e seslendi: \"Kalk Bilâl, namaz için seslen!\"")+
 P(f"Bilâl'in ailesi {V('Habeşistan')}'dan gelmişti. Ali'nin ağabeyi {I('Cafer')} de o sırada Habeşistan'daydı. Bilâl, Mekke'de zor günler geçirmiş, {V('kölelikten')} kurtulup özgür olmuştu. Sesi çok güzel ve gürdü.")+
 D(I('Ali'),'Bilâl seslenince herkes duyar. Peki, hangi sözlerle çağıracak?')),
('ali53.jpg',"Gece: açık bir pencere, yıldızlar, hilal ve pencerenin yanında bir minder ile kandil",
 P(f"Medineli {I('Abdullah')} bu işi çok düşünüyordu. Bir gece uyudu ve bir rüya gördü. Rüyasında biri ona çok güzel sözler öğretti.")+
 P(f"Abdullah sabah olunca {K('Peygamberimizin (s.a.v)')} yanına gitti ve rüyasını anlattı. Peygamberimiz bunun, Allah'ın izniyle doğru bir rüya olduğunu söyledi.")+
 P("Sonra Abdullah'a şöyle dedi: \"Bu sözleri Bilâl'e öğret, o okusun. Çünkü onun sesi senin sesinden daha gür.\"")+
 P("Abdullah, Bilâl'in yanında durdu, sözleri ona tek tek söyledi. Biri öğretti, biri okudu: güzel bir iş, iki kişiyle tamamlandı.")),
('ali54.jpg',"Gün doğarken Medine: mescid, düz damlı evler, hurma ağaçları ve havaya yayılan altın renkli halkalar",
 P(f"Ve Medine'de ilk {V('ezan')} okundu! Bilâl'in güzel sesi evlere, bahçelere, hurmalıklara yayıldı. Ezanın bazı sözlerinin anlamı şöyledir:")+
 P('<b style="display:block; text-align:center; background:#f0fdfa; border:2px dashed #14b8a6; border-radius:16px; padding:14px 10px; color:#0f766e; line-height:1.8;">"Allah en büyüktür!<br>Haydi namaza! Haydi kurtuluşa!"</b>')+
 P(f"{I('Ömer')} bu sesi evinden duydu. Aceleyle mescide geldi ve \"Ona gösterilenin aynısını ben de rüyamda gördüm!\" dedi. Peygamberimiz, \"Allah'a hamdolsun\" dedi.")+
 D(I('Ali'),'Ne güzel! Hepimiz aynı anda haber alıyoruz. Artık vakti birlikte öğreneceğiz.')),
('ali55.jpg',"Sabaha karşı: yüksek bir evin damı, ufukta açılan ışık ve son yıldızlar",
 P(f"Mescidin yakınında yüksek bir ev vardı. Medineli bir kadının eviydi. {I('Bilâl')} sabah ezanını bu evin damında okurdu. Gün doğmadan gelir, oturur ve {V('ufka')} bakardı. Gökyüzünde ilk ışık görününce ezanı okurdu.")+
 P("Ali ile annesi bu güzel sesle uyandı.")+
 D(A('Annesi Fâtıma'),'Oğlum, Bilâl yine tam vaktinde. Bizim için ne kadar sabırla bekliyor.')+
 D(I('Ali'),"Evet anneciğim. Peygamberimiz, ezanı duyunca müezzinin sözlerini tekrar etmemizi söyledi. Haydi, birlikte söyleyelim.")+
 P('Ali ezanın sözlerini usulca tekrar etti. Kapılar birer birer açıldı, komşular gülümseyerek selamlaştı ve birlikte mescide yürüdü.')+
 P('Ali\'nin aklına çocukluğu geldi. Küçükken babasıyla Peygamberimizin kapısına gelmiş, kapıya "Tak, tak, tak" diye vurmuştu. O gün bir kapı sevgiyle açılmıştı. Ali gülümsedi ve düşündü: <i>"Bu sabah bütün kapılar birlikte açıldı!"</i>')),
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
s,n=re.subn(r'<img src="ali46.jpg" alt="[^"]*"','<img src="ali54.jpg" alt="Gün doğarken Medine: mescid, düz damlı evler ve hurma ağaçları"',s,count=1); assert n==1
for a,b in [('KARDEŞLER ŞEHRİ</div>',"MEDİNE'DE İLK EZAN</div>"),('Kardeşlik: Yeni geleni sevgiyle karşılamak','Birlik: Birlikte düşünmek ve vakte saygı')]:
    assert a in s,a; s=s.replace(a,b)
eb='''        <div class="ebeveyn-box">
            <h2>🌱 Evde Konuşalım</h2>
            <ul>
                <li>Medine'de herkes fikrini söyledi ve herkes dinlendi. Ailece birlikte karar verebileceğimiz bir şey ne olabilir?</li>
                <li>Abdullah sözleri öğretti, Bilâl okudu. Senin iyi yaptığın bir iş ne? Birlikte yapınca daha güzel olan bir iş biliyor musun?</li>
                <li>Saat olmasaydı sabahı, öğleni, akşamı nasıl anlardın? Yarın bir çubuğu toprağa dikip gölgesine sabah, öğle ve akşam birlikte bakalım. (Güneşe doğrudan bakmıyoruz, gözümüze zarar verir.)</li>
                <li>Anne-babalara not (ezan): Ezanın sözleri ve anlamı şöyledir: <b>Allâhu ekber</b> (Allah en büyüktür) · <b>Eşhedü en lâ ilâhe illallah</b> (Şahitlik ederim ki Allah'tan başka ilah yoktur) · <b>Eşhedü enne Muhammeden Resûlullah</b> (Şahitlik ederim ki Muhammed Allah'ın elçisidir) · <b>Hayye ale's-salâh</b> (Haydi namaza) · <b>Hayye ale'l-felâh</b> (Haydi kurtuluşa) · <b>Allâhu ekber</b> · <b>Lâ ilâhe illallah</b> (Allah'tan başka ilah yoktur). Baştaki Allâhu ekber dört, sondaki Lâ ilâhe illallah bir, diğerleri ikişer kez söylenir. Sabah ezanında <b>es-Salâtü hayrun mine'n-nevm</b> (Namaz uykudan hayırlıdır) da söylenir. Ezan okunurken birlikte durup dinlemek ve sözleri tekrar etmek güzel bir aile alışkanlığı olabilir; çocuk oyundaysa bunu baskıya değil, kısa ve sıcak bir ana çevirmek yeterlidir. Küçük çocuğun sabah ezanına uyanması beklenmez; uykusu önemlidir. Ezanı gündüz birlikte dinleyebilirsiniz.</li>
                <li>Anne-babalara not (vakit): Kur'an'da <b>"(…) Çünkü namaz, mü'minlere belirli vakitlere bağlı olarak farz kılınmıştır."</b> buyrulur (Nisâ, 103). Küçük çocuk saati henüz okuyamaz; günü "kahvaltıdan sonra", "ezan okununca" gibi değişmeyen işaretlerle tanır. Bu işaretler günün sırasını anlamasına yardımcı olabilir.</li>
                <li>Anne-babalara not (rüya): Hikâyedeki rüyanın doğru olduğunu Peygamberimiz bildirdi. Bizim rüyalarımız ise dinî bir hüküm koymaz. Çocuğunuz korkutucu bir rüya gördüyse yanında olun, dinleyin ve "Uyandın, yanındayım" diyerek rahatlatın.</li>
                <li>Anne-babalara not (kölelik): Hikâyede "köle" kelimesi geçiyor. Çocuk sorarsa kısaca "Eskiden bazı insanlar haksızlıkla özgürlüğünden yoksun bırakılırdı. Ebû Bekir, Bilâl'in özgür olmasını sağladı" diyebilirsiniz. Bilâl'in Medine'nin sesi olması, insanın değerinin rengine ya da geldiği yere bağlı olmadığını konuşmak için güzel bir örnektir.</li>
            </ul>
            <p style="font-size:1rem; margin-bottom:0;">Bu kitabın değeri: <b>Birlik</b> (birlikte düşünmek, herkesin fikrini dinlemek, vakte saygı duymak).</p>
        </div>

        <div class="teaser-box">
            <i class="fas fa-book-open" style="font-size:3rem; margin-bottom:20px; color:#fbbf24;"></i>
            <h2>10. KİTAP GELİYOR!</h2>
            <h1 style="color:#fbbf24;">"SADE BİR YUVA"</h1>
            <p style="font-size:1.2rem; line-height:1.6;">
                Ali artık kendi yuvasını kuruyor. Evin eşyası az, işi çok! Peki bu küçük evi ne güzelleştirecek?<br>
                <span style="background:white; color:#7c3aed; padding:0 5px; font-weight:bold;">"İşleri birlikte yapalım!"</span><br>
                Macera devam ediyor!
            </p>
            <a class="onceki" href="ben-ali-8.html">← 8. Kitap: Kardeşler Şehri</a>
        </div>

        <p class="kaynak">Kaynaklar: Buhârî, Ezân 1 (no. 604); Müslim, Salât 1 (no. 377) (Müslümanların namaz vaktini gözeterek toplanması; çan ve boru fikirleri; Ömer'in önerisi; "Kalk Bilâl, namaz için seslen") · Buhârî, Ezân 1 (no. 603) (ateş ve çan fikirleri) · Ebû Dâvûd, Salât 27 (no. 498) (bayrak fikri) · Ebû Dâvûd, Salât 28 (no. 499); Tirmizî, Salât 25 (no. 189) (Abdullah b. Zeyd'in rüyası; Bilâl'in sesinin daha gür olması; Ömer'in sesi duyup gelmesi) · Ebû Dâvûd, Salât 33 (no. 519) (Neccâroğullarından bir kadının evinin damında sabah ezanı; Bilâl'in seher vaktinde oturup beklemesi) · Buhârî, Ezân 7 (no. 611) (müezzinin sözlerini tekrar etmek) · Buhârî, Fedâilü ashâbi'n-nebî 23 (no. 3754) (Ebû Bekir'in Bilâl'i özgürlüğüne kavuşturması) · Nisâ 4/103 (Diyanet İşleri Meali) · TDV İslâm Ansiklopedisi, "Ezan", "Bilâl-i Habeşî", "Abdullah b. Zeyd b. Sa'lebe", "Mescid-i Nebevî". Olaylar kaynaklara dayanır; Ali'nin duygu ve düşünceleri, komşusu ve annesiyle konuşmaları çocuklar için kurgulanmıştır.</p>
'''
a=s.index('        <div class="ebeveyn-box">'); b=s.rindex('    </div>',0,s.index('<script id="bo-siteye-don">'))
s=s[:a]+eb+'\n'+s[b:]
open('ben-ali-9.html','w',encoding='utf-8').write(s)
print('ben-ali-9.html yazıldı')
