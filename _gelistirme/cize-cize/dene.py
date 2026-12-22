#!/usr/bin/env python3
"""Gerçek hızda uçtan uca deneme: telefon, tahta, yatay telefon."""
import os,time
from playwright.sync_api import sync_playwright
B=os.path.dirname(os.path.abspath(__file__));H='file://'+os.path.abspath(B+'/../../oyunlar/cize-cize.html');C='/tmp/dn';os.makedirs(C,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for ad,w,h,dokun in(('tel',390,844,1),('tahta',1920,1080,0),('alcak',1920,618,1),('yatay',844,390,1)):
        g=b.new_context(viewport={'width':w,'height':h},has_touch=bool(dokun)).new_page();hata=[];g.on('pageerror',lambda e:hata.append(str(e)))
        g.goto(H+('?bo_cb=ic' if dokun and w>1500 else ''));g.fill('#ad','Elif Su');g.wait_for_timeout(1500);g.screenshot(path=f'{C}/{ad}-0.png')
        g.click('#siniflar button:nth-child(1)');g.click('.kart >> nth=0');g.wait_for_timeout(2600);g.screenshot(path=f'{C}/{ad}-1.png')
        # öğretim: geç düğmesiyle kaydırıcıya var
        t=time.time()
        while time.time()-t<60 and not g.query_selector('.kay'): g.click('#gec');g.wait_for_timeout(250)
        k=g.query_selector('.kay');g.wait_for_timeout(300)
        for _ in range(3): g.click('.tur >> nth=1');g.wait_for_timeout(120)
        g.wait_for_timeout(900);g.screenshot(path=f'{C}/{ad}-2.png');g.click('.ana');g.wait_for_selector('.sik',timeout=20000);g.wait_for_timeout(500);g.screenshot(path=f'{C}/{ad}-3.png')
        ol=g.evaluate("({kay:document.documentElement.scrollWidth-innerWidth,dik:document.querySelector('#ders').scrollHeight-document.querySelector('#ders').clientHeight,dug:[...document.querySelectorAll('#panel button')].map(b=>{const r=b.getBoundingClientRect();return [Math.round(r.top),Math.round(r.height),r.bottom<=innerHeight]})})")
        g.click('#dur');g.wait_for_timeout(100);g.click('#dur')
        # yarıda çık, 7. sınıfa gir, tahtada sürükle
        g.click('#geri');g.click('#siniflar button:nth-child(8)');g.wait_for_timeout(700);g.screenshot(path=f'{C}/{ad}-4.png')
        g.click('.kart >> nth=3');g.wait_for_timeout(200)
        t=time.time()
        while time.time()-t<60 and not g.query_selector('.kay'): g.click('#gec');g.wait_for_timeout(250)
        r=g.evaluate("(()=>{const r=document.querySelector('#cizim').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()");s=min(r[2]/1000,r[3]/600);ox=r[0]+(r[2]-1000*s)/2;oy=r[1]+(r[3]-600*s)/2
        g.mouse.move(ox+120*s,oy+300*s);g.mouse.down();g.mouse.move(ox+381*s,oy+300*s,steps=8);g.mouse.up();g.wait_for_timeout(700)
        print(ad,ol,'surukle→',g.evaluate("document.querySelector('.kay input').value"),hata);g.screenshot(path=f'{C}/{ad}-5.png')
        g.click('#kalem');g.mouse.move(ox+100*s,oy+100*s);g.mouse.down();g.mouse.move(ox+300*s,oy+160*s,steps=5);g.mouse.up();print('  kalem yolu',g.evaluate("T.ogr.childNodes.length"),'deger',g.evaluate("document.querySelector('.kay input').value"))
