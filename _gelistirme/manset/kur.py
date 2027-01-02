#!/usr/bin/env python3
"""Manşet tek dosya derleyici: python3 kur.py → ../../oyunlar/manset.html
Yeni bülten: bultenler/YYYY-AA-GG.json ekle, bu dosyayı çalıştır (bkz. BENIOKU.md)."""
import os,re,json,glob,sys
B=os.path.dirname(os.path.abspath(__file__));R=lambda f:open(os.path.join(B,f),encoding='utf-8').read()
MOT=['yol','dedektif','hareket','balik','radar','kaynak','istem','bes']
KONU=re.findall(r'^ ([a-z]+)\(c\)\{',R('konu.js'),re.M)
bul=[];gor=set()
for f in sorted(glob.glob(os.path.join(B,'bultenler/*.json')),reverse=True):
    b=json.load(open(f,encoding='utf-8'));ad=os.path.basename(f)
    assert re.fullmatch(r'\d{4}-\d\d-\d\d',b['tarih']) and b['haberler'],ad
    for h in b['haberler']:
        for a in 'id motor tur baslik kolay tam kaynak adres yayin bilgi mansetler veri'.split(): assert a in h,(ad,h.get('id'),a)
        assert h['motor'] in MOT+['oku'],(ad,h['motor']); assert (h['tur']==0)==(h['motor']=='oku'),(ad,h['id'],'yalnız okunan haberde motor oku ve tur 0 olur'); assert h.get('konu') is None or h['konu'] in KONU,(ad,h['konu'],KONU); assert h['adres'].startswith('https://'),h['id']; assert h['id'] not in gor,('aynı id',h['id']); gor.add(h['id'])
        assert len(h['mansetler'])==3 and sum(1 for m in h['mansetler'] if m.get('ok'))==1 and all(m.get('ok') or m.get('neden') for m in h['mansetler']),(ad,h['id'],'manşet')
        for s,c in h.get('n5',[]): assert h['kolay'].count(c)==1,(ad,h['id'],'n5 parçası kolay metinde tam bir kez geçmeli',c)
        y=sorted((h['kolay'].find(c),h['kolay'].find(c)+len(c)) for s,c in h.get('n5',[])); assert all(a[1]<=b[0] for a,b in zip(y,y[1:])),(ad,h['id'],'n5 parçaları üst üste')
        assert h['motor']!='bes' or (len(h.get('n5',[]))>=3 and h['tur']==1),(ad,h['id'],'bes: en az 3 n5 çifti ve tur 1')
        assert set(h.get('kademe',[]))<={'anaokulu','ilkokul','ortaokul','lise'},(ad,h['id'],h['kademe'])
        if b['tarih']>='2027-01-03': assert h.get('n5') and h.get('sozcuk') and h.get('konus') and len(h['baslik'])<=62,(ad,h['id'],'n5, sozcuk, konus gerekli; başlık en çok 62 harf')
        assert h['motor']!='yol' or h['veri'].get('tur') in('sayi','blok','dagit'),h['id']
        assert h['motor']!='dedektif' or h['veri'].get('havuz') in('ozet','test'),h['id']
    bul.append(b)
veri='const BULTENLER='+json.dumps(bul,ensure_ascii=False,separators=(',',':'))+';\nconst HAVUZ='+json.dumps(json.loads(R('icerik/havuz.json')),ensure_ascii=False,separators=(',',':'))+';'
kotu=re.search(r'sava[şs]|de[ğg]i[şs]im kolej',veri+''.join(R(f) for f in['oyun.js','gazete.js','cekirdek.js']+[f'motor/{m}.js' for m in MOT]),re.I);assert not kotu,kotu
kod=lambda m:'<script>\n'+m.replace('</script','<\\/script')+'\n</script>\n'
D=os.path.join(B,'../uyanan-meydan/dis')
dis=lambda f:open(os.path.join(D,f),encoding='utf-8').read()
h=f'''<!DOCTYPE html>
<!-- Manşet · Yapay Zekâ Haber Merkezi · Barış Öğretmen tarafından öğrencileri için hazırlanmıştır · baris-ogretmen.github.io/site-1 · Sürüm 3 · bo-siteye-don: oyunun kendi 🏠 Site düğmesi var -->
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Manşet · Yapay Zekâ Haber Merkezi</title><meta name="description" content="Yapay zekâ ve robotik haberlerini oku, haberin görevini oyna, doğru manşeti seç, kendi gazeteni bas. 1–8. sınıf.">
<meta name="theme-color" content="#14213d"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Manşet">
<style>
{R('dis/yazi.css')}
{R('stil.css')}</style></head><body>
{R('govde.html')}{kod(dis('qrcode.js'))}{kod(dis('zgiris.js'))}{kod(veri)}{kod(R('cekirdek.js'))}{''.join(kod(R(f'motor/{m}.js')) for m in MOT)}{kod(R('gazete.js'))}{kod(R('konu.js'))}{kod(R('oyun.js'))}</body></html>
'''
C=os.path.join(B,'../../oyunlar/manset.html');open(C,'w',encoding='utf-8').write(h);print(len(bul),'bülten',len(gor),'haber ·',h.count('\n'),'satır',round(len(h.encode())/1024),'KB')
if '--oyun' in sys.argv:sys.exit()
import importlib.util;sys.dont_write_bytecode=True
_s=importlib.util.spec_from_file_location('sayfa',os.path.join(B,'sayfa.py'));_m=importlib.util.module_from_spec(_s);_s.loader.exec_module(_m);_m.uret(bul,R('dis/yazi.css'))
