import sys
zg=open('/home/claude/claude-ortak/projeler/zipzip-harfler/zg.html',encoding='utf-8').read()
kv='<script id="kvkk-soyad-koruma">'+open('/home/claude/aa/kvkk_soyad.js',encoding='utf-8').read()+'</script>' if '<script' not in open('/home/claude/aa/kvkk_soyad.js',encoding='utf-8').read()[:300] else open('/home/claude/aa/kvkk_soyad.js',encoding='utf-8').read()
don=open('/home/claude/site-1/_gelistirme/arac/siteye_don_parca.html',encoding='utf-8').read()
css=open('kabuk.css',encoding='utf-8').read();kj=open('kabuk.js',encoding='utf-8').read()
for js,cikti,baslik,ac,renk,ek in [('fen.js','fen-laboratuvari.html','Fen Laboratuvarı · 8 Sanal Deney (3–8. Sınıf) | Barış Öğretmen','Devre kur, rampayı ölç, yüzdür, yansıt: 3–8. sınıflar için gerçek formüllerle çalışan 8 sanal fen deneyi. Görevler, ölçüm defteri ve yazdırılabilir deney raporu.','#0e3b3a',''),('yz.js','yapay-zeka-atolyesi.html','Yapay Zekâ Atölyesi · Kendi Modelini Eğit (5–8. Sınıf) | Barış Öğretmen','5–8. sınıflar için yapay zekâ atölyesi: çizimle model eğit, karar ağacı kur, kelime tahmin ettir, yapay nöronu öğret, yanlı veriyi yakala. Hepsi tarayıcıda çalışır.','#2b2350',':root{--z:#2b2350;--z2:#1d1739;--k:#f6f4fb;--m:#231c42;--v:#ff8a5c;--c:#d9d2ec;--s:#ffd166}')]:
    import os
    if not os.path.exists(js): continue
    k=cikti.replace('.html','')
    h=f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8">{kv}
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{baslik}</title><meta name="description" content="{ac}"><meta name="author" content="Barış İlkan (Barış Öğretmen)"><meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="https://baris-ogretmen.github.io/site-1/{cikti}"><meta property="og:title" content="{baslik}"><meta property="og:description" content="{ac}"><meta property="og:type" content="website"><meta property="og:url" content="https://baris-ogretmen.github.io/site-1/{cikti}"><meta property="og:image" content="https://baris-ogretmen.github.io/site-1/gorseller/{k}-kapak.png"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="{renk}"><meta name="surum" content="1">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>{css}{ek}</style></head><body>
<noscript>Bu çalışma için tarayıcıda JavaScript açık olmalı.</noscript>
{zg}
<script>
{kj}
{open(js,encoding='utf-8').read()}
</script>
{don}</body></html>
'''
    open(cikti,'w',encoding='utf-8').write(h);print(cikti,len(h)//1024,'KB')
