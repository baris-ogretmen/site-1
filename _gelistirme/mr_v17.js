/* =====================================================================
   v17: ARKADAN ÇEKİM YÖNLERİ + ÇALIŞMALARIM + TAKIM ÇALIŞMASI + VELİYE NOT
   1) Telefon çocuğun ARKASINDA, çocuk tahtaya bakıyor (varsayılan ve önerilen):
      çocuğun sağı = görüntünün sağı = tahtanın sağı; ileri = tahtaya doğru (çocuk küçülür).
      Bu modda sağ-sol ASLA ters çevrilmez; çocuk testte yanlış tarafa adım atsa da ayar bozulmaz.
      Eski ters ayarlar (özel kalibrasyon, tahtadaki ↔️/↕️ çevirme) bir kez sıfırlanır.
   2) Kollar havadayken / çömelince / zıplarken ileri-geri dondurulur (yanlış "ileri" çıkmaz).
   3) Yön Testi çocuğun adım boyunu öğrenir (küçük adım da sayılır).
   4) Öğrenci dosyası: 🎒 Çalışmaları (boyama resimleri dahil) + 👫 Takım çalışmaları.
   5) 👫 Takım Çalışması: takımlara ayır, sırayla oyna, ekransız takım görevleri.
   6) 💌 Veliye Not: yeni tasarım rapor + hazır öğretmen cümleleri.
   ===================================================================== */
const SURUM17='v17';

/* =================== TELEFON: arkadan çekim =================== */
lv.gain=LS.get('mr_gain',null)||{a:1,b:1};
(function(){if(!LS.get('mr_v17yon',null)){try{setCamPos('arka',true)}catch(e){}LS.set('mr_v17yon',1)}})();
/* iskelet noktalarını yakala (kollar/kalça kontrolü için) */
const _lvDrawSk17=lvDrawSk;lvDrawSk=function(x,P,c,vw){if(c==='#2ec4b6')lv.P17=P;return _lvDrawSk17.apply(this,arguments)};
const _lvSolve17=lvSolve;lvSolve=function(f){const r0=_lvSolve17(f);const g=lv.gain||{a:1,b:1};const r=[r0[0]*g.a,r0[1]*g.b];
  const P=lv.P17,b=lv.base;let hold=false;
  if(P&&b&&b.T){const up=(w,sh)=>P[w]&&P[sh]&&P[w].v>.4&&P[sh].v>.3&&P[w].y<P[sh].y;if(up('lw','ls')||up('rw','rs'))hold=true;
    const hs=['lh','rh'].filter(k=>P[k]&&P[k].v>.25);if(hs.length){const hy=hs.reduce((a,k)=>a+P[k].y,0)/hs.length;const dy=(hy-b.y)/b.T;if(dy>.3||dy<-.55)hold=true}}
  if(hold&&lv.lastB17!=null)r[1]=lv.lastB17;else lv.lastB17=r[1];lv.hold17=hold;return r};
/* kamera açılınca tahtaya "yönler telefonda" haberi: tahtadaki eski çevirmeler kapanır */
const _lvStart17=lvStart;lvStart=async function(){const r=await _lvStart17.apply(this,arguments);try{if(lv.run)sendQ({t:'yonfix',cm:LS.get('mr_campos','arka')})}catch(e){}return r};
/* Yön Testi (arkadan): ters çevirme yok, adım boyu öğrenilir */
const _ywTick17=ywTick;ywTick=function(A,B,o){const W2=YW;if(!W2)return;if(LS.get('mr_campos','arka')!=='arka')return _ywTick17(A,B,o);
  if(W2.st==='zero'||W2.st==='b1')return _ywTick17(A,B,o);
  const now=performance.now(),el=now-W2.t0,n=curName();const f=lvFeat(),fx=f[0],fz=f[1];
  const hold=(c,ms)=>{if(c){W2.ok=W2.ok||now;return now-W2.ok>(ms||450)}W2.ok=0;return false};
  const go=(st,say,ui,step)=>{W2.st=st;W2.t0=now;W2.ok=0;ywSay(say);calUI(ui,step)};
  if(W2.st==='sag'){if(el<600)return;W2.pkA=Math.max(W2.pkA||0,fx);
    if(hold(Math.abs(fx)>.3)){if(fx<0){W2.pkA=0;go('b1w',n+'bu SOL taraf oldu 🙂 Önce yerine geri dön.','🙂 Bu SOL oldu · yerine dön',2)}else go('b1',n+'aferin, bu SAĞ! Şimdi eski yerine geri dön.','✅ SAĞ doğru · yerine dön',2);return}
    if(el>10000){W2.t0=now;W2.ok=0;if(++W2.fails>2){YW=null;ywSay('Sağa adımı göremedim. Çocuk baştan ayağa görünsün, telefonu sabit tutun ve tekrar deneyin.');calUI('⚠️ Tekrar deneyelim',-1);return}ywSay(n+'biraz daha büyük bir adım at! SAĞA, mavi bileklik tarafına ➡️')}return}
  if(W2.st==='b1w'){if(el<500)return;if(hold(Math.abs(fx)<.3,350)||el>5000)go('sag',n+'şimdi mavi bileklik tarafına, SAĞA bir adım at ➡️','➡️ Bir adım SAĞA (mavi bileklik tarafı)',2);return}
  if(W2.st==='ileri'){if(el<600)return;W2.pkB=Math.max(W2.pkB||0,-fz);
    if(hold(Math.abs(fz)>.42)){if(fz>0){W2.pkB=0;go('b2w',n+'bu GERİ oldu 🙂 Tahtaya doğru yürüyeceğiz. Önce yerine dön.','🙂 Bu GERİ oldu · yerine dön',3)}else go('b2',n+'aferin, bu İLERİ! Şimdi eski yerine geri dön.','✅ İLERİ doğru · yerine dön',3);return}
    if(el>9000){W2.skipI=true;go('b2',n+'eski yerine geri dön.','↩️ Eski yerine dön',3)}return}
  if(W2.st==='b2w'){if(el<500)return;if(hold(Math.abs(fz)<.35,350)||el>5000)go('ileri',n+'şimdi tahtaya doğru bir adım İLERİ at ⬆️','⬆️ Tahtaya doğru bir adım İLERİ (yukarı)',3);return}
  if(W2.st==='b2'){if(el<500)return;if(hold(Math.abs(fz)<.35&&Math.abs(fx)<.3,350)||el>5000){const R=W2;YW=null;
      const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const g={a:R.pkA>.3?+cl(1.1/R.pkA,.8,1.7).toFixed(2):1,b:(!R.skipI&&R.pkB>.3)?+cl(1.1/R.pkB,.8,1.7).toFixed(2):1};
      setCamPos('arka',true);lv.gain=g;LS.set('mr_gain',g);LS.set('mr_dirok',{t:Date.now(),arka:1,gain:g});lv.base=null;lv.baseAcc=[];sendQ({t:'yonfix',cm:'arka'});
      const msg='Sağ = sağ, ileri = tahtaya doğru'+(R.skipI?' (ileri adımı görülemedi, varsayılan kaldı)':'');
      ywSay('Harika! Yönler hazır. '+msg+'.');calUI('✅ Yönler hazır · '+msg,4);if(navigator.vibrate)navigator.vibrate([80,60,80]);setTimeout(()=>sendQ({t:'yon',a:'center'}),900);try{if(pCur==='canli')setTimeout(pRender,1600)}catch(e){}}}};
function v17GainReset(){lv.gain={a:1,b:1};LS.set('mr_gain',lv.gain);toast('↺ Adım ayarı sıfırlandı');try{pRender()}catch(e){}}
/* Canlı ekranı: arkadan çekim açıklaması */
const _pLiveHTML17=pLiveHTML;pLiveHTML=function(){let h=_pLiveHTML17();const cp=LS.get('mr_campos','arka');
  h=h.replace('Çocuk tahtaya bakıyor, siz/telefon arkasındasınız (varsayılan).','<b>Önerilen.</b> Çocuk tahtaya bakar; telefon çocuğun <b>2–3 m arkasında</b>, bel hizasında ve <b>sabit</b>. Çocuğun sağı = tahtanın sağı, ileri = tahtaya doğru. Sağ-sol kendiliğinden doğrudur, çevirme gerekmez.');
  if(cp==='arka'){const g=lv.gain||{a:1,b:1};const ga=(g.a!==1||g.b!==1);
    h=h.replace('<h3>🧭 Yön Sihirbazı</h3>','<h3>🧭 Yön Testi (arkadan çekim)</h3>').replace('🎯 Kalibrasyon: Yönleri Otomatik Ayarla','🧭 Yön Testini Başlat (1 sağ + 1 ileri adım)').replace('🧭 Yönleri Otomatik Ayarla','🧭 Yön Testini Başlat (1 sağ + 1 ileri adım)')
     .replace('sağ-sol ve ileri-geri kesinleşir.','çocuğun adım boyu öğrenilir. Çocuk yanlış tarafa adım atsa da ayar <b>bozulmaz</b>, sadece tekrar ister.'+(ga?` <span style="white-space:nowrap">Adım ayarı: ↔️ ×${g.a} · ↕️ ×${g.b} <a href="#" onclick="event.preventDefault();v17GainReset()">sıfırla</a></span>`:''));}
  if(cp==='arka'){const K='<div class="pCard" style="padding:10px 12px"><h3 style="margin-bottom:4px">🧪 Yön testi</h3>';const i=h.indexOf(K);if(i>=0){const j=h.indexOf('</div></div>',i);if(j>0)h=h.slice(0,i)+'<details class="pCard" style="padding:10px 12px"><summary style="font-weight:800;cursor:pointer">⚙️ Elle çevirme (yalnız yandan çekimde gerekir)</summary>'+h.slice(i+K.length,j)+'</div></details>'+h.slice(j+12)}}
  return h};

/* =================== TAHTA: telefon yönleri yönetir =================== */
(function(){if(!LS.get('mr_v17yonB',null)){try{live.lr=false;live.fbf=false;LS.set('mr_lrflip',false);LS.set('mr_fbflip',false)}catch(e){}LS.set('mr_v17yonB',1)}})();
const _extMsg17=extMsg;extMsg=function(d,c){if(d&&d.t==='yonfix'){try{live.lr=false;live.fbf=false;LS.set('mr_lrflip',false);LS.set('mr_fbflip',false);live.g.ra=null;yonFlipLbl()}catch(e){}}return _extMsg17(d,c)};

/* =================== TAHTA: 🎒 ÇALIŞMALARIM =================== */
const WK={db:null};
function wkDB(){return WK.db||(WK.db=new Promise((res,rej)=>{try{const r=indexedDB.open('mr_works',1);r.onupgradeneeded=()=>r.result.createObjectStore('img');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}}))}
async function wkPut(k,v){try{const d=await wkDB();return await new Promise(r=>{const t=d.transaction('img','readwrite');t.objectStore('img').put(v,k);t.oncomplete=()=>r(true);t.onerror=()=>r(false)})}catch(e){return false}}
async function wkGet(k){try{const d=await wkDB();return await new Promise(r=>{const q=d.transaction('img').objectStore('img').get(k);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)})}catch(e){return null}}
const WKT={yon:['🧭','Yön Macerası'],kodla:['💻','Kodlama'],takim:['👫','Takım çalışması'],yonkart:['🧭','Yön Kartları'],labirent:['🌀','Labirent']};
function wkTitle(k){const g=(typeof ZGAMES!=='undefined')&&ZGAMES.find(x=>x.k===k);if(g)return [g.e,g.t];if(WKT[k])return WKT[k];if(String(k).startsWith('bk_'))return ['📅','Bülten etkinliği'];if(String(k).startsWith('tg_')){const t=TKG.find(x=>'tg_'+x.k===k);if(t)return [t.e,t.t]}return ['🎒',String(k)]}
function wkAdd(s,k,title){if(!s||!k)return null;s.works=s.works||[];const dk=dayKey();let w=s.works.find(x=>x.k===k&&x.d===dk&&!x.img);if(!w||k==='boyama'){w={k,d:dk,n:0,ts:Date.now()};if(title)w.t=title;s.works.unshift(w);if(s.works.length>400)s.works.length=400}w.n++;w.ts=Date.now();LS.set('mr_db',db);return w}
function wkSnapSvg(s,w){const sv=document.getElementById('bmSvg');if(!sv||!w)return;try{const c=sv.cloneNode(true);c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.setAttribute('width','400');c.setAttribute('height','300');
  const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c));const im=new Image();im.onload=async()=>{const cv=document.createElement('canvas');cv.width=320;cv.height=240;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,320,240);x.drawImage(im,0,0,320,240);const key=s.id+'_'+w.ts;if(await wkPut(key,cv.toDataURL('image/jpeg',.72))){w.img=key;LS.set('mr_db',db)}};im.src=url}catch(e){}}
const _actRec17=actRec;actRec=function(k,win){_actRec17(k,win);if(!win)return;const s=stu(active);if(!s)return;const w=wkAdd(s,k);if(k==='boyama')wkSnapSvg(s,w);if(TK.on)tkPoint()};
const _yRec17=yRec;yRec=function(d,ok){_yRec17(d,ok);if(!ok)return;const s=stu(active);if(s)wkAdd(s,'yon');if(TK.on)tkPoint()};
function wkPeriod(s,from,to){const L=(s.works||[]).filter(w=>w.d>=from&&w.d<=to);const m={};L.forEach(w=>{const key=w.k==='takim'?'takim':w.k;const t=w.t||wkTitle(w.k)[1];const r=m[key]=m[key]||{k:w.k,e:wkTitle(w.k)[0],t,n:0};r.n+=w.n||1});
  const works=Object.values(m).sort((a,b)=>b.n-a.n);const imgs=L.filter(w=>w.img).slice(0,3);let tks=0,tkn=0;Object.entries(s.days||{}).forEach(([dk,v])=>{if(dk<from||dk>to)return;tks+=v.tks||0;tkn+=v.tkn||0});return {works,imgs,tks,tkn}}
function wkGridHTML(s){const X=wkPeriod(s,'0000','9999');if(!X.works.length&&!X.tks)return `<div class="wkBox"><h3>🎒 Çalışmaları</h3><p class="wkEmpty">Etkinlikleri tamamladıkça çalışmaları burada birikecek.</p></div>`;
  return `<div class="wkBox"><h3>🎒 Çalışmaları</h3>${X.tks?`<div class="wkTk">👫 ${X.tks} takım çalışmasına katıldı${X.tkn?` · takımıyla ${X.tkn} görev tamamladı`:''}</div>`:''}<div class="wkImgs" data-sid="${s.id}"></div><div class="wkGrid">${X.works.slice(0,24).map(w=>`<span class="wkChip">${w.e} ${esc(w.t)}${w.n>1?` <b>×${w.n}</b>`:''}</span>`).join('')}</div></div>`}
async function wkFillImgs(root,s){const box=root&&root.querySelector('.wkImgs');if(!box)return;const L=(s.works||[]).filter(w=>w.img).slice(0,12);for(const w of L){const u=await wkGet(w.img);if(u)box.insertAdjacentHTML('beforeend',`<figure><img src="${u}" alt=""><figcaption>${esc(wkTitle(w.k)[1])} · ${w.d.split('-').reverse().slice(0,2).join('.')}</figcaption></figure>`)}}
const _showProfile17=showProfile;showProfile=function(id){_showProfile17(id);const s=stu(id);const m=[...document.querySelectorAll('.modal')].pop();if(!s||!m)return;const box=m.querySelector('.mBox');if(!box)return;const last=box.querySelector(':scope > div:last-child');
  const html=wkGridHTML(s);if(last)last.insertAdjacentHTML('beforebegin',html);else box.insertAdjacentHTML('beforeend',html);wkFillImgs(box,s)};

/* =================== TAHTA: 👫 TAKIM ÇALIŞMASI =================== */
const TKC=[{n:'Yeşil Takım',c:'#1f7a3a',e:'🟢'},{n:'Mavi Takım',c:'#1f86e0',e:'🔵'},{n:'Sarı Takım',c:'#f2b705',e:'🟡'},{n:'Turuncu Takım',c:'#f97316',e:'🟠'}];
const TKG=[
 {k:'insanrobot',e:'🤖',t:'İnsan Robot',d:'Bir çocuk robot olur; takım arkadaşları kartlarla komut verir: İLERİ (yukarı) yeşil, GERİ (aşağı) kırmızı, SOL sarı, SAĞ mavi, BAŞLAT turuncu. Robot hazineye ulaşınca görev tamam.'},
 {k:'yolharita',e:'🗺️',t:'Yol Haritası',d:'Yerdeki karelerde takım, robotun yolunu yön kartlarıyla sırayla dizer; sonra bir kişi kartları okuyarak yürür.'},
 {k:'renktreni',e:'🚂',t:'Renk Treni',d:'Takım öğretmenin söylediği örüntüye göre sıraya girer (yeşil–mavi–yeşil–mavi…). Sıradaki rengi takım birlikte bulur.'},
 {k:'ayna',e:'🪞',t:'Ayna Ayna',d:'Bir çocuk hareket yapar (sağ el yukarı, sol ayak öne…); takım aynısını yapar. Herkes bir kez lider olur.'},
 {k:'kule',e:'🧱',t:'Birlikte Kule',d:'Takım sırayla birer blok koyar; kule devrilmeden 8 bloğa ulaşmaya çalışır.'},
 {k:'sayizinciri',e:'🔢',t:'Sayı Zinciri',d:'Takım el ele tutuşur, 1\'den 10\'a sırayla sayar; her çocuk bir sayı söyler.'}];
const TK=LS.get('mr_takim',null)||{on:false,cls:null,teams:[],turn:0};TK.on=false;
function tkSave(){LS.set('mr_takim',{on:false,cls:TK.cls,teams:TK.teams,turn:TK.turn})}
function tkMake(n){const L=shuffle(clsStudents().filter(s=>onStage.has(s.id)).map(s=>s.id));const ids=L.length>=2?L:shuffle(clsStudents().map(s=>s.id));n=Math.min(n,Math.max(2,ids.length));
  TK.cls=db.cur;TK.turn=0;TK.teams=TKC.slice(0,n).map(t=>({n:t.n,c:t.c,e:t.e,ids:[],pt:0,i:0}));ids.forEach((id,i)=>TK.teams[i%n].ids.push(id));tkSave()}
function tkValid(){return TK.cls===db.cur&&TK.teams.length>=2&&TK.teams.every(t=>t.ids.some(id=>stu(id)))}
function tkOpen(){document.querySelectorAll('#tkModal').forEach(m=>m.remove());const L=clsStudents();
  if(L.length<2){toast('Takım için en az 2 öğrenci gerekir 👇');return}
  if(!tkValid())tkMake(L.length>=6?3:2);
  const m=document.createElement('div');m.className='modal';m.id='tkModal';m.onclick=e=>{if(e.target===m)m.remove()};
  const team=t=>`<div class="tkTeam" style="--c:${t.c}"><b>${t.e} ${t.n}</b><div>${t.ids.map(id=>stu(id)).filter(Boolean).map(s=>`<span>${s.photo?`<img src="${s.photo}">`:'🤖'}${esc(firstName(s.name))}</span>`).join('')}</div><small>⭐ ${t.pt} puan</small></div>`;
  m.innerHTML=`<div class="mBox tkBox"><h2>👫 Takım Çalışması</h2><p class="tkSub">Yarış değil, birlikte başarma: her doğru cevap takımına puan getirir, sıra takımlar arasında döner.</p>
   <div class="tkRow"><span>Kaç takım?</span>${[2,3,4].map(n=>`<button class="yBtn ${TK.teams.length===n?'on':''}" onclick="tkMake(${n});tkOpen()">${n}</button>`).join('')}<button class="yBtn" onclick="tkMake(TK.teams.length);tkOpen()">🔀 Karıştır</button></div>
   <div class="tkTeams">${TK.teams.map(team).join('')}</div>
   <div class="tkActs"><button class="btnP" style="background:#16a34a" onclick="tkStart('zeka')">🎒 Sırayla Etkinlik</button><button class="btnP" style="background:#1f86e0" onclick="tkStart('yon')">🧭 Sırayla Yön Macerası</button><button class="btnP" style="background:#f97316" onclick="tkStart('kodla')">💻 Sırayla Kodlama</button></div>
   <h3 style="margin:14px 0 6px">🤝 Ekransız takım görevleri</h3><div class="tkGorev">${TKG.map(g=>`<div class="tkG"><b>${g.e} ${g.t}</b><p>${esc(g.d)}</p><div>${TK.teams.map((t,i)=>`<button style="background:${t.c};color:${ydTxt(t.c)}" onclick="tkGorev('${g.k}',${i},this)">${t.e} Yaptı ✅</button>`).join('')}</div></div>`).join('')}</div>
   <div class="tkActs" style="margin-top:12px">${TK.on?`<button class="btnP" style="background:#7c4dff" onclick="tkFinish()">🏁 Bitir ve kutla</button>`:''}<button class="btnP" style="background:#94a3b8" onclick="this.closest('.modal').remove()">Kapat</button></div></div>`;
  document.body.appendChild(m)}
function tkDay(id,f){const s=stu(id);if(!s)return;const D=dayRec(s);if(D){f(D)}}
function tkStart(t){if(!tkValid())tkMake(2);TK.on=true;TK.sess={};TK.turn=0;TK.teams.forEach(x=>{x.pt=0;x.i=0});document.querySelectorAll('#tkModal').forEach(m=>m.remove());setTab(t);tkTurn(true);tkBar();say('Takım çalışması başlıyor! Sırayla oynayacağız.')}
function tkCur(){const t=TK.teams[TK.turn];if(!t)return null;const ids=t.ids.filter(id=>stu(id));return ids.length?ids[t.i%ids.length]:null}
function tkTurn(speak){const id=tkCur();if(id){TK.sess[id]=1;setActive(id,speak!==false)}tkBar()}
function tkPoint(){if(TK._lk&&Date.now()-TK._lk<1500)return;TK._lk=Date.now();const t=TK.teams[TK.turn];if(!t)return;t.pt++;const id=tkCur();if(id)tkDay(id,D=>D.tkn=(D.tkn||0)+1);LS.set('mr_db',db);tkSave();tkBar();clearTimeout(TK._n);TK._n=setTimeout(tkNext,1800)}
function tkNext(){const t=TK.teams[TK.turn];if(t)t.i++;TK.turn=(TK.turn+1)%TK.teams.length;tkTurn(true)}
function tkGorev(k,i,b){const t=TK.teams[i];if(!t)return;t.pt+=2;t.ids.forEach(id=>{const s=stu(id);if(!s)return;tkDay(id,D=>D.tkn=(D.tkn||0)+1);wkAdd(s,'tg_'+k);if(TK.sess)TK.sess[id]=1});if(!TK.on){t.ids.forEach(id=>tkDay(id,D=>D.tks=(D.tks||0)+1))}LS.set('mr_db',db);tkSave();sfx.ok();confetti(40);say(t.n+' görevi tamamladı! Aferin size!');if(b){b.disabled=true;b.textContent='✅ Tamam'}tkBar()}
function tkFinish(){const ids=Object.keys(TK.sess||{});ids.forEach(id=>{const s=stu(id);if(!s)return;tkDay(id,D=>D.tks=(D.tks||0)+1);const tm=TK.teams.find(t=>t.ids.includes(id));wkAdd(s,'takim',tm?'Takım çalışması · '+tm.n:'Takım çalışması')});
  LS.set('mr_db',db);const res=TK.teams.slice();TK.on=false;tkSave();tkBar();document.querySelectorAll('#tkModal').forEach(m=>m.remove());confetti(120);sfx.ok();say('Bütün takımlar harika çalıştı! Hepinizi tebrik ederim.');
  const m=document.createElement('div');m.className='modal';m.onclick=e=>{if(e.target===m)m.remove()};m.innerHTML=`<div class="mBox tkBox"><h2>🎉 Hep birlikte başardık!</h2><div class="tkTeams">${res.map(t=>`<div class="tkTeam" style="--c:${t.c}"><b>${t.e} ${t.n}</b><small>⭐ ${t.pt} puan</small></div>`).join('')}</div><p class="tkSub">Katılan her çocuğun dosyasına ve veli notuna "takım çalışması" eklendi.</p><button class="btnP" onclick="this.closest('.modal').remove()">Tamam</button></div>`;document.body.appendChild(m)}
function tkBar(){let e=document.getElementById('tkBar');if(!TK.on){if(e)e.remove();return}if(!e){e=document.createElement('div');e.id='tkBar';document.body.appendChild(e)}
  const id=tkCur(),s=id&&stu(id);e.innerHTML=TK.teams.map((t,i)=>`<span class="${i===TK.turn?'on':''}" style="--c:${t.c};color:${ydTxt(t.c)}">${t.e} ${esc(t.n.replace(' Takım',''))} · ${t.pt}</span>`).join('')+`<b>${s?'👉 '+esc(firstName(s.name)):''}</b><button onclick="tkNext()">⏭️ Sıra</button><button onclick="tkOpen()">👫</button>`}
const _renderClass17=renderClass;renderClass=function(){_renderClass17();const bar=document.querySelector('.clsBar');if(bar&&!document.getElementById('clsTkBtn'))bar.insertAdjacentHTML('beforeend','<button class="btnP" id="clsTkBtn" style="background:#16a34a" onclick="tkOpen()">👫 Takım Çalışması</button>')};
const _zMenu17=zMenu;zMenu=function(){_zMenu17();const c=document.querySelector('#p-zeka .curStu');if(c&&!document.getElementById('zTkBtn'))c.insertAdjacentHTML('afterend','<button class="btnP" id="zTkBtn" style="background:#16a34a;align-self:center" onclick="tkOpen()">👫 Takım Çalışması</button>')};

/* =================== TAHTA: 💌 VELİYE NOT =================== */
const PERTXT={hafta:'bu hafta',ay:'bu ay',yil:'bu eğitim yılında'};
const NOTCUM=['Arkadaşlarıyla paylaşmayı çok güzel yaptı.','Sırasını sabırla bekledi.','Sağ ve solu ayırt etmede ilerliyor.','Takım arkadaşlarına yardım etti.','Yeni etkinlikleri merakla denedi.','Komutları dikkatle dinleyip uyguladı.','Hata yapınca vazgeçmeden tekrar denedi.','Kendini ifade etmede cesaretleniyor.','Renkleri ve şekilleri tanımada çok başarılı.','Robotuna komut verirken çok eğlendi.'];
function imgLoad(u){return new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u})}
async function drawReport17(s,per){const [from,to,fd,td]=perRange(per);const R=aggr(s,from,to);const X=wkPeriod(s,from,to);const W=1240,H=6000;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const F=(w,z)=>`${w} ${z}px "Baloo 2",sans-serif`;const nm=firstName(s.name);
  const card=(X0,Y0,w,h,bg,r)=>{x.fillStyle=bg;x.beginPath();rr(x,X0,Y0,w,h,r||26);x.fill()};
  const sec=(t,y)=>{x.fillStyle='#2b2350';x.font=F(800,38);x.textAlign='left';x.fillText(t,60,y);return y+22};
  x.fillStyle='#fffaf2';x.fillRect(0,0,W,H);
  const g=x.createLinearGradient(0,0,W,240);g.addColorStop(0,'#7c4dff');g.addColorStop(.55,'#c24dff');g.addColorStop(1,'#ff5c93');x.fillStyle=g;x.fillRect(0,0,W,240);
  x.fillStyle='rgba(255,255,255,.12)';[[1120,40,90],[1010,190,50],[80,215,36]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});
  x.fillStyle='#fff';x.textAlign='left';x.textBaseline='alphabetic';x.font=F(800,64);x.fillText('💌 Veliye Not',60,108);x.font=F(600,32);x.fillText(`Minik Robotçular · ${PER[per]} gelişim · ${trD(fd)} – ${trD(td)}`,60,166);
  card(50,270,W-100,360,'#fff',34);
  const d=document.createElement('canvas');d.width=260;d.height=325;try{paintDollTx(d,await getTex(s),s.parts,colorOf(s))}catch(e){}card(80,290,250,320,'#f4efff',28);x.drawImage(d,85,292,240,300);
  x.fillStyle='#2b2350';x.font=F(800,68);x.fillText(s.name,370,370);x.font=F(600,30);x.fillStyle='#7a6fa8';x.fillText(`Sınıf: ${s.cls}`,370,420);if(db.teacher)x.fillText(`Öğretmeni: ${db.teacher}`,370,462);if(db.school)x.fillText(db.school,370,504);
  const RP=Math.max(R.p,R.w);const tiles=[['📅','Aktif gün',R.days,'#7c4dff'],['🎒','Denediği',RP,'#0ea5e9'],['✅','Başardığı',R.w,'#16a34a'],['⭐','Yıldız',R.st,'#f59e0b']];tiles.forEach((t,i)=>{const X0=370+i*196,Y0=530;card(X0,Y0,182,84,'#faf7ff',20);x.textAlign='center';x.font=F(800,34);x.fillStyle=t[3];x.fillText(t[0]+' '+t[2],X0+91,Y0+44);x.font=F(600,21);x.fillStyle='#7a6fa8';x.fillText(t[1],X0+91,Y0+72);x.textAlign='left'});
  let y=680;
  /* mektup */
  const letter=(R.days||R.p||R.st)?`Sevgili aile, ${nm} ${PERTXT[per]} Minik Robotçular'da ${R.days} gün etkinliklere katıldı. ${RP} etkinliği denedi, ${R.w} tanesini başarıyla tamamladı ve ${R.st} yıldız kazandı.${X.tks?` Ayrıca ${X.tks} kez takım çalışmasına katıldı${X.tkn?`, arkadaşlarıyla birlikte ${X.tkn} görev tamamladı`:''}.`:''}`:`Sevgili aile, ${nm} için ${PERTXT[per]} henüz etkinlik kaydı yok. Derslere katıldıkça bu not kendiliğinden dolacak.`;
  x.font=F(600,30);const lh=44;const lines=Math.ceil(x.measureText(letter).width/(W-200))+1;card(50,y,W-100,60+lines*lh,'#fff4dc',30);x.fillStyle='#f59e0b';x.fillRect(50,y+18,10,lines*lh+24);x.fillStyle='#3b2a00';const ny=wrapText(x,letter,90,y+58,W-200,lh);y=Math.max(y+60+lines*lh,ny)+30;
  /* çalışmalar */
  y=sec('🎒 Yaptığı çalışmalar',y+20);
  if(!X.works.length){x.font=F(600,28);x.fillStyle='#7a6fa8';x.fillText('Bu dönemde tamamlanan çalışma kaydı yok.',60,y+40);y+=80}
  else{const L=X.works.slice(0,10);x.font=F(700,27);let cx=60,cy=y+20;L.forEach(w=>{const t=`${w.e} ${w.t}${w.n>1?' ×'+w.n:''}`;const tw=x.measureText(t).width+40;if(cx+tw>W-60){cx=60;cy+=66}card(cx,cy,tw,52,'#ece6ff',26);x.fillStyle='#2b2350';x.fillText(t,cx+20,cy+36);cx+=tw+12});y=cy+80;
    const ims=[];for(const w of X.imgs){const im=await imgLoad(await wkGet(w.img));if(im)ims.push(im)}
    if(ims.length){ims.forEach((im,i)=>{const X0=60+i*380,Y0=y;card(X0,Y0,360,280,'#fff',22);x.drawImage(im,X0+12,Y0+12,336,256)});x.font=F(600,22);x.fillStyle='#7a6fa8';x.fillText('Boyadığı resimler',60,y+310);y+=340}}
  /* gelişim alanları */
  y=sec('📊 Gelişim alanları',y+30);const AR=R.areas.filter(a=>a.p);
  if(!AR.length){x.font=F(600,28);x.fillStyle='#7a6fa8';x.fillText('Etkinlikler oynandıkça burada görünecek.',60,y+40);y+=70}
  else{const mx=Math.max(1,...AR.map(a=>a.p));AR.forEach(a=>{y+=58;x.font=F(700,28);x.fillStyle='#2b2350';x.fillText(a.t,60,y);card(500,y-28,500,34,'#ece6ff',17);x.fillStyle=a.rate>=80?'#22c55e':a.rate>=50?'#eab308':'#f97316';x.beginPath();rr(x,500,y-28,Math.max(34,500*a.p/mx),34,17);x.fill();x.font=F(600,23);x.fillStyle='#7a6fa8';x.fillText(`${a.p} · %${a.rate}`,1015,y-3)});y+=30}
  /* yön kavramları — Tale-Bot renkleri */
  y=sec('🧭 Yön kavramları',y+40);const YL={ileri:'İLERİ (yukarı)',geri:'GERİ (aşağı)',sag:'SAĞ',sol:'SOL'};['ileri','geri','sag','sol'].forEach((k,i)=>{if(!YDIR[k])return;const r=R.dir[k];const v=r&&(r[0]+r[1])?Math.round(r[0]*100/(r[0]+r[1])):null;const X0=60+i*285;card(X0,y+6,265,96,YDIR[k].c,22);x.fillStyle=ydTxt(YDIR[k].c);x.textAlign='center';x.font=F(800,26);x.fillText(YL[k],X0+132,y+46);x.font=F(800,30);x.fillText(v==null?'–':'%'+v,X0+132,y+86);x.textAlign='left'});y+=140;
  /* kutular */
  const box=(title,text,col,acc)=>{x.font=F(600,28);const n=Math.ceil(x.measureText(text).width/1030)+1;const h=78+n*40;card(50,y,W-100,h,col,26);if(acc){x.fillStyle=acc;x.fillRect(50,y+18,10,h-36)}x.fillStyle='#2b2350';x.font=F(800,32);x.fillText(title,85,y+50);x.font=F(600,28);const ny=wrapText(x,text,85,y+96,W-180,40);y=Math.max(y+h,ny)+22};
  box('🌟 Güçlü yanları',R.strong?`${nm} bu dönemde en çok "${R.strong.t.replace(/^\S+\s/,'')}" alanında başarılı oldu.${R.fav?` En sevdiği etkinlik: ${R.fav.t}.`:''}`:`${nm} etkinliklere katıldıkça güçlü yanları burada görünecek.`,'#e8fbe9','#16a34a');
  const tips=[];if(R.weak&&R.weak.rate<80)tips.push(AREA_TIP[R.weak.t]);if(R.least&&!tips.includes(AREA_TIP[R.least.t]))tips.push(AREA_TIP[R.least.t]);const sg=R.dir.sag,sl=R.dir.sol;if((sg&&sg[1]>sg[0])||(sl&&sl[1]>sl[0]))tips.unshift('Sağ ve sol bazen karışıyor: ayakkabı giyerken "sağ ayak, sol ayak" diyerek oynayabilirsiniz.');
  box('🏠 Evde birlikte yapabilecekleriniz',tips.filter(Boolean).slice(0,2).join(' ')||'Okulda öğrendiklerini evde anlatmasını isteyin, onunla gurur duyduğunuzu söyleyin.','#e6f3ff','#1f86e0');
  if(s.note){x.font=F(600,30);const n=Math.ceil(x.measureText(s.note).width/1000)+1;const h=120+n*44;card(50,y,W-100,h,'#fff',30);x.strokeStyle='#ff5c93';x.lineWidth=4;x.setLineDash([14,10]);x.beginPath();rr(x,56,y+6,W-112,h-12,26);x.stroke();x.setLineDash([]);
    x.fillStyle='#e11d48';x.font=F(800,32);x.fillText('💬 Öğretmeninin notu',85,y+52);x.fillStyle='#2b2350';x.font=F(600,30);const ny=wrapText(x,s.note,85,y+100,W-190,44);x.textAlign='right';x.font=F(700,26);x.fillStyle='#7a6fa8';x.fillText('— '+(db.teacher||'Öğretmeni'),W-90,Math.max(ny,y+h-28));x.textAlign='left';y+=h+22}
  x.textAlign='center';x.font=F(800,32);x.fillStyle='#7c4dff';x.fillText('Birlikte öğrenmeye devam! 🤖💙',W/2,y+40);y+=60;
  const FH=Math.max(1754,y+90);const o=document.createElement('canvas');o.width=W;o.height=FH;const ox=o.getContext('2d');ox.drawImage(c,0,0);ox.fillStyle='#7a6fa8';ox.font=F(600,22);ox.textAlign='center';ox.fillText(`Minik Robotçular · baris-ogretmen.github.io/site-1 · ${trD(new Date())}`,W/2,FH-36);
  return {canvas:o,R,from,to,fd,td}}
const _drawReport17=drawReport;drawReport=async function(s,per){try{return await drawReport17(s,per)}catch(e){console.warn('v17 rapor',e);return _drawReport17(s,per)}};
const _reportText17=reportText;reportText=function(s,per,R,fd,td){let t=_reportText17(s,per,R,fd,td);try{const X=wkPeriod(s,dayKey(fd),dayKey(td));const add=[];
  if(X.works.length)add.push('🎒 Yaptığı çalışmalar: '+X.works.slice(0,6).map(w=>w.e+' '+w.t+(w.n>1?' ×'+w.n:'')).join(', '));
  if(X.tks)add.push(`👫 Takım çalışması: ${X.tks} kez katıldı${X.tkn?`, arkadaşlarıyla ${X.tkn} görev tamamladı`:''}.`);
  if(add.length)t=t.replace('📊 Gelişim alanları:',add.join('\n')+'\n\n📊 Gelişim alanları:');t=t.replace('📨 *','💌 *').replace('Gelişim Raporu','Veliye Not')}catch(e){}return t};
const _showReport17=showReport;showReport=async function(id,per){const r=await _showReport17(id,per);try{const s=stu(id);const ta=document.getElementById('repN');if(s&&ta&&!document.getElementById('repChips')){
    ta.insertAdjacentHTML('afterend',`<div id="repChips" class="repChips"><small>Hazır cümleler (dokunun, nota eklenir):</small>${NOTCUM.map((c,i)=>`<button type="button" data-i="${i}">${c}</button>`).join('')}</div>`);
    document.querySelectorAll('#repChips button').forEach(b=>b.onclick=()=>{const c=NOTCUM[+b.dataset.i];const n=firstName(s.name);const v=ta.value.trim();ta.value=(v?v+' ':'')+(v?c:n+' '+c.charAt(0).toLocaleLowerCase('tr')+c.slice(1));b.classList.add('on');clearTimeout(ta._t);ta._t=setTimeout(()=>{const u=document.getElementById('repUpd');if(u)u.click()},700)})}}catch(e){}return r};

/* =================== stil =================== */
(function(){const st=document.createElement('style');st.textContent=`
.wkBox{margin-top:12px;text-align:left;background:#faf7ff;border-radius:18px;padding:10px 14px}.wkBox h3{margin:0 0 6px}.wkEmpty{margin:0;color:var(--soft)}
.wkTk{font-weight:700;color:#16a34a;margin-bottom:6px}.wkGrid{display:flex;flex-wrap:wrap;gap:6px}.wkChip{background:#ece6ff;border-radius:999px;padding:4px 12px;font-weight:700}
.wkImgs{display:flex;gap:8px;overflow:auto;margin-bottom:6px}.wkImgs figure{margin:0;flex:0 0 auto;text-align:center}.wkImgs img{width:150px;height:112px;object-fit:cover;border-radius:12px;border:3px solid #fff;box-shadow:0 2px 8px #0002}.wkImgs figcaption{font-size:12px;color:var(--soft)}
.tkBox{max-width:980px;width:96%;max-height:90vh;overflow:auto}.tkSub{margin:0 0 8px;color:var(--soft)}.tkRow{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;font-weight:800}
.tkTeams{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:10px 0}.tkTeam{flex:1 1 200px;border:4px solid var(--c);border-radius:18px;padding:8px;background:#fff}.tkTeam>b{color:var(--c);font-size:20px}
.tkTeam>div{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.tkTeam span{display:inline-flex;align-items:center;gap:4px;background:#f4efff;border-radius:999px;padding:2px 10px 2px 2px;font-weight:700}.tkTeam span img{width:28px;height:28px;border-radius:50%;object-fit:cover}
.tkActs{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.tkGorev{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;text-align:left}.tkG{background:#faf7ff;border-radius:16px;padding:10px}.tkG p{margin:4px 0 8px;font-size:14px}
.tkG button{border:0;border-radius:12px;padding:6px 10px;margin:2px;font-weight:800;cursor:pointer}.tkG button:disabled{opacity:.55}
#tkBar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom));z-index:60;display:flex;gap:6px;align-items:center;background:#fffd;border-radius:999px;padding:6px 10px;box-shadow:0 4px 16px #0003;font-weight:800;flex-wrap:wrap;justify-content:center;max-width:96vw}
#tkBar span{background:var(--c);border-radius:999px;padding:4px 12px;opacity:.6}#tkBar span.on{opacity:1;outline:3px solid #2b2350}#tkBar button{border:0;background:#ece6ff;border-radius:999px;padding:4px 10px;font-weight:800;cursor:pointer}
.repChips{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 8px}.repChips small{width:100%;color:var(--soft)}.repChips button{border:0;background:#ffe4ec;border-radius:999px;padding:4px 10px;font-size:13px;cursor:pointer;text-align:left}.repChips button.on{background:#bbf7d0}
`;document.head.appendChild(st)})();
