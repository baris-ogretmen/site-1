# Ben Ali 8 sayfasını ben-ali-7.html kalıbından üretir. Kullanım (site-1 içinde): python3 _gelistirme/benali8/sayfa.py && python3 _gelistirme/benali4/sozluk.py
import re
s=open('ben-ali-7.html',encoding='utf-8').read()
for a,b in [('Ben Ali 7 - Emanetlerin Bekçisi','Ben Ali 8 - Kardeşler Şehri'),('ben-ali-7.html','ben-ali-8.html'),('BEN ALİ 7','BEN ALİ 8'),
 ('#f7fee7','#eef2ff'),('#4d7c0f','#4338ca'),('rgba(77, 124, 15','rgba(67, 56, 202'),('#3f6212, #65a30d','#312e81, #4f46e5')]:
    assert a in s,a; s=s.replace(a,b)
# kitap 7'nin başındaki kayıp uyarısı bu kitapta yok
s=re.sub(r'\n        <p style="font-size:\.95rem; line-height:1\.5; color:#3f6212;[^\n]*</p>\n','\n',s,count=1)
assert 'İlk sayfada iki vefat' not in s
I=lambda t:f'<span class="c-isim">{t}</span>'
K=lambda t:f'<span class="c-kutsal">{t}</span>'
A=lambda t:f'<span class="c-anne">{t}</span>'
V=lambda t:f'<span class="c-vurgu">{t}</span>'
P=lambda t:f'                <p class="p-text">{t}</p>\n'
D=lambda k,t:f'                <span class="diyalog">{k}: "{t}"</span>\n'
PEY=K('Peygamberimiz (s.a.v)')
kart=[
('ali44.jpg',"Hurma ağaçları arasında düz damlı evler ve şehre giden yol",
 P(f"{I('Ali')} artık yirmi iki yaşında, güçlü bir gençti. Kubâ'da bir iki gece dinlendi. Uzun yoldan ayakları çok yorulmuştu; şimdi rahatlamıştı. Sonra {PEY} Medine'ye doğru yola çıktı. Ali de Medine'ye geldi.")+
 P(f"Medine'de herkes çok sevinçliydi! Büyükler evlerin {V('dam')}larına çıktı. Çocuklar sokaklarda koşuşup sevinçle sesleniyordu: \"{V('Yâ Resûlallah')}!\"")+
 D(I('Ali'),'Ne güzel bir karşılama! Burası sevgi dolu bir şehir.')),
('ali45.jpg',"Yarısı örülmüş kerpiç duvar, hurma gövdesinden direkler, kerpiç yığını, tahta kalıp ve hasır zembil",
 P(f"Peygamberimizin devesi, hurmaların kurutulduğu bir arsada durdu ve dizlerini kırıp yere oturdu. Bu arsa iki {V('yetim')} kardeşindi. Çocuklar arsayı hediye etmek istedi. Peygamberimiz onlara teşekkür etti ama arsayı parasını ödeyerek satın aldı. Böylece iki kardeşin hakkı korundu.")+
 P(f"Burada bir {V('mescid')} yapılacaktı. Herkes {V('kerpiç')} taşıdı; Peygamberimiz de onlarla birlikte taşıdı. Direkler hurma ağacının gövdesinden, dam hurma dallarındandı.")+
 D(I('Ali'),'Bir kerpiç de benden! Hep birlikte yapınca iş ne çabuk ilerliyor.')),
('ali46.jpg',"Ardına kadar açık bir kapı; önünde su testisi ve bir tabak hurma",
 P(f"Mekke'den gelenlerin çoğu evini, eşyasını geride bırakmıştı. Bazılarının kalacak yeri ya da işi yoktu; Mekke'yi özlüyorlardı. Göç eden bu Müslümanlara {V('Muhacir')} denir.")+
 P(f"Medineli Müslümanlar ise onlara kapılarını açtı. Yemeklerini, evlerini paylaştılar. Onlara da {V('Ensâr')}, yani \"yardım edenler\" denir.")+
 D(A('Annesi Fâtıma'),'Bu şehirde kimseyi tanımıyorduk ama herkes bize gülümsüyor.')+
 D(I('Ali'),'Evet anneciğim. Ben de Mekke’yi, evimizi özlüyorum. Yeni bir yerde insan biraz çekiniyor. Ama bak, burada kapılar bize açık.')),
('ali47.jpg',"Hasırın üstünde yan yana ikişer kâse; duvarın dibinde çift çift sandaletler",
 P(f"Bir gün Peygamberimiz, Mekke'den gelenleri ve Medinelileri {I('Enes')} adında bir çocuğun ailesinin evinde topladı. Enes o zaman on yaşlarındaydı. Peygamberimiz, Mekke'den gelen pek çok Müslümanı bir Medineli Müslümanla kardeş yaptı. Buna {V('kardeşleştirme')} denir.")+
 P("Kardeş olanlar birbirine yardım edecek, birbirinin sevincini ve üzüntüsünü paylaşacaktı.")+
 D(I('Medineli bir genç'),'Hoş geldin kardeşim! Evimin kapısı sana hep açık.')+
 D(I('Mekkeli bir genç'),'Allah razı olsun kardeşim. Ben de elimden gelen her işte yanındayım.')),
('ali48.jpg',"Çarşıda bir tezgâh: peynir kalıpları, yağ testisi, terazi ve renkli kumaş topları",
 P(f"Mekkeli {I('Abdurrahman')}, Medineli {I("Sa'd")} ile kardeş olmuştu. Sa'd ona malının yarısını vermek istedi.")+
 P(f"Abdurrahman teşekkür etti ve şöyle dedi: \"Allah ailene ve malına {V('bereket')} versin. Sen bana {V('çarşı')}nın yolunu göster.\" Abdurrahman çarşıda ticaret yaptı: bir şeyler alıp sattı. Kısa zamanda kendi emeğiyle biraz peynir ve yağ kazandı.")+
 P(f"Ali bunu duyunca düşündü: <i>\"Sa'd paylaşmayı, Abdurrahman da kendi {V('emeğ')}iyle çalışmayı seçti. İkisi de çok güzel davrandı.\"</i>")),
('ali49.jpg',"Akşam Medine: sade mescid, ışıklı pencereler, hurma ağaçları ve hilal",
 P(f"{V('Siyer')} kitaplarında, Peygamberimizin Ali'yi de kendisine kardeş seçtiği anlatılır. Ali buna çok sevinmişti.")+
 P("Akşam olunca Medine'nin evlerinde birer birer ışıklar yandı. Ali annesinin yanına oturdu.")+
 D(A('Annesi Fâtıma'),'Bu şehirde ne çok kardeşimiz oldu, değil mi oğlum?')+
 D(I('Ali'),'Evet anneciğim. Kardeş olmak için aynı evde doğmak gerekmiyormuş. Birbirimizi sevip yardımlaşınca kardeş oluyoruz.')+
 P(f'Ali gülümsedi ve içinden şöyle dedi: <i>"Burası gerçekten <span class="c-vurgu">Kardeşler Şehri</span>!"</i>')),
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
s=re.sub(r'<img src="ali39.jpg" alt="[^"]*"','<img src="ali46.jpg" alt="Ardına kadar açık bir kapı; önünde su testisi ve bir tabak hurma"',s,count=1)
s=s.replace('EMANETLERİN BEKÇİSİ</div>','KARDEŞLER ŞEHRİ</div>').replace('Vefa ve emanet: Sevdiklerini ve sözünü unutmamak','Kardeşlik: Yeni geleni sevgiyle karşılamak')
eb='''        <div class="ebeveyn-box">
            <h2>🌱 Evde Konuşalım</h2>
            <ul>
                <li>Medineliler yeni gelenlere "Hoş geldin kardeşim!" dedi. Sınıfına ya da mahallene yeni biri gelse onu nasıl karşılarsın?</li>
                <li>Sa'd paylaşmayı, Abdurrahman kendi emeğiyle çalışmayı seçti. Sen bir arkadaşına nasıl yardım edebilirsin? Bir işi kendin başarınca ne hissediyorsun?</li>
                <li>Mescidi herkes birlikte yaptı. Evde hep birlikte yapabileceğimiz küçük bir iş ne olabilir?</li>
                <li>Anne-babalara not (kardeşlik): Kur'an'da <b>"Mü'minler ancak kardeştirler. (…)"</b> buyrulur (Hucurât, 10). Çocuk için kardeşlik somut davranışlarla anlam kazanır: yeni gelene yer açmak, onu oyuna katmak, adını öğrenmek. Paylaşmak zorlamayla değil, gönülden ve adil olunca güzeldir; çocuğun kendine ait, paylaşmak istemediği birkaç eşyası olması da doğaldır. Hikâyedeki iki kardeşin ikisi de güzel davrandı: biri yardım teklif etti, öbürü teşekkür edip kendi emeğiyle çalıştı. Hikâyedeki "kapı açmak" bir gönül açıklığıdır; evde kapıyı her zaman bir büyük açar, çocuk yalnızken tanımadığı birine kapıyı açmaz.</li>
                <li>Anne-babalara not (yeni bir yer): Taşınma ya da okul değiştirme yaşayan çocuklar için ilk günler zor olabilir. "Ali ve annesi de yeni bir şehre geldi; önce tedirgin oldular, sonra dost buldular" diyerek konuşabilir, çocuğun duygusunu dinleyebilirsiniz. Sınıfa başka bir şehirden ya da ülkeden yeni gelen arkadaşlar da Muhacirler gibi evini özlüyor olabilir; çocuğunuzla onun adını öğrenmeyi, onu oyuna katmayı konuşabilirsiniz.</li>
                <li>Anne-babalara not (yetim): Hikâyede "yetim" kelimesi geçiyor. Anne ya da babasını kaybetmiş bir çocuk için bu kelime hassas olabilir. Peygamberimizin de babası o doğmadan önce ölmüştü; o, yetimleri çok sever ve korurdu. Çocuğun sorularını sakin ve açık bir dille cevaplayabilirsiniz.</li>
                <li>Bu hafta ailece, bir komşumuza ya da mahallemize yeni taşınan bir aileye birlikte küçük bir ikram götürelim.</li>
            </ul>
            <p style="font-size:1rem; margin-bottom:0;">Bu kitabın değeri: <b>Kardeşlik</b> (yeni geleni sevgiyle karşılamak, yardımlaşmak, emeğe saygı duymak).</p>
        </div>

        <div class="teaser-box">
            <i class="fas fa-book-open" style="font-size:3rem; margin-bottom:20px; color:#fbbf24;"></i>
            <h2>9. KİTAP GELİYOR!</h2>
            <h1 style="color:#fbbf24;">"MEDİNE'DE İLK EZAN"</h1>
            <p style="font-size:1.2rem; line-height:1.6;">
                Mescid hazırdı. Ama namaz vakti geldiğinde herkese nasıl haber verilecekti? Herkes bir fikir söyledi. Peki sonunda ne oldu? Gür sesli bir arkadaşımızla tanışmaya hazır mısın?<br>
                <span style="background:white; color:#7c3aed; padding:0 5px; font-weight:bold;">"Haydi namaza!"</span><br>
                Macera devam ediyor!
            </p>
            <a class="onceki" href="ben-ali-7.html">← 7. Kitap: Emanetlerin Bekçisi</a>
        </div>

        <p class="kaynak">Kaynaklar: Müslim, Zühd 75 (no. 2009) (Medinelilerin sevinçle karşılaması; büyüklerin damlara çıkması, çocukların sokaklarda "Yâ Resûlallah" diye seslenmesi) · Buhârî, Menâkıbü'l-ensâr 46 (no. 3925) (Medinelilerin hiçbir şeye bu kadar sevinmediği) · Buhârî, Menâkıbü'l-ensâr 45 (no. 3906) (devenin çöktüğü arsanın iki yetime ait olması, hediye yerine satın alınması, mescidin yapımı ve Peygamberimizin kerpiç taşıması) · Buhârî, Salât 62 (no. 446) (mescidin kerpiçten, direklerinin hurma gövdesinden, damının hurma dallarından olması) · Buhârî, Kefâlet 2 (no. 2294); Müslim, Fedâilü's-sahâbe 204 (no. 2529) (Mekkelilerle Medinelilerin Enes'in evinde kardeş yapılması) · Buhârî, Büyû' 1 (no. 2048); Menâkıbü'l-ensâr 3 (no. 3780) (Sa'd b. Rebî' ve Abdurrahman b. Avf) · Hucurât 49/10 (Diyanet İşleri Meali) · İbn Hişâm, <i>es-Sîre</i> (Ali'nin Kubâ'ya gelişi ve orada bir iki gece kalması; Peygamberimizin Ali'yi kendine kardeş seçmesi) · TDV İslâm Ansiklopedisi, "Muâhât", "Mescid-i Nebevî", "Ensar", "Muhâcir", "Ali", "Fâtıma bint Esed". Olaylar kaynaklara dayanır; Ali'nin duygu ve düşünceleri, kerpiç taşırken ve annesiyle konuşması, Medineli ve Mekkeli gençlerin sözleri çocuklar için kurgulanmıştır.</p>
'''
a=s.index('        <div class="ebeveyn-box">'); b=s.rindex('    </div>',0,s.index('<script id="bo-siteye-don">'))
s=s[:a]+eb+'\n'+s[b:]
open('ben-ali-8.html','w',encoding='utf-8').write(s)
print('ben-ali-8.html yazıldı')
