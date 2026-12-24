# Yalnız okur: 23-24 Aralık'ta değişen kayıtların zamanını ve türünü kayda yazar (hiçbir şeyi değiştirmez).
import json, urllib.request
from firestore_yedek_adres import BASE, KEY
def al(y):
    try: return json.load(urllib.request.urlopen(f"{BASE}/{y}?key={KEY}", timeout=60))
    except Exception as e: return {"hata": str(e)}
def kis(v):
    s = json.dumps(v, ensure_ascii=False); return s[:260] + ("…%d" % len(s) if len(s) > 260 else "")
d = json.load(open("veri/bekleyen-degisiklikler.json"))["fark"]
for x in d:
    r = al(f"{x['koleksiyon']}/{x['id']}"); f = r.get("fields", {})
    print("KAYIT", x["tur"], "|", x["baslik"], "|", x["koleksiyon"], x["id"], "| oluş", r.get("createTime"), "| son", r.get("updateTime"), "| gizli", f.get("arsivlendi"), r.get("hata", ""))
    if x["tur"] == "yeni kart" or "kapak" in x.get("alanlar", []): print("   ALAN", {k: kis(v) for k, v in f.items()})
r = al("dijital_kitaplar/IHeoLkxdO0CgH5Ky82d2"); print("KITAP", r.get("createTime"), {k: kis(v) for k, v in r.get("fields", {}).items()})
for s in (r.get("fields", {}).get("sayfalar", {}).get("arrayValue", {}).get("values", []))[:12]: print("  SAYFA", kis(s))
r = al("dijital_kitaplar"); print("DIJITAL", [(q["name"].split("/")[-1], q["createTime"][:16], q["updateTime"][:16], q.get("fields", {}).get("baslik", {}).get("stringValue")) for q in r.get("documents", [])])
