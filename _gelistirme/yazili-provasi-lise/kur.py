#!/usr/bin/env python3
"""Yazılı Provası üretici: icerik/*.json + iskelet.json + stil/js → site-1/yazili-provasi-lise.html"""
import json,os,re,base64
K=os.path.dirname(os.path.abspath(__file__));KOK=os.path.dirname(os.path.dirname(K));o=lambda f:open(os.path.join(K,f),encoding='utf8').read()
def kes(x,k=''):
    # düz kesme işaretini tek biçime çevir (svg ve otomatik anahtarlar hariç)
    if isinstance(x,dict): return {a:(b if a=='a' or (a=='k' and x.get('tip')=='svg') else kes(b,a)) for a,b in x.items()}
    if isinstance(x,list): return [kes(b) for b in x]
    return re.sub(r"(?<=[\w.)])'(?=\w)",'’',x) if isinstance(x,str) else x
I=json.loads(o('iskelet.json'));V={};SN={}
for id in I:
    y=os.path.join(K,'icerik',id+'.json')
    if not os.path.exists(y): print('EKSİK',id);continue
    D=json.load(open(y,encoding='utf8'));D.setdefault('metinler',{})
    D=kes(D)
    V[id]={'metinler':D['metinler'],'kaz':D['kaz'],**({'sen':D['sen']} if D.get('sen') else {})}
    SN[id]={'n':I[id]['n'],'t':I[id]['toplam'],'d':{k['k']:k['d'] for k in I[id]['kaz']},'r':{k['k']:k['resmi'] for k in I[id]['kaz']}}
n=sum(len(k['q']) for d in V.values() for k in d['kaz']);kz=sum(len(d['kaz']) for d in V.values());sn=sum(len(d.get('sen',[])) or SN[i]['n'] for i,d in V.items())
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
B='2. Yazılı Provası · 9, 10 ve 11. Sınıf (2026-2027) | Barış Öğretmen'
A=f'9, 10 ve 11. sınıf 1. dönem 2. yazılıya hazırlık: MEB senaryolarına göre açık uçlu provalar, 40 dakikalık sınav, puanlama anahtarı, konu özetleri, veli takvimi ve öğretmen araçları.'
U='https://baris-ogretmen.github.io/site-1/yazili-provasi-lise.html';G='https://baris-ogretmen.github.io/site-1/gorseller/yazili-provasi-lise-kapak.png'
ik=os.path.join(K,'simge.png');ikon=f'<link rel="apple-touch-icon" href="data:image/png;base64,{base64.b64encode(open(ik,"rb").read()).decode()}">' if os.path.exists(ik) else ''
f64=lambda f:base64.b64encode(open(os.path.join(K,f),'rb').read()).decode()
yazi=''.join(f"@font-face{{font-family:Lexend;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,{f64(f)}) format('woff2');unicode-range:{u}}}" for f,u in(('lexend-l.woff2','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215'),('lexend-x.woff2','U+0100-02BA,U+1E00-1E9F,U+20A0-20AB,U+20AD-20C0')))
don=open(os.path.join(KOK,'_gelistirme/arac/siteye_don_parca.html'),encoding='utf8').read()
h=f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{B}</title><meta name="description" content="{A}"><meta name="author" content="Barış İlkan (Barış Öğretmen)"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="{U}">
<meta property="og:title" content="{B}"><meta property="og:description" content="{A}"><meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:image" content="{G}"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#12383a"><meta name="surum" content="1">{ikon}
<style>
{yazi}
{o('stil.css')}</style></head><body>
<noscript>Bu çalışma için tarayıcıda JavaScript açık olmalı.</noscript>
<header id="ust"><a class="ib" id="bo-don" href="https://baris-ogretmen.github.io/site-1/" aria-label="Siteye dön">🏠</a><button type="button" class="ad" data-git="">2. Yazılı Provası<small>1. dönem · 9, 10 ve 11. sınıf</small></button><button type="button" class="ib" data-a="qr" aria-label="QR ile paylaş">📲</button><button type="button" class="ib" data-a="ayar" aria-label="Ayarlar">⚙️</button></header>
<nav id="rol" aria-label="Kimsiniz?"><button type="button" data-a="rol" data-v="ogr">Öğrenci</button><button type="button" data-a="rol" data-v="veli">Veli</button><button type="button" data-a="rol" data-v="ogt">Öğretmen</button></nav>
<main></main>
<footer><p>Sınav takvimi ve konu-soru dağılımı: MEB Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü, 2026-2027. Bütün sorular, metinler ve puanlama anahtarları özgündür; MEB’in resmî soruları değildir.</p><p style="margin-top:6px">Barış Öğretmen · Sürüm 1</p></footer>
<div id="tost" role="status"></div><div id="print"></div>
<dialog id="ks"><h2>2. yazılıya gerçek sınav gibi hazırlan</h2><ol><li><b>Sınıfını seç.</b> Takvim ve günlük plan hazır gelir.</li><li><b>Okulunun senaryosunu işaretle.</b> Bilmiyorsan “Bilmiyorum” kalsın.</li><li><b>40 dakikalık provayı çöz.</b> Ekrana yaz ya da kâğıt kullan.</li><li><b>Puanlama anahtarıyla kendini puanla.</b> Hangi cümlenin kaç puan getirdiğini gör.</li><li><b>Eksik konunu çalış.</b> Zorlandığın sorular Tekrar Defterinde birikir.</li></ol><p class="sol" style="margin:10px 0 14px">Kayıt ve şifre yok. Bilgiler yalnız bu cihazda kalır.</p><button type="button" class="d y g" data-a="kapat">Başla</button></dialog>
<dialog id="ay"><h2>⚙️ Ayarlar</h2><div class="ay">Yazı boyutu<button type="button" class="d a" data-a="yazi" id="ayF"></button></div><div class="ay">📏 Tahta boyu (düğmeler altta)<button type="button" class="d a" data-a="cocuk" id="ayC"></button></div><div class="ay">Nasıl kullanılır?<button type="button" class="d a" data-a="nasil">Aç</button></div><div class="ay">📲 QR ile paylaş<button type="button" class="d a" data-a="qr">Aç</button></div><div class="ay">Bu cihazdaki sonuçlar<button type="button" class="d b" data-a="yedek">Temizle</button></div><p class="sol" style="margin:12px 0">Sürüm 1 · {n} soru · {kz} öğrenme çıktısı · {sn} senaryo</p><button type="button" class="d g" data-a="kapat">Tamam</button></dialog>
<dialog id="qr"><h2>📲 Paylaş</h2><div id="qrK" style="max-width:240px;margin:auto"></div><p id="qrU" class="sol" style="text-align:center;word-break:break-all;margin:8px 0 14px"></p><div class="sat" style="justify-content:center"><button type="button" class="d a" data-a="qrKop">Bağlantıyı kopyala</button><button type="button" class="d" data-a="qrPay">Paylaş</button><button type="button" class="d b" data-a="kapat">Kapat</button></div></dialog>
<dialog id="dt"><h2 id="dtA"></h2><p class="sol">Okulunuzun duyurduğu tarihi girin; plan ona göre kurulur.</p><input type="date" id="dtI" style="width:100%;margin:12px 0"><div class="sat"><button type="button" class="d" data-a="tarihKay">Kaydet</button><button type="button" class="d b" data-a="tarihSil">MEB takvimine dön</button></div></dialog>
<script type="application/json" id="senaryo">{j(SN)}</script>
<script type="application/json" id="veri">{j(V)}</script>
<script>
{o('grafik.js')}
{o('cekirdek.js')}
{o('ekran.js')}
{o('roller.js')}
</script>
{don}</body></html>
'''
open(os.path.join(KOK,'yazili-provasi-lise.html'),'w',encoding='utf8').write(h)
print(len(V),'ders',kz,'çıktı',n,'soru',sn,'senaryo',len(h.encode())//1024,'KB',h.count('\n')+1,'satır')
