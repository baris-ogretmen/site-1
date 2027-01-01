# Ebeveyn Köşesi yazılarını tek kalıpla üretir (Barış, 29 Kas 2026: renkli vurgu + sıralı seri).
# Çıktı: yazilar.json (belge id → icerik). Metinler Barış'ın kendi yazılarından korunur; ayet/hadis kutuları eklenir.
import json, html, sys
SIRA = [  # (no, kısa ad, belge id ya da None=yakında)
 (1,'Dirilten Eğitim','Wfg2fsDuvhdJ7wMx13rH'),(2,'Nebevi Eğitim Modeli','POXJB8GBaLEutQdL80Ey'),
 (3,'Tevhid','FTYXLq97Le3lmkGaM7tq'),(4,'Merhamet','c0xKd73v9sLhsShdnuh1'),(5,'Muhabbet','2diO22reRcmCqOjoxYpe'),(6,'Adalet','GoQcW6JSjYtPs00HP5Yr'),(7,'Vefa','saSdYKTIv07tVPMH93Nt'),
 (8,'Uyku Ahlakı','MkoSFYm1y80nCTQc8BgI'),(9,'Helal Lokma','ijhQA1wWOHtkvS8ivegl'),(10,'Bir İnsan İnşa Etmek','0peZokHH5QmG7PdrvXHR'),(11,'Çocuk Gördüğünü Yapar','PU3WknnXFwzXEu5K3WPP'),
 (12,"Evler Dâru'l-Erkam",'es6YGMaSyJjxwN6aT0DW'),(13,'Düşünen Çocuk','n77q4UEdQ9Oe3jBk3l6j'),(14,'Kalbi Doyan Çocuk',None)]
SERI = {1:'Asli Kodlarımıza Dönüş',2:'Evde Nebevi Eğitim',3:"Dâru'l-Erkam İlkeleri"}
def seri_of(n): return 1 if n<=7 else (2 if n<=11 else 3)

def sirasi(n, renk):
    def li(no,ad,bid):
        if no==n: return f'<b style="background:{renk};color:#fff;padding:2px 8px;border-radius:8px;white-space:nowrap;">{no}. {ad}</b>'
        if bid is None: return f'<span style="color:#94a3b8;white-space:nowrap;">{no}. {ad} 🔒</span>'
        return f'<span style="color:#334155;white-space:nowrap;">{no}. {ad}</span>'
    g1=' · '.join(li(*x) for x in SIRA if x[0]<=7); g2=' · '.join(li(*x) for x in SIRA if 7<x[0]<=11); g3=' · '.join(li(*x) for x in SIRA if x[0]>11)
    sonraki=[x for x in SIRA if x[0]==n+1]
    s = f'<span style="color:#64748b;">Sıradaki yazı: <b style="color:{renk};">{sonraki[0][1]}</b>{" (yakında)" if sonraki[0][2] is None else ""}</span>' if sonraki else '<span style="color:#64748b;">Sırada: Dâru\'l-Erkam ilkeleri (yakında)</span>'
    return f'''    <div style="margin-top: 35px; background: rgba(255,255,255,0.75); border-radius: 16px; padding: 14px 16px; font-size: 0.85rem; line-height: 1.9; color: #334155;">
        <div style="font-weight: 800; margin-bottom: 4px;">📚 Okuma sırası</div>
        <div><span style="font-weight:700;color:#64748b;">{SERI[1]}:</span> {g1}</div>
        <div><span style="font-weight:700;color:#64748b;">{SERI[2]}:</span> {g2}</div>
        <div><span style="font-weight:700;color:#64748b;">{SERI[3]}:</span> {g3}</div>
        <div style="margin-top:6px;">{s}</div>
    </div>
'''

def kutu(r, etiket, metin, kaynak, alt=''):
    return f'''    <div style="background: #ffffff; border: 3px dashed {r['c1']}; border-radius: 20px; padding: 22px 18px 18px; margin: 10px 0 24px; text-align: center; position: relative; box-shadow: 0 8px 20px -12px {r['c1']};">
        <span style="position: absolute; top: -15px; left: 50%; transform: translateX(-50%); background: {r['c1']}; color: #fff; font-weight: 800; font-size: 0.8rem; padding: 4px 14px; border-radius: 999px; white-space: nowrap;">{etiket}</span>
        <div style="font-size: 1.12rem; line-height: 1.6; font-weight: 800; color: {r['koyu']}; font-style: italic;">{metin}</div>
        <div style="margin-top: 8px; font-size: 0.85rem; color: {r['c2']}; font-weight: 700;">{kaynak}</div>{alt}
    </div>
'''
def p(t): return f'    <p style="color: #334155; line-height: 1.7; font-size: 1rem; margin: 0 0 18px;">{t}</p>\n'
def v(r,t): return f'<span style="color: {r["c2"]}; font-weight: 800;">{t}</span>'

def yazi(n, r, baslik_html, govde, alinti, altin, kaynaklar):
    l1,l2,l3a,l3b,l3c = alinti
    return f'''<div style="font-family: 'Segoe UI', sans-serif; max-width: 100%; background: linear-gradient(160deg, {r['bg1']} 0%, {r['bg2']} 55%, {r['bg3']} 100%); padding: 25px; border-radius: 25px; border: 2px solid {r['cer']}; box-shadow: 0 10px 30px -10px {r['c1']}55;">
    <div style="text-align: center; margin-bottom: 12px;"><span style="display: inline-block; background: {r['c1']}; color: #fff; font-weight: 800; font-size: 0.78rem; padding: 5px 14px; border-radius: 999px; letter-spacing: .3px;">{SERI[seri_of(n)]} · {n}. Yazı</span></div>
    <h2 style="text-align: center; color: {r['koyu']}; font-weight: 900; font-size: 1.8rem; margin: 0 0 10px; line-height: 1.3;">
        {baslik_html}
    </h2>
    <p style="text-align: center; color: #94a3b8; font-style: italic; font-size: 0.85rem; margin-bottom: 25px;">
        (Uzun yazılar okunmadığı için kısa kesilmiştir.)
    </p>
{govde}    <div style="border: 3px dashed {r['c1']}; background-color: #ffffff; border-radius: 20px; padding: 30px 20px; text-align: center; color: {r['koyu']}; position: relative; margin-top: 30px;">
        <span style="display: block; font-size: 40px; color: {r['c1']}; position: absolute; top: -25px; left: 50%; transform: translateX(-50%); background: #ffffff; padding: 0 15px; line-height: 1;">❝</span>
        <div style="font-weight: 800; font-size: 1.1rem; margin-bottom: 25px; line-height: 1.8; border-bottom: 1px solid {r['c1']}33; padding-bottom: 15px;">
            {l1} <br>
            {l2} <br>
            <span style="background-color: {r['c2']}; color: white; padding: 3px 10px; border-radius: 6px;">{l3a}</span> değil, <span style="background-color: #1e293b; color: white; padding: 3px 10px; border-radius: 6px;">{l3b}</span> {l3c}
        </div>
        <p style="font-weight: 600; font-size: 1rem; line-height: 1.5; font-style: italic; margin: 0;">
            "{altin}"
        </p>
        <span style="display: block; font-size: 40px; color: {r['c1']}; position: absolute; bottom: -35px; left: 50%; transform: translateX(-50%); background: #ffffff; padding: 0 15px; line-height: 1;">❞</span>
    </div>
{sirasi(n, r['c2'])}    <div style="margin-top: 25px; text-align: center;">
        <div style="font-size: 1rem; color: #334155; font-weight: 800; letter-spacing: 0.5px;">Barış Öğretmen</div>
        <div style="font-size: 0.8rem; color: #64748b; font-weight: 500;">Eğitim Teknoloğu</div>
    </div>
    <p style="margin-top: 20px; font-size: 0.72rem; color: #94a3b8; line-height: 1.5; text-align: left;">
        Kaynaklar: {kaynaklar}
    </p>
</div>
'''
def a2(r,a,b): return f'{a}, <span style="color:{r["c2"]};">{b}</span>.'

R = {
 'teal':  dict(c1='#0d9488',c2='#0f766e',koyu='#134e4a',bg1='#f0fdfa',bg2='#ccfbf1',bg3='#ecfeff',cer='#99f6e4'),
 'amber': dict(c1='#d97706',c2='#b45309',koyu='#78350f',bg1='#fffbeb',bg2='#fef3c7',bg3='#fff7ed',cer='#fcd34d'),
 'mor':   dict(c1='#7c3aed',c2='#6d28d9',koyu='#3b0764',bg1='#f5f3ff',bg2='#ede9fe',bg3='#fdf4ff',cer='#c4b5fd'),
 'pembe': dict(c1='#db2777',c2='#be185d',koyu='#831843',bg1='#fdf2f8',bg2='#fce7f3',bg3='#fff7ed',cer='#fbcfe8'),
 'gece':  dict(c1='#4f46e5',c2='#4338ca',koyu='#1e1b4b',bg1='#eef2ff',bg2='#e0e7ff',bg3='#f5f3ff',cer='#a5b4fc'),
 'yesil': dict(c1='#16a34a',c2='#15803d',koyu='#14532d',bg1='#f0fdf4',bg2='#dcfce7',bg3='#fefce8',cer='#86efac'),
 'turuncu':dict(c1='#ea580c',c2='#c2410c',koyu='#7c2d12',bg1='#fff7ed',bg2='#ffedd5',bg3='#fefce8',cer='#fdba74'),
 'mavi':  dict(c1='#2563eb',c2='#1d4ed8',koyu='#1e3a8a',bg1='#eff6ff',bg2='#dbeafe',bg3='#f0f9ff',cer='#93c5fd'),
 'camgobegi':dict(c1='#0891b2',c2='#0e7490',koyu='#164e63',bg1='#ecfeff',bg2='#cffafe',bg3='#f0f9ff',cer='#67e8f9'),
 'limon': dict(c1='#65a30d',c2='#4d7c0f',koyu='#365314',bg1='#f7fee7',bg2='#ecfccb',bg3='#fefce8',cer='#bef264'),
 'kahve': dict(c1='#8b5e34',c2='#6f4422',koyu='#3f2414',bg1='#fdf8f3',bg2='#f3e6d8',bg3='#fffbeb',cer='#d6b48c'),
 'eflatun':dict(c1='#a21caf',c2='#86198f',koyu='#4a044e',bg1='#fdf4ff',bg2='#fae8ff',bg3='#fff7ed',cer='#f0abfc'),
 'kirmizi':dict(c1='#dc2626',c2='#b91c1c',koyu='#7f1d1d',bg1='#fef2f2',bg2='#fee2e2',bg3='#fff7ed',cer='#fca5a5'),
}
cikti = {}
# 1
r=R['teal']
kod=' '.join(f'<span style="display:inline-block;margin:3px 2px;background:#fff;border:2px solid {r["c1"]};color:{r["c2"]};font-weight:800;padding:3px 10px;border-radius:999px;font-size:.9rem;">{i}. {k}</span>' for i,k in enumerate(['Tevhid','Merhamet','Muhabbet','Adalet','Vefa'],1))
cikti['Wfg2fsDuvhdJ7wMx13rH']=yazi(1,r,'Öldüren Değil, Dirilten Eğitim: <br>Asli Kodlarımıza Dönüş',
 p(f'Bizim hayalimizdeki eğitim; insanı sadece akademik basamaklarda yükselten değil, onu {v(r,"“asli kodlarına”")} döndüren manevi bir inşadır. İnsanlık binası ancak beş temel esas üzerine kurulursa ayakta kalır:')+
 f'    <div style="text-align:center;margin:-6px 0 22px;">{kod}</div>\n'+
 kutu(r,'📜 Hadis-i Şerif','“Her çocuk fıtrat üzere doğar.”','Buhârî, Cenâiz 79 · Müslim, Kader 22',
      '\n        <div style="margin-top:10px;font-size:.92rem;color:#334155;line-height:1.55;">Asli kod dediğimiz şey işte bu fıtrattır: Çocuğa yabancı bir şey yüklemiyoruz; onda zaten var olanı koruyup büyütüyoruz.</div>')+
 p(f'Biz muallimlerin asli vazifesi, elimizdeki ham kömürü sabırla işleyip paha biçilemez bir {v(r,"ELMASA")} dönüştürmektir. Ancak ne acıdır ki; bazen elmas parlaklığıyla bize emanet edilen yavrularımızı, yanlış yöntemlerle kömürleştiriyoruz.')+
 p(f'Bize düşen; çocuğu yüzünden değil, manasından okumak; onu tahrif etmek değil, hak ettiği en güzel makama taşımaktır. {v(r,"Dirilten eğitim, işte bu okumayı doğru yapma sanatıdır.")}'),
 (a2(r,'Öğretiyoruz','yetiştiremiyoruz'),a2(r,'Dolduruyoruz','diriltemiyoruz'),'MANAYI','YÜZEYİ','okuyoruz.'),
 "Her öğrenci, Allah'ın yarattığı eşsiz bir ayettir (işarettir); onu yüzünden değil, manasından okuruz.",
 'Buhârî, Cenâiz 79 (no. 1358) · Müslim, Kader 22 (no. 2658) · Muhammed Emin Yıldırım, <i>Nebevî Eğitim Modeli Dâru\'l-Erkam</i>, Siyer Yayınları.')
# 2
r=R['amber']
cikti['POXJB8GBaLEutQdL80Ey']=yazi(2,r,'Niçin <br>Nebevi Eğitim Modeli?',
 p(f'Yıllarımı okul öncesi eğitime adamış bir eğitimci olarak; bilimin ışığında, dünyaca kabul görmüş modelleri bizzat sahada uyguladım. {v(r,"Montessori, Waldorf, HighScope, Reggio Emilia")}... ve daha sayamadığım pek çoğunu tecrübe edip artı yönlerini heybemize aldık.')+
 p(f'Ancak gördüm ki mevcut sistem, çocuğu sürekli bir yarış atı gibi koşturuyor ve sadece {v(r,"BEYNİNE")} yükleniyor. Zihni dolu ama ruhu aç nesiller yetişiyor.')+
 kutu(r,'📖 Ayet-i Kerime','“Andolsun, Allah\'ın Resûlünde sizin için (…) güzel bir örnek vardır.”','Ahzâb, 21')+
 p(f'“Bizi yaratan elbet yolumuzu da gösterendir. Yapan bilir, bilen konuşur.” (Kur\'an da sorar: “Yaratan bilmez mi?” Mülk, 14) İşte bu düsturdan yola çıkarak çocuğun beyninin yanına paha biçilemez bir {v(r,"KALP")} de koyduk. Sadece zeki değil; merhametli ve muhabbetli çocuklar yetiştirmek için evrensel doğruları kendi inanç ve kültür köklerimizle mayaladık ve {v(r,"Nebevi Eğitim Modeli")}\'ni seçtik.'),
 (a2(r,'Koşturuyoruz','yetiştiremiyoruz'),a2(r,'Dolduruyoruz','doyuramıyoruz'),'KALBİ','yalnız BEYNİ','besliyoruz.'),
 'Bizi yaratan elbet yolumuzu da gösterendir. Yapan bilir, bilen konuşur.',
 "Ahzâb 33/21 ve Mülk 67/14 (Diyanet İşleri Meali) · Muhammed Emin Yıldırım, <i>Nebevî Eğitim Modeli Dâru'l-Erkam: Vahyin Nüzul Sürecinde Şahsiyet Eğitimi</i>, Siyer Yayınları.")
# 3
r=R['mor']
cikti['FTYXLq97Le3lmkGaM7tq']=yazi(3,r,'Önce Tevhid: <br>Korkuyla Değil, Sevgiyle',
 p(f'Asli kodlarımızın ilki {v(r,"tevhid")}. Mekke\'de önce kalpler imanla inşa edildi; helal ve haram hükümleri çoğunlukla sonra, Medine\'de geldi. Dâru\'l-Erkam bu terbiyenin ilk okuluydu. Hz. Âişe bunu şöyle anlatır:')+
 kutu(r,'📜 Hz. Âişe anlatıyor','“İlk inen ‘İçki içmeyin’ olsaydı, ‘Asla bırakmayız’ derlerdi.”','Buhârî, Fedâilü\'l-Kur\'ân 6 (no. 4993)')+
 p(f'Bilim de aynı kapıyı gösteriyor: Anne-babasını şefkatli algılayan çocuk, Rabbini de şefkatli algılama eğiliminde; bağırma, tehdit gibi güce dayalı disiplin ise özellikle kız çocuklarında daha az şefkatli bir Rab algısıyla ilişkili bulunmuş (Dickie vd., 1997). {v(r,"Çocuk sevgiyi önce evde tanır.")}'),
 (a2(r,'Korkutuyoruz','sevdirmiyoruz'),a2(r,'Yasaklıyoruz','yakınlaştırmıyoruz'),'KALBİ','KURALI','öne koyuyoruz.'),
 'Çocuk Rabbini, önce anne-babasının şefkatli yüzünde tanır.',
 "Buhârî, Fedâilü'l-Kur'ân 6 (no. 4993) · Muhammed Emin Yıldırım, <i>Nebevî Eğitim Modeli Dâru'l-Erkam</i>, Siyer Yayınları · Dickie, J. R. vd. (1997). Parent-child relationships and children's images of God. <i>Journal for the Scientific Study of Religion</i>, 36(1), 25–43.")
# 4
r=R['pembe']
cikti['c0xKd73v9sLhsShdnuh1']=yazi(4,r,'Merhamet: <br>Kırmadan Düzeltmek',
 p(f'Asli kodlarımızın ikincisi {v(r,"merhamet")}. Merhamet hatayı görmezden gelmek değildir; hatayı düzeltirken insanı kırmamaktır. Namazda bilmeden konuşan Muâviye b. Hakem, Peygamberimizin (s.a.v) onu nasıl uyardığını şöyle anlatır:')+
 kutu(r,'📜 Bir sahabi anlatıyor','“Ne ondan önce ne de ondan sonra, ondan daha güzel öğreten bir öğretmen görmedim. Vallahi ne beni azarladı, ne dövdü, ne de sövdü.”','Müslim, Mesâcid 33 (no. 537)')+
 p(f'Bilim de aynı yeri gösteriyor: 13–14 yaşlarındaki yaklaşık bin ergen iki yıl izlendiğinde, bağırmak ve hakaret etmek gibi sert sözlü disiplin daha fazla davranış sorunu ve depresif belirtiyle ilişkili bulundu; anne-babanın sıcak bir ilişkisi olması bile bu etkiyi azaltmadı (Wang ve Kenny, 2014). Sert söz {v(r,"hatayı değil, çocuğu")} kırar.'),
 (a2(r,'Bağırıyoruz','düzeltemiyoruz'),a2(r,'Kızıyoruz','kazanamıyoruz'),'HATAYI','ÇOCUĞU','hedef alıyoruz.'),
 'Merhamet, yanlışı görmezden gelmek değil; çocuğu kırmadan düzeltmektir.',
 "Müslim, Mesâcid 33 (no. 537) · Muhammed Emin Yıldırım, <i>Nebevî Eğitim Modeli Dâru'l-Erkam: Vahyin Nüzul Sürecinde Şahsiyet Eğitimi</i>, Siyer Yayınları · Wang, M.-T. ve Kenny, S. (2014). Longitudinal links between fathers' and mothers' harsh verbal discipline and adolescents' conduct problems and depressive symptoms. <i>Child Development</i>, 85(3), 908–923.")
# 5
r=R['kirmizi']
_id5=[x for x in SIRA if x[0]==5][0][2] or 'YENI-5'
cikti[_id5]=yazi(5,r,'Muhabbet: <br>Sevgi Kalpte Saklı Kalmasın',
 p(f'Asli kodlarımızın üçüncüsü {v(r,"muhabbet")}. Çoğumuz çocuğumuzu çok severiz ama bunu göstermeyi “nasılsa biliyor” diye erteleriz. Peygamberimiz (s.a.v) torunu Hasan\'ı öptüğünde yanındaki biri, “Benim on çocuğum var, hiçbirini öpmedim” dedi. Peygamberimiz ona baktı ve buyurdu: {v(r,"“Merhamet etmeyene merhamet olunmaz.”")}')+
 kutu(r,'📜 Hadis-i Şerif','“Biriniz kardeşini severse, onu sevdiğini kendisine bildirsin.”','Ebû Dâvûd, Edeb 113 (no. 5124) · Tirmizî, Zühd 54 (no. 2392)',
      '\n        <div style="margin-top:10px;font-size:.92rem;color:#334155;line-height:1.55;">Sevgi bilinmekle kalmaz; söylenir, sarılınır, zaman ayrılır.</div>')+
 p(f'Bilim de sevginin gösterilmesini önemsiyor: 8 aylıkken annesinin ona sıcak ve şefkatli davrandığı gözlenen kişilerin, 30\'lu yaşlarında daha az kaygı ve sıkıntı yaşadığı bulundu (Maselko vd., 2011). Bu bir ilişki bulgusudur, tek başına sebep değildir; ama yönü açık: {v(r,"Sevgiyi hisseden çocuk, sağlam bir zemine basar.")}'),
 (a2(r,'Seviyoruz','söylemeyi unutuyoruz'),a2(r,'Yoruluyoruz','sarılmayı erteliyoruz'),'EŞYAYI','ZAMANI','çoğaltalım.'),
 'Muhabbet kalpte saklı kalmaz; sözle, sarılmayla ve ayrılan zamanla çocuğa ulaşır.',
 "Buhârî, Edeb 18 (no. 5997) · Müslim, Fedâil 65 (no. 2318) · Ebû Dâvûd, Edeb 113 (no. 5124) · Tirmizî, Zühd 54 (no. 2392) · Muhammed Emin Yıldırım, <i>Nebevî Eğitim Modeli Dâru'l-Erkam</i>, Siyer Yayınları · Maselko, J., Kubzansky, L., Lipsitt, L. ve Buka, S. L. (2011). Mother's affection at 8 months predicts emotional distress in adulthood. <i>Journal of Epidemiology and Community Health</i>, 65(7), 621–625.")
# 6
r=R['camgobegi']
_id6=[x for x in SIRA if x[0]==6][0][2] or 'YENI-6'
cikti[_id6]=yazi(6,r,'Adalet: <br>Kıyaslamadan Sevmek',
 p(f'Asli kodlarımızın dördüncüsü {v(r,"adalet")}. Adalet önce evde, kardeşler arasında öğrenilir. Bir baba, oğullarından birine bir hediye verip Peygamberimizi (s.a.v) buna şahit tutmak istedi. Peygamberimiz sordu: “Bütün çocuklarına böyle verdin mi?” “Hayır” deyince şöyle buyurdu:')+
 kutu(r,'📜 Hadis-i Şerif','“Allah\'a karşı gelmekten sakının ve çocuklarınız arasında adaletli olun.”','Buhârî, Hibe 13 · Müslim, Hibât (no. 1623)',
      '\n        <div style="margin-top:10px;font-size:.92rem;color:#334155;line-height:1.55;">Baba hediyesini geri aldı. Kur\'an da aynı şeyi söyler: <b>“Âdil olun. Bu, Allah\'a karşı gelmekten sakınmaya daha yakındır.”</b> (Mâide, 8)</div>')+
 p(f'Adalet her zaman herkese aynısını vermek değildir; küçüğün ihtiyacı başka, büyüğünkü başkadır. Bilim burada önemli bir ayrıntı gösteriyor: Kardeşine farklı davranıldığını fark eden çocukların çoğu, bunun sebebini (yaş, ihtiyaç) anladığında durumu adil buluyor; farkı haksız bulanlarda ise kardeş ilişkisi daha sorunlu (Kowal ve Kramer, 1997). Yani {v(r,"sebebini anlatmak da adaletin parçası.")}'),
 (a2(r,'Seviyoruz','ama bazen kıyaslıyoruz'),a2(r,'Paylaştırıyoruz','sebebini anlatmayı unutuyoruz'),'KIYASI','İHTİYACI','gözetelim.'),
 'Adalet herkese aynı ayakkabıyı vermek değil; her çocuğa ayağına uygun olanı verip nedenini anlatmaktır.',
 "Buhârî, Hibe 13 (no. 2587) · Müslim, Hibât (no. 1623) · Mâide 5/8 (Diyanet İşleri Meali) · Muhammed Emin Yıldırım, <i>Nebevî Eğitim Modeli Dâru'l-Erkam</i>, Siyer Yayınları · Kowal, A. ve Kramer, L. (1997). Children's understanding of parental differential treatment. <i>Child Development</i>, 68(1), 113–126.")
# 7
r=R['limon']
_id7=[x for x in SIRA if x[0]==7][0][2] or 'YENI-7'
cikti[_id7]=yazi(7,r,'Vefa: <br>Küçük Sözleri Tutmak',
 p(f'Asli kodlarımızın beşincisi {v(r,"vefa")}. Vefa; sevdiğini ve iyiliği unutmamak, verdiği sözde durmaktır. Peygamberimiz (s.a.v), Hz. Hatice\'yi vefatından yıllar sonra bile sevgiyle anar, onun dostlarını da unutmazdı. Hz. Âişe şöyle anlatır:')+
 kutu(r,'📜 Hz. Âişe anlatıyor','“Çoğu kez koyun keser, onu parçalara ayırır, sonra Hatice\'nin dostlarına gönderirdi.”','Buhârî, Menâkıbü\'l-ensâr 20 (no. 3818)',
      '\n        <div style="margin-top:10px;font-size:.92rem;color:#334155;line-height:1.55;">Kur\'an da söze vefayı hatırlatır: <b>“(…) verdiğiniz sözü de yerine getirin. Çünkü söz (veren sözünden) sorumludur.”</b> (İsrâ, 34)</div>')+
 p(f'Çocuk için vefa küçük sözlerle başlar: “Akşam oynarız”, “Yarın gideriz.” Bir deneyde araştırmacı, 3–5 yaşındaki 28 çocuğa güzel boyalar ve çıkartmalar getireceğine söz verdi; yarısına getirdi, yarısına getirmedi. Sonra önlerine bir şekerleme koydu: Beklerlerse iki tane alacaklardı. Sözü tutulanlar ortalama 12 dakika bekledi, tutulmayanlar 3 dakika (Kidd vd., 2013). Küçük bir deney ama düşündürücü: {v(r,"Çocuk, güvendiği sözü daha kolay bekliyor.")} Her sözü tutamayabiliriz; o zaman sebebini söyler, özür diler, telafi ederiz. Bu da vefadır.'),
 (a2(r,'Söz veriyoruz','bazen unutuyoruz'),a2(r,'Seviyoruz','aramayı erteliyoruz'),'KUSURU','İYİLİĞİ','hatırlayalım.'),
 'Çocuk vefayı, kendisine verilen küçük sözler tutuldukça öğrenir.',
 "Buhârî, Menâkıbü'l-ensâr 20 (no. 3818) · Müslim, Fedâilü's-sahâbe 75 (no. 2435) · İsrâ 17/34 (Diyanet İşleri Meali [Yeni]) · Muhammed Emin Yıldırım, <i>Nebevî Eğitim Modeli Dâru'l-Erkam</i>, Siyer Yayınları · Kidd, C., Palmeri, H. ve Aslin, R. N. (2013). Rational snacking: Young children's decision-making on the marshmallow task is moderated by beliefs about environmental reliability. <i>Cognition</i>, 126(1), 109–114.")
# 8
r=R['gece']
cikti['MkoSFYm1y80nCTQc8BgI']=yazi(8,r,"Kur'an'dan Önce <br>Uyku Ahlakı",
 p(f'Anne-baba olarak çoğu zaman bir {v(r,"patinaj")} hâlindeyiz. Çabalıyoruz, yoruluyoruz ama duvara çarpıp duruyoruz. Neden? Çünkü insanı asli kodlarına, yani fıtratına döndüremiyoruz. Bir insan inşa edeceksek önce temelden başlamalıyız; işte bu yüzden {v(r,"0–6 yaş")} hayati önem taşır.')+
 p(f'Belki garip gelecek ama ben diyorum ki: {v(r,"Kur\'an\'dan önce uyku ahlakı gelir.")} Bu, Kur\'an\'ın önemsizliğinden değil; onu taşıyacak bedenin ve zihnin inşasının gerekliliğindendir. Uykusu düzensiz, sınırları belirsiz bir çocuğa neyi yüklerseniz yükleyin, o bina sağlam durmaz.')+
 kutu(r,'📖 Ayet-i Kerime','“Uykunuzu bir dinlenme (sebebi) kıldık.”','Nebe, 9',
      '\n        <div style="margin-top:10px;font-size:.92rem;color:#334155;line-height:1.55;">Peygamberimiz (s.a.v) de yatsıdan önce uyumayı ve yatsıdan sonra konuşmayı (sohbet etmeyi) hoş görmezdi (Buhârî, Mevâkît 23).</div>')+
 p(f'Bilim de düzenli ve yeterli uykunun önemini vurguluyor: Uzman uzlaşısına göre 3–5 yaş çocuklar günde {v(r,"10–13 saat")} (şekerleme dâhil) uyumalı; düzenli ve yeterli uyku dikkat, davranış ve öğrenmeyle ilişkili bulunuyor (Paruthi vd., 2016). Gelin önce çocuklarımızın ritmini kuralım.'),
 (a2(r,'Yüklüyoruz','dinlendirmiyoruz'),a2(r,'Uyutmuyoruz','uyandıramıyoruz'),'RİTMİ','PROGRAMI','büyütüyoruz.'),
 'Ritmi kurulan, fıtratına dönen çocuk; gerisini çok daha kolay alır.',
 "Nebe 78/9 (Diyanet İşleri Meali) · Buhârî, Mevâkîtü's-salât 23 (no. 568) · Paruthi, S. vd. (2016). Recommended amount of sleep for pediatric populations: A consensus statement of the American Academy of Sleep Medicine. <i>Journal of Clinical Sleep Medicine</i>, 12(6), 785–786.")
# 9
r=R['yesil']
cikti['ijhQA1wWOHtkvS8ivegl']=yazi(9,r,'Haram Yiyen <br>Helal Davranamaz',
 p(f'Kur\'an, temiz yemeyi {v(r,"salih amelle aynı ayette")} anar; temiz lokmanın yolu da helal kazançtır:')+
 kutu(r,'📖 Ayet-i Kerime','“Ey peygamberler! Temiz şeylerden yiyiniz ve iyi ameller işleyiniz.”','Mü\'minûn, 51',
      '\n        <div style="margin-top:10px;font-size:.92rem;color:#334155;line-height:1.55;">Peygamberimiz (s.a.v) de buyurur: <b>“Allah temizdir, ancak temiz olanı kabul eder.”</b> (Müslim, Zekât 65)</div>')+
 p(f'Lokma ile davranış arasındaki bu bağı çocuk en çok evde görür. Hakkı gözeten, izin isteyen, israf etmeyen bir sofra; çocuğa dürüstlüğü ders anlatmadan öğretir. Çünkü çocuk {v(r,"duyduğundan çok gördüğünü")} yapar (Bandura, 1977).'),
 (a2(r,'Kazanıyoruz','sorgulamıyoruz'),a2(r,'Doyuruyoruz','besleyemiyoruz'),'HELALİ','KOLAYI','seçiyoruz.'),
 'Çocuk ahlakı önce nasihatten değil, sofradan öğrenir.',
 "Mü'minûn 23/51 (Diyanet İşleri Meali) · Müslim, Zekât 65 (no. 1015) · Bandura, A. (1977). <i>Social Learning Theory</i>. Prentice Hall.")
# 10
r=R['turuncu']
cikti['0peZokHH5QmG7PdrvXHR']=yazi(10,r,'Bir İnsan İnşa Etmek: <br>Başrol müyüz, Figüran mı?',
 p(f'Eğitim; dünyanın {v(r,"en zor ama en önemli, en zahmetli ama en gerekli")} ve şüphesiz en uzun vadeli “insan yetiştirme” disiplinidir. Ancak bugün aynamıza baktığımızda, eğitimdeki durumumuzu özetleyen acı gerçeklerle yüzleşiyoruz.')+
 kutu(r,'📖 Ayet-i Kerime','“İnsan için ancak çalıştığı vardır.”','Necm, 39',
      '\n        <div style="margin-top:10px;font-size:.92rem;color:#334155;line-height:1.55;">Kendi hikâyesini yazan insan, emeğiyle özne olan insandır.</div>')+
 p(f'Kendi hikâyesini yazan nesiller yetiştirmek isterken, başkalarının yazdığı hikâyelerde {v(r,"figüran")} kalan bir toplum olma tehlikesiyle karşı karşıyayız. Çocuğu başrole taşımak, ona önce sorumluluk ve emeğin tadını yaşatmakla başlar.'),
 (a2(r,'Üretmiyoruz','tüketiyoruz'),a2(r,'Etkilemiyoruz','etkileniyoruz'),'ÖZNE','NESNE','oluyoruz.'),
 'Kendi hikâyesini yazan nesiller, önce kendi hikâyesini yazan yetişkinleri görür.',
 "Necm 53/39 (Diyanet İşleri Meali) · Muhammed Emin Yıldırım, <i>Nebevî Eğitim Modeli Dâru'l-Erkam</i>, Siyer Yayınları.")
# 11
r=R['mavi']
cikti['PU3WknnXFwzXEu5K3WPP']=yazi(11,r,'Çocuk Duyduğunu Değil, <br>Gördüğünü Yapar',
 p(f'Bu yazı “Başrol müyüz, Figüran mı?” sorusunun devamıdır: Özne olan çocuk, önce özne olan bir yetişkini izler. Psikolojinin yarım asırlık bulgusu net: Çocuk davranışı {v(r,"büyük ölçüde izleyerek, model alarak")} öğrenir (Bandura, 1977).')+
 kutu(r,'🔬 Bilim ne diyor?','Bir yetişkinin kendilerine yalan söylediğini gören 5–7 yaş çocuklarında, kuralı çiğneyenlerin oranı yaklaşık %60\'tan %80\'e; kuralı çiğneyip bunu yalanla örtenlerin oranı yaklaşık %60\'tan %90\'a çıktı.','3–7 yaş 186 çocukla deney · Hays ve Carver, 2014')+
 p(f'Peygamberimiz (s.a.v) bunu asırlar önce gösterdi: Çocuğunu “Gel, sana bir şey vereceğim” diye çağıran bir anneye, “Ne vermek istedin?” diye sordu. “Hurma” deyince şöyle buyurdu: {v(r,"“Eğer ona bir şey vermeseydin, sana bir yalan yazılırdı.”")} (Ebû Dâvûd, Edeb 88; hasen)'),
 (a2(r,'Anlatıyoruz','yaşatmıyoruz'),a2(r,'Öğütlüyoruz','örnek olmuyoruz'),'DOĞRUYU','KOLAYI','seçiyoruz.'),
 'Hakka saygı duyulan, izin istenen, emeğe değer verilen bir ev; dürüstlüğü ders anlatmadan öğretir.',
 "Ebû Dâvûd, Edeb 88 (no. 4991; hasen) · Bandura, A. (1977). <i>Social Learning Theory</i>. Prentice Hall. · Hays, C. ve Carver, L. J. (2014). Follow the liar: The effects of adult lies on children's honesty. <i>Developmental Science</i>, 17(6), 977–983.")
# 12
r=R['kahve']
_id12=[x for x in SIRA if x[0]==12][0][2] or 'YENI-12'
cikti[_id12]=yazi(12,r,"Evler <br>Dâru'l-Erkam Olabilir",
 p(f'Mekke\'nin ilk yıllarında Müslümanların bir okulu yoktu; bir {v(r,"evleri")} vardı. Safâ tepesinin eteğindeki bu ev Erkam b. Ebi\'l-Erkam\'ındı ve tarihe {v(r,"Dâru\'l-Erkam")}, yani “Erkam\'ın evi” diye geçti. İlk Müslümanlar burada toplanır, Peygamberimizden (s.a.v) Kur\'an\'ı ve imanı öğrenirdi. Yani İslam\'ın ilk okulu sıradan bir evdi.')+
 p(f'Bu yazıyla başlayan serinin sorusu şu: Bizim evlerimiz de böyle bir yer olabilir mi? Bunun için büyük bir program gerekmiyor; Peygamberimizin evdeki hâline bakmak iyi bir başlangıçtır. Hz. Âişe\'ye, “Peygamberimiz evinde ne yapardı?” diye sorulduğunda şöyle cevap verdi:')+
 kutu(r,'📜 Hz. Âişe anlatıyor','“Ev halkının işlerine yardım ederdi; namaz vakti gelince namaza çıkardı.”','Buhârî, Ezân 44 (no. 676)',
      '\n        <div style="margin-top:10px;font-size:.92rem;color:#334155;line-height:1.55;">Evin okulu önce bir derste değil, birlikte yapılan işte ve sofradaki sohbette başlar.</div>')+
 p(f'Bilim de evdeki sohbeti önemsiyor: 4–6 yaşındaki 36 çocukla yapılan bir çalışmada, evde yetişkinle karşılıklı konuşma (sırayla söz alma) sayısı yüksek olan çocukların beyninde dil bölgesinin (Broca alanı) daha etkin çalıştığı ve dil becerilerinin daha iyi olduğu görüldü; bu bağ, duydukları kelime sayısından daha güçlüydü (Romeo vd., 2018). Bu bir ilişki bulgusudur; sebep-sonuç göstermez ve küçük bir çalışmadır. Yine de düşündürücü: {v(r,"Çocukla karşılıklı konuşmak, ona yalnızca bir şeyler anlatmaktan daha değerli olabilir.")}'),
 (a2(r,'Eve geliyoruz','aklımız bazen işte kalıyor'),a2(r,'Çok anlatıyoruz','dinlemeye sıra gelmiyor'),'NASİHATİ','SOHBETİ','çoğaltalım.'),
 "İslam'ın ilk okulu bir evdi; çocuğumuzun ilk okulu da evimizdir.",
 "Buhârî, Ezân 44 (no. 676) · TDV İslâm Ansiklopedisi, “Dârülerkam” · Muhammed Emin Yıldırım, <i>Nebevî Eğitim Modeli Dâru'l-Erkam: Vahyin Nüzul Sürecinde Şahsiyet Eğitimi</i>, Siyer Yayınları · Romeo, R. R., Leonard, J. A., Robinson, S. T., West, M. R., Mackey, A. P., Rowe, M. L. ve Gabrieli, J. D. E. (2018). Beyond the 30-million-word gap: Children's conversational exposure is associated with language-related brain function. <i>Psychological Science</i>, 29(5), 700–710.")
# 13
r=R['eflatun']
_id13=[x for x in SIRA if x[0]==13][0][2] or 'YENI-13'
cikti[_id13]=yazi(13,r,"Düşünen Çocuk: <br>Cevap Vermeden Önce Sormak",
 p(f'Geçen yazıda, evin okulunun önce sohbette başladığını söylemiştik. Bu yazıda o sohbetin en güzel yerine bakıyoruz: {v(r,"çocuğun sorusuna.")}')+
 p(f'“Anne, ay neden bizi takip ediyor?” Gün içinde böyle çok soru duyarız; bazen hemen cevaplar, bazen “sonra” deriz. Oysa soru, {v(r,"düşünen aklın kapıyı çalmasıdır.")} Peygamberimiz (s.a.v) de öğretirken zaman zaman önce soru sorardı. Bir gün yanındakilere şöyle dedi:')+
 kutu(r,'📜 Hadis-i Şerif','“Ağaçlardan bir ağaç vardır ki yaprağını dökmez; o, Müslümana benzer. Söyleyin bana, o hangi ağaçtır?”','Buhârî, İlim 4 (no. 61) · Müslim, Münâfikîn 63 (no. 2811)',
      '\n        <div style="margin-top:10px;font-size:.92rem;color:#334155;line-height:1.55;">Herkes düşündü, tahminler söyledi. Cevap hurma ağacıydı.</div>')+
 p(f'Orada yaşı küçük biri de vardı: Abdullah b. Ömer. Cevabı bilmiş ama büyüklerin yanında söylemeye çekinmişti. Sonradan babasına anlatınca Hz. Ömer, {v(r,"cevabı orada söylemesinin kendisini çok sevindireceğini")} belirtti (Buhârî, İlim 50). Kur\'an da bilmeye değer verir: “(…) Hiç bilenlerle bilmeyenler bir olur mu? (…)” (Zümer, 9)')+
 p(f'Bilim ne diyor? Okul öncesi çocukların “neden” ve “nasıl” soruları incelendiğinde, çocukların gerçek bir açıklama alınca konuyu sürdürdüğü, açıklama alamayınca soruyu yeniden sorduğu ya da kendi açıklamasını ürettiği görüldü (Frazier vd., 2009). Bu bulgu, çocukların çoğu kez gerçekten {v(r,"anlamak için sorduğunu")} düşündürüyor. Her sorunun cevabını bilmek zorunda değiliz. “Sence neden?” deyip birkaç saniye bekleyebilir, sonra kısa ve doğru bir açıklama yapabiliriz. Bilmiyorsak “Birlikte bakalım” deriz.'),
 (a2(r,'Cevaplıyoruz','sormaya sıra gelmiyor'),a2(r,'Acele ediyoruz','bazen beklemeyi unutuyoruz'),'YALNIZ CEVABI','MERAKI','da çoğaltalım.'),
 'Çocuğa verdiğimiz her cevap bir bilgi, ona sorduğumuz her iyi soru bir yolculuktur.',
 "Buhârî, İlim 4 (no. 61) ve İlim 50 (no. 131) · Müslim, Münâfikîn 63 (no. 2811) · Zümer 39/9 (Diyanet İşleri Meali) · Muhammed Emin Yıldırım, <i>Nebevî Eğitim Modeli Dâru'l-Erkam: Vahyin Nüzul Sürecinde Şahsiyet Eğitimi</i>, Siyer Yayınları · Frazier, B. N., Gelman, S. A. ve Wellman, H. M. (2009). Preschoolers' search for explanatory information within adult–child conversation. <i>Child Development</i>, 80(6), 1592–1611.")
json.dump(cikti, open(sys.argv[1] if len(sys.argv)>1 else 'yazilar.json','w'), ensure_ascii=False, indent=1)
print(len(cikti),'yazı üretildi')
