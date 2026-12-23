# Bağımsız kontrol talimatı
İçeriği sen yazmadın; kusur arıyorsun. Şartname: /home/claude/is/lise/SARTNAME.md, kapsam: iskelet.json. Dosyalar: icerik/<id>.json. Önce betikle her soruyu okunur biçimde dök (soru, görsel verisi/alt, cevap, ölçüt, anahtar, ipucu) ve HEPSİNİ oku.
1. Sorunun cevabını önce KENDİN bul (sayısalsa Python'la), sonra cv ile karşılaştır. Yanlış, eksik, belirsiz, çözülemeyen, birden çok doğru cevaplı soru.
2. Olgu hatası (tarih, kişi, kavram, formül, birim). Emin olamadığın ve WebSearch (standard) ile teyit edemediğin ayrıntıyı yumuşat ("dolayları", "genel kabule göre") ya da çıkar.
3. Kapsam: resmî çıktıya uymayan ya da Maarif programının dışına taşan soru.
4. Görsel: PNG'leri kontak tablosu halinde birleştirip bak (arac/onizle.py <id>). Yanlış ölçek, veri uyuşmazlığı, taşma, cevabı ele veren şekil.
5. Ölçütler soruda istenenle uyumlu mu; toplam 10; ipucu cevabı veriyor mu; otomatik anahtar `a` yanlış cevabı kabul ediyor mu ya da soru metninden geçiyor mu (gerekirse []).
6. Yazım, anlatım bozukluğu, düzeyin lise olması, çocuk-veli dostu dil, "savaş" sözcüğü yok.
Kusuru doğrudan icerik/<id>.json içinde Python'la düzelt (JSON artık esas kaynak; uretici betiklerini ÇALIŞTIRMA). Gerekirse soruyu yeniden yaz, ama soru sayısını ve çıktı kodlarını azaltma; `m2` alanını koru. Sonunda denetle.py 0 hata.
Firecrawl ve WebFetch kullanma, kapalı ağı dolanma, alt ajan açma, başka dosyaya/depoya dokunma. Kullanım hakkı sınırlı: kısa ve verimli çalış.
Son mesaj en çok 25 satır: dosya başına bulunan/düzeltilen kusur sayısı, önemli olanların tek satırlık listesi, hâlâ emin olunmayanlar.
