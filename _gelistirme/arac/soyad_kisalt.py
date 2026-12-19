# KVKK (18 Ara 2026, Barış onayıyla): oyun_girisleri'ndeki eski kayıtlarda tam soyadı baş harfe çevirir ("YILMAZ" → "Y.").
# Hiçbir kayıt silinmez; yalnız "soyad" alanı güncellenir. İsimler hiçbir dosyaya ya da günlüğe yazılmaz (depo herkese açık).
import json, urllib.request, urllib.parse, datetime
P = "shaped-totem-481514-c5"; KEY = "AIzaSyAqeO-yQyQPnLsOqKmSNvVH23WPvneIjaU"
BASE = f"https://firestore.googleapis.com/v1/projects/{P}/databases/(default)/documents"
def istek(url, yontem="GET", govde=None):
    r = urllib.request.Request(url, method=yontem, data=json.dumps(govde).encode() if govde is not None else None, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(r, timeout=30) as y: return json.loads(y.read().decode() or "{}")
def kisa(v):
    v = (v or "").strip()
    if not v or (len(v) == 2 and v.endswith(".")): return None
    return v[0].upper().replace("i", "İ") + "."
import concurrent.futures as cf, time
BITIS = time.time() + 25 * 60  # süre sınırına takılmadan sonucu yazmak için
def guncelle(ad, y):
    istek(f"{BASE}/{ad}?" + urllib.parse.urlencode([("key", KEY), ("currentDocument.exists", "true"), ("updateMask.fieldPaths", "soyad")]), "PATCH", {"fields": {"soyad": {"stringValue": y}}})
toplam = kisalan = hata = 0; tok = None; bitmedi = False
with cf.ThreadPoolExecutor(16) as havuz:
    while True:
        if time.time() > BITIS: bitmedi = True; break
        q = [("key", KEY), ("pageSize", "300"), ("mask.fieldPaths", "soyad")] + ([("pageToken", tok)] if tok else [])
        d = istek(f"{BASE}/oyun_girisleri?" + urllib.parse.urlencode(q))
        isler = []
        for doc in d.get("documents", []):
            toplam += 1
            y = kisa(doc.get("fields", {}).get("soyad", {}).get("stringValue"))
            if y is None: continue
            isler.append(havuz.submit(guncelle, doc["name"].split("/documents/")[1], y))
        for i in isler:
            try: i.result(); kisalan += 1
            except Exception: hata += 1
        tok = d.get("nextPageToken")
        if not tok: break
sonuc = {"zaman": datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"), "toplam_kayit": toplam, "kisaltilan": kisalan, "hata": hata, "tamamlandi": not bitmedi}
print(sonuc)
json.dump(sonuc, open("veri/soyad-kisaltma.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
