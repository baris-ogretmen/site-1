#!/usr/bin/env python3
"""Site kartını haftalık yeniler: python3 yayin.py → veri/claude-istekleri.json'a tek istek ekler (aynı sayı için ikinci kez eklemez).
Push'tan sonra GitHub Actions uygular; Manşet kartı 'Yeni İçerikler'in başına gelir."""
import json,os
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');m=json.load(open(os.path.join(K,'veri/manset.json'),encoding='utf-8'))
p=os.path.join(K,'veri/claude-istekleri.json');d=json.load(open(p,encoding='utf-8'));l=d['istekler'] if 'istekler' in d else next(v for v in d.values() if isinstance(v,list))
i=m['tarih']+'-manset-sayi'
if any(x.get('id')==i for x in l):print('bu sayı için istek zaten var:',i)
else:
    l.append({'id':i,'tur':'guncelle','koleksiyon':'projeler','belge':'manset20261227','alanlar':{'altBaslik':'Yeni sayı: '+m['ad']+' · 7 görev oyunu · 1–8. sınıf','tarih':{'__zaman__':'simdi'}},'not':'Haftalık Yapay Zekâ Manşeti (Barış, 27 Ara 2026)'})
    open(p,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=2 if '\n  ' in open(p,encoding='utf-8').read()[:400] else None)+'\n');print('eklendi:',i)
