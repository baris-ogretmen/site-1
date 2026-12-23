# IndexNow: site haritasındaki yeni/değişen sayfaları Bing, Yandex ve IndexNow'a katılan
# öbür arama motorlarına haber verir (hesap gerekmez). 20 Ara 2026, Barış'ın 10 madde kontrolü.
# Yalnız site-1'in herkese açık sayfaları gider; durum veri/indexnow.json'da tutulur.
import json, os, re, sys, urllib.request

KEY = "9205ff5f1bf7ba31bb999a324b9e4678"
SITE = "https://baris-ogretmen.github.io/site-1/"
KEY_URL = "https://baris-ogretmen.github.io/" + KEY + ".txt"  # kök sitede (baris-ogretmen.github.io deposu); site-1 kopyası da duruyor
DURUM = "veri/indexnow.json"

def main():
    sm = open("sitemap.xml", encoding="utf-8").read()
    simdi = dict(re.findall(r"<loc>([^<]+)</loc>(?:<lastmod>([^<]*)</lastmod>)?", sm))
    # Kök tanıtım sayfası (baris-ogretmen.github.io deposu) da bildirilir; o sayfa değişince bu etiket değiştirilir
    simdi["https://baris-ogretmen.github.io/"] = "kok-2026-12-21"
    simdi["https://baris-ogretmen.github.io/de-i-im-koleji-dijital-e-itim-sistemi/"] = "v98"  # kök depodaki okul tanıtım sayfası
    try:
        eski = json.load(open(DURUM, encoding="utf-8")).get("gonderilen", {})
    except Exception:
        eski = {}
    yeni = [u for u, t in simdi.items() if u.startswith("https://baris-ogretmen.github.io/") and eski.get(u) != t]
    if not yeni:
        print("IndexNow: yeni sayfa yok"); return
    # Anahtar dosyası yayında mı? (ilk yüklemede Pages henüz yayınlamamış olabilir: sonraki tura kalır)
    try:
        with urllib.request.urlopen(KEY_URL, timeout=20) as r:
            if r.read().decode().strip() != KEY:
                print("IndexNow: anahtar dosyası farklı, sonraki tura kaldı"); return
    except Exception as e:
        print("IndexNow: anahtar dosyası henüz yayında değil, sonraki tura kaldı:", e); return
    # Yalnız şu an yayında olan (200 dönen) adresler gider; Pages henüz yayınlamadıysa sonraki tura kalır
    def yayinda(u):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, method="HEAD"), timeout=20) as r:
                return r.status == 200
        except Exception:
            return False
    yeni = [u for u in yeni if yayinda(u)]
    if not yeni:
        print("IndexNow: yayında yeni sayfa yok"); return
    gonderildi = dict(eski)
    for i in range(0, len(yeni), 9000):
        parca = yeni[i:i + 9000]
        govde = json.dumps({"host": "baris-ogretmen.github.io", "key": KEY, "keyLocation": KEY_URL, "urlList": parca}).encode()
        istek = urllib.request.Request("https://api.indexnow.org/indexnow", data=govde,
                                       headers={"Content-Type": "application/json; charset=utf-8"})
        try:
            with urllib.request.urlopen(istek, timeout=30) as r:
                kod = r.status
        except urllib.error.HTTPError as e:
            kod = e.code
        except Exception as e:
            print("IndexNow: gönderilemedi:", e); break
        print("IndexNow:", len(parca), "adres gönderildi, yanıt", kod)
        if kod in (200, 202):
            for u in parca: gonderildi[u] = simdi[u]
        else:
            break
    for u in list(gonderildi):
        if u not in simdi: gonderildi.pop(u)
    os.makedirs("veri", exist_ok=True)
    json.dump({"gonderilen": gonderildi}, open(DURUM, "w", encoding="utf-8"), ensure_ascii=False, indent=0)

if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        print("IndexNow hatası (site etkilenmez):", e); sys.exit(0)
