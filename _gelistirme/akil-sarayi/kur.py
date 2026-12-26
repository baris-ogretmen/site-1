#!/usr/bin/env python3
"""akil-sarayi.html üretir. HTML elle düzeltilmez: icerik/*.json, mars*.js(on), sahne.js, stil.css ya da buradaki yamalar düzeltilir."""
import json,os,re,subprocess
K=os.path.dirname(os.path.abspath(__file__));KOK=os.path.dirname(os.path.dirname(K))
o=lambda p:open(os.path.join(K,p),encoding='utf-8').read()
t=o('../yedek/akil-sarayi-v1.html')
def d(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
yeni={};mev={}
for s in range(9):
    c=json.loads(o(f'icerik/{s}.json'))
    yeni[s]=[[y['ders'],y['baslik'],y['e'],y['ogeler'],{'id':y['id'],'t':y['tema'],**({'s':1} if y['saygi'] else {})}] for y in c['yeni']]
    mev[s]=[m.get('tema') or 0 for m in sorted(c['mevcut'],key=lambda m:m['i'])]
mars=json.loads(o('mars.json'));bil=json.loads(o('mars-bilgi.json'))
assert [len(x) for x in mars]==[len(b['resim']) for b in bil]
# --- eski derslerde düzeltmeler (bilgi, yazım, Windows'ta harf görünen bayraklar) ---
d("Batı Cephesi\\'ndeki savaşlar','⚔️'","Batı Cephesi\\'ndeki muharebeler','🗺️'")
d("Dandanakan Savaşı ile kuruldu","Dandanakan zaferiyle kuruldu (1040)")
d("İslamiyet\\'i resmî din olarak kabul eden ilk Türk devleti","Orta Asya\\'da İslamiyet\\'i resmen kabul eden ilk Türk devleti")
d("Millî bayramlarımız','🇹🇷'","Millî bayramlarımız','🎖️'")
d("Millî Mücadele\\'ye hazırlık','🇹🇷'","Millî Mücadele\\'ye hazırlık','🏛️'")
d("['🇦🇿','Azerbaycan","['🔥','Azerbaycan")
d("'Days of the week','🇬🇧'","'Days of the week','📅'")
d("Geniş alan gösterir (dikiz aynası)","Geniş alan gösterir (araçların yan aynası)")
d("['⚔️','I. Murad'","['🏙️','I. Murad'")
d("Kelime-i şehadet","Kelimeişehadet")
# --- yapı ---
d("</style>\n</head>",o('stil.css')+"</style>\n</head>")
d("/* Her konu:","""const OKUL=[['🚪','Okul kapısında','Okul kapısı'],['🖼️','Atatürk köşesinde','Atatürk köşesi'],['🪜','Merdivende','Merdiven'],['🏫','Koridorda','Koridor'],['📚','Sınıfta','Sınıf'],['🌳','Okul bahçesinde','Okul bahçesi'],['🌲','Büyük ağacın altında','Büyük ağacın altı'],['🍃','Bahçedeki bankta','Bahçedeki bank'],['🧱','Taş basamaklarda','Taş basamaklar'],['🚩','Bayrak direğinin önünde','Bayrak direğinin önü']];
/* Her konu:""")
d("const $=s=>document.querySelector(s)","/* Maarif programına göre eklenen dersler: [ders, başlık, emoji, [[emoji, ad, ipucu, sahne]], {id, t: tema, s: saygılı yol}] */\nconst YENI="+re.sub(r'\],(?=\["(?:Okul Ö|Türk|Mat|Hayat|Fen|Sosyal|Din K|İnk|İng|Traf|İnsan H|Bil|Müz)[^"]*",")','],\n',J(yeni))+";\n/* Eski derslerin Maarif teması (0 = o sınıfın programında yok, ek konu) */\nconst TEMA="+J(mev)+";\nfor(const s in YENI)KONULAR[s].push(...YENI[s]);\nconst MARS="+J(mars)+";\nconst MARSB="+J(bil)+";\nconst $=s=>document.querySelector(s)")
d("const temizle=()=>{while(zamanlayici.length)clearTimeout(zamanlayici.pop())};","const temizle=()=>{app.classList.remove('genis2');while(zamanlayici.length)clearTimeout(zamanlayici.pop())};")
d("""onclick=()=>{durum.sinif=+b.dataset.s;durum.ders='Tümü';sinif()});""","""onclick=()=>{durum.sinif=+b.dataset.s;durum.ders='Tümü';mHepsi=false;sinif()});""")
# sınıf listesi: marş kartı, ders başlıkları, tema
a=t.index(" L.map((k,i)=>[k,i]).filter(");b=t.index(" $('#g').onclick=ana;app.querySelectorAll('[data-d]')")
t=t[:a]+""" (durum.ders==='Tümü'||durum.ders==='Türkçe'||s.k===0?`<button class="konu marsk" id="mrs"><span class="mres">${MS(0,null)}</span><span><b>İstiklâl Marşı</b><small>${s.k?(M_HEDEF[s.k][0]<10?`İlk ${M_HEDEF[s.k][0]} kıta · tamamı da açılır`:'10 kıtanın tamamı'):'İlk kıtayı dinle, resimlerini tanı'}</small></span></button>`:'')+
 dersler.slice(1).filter(d=>durum.ders==='Tümü'||d===durum.ders).map(d=>(dersler.length>2?`<h3 class="dbas">${esc(d)}</h3>`:'')+L.map((k,i)=>[k,i]).filter(([k])=>k[0]===d).map(([k,i])=>{const y=kayit[anahtar(s.k,i)]||0,tm=k[4]?k[4].t:TEMA[s.k][i];return `<button class="konu" data-i="${i}"><span class="e">${k[2]}</span><span><b>${esc(k[1])}</b><small>${k[3].length} durak · ${tm?esc(tm):'<span class="ek">Ek konu</span>'}</small></span><span class="y">${'⭐'.repeat(y)}${'☆'.repeat(3-y)}</span></button>`}).join('')).join('')+
 `<p class="not">Dersler Türkiye Yüzyılı Maarif Modeli programındaki temalara göre seçildi. “Ek konu” yazanlar bu sınıfın programında ayrı konu olarak yer almaz.${s.k===4||s.k===8?' Bu sınıfın ders kitabı bu yıl önceki programa göre olabilir.':''}</p>`;
 if($('#mrs'))$('#mrs').onclick=mars;
"""+t[b:]
d("function sinif(){temizle();","/* Eski derslerin yıldızı sıra numarasıyla, yenilerinki kimlikle saklanır */\nconst anahtar=(s,i)=>{const k=KONULAR[s][i];return k[4]?k[4].id:s+'-'+i};\nfunction sinif(){temizle();sus();")
d("ogeler:k[3],anahtar:s.k+'-'+b.dataset.i}","ogeler:k[3],saygi:!!(k[4]&&k[4].s),anahtar:anahtar(s.k,+b.dataset.i)}")
d("const SAYGI=new Set(['Din Kültürü','İnkılap Tarihi']);","const SAYGI=new Set(['Din Kültürü','İnkılap Tarihi','Millî bayramlarımız','Osmanlı\\'nın ilk hükümdarları']);")
d("const saygi=SAYGI.has(K.ders);const n=K.ogeler.length,odalar=ODALAR.slice(0,n);","const saygi=K.saygi||SAYGI.has(K.ders)||SAYGI.has(K.baslik);const n=K.ogeler.length,odalar=(saygi?OKUL.map(o=>[o[0],o[1],o[1]]):ODALAR).slice(0,n);")
d("${n} bilgiyi evinin ${n} yerine sırayla","${n} bilgiyi ${saygi?'okulunun':'evinin'} ${n} yerine sırayla")
d("""${saygi?`<h2>${o[2]}: <span""","""${x[3]?`<h2><span style="color:var(--ana)">${esc(x[1])}</span></h2>`:saygi?`<h2>${o[2]}: <span""")
d("""${saygi?'Bu bilgiyi odanın duvarına asılmış""","""${x[3]?`<span class="sahnec">${esc(x[3])}</span><br>Bu sahneyi birkaç saniye gözünde canlandır.`:saygi?'Bu bilgiyi orada asılı duran""")
d("""<p class="soluk" style="margin-top:10px">${x[3]""","""<p style="margin-top:10px">${x[3]""")
d("'Güzel başlangıç! Sahneleri daha komik hayal edip tekrar dene.'","saygi?'Güzel başlangıç! Yolu bir kez daha gez.':'Güzel başlangıç! Sahneleri daha canlı hayal edip tekrar dene.'")
d("bilgi kalıcı olur.</p>","hatırlaman kolaylaşır.</p>")
d(" ile ders konularını kalıcı öğren: Anaokulundan 8. sınıfa kadar her sınıfa uygun konular. Bilgileri evinin odalarına yerleştir, sonra evi gezip hatırla."," ile İstiklal Marşı'nın 10 kıtası ve Maarif programına uygun dersler: Anaokulundan 8. sınıfa kadar. Bilgileri evinin ya da okulunun yerlerine yerleştir, sonra gezip hatırla.")
d("(function(){const q=new URLSearchParams",o('sahne.js')+o('mars.js')+"(function(){if(/[?&]ders=mars/.test(location.search)){const m=(location.search.match(/[?&]sinif=([0-8])(?!\\d)/)||[])[1];durum.sinif=m===undefined?4:+m;return mars()}const q=new URLSearchParams")
d("gorseller/akil-sarayi-kapak.png","gorseller/akil-sarayi-v2-kapak.png")
d("JSON.parse(localStorage.getItem('akil_sarayi_v1')||'{}')","JSON.parse(localStorage.getItem('akil_sarayi_v1')||'{}')||{}")
assert '(?<' not in t
p=os.path.join(KOK,'akil-sarayi.html');open(p,'w',encoding='utf-8').write(t)
subprocess.run(['python3',os.path.join(KOK,'_gelistirme/arac/cocuk_boyu.py'),'akil-sarayi.html'],check=True)
t=open(p,encoding='utf-8').read()
for i,s in enumerate(re.findall(r'<script[^>]*>(.*?)</script>',t,re.S)):
    f=f'/tmp/as{i}.js';open(f,'w').write(s);subprocess.run(['node','--check',f],check=True)
assert not re.search('savaş',t,re.I),re.search('.{40}savaş.{20}',t,re.I).group(0)
print(len(t.encode())//1024,'KB',t.count('\n'),'satır')
