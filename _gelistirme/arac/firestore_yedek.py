# Firestore'daki herkese açık içerikleri okuyup veri/icerik-yedek.json'a yazar (GitHub Actions'ta çalışır).
import json, urllib.request, urllib.parse, os
P = "shaped-totem-481514-c5"
KEY = "AIzaSyAqeO-yQyQPnLsOqKmSNvVH23WPvneIjaU"
BASE = f"https://firestore.googleapis.com/v1/projects/{P}/databases/(default)/documents"
KOL = ["projeler", "videolar", "kitaplar", "yazilar", "kaynaklar", "site_ayarlari", "duyurular", "tavsiyeler"]

def coz(v):
    if "stringValue" in v: return v["stringValue"]
    if "integerValue" in v: return int(v["integerValue"])
    if "doubleValue" in v: return v["doubleValue"]
    if "booleanValue" in v: return v["booleanValue"]
    if "timestampValue" in v: return v["timestampValue"]
    if "nullValue" in v: return None
    if "arrayValue" in v: return [coz(x) for x in v["arrayValue"].get("values", [])]
    if "mapValue" in v: return {k: coz(x) for k, x in v["mapValue"].get("fields", {}).items()}
    return str(v)

out = {}
# Kota tasarrufu (24 Ara 2026): her yüklemede ~430 belge okunuyordu (günde ~30 tur). Yüklemede veritabanı okunmaz, istekler yine listeye işlenir;
# tam okuma yalnız zamanlanmış turlarda (günde 2) ve elle çalıştırmada yapılır.
OKUMA = os.environ.get("GITHUB_EVENT_NAME") != "push"
for k in KOL:
    out[k] = {}
    if not OKUMA:
        out[k]["_hata"] = "yükleme turu: okuma atlandı"; continue
    tok = ""
    while True:
        q = {"key": KEY, "pageSize": 300}
        if tok: q["pageToken"] = tok
        try:
            with urllib.request.urlopen(f"{BASE}/{k}?" + urllib.parse.urlencode(q), timeout=60) as r:
                d = json.load(r)
        except Exception as e:
            out[k]["_hata"] = str(e); break
        for doc in d.get("documents", []):
            out[k][doc["name"].split("/")[-1]] = {f: coz(v) for f, v in doc.get("fields", {}).items()}
        tok = d.get("nextPageToken")
        if not tok: break
os.makedirs("veri", exist_ok=True)
# Okuma hatası (ör. 429 kota) olan koleksiyonda eski sağlam yedeği koru; yedeği hatayla ezme.
try:
    eski = json.load(open("veri/icerik-yedek.json", encoding="utf-8"))
except Exception:
    eski = {}
for k in KOL:
    if "_hata" in out[k] and isinstance(eski.get(k), dict) and "_hata" not in eski[k]:
        print("UYARI:", k, "okunamadı, eski yedek korunuyor:", out[k]["_hata"])
        out[k] = eski[k]
# 🛡️ Güvenli liste (Barış, 23 Ara 2026): veritabanı dışarıdan yazılabildiği için oradaki kart değişiklikleri siteye KENDİLİĞİNDEN geçmez.
# Liste yalnız GitHub'daki veri/claude-istekleri.json ile değişir. Farklar veri/bekleyen-degisiklikler.json'a yazılır; Barış onaylarsa istekle eklenir.
import guvenli_liste
out = guvenli_liste.koru(out, eski)
with open("veri/icerik-yedek.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1, sort_keys=True)
print({k: len(v) for k, v in out.items()})

# Ben Ali 1 (dijital_kitaplar) metin yedeği — Claude pedagojik inceleme yapabilsin diye (29 Kas 2026). Resimler kısaltılır.
try:
    with urllib.request.urlopen(f"{BASE}/dijital_kitaplar/a3Px7lDduxPyImpBAbmM?key={KEY}", timeout=60) as r:
        dk = {f: coz(v) for f, v in json.load(r).get("fields", {}).items()}
    for s in dk.get("sayfalar", []) or []:
        if isinstance(s, dict) and isinstance(s.get("img"), str) and s["img"].startswith("data:"):
            s["img"] = s["img"][:40] + "…(gömülü resim)"
    with open("veri/ben-ali-1-metin.json", "w", encoding="utf-8") as f:
        json.dump(dk, f, ensure_ascii=False, indent=1)
    print("Ben Ali 1 metni yazıldı:", len(dk.get("sayfalar", []) or []), "sayfa")
except Exception as e:
    print("UYARI: Ben Ali 1 okunamadı:", e)
