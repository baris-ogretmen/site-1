#!/usr/bin/env python3
"""Uyanan Meydan tek dosya derleyici: python3 kur.py  → ../../oyunlar/uyanan-meydan.html
three.min.js r128 (npm three@0.128.0), qrcode ve ZGIRIS + yazı tipleri dis/ klasöründen gömülür."""
import os,re
B=os.path.dirname(os.path.abspath(__file__));R=lambda f:open(os.path.join(B,f),encoding='utf-8').read()
js=lambda f:'<script>\n'+R(f).replace('</script','<\\/script')+'\n</script>\n'
h=f'''<!DOCTYPE html>
<!-- Uyanan Meydan · Barış Öğretmen tarafından öğrencileri için hazırlanmıştır · baris-ogretmen.github.io/site-1 · Sürüm 1 · bo-siteye-don: oyunun kendi 🏠 Site düğmesi var -->
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Uyanan Meydan · Taşlara dokun, içindeki canlar uyansın</title><meta name="description" content="Taş meydanda uyuyan canları şekillerinden bul, dokun, gözlerini açsınlar. Döndürme, ayna, toplama, ölçek, alan-çevre: her dünyada yeni bir akıl kuralı. Anaokulu–8. sınıf.">
<meta name="theme-color" content="#1f8f98"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Uyanan Meydan">
<style>
{R('dis/yazi.css')}
{R('stil.css')}</style></head><body>
{R('govde.html')}{js('dis/three.min.js')}{js('dis/qrcode.js')}{js('dis/zgiris.js')}{js('mantik.js')}{js('bolumler.js')}{js('ses.js')}{js('sahne.js')}<script>if(!S3)document.body.insertAdjacentHTML('beforeend','<p style="position:fixed;inset:30% 8% auto;background:#fff8ea;padding:1em;border-radius:16px;text-align:center">Bu cihazın tarayıcısı 3B çizimi açamadı. Chrome ya da Safari’nin güncel sürümüyle dener misin? <a href="https://baris-ogretmen.github.io/site-1/">🏠 Site</a></p>');</script>
{js('oyun.js')}</body></html>
'''
C=os.path.join(B,'../../oyunlar/uyanan-meydan.html');open(C,'w',encoding='utf-8').write(h);print(h.count('\n'),'satır',round(len(h.encode())/1024),'KB')
