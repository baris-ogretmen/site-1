#!/usr/bin/env python3
"""yapay-zeka-atolyesi.html üretir. HTML elle düzeltilmez.
Baş kısım, öğrenci girişi, 🏠 Site düğmesi ve v1 stilleri canlı dosyanın v1 yedeğinden (kaynak/v1.html) BİREBİR alınır;
eski 6 istasyon (laboratuvarlar/kabuk.js + yz.js) içinde değişmeden durur. Yeni kısım: ek.css, motor.js, calis.js, usta.js, kurucu.js, icerik/*.json."""
import json, os, sys
B = os.path.dirname(os.path.abspath(__file__)); KOK = os.path.dirname(os.path.dirname(B))
o = lambda p: open(os.path.join(B, p), encoding='utf-8').read()
h = o('kaynak/v1.html')
def deg(a, b):
    global h
    assert h.count(a) == 1, (h.count(a), a[:80]); h = h.replace(a, b)
AD = 'Yapay Zekâ Atölyesi · Kendi Siteni Kur (1–8. Sınıf) | Barış Öğretmen'
AC = '1–8. sınıf için yapay zekâ ve site kurma atölyesi: sayfanın parçalarını öğren, Robi’yi eğit, iyi istem yaz, hatayı yakala, kendi siteni kur. Ücretsiz, tarayıcıda çalışır.'
E_AD = 'Yapay Zekâ Atölyesi · Kendi Modelini Eğit (5–8. Sınıf) | Barış Öğretmen'
E_AC = '5–8. sınıflar için yapay zekâ atölyesi: çizimle model eğit, karar ağacı kur, kelime tahmin ettir, yapay nöronu öğret, yanlı veriyi yakala. Hepsi tarayıcıda çalışır.'
assert h.count(E_AD) == 2 and h.count(E_AC) == 2
h = h.replace(E_AD, AD).replace(E_AC, AC)
deg('<meta name="surum" content="1">', '<meta name="surum" content="2">')
deg('</style></head><body>', '\n' + o('ek.css') + '</style></head><body>')
assert h.count('gorseller/yapay-zeka-atolyesi-kapak.png') >= 1; h = h.replace('gorseller/yapay-zeka-atolyesi-kapak.png', 'gorseller/yapay-zeka-atolyesi-v2-kapak.png')
# giriş bitince eski karşılama yerine sınıf seçimi açılır; eski karşılama eski bölüme girince gelir
deg("menu()}if(!oku(KEY0+'_hos',0)){yaz(KEY0+'_hos',1);$('#dyr').showModal()}};", "menu()}YZ.girdi()};YZ.hazir();")
V = {'s': {}, 'temalar': json.loads(o('icerik/temalar.json')), 'konular': json.loads(o('icerik/konular.json')), 'sablonlar': json.loads(o('icerik/sablonlar.json'))}
for n in range(1, 9): V['s'][n] = json.loads(o(f'icerik/s{n}.json'))
veri = json.dumps(V, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/').replace('<!--', '<\\u0021--')
yeni = 'const VERI=' + veri + ';\n' + '\n'.join(o(f) for f in ('motor.js', 'calis.js', 'usta.js', 'kurucu.js'))
bas = "baslat({ad:'Yapay Zekâ Atölyesi'"
deg(bas, yeni + '\n' + bas)
c = sys.argv[1] if len(sys.argv) > 1 else os.path.join(KOK, 'yapay-zeka-atolyesi.html')
open(c, 'w', encoding='utf-8').write(h); print(c, h.count('\n'), 'satır', len(h.encode()) // 1024, 'KB')
