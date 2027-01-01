#!/usr/bin/env python3
"""Canlanan Hikâyeler: izleme sayfalarını, bölüm sayfasını ve altyazıyı üretir. HTML elle düzeltilmez.
Yeni kitap: hikayeler/<ad>.json ekle, veri/canlanan-hikayeler.json listesine satır ekle, python3 kur.py"""
import json,re,glob,os
B=os.path.dirname(os.path.abspath(__file__)); K=os.path.join(B,'..','..')
oku=lambda p:open(p,encoding='utf-8').read()
kitap=oku(f'{K}/ben-ali-1.html'); ort='\n'.join(re.search(rf'<script id="{i}">.*?</script>',kitap,re.S).group(0) for i in('bo-siteye-don','bo-telif-koruma'))
gecis='''<script id="bo-cerceve-gecis">/* Site çerçevesinde açıkken kitap ve çıkış bağlantıları sitenin çubuğuyla çalışsın */
(function(){try{if(window.top===window)return;var P=window.parent;if(!P||typeof P.boLinkAc!=='function')return;document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';if(!/^(index\\.html|[\\w-]+\\.html)$/.test(h))return;if(P.boLinkAc(h))e.preventDefault()},true)}catch(e){}})();</script>'''
ort=gecis+'\n'+ort
sa=lambda t:f'{int(t//3600):02d}:{int(t%3600//60):02d}:{t%60:06.3f}'
T=oku(f'{B}/sayfa.html')
for f in sorted(glob.glob(f'{B}/hikayeler/*.json')):
    h=json.loads(oku(f)); s=T
    veri=json.dumps(dict(son=h['son'],sahneler=h['sahneler'],cumleler=h['cumleler']),ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
    son=f'<a href="{h["sonraki"][0]}">📚 {h["sonraki"][1]}</a>' if h.get('sonraki') else ''
    for a,b in dict(AD=h['ad'],ALT=h['alt'],ACIKLAMA=h['aciklama'],DOSYA=h['sayfa'],KITAP=h['kitap'],KAPAK=h['kapak'],POSTER=h['poster'],VIDEO=h['video'],VTT=h['vtt'],SONRAKI=son,VERI=veri,ORTAK=ort).items(): s=s.replace(f'@@{a}@@',b)
    if 'Kaynaklar:' not in oku(f'{K}/{h["kitap"]}'): s=s.replace(' Peygamberimiz (s.a.v.) resmedilmez ve seslendirilmez. Kaynaklar kitabın sonundadır.','')  # kaynak listesi olmayan kitap
    assert '@@' not in s; open(f'{K}/{h["sayfa"]}','w',encoding='utf-8').write(s)
    open(f'{K}/{h["vtt"]}','w',encoding='utf-8').write('WEBVTT\n\n'+'\n\n'.join(f'{sa(c["a"])} --> {sa(c["b"]+.25)}\n{c["m"]}' for c in h['cumleler'])+'\n'); print(h['sayfa'],len(s))
L=json.loads(oku(f'{K}/veri/canlanan-hikayeler.json'))['hikayeler']; s=oku(f'{B}/bolum.html').replace('@@LISTE@@',json.dumps(L,ensure_ascii=False)).replace('@@ORTAK@@',ort); open(f'{K}/canlanan-hikayeler.html','w',encoding='utf-8').write(s); print('canlanan-hikayeler.html',len(s))
