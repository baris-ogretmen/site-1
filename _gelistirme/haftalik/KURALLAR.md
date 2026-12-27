# Köşe yazısı + Ben Ali kitabı kuralları

Haftalık görev için gereken bütün kurallar buradadır. Plan ve kayıt: `HAFTALIK.md`. Bu depo herkese açıktır; öğrenci adı, okul adı, şifre, anahtar yazılmaz.

## Dil ve üslup
- Her zaman Türkçe, sade, dürüst. Abartı, "umut tacirliği", kanıtsız fayda vaadi yok; sınırlamalar açıkça söylenir. "Öğrenme stilleri" miti yok. "Savaş" kelimesi yok.
- Teşhis koyan, tıbbi tavsiye yerine geçen ifade yok; gerekirse uzmana yönlendirilir.

## Dinî içerik
- Ayetler Diyanet İşleri Meali'nden BİREBİR (kaynak yazılır); yalnız sahih ve künyeli hadis.
- Hz. Peygamber, sahabe, melek ve Allah'ı temsil eden figür ÇİZİLMEZ. Kitap ve yazı görsellerinde insan figürü, yazı, put yok; görseller kodla çizilir.
- Arapça okunacaksa gerçek hafız tilaveti; makine sesi asla. Mealde yalnız erkek ses.
- "Hiçbir hataya yer verme": her teslimde işi görmemiş bağımsız ajan ayet, hadis, meal ve tarihî bilgiyi web'den doğrular; ayrı bir ajan pedagojik inceleme yapar. Bulunan hatalar yayından önce düzeltilir.
- Çocuklara İslam öğretimi: amaç İslamiyet'e ait her şeyi öğretmek; ama soyut kavramlarla değil, olabildiğince somut, yaşa uygun anlatım (hikâye, nesne, sahne, günlük hayat örneği), renkli ve güzel tasarım.

## Köşe yazısı
- Ton: din ile bilimin ortası, kısa. Önceki yazılar örnektir. Yazılar aynı kalıptan üretilir: `../yazilar/uret.py`.
- Hep beyaz olmasın: yazının rengine uygun yumuşak degrade zemin + ince çerçeve; alıntı kutusu beyaz.

## Çocuk kitabı
- Pedagog + klinik çocuk psikoloğu yaklaşımı, dinî ve bilimsel kaynaklar birlikte. Amaç Peygamberimizi ve asli kodları çocuğa SEVDİRMEK; aşırı dindar görünüm yok, pedagojik dil.
- Korku, ceza, tehdit, suçluluk, utandırma yok (uyarı/azap gerekiyorsa sevgi çerçevesinde, tek sefer). Duygulara izin var (üzülmek, ağlamak normal). "Anne babana söyleme" türü sır öğütlenmez.
- Önce siyer iskeleti TDV İslâm Ansiklopedisi ile; kurgu yalnız boşluklarda ve "kurgudur" notuyla. Peygamberimizin ağzından kurgu söz yalnız gündelik konuşma; hüküm, akaid, tartışmalı konu kurgu diyalogla söyletilmez.
- Sözlük: renkli/vurgulu kavramların anlamı her hikâye kartının sağ altında küçük "📖 Ne demek?" kutusunda (`../benali4/sozluk.py`'ye eklenip çalıştırılır). Tanımlar da bağımsız ajanla doğrulanır.
- Her kitapta "Evde Konuşalım" ve Kaynaklar zorunlu.

## Yayın ve teslim
- Hiçbir içerik silinmez; mevcut özellikler, fonksiyon ve koleksiyon adları birebir korunur. Yeni kart ve içerik yalnız `veri/claude-istekleri.json` ile eklenir. Uygun olduğu bütün bölümler `kategoriler`e yazılır.
- Her yazı ve kitap velilerin çıktı alabileceği A4 PDF olarak da sunulur (Actions kendiliğinden üretir; oluştuğu kontrol edilir).
- Her sayfada 🏠 Site düğmesi bulunur. 390 px telefon genişliğinde tarayıcı kontrolü: taşma, boş resim, JS hatası yok. JS `node --check`.
- Her kitaba başlık, kısa açıklama ve ayrı PNG kapak. Site adresi görsellerde görünür: `baris-ogretmen.github.io/site-1`.
- Telif: başkasının kitabından metin, cümle, hikâye kopyalanmaz; kaynak gösterilir.
- Push öncesi `git pull --rebase`; `--force` yok. Bu depoya yükleme için ayrıca onay sorulmaz. Firebase kurallarına dokunulmaz.
- Barış'ın açık onayı olmadan e-posta, takvim, sosyal medya yayını, ücretli kredi, satın alma, silme ya da başkasıyla paylaşma yok.
- Bitince kısa Türkçe özet: yazı ve kitap başlığı + bağlantı, kapak, WhatsApp görselleri, "Bağımsız kontrol: X hata bulundu, düzeltildi", gelecek haftanın konuları. Bulunan sorun "Barış, şu sıkıntılı" diye bildirilir.
