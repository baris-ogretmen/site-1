import html,datetime,urllib.parse,json,os
G=[('okul-oncesi','🧸','Okul öncesi','10–15 dakika','''Karne sevinci|Bu dönem en sevdiğin üç şeyi resimle. Büyüğün altına senin söylediklerini yazsın.
Yastık parkuru|Yastıklardan yol yap: birinin üstünden geç, birinin yanından dolaş, birinin altına saklan.
Çorap eşleştirme|Temiz çorapları yere yay, eşlerini bul. Hangi renkten çok, hangisinden az var?
Ses avı|Gözlerini kapat, bir dakika dinle. Kaç farklı ses duydun? Taklit et.
Ben robotum|Büyüğün komut versin: ileri, geri, sola dön, sağa dön. Sonra komutları sen ver.
Hamurla sayı–nesne|Oyun hamurundan 5 küçük, 3 büyük top yap. Hangisi çok, hangisi az?
Gölge oyunu|Karanlık odada el fenerinin önünde ellerinle hayvan gölgeleri yap.
Kuşlara ikram|Büyüğünle bir kapağa bulgur koyup pencere önüne bırak. Gelen kuşları izle.
Sıraya diz|Beş kaşığı ya da oyuncağı kısadan uzuna diz. Şimdi tersini yap.
Hikâyenin sonu|Sevdiğin bir kitabı dinle, sonunu değiştirip yeniden anlat.
Yüzer mi, batar mı?|Bir kap suya kaşık, mantar, oyuncak bırak. Önce tahmin et. Büyüğün yanında olsun.
Yaprak baskısı|Dışarıdan yere düşmüş yaprak topla, altına koyup üstünden boya kalemiyle geç.
Ritim tut|Tencere ve tahta kaşıkla kısa bir ritim çal, ailen tekrar etsin. Sonra yer değiştirin.
Örüntü sofrası|Çatal–kaşık–çatal–kaşık diye diz. Sırada ne var? Kendi örüntünü kur.
Teşekkür resmi|Sana iyilik yapan birine resim çiz ve elinle ver.
Çantam hazır|Çantanı büyüğünle hazırla. Okulda en çok neyi özledin, anlat.''',
[('Minik Kâşifler','minik kasiflerr.html'),('Kodcuk','kodcuk.html'),('Melodi Akademisi','melodi akademisi.html'),('Dev Taşlar (satranç)','satranc-ogren.html'),('Blokiko','blokiko/')]),
('1-2','✏️','1–2. sınıf','15–20 dakika','''Dönemimin üç yıldızı|Bu dönem öğrendiğin üç şeyi yaz ya da çiz. Birini ailene öğret.
Evin haritası|Odanın kuş bakışı planını çiz. Yatağın, kapın, pencerenin yerini göster.
Market listesi|Alışveriş listesini sen yaz. Heceleyerek yavaş yavaş yaz, bitince oku.
Mutfak saati|Bugün kahvaltı, öğle ve akşam yemeğinin saatini analog saatte çiz.
Kelime avı|Evde “k” ile başlayan 10 eşya bul ve yaz. Hangisi en uzun kelime?
Robot tarifi|Diş fırçalamayı bir robota anlatır gibi adım adım yaz. Büyüğün aynen uygulasın.
Zar toplama|İki zar at, topla. 10 atışta en çok hangi sonuç geldi? Çizgiyle say.
Mektup|Bir akrabana kısa bir mektup yaz. İçinde bir soru olsun.
Ölçüm günü|Masanın boyunu karışınla ölç, sonra bir büyüğün ölçsün. Sonuçlar neden farklı?
Sesli okuma|Bir hikâyeyi üç farklı sesle oku: fısıldayarak, neşeyle, yavaşça.
Sabır deneyi|Islak pamuğa bir fasulye koy, pencere önüne bırak. Her gün bak ve çiz.
Para oyunu|Bozuk paralarla 10 lirayı kaç farklı biçimde yapabilirsin?
Dört soru|Dinlediğin bir hikâye için sor: Kim? Nerede? Ne zaman? Ne oldu?
Kâğıt uçak yarışı|Üç farklı uçak katla, hangisi uzağa gidiyor ölç. Neden, tahmin et.
İyilik görevi|Bugün kimse söylemeden bir iyilik yap. Akşam ne hissettiğini anlat.
Yeni dönem hedefim|İkinci dönem için küçük bir hedef yaz: “Her gün … yapacağım.” Dolabına as.''',
[('Bilgi Atölyesi','oyunlar/bilgi-atolyesi.html'),('Zıpzıp Harfler','oyunlar/zipzip-harfler.html'),('Mars Görevi','mars gorevii.html'),('Tane Tane Matematik','tane-tane-matematik.html'),('Kalem Masalları','kalem-masallari.html')]),
('3-4','🔭','3–4. sınıf','20 dakika','''Dönem gazetesi|Bu dönemin haberlerini bir sayfalık gazeteye dönüştür: başlık, resim, kısa haber.
Aile ağacı|Büyüklerinle konuş, üç kuşaklık aile ağacını çiz. Her birine bir özellik yaz.
Bütçe ustası|Hayalî 200 lirayla ailene kahvaltı planla. Gerçek fiyatlara bak, toplamı hesapla.
Kelime defteri|Okuduğun kitaptan 5 yeni kelime seç, anlamını bul, her biriyle cümle kur.
Mahalle haritası|Evinden bir yakın yere giden yolu çiz: yönleri, dönüşleri ve işaretleri göster.
Kesir mutfağı|Bir ekmeği ya da elmayı büyüğünle yarım, çeyrek, sekizde bir diye böl ve çiz.
Mekanik ev|Evde 5 basit makine bul: makas, kapı kolu, rampa… Neyi kolaylaştırıyor?
Röportaj|Bir büyüğüne çocukluğunu sor. 5 soru hazırla, cevapları yaz.
Hava günlüğü|Bugün sabah, öğle, akşam sıcaklığı yaz. Üç gün sürdür, grafiğini çiz.
Tersinden hikâye|Sonu “Ve bir daha kimse o kapıyı açmadı.” olan bir hikâye yaz.
Tuzlu yumurta|Çiğ yumurtayı suya bırak, suya kaşık kaşık tuz ekle. Kaçıncı kaşıkta yükseldi? Ellerini yıka.
Kutu oyunu yap|Kartona kendi oyununu çiz: 20 kare, 5 soru karesi. Ailenle oyna.
Algoritma|En sevdiğin sandviçin tarifini adım adım yaz. “Eğer … yoksa …” diyen bir adım ekle.
Çarpım kartları|Zorlandığın 10 çarpımı karta yaz, 3 tur çalış. Kaçını artık biliyorsun?
Teşekkür mektubu|Bir öğretmenine ya da komşuna neden teşekkür ettiğini anlatan mektup yaz.
Plan ustası|Yeni dönem için haftalık plan yap: ders, oyun, uyku, kitap. Ailenle konuş.''',
[('Fen Laboratuvarı','fen-laboratuvari.html'),('Keşif Küresi','kesif kuresi.html'),('Bütçe Şehri','butce sehrii.html'),('Yedi Masa','yedi-masa.html'),('Açılır Kitap Dünyası','acilir kitap.html')]),
('5-6','🧭','5–6. sınıf','25 dakika','''Dürüst karne|Kendine not ver: En çok neyde ilerledim, nerede yardıma ihtiyacım var? Üçer madde yaz.
Oran avı|Bir tarifteki malzemeleri iki katına çıkar, sonra yarıya indir. Kesirlere dikkat et.
Şehrimi tanıtıyorum|Yaşadığın ilçenin tanıtım broşürünü hazırla: yer, tarih, tavsiye.
Veri toplama|Ailene ve arkadaşlarına bir soru sor (en az 8 kişi). Sonucu sütun grafiğiyle göster.
Fikrimi savunuyorum|“Okulda ödev olmalı mı?” İki yönü de üçer nedenle yaz. Sonra kendi görüşünü söyle.
Sarkaç|İpe bir silgi bağla, salla. İp uzayınca 10 salınım kaç saniye sürüyor? Tabloya yaz.
Şifreli mesaj|Harfleri 3 kaydırarak gizli mesaj yaz (A→Ç). Ailen çözebilecek mi?
Haber dedektifi|Bir haberi iki ayrı kaynaktan oku. Neler aynı, neler farklı anlatılmış?
Bölünebilme oyunu|2, 3, 5 ve 9 ile bölünebilme kurallarını kendi örneğinle birine öğret.
Kısa öykü|İlk cümle: “Asansör yanlış katta durdu.” En az 15 cümle, bir de sürpriz son yaz.
Tasarruf mühendisi|Bir gün boyunca evde boşa akan suyu ve yanan lambayı say. Aileye 3 öneri sun.
Köprü yap|Yalnız 5 kâğıt ve bantla 30 cm’lik köprü kur. Kaç madeni para taşıyor?
İngilizce etiketler|Odandaki 15 eşyaya İngilizce adını yapıştır. Akşam bakmadan söyle.
Röportaj: meslekler|Bir yetişkine işini sor: En zor yanı ne? Hangi dersi kullanıyor?
Ekransız akşam|Bu akşam ailece ekranları kapatın: oyun, sohbet ya da yürüyüş seçin.
Dönem planı|İkinci dönem için iki hedef yaz. Her hedefin yanına “nasıl yapacağım” ekle.''',
[('Yapay Zekâ Atölyesi','yapay-zeka-atolyesi.html'),('Fen Laboratuvarı','fen-laboratuvari.html'),('Ortak Yazılı Hazırlık Merkezi','ortak yazili hazirlik merkezi.html'),('MatAkış','matakis.html'),('5N1K Dedektifleri','5n1k-okuma.html')]),
('7-8','🎯','7–8. sınıf','30–40 dakika','''Yanlış analizi|Son denemendeki yanlışları ayır: bilgi eksiği mi, dikkat mi, süre mi? Say ve yaz.
Dinlenme günü|Bugün ders yok. Açık havada en az 30 dakika yürü, erken uyu.
Eksik konu 1|En çok yanlış yaptığın konuyu seç. Notunu bir sayfaya indir, 15 soru çöz.
Anlatarak öğren|Dünkü konuyu birine 5 dakikada anlat. Takıldığın yer, çalışman gereken yerdir.
Paragraf ritmi|20 paragraf sorusunu süre tutarak çöz. Yanlışların cevabını metinde altını çizerek bul.
Eksik konu 2|İkinci zayıf konunu seç. Önce örnek çöz, sonra 15 soru yap.
Fen günü|Bir deneyi (yoğunluk, kaldıraç, hâl değişimi) kendi cümlelerinle, çizerek açıkla.
Yarım deneme|Bir oturumluk deneme çöz: gerçek süre, telefonsuz masa. Sonra yalnız yanlışlarına bak.
Aralıklı tekrar|İlk hafta çalıştığın iki konudan 10’ar soru çöz. Neyi unutmuşsun?
Zaman çizelgesi|İnkılap tarihi konularını tek bir zaman çizgisine yerleştir. Nedenlerini yaz.
İngilizce günü|Bilmediğin 15 kelimeyi cümle içinde yaz. Akşam kendini sına.
Hobi günü|Ders dışında seni mutlu eden bir şeye iki saat ayır. Bu da planın parçası.
Tam deneme|Tam deneme çöz. İlk günkü yanlış sınıflandırmanı yeniden yap, karşılaştır.
Yapay zekâ ile dürüst çalışma|Bir soruda cevabı değil ipucunu iste. Verdiği bilgiyi kitabından doğrula.
Aile sohbeti|Ailene ikinci dönemde nasıl destek istediğini söyle: sessizlik, hatırlatma, moral…
Haftalık düzen|Uyku, okul, çalışma ve dinlenmeyi içeren gerçekçi bir haftalık plan hazırla.''',
[('Zihin Hattı (LGS)','zihin hatti.html'),('Fen Laboratuvarı','fen-laboratuvari.html'),('Yapay Zekâ Atölyesi','yapay-zeka-atolyesi.html'),('MatAkış','matakis.html'),('Ortak Yazılı Hazırlık Merkezi','ortak yazili hazirlik merkezi.html')])]
AILE=['Karneyi konuşurken önce çabasını söyleyin: “Şunu öğrenmek için çok uğraştın.”','Sofrayı birlikte kurun.','Günün en güzel anını herkes sırayla anlatsın.','Yatmadan 10 dakika birlikte kitap okuyun.','Çocuğunuzun seçtiği bir oyunu oynayın.','Bir büyüğünüzü arayıp hâlini sorun.','Birlikte 20 dakika yürüyün.','Birlikte basit bir yemek yapın.','Eski fotoğraflara bakıp anılarınızı anlatın.','Kullanmadığınız temiz bir oyuncağı ya da kitabı paylaşın.','Bugün ona “Nasıl düşündün?” diye sorun, cevabı hemen düzeltmeyin.','Aile oyun akşamı yapın.','Birlikte bir müze, kütüphane ya da park gezin.','Yatma saatini yavaş yavaş okul düzenine yaklaştırın.','Birbirinize teşekkür edin: neden, tek cümleyle.','Çantayı birlikte kontrol edin, yarın için güzel bir söz söyleyin.']
AY={1:'Ocak',2:'Şubat'};GN=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];gun=[datetime.date(2027,1,23)+datetime.timedelta(i) for i in range(16)]
e=html.escape;P=os.path.join('/home/claude/site-1')
def bol(g,k):
    i,ik,ad,sure,t,L=g;r=t.strip().split('\n');assert len(r)==16,(i,len(r));o=''
    for n,(s,d) in enumerate(zip(r,gun)):
        b,m=s.split('|');q=L[(n//3)%len(L)] if n%3==1 else None
        if q: assert q[1] in('fen-laboratuvari.html','yapay-zeka-atolyesi.html') or os.path.exists(os.path.join(P,q[1])),q
        o+=f'<li id="{i}-{n+1}"><label><input type="checkbox" data-k="{i}-{n+1}"><span class="tr"><b>{d.day}</b> {AY[d.month]} <i>{GN[d.weekday()]}</i></span></label><div><h3>{e(b)}</h3><p>{e(m)}</p><p class="ai">👨‍👩‍👧 {e(AILE[n])}</p>'+(f'<p class="dj">İstersen: <a href="{urllib.parse.quote(q[1])}">{e(q[0])}</a> · en çok 20 dakika</p>' if q else '')+(f'<p class="syf"><span>Barış Öğretmen · baris-ogretmen.github.io/site-1/tatil-plani.html</span><span>Sayfa {(n+1)//8} / 2</span></p>' if n in(7,15) else '')+'</div></li>'
    return f'<section class="grup" id="g-{i}" data-g="{i}"><h2>{ik} {ad} tatil planı</h2><p class="su">Her gün {sure}. Kaçırdığın günü telafi etmek zorunda değilsin; kaldığın yerden devam et.</p><ol>{o}</ol></section>'
don=open(P+'/_gelistirme/arac/siteye_don_parca.html',encoding='utf-8').read()
T='Yarıyıl Tatil Planı 2027 · 16 Gün, 16 Görev | Barış Öğretmen';A='23 Ocak – 7 Şubat 2027 yarıyıl tatili için ücretsiz plan: okul öncesinden 8. sınıfa her güne kısa, çoğu ekransız bir görev ve ailece yapılacak küçük bir iş. Yazdırılabilir.'
css='''*{box-sizing:border-box;margin:0}:root{--l:#12335c;--b:#e9f1f8;--t:#c8452e;--m:#1c2b3a}body{font-family:Nunito,system-ui,sans-serif;background:var(--b);color:var(--m);line-height:1.5;font-size:17px;font-variant-numeric:lining-nums;padding-bottom:96px}a{color:#0b5aa6;font-weight:800}
header{background:var(--l);color:#fff;padding:max(34px,env(safe-area-inset-top)) 20px 30px}.ic{max-width:940px;margin:auto}h1{font-size:clamp(32px,7vw,58px);line-height:1.02;font-weight:900;letter-spacing:-.02em;max-width:14ch}header p{margin-top:12px;max-width:56ch;opacity:.92}#say{display:inline-block;margin-top:14px;font-weight:900;color:#ffd58a}
main{max-width:940px;margin:auto;padding:22px 16px}.sec{font-weight:900;font-size:1.15em;margin-bottom:8px}.sk{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:22px}.sk button,.al button,.al a{font:inherit;font-weight:900;border:0;border-radius:14px;min-height:56px;padding:8px;background:#fff;color:var(--m);cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;text-align:center;line-height:1.15}.sk button[aria-pressed=true]{background:var(--t);color:#fff}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #ffb703;outline-offset:2px}
.js .grup{display:none}.js .grup.ac{display:block}.grup{margin-bottom:30px}h2{font-size:1.6em;font-weight:900;line-height:1.15}.su{margin:4px 0 14px}ol{list-style:none;padding:0;display:grid;gap:10px}li{display:grid;grid-template-columns:92px 1fr;gap:14px;background:#fff;border-radius:16px;padding:14px;break-inside:avoid}li label{display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;border-right:2px dashed #cddbe7;padding-right:12px;text-align:center}li input{width:32px;height:32px;accent-color:#2f8f5b}.tr b{display:block;font-size:1.9em;line-height:1;color:var(--t)}.tr{font-size:.86em;font-weight:800;line-height:1.3}.tr i{display:block;font-style:normal}h3{font-size:1.14em;font-weight:900}li.ok{background:#e2f3e7}li.bu{box-shadow:0 0 0 3px #ffb703}.ai{margin-top:6px;font-size:.94em;color:#43566a}.dj{margin-top:4px;font-size:.94em}
.not{background:#fff;border-radius:16px;padding:18px;margin-top:8px}.not h2{font-size:1.25em;margin-bottom:6px}.not li{display:list-item;background:none;padding:0;margin-left:20px;list-style:disc}.al{position:fixed;left:0;right:0;bottom:0;background:var(--l);display:flex;gap:8px;justify-content:center;padding:10px 12px calc(10px + env(safe-area-inset-bottom))}.al>*{min-height:50px;padding:8px 14px}.syf{display:none}
@media(max-width:560px){.sk{grid-template-columns:repeat(3,1fr)}li{grid-template-columns:70px 1fr;padding:12px;gap:10px}.al>*{padding:8px 10px;font-size:.92em}}
@media print{@page{size:A4;margin:11mm}body{background:#fff;font-size:11.5pt;padding:0;line-height:1.35}header,.sk,.sec,.al,.not,.dj,.bo-telif-koruma,#bo-don{display:none!important}main{padding:0;max-width:none}h2{font-size:17pt}.su{margin:2pt 0 6pt}ol{display:block}li{border:1px solid #9fb2c3;border-radius:6pt;position:relative;padding:7pt 9pt;grid-template-columns:66pt 1fr;gap:9pt;margin-bottom:6pt;background:#fff!important;box-shadow:none!important}li:nth-child(8){break-after:page}li:nth-child(8n){margin-bottom:26pt}li input{width:14pt;height:14pt}.tr b{font-size:15pt}.ai{margin-top:2pt}.syf{display:flex;justify-content:space-between;position:absolute;left:0;right:0;bottom:-20pt;font-size:9.5pt;font-weight:800}}'''
js='''(function(){document.documentElement.classList.add('js');var o=function(k,y){try{var v=localStorage.getItem(k);return v==null?y:JSON.parse(v)}catch(e){return y}},w=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},T=o('tatil27',{}),B=[].slice.call(document.querySelectorAll('.sk button'));
function sec(g,y){if(!document.getElementById('g-'+g))g='okul-oncesi';document.querySelectorAll('.grup').forEach(function(s){s.classList.toggle('ac',s.dataset.g===g)});B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.g===g)});w('tatil27_g',g);if(y){history.replaceState(null,'','#'+g)}say()}
function bugun(){var p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul'}).format(new Date());return Math.round((Date.parse(p)-Date.parse('2027-01-23'))/864e5)}
function say(){var n=bugun(),s=document.querySelector('.grup.ac'),t=s.querySelectorAll('input:checked').length,m=n<0?'Tatile '+(-n)+' gün var':n<16?'Bugün tatilin '+(n+1)+'. günü':'Tatil bitti, elinize sağlık';document.getElementById('say').textContent='❄️ '+m+(t?' · '+t+' / 16 görev yapıldı':'');document.querySelectorAll('li.bu').forEach(function(x){x.classList.remove('bu')});if(n>=0&&n<16){var l=s.querySelectorAll('li')[n];l&&l.classList.add('bu')}}
document.querySelectorAll('input[data-k]').forEach(function(i){i.checked=!!T[i.dataset.k];var f=function(){i.closest('li').classList.toggle('ok',i.checked)};f();i.onchange=function(){if(i.checked)T[i.dataset.k]=1;else delete T[i.dataset.k];w('tatil27',T);f();say()}});
B.forEach(function(b){b.onclick=function(){sec(b.dataset.g,1)}});document.getElementById('yaz').onclick=function(){window.print()};document.getElementById('pay').onclick=function(){var g=document.querySelector('.grup.ac'),u=location.href.split('#')[0]+'#'+g.dataset.g,m='Yarıyıl tatili için '+g.querySelector('h2').textContent.replace(/^\\S+ /,'')+': her güne kısa, çoğu ekransız bir görev.';if(navigator.share)navigator.share({title:'Yarıyıl Tatil Planı',text:m,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(m+' '+u).then(function(){document.getElementById('pay').textContent='✅ Kopyalandı'})};
sec(location.hash.slice(1)||o('tatil27_g','okul-oncesi'))})();'''
h=f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{T}</title><meta name="description" content="{A}"><meta name="author" content="Barış İlkan (Barış Öğretmen)"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="https://baris-ogretmen.github.io/site-1/tatil-plani.html"><meta property="og:title" content="{T}"><meta property="og:description" content="{A}"><meta property="og:type" content="article"><meta property="og:url" content="https://baris-ogretmen.github.io/site-1/tatil-plani.html"><meta property="og:image" content="https://baris-ogretmen.github.io/site-1/gorseller/tatil-plani-kapak.png"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#12335c"><meta name="surum" content="1"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;700;800;900&display=swap" rel="stylesheet"><style>{css}</style></head><body>
<header><div class="ic"><h1>16 gün, 16 küçük görev</h1><p>23 Ocak – 7 Şubat yarıyıl tatili için, okul öncesinden 8. sınıfa. Görevlerin neredeyse hepsi ekransızdır ve evdeki malzemeyle yapılır; her güne ailece küçük bir iş eklendi.</p><span id="say"></span></div></header>
<main><p class="sec">Çocuğunuz hangi sınıfta?</p><div class="sk" role="group" aria-label="Sınıf seçimi">{''.join(f'<button type="button" data-g="{g[0]}" aria-pressed="false">{g[1]} {g[2]}</button>' for g in G)}</div>
{''.join(bol(g,k) for k,g in enumerate(G))}
<div class="not"><h2>Velilere üç not</h2><ul><li>Tatil önce dinlenmek içindir. Günde bir görev yeter; istemediği gün zorlamayın.</li><li>Su, mutfak ve kesici alet geçen görevlerde yanında olun.</li><li>Birlikte konuşmak ve birlikte okumak, görevi kusursuz yapmaktan değerlidir.</li></ul><p style="margin-top:10px">Tatil tarihleri MEB 2026–2027 çalışma takvimine göredir: karne 22 Ocak Cuma, ikinci dönem 8 Şubat Pazartesi.</p></div>
</main>
<div class="al"><button type="button" id="yaz">🖨️ Yazdır</button><button type="button" id="pay">📤 Paylaş</button><a href="./">🏠 Site</a></div>
<script>{js}</script>
{don}</body></html>'''
open('tatil-plani.html','w',encoding='utf-8').write(h);print(len(h)//1024,'KB')
