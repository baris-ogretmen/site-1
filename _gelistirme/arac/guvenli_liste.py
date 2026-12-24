import json, os, datetime, urllib.request, urllib.parse
KOL = ["projeler", "videolar", "kitaplar", "yazilar", "kaynaklar", "duyurular", "tavsiyeler"]
ISL, BEK = "veri/guvenli-liste-islenen.json", "veri/bekleyen-degisiklikler.json"
def oku(p, v):
    try: return json.load(open(p, encoding="utf-8"))
    except Exception: return v
def koru(yeni, eski):
    """eski = GitHub'daki güvenli liste, yeni = veritabanından okunan. Güvenli listeyi döndürür."""
    if not eski: return yeni
    ist = oku("veri/claude-istekleri.json", {}).get("istekler", []); uyg = oku("veri/claude-istekleri-uygulanan.json", {}); isl = set(oku(ISL, []))
    simdi = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")
    for s in ist:                                   # yalnız bizim isteklerimiz listeyi değiştirir
        if s["id"] in isl or s["koleksiyon"] not in KOL + ["site_ayarlari"]: continue
        b = s.get("belge") or (uyg.get(s["id"]) or {}).get("belge")
        if not b: continue                          # kimliği henüz belli değil; sonraki tur
        al = {k: ((simdi if v["__zaman__"] == "simdi" else v["__zaman__"]) if isinstance(v, dict) and "__zaman__" in v else v) for k, v in s.get("alanlar", {}).items()}
        K = eski.setdefault(s["koleksiyon"], {})
        if s.get("tur") != "ekle" and b not in K: isl.add(s["id"]); continue   # listede olmayan (yabancı) kayıt listeye girmez
        if s.get("tur") == "ekle" and b in K: al.pop("tarih", None)
        K.setdefault(b, {}).update(al); isl.add(s["id"])
    fark, taze = [], False
    for k in KOL:
        if yeni.get(k) is eski.get(k) or "_hata" in yeni.get(k, {}): continue
        taze = True; Y, E = yeni[k], eski.get(k, {})
        for i in Y.keys() - E.keys():
            fark.append({"tur": "yeni kart", "koleksiyon": k, "id": i, "baslik": Y[i].get("baslik"), "link": Y[i].get("link"), "tarih": Y[i].get("tarih"), "gizli": bool(Y[i].get("arsivlendi"))})
            if k == "projeler" and str(Y[i].get("baslik") or "").strip().lower() == "tank" and not Y[i].get("arsivlendi"): fark[-1]["gizlendi"] = gizle(k, i)
        for i in E.keys() - Y.keys(): fark.append({"tur": "veritabanından silinmiş", "koleksiyon": k, "id": i, "baslik": E[i].get("baslik")})
        for i in Y.keys() & E.keys():
            A = [q for q in set(Y[i]) | set(E[i]) if Y[i].get(q) != E[i].get(q) and q != "guncellendi"]
            if A: fark.append({"tur": "değişmiş", "koleksiyon": k, "id": i, "baslik": E[i].get("baslik"), "alanlar": sorted(A)})
    if taze: json.dump({"zaman": simdi, "fark": fark}, open(BEK, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(sorted(isl), open(ISL, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print("🛡️ Güvenli liste korundu · veritabanında farklı:", len(fark))
    for k in KOL: yeni[k] = eski.get(k, {})
    # ana sayfa ayarları da korunur; yalnız sayaç/oturum kayıtları tazelenir
    CANLI = {"begeniler", "populer", "sadece_ben", "bildirim_okundu", "veli_paylasim", "anaokulu_robotik"}
    Y, E = yeni.get("site_ayarlari", {}), eski.get("site_ayarlari", {})
    if "_hata" not in Y and Y is not E: yeni["site_ayarlari"] = {**E, **{i: v for i, v in Y.items() if i in CANLI}}
    return yeni
def gizle(kol, i):                                  # Barış: "tankı da sil" → sitede yok, kayıtta gizli (silmek oturum ister)
    try:
        from firestore_yedek_adres import BASE, KEY
        q = urllib.parse.urlencode([("key", KEY), ("currentDocument.exists", "true"), ("updateMask.fieldPaths", "arsivlendi")])
        r = urllib.request.Request(f"{BASE}/{kol}/{i}?{q}", method="PATCH", data=b'{"fields":{"arsivlendi":{"booleanValue":true}}}', headers={"Content-Type": "application/json"})
        urllib.request.urlopen(r, timeout=60).read(); return True
    except Exception as e: return "olmadı: " + str(e)[:120]
