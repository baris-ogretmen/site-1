"""Yapay Zekâ Manşeti sayfası (sitedeki bölüm): bültenlerden yapay-zeka-manseti.html ve veri/manset.json üretir. kur.py çağırır."""
import os,json,html,datetime
B=os.path.dirname(os.path.abspath(__file__));K=os.path.join(B,'../..');S='https://baris-ogretmen.github.io/site-1/'
AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];GUN=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar']
e=lambda s:html.escape(str(s),quote=True)
def resim(h):
    m=h.get('konu') or ('genel' if h['motor']=='oku' else 'yol-'+h['veri']['tur'] if h['motor']=='yol' else h['motor'])
    assert os.path.exists(os.path.join(K,'gorseller/manset',m+'.png')),('resim yok, node test/resim.js çalıştır',m);return f'gorseller/manset/{m}.png'
KADEME=[('anaokulu','🧸','Anaokulu'),('ilkokul','✏️','İlkokul'),('ortaokul','🎒','Ortaokul'),('lise','🎓','Lise')];KAD={a:c for a,_,c in KADEME}
def haber(h,ilk):
    oyun=h['motor'] not in('oku','bes');kd=h.get('kademe',[])
    return f'''<article class="h{' ilk' if ilk else ''}" id="{e(h['id'])}"{' data-k="'+' '.join(kd)+'"' if kd else ''}><img src="{resim(h)}" alt="" width="840" height="472"{'' if ilk else ' loading="lazy"'}><div class="g">{'<p class="kd">'+''.join(f'<span>{KAD[k]}</span>' for k in kd)+'</p>' if kd else ''}<h3>{e(h['baslik'])}</h3>
<p class="kisa">{e(h['kolay'])}</p><p class="uzun">{e(h['tam'])}</p><p class="akil"><b>Aklında kalsın:</b> {e(h['bilgi'])}</p>
<p class="kay"><b>Kaynak:</b> <a href="{e(h['adres'])}" target="_blank" rel="noopener">{e(h['kaynak'])}</a><br><b>Yayın:</b> {e(h['yayin'])}</p>
<div class="d"><a class="b oyna" href="oyunlar/manset.html?haber={e(h['id'])}">{'🎮 Görevini oyna' if oyun else '🔎 5N1K sorularını çöz'}</a><button class="b din" type="button" aria-label="Haberi dinle">🔊 Dinle</button></div></div></article>'''
def sinif(b):
    s=[h for h in b['haberler'] if h.get('sozcuk')];k=[h for h in b['haberler'] if h.get('konus')]
    if not s:return ''
    return f'''<details class="ek"><summary>📖 Haftanın sözcükleri <i>{len(s)}</i></summary><dl>{''.join(f"<div><dt>{e(h['sozcuk']['ad'])}</dt><dd>{e(h['sozcuk']['anlam'])}</dd></div>" for h in s)}</dl></details><details class="ek"><summary>💬 Sınıfta konuşalım <i>{len(k)}</i></summary><ol>{''.join(f"<li>{e(h['konus'])} <a href=\"#{e(h['id'])}\">Haberi aç</a></li>" for h in k)}</ol></details>'''
def uret(bul,yazi):
    """bul: en yeni başta"""
    n=len(bul);ss=[]
    for i,b in enumerate(bul):
        d=datetime.date.fromisoformat(b['tarih']);no=n-i;oy=sum(h['motor'] not in('oku','bes') for h in b['haberler'])
        ss.append(f'''<section class="sayi" id="s{b['tarih']}" data-t="{b['tarih']}"{' hidden' if i else ''}><h2><b>{no}. sayı</b><span>{b['ad']} {GUN[d.weekday()]}</span><i>{len(b['haberler'])} haber · {oy} oyun</i></h2><div class="l">{''.join(haber(h,j==0) for j,h in enumerate(b['haberler']))}</div>{sinif(b)}</section>''')
    t=bul[0];ld={"@context":"https://schema.org","@type":"CollectionPage","name":"Yapay Zekâ Manşeti","url":S+"yapay-zeka-manseti.html","inLanguage":"tr","dateModified":t['tarih'],"author":{"@type":"Person","name":"Barış İlkan"}}
    css=open(os.path.join(B,'sayfa.css'),encoding='utf-8').read();js=open(os.path.join(B,'sayfa.js'),encoding='utf-8').read()
    ac='Yapay zekâ ve robotik dünyasından gerçek haberler, her pazar yeni sayı. Anaokulu, ilkokul, ortaokul ve lise haberleri ayrı ayrı; hepsinin kaynağı ve tarihi yazar.'
    o=f'''<!DOCTYPE html>
<!-- Yapay Zekâ Manşeti · Barış Öğretmen · bo-siteye-don: sayfanın kendi 🏠 Site düğmesi var · ELLE DÜZELTME: _gelistirme/manset/kur.py üretir -->
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Yapay Zekâ Manşeti · Her pazar gerçek haberler | Barış Öğretmen</title><meta name="description" content="{ac}"><link rel="canonical" href="{S}yapay-zeka-manseti.html">
<meta property="og:title" content="Yapay Zekâ Manşeti"><meta property="og:description" content="{ac}"><meta property="og:image" content="{S}gorseller/yapay-zeka-manseti-kapak.png"><meta property="og:url" content="{S}yapay-zeka-manseti.html"><meta name="theme-color" content="#14213d">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
<style>
{yazi}
{css}</style></head><body>
<header><h1>Yapay Zekâ Manşeti</h1><p>Her pazar yeni sayı. Hepsi gerçek haber, kaynağı yanında.</p></header>
<div class="sek" role="group" aria-label="Hangi haberler?"><button type="button" data-g="" aria-pressed="true">📰 Sayılar</button>{''.join(f'<button type="button" data-g="{a}" aria-pressed="false">{i} {c}</button>' for a,i,c in KADEME)}</div>
<main><section id="okul" hidden><h2><b></b><span>27 Aralık haftasından bugüne okul haberleri, en yeni sayı başta</span><i></i></h2><div class="l"></div></section>{''.join(ss)}<p class="not">Haberler asıl kaynağında okunup çocuklar için kısaltıldı. Kaynakların çoğu İngilizcedir. Resimler çizimdir.</p></main>
<nav><a class="n" href="index.html" id="site"><span>🏠</span>Site</a><button class="n" type="button" id="eski"><span>◀</span>Eski sayı</button><button class="n" type="button" id="yeni"><span>▶</span>Yeni sayı</button><button class="n" type="button" id="uz" aria-pressed="false"><span>🔎</span><b>Ayrıntılı</b></button><a class="n o" href="oyunlar/manset.html"><span>🎮</span>Oyunu aç</a></nav>
<script>
{js}</script><script src="/site-1/google-sayac.js" async></script>
</body></html>
'''
    open(os.path.join(K,'yapay-zeka-manseti.html'),'w',encoding='utf-8').write(o)
    json.dump({"tarih":t['tarih'],"ad":t['ad'],"sayi":n,"mansetler":[h['baslik'] for h in t['haberler']]},open(os.path.join(K,'veri/manset.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print('sayfa:',n,'sayı ·',o.count('\n'),'satır',round(len(o.encode())/1024),'KB')
