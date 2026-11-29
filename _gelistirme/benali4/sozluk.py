# Ben Ali 2-3-4: her hikâye kartının sağ altına "📖 Ne demek?" sözlük kutusu ekler (Barış, 29 Kas 2026).
# Tekrar çalıştırılırsa eski kutuyu yeniler (çift eklemez).
import re, sys
SOZ = {
 'ben-ali-2.html': [
  [('(s.a.v)', "Sallallâhu aleyhi ve sellem: “Allah'ın salât ve selamı onun üzerine olsun.” Peygamberimizin adı geçince söylenir.")],
  [('Hatice Annemiz', "Hz. Hatice: Peygamberimizin ilk eşi ve ona ilk inanan kişi. Müminlerin annesi olduğu için “annemiz” deriz."),
   ('Şerbet', "Meyve ya da şekerle yapılan tatlı, serin içecek.")],
  [('Talip ve Akil', "Ali'nin ağabeyleri; Ebû Tâlib'in oğulları. Bir ağabeyi daha var: Cafer.")],
  [('Abdullah ve Âmine', "Peygamberimizin babası ve annesi. Babası o doğmadan, annesi o altı yaşındayken vefat etti.")],
  [],
 ],
 'ben-ali-3.html': [
  [('El-Emîn', "“Güvenilir insan.” Mekkeliler Peygamberimize, peygamber olmadan önce bu adı vermişti."),
   ('Emanet', "Korunsun diye birine bırakılan eşya.")],
  [('Kâbe', "Mekke'de, Allah'a ibadet için yapılmış ilk ev."),
   ('Hacerülesved', "“Siyah taş.” Kâbe'nin bir köşesinde duran mübarek taş.")],
  [('Hira', "Mekke yakınındaki Nur Dağı'nda küçük bir mağara. Peygamberimiz peygamber olmadan önce burada yalnız kalıp ibadet eder, düşünürdü. İlk ayetler burada geldi."),
   ('Cebrâil', "Allah'ın emirlerini peygamberlere getiren melek."),
   ('“Oku!”', "İlk inen ayetin ilk kelimesi (Alak sûresi, 1. ayet).")],
  [('Secde', "Alnını yere koyarak Allah'a saygı göstermek; namazın bir parçası."),
   ('Put', "Taştan ya da ağaçtan yapılıp tapılan heykel. Duymaz, görmez, kimseye yardım edemez.")],
  [('Sır', "Şimdilik söylenmeyen, zamanı gelince anlatılacak güzel haber. Ama anne babamızdan sır saklamayız.")],
  [('İslâm', "Allah'a teslim olmak; Peygamberimizin getirdiği din."),
   ('Elçi', "Peygamber: Allah'ın mesajını insanlara ulaştıran kişi.")],
 ],
 'ben-ali-4.html': [
  [('Ayet', "Kur'an'daki her bir cümle. Ayetler bir araya gelince sûre olur."),
   ('Şuarâ', "Kur'an'ın 26. sûresi."),
   ('Uyarmak', "Birini bir tehlikeden önceden haberdar etmek.")],
  [('Safâ', "Kâbe'nin yakınındaki küçük tepe. Hacılar bugün Safâ ile Merve tepeleri arasında yürür."),
   ('Yâ sabâhâh!', "“Eyvah, sabah baskını!” Bir tehlike varken herkesi toplamak için yapılan çağrı.")],
  [('Kureyş', "Mekke'nin en büyük kabilesi. Peygamberimiz de bu kabiledendir."),
   ('Fihroğulları', "Kureyşlilerin hepsi. Fihr, Kureyş'in büyük dedesidir."),
   ('Adiyyoğulları', "Kureyş'in içindeki bir aile. Hz. Ömer de bu ailedendir.")],
  [('Vadi', "İki dağ ya da tepe arasındaki alçak yer."),
   ('Atlılar', "Ata binmiş savaşçılar.")],
  [('Azap', "Kötülüklerin sonunda gelen büyük sıkıntı. Peygamberimiz, insanlar bu sıkıntıya düşmesin diye uyarırdı."),
   ('Ebû Leheb', "Peygamberimizin amcası. İslâm'a çok düşmanlık etti."),
   ('Tebbet sûresi', "Kur'an'ın 111. sûresi; Ebû Leheb hakkında indi.")],
  [('Doğru sözlü', "Hiç yalan söylemeyen, sözü ile içi bir olan kişi.")],
 ],
}
CSS = """        .sozluk { align-self:flex-end; margin-top:auto; max-width:92%; background:#fffbeb; border:2px dashed #fbbf24; border-radius:16px; padding:10px 14px; font-size:.92rem; line-height:1.45; color:#78350f; }
        .sozluk b.sz-bas { display:block; font-size:.85rem; color:#b45309; margin-bottom:4px; }
        .sozluk p { margin:4px 0; }
        .sozluk i { font-style:normal; font-weight:800; color:#b45309; }
"""
def kutu(L):
    sat = ''.join(f'<p><i>{k}:</i> {v}</p>' for k, v in L)
    return f'\n                <div class="sozluk"><b class="sz-bas">📖 Ne demek?</b>{sat}</div>'
for f, kartlar in SOZ.items():
    s = open(f, encoding='utf-8').read()
    s = re.sub(r'\n\s*<div class="sozluk">.*?</div>(?=\n)', '', s)
    if '.sozluk {' not in s:
        s = s.replace('    </style>', CSS + '    </style>', 1)
    bas = [m.end() for m in re.finditer(r'<div class="story-text-box">', s)]
    assert len(bas) == len(kartlar), (f, len(bas), len(kartlar))
    for i in reversed(range(len(bas))):
        if not kartlar[i]: continue
        m = re.compile(r'\n\s*</div>\s*\n\s*</div>').search(s, bas[i])
        s = s[:m.start()] + kutu(kartlar[i]) + s[m.start():]
    open(f, 'w', encoding='utf-8').write(s)
    print(f, 'tamam')
