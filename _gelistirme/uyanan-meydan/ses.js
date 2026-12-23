/* ===== SES — dış dosya yok, her şey burada üretilir ===== */
const SES=(function(){
  let ac=null,ana,efekt,muzik,mz=null,adim=0;const ayar={ses:1,muzik:1};
  function ac_(){if(ac)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();ana=ac.createGain();ana.gain.value=.7;const k=ac.createDynamicsCompressor();ana.connect(k);k.connect(ac.destination);
    efekt=ac.createGain();muzik=ac.createGain();efekt.connect(ana);muzik.connect(ana);uygula();}
  function uygula(){if(!ac)return;efekt.gain.value=ayar.ses?1:0;muzik.gain.value=ayar.ses&&ayar.muzik?.3:0;}
  const uyan=()=>{ac_();if(ac&&ac.state!=='running')ac.resume();};
  ['pointerdown','touchend','click','keydown'].forEach(t=>addEventListener(t,uyan,{passive:true}));
  document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else ac.resume();});
  function nota(f,s,tip,g,gec,hat,f2){if(!ac||ac.state!=='running'||!ayar.ses)return;const t=ac.currentTime+(gec||0),o=ac.createOscillator(),a=ac.createGain();o.type=tip||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+s*.8);
    a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(g||.2,t+.012);a.gain.exponentialRampToValueAtTime(.0001,t+s);o.connect(a);a.connect(hat||efekt);o.start(t);o.stop(t+s+.03);}
  const marimba=(f,g,gec,hat)=>{nota(f,.42,'sine',g||.26,gec,hat);nota(f*4,.09,'sine',(g||.26)*.28,gec,hat);};
  const D=[262,294,330,392,440,523,587,659,784,880,1047,1175,1319,1568];
  function gurultu(s,g,f,gec){if(!ac||ac.state!=='running'||!ayar.ses)return;const n=Math.floor(ac.sampleRate*s),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);const o=ac.createBufferSource(),q=ac.createBiquadFilter(),a=ac.createGain();o.buffer=b;q.type='lowpass';q.frequency.value=f;a.gain.value=g;o.connect(q);q.connect(a);a.connect(efekt);o.start(ac.currentTime+(gec||0));}
  /* canlının sesi: küçük canlı tiz, büyük canlı kalın */
  function mir(alan,gec,nt){if(!ac||ac.state!=='running'||!ayar.ses)return;const f=nt||Math.max(170,760-alan*48),t=ac.currentTime+(gec||0),o=ac.createOscillator(),v=ac.createOscillator(),vg=ac.createGain(),q=ac.createBiquadFilter(),a=ac.createGain();o.type='triangle';v.frequency.value=7;vg.gain.value=f*.025;v.connect(vg);vg.connect(o.frequency);
    o.frequency.setValueAtTime(f*.8,t);o.frequency.linearRampToValueAtTime(f*1.12,t+.13);o.frequency.linearRampToValueAtTime(f,t+.34);q.type='bandpass';q.Q.value=1.1;q.frequency.setValueAtTime(600,t);q.frequency.linearRampToValueAtTime(1500,t+.16);q.frequency.linearRampToValueAtTime(750,t+.36);
    a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(.42,t+.04);a.gain.exponentialRampToValueAtTime(.0001,t+.42);o.connect(q);q.connect(a);a.connect(efekt);o.start(t);v.start(t);o.stop(t+.45);v.stop(t+.45);}
  const AK=[[262,330,392,523,659],[220,330,440,523,659],[175,349,440,523,698],[196,392,494,587,784]];
  function koro(alanlar,tur){let g=0;for(let k=0;k<(tur||4);k++){const a=AK[k%4];alanlar.slice(0,9).forEach((al,i)=>{const n=a[(i*2+k)%5];mir(al,g+i*.055,n*(al>7?.5:1));mir(al,g+.42+i*.03,n*(al>7?.5:1));});marimba(a[0]/1,.2,g);marimba(a[2],.14,g+.21);marimba(a[3],.14,g+.42);marimba(a[4],.14,g+.63);g+=.86;}return g;}
  function calgi(){clearInterval(mz);mz=setInterval(()=>{if(!ac||ac.state!=='running'||!ayar.ses||!ayar.muzik||document.hidden)return;const a=AK[Math.floor(adim/8)%4],i=adim%8;if(i===0)nota(a[0]/2,1.9,'sine',.22,0,muzik);if([0,2,3,5,6].includes(i)&&Math.random()<.8)marimba(a[Math.floor(Math.random()*5)]*(Math.random()<.3?2:1),.13,0,muzik);adim++;},300);}
  calgi();
  return{ayar,uygula,uyan,sec:i=>marimba(D[Math.min(i,13)],.24),birak:()=>marimba(220,.1),dokun:()=>nota(700,.06,'sine',.1),olmadi:()=>nota(300,.22,'triangle',.1,0,null,250),
    uyandi:al=>{gurultu(.22,.22,700);[0,4,7].forEach((k,i)=>marimba(392*Math.pow(2,k/12),.2,i*.07));mir(al,.24);},uyudu:()=>nota(420,.4,'sine',.13,0,null,210),mir,koro,
    kazan:()=>[523,659,784,1047,1319].forEach((f,i)=>marimba(f,.24,i*.09)),gumbur:s=>{gurultu(s||2.4,.55,130);gurultu((s||2.4)*.7,.3,260,.3);},
    dev:()=>{nota(95,1.5,'sawtooth',.13,0,null,150);nota(140,1.7,'triangle',.24,.05,null,82);},ipucu:()=>{marimba(784,.18);marimba(988,.18,.1);}};
})();
