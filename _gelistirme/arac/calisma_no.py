#!/usr/bin/env python3
"""Çalışma numaraları (27 Ara 2026, Barış onayı): herkese açık her çalışmaya kalıcı bir numara.
Kural: verilen numara DEĞİŞMEZ ve başkasına VERİLMEZ (kayıt gizlense de); yeni çalışma sıradaki numarayı alır."""
import json,os
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
y=f'{K}/veri/calisma-no.json';d=json.load(open(f'{K}/veri/icerik-yedek.json'))
n=json.load(open(y)) if os.path.exists(y) else {}
s=max(n.values(),default=0);L=[]
for c in('projeler','kitaplar','videolar','yazilar','kaynaklar'):
    for i,v in (d.get(c) or {}).items():
        if not v.get('arsivlendi') and v.get('baslik') and f'{c}:{i}' not in n:L.append((str(v.get('tarih') or ''),f'{c}:{i}'))
for _,k in sorted(L):s+=1;n[k]=s
assert len(set(n.values()))==len(n)
json.dump(n,open(y,'w'),ensure_ascii=False,indent=0);print(len(L),'yeni numara, toplam',len(n))
