#!/usr/bin/env python3
"""Kapak görseli: üç yüzey (boya, tebeşir, ışık) yan yana → gorseller/cize-cize-kapak.png (1200×630)"""
import os
from playwright.sync_api import sync_playwright
B=os.path.dirname(os.path.abspath(__file__));H='file://'+os.path.abspath(B+'/../../oyunlar/cize-cize.html')
JS=r'''()=>{document.querySelector('#ev').hidden=true;const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:99;width:1200px;height:630px;overflow:hidden;background:#0B1130';document.body.append(w);
 const s=[['boya','polygon(0 0,40% 0,30% 100%,0 100%)'],['tebesir','polygon(40% 0,73% 0,63% 100%,30% 100%)'],['isik','polygon(73% 0,100% 0,100% 100%,63% 100%)']];
 for(const[y,c]of s){const d=document.createElement('div');d.style.cssText=`position:absolute;inset:0;background:${RENK[y].zemin};clip-path:${c}`;const v=mini(()=>{
   if(y==='boya'){K.ordek(190,335,1.75);C('M20 408L420 408L380 610L20 610Z','mavi','mavi');K.elma(75,392,.75);K.taskaya(95,560,.9);K.balik(270,505,1);K.gunes(75,250,.9)}
   if(y==='tebesir'){grup(()=>{K.agac(585,440,2.5,{m:1});C(egri([[350,570],[560,562],[780,570]]),'yesil')});K.kedi(455,360,1);C(daire(740,300,42),'gri','gri');C('M740 258A42 42 0 0 1 740 342Z','sari','sari')}
   if(y==='isik'){C(egri([[815,250],[850,390],[930,500],[990,520],[1050,500],[1130,390],[1165,250]]),'ak',null,{k:9});grup(()=>{C(dogru(-34,-4,34,-4),'turuncu',null,{k:9});C(daire(-20,8,8),'ak','ak');C(daire(20,8,8),'ak','ak');K.cocuk(0,-52,1,{r:'pembe',kol:.8})},{x:882,y:425,s:1.3,d:52});K.yildiz(1000,300,1);C(ok(925,395,1040,440,18),'mavi',null,{k:7})}
 },y,'0 0 1200 630');v.style.cssText='position:absolute;inset:0;width:100%;height:100%';d.append(v);w.append(d)}
 const b=document.createElement('div');b.style.cssText='position:absolute;left:0;right:0;top:0;height:200px;background:#22345C;color:#fff;text-align:center;font-family:Playpen;font-weight:700';b.innerHTML='<div style="font-size:104px;line-height:1.3;color:#FFE07A">Çize Çize</div><div style="font-size:33px;line-height:1.2">Kendi kendine çizilen dersler · Anaokulu–8. sınıf</div>';w.append(b);
 const a=document.createElement('div');a.style.cssText='position:absolute;right:16px;bottom:12px;background:#22345C;color:#fff;font:700 21px Playpen;padding:7px 14px;border-radius:10px';a.textContent='Matematik · Türkçe · Fen · baris-ogretmen.github.io/site-1';w.append(a)}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1200,'height':630});g.goto(H);g.evaluate('document.fonts.ready');g.evaluate(JS);g.wait_for_timeout(400);g.screenshot(path=B+'/../../gorseller/cize-cize-kapak.png')
