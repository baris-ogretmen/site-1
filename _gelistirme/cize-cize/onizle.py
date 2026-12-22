#!/usr/bin/env python3
"""Bütün dersleri hızlı oynatır, sahneleri tek sayfada gösterir. Kullanım: onizle.py [ders-id öneki ...]"""
import sys,os,json
from playwright.sync_api import sync_playwright
B=os.path.dirname(os.path.abspath(__file__));H='file://'+os.path.abspath(B+'/../../oyunlar/cize-cize.html');C='/tmp/oz';os.makedirs(C,exist_ok=True)
JS=r'''async id=>{
 window.K_=[];window.SORU=[];const snap=m=>{if(!T.kat.childNodes.length)return;const c=T.svg.cloneNode(true);c.querySelectorAll('.uc,.konfeti').forEach(e=>e.remove());c.removeAttribute('id');K_.push([c,m])};
 window.akis=async(ms,fn)=>{if(ms>4000){for(const u of[0,.5,1])fn(u)}else fn(1)};window.tekSoyle=m=>{window.sonSoz=m;return Promise.resolve('ok')};window.sus=()=>{};T.ses=false;
 const et=window.temizle;window.temizle=()=>{ekle(async()=>snap(document.querySelector('#altyazi').textContent));et()};
 const ks=window.kaydir;window.kaydir=async o=>{await bekle();const vs=[o.min,o.bas??o.min,o.max];if(o.hedef)for(let v=o.min;v<=o.max+1e-9;v+=(o.adim||1))if(o.hedef(Math.round(v*1000)/1000)){vs.push(v);break}
   if(o.hedef&&vs.length<4)SORU.push('HEDEF YOK: '+o.gorev);let g;const c=canli(o.ciz);for(const v of[...new Set(vs)]){c(v);snap('⟷ '+v+' '+(o.etiket?o.etiket(v):v)+' | '+o.gorev)}};
 window.bekleSec=kur=>new Promise(r=>{let z=0;kur(v=>{kapan();r(v)});snap('? '+(panel().querySelector('.gorev')||{textContent:''}).textContent+' ['+[...panel().querySelectorAll('button')].map(b=>b.textContent||b.getAttribute('aria-label')).join(' / ')+']');
   const b=[...panel().querySelectorAll('.sik')];if(b.length){const i=setInterval(()=>{const k=b.find(x=>!x.disabled);if(!k||document.querySelector('.sik.dogru')){clearInterval(i);return}k.click()},5)}
   const d=()=>{const L=[...document.querySelectorAll('.dokunmali')];if(!L.length)return;L[(z++)%L.length].dispatchEvent(new MouseEvent('click',{bubbles:true}));setTimeout(d,12)};if(!b.length)setTimeout(d,5)});
 window.bitis=async d=>{for(const m of d.merak){temizle();await bekle();await m[1]()}snap('son')};
 const d=DERS.find(x=>x.id===id);T.selam=true;await dersAc(d);
 const w=document.createElement('div');w.id='levha';w.style.cssText='position:absolute;inset:0 auto auto 0;z-index:99;width:1500px;background:'+RENK[T.yuzey].zemin+';display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:8px';
 for(const[c,m]of K_){const k=document.createElement('div');c.style.cssText='width:100%;display:block;outline:1px solid #8886;overflow:visible';k.append(c);const p=document.createElement('div');p.textContent=m;p.style.cssText='font:13px sans-serif;height:34px;overflow:hidden';k.append(p);w.append(k)}
 document.body.append(w);
 /* taşma denetimi */
 const T_=[];w.querySelectorAll('svg').forEach((s,i)=>{const k=s.getScreenCTM().inverse();s.querySelectorAll('text').forEach(t=>{const r=t.getBoundingClientRect(),a=new DOMPoint(r.left,r.top).matrixTransform(k),b=new DOMPoint(r.right,r.bottom).matrixTransform(k);if(a.x<0||a.y<-6||b.x>1000||b.y>606)T_.push(i+':'+t.textContent+' '+[a.x,a.y,b.x,b.y].map(Math.round))})});
 return {n:K_.length,tasma:T_,not:SORU,biten:!!S.biten[id]}}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);
    g=b.new_page(viewport={'width':1500,'height':900});h=[];g.on('pageerror',lambda e:h.append(str(e)));g.on('console',lambda m:h.append(m.text) if m.type=='error' else None)
    g.goto(H);ids=g.evaluate('DERS.map(d=>d.id)');sec=[i for i in ids if not sys.argv[1:] or any(i.startswith(a) for a in sys.argv[1:])]
    for i in sec:
        h.clear();g.goto(H);g.evaluate('document.fonts.ready')
        try:
            r=g.evaluate(JS,i);g.locator('#levha').screenshot(path=f'{C}/{i}.jpg',type='jpeg',quality=70)
        except Exception as e: r=str(e)[:300]
        print(i,json.dumps(r,ensure_ascii=False),h[:3])
