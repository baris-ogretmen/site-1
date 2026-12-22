import sys
zg=open('/home/claude/claude-ortak/projeler/zipzip-harfler/zg.html',encoding='utf-8').read()
kv='<script id="kvkk-soyad-koruma">'+open('/home/claude/aa/kvkk_soyad.js',encoding='utf-8').read()+'</script>' if '<script' not in open('/home/claude/aa/kvkk_soyad.js',encoding='utf-8').read()[:300] else open('/home/claude/aa/kvkk_soyad.js',encoding='utf-8').read()
don=open('/home/claude/site-1/_gelistirme/arac/siteye_don_parca.html',encoding='utf-8').read()
css=open('kabuk.css',encoding='utf-8').read();kj=open('kabuk.js',encoding='utf-8').read()
for js,cikti,baslik,ac,renk,ek in [('fen.js','fen-laboratuvari.html','Fen Laboratuvarı · 8 Sanal Deney (3–8. Sınıf) | Barış Öğretmen','Devre kur, rampayı ölç, yüzdür, yansıt: 3–8. sınıflar için gerçek formüllerle çalışan 8 sanal fen deneyi. Görevler, ölçüm defteri ve yazdırılabilir deney raporu.','#0e3b3a',''),('yz.js','yapay-zeka-atolyesi.html','Yapay Zekâ Atölyesi · Kendi Modelini Eğit (5–8. Sınıf) | Barış Öğretmen','5–8. sınıflar için yapay zekâ atölyesi: çizimle model eğit, karar ağacı kur, kelime tahmin ettir, yapay nöronu öğret, yanlı veriyi yakala. Hepsi tarayıcıda çalışır.','#2b2350',':root{--z:#2b2350;--z2:#1d1739;--k:#f6f4fb;--m:#231c42;--v:#ff8a5c;--c:#d9d2ec;--s:#ffd166}'),('ing.js','ingilizce-kasabasi.html','İngilizce Kasabası · 80 Kelime, 32 Cümle (2–8. Sınıf) | Barış Öğretmen','2–8. sınıflar için İngilizce kelime ve cümle oyunu: okul, market, istasyon ve bilim merkezinde gez; dinle, harfleri diz, cümle kur. Ücretsiz, tarayıcıda çalışır.','#1b4965',':root{--z:#1b4965;--z2:#12344a;--k:#f3f8fa;--m:#122b3a;--v:#e4572e;--c:#c6dbe4;--s:#ffd23f}.ana{color:#fff}#sek button{font-size:.92em}')]:
    import os
    if not os.path.exists(js): continue
    k=cikti.replace('.html','')
    kj2=kj.replace('🎛️ Deney','🗺️ Gez').replace('Görevleri 🗺️ Gez sekmesinde yap','Görevleri 🗺️ Gez sekmesinde yap').replace('bir deneme yapıp “📓 Deftere yaz”a bas','bir bölümü bitir; sonucun buraya yazılır').replace('Bu deneyin ölçümleri temizlensin mi?','Bu yerin sonuçları temizlensin mi?').replace('Yalnız denemek istersen görevsiz, serbestçe de oynayabilirsin','Görevsiz, serbestçe de gezebilirsin').replace('Bu istasyon tamam','Bu yer tamam').replace('📓 Ölçüm deftere yazıldı.','📓 Sonucun deftere yazıldı.') if js=='ing.js' else kj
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
{kj2}
{open(js,encoding='utf-8').read()}
</script>
{don}</body></html>
'''
    open(cikti,'w',encoding='utf-8').write(h);print(cikti,len(h)//1024,'KB')
