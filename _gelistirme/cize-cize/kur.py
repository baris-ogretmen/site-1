#!/usr/bin/env python3
"""Çize Çize kurucu: motor + kalıp + dersler + ekran → oyunlar/cize-cize.html (tek dosya).
Kullanım: python3 kur.py   (HTML elle düzeltilmez; kaynak düzeltilir, yeniden kurulur)"""
import base64,glob,os,subprocess,sys
B=os.path.dirname(os.path.abspath(__file__));oku=lambda p:open(os.path.join(B,p),encoding='utf-8').read()
kod='\n'.join([oku('motor.js'),oku('kalip.js'),oku('ekran.js')]+[open(p,encoding='utf-8').read() for p in sorted(glob.glob(B+'/dersler/*.js'))])
open('/tmp/cize.js','w').write(kod);r=subprocess.run(['node','--check','/tmp/cize.js'],capture_output=True,text=True)
if r.returncode:sys.exit(r.stderr[:1500])
f=''.join("@font-face{font-family:%s;src:url(data:font/woff2;base64,%s) format('woff2');font-weight:%s;font-display:block}\n"%(a,base64.b64encode(open(f'{B}/font/{d}','rb').read()).decode(),w) for a,d,w in[('Playpen','playpen.woff2','400 700'),('Temel','temel.woff2','400 700')])
h=oku('iskelet.html').replace('/*FONT*/',f).replace('/*STIL*/',oku('stil.css')).replace('/*KOD*/',kod)
c=os.path.join(B,'../../oyunlar/cize-cize.html');open(c,'w',encoding='utf-8').write(h)
subprocess.run([sys.executable,os.path.join(B,'../arac/cocuk_boyu.py'),'oyunlar/cize-cize.html'])
print(len(h)//1024,'KB',h.count('\n'),'satır')
