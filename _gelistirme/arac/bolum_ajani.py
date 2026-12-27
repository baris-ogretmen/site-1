"""🧭 Bölüm Ajanı (Barış, 23 Ara 2026: "bunları senin yapman lazım, bunun için bir ajan olsun").
Her yayında çalışır, yapay zekâ kullanmaz. Sınıfı hiç yazılmamış kartta, başlık/alt başlık/açıklama sınıf aralığını AÇIKÇA söylüyorsa sınıfları ekler.
Emin olamadıklarını veri/bolum-raporu.json'a yazar; günlük Claude görevi onlara bakar. Hiçbir bölümü silmez."""
import json, re, datetime
# Barış "sadece şu bölümde dursun" dedi: bunlara sınıf eklenmez, rapora da yazılmaz
SABIT = {"WnSx969cToE2sHOi3K2m"}  # Hayalet Satranç · yalnız Satranç (27 Ara 2026)
YED, IST, RAP = "veri/icerik-yedek.json", "veri/claude-istekleri.json", "veri/bolum-raporu.json"
ANA = r"(?:anaokulu(?:ndan)?|okul öncesi(?:nden)?|3 yaş(?:tan)?)"
def aralik(t):
    t = t.replace("İ", "i").lower(); S = set()
    for m in re.finditer(ANA + r"\s*(?:[-–·]|ile)?\s*([1-8])\s*\.\s*sınıf", t): S |= {"A"} | set(range(1, int(m[1]) + 1))
    if re.search(ANA + r"\s*(?:[-–·]|ile)?\s*ortaokul", t): S |= {"A"} | set(range(1, 9))
    for m in re.finditer(r"(?<!\d)([1-8])\s*\.?\s*(?:sınıftan\s*)?[-–]?\s*([1-8])\s*\.\s*sınıf", t):
        if int(m[1]) < int(m[2]): S |= set(range(int(m[1]), int(m[2]) + 1))
    for m in re.finditer(r"([1-8](?:\s*,\s*[1-8])*)\s*(?:ve|,)\s*([1-8])\s*\.\s*sınıf", t): S |= {int(x) for x in re.findall(r"\d", m[1])} | {int(m[2])}
    return S
def sinifli(K): return any(re.match(r"(\d\. ?Sınıf|Anaokulu|İlkokul|Ortaokul)", q) for q in K)
def bolumler(v): return list(dict.fromkeys(q for q in (v.get("kategoriler") or []) + [v.get("kategori")] if q))
def calis():
    y = json.load(open(YED, encoding="utf-8")); d = json.load(open(IST, encoding="utf-8")); var = {i["id"] for i in d["istekler"]}
    yapildi, bakilacak = [], []
    for kol in ("projeler", "kaynaklar"):
        for k, v in y.get(kol, {}).items():
            if k in SABIT or k.startswith("_") or not isinstance(v, dict) or v.get("arsivlendi"): continue
            K = bolumler(v)
            if "Bana Özel" in K or sinifli(K): continue
            S = aralik(" · ".join(str(v.get(q) or "") for q in ("baslik", "altBaslik", "aciklama")))
            sid = "bolum-ajani-" + k
            if S and sid not in var:
                v["kategoriler"] = K + (["Anaokulu"] if "A" in S else []) + [f"{n}. Sınıf" for n in sorted(x for x in S if x != "A")]
                d["istekler"].append({"id": sid, "koleksiyon": kol, "belge": k, "tur": "guncelle", "alanlar": {"kategoriler": v["kategoriler"]}, "not": "Bölüm Ajanı: sınıf aralığı kartın kendi açıklamasından alındı."})
                yapildi.append(v.get("baslik"))
            else: bakilacak.append({"id": k, "baslik": v.get("baslik"), "bolumler": K})
    if yapildi:
        for p, o in ((YED, y), (IST, d)): open(p, "w", encoding="utf-8").write(json.dumps(o, ensure_ascii=False, indent=1) + "\n")
    json.dump({"zaman": datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"), "sinif_eklenen": yapildi, "sinifsiz_kalan": bakilacak}, open(RAP, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("Bölüm Ajanı · sınıf eklenen:", len(yapildi), "· sınıfsız kalan:", len(bakilacak))
if __name__ == "__main__": calis()
