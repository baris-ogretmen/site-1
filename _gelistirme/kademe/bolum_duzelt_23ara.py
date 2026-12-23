"""23 Ara 2026 12:03 · bağımsız denetim + Barış'ın istekleri. Yanlış bölümler çıkarıldı, eksikler eklendi, 'Akademik' bölümü açıldı."""
import json
y=json.load(open('veri/icerik-yedek.json'));h=json.load(open('veri/claude-istekleri.json'));D=json.load(open('/home/claude/aa/yi/denetim.json'))
SIRA=['Akademik','Oyunlar','Robotik','Kodlama','Satranç','Akıl Zeka','Yapay Zeka','BİLSEM']
AKA='cizeci yluitk X0cE4s 5w5ZL4 hU2KGz 2frGW9 EnLWWa 7GQjGM zWnuiu Muwsm7 U8lKwO yazili 31nbP1 mN2oSO csgAJf 0BVJwY Bo0l0u nhZdhL NXqbs3 5o6zgB f7cJH2 KSW0D6 I7ZyOi 2YKrk4 0dEj1r ahOUmt GOxmJw ztmpct FPbkoN lE7zQZ gmsWsY 1LRDin 9PUKhP 0dCz7C 6qOoIQ T2zz8V dJMEoj 5rfGW2 LbYhC3 wp3EXW a2wWvN J4HO91 0fqU8O bmUAUk zJmUjH HGyHdx f9L7iK HCd27u FdYjbq AUFvFu i748FB M9oKqo 5hG7LN f072lB PZ7G4M K4L04k 0G9fGL'.split()
def K(v):return list(dict.fromkeys(q for q in (v.get('kategoriler') or [])+[v.get('kategori')] if q))
deg={}
def bul(p):
    r=[(c,k) for c in('projeler','kaynaklar','videolar') for k in y[c] if k.startswith(p)];assert len(r)==1,(p,r);return r[0]
def al(c,k):return deg.setdefault((c,k),[K(y[c][k]),y[c][k].get('kategori')])
for x in D:
    c,k=bul(x['id']);e=[q for q in x['ekle']];z=[q for q in x['cikar']]
    if x['id'].startswith('A99Jtu'):continue                       # Oyunlar'a eklenmedi (ders içerikli)
    if x['emin']!='yüksek':z=[q for q in z if q!='Özel Eğitim']      # Barış'ın kendi koyduğu yer silinmez
    d=al(c,k);d[0]=[q for q in d[0] if q not in z]+[q for q in e if q not in d[0]]
for p in('INUIYC','kivilBil'):d=al(*bul(p));d[0]=[q for q in d[0] if q!='Yapay Zeka']   # konusu yalnız YZ değil
for p,q in(('7HUpkP','Kitaplık'),('61CIwL','Öğretmen')):d=al(*bul(p));d[0]=d[0]+[q]
for p in AKA:
    d=al(*bul(p))
    if 'Akademik' not in d[0]:d[0]=['Akademik']+d[0]
n=0
for (c,k),(L,kt) in deg.items():
    if 'Bana Özel' in L:continue
    s=[q for q in L if q[0].isdigit()];L=[q for q in L if not q[0].isdigit() and q!='Anaokulu']+(['Anaokulu'] if 'Anaokulu' in L else [])+sorted(s)
    a={}
    if L!=(y[c][k].get('kategoriler') or []):a['kategoriler']=L
    if kt and kt not in L:a['kategori']=L[0]
    if not a:continue
    y[c][k].update(a);n+=1;h['istekler'].append({'id':'2026-12-23-bolum2-'+k[:20],'koleksiyon':c,'belge':k,'tur':'guncelle','alanlar':a,'not':"Barış (23.12 12:03): bölümler içeriğe göre düzeltildi (bağımsız denetim)."})
for p,o in(('veri/icerik-yedek.json',y),('veri/claude-istekleri.json',h)):open(p,'w').write(json.dumps(o,ensure_ascii=False,indent=1)+'\n')
print('değişen',n)
for b in('Yapay Zeka','BİLSEM','Akademik','Robotik'):
    L=[v['baslik'][:34] for c in('projeler','kaynaklar') for v in y[c].values() if isinstance(v,dict) and not v.get('arsivlendi') and b in K(v)];print(b,len(L),L if len(L)<25 else '')
