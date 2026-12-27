# Örnek kâğıt içeriği yazım şartnamesi
Bir öğretmenin herkese açık tanıtım sayfası, her konu için KISA ama GERÇEK ve DOĞRU bir örnek çalışma kâğıdı basacak. Görev dosyandaki düzey > ders > konu listesinin HER konusu için bir kayıt yazarsın.

Çıktı: tek JSON; yapı görev dosyasıyla aynı: {düzey:{ders:{konu:KAYIT}}}. Konu adı görev dosyasındakiyle harfi harfine aynı.
KAYIT = {
 "o": "Konunun özü, çocuğa hitapla 1-2 cümle, en çok 170 karakter",
 "t": [[soru, [A,B,C], doğruSıra(0-2)], ×3],   // en çok 130 kar. soru, seçenek en çok 40 kar.; doğru sırası dağılsın
 "b": [["cümlede boşluk ___ ile", "cevap"], ×2],  // cevap 1-2 kelime ya da sayı; tek doğru cevap
 "d": [["ifade", 1|0, "yanlışsa doğrusu, doğruysa boş"], ×2],  // biri doğru biri yanlış
 "e": [["kavram","kısa karşılığı/tanımı"], ×4],   // eşleştirme; karşılıklar birbirinden açıkça farklı; kavram en çok 22 kar., karşılık en çok 48 kar.
 "k": ["TEKKELİME", ×4]   // bulmaca için konuyla ilgili Türkçe BÜYÜK harfli (İ/I doğru), boşluksuz, 4-8 harf; İngilizce dersinde İngilizce sözcük
}
Kurallar
- Düzeye uygun dil ve zorluk. Türkiye müfredatına uygun, bilgisi kesin doğru. Her matematik/fen sonucunu yeniden hesapla; tek doğru seçenek olsun; çeldiriciler makul.
- Tamamen kendi cümlelerin; hiçbir kitaptan, sınavdan, şiirden, şarkıdan alıntı yok. Marka, çizgi film kahramanı, yaşayan kişi adı yok.
- Okul Öncesi: çocuk okuyamaz; büyük okur. Sorular kısa, seçenekler ve "e" kavramları emoji ağırlıklı ("🍎","elma"). Rakamla toplama yok; sayı-nesne eşleme.
- İngilizce: sorular düzeye uygun basit İngilizce ya da Türkçe yönergeli; "e" İngilizce sözcük → Türkçe karşılığı.
- Edebiyat/konuşma/müzik/beden/sanat gibi beceri konularında da somut, cevabı belli sorular yaz.
- Din Kültürü: yalnız ders kitabı düzeyinde, tartışmasız temel bilgi; ayet/hadis metni alıntılama.
- Tarih/İnkılap: tarih ve adlar kesin doğru; tartışmalı yorum yok.
- "savaş" kelimesini KULLANMA (yerine "Çanakkale Cephesi", "mücadele", "Birinci Dünya Harbi" gibi). Şiddet, kan, korkutma yok.
- Özel eğitim: tanı, terapi, iyileşme vaadi yok; çocuğa saygılı, yalın dil. Ses çalışmalarında sözcükler hedef sesi gerçekten içersin; "e" hedef sesli resim-sözcük olsun ("🐝","arı"); hece/kafiye/ses soruları kesin doğru olsun.
- Düz metin; HTML, LaTeX, markdown yok. Matematikte × ÷ ² √ π ½ kullan. Türkçe imla kusursuz.
Yöntem (ÖNEMLİ: işin yarıda kesilebilir; her dosyada en çok 12 konu olsun, yazdığını hemen kaydet, uzun uzun planlama, doğrudan yazmaya başla): içeriği Write ile düz JSON parçaları hâlinde yaz (parça parça, ders ders ayrı dosya olabilir: out/<harf>_<n>.json, her biri {düzey:{ders:{konu:KAYIT}}}); elle yaz, şablon/üreteç kullanma. Bitince python3 /home/claude/aa/ornek/kontrol.py <harf> çalıştır, hepsi TAMAM olana dek düzelt. Başka dosyaya dokunma, internet gerekmez. Son mesajın tek satır: kaç konu, kontrol sonucu.
