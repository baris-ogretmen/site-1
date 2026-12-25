# ROTA-X 3 kaynak
- `python3 kur.py` → `rota-x/index.html` üretir. Taban `v2-index.html` (dokunma), ekler `dunya.js` (3B dünya, D3), `algi.js` (kamera takibi, ALG), `ek.css`.
- `varlik.py` dünya görsellerini oyunun kendi resimlerinden çıkarır (`varlik/`).
- `rota-x/algi/`: kamera takip dosyaları (MediaPipe, Apache-2.0); yalnız kamera açılınca yüklenir. Yüklenemezse eski basit hareket okuma çalışır.
- Kamerasız deneme: `rota-x/?deneme=1` (çizilmiş figürle).
- Kural: görüntü cihazdan çıkmaz, kaydedilmez; sayfadan çıkınca kamera kapanır.
