/* Bütün istasyonları arayüzden, düğmelere basarak çözer. w = uygulamanın penceresi. */
async function COZ(w,yaz,opt){opt=opt||{};const d=w.document,b=ms=>new Promise(r=>setTimeout(r,ms)),V=w.eval('VERI'),YZ=w.eval('YZ'),hub=d.querySelector('#hub');
const Q=s=>hub.querySelector(s),QA=s=>[...hub.querySelectorAll(s)],bas=(k,t)=>{const e=QA(k).find(x=>typeof t==='function'?t(x):x.textContent.includes(t));if(!e)throw Error('düğme yok: '+k+' '+t);e.click();return e};
let hata=[],n=0;const bekle=async(f,ms,ad)=>{const t=Date.now();while(!f()){if(Date.now()-t>ms)throw Error('zaman aşımı: '+ad);await b(25)}};
const olcu=(ad)=>{if(!w.innerWidth||opt.jsdom)return;const W=w.innerWidth;QA('*').forEach(e=>{if(e.closest('svg,.sy,.ntl,pre'))return;const r=e.getBoundingClientRect();if(r.width&&(r.right>W+2||r.left<-2))hata.push(ad+' taşma '+e.tagName+'.'+e.className+' '+Math.round(r.right-W))})};
for(const sn of (opt.sinif||[1,2,3,4,5,6,7,8])){for(const I of V.s[sn].istasyonlar){if(opt.tur&&!opt.tur.includes(I.tur))continue;for(let k=0;k<I.turlar.length;k++){const T=I.turlar[k],ad=I.id+'/'+(k+1);n++;try{YZ.SN=sn;YZ.istasyon(I,k);await b(opt.ara||5);olcu(ad+' baş');
 const bitti=()=>!!Q('.msj.iyi')&&Q('.msj.iyi').textContent.startsWith('⭐');
 if(I.tur==='parca'){for(let y=0;y<T.yuvalar.length;y++){const u=T.yuvalar[y];const P=YZ.PAD[u.p];const say=T.yuvalar.length-y;for(const t of QA('.tep button').filter(x=>x.textContent.startsWith(P[0]+' '+P[1]))){t.click();const s=Q(`[data-yuva="${y}"]`);if(!s)break;s.click();if(!Q(`[data-yuva="${y}"]`))break;const s2=Q('.tep .sec2');s2&&s2.click()}if(Q(`[data-yuva="${y}"]`))throw Error('yuva dolmadı '+y)}}
 else if(I.tur==='egit'){for(const o of T.ornekler)QA('.iki button')[o.g].click();bas('.pnl button','sına');for(const y of T.yeni){const g=Q('.soz p').textContent.includes('“'+T.gruplar[y.g].ad+'”');if(!g)hata.push(ad+' Robi yanıldı: '+y.ad);QA('.iki button')[g?0:1].click()}}
 else if(I.tur==='tarif'){bas('.pnl button','Robi, yap');if(bitti())hata.push(ad+' boşken bitti');T.hedef.forEach((h,a)=>QA('.alan')[a].querySelectorAll('button')[h].click());bas('.pnl button','Robi, yap')}
 else if(I.tur==='av'){const g=T.sayfa.findIndex(p=>!p.hata);QA('.avs .sy>button')[g].click();T.sayfa.forEach((p,i)=>{if(p.hata)QA('.avs .sy>button')[i].click()})}
 else if(I.tur==='ayir'){for(let i=0;i<T.kartlar.length;i++){const t=Q('.bkart').textContent,q=T.kartlar.find(x=>x.e+x.t===t);QA('.iki button')[1-q.k].click();QA('.iki button')[q.k].click();Q('.iki button').click()}}
 else if(I.tur==='yol'){for(const x of T.dugmeler){const s=T.sayfalar[x.h];bas('.tep button',s.ad)}}
 else if(I.tur==='sirala'){for(const a of T.adimlar)bas('.tep button',x=>x.textContent===a.e+' '+a.t)}
 else if(I.tur==='kart'){for(const q of T.sorular){bas('.pnl button',x=>x.textContent===q.a[1]);bas('.pnl button',x=>x.textContent===q.a[0]);bas('.pnl button',x=>/^(Sonraki|Bitir)/.test(x.textContent))}}
 else if(I.tur==='kod'){if(T.tip==='bosluk'){for(const c of T.cozum)bas('.tep button',x=>x.textContent===c&&!x.disabled);bas('.pnl button','Çalıştır')}
  else if(!opt.jsdom){bas('.pnl button','Dene');await bekle(()=>Q('.msj.tek')||bitti(),9000,'ilk deneme');if(bitti())hata.push(ad+' başlangıç kodu geçti');const t=Q('textarea');t.value=T.cozum;t.dispatchEvent(new w.Event('input'));await b(60);hub.querySelector('.msj').className='msj';bas('.pnl button','Dene');await bekle(()=>bitti()||Q('.msj.tek'),9000,'çözüm');if(!bitti())hata.push(ad+' ÇÖZÜM GEÇMEDİ: '+Q('.msj').textContent+' | '+QA('.olc li:not(.ok)').map(x=>x.textContent).join(' ; '))}else continue}
 else if(I.tur==='istem'){const U=w.eval('USTA'),z=U.coz(T.zayif).ol,g=U.coz(T.guclu).ol;if(T.gerek.every(x=>z[x]))hata.push(ad+' zayıf istem geçti');const ek=T.gerek.filter(x=>!g[x]);if(ek.length)hata.push(ad+' güçlü istemde eksik: '+ek);if(!U.coz(T.guclu).kn)hata.push(ad+' güçlü istemde konu bulunamadı');Q('textarea').value=T.guclu;bas('.pnl button','Ustaya ver')}
 await b(5);if(!bitti())hata.push(ad+' bitmedi: '+(Q('.msj')||{}).textContent);olcu(ad+' son')}catch(e){hata.push(ad+' '+e.message)}
 if(n%12===0)yaz(n+' tur…')}}}
return{n,hata}}
if(typeof module!=='undefined')module.exports=COZ;
