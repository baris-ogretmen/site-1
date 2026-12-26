#!/usr/bin/env python3
"""Çize Çize kurucu: motor + kalıp + ekran + dersler + konu planı → oyunlar/cize-cize.html (tek dosya).
Kullanım: python3 kur.py   (HTML elle düzeltilmez; kaynak düzeltilir, yeniden kurulur)
Plan: konular/*.json. Yalnız yazılmış dersler menüye girer. DISARI=1 → oyunlar/ yerine /tmp/cize-cize.html"""
import base64,glob,json,os,re,subprocess,sys
B=os.path.dirname(os.path.abspath(__file__));oku=lambda p:open(os.path.join(B,p),encoding='utf-8').read()
kod='\n'.join([oku('motor.js'),oku('kalip.js'),oku('ekran.js')]+[open(p,encoding='utf-8').read() for p in sorted(glob.glob(B+'/dersler/*.js'))])
var=re.findall(r"\bD\(\{id:'([^']+)'",kod);cift={i for i in var if var.count(i)>1}
if cift:sys.exit('Çift id: %s'%cift)
plan={};eksik=[]
for p in sorted(glob.glob(B+'/konular/*.json')):
    j=json.load(open(p,encoding='utf-8'));n=0
    for t in j['temalar']:
        for k in t['konular']:
            n+=1
            if k['id'] in var:plan.setdefault(k['id'],[j['ders'],t['no'],t['ad'],n,k['konu']])
            else:eksik.append(k['id'])
print('plansız:',[i for i in var if i not in plan]);print('yazılmamış konu:',len(eksik),eksik[:12])
open('/tmp/cize.js','w').write(kod);r=subprocess.run(['node','--check','/tmp/cize.js'],capture_output=True,text=True)
if r.returncode:sys.exit(r.stderr[:1500])
F=[('Playpen','playpen','400 700',''),('Temel','temel','400 700','')]+[('Playpen','pp-'+a,'400 700',u) for a,u in[('latin','U+A1,U+A9,U+B3,U+B9,U+BF,U+C9,U+CE,U+D1,U+D4,U+DB,U+DF,U+E4,U+E9,U+F1,U+F4,U+2022,U+2032-2033,U+2044,U+20AC'),('latin-ext','U+101,U+113,U+12B,U+14D,U+16B,U+20BA'),('math','U+394,U+3A9,U+3B1,U+3B2,U+3C0,U+2074,U+2206,U+221A,U+221E,U+2229,U+2248,U+2260,U+2264,U+2265,U+3A9')]]+[('Temel','temel-ext','400 700','U+11E,U+11F,U+130,U+15E,U+15F')]
f=''.join("@font-face{font-family:%s;src:url(data:font/woff2;base64,%s) format('woff2');font-weight:%s;font-display:block%s}\n"%(a,base64.b64encode(open(f'{B}/font/{d}.woff2','rb').read()).decode(),w,';unicode-range:'+u if u else '') for a,d,w,u in F)
h=oku('iskelet.html').replace('/*FONT*/',f).replace('/*STIL*/',oku('stil.css')).replace('/*PLAN*/','window.CIZE_PLAN='+json.dumps(plan,ensure_ascii=False,separators=(',',':'))+';').replace('/*KOD*/',kod)
dis=os.environ.get('DISARI');c='/tmp/cize-cize.html' if dis else os.path.join(B,'../../oyunlar/cize-cize.html');open(c,'w',encoding='utf-8').write(h)
if not dis:subprocess.run([sys.executable,os.path.join(B,'../arac/cocuk_boyu.py'),'oyunlar/cize-cize.html'])
print(len(h.encode())//1024,'KB',h.count('\n'),'satır',len(var),'ders')
