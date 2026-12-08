/* ===================================================================
   v16 · Barış Öğretmen · SAĞLAM BAĞLANTI + İSTEĞE BAĞLI AD + TALE-BOT RENKLERİ
   - Doğrudan bağlantı (PeerJS) 4 sn içinde kurulamazsa otomatik ☁️ bulut köprüsü
     (Robi Pist ile aynı Firestore koleksiyonu: robi_pist_odalar/mr<kod>/programlar).
   - Telefon geri dönünce / sayfa yeniden açılınca son tahtaya kendiliğinden bağlanır.
   - Öğrenci adı isteğe bağlı; yazılan ad ekran yenilense de kaybolmaz.
   - Canlı'da yavaş ağda hareket verisi birikmez (bağlantı kopmaz).
   - Yön düğmeleri MatataStudio Tale-Bot renkleri: İLERİ (yukarı) yeşil, GERİ (aşağı)
     kırmızı, SOL sarı, SAĞ mavi, BAŞLAT turuncu.
   =================================================================== */
(function(){
  try{ window.SURUM_MR='v16'; }catch(e){}
  // QR ile gelen telefon doğrudan çalışmaya girsin (tanıtım penceresi açılmasın)
  try{ if(/k=\d{4}/.test(location.hash)) localStorage.setItem('zirve_karsilama_goruldu','1'); }catch(e){}
  var FS_PROJE='shaped-totem-481514-c5';
  var FS_TABAN='https://firestore.googleapis.com/v1/projects/'+FS_PROJE+'/databases/(default)/documents';
  var FS_KOK='projects/'+FS_PROJE+'/databases/(default)/documents';
  var KOL='robi_pist_odalar';
  function odaYolu(k){ return KOL+'/mr'+k; }
  function deger(v){ if(typeof v==='number') return Number.isInteger(v)?{integerValue:String(v)}:{doubleValue:v}; if(typeof v==='boolean') return {booleanValue:v}; return {stringValue:String(v==null?'':v)}; }
  function alanlar(o){ var f={}; for(var k in o) f[k]=deger(o[k]); return {fields:f}; }
  function oku(doc){ var o={}, f=(doc&&doc.fields)||{}; for(var k in f){ var v=f[k]; o[k]= v.stringValue!==undefined?v.stringValue : v.integerValue!==undefined?parseInt(v.integerValue,10) : v.doubleValue!==undefined?v.doubleValue : v.booleanValue!==undefined?v.booleanValue : v.timestampValue!==undefined?v.timestampValue : null; } if(doc&&doc.name) o._id=doc.name.split('/').pop(); return o; }
  function fsAl(y){ return fetch(FS_TABAN+'/'+y,{cache:'no-store'}).then(function(r){ if(r.status===404) return null; if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); }).then(function(j){ return j?oku(j):null; }); }
  function fsYaz(y,o,maske){ var q=maske?('?'+maske.map(function(m){return 'updateMask.fieldPaths='+encodeURIComponent(m);}).join('&')):''; return fetch(FS_TABAN+'/'+y+q,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(alanlar(o))}).then(function(r){ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); }); }
  function yeniId(){ var h='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',s=''; for(var i=0;i<20;i++) s+=h[Math.floor(Math.random()*h.length)]; return s; }
  function fsEkle(kol,o){ var id=yeniId(); var body={writes:[{update:{name:FS_KOK+'/'+kol+'/'+id,fields:alanlar(o).fields},updateTransforms:[{fieldPath:'st',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}}]};
    return fetch(FS_TABAN+':commit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){ if(!r.ok) throw new Error('HTTP '+r.status); return id; }); }
  function fsYeniler(ebeveyn,son){ var q={structuredQuery:{from:[{collectionId:'programlar'}],where:{fieldFilter:{field:{fieldPath:'st'},op:'GREATER_THAN',value:{timestampValue:son}}},orderBy:[{field:{fieldPath:'st'},direction:'ASCENDING'}],limit:60}};
    return fetch(FS_TABAN+'/'+ebeveyn+':runQuery',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(q)}).then(function(r){ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); }).then(function(a){ return (a||[]).filter(function(x){return x.document;}).map(function(x){ return oku(x.document); }); }); }
  function stAl(kol,id){ return fsAl(kol+'/'+id).then(function(o){ return o&&o.st; }); }

  /* ---------- bulut bağlantısı nesnesi (PeerJS bağlantısı gibi davranır) ---------- */
  function BulutBag(oda, ben, karsi, yon){ this.oda=oda; this.ben=ben; this.peer=karsi; this.yon=yon; this.open=true; this.bulut=true; this.h={}; this.bek={}; this.zam={}; this.son=Date.now(); }
  BulutBag.prototype.on=function(o,f){ (this.h[o]=this.h[o]||[]).push(f); return this; };
  BulutBag.prototype.yay=function(o,v){ (this.h[o]||[]).forEach(function(f){ try{f(v);}catch(e){ console.warn(e); } }); };
  BulutBag.prototype.close=function(){ if(!this.open) return; this.open=false; this.yay('close'); };
  BulutBag.prototype.yolla=function(m){ var self=this, veri;
    try{ veri=JSON.stringify(m); }catch(e){ return; }
    if(m && m.t==='roster'){ // bulutta çocuk fotoğrafı dolaşmasın: listede yalnız adlar gider
      try{ var k=JSON.parse(veri); k.list=(k.list||[]).map(function(s){ s.thumb=''; return s; }); veri=JSON.stringify(k); }catch(e){}
    }
    if(veri.length>950000){ try{ toast('⚠️ Bu veri bulut için çok büyük, gönderilemedi'); }catch(e){} return; }
    fsEkle(odaYolu(self.oda)+'/programlar',{yon:self.yon,kim:self.ben,kime:self.peer,veri:veri}).catch(function(){ try{ toast('📡 Gönderilemedi, internet yavaş olabilir'); }catch(e){} });
  };
  /* sık mesajlar (liste, kod, hareket) birleştirilir: yalnız en sonuncusu gider */
  var SIK={roster:500,codeState:500,pose:700,codeHi:500};
  BulutBag.prototype.send=function(m){ var self=this; if(!this.open||!m) return;
    var t=m.t, ara=SIK[t];
    if(!ara){ return this.yolla(m); }
    this.bek[t]=m; if(this.zam[t]) return;
    this.zam[t]=setTimeout(function(){ var x=self.bek[t]; delete self.bek[t]; self.zam[t]=null; if(x) self.yolla(x); }, ara);
  };
  window.BulutBag=BulutBag;

  /* ================= TAHTA: bulut odası ================= */
  var T={son:null, kod:null, zam:null, nabiz:null, bag:{}};
  function tahtaOdaKur(){
    if(typeof db==='undefined'||!db||!db.code) return;
    if(T.kod===db.code && T.son) return;
    T.kod=db.code; T.son=null;
    var oda=odaYolu(T.kod);
    fsYaz(oda,{tip:'minikrobot',son:Date.now()}).then(function(){
      return fsEkle(oda+'/programlar',{yon:'x',kim:'tahta',kime:'',veri:''});
    }).then(function(id){ return stAl(oda+'/programlar',id); }).then(function(st){ T.son=st||new Date(Date.now()-30000).toISOString(); tahtaYokla(); })
      .catch(function(){ T.kod=null; setTimeout(tahtaOdaKur,15000); });
  }
  function tahtaYokla(){
    if(!T.son||document.hidden) return;
    if(typeof db!=='undefined'&&db&&db.code!==T.kod){ tahtaOdaKur(); return; }
    var oda=odaYolu(T.kod);
    fsYeniler(oda,T.son).then(function(l){
      l.forEach(function(d){ if(d.st&&d.st>T.son) T.son=d.st; if(d.yon!=='t') return;
        var c=T.bag[d.kim];
        if(!c||!c.open){ c=new BulutBag(T.kod,'tahta',d.kim,'p'); T.bag[d.kim]=c; conns.push(c);
          c.on('close',function(){ conns=conns.filter(function(x){return x!==c;}); try{setCon();}catch(e){} });
          try{ setCon(); sendRoster(c); toast('📱 Telefon bağlandı! ☁️'); sfx.pop(); }catch(e){} }
        c.son=Date.now();
        var m=null; try{ m=JSON.parse(d.veri||'null'); }catch(e){}
        if(m&&m.t!=='ping'){ try{ handleMsg(m,c); }catch(e){ console.warn(e); } }
        if(m&&m.t==='add'){ fsYaz(oda+'/programlar/'+d._id,{veri:'{"t":"add","silindi":1}'},['veri']).catch(function(){}); } // çocuğun fotoğrafı bulutta kalmasın
      });
      // 10 dk sesi çıkmayan telefonları listeden çıkar
      Object.keys(T.bag).forEach(function(k){ var c=T.bag[k]; if(c.open&&Date.now()-c.son>600000){ c.close(); delete T.bag[k]; } });
    }).catch(function(){});
  }
  function tahtaBaslat(){
    tahtaOdaKur();
    clearInterval(T.zam); T.zam=setInterval(tahtaYokla,2500);
    clearInterval(T.nabiz); T.nabiz=setInterval(function(){ if(T.kod) fsYaz(odaYolu(T.kod),{son:Date.now()},['son']).catch(function(){}); },60000);
    document.addEventListener('visibilitychange',function(){ if(!document.hidden) tahtaYokla(); });
  }
  var _initBoard=window.initBoard;
  if(typeof initBoard==='function'){ initBoard=function(){ var r=_initBoard.apply(this,arguments); try{ tahtaBaslat(); }catch(e){} return r; }; }
  // durum yazısı: yalnız bulut bağlantısı varken de "telefon bağlı" görünsün
  if(typeof setCon==='function'){ var _setCon=setCon; setCon=function(){ _setCon(); try{ var n=conns.filter(function(c){return c.open;}).length; if(n&&db){ $('#conDot').classList.add('ok'); $('#conTxt').textContent='📱 '+n+' telefon bağlı · '+db.code; } else if(db&&(!peer||peer.disconnected)&&T.son){ $('#conTxt').textContent='Kod: '+db.code+' ☁️'; } }catch(e){} }; }

  /* ================= TELEFON ================= */
  var P={deneme:0, bulut:null, zam:null, son:null, ben:null};
  function pVeri(d){ if(!d) return;
    if(d.t==='roster'){ roster=d; if(pCur==='canli'){ var e=document.getElementById('lvChips'); if(e) e.innerHTML=pChips(); } else if(pCur!=='foto'||!pImg) pRender(); else pUpdateCls(); }
    else if(d.t==='added'){ toast('✅ '+(d.name||'Öğrenci')+' tahtaya gönderildi!'); }
    else if(d.t==='codeState'){ codeState=d; if(pCur==='kod') pRender(); }
    else if(typeof window.pExtVeri==='function'){ try{ window.pExtVeri(d); }catch(e){} }
  }
  function kodKaydet(k){ try{ LS.set('mr_code',k); LS.set('mr_code_t',Date.now()); }catch(e){} }
  function baglandi(c, tur, my){
    if(my!==P.deneme) return;
    pConn=c; kodKaydet(pCode);
    pSetStat(true,'Tahtaya bağlı · '+pCode+(tur==='bulut'?' ☁️':''));
    try{ c.send({t:'hello'}); }catch(e){}
    if(navigator.vibrate) navigator.vibrate(60);
    if(tur==='bulut') toast('☁️ Bulut üzerinden bağlandı');
    c.on('data',function(d){ if(my===P.deneme) pVeri(d); });
    c.on('close',function(){ if(my!==P.deneme||!pCode) return; pSetStat(false,'Bağlantı koptu, yeniden bağlanıyor…'); setTimeout(function(){ if(pCode&&my===P.deneme) pConnect(); },2500); });
    try{ pRender(); }catch(e){}
  }
  function bulutDurdur(){ clearInterval(P.zam); P.zam=null; if(P.bulut){ P.bulut.open=false; P.bulut=null; } }
  function telefonBulut(my){
    var kod=pCode, oda=odaYolu(kod);
    return fsAl(oda).then(function(o){
      if(!o||Date.now()-(o.son||0)>8*3600e3) return null;
      if(!P.ben){ P.ben=(LS.get('mr_ben',null))||('p'+yeniId().slice(0,10)); LS.set('mr_ben',P.ben); }
      return fsEkle(oda+'/programlar',{yon:'t',kim:P.ben,kime:'tahta',veri:'{"t":"ping"}'}).then(function(id){ return stAl(oda+'/programlar',id); }).then(function(st){
        if(my!==P.deneme) return null;
        bulutDurdur();
        var c=new BulutBag(kod,P.ben,'tahta','t'); P.bulut=c; P.son=st||new Date(Date.now()-5000).toISOString();
        var yokla=function(){ if(!c.open||document.hidden) return;
          fsYeniler(oda,P.son).then(function(l){ l.forEach(function(d){ if(d.st&&d.st>P.son) P.son=d.st; if(d.yon!=='p'||(d.kime!==P.ben&&d.kime!=='*')) return; var m=null; try{m=JSON.parse(d.veri||'null');}catch(e){} if(m) c.yay('data',m); if((d.veri||'').indexOf('data:image')>=0) fsYaz(oda+'/programlar/'+d._id,{veri:'{"t":"x","silindi":1}'},['veri']).catch(function(){}); }); }).catch(function(){});
        };
        P.zam=setInterval(yokla,2000); c.yokla=yokla;
        setInterval(function(){ if(c.open&&!document.hidden) c.yolla({t:'ping'}); },120000);
        return c;
      });
    }).catch(function(){ return null; });
  }
  if(typeof pConnect==='function'){
    pConnect=function(){
      if(!pCode){ pRenderConnect(); return; }
      var my=++P.deneme, bitti=false; P.t=Date.now();
      bulutDurdur(); try{ if(pConn&&pConn.close&&!pConn.bulut) pConn.close(); }catch(e){} pConn=null;
      pSetStat(false,'Bağlanıyor… '+pCode); $('#pNav').classList.remove('hide'); try{ pRender(); }catch(e){}
      if(window.Peer){
        try{ if(pPeer) pPeer.destroy(); }catch(e){}
        try{ pPeer=new Peer({debug:0});
          pPeer.on('open',function(){ if(my!==P.deneme) return; var c=pPeer.connect(PREFIX+pCode,{reliable:true});
            c.on('open',function(){ if(bitti||my!==P.deneme) return; bitti=true; bulutDurdur(); baglandi(c,'dogrudan',my); });
            c.on('error',function(){}); });
          pPeer.on('error',function(){});
        }catch(e){}
      }
      setTimeout(function(){ if(bitti||my!==P.deneme) return; pSetStat(false,'Bağlanıyor… '+pCode+' ☁️');
        telefonBulut(my).then(function(c){ if(!c||bitti||my!==P.deneme) return; bitti=true; try{ if(pPeer) pPeer.destroy(); }catch(e){} baglandi(c,'bulut',my); }); }, window.Peer?4000:0);
      setTimeout(function(){ if(bitti||my!==P.deneme) return; P.deneme++; pSetStat(false,'Tahta bulunamadı');
        toast('Tahta bulunamadı. Tahtada Minik Robotçular açık mı? Kod: '+pCode); pCode=null; pRenderConnect(); }, 16000);
    };
  }
  // telefon: sayfa yeniden açılınca ya da geri gelince son tahtaya kendiliğinden bağlan
  if(typeof initPhone==='function'){
    var _initPhone=initPhone;
    initPhone=function(code){
      if(!code){ var k=LS.get('mr_code',null), t=LS.get('mr_code_t',0); if(k&&/^\d{4}$/.test(String(k))&&Date.now()-t<10*3600e3) code=String(k); }
      return _initPhone(code);
    };
  }
  document.addEventListener('visibilitychange',function(){
    if(document.hidden||typeof pCode==='undefined'||!pCode) return;
    if(pConn&&pConn.open){ if(pConn.yokla) pConn.yokla(); return; }
    pConnect();
  });
  // Canlı: yavaş ağda hareket verisi birikmesin (doğrudan bağlantıda tampon doluysa atla)
  if(typeof sendQ==='function'){ var _sendQ=sendQ; sendQ=function(m){ try{ if(m&&m.t==='pose'&&pConn&&!pConn.bulut&&pConn.dataChannel&&pConn.dataChannel.bufferedAmount>48000) return; }catch(e){} return _sendQ(m); }; }

  /* ---------- isteğe bağlı ad + yazılan adı koru ---------- */
  window.pAdTaslak=window.pAdTaslak||'';
  document.addEventListener('input',function(e){ if(e.target&&e.target.id==='pName') window.pAdTaslak=e.target.value; });
  if(typeof pRender==='function'){ var _pRender=pRender; pRender=function(){ var r=_pRender.apply(this,arguments);
      try{ var i=document.getElementById('pName'); if(i){ i.placeholder='Adı (isteğe bağlı) · ör. Ayaz'; if(window.pAdTaslak&&!i.value) i.value=window.pAdTaslak; } }catch(e){} taleBoya(document.getElementById('pBody')); return r; }; }
  if(typeof pSendPhoto==='function'){
    var _pSend=pSendPhoto;
    pSendPhoto=function(){
      if(!pImg){ toast('Önce 📷 fotoğraf çekin ya da 🖼️ galeriden seçin'); return; }
      var i=document.getElementById('pName');
      if(i&&!i.value.trim()){ var n=((roster&&roster.list)?roster.list.length:0)+1; i.value='Robotçu '+n; }
      var r=_pSend.apply(this,arguments); if(!pImg) window.pAdTaslak=''; return r;
    };
  }
  // send(): bağlı değilken yeniden bağlanmayı dene
  if(typeof send==='function'){ var _send=send; send=function(m){ if(!(pConn&&pConn.open)&&typeof pCode!=='undefined'&&pCode){ toast('Bağlantı yenileniyor, birazdan tekrar deneyin…'); if(Date.now()-(P.t||0)>8000){ P.t=Date.now(); pConnect(); } return false; } return _send(m); }; }

  /* ================= TALE-BOT RENKLERİ ================= */
  var TB={ yukari:{bg:'#1f9d48',fg:'#fff',ad:'İLERİ',alt:'(yukarı)'}, ileri:{bg:'#1f9d48',fg:'#fff',ad:'İLERİ',alt:'(yukarı)'},
           asagi:{bg:'#e0312f',fg:'#fff',ad:'GERİ',alt:'(aşağı)'}, geri:{bg:'#e0312f',fg:'#fff',ad:'GERİ',alt:'(aşağı)'},
           sol:{bg:'#f2b705',fg:'#3b2a00',ad:'SOL',alt:''}, sag:{bg:'#1f86e0',fg:'#fff',ad:'SAĞ',alt:''}, run:{bg:'#f28c28',fg:'#fff',ad:'BAŞLAT',alt:''} };
  function yonBul(b){ var a=(b.getAttribute('onclick')||'')+' '+(b.getAttribute('onpointerdown')||'');
    var m=a.match(/'(yukari|asagi|sol|sag|ileri|geri)'/); if(m) return m[1];
    if(/a:'run'|codeRun\(|runCode\(/.test(a)) return 'run'; return null; }
  function taleBoya(kok){ if(!kok) return;
    kok.querySelectorAll('button').forEach(function(b){ if(b.dataset.tb) return; var y=yonBul(b); if(!y) return; var r=TB[y];
      if(b.closest('.yBtn')||b.classList.contains('yBtn')) return;
      b.dataset.tb=1; b.style.background=r.bg; b.style.color=r.fg; b.style.textShadow='none';
      if(!/İLERİ|GERİ|SOL|SAĞ|BAŞLAT/.test(b.textContent)){ b.insertAdjacentHTML('beforeend','<small class="tbAd">'+r.ad+(r.alt?' <i>'+r.alt+'</i>':'')+'</small>'); }
      else if(r.alt&&!/yukarı|aşağı/.test(b.textContent)){ b.insertAdjacentHTML('beforeend',' <small class="tbAlt">'+r.alt+'</small>'); }
    }); }
  window.taleBoya=taleBoya;
  var st=document.createElement('style');
  st.textContent='.tbAd{display:block;font:800 11px/1.1 "Baloo 2",system-ui,sans-serif;letter-spacing:.3px;margin-top:2px}.tbAd i{font-style:normal;font-weight:700;opacity:.9}.tbAlt{font-size:.62em;font-weight:700;opacity:.9}'
    +'.dbtn[data-tb],.pDpad button[data-tb]{display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}'
    +'.tbRehber{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}.tbRehber span{border-radius:10px;padding:4px 10px;font:800 13px "Baloo 2",system-ui,sans-serif}';
  document.head.appendChild(st);
  var tbZam=null; new MutationObserver(function(){ clearTimeout(tbZam); tbZam=setTimeout(function(){ taleBoya(document.body); },120); }).observe(document.documentElement,{childList:true,subtree:true});
  window.addEventListener('load',function(){ setTimeout(function(){ taleBoya(document.body); },300); });
  // 🏠 Site düğmesi alttaki sekmelerin/sınıf düğmesinin üstüne binmesin (kendin taşıdıysan dokunulmaz)
  setInterval(function(){ var b=document.getElementById('bo-don'); if(!b||b.dataset.mr16) return; b.dataset.mr16=1; var kayit=null; try{ kayit=localStorage.getItem('bo_don_pos'); }catch(e){} if(!kayit){ b.style.top='auto'; b.style.bottom='calc(92px + env(safe-area-inset-bottom))'; } },800);
})();
