# Canlanan Hikâyeler (27 Aralık 2026)
Barış: "Ben Ali kitabının ilkini böyle animasyonlaştır ve Ali kitabının yanına koy", "gerçekçi olsun".

## Sitede
- Bölüm: `canlanan-hikayeler.html` (liste: `veri/canlanan-hikayeler.json`). Sol menü: `index.html` BRANS `ch`, GRUP içerik `b:ch`.
- İzleme sayfası: `canlanan-ben-ali-1.html`. HTML elle düzeltilmez: `sayfa.html` / `bolum.html` / `hikayeler/*.json` düzeltilir, `python3 kur.py` çalıştırılır.
- Yeni kitap: `hikayeler/<ad>.json` ekle (sahne başları, cümle zamanları, kitabın kendi "Ne demek?" notları), video `videolar/`, küçük resimler `gorseller/canlanan/`, listeye bir satır, `python3 kur.py`, kitap sayfasına bağlantı, kitaplar kartı isteği. Dosya adı `canlanan-…` ile başlar (`ben-ali-*` adı PDF üretimini tetikler).

## Film nasıl yapılıyor (`film/`)
1. `bl.py`, `plk.py <ad> <örnek>`: Blender (pip bpy) ile ışıklı 3B mekânlar + derinlik.
2. `kes.py`, `birlestir.py`, `duzelt.py` (bir kez): kitabın resimlerinden kişiler (baba her sahnede aynı yüz).
3. `kuklalar.py`: kemikli kuklalar. `film.py`: kamera, gölge, toz, birleştirme. `sahneler.py`: 36 çekim.
4. `zaman.py`: cümle zamanları. `mix.py`: anlatım + burada üretilen özgün müzik ve ortam sesi.
5. `render.py`, `isci.py`: kareler → MP4 (25 kare/sn).
Ses: Supertonic 3 (açık lisans, erkek ses 6), ücretsiz.

## Dinî kural (istisnasız)
Peygamberimiz (s.a.v.) hiçbir biçimde görünmez: yüz, silüet, gölge, el, ışık şekli, kapı aralığında figür yok; seslendirilmez, yalnız anlatıcı kitabın cümlesini okur. Son sahnede kapı aralığı karanlık ve boştur. Kitaba olay, söz, ayet ya da hadis eklenmez.
