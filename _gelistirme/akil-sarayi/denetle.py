#!/usr/bin/env python3
import json,re,sys,os,glob
K=os.path.dirname(os.path.abspath(__file__)); KON=os.path.join(K,'../cize-cize/konular')
DERS={'Okul Öncesi','Türkçe','Matematik','Hayat Bilgisi','Fen Bilimleri','Sosyal Bilgiler','Din Kültürü','İnkılap Tarihi','İngilizce','Trafik Güvenliği','İnsan Hakları','Bilişim','Müzik'}
YASAK=re.compile(r'sava[sş]|öldür|silah|kanlı|cinayet|öğrenme stil|[\U0001F1E6-\U0001F1FF]|[\U0001FAD7-\U0001FAFF]|\U0001FAB4\uFFFF',re.I)
top=0;hata=0;idler=set()
for s in (sys.argv[1:] or [str(i) for i in range(9)]):
    p=f'{K}/icerik/{s}.json'
    if not os.path.exists(p): print(s,'dosya yok');hata+=1;continue
    d=json.load(open(p,encoding='utf-8'));H=[]
    kod=set();tema=''
    for f in glob.glob(f'{KON}/{s}-*.json'):
        t=json.load(open(f,encoding='utf-8'))
        for x in t['temalar']:
            kod|=set(x.get('cikti',[]));tema+=x['ad'].lower()
            for y in x['konular']: kod|=set(y.get('kod',[]))
    say={}
    for y in d['yeni']:
        a=y['id']; say[y['ders']]=say.get(y['ders'],0)+1
        if a in idler or not re.fullmatch(s+r'-[a-z0-9-]+',a): H.append((a,'id'))
        idler.add(a)
        if y['ders'] not in DERS: H.append((a,'ders adı',y['ders']))
        if not y.get('tema') or not y.get('kod'): H.append((a,'tema/kod yok'))
        for c in y.get('kod',[]):
            if c not in kod: H.append((a,'kod konu dosyasında yok',c))
        if y['ders'] in('Din Kültürü','İnkılap Tarihi') and not y['saygi']: H.append((a,'saygi true olmalı'))
        O=y['ogeler'];ust=10 if y['saygi'] else 12
        if not 3<=len(O)<=ust: H.append((a,'öğe sayısı',len(O)))
        if len({o[1] for o in O})<len(O): H.append((a,'ad tekrarı'))
        for o in O:
            if len(o)!=4: H.append((a,'4 alan olmalı',o));continue
            if len(o[1])>38: H.append((a,'ad uzun',o[1]))
            if len(o[2])>80 or not o[2]: H.append((a,'ipucu',len(o[2]),o[2]))
            if len(o[3])>130 or not o[3]: H.append((a,'sahne',len(o[3]),o[3]))
        m=YASAK.search(json.dumps(y,ensure_ascii=False))
        if m: H.append((a,'yasak',m.group(0)))
    print(s,'yeni:',len(d['yeni']),say,'mevcut:',len(d['mevcut']));[print('  !',*h) for h in H];top+=len(d['yeni']);hata+=len(H)
print('toplam',top,'hata',hata);sys.exit(bool(hata))
