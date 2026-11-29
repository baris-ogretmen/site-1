# Otomatik kapak üretici (29 Kasım 2026)
Kapaksız içerik için 1200×675 JPEG tasarım kapak: başlık, bölüm etiketi, sınıf, simge, site adresi.
1. `liste.json` hazırla: [{c, id, baslik, e (emoji), c1, c2 (renkler), lab (bölüm), kademe}] — veri/icerik-yedek.json'dan kapağı olmayanlar.
   Renkler: Robotik #0ea5e9→#1e3a8a, Satranç #475569→#0f172a, Akıl Zeka #a855f7→#4c1d95, Matematik #f59e0b→#b45309, Anaokulu #ec4899→#9d174d, Özel Eğitim #14b8a6→#115e59, LGS #ef4444→#7f1d1d, YZ #6366f1→#312e81, Oyun #22c55e→#14532d. Başlıktaki emoji (ZWJ dizileri dâhil) önceliklidir.
2. `node r.js <bu klasör>` → gorseller/oto-kapak-<id>.jpg (çalışma dizini site-1 kökü olmalı değil; r.js mutlak yol yazar: /home/claude/site-1/gorseller/).
3. veri/claude-istekleri.json'a her biri için {koleksiyon, belge, tur:"guncelle", alanlar:{kapak:"gorseller/oto-kapak-<id>.jpg"}}.
