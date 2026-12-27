import json,re,glob
P='/home/claude/site-1/matbaa-vitrini.html'
s=open('/home/claude/aa/fb/mv_v65.html').read()
M=json.load(open('/home/claude/aa/ornek/muf.json'))
R={}
for f in sorted(glob.glob('/home/claude/aa/ornek/out/*.json')):
    try:j=json.load(open(f))
    except Exception as e:print('atlandı',f,e);continue
    for a,x in j.items():
        for b,y in x.items():
            for k,r in y.items():
                if k in M.get(a,{}).get(b,[]):R.setdefault(a,{}).setdefault(b,{})[k]=r
json.dump(R,open('/home/claude/site-1/veri/matbaa-ornek.json','w'),ensure_ascii=False,separators=(',',':'))
OZ='Özel Eğitim ve Dil-Konuşma'
nk=sum(len(y) for x in R.values() for y in x.values());nz=sum(len(y) for y in R.get(OZ,{}).values());no=sum(len(y) for y in R.get('Okul Öncesi',{}).values())
TOP=(nk-nz-no)*12+no*9+nz*10
tum=sum(len(y) for x in M.values() for y in x.values());ders=sum(len(x) for x in M.values())
nok=lambda n:f'{n:,}'.replace(',','.')
def d(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
i=s.index('var MUF=');j=s.index('\n',i);s=s[:i]+'var MUF='+json.dumps(M,ensure_ascii=False,separators=(',',':'))+';'+s[j:]
d('okul öncesinden 12. sınıfa 95 ders, 647 konu, 39 biçim ve 367 hazır şablon.','okul öncesinden 12. sınıfa dersler, özel eğitim ve dil-konuşma; %s konu, 42 biçim, 367 hazır şablon ve %s örnek kâğıt.'%(tum,nok(TOP)))
d('647 konu, 39 biçim, 367 hazır şablon. Makineyi deneyin.','%s örnek kâğıt: dersler, özel eğitim, dil ve konuşma. Makineyi deneyin.'%nok(TOP))
d('Sınıfı, dersi, konuyu ve biçimi seçin; çalışma o çocuğa, o sınıfa göre hazırlansın. Aşağıdaki makine gerçek konu listesiyle çalışır, deneyin.','Sınıfı, dersi, konuyu seçin, <b>Bas</b>’a dokunun: örnek kâğıt karşınıza gelsin. Özel eğitim ve dil-konuşma da içinde.')
d('<div class="mak" id="mak">','<div class="hiz" id="hiz" role="group" aria-label="Hızlı seçim"></div><div class="mak" id="mak">')
d('<button class="b b1" type="submit">Bas</button></form>','<button class="b b1" type="submit">Bas</button><button class="b bz" type="button" id="zar">🎲 Şaşırt beni</button></form>')
d('<section class="say">','''<section class="ozl" id="ozel"><div class="ic"><h2>Özel eğitim, dil ve konuşma</h2><p class="oz-g">Her çocuk aynı kâğıtla ilerlemez. Kimi önce resme ihtiyaç duyar, kimi tek bir sese, kimi üç küçük adıma. Buradaki çalışmalar çocuğun bulunduğu yerden başlar; büyük punto, tek yönerge, bol resim.</p><div class="oz-k" id="ozk"></div><div class="oz-o" id="ozo"></div><div class="dg"><button type="button" class="b b1" id="oz-h">Özel eğitim kâğıtlarının hepsi</button><a class="b oz-w" href="ozel-ders.html">Bireysel ders hakkında</a></div><p class="oz-n">Eğitsel destek içindir; terapi ya da tanı yerine geçmez. Kaygınız varsa önce doktorunuza, dil ve konuşma terapistinize ya da RAM'a danışın.</p></div></section>
<section class="say">''')
d('<dt>13</dt><dd>düzey: okul öncesinden 12. sınıfa</dd>','<dt id="top">%s</dt><dd>örnek kâğıt bu sayfada</dd>'%nok(TOP))
d('<dt>95</dt><dd>ders başlığı</dd>','<dt>%d</dt><dd>ders ve destek alanı</dd>'%ders)
d('<dt>647</dt><dd>hazır konu; listede olmayanı da yazarsınız</dd>','<dt>%d</dt><dd>konu; listede olmayanı da yazarsınız</dd>'%tum)
d('<dt>39</dt>','<dt>42</dt>')
d('<div class="bas"><h2>Makineden neler çıkıyor?</h2><p>Dokunun, ne işe yaradığını görün. Bunlar örnek görünümdür; çalışmaların kendisi burada yer almaz.</p></div><div class="cip" id="cip" role="group" aria-label="Alan seç"></div><div class="duvar" id="pinler"></div></div>','''<div class="bas"><h2>Dev duvar</h2><p>Kaydırdıkça yeni kâğıt gelir. Dokunun, büyüsün; isterseniz hemen çözün.</p></div><div class="cip" id="dz" role="group" aria-label="Sınıf seç"></div><div class="cip c2" id="dr" role="group" aria-label="Ders seç"></div><div class="ara"><input id="q" type="search" placeholder="Konu ara: kesir, r sesi, hücre…" aria-label="Konu ara"><select id="bf" aria-label="Biçim"></select></div><p class="kac" id="kac" aria-live="polite"></p><div class="dv" id="dv"></div><div id="dip" style="height:1px"></div></div>
<section class="kat"><div class="ic"><div class="bas"><h2>Başka hangi kalıplar var?</h2><p>Yana kaydırın, dokunun; ne işe yaradığını görün.</p></div><div class="cip" id="cip" role="group" aria-label="Alan seç"></div><div class="serit" id="pinler"></div></div></section>''')
d('<dialog id="pen"','''<button type="button" id="hap" hidden>📋 Listem <b>0</b></button>
<dialog id="kg" aria-label="Örnek kâğıt"><button class="kpt" type="button" aria-label="Kapat">✕</button><div class="dic"><div class="kagit" id="kg-k"></div><div class="dg"><button type="button" class="b b3" data-iste="kg">Bu çalışmayı istiyorum</button><button type="button" class="b bc" id="kg-c">Cevapları göster</button></div><h4>Aynı konu, başka kâğıt</h4><div class="ck" id="kg-b"></div></div></dialog>
<dialog id="ls" aria-labelledby="ls-h"><button class="kpt" type="button" aria-label="Kapat">✕</button><div class="dic"><h3 id="ls-h">Listeniz</h3><p>Gördüğünüz bir örnek. Tamamı çocuğunuza göre hazırlanır.</p><div id="ls-l"></div><h4>Yanına bunlar da yakışır</h4><div id="ls-o"></div><div class="dg ls-g"><a class="b b3" id="ls-w">WhatsApp'tan gönder</a><a class="b bc" id="ls-e">E-posta ile gönder</a></div><p class="kucuk">WhatsApp ayrı pencerede açılır; mesajı siz gönderirsiniz. Öğrenci adı yazmanıza gerek yok.</p></div></dialog>
<dialog id="pen"''')
i=s.index('/* ---- makine:');j=s.index("var BI=[[",i)  # makine açıklaması
k=s.index("var se=function",j);l=s.index("var pen=$('#pen')",k)
muf=s[s.index('var MUF=',i):s.index('\n',s.index('var MUF=',i))]
bi=s[j:k]
s=s[:i]+"/* ---- makine ve dev duvar: içerik veri/matbaa-ornek.json (bu sayfa için yazılmış örnekler) ---- */\n"+muf+'\n'+bi+open('/home/claude/aa/fb/mat2.js').read()+s[l:]
d("e.target===pen||e.target.closest('.kpt')","e.target===pen||e.target.closest('#pen .kpt')")
d('/* Kâğıt görünümleri: hepsi bu sayfa için çizildi (SVG). Gerçek çalışmaların içeriği burada yer almaz. */','/* Kalıp görünümleri: hepsi bu sayfa için çizildi (SVG). */')
s=s.replace('</style></head>',open('/home/claude/aa/fb/mat2.css').read()+'</style></head>',1)
open(P,'w').write(s);print(nk,'konu',TOP,'kâğıt; toplam konu',tum,'alan',ders)
