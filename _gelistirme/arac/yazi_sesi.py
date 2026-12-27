#!/usr/bin/env python3
"""Köşe yazılarının ses dosyaları (27 Ara 2026, Barış: "Dinle deyince olmuyor, hepsinde düzelt").
Telefonun kendi okuma sesi iPhone'da güvenilir değil; bu yüzden her yazı erkek sesle MP3 yapılır.
Ses: Piper tr_TR-fahrettin-medium (ses kayıtları CC0). Yalnız yeni ya da metni değişen yazı işlenir.
sherpa-onnx 1.12.40 şart: 2.x sürümünde Türkçe okuma parçası (espeak) yok.
Çıktı: ses/yazi/<id>.mp3 + veri/yazi-ses.json   Kullanım: yazi_sesi.py [--metin] [--hepsi]"""
import json,re,sys,os,hashlib,subprocess,urllib.request,tarfile,tempfile
K=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SES=os.environ.get('YAZI_SESI','fahrettin');AD=f'vits-piper-tr_TR-{SES}-medium'
ONB=os.environ.get('SES_ONBELLEK',os.path.join(tempfile.gettempdir(),'yazi-sesi'))
SURUM='1'
from bs4 import BeautifulSoup
def kucult(s):return s.replace('I','ı').replace('İ','i').lower()
def oku_metni(baslik,html):
    s=BeautifulSoup(html or '','html.parser')
    for e in s(['script','style','noscript']):e.decompose()
    for e in s.find_all('br'):e.replace_with(' ')
    blok={'p','div','h1','h2','h3','h4','li','blockquote','section','article','ul','ol','tr'}
    for e in s.find_all(blok):e.insert_before('\n');e.append('\n')
    L=[re.sub(r'\s+',' ',x).strip() for x in s.get_text().split('\n')]
    L=[x for x in L if x];out=[]
    for x in L:
        if re.search(r'Okuma sırası|^Sıradaki yazı|^Kaynaklar\s*:',x):break
        if re.match(r'\(Uzun yazılar',x) or re.search(r'· ?\d+\. ?Yazı$',x):continue
        if re.search(r'\((no|nr)\. ?\d',x) and len(x)<160 and '“' not in x:continue
        if re.match(r'(Buhârî|Müslim|Tirmizî|Ebû Dâvûd|Nesâî|İbn Mâce),',x) and len(x)<120:continue   # yalnız kaynak satırı
        out.append(x)
    duz=lambda t:re.sub(r'[\W_]+','',kucult(t))
    if out and duz(out[0])==duz(baslik):out=out[1:]
    out=[baslik]+out;son=[]
    for x in out:
        x=re.sub(r'\(?\bs\.\s?a\.\s?v\.?\)?','sallallahu aleyhi ve sellem',x)
        x=re.sub(r'\([^()]*(?:\d{4}|\bno\.|\bvd\.|Buhârî|Müslim|Tirmizî|Dâvûd|Meali|\d+/\d+)[^()]*\)','',x)
        x=re.sub(r'\(…\)','',x)
        x=re.sub(r'\((sebebi)\)',r'\1',x)   # meal içi açıklama: cümle bölünmeden
        x=re.sub(r'\b(Necm|Nebe|Ahzâb|Mâide|Mülk|İsrâ|Mü\'minûn), (\d+)(?!\d)',r'\1 suresi, \2. ayet',x)
        x=re.sub(r' (\d)\. (?=[A-ZÇĞİÖŞÜ])',r', \1. ',x)
        x=re.sub(r'\bHz\.','Hazreti',x);x=re.sub(r'\bb\. (?=[A-ZÇĞİÖŞÜÂÎÛ])','bin ',x)
        x=re.sub(r'\bvb\.','ve benzeri',x);x=re.sub(r'%\s?(\d)',r'yüzde \1',x)
        x=re.sub(r'(\d)\s?[–-]\s?(\d)',r'\1 ile \2',x)
        x=re.sub(r'\b[A-ZÇĞİÖŞÜÂÎÛ]{3,}\b',lambda m:kucult(m[0]),x)
        x=re.sub(r"(?<=\w)’(?=\w)","'",x);x=re.sub(r"[“”\"‘’❝❞\[\]…]",' ',x)
        x=re.sub(r'[\U0001F000-\U0001FFFF\u2600-\u27BF\uFE0F]','',x)
        x=x.replace('(',', ').replace(')',', ').replace(' · ',', ')
        x=re.sub(r'\s+([.,;:!?])',r'\1',x);x=re.sub(r',\s*([.,;:!?])',r'\1',x);x=re.sub(r'([.!?;:]),',r'\1',x);x=re.sub(r'\s+',' ',x).strip(' ,')
        if not re.search(r'\w',x):continue
        if x[-1] not in '.!?:;':x+='.'
        son.append(x)
    return son
def motor():
    d=os.path.join(ONB,AD)
    if not os.path.isdir(d):
        os.makedirs(ONB,exist_ok=True);t=os.path.join(ONB,'m.tar.bz2')
        urllib.request.urlretrieve(f'https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/{AD}.tar.bz2',t)
        tarfile.open(t).extractall(ONB,filter='data')
    import sherpa_onnx as so
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(
        model=f'{d}/tr_TR-{SES}-medium.onnx',tokens=f'{d}/tokens.txt',data_dir=f'{d}/espeak-ng-data',
        length_scale=1.08,noise_scale=.55,noise_scale_w=.7),num_threads=2)))
def uret(m,satirlar,yol):
    import numpy as np
    p=[];hz=m.sample_rate
    for n,x in enumerate(satirlar):
        for c in re.split(r'(?<=[.!?;:])\s+(?=[^\W\d])',x):
            p+=[np.asarray(m.generate(c).samples,dtype='float32'),np.zeros(int(hz*.28),'float32')]
        p.append(np.zeros(int(hz*(.6 if n==0 else .4)),'float32'))
    a=np.concatenate(p);os.makedirs(os.path.dirname(yol),exist_ok=True)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(hz),'-ac','1','-i','-','-af','highpass=f=70,loudnorm=I=-16:TP=-1.5','-ar','22050','-b:a','56k','-metadata','artist=Barış Öğretmen',yol],input=a.tobytes(),check=True)
    return round(len(a)/hz)
def ana():
    y=json.load(open(f'{K}/veri/icerik-yedek.json'))['yazilar'];jy=f'{K}/veri/yazi-ses.json'
    j=json.load(open(jy)) if os.path.exists(jy) else {}
    m=None
    for i,v in y.items():
        if not re.fullmatch(r'[\w-]+',i):continue
        s=oku_metni(v.get('baslik',''),v.get('icerik',''))
        if '--metin' in sys.argv:print('=====',i);print('\n'.join(s));continue
        if len(' '.join(s))<80:continue
        oz=hashlib.sha1((SURUM+SES+'\n'.join(s)).encode()).hexdigest()[:10];yol=f'ses/yazi/{i}.mp3'
        if '--hepsi' not in sys.argv and j.get(i,{}).get('oz')==oz and os.path.exists(f'{K}/{yol}'):continue
        m=m or motor();j[i]={'ses':yol,'oz':oz,'sn':uret(m,s,f'{K}/{yol}')};print(i,j[i])
    if '--metin' not in sys.argv:json.dump(j,open(jy,'w'),ensure_ascii=False,indent=1,sort_keys=True)
if __name__=='__main__':ana()
