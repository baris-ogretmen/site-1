/* ============================================================
   ZGIRIS — ZİRVE zorunlu öğrenci girişi + öğretmen paneli
   (zgiris.js yapısına harfiyen uyularak yazıldı; Barış'ın asıl
   zgiris.js dosyası gelirse bu blok birebir onunla değiştirilir)
   ============================================================ */
(function(){
  const AYAR = window.ZGIRIS_AYAR || {projectId:'shaped-totem-481514-c5', apiKey:'', koleksiyon:'oyun_girisleri', pin:'2026'};
  const TABAN = 'https://firestore.googleapis.com/v1/projects/'+AYAR.projectId+'/databases/(default)/documents';
  const k = AYAR.apiKey ? ('?key='+AYAR.apiKey) : '';
  const k2 = AYAR.apiKey ? ('&key='+AYAR.apiKey) : '';
  let ogrenci=null, docAdi=null, oyunAdi='', renk='#7a4fe0', kalpTimer=null;
  const ls={get(a){try{return localStorage.getItem(a)}catch(e){return null}},set(a,b){try{localStorage.setItem(a,b)}catch(e){}}};

  function cihaz(){
    const ua=navigator.userAgent||'', dpr=window.devicePixelRatio||1;
    const sw=screen.width||innerWidth, sh=screen.height||innerHeight, uz=Math.max(sw,sh), kisa=Math.min(sw,sh);
    const dokun=('ontouchstart' in window)||navigator.maxTouchPoints>0;
    let os='Diğer';
    if(/iPhone/.test(ua)) os='iPhone'; else if(/iPad/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)) os='iPad';
    else if(/Android/.test(ua)) os='Android'; else if(/CrOS/.test(ua)) os='Chromebook'; else if(/Windows/.test(ua)) os='Windows';
    else if(/Mac OS X|Macintosh/.test(ua)) os='Mac'; else if(/Linux/.test(ua)) os='Linux';
    let tur='Bilgisayar';
    if(dokun && ((uz>=1700 && dpr<=1.3) || uz*dpr>=3000 && os!=='iPad' && os!=='iPhone' && kisa>=900)) tur='Akıllı Tahta';
    else if(dokun && kisa<600) tur='Telefon';
    else if(dokun && (os==='iPad'||os==='Android'||kisa<1100)) tur='Tablet';
    let tarayici='Diğer';
    if(/Edg\//.test(ua)) tarayici='Edge'; else if(/OPR\//.test(ua)) tarayici='Opera'; else if(/Chrome\//.test(ua)) tarayici='Chrome';
    else if(/Firefox\//.test(ua)) tarayici='Firefox'; else if(/Safari\//.test(ua)) tarayici='Safari';
    return {os,tur,tarayici,ekran:sw+'x'+sh};
  }
  const F = v => ({stringValue:String(v)});
  const G = s => String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';'); /* panelde güvenli yazı */
  const T = d => ({timestampValue:(d||new Date()).toISOString()});
  function kayitGovde(o){
    const c=cihaz(), now=new Date();
    return {fields:{ad:F(o.ad),soyad:F(o.soyad),sinif:F(o.sinif),sube:F(o.sube),oyun:F(oyunAdi),cihaz:F(c.tur),os:F(c.os),
      tarayici:F(c.tarayici),ekran:F(c.ekran),giris:T(now),son:T(now)}};
  }
  async function gonder(govde){
    const r=await fetch(TABAN+'/'+AYAR.koleksiyon+k,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(govde)});
    if(!r.ok) throw new Error('HTTP '+r.status);
    const j=await r.json(); return j.name;
  }
  function kuyrukOku(){try{return JSON.parse(ls.get('zirve_giris_bekleyen')||'[]')}catch(e){return []}}
  function kuyrukYaz(a){ls.set('zirve_giris_bekleyen',JSON.stringify(a.slice(-50)))}
  async function kuyrukGonder(){
    const q=kuyrukOku(); if(!q.length||!navigator.onLine) return;
    const kalan=[];
    for(const g of q){ try{ await gonder(g); }catch(e){ kalan.push(g); } }
    kuyrukYaz(kalan);
  }
  async function kaydet(){
    const g=kayitGovde(ogrenci);
    try{ docAdi=await gonder(g); }catch(e){ const q=kuyrukOku(); q.push(g); kuyrukYaz(q); docAdi=null; }
    kuyrukGonder();
  }
  async function sonGoruldu(){
    if(!docAdi||document.hidden) return;
    try{ await fetch('https://firestore.googleapis.com/v1/'+docAdi+'?updateMask.fieldPaths=son'+k2,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{son:T()}})}); }catch(e){}
  }
  async function listele(){
    const r=await fetch(TABAN+':runQuery'+k,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({structuredQuery:{from:[{collectionId:AYAR.koleksiyon}],orderBy:[{field:{fieldPath:'giris'},direction:'DESCENDING'}],limit:800}})});
    if(!r.ok) throw new Error('HTTP '+r.status);
    const j=await r.json();
    return j.filter(x=>x.document).map(x=>{const f=x.document.fields||{},o={};for(const a in f){const v=f[a];o[a]=v.stringValue??v.timestampValue??v.integerValue??v.doubleValue??''}return o;});
  }
  function css(){
    if(document.getElementById('zg-css')) return;
    const s=document.createElement('style'); s.id='zg-css';
    s.textContent=`.zg-ort{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;padding:1rem;
      background:radial-gradient(circle at 50% 30%,color-mix(in srgb,var(--zg) 55%,#000),#120a22 75%);font-family:Nunito,system-ui,sans-serif;zoom:var(--egt-z,1)}
      body.cocuk-boyu .zg-ort{align-items:flex-end}
      .zg-kart{background:#fff;color:#1d2238;border-radius:1.4rem;padding:1.2rem;width:min(100%,30rem);box-shadow:0 1rem 3rem rgba(0,0,0,.5);max-height:94vh;overflow:auto}
      .zg-kart h3{margin:0 0 .2rem;font-size:1.5rem;color:var(--zg);font-weight:900}
      .zg-kart p{margin:.1rem 0 .7rem;color:#555;font-weight:700}
      .zg-kart label{display:block;font-weight:800;font-size:.95rem;margin:.45rem 0 .2rem;color:#333}
      .zg-kart input,.zg-kart select{width:100%;font:800 1.15rem Nunito,system-ui,sans-serif;padding:.6rem .7rem;border-radius:.8rem;border:2px solid #ddd;outline:none}
      .zg-kart input:focus,.zg-kart select:focus{border-color:var(--zg)}
      .zg-ikili{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}
      .zg-btn{display:block;width:100%;margin-top:.8rem;padding:.8rem;border:0;border-radius:.9rem;background:var(--zg);color:#fff;font:900 1.2rem Nunito,system-ui,sans-serif;cursor:pointer}
      .zg-btn.ik{background:#eee;color:#333}
      .zg-hata{color:#d0303a;font-weight:800;min-height:1.2rem;margin-top:.4rem}
      .zg-site{background:none;border:0;color:#6b5f8a;font:800 .95rem Nunito,sans-serif;margin-top:.6rem;cursor:pointer;width:100%}
      .zg-panel{width:min(100%,64rem)}
      .zg-ozet{display:grid;grid-template-columns:repeat(auto-fit,minmax(8rem,1fr));gap:.5rem;margin:.5rem 0}
      .zg-ozet div{background:#f4f1fb;border-radius:.8rem;padding:.5rem;text-align:center;font-weight:800}
      .zg-ozet b{display:block;font-size:1.5rem;color:var(--zg)}
      .zg-filtre{display:flex;flex-wrap:wrap;gap:.4rem}.zg-filtre>*{flex:1;min-width:8rem;font-size:1rem!important;padding:.45rem!important}
      .zg-tablo{width:100%;border-collapse:collapse;margin-top:.5rem;font-size:.9rem}
      .zg-tablo th,.zg-tablo td{border-bottom:1px solid #eee;padding:.35rem;text-align:left}
      .zg-tablo th{background:#f4f1fb;position:sticky;top:0}
      .zg-nokta{display:inline-block;width:.6rem;height:.6rem;border-radius:50%;background:#2fbf71;margin-right:.3rem}
      .zg-ust{display:flex;gap:.4rem;flex-wrap:wrap;justify-content:flex-end}
      .zg-ust button{border:0;border-radius:.7rem;padding:.45rem .8rem;font:800 .95rem Nunito,sans-serif;background:#eee;cursor:pointer}`;
    document.head.appendChild(s);
  }
  const SINIFLAR=['Anaokulu','1','2','3','4','5','6','7','8','9','10','11','12','Öğretmen'];
  const SUBELER=['A','B','C','D','E','F','G','H'];
  const harfOk=s=>/^[A-Za-zÇĞİÖŞÜçğıöşüÂâÎîÛû' -]{2,}$/.test(s.trim());
  const buyukBas=s=>s.trim().toLocaleLowerCase('tr').split(/\s+/).map(w=>w.charAt(0).toLocaleUpperCase('tr')+w.slice(1)).join(' ');
  function el(h){const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild;}
  function tusKes(n){['keydown','keyup','keypress'].forEach(t=>n.addEventListener(t,e=>e.stopPropagation()));}
  function siteDugme(){return '<button class="zg-site" data-zg="site">🏠 Siteye Dön</button>';}
  function siteBagla(n){n.querySelectorAll('[data-zg=site]').forEach(b=>b.onclick=()=>{ if(window.ZIRVE_siteyeDon) window.ZIRVE_siteyeDon(); else location.href='https://baris-ogretmen.github.io/site-1/'; });}
  function formGoster(coz){
    const ort=el(`<div class="zg-ort" style="--zg:${renk}"><div class="zg-kart">
      <h3>👋 ${oyunAdi}</h3><p>Oyuna başlamak için kendini tanıt.</p>
      <div class="zg-ikili"><div><label>Adın</label><input id="zgAd" autocomplete="given-name" maxlength="30"></div>
      <div><label>Soyadın</label><input id="zgSoyad" autocomplete="family-name" maxlength="30"></div></div>
      <div class="zg-ikili"><div><label>Sınıfın</label><select id="zgSinif"><option value="">Seç…</option>${SINIFLAR.map(s=>`<option>${s}</option>`).join('')}</select></div>
      <div><label>Şuben</label><select id="zgSube"><option value="">Seç…</option>${SUBELER.map(s=>`<option>${s}</option>`).join('')}</select></div></div>
      <div class="zg-hata" id="zgHata"></div>
      <button class="zg-btn" id="zgTamam">Oyuna Gir ▶</button>${siteDugme()}</div></div>`);
    tusKes(ort); document.body.appendChild(ort); siteBagla(ort);
    const $=i=>ort.querySelector('#'+i);
    $('zgTamam').onclick=()=>{
      const ad=$('zgAd').value, soyad=$('zgSoyad').value, sinif=$('zgSinif').value, sube=$('zgSube').value;
      const ana = sinif==='Anaokulu';
      if(!harfOk(ad)) return $('zgHata').textContent='Adını en az 2 harfle yaz.';
      if(!(ana && !soyad.trim()) && !harfOk(soyad)) return $('zgHata').textContent='Soyadını en az 2 harfle yaz.';
      if(!sinif) return $('zgHata').textContent='Sınıfını seç.';
      if(!sube) return $('zgHata').textContent='Şubeni seç.';
      ogrenci={ad:buyukBas(ad),soyad:soyad.trim().toLocaleUpperCase('tr'),sinif,sube};
      ls.set('zirve_ogrenci',JSON.stringify(ogrenci)); ort.remove(); bitir(coz);
    };
    ort.addEventListener('keydown',e=>{if(e.key==='Enter')$('zgTamam').click();});
    setTimeout(()=>{ if(!document.body.classList.contains('cocuk-boyu')) $('zgAd').focus(); },60);
  }
  function tekrarGoster(o,coz){
    const ort=el(`<div class="zg-ort" style="--zg:${renk}"><div class="zg-kart" style="text-align:center">
      <h3>Tekrar hoş geldin! 🎉</h3><p style="font-size:1.25rem;color:#1d2238">${G(o.ad)} ${G(o.soyad)}<br><span style="color:#777;font-size:1rem">${o.sinif}${o.sinif==='Öğretmen'||o.sinif==='Anaokulu'?'':'. sınıf'} · ${o.sube} şubesi</span></p>
      <button class="zg-btn" id="zgEvet">✅ Evet, benim</button><button class="zg-btn ik" id="zgHayir">Ben değilim</button>${siteDugme()}</div></div>`);
    tusKes(ort); document.body.appendChild(ort); siteBagla(ort);
    ort.querySelector('#zgEvet').onclick=()=>{ogrenci=o;ort.remove();bitir(coz);};
    ort.querySelector('#zgHayir').onclick=()=>{ort.remove();formGoster(coz);};
  }
  function bitir(coz){
    if(window.EGT) window.EGT.mesgul=false;
    kaydet();
    clearInterval(kalpTimer); kalpTimer=setInterval(sonGoruldu,120000);
    window.ZGIRIS.ogrenci=ogrenci; coz(ogrenci);
  }
  function baslat(o){
    o=o||{}; oyunAdi=o.oyun||document.title; renk=o.renk||renk; css();
    if(window.EGT) window.EGT.mesgul=true;
    addEventListener('online',kuyrukGonder);
    return new Promise(coz=>{
      let kayit=null; try{kayit=JSON.parse(ls.get('zirve_ogrenci')||'null')}catch(e){}
      if(kayit&&kayit.ad&&kayit.sinif) tekrarGoster(kayit,coz); else formGoster(coz);
    });
  }
  function panelAc(){
    css();
    if(ls.get('zirve_ogretmen_ok')!=='1'){
      const ort=el(`<div class="zg-ort" style="--zg:${renk}"><div class="zg-kart"><h3>👩‍🏫 Öğretmen Paneli</h3><p>Şifreyi gir.</p>
        <input id="zgPin" type="password" inputmode="numeric" maxlength="12"><div class="zg-hata" id="zgPH"></div>
        <button class="zg-btn" id="zgPOk">Aç</button><button class="zg-btn ik" id="zgPKap">Kapat</button></div></div>`);
      tusKes(ort); document.body.appendChild(ort);
      const ok=()=>{ if(ort.querySelector('#zgPin').value===AYAR.pin){ls.set('zirve_ogretmen_ok','1');ort.remove();panelGoster();} else ort.querySelector('#zgPH').textContent='Şifre yanlış.'; };
      ort.querySelector('#zgPOk').onclick=ok; ort.addEventListener('keydown',e=>{if(e.key==='Enter')ok();});
      ort.querySelector('#zgPKap').onclick=()=>ort.remove();
      return;
    }
    panelGoster();
  }
  function tarihYaz(s){ if(!s) return '—'; const d=new Date(s); return d.toLocaleDateString('tr-TR')+' '+d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}); }
  function cihazIk(t){return {'Telefon':'📱','Tablet':'📲','Bilgisayar':'💻','Akıllı Tahta':'🖥️'}[t]||'❔';}
  function panelGoster(){
    const ort=el(`<div class="zg-ort" style="--zg:${renk}"><div class="zg-kart zg-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap"><h3>👩‍🏫 Öğretmen Paneli</h3>
      <div class="zg-ust"><button id="zgYen">🔄 Yenile</button><button id="zgKop">📋 Kopyala</button><button id="zgUnut">🔒 Şifreyi unut</button><button id="zgKap">✕ Kapat</button></div></div>
      <div class="zg-ozet" id="zgOzet"></div>
      <div class="zg-filtre"><input id="zgAra" placeholder="🔎 Ad ara"><select id="zgFO"><option value="">Tüm oyunlar</option></select>
      <select id="zgFS"><option value="">Tüm sınıflar</option>${SINIFLAR.map(s=>`<option>${s}</option>`).join('')}</select>
      <select id="zgFC"><option value="">Tüm cihazlar</option><option>Telefon</option><option>Tablet</option><option>Bilgisayar</option><option>Akıllı Tahta</option></select></div>
      <div style="max-height:50vh;overflow:auto"><table class="zg-tablo"><thead><tr><th>Öğrenci</th><th>Sınıf</th><th>Oyun</th><th>Cihaz</th><th>Giriş</th><th>Son görülme</th></tr></thead><tbody id="zgTb"><tr><td colspan="6">Yükleniyor…</td></tr></tbody></table></div>
      <p class="zg-hata" id="zgPHata" style="font-size:.9rem"></p></div></div>`);
    tusKes(ort); document.body.appendChild(ort);
    const $=i=>ort.querySelector('#'+i); let veri=[], gorunen=[];
    const cevrim=r=>r.son && (Date.now()-new Date(r.son).getTime()<5*60000);
    function ciz(){
      const a=$('zgAra').value.toLocaleLowerCase('tr'), fo=$('zgFO').value, fs=$('zgFS').value, fc=$('zgFC').value;
      gorunen=veri.filter(r=>(!a||(r.ad+' '+r.soyad).toLocaleLowerCase('tr').includes(a))&&(!fo||r.oyun===fo)&&(!fs||r.sinif===fs)&&(!fc||r.cihaz===fc));
      const bugun=new Date().toDateString();
      const say=t=>gorunen.filter(r=>r.cihaz===t).length;
      $('zgOzet').innerHTML=`<div><b>${gorunen.length}</b>Toplam giriş</div><div><b>${new Set(gorunen.map(r=>r.ad+'|'+r.soyad+'|'+r.sinif+'|'+r.sube)).size}</b>Farklı öğrenci</div>
        <div><b>${gorunen.filter(cevrim).length}</b>Şu an oyunda</div><div><b>${gorunen.filter(r=>r.giris&&new Date(r.giris).toDateString()===bugun).length}</b>Bugün</div>
        <div><b style="font-size:1.05rem">📱${say('Telefon')} 📲${say('Tablet')} 💻${say('Bilgisayar')} 🖥️${say('Akıllı Tahta')}</b>Cihazlar</div>`;
      $('zgTb').innerHTML=gorunen.map(r=>`<tr><td>${cevrim(r)?'<span class="zg-nokta"></span>':''}${G(r.ad)} ${G(r.soyad)}</td><td>${G(r.sinif)}-${G(r.sube)}</td><td>${G(r.oyun)}</td>
        <td>${cihazIk(r.cihaz)} ${G(r.cihaz)} · ${G(r.os)} · ${G(r.tarayici)}</td><td>${tarihYaz(r.giris)}</td><td>${tarihYaz(r.son)}</td></tr>`).join('')||'<tr><td colspan="6">Kayıt yok.</td></tr>';
    }
    async function yukle(){
      $('zgPHata').textContent=''; $('zgTb').innerHTML='<tr><td colspan="6">Yükleniyor…</td></tr>';
      try{ veri=await listele();
        const oy=[...new Set(veri.map(r=>r.oyun).filter(Boolean))].sort(); const sec=$('zgFO').value;
        $('zgFO').innerHTML='<option value="">Tüm oyunlar</option>'+oy.map(o=>`<option${o===sec?' selected':''}>${G(o)}</option>`).join('');
        ciz();
      }catch(e){ $('zgTb').innerHTML='<tr><td colspan="6">Liste alınamadı.</td></tr>'; $('zgPHata').textContent='İnternet bağlantısını ya da Firestore kurallarını kontrol et ('+e.message+').'; }
    }
    ['zgAra','zgFO','zgFS','zgFC'].forEach(i=>$(i).addEventListener('input',ciz));
    $('zgYen').onclick=yukle; $('zgKap').onclick=()=>ort.remove();
    $('zgUnut').onclick=()=>{try{localStorage.removeItem('zirve_ogretmen_ok')}catch(e){} ort.remove();};
    $('zgKop').onclick=()=>{
      const tsv=['Ad\tSoyad\tSınıf\tŞube\tOyun\tCihaz\tİşletim sistemi\tTarayıcı\tEkran\tGiriş\tSon görülme'].concat(gorunen.map(r=>[r.ad,r.soyad,r.sinif,r.sube,r.oyun,r.cihaz,r.os,r.tarayici,r.ekran,tarihYaz(r.giris),tarihYaz(r.son)].join('\t'))).join('\n');
      (navigator.clipboard?navigator.clipboard.writeText(tsv):Promise.reject()).then(()=>{$('zgKop').textContent='✅ Kopyalandı';},()=>{$('zgPHata').textContent='Kopyalanamadı — tarayıcı izin vermedi.';});
    };
    yukle();
  }
  window.ZGIRIS={baslat,panelAc,cihaz,ayar:AYAR,ogrenci:null};
})();

