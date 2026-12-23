"""23 Aralık 2026 · Barış: "ilkokula uygun olanlar hepsi ilkokul kademesinde, ortaokul akademide olsun."
Var olan bölümler korunur, yalnız sınıf kategorileri EKLENİR. Kademe; çalışmanın açıklamasından ya da dosyasındaki sınıf seçeneklerinden alındı."""
import json
A='A';H='A12345678';I='A1234';S='12345678'
K={}
def ver(k,kodlar):
    for x in kodlar.split():K[x]=k
ver(H,'kivilZ uyanan murekk DmrzT8 p2n4BI MPxXQ8 HcrsdO OTQoQz BfECxr 9cLIIg YDYWJF nmweUp gf41WI fNn49u DLeg72 1YieHj cikw0m NKO0Zj ZtM1aw HUUNLc YPK98i NSuiuS RNffEf hyQZjk bBiB9t uSzdJo xqTrHs a500jl FkQHz4 6j7BB0 vpo3AT 2FSTHT z1o1xH G5bDA1 06521X IFcLEU jOX156 E1ohdq lR5Y0F MoXkh6 vat9su lOgObQ CG8npf bdBall CgMXBd Shh1oM KXMOCL XckPoN xn5IAC a8NPf1 MJBtuy WFQsQj qcfBDE AlFf7x YK0zgr 1aLHhm 75D1Y0 GWZoCA csJ2Cd 08nrEr FdYjbq akinti kivilB')
ver('A1234567','5hER77')
ver(S,'VRGCO1 mmmDYc YccXQn Hdbag1 aLjAgz mQ3iJX cbZB9e YpA3db 3f4rgR 8TsiPV')
ver('123','aK0QkV KcaduD')
ver('A12','xCACdr AMJE5y WUfxHd eVgDg5 0fW61V Eaq92p osmwHd ZbHdKt')
ver(I,'6iaqYU XtwjuT sXyOLA 0dEj1r vX7sgX')
ver('5678','INUIYC dKetlE')
ver('345678','MRe37Y SKlf22 CndS24 LkRXi9 jqNPP8 7yyh3Q TGnUOF 26wE8Y')
ver('2345678','keruVn pp7Htb HCd27u ppzTBN')
ver('45678','0BaSMB')
ver('12','5rfGW2 T2zz8V')
ver('1234','GHSCng 6qOoIQ YQvNF5 r7NmRI NG5UFl Lx5ndX')
ver('5','f7cJH2');ver('8','vIHltD');ver('A1','IBqmb6 578NTP');ver('A','aVUYTo');ver('34','KSW0D6')
# bilerek dışarıda: Bana Özel örnekleri, yetişkin/öğretmen araçları (DIR Floortime, EduPanel, Pro Tahta, Öğretmen Çantası, Nöro Laboratuvar, Konuşan Kartlar, 0-6 Yaş Analiz, 8 Basamaklı Sistem)
def ad(c):return 'Anaokulu' if c=='A' else c+'. Sınıf'
y=json.load(open('veri/icerik-yedek.json'));P=y['projeler']
u=json.load(open('veri/claude-istekleri-uygulanan.json'));u=u.get('istekler',u)
h=open('veri/claude-istekleri.json').read();d=json.loads(h);D={i['id']:i for i in d['istekler']}
# kartı açılmış ama yedeğe girmemiş bugünkü oyunlar
for i,t in(('2026-12-23-kivil-firtina','2026-12-23T06:09:30.000Z'),('2026-12-23-akinti-kanyon','2026-12-23T06:54:30.000Z'),('2026-12-23-kivil-bilgi-adalari','2026-12-23T07:27:30.000Z')):
    b=D[i].get('belge') or u[i].get('belge');assert b,(i,u[i])
    if b not in P:P[b]={**D[i]['alanlar'],'tarih':t};print('yedeğe eklendi',b,P[b]['baslik'],P[b]['kategoriler'])
    if i.endswith('firtina'):K[b[:6]]=H
n=0;kul=set()
for k,v in P.items():
    if v.get('arsivlendi'):continue
    kod=K.get(k[:6])
    if not kod:continue
    kul.add(k[:6]);es=list(dict.fromkeys([q for q in (v.get('kategoriler') or [])+[v.get('kategori')] if q]))
    ye=es+[ad(c) for c in kod if ad(c) not in es]
    if ye==es and v.get('kategoriler'):continue
    v['kategoriler']=ye;n+=1
    d['istekler'].append({'id':'2026-12-23-kademe-'+k[:20],'koleksiyon':'projeler','belge':k,'tur':'guncelle','alanlar':{'kategoriler':ye},'not':"Barış (23.12 10:28): 'ilkokula uygun olanlar hepsi ilkokul kademesinde, ortaokul akademide olsun.' Eski bölümler korundu, sınıflar eklendi."})
print('eşleşmeyen kod:',set(K)-kul,'güncellenen',n)
def yaz(p,o,nl):open(p,'w').write(json.dumps(o,ensure_ascii=False,indent=1)+('\n' if nl else ''))
q=open('veri/icerik-yedek.json').read().endswith('\n');yaz('veri/claude-istekleri.json',d,h.endswith('\n'));yaz('veri/icerik-yedek.json',y,q)
