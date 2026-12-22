/* ortak görsel çizici: tablo, sütun, çizgi, histogram, svg → HTML dizgisi */
function gorsel(g){
 const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 if(!g)return'';
 if(g.tip==='svg')return`<figure class="gor" role="img" aria-label="${E(g.alt||'')}">${g.k}</figure>`;
 if(g.tip==='tablo')return`<figure class="gor tab">${g.ad?`<figcaption>${E(g.ad)}</figcaption>`:''}<div class="kay"><table><thead><tr>${g.b.map(x=>`<th>${E(x)}</th>`).join('')}</tr></thead><tbody>${g.r.map(r=>`<tr>${r.map(x=>`<td>${E(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></figure>`;
 const et=g.e||g.s,d=g.d,n=d.length,W=360,H=230,L=46,R=10,T=14,B=48,iw=W-L-R,ih=H-T-B;
 const mx=Math.max(...d);let ad=1;for(const a of[1,2,5,10,20,25,50,100,200,250,500,1000,2000,5000,10000,20000,50000,100000])if(mx/a<=6){ad=a;break}
 const us=Math.ceil(mx/ad)*ad||1,Y=v=>T+ih-v/us*ih,his=g.tip==='histogram',bw=iw/n,uz=Math.max(...et.map(x=>String(x).length)),kf=Math.min(13,Math.max(10.5,bw/uz*1.75));let s='';
 for(let v=0;v<=us+1e-9;v+=ad)s+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#cbd5e1" stroke-width="1"/><text x="${L-6}" y="${Y(v)+4.5}" text-anchor="end" font-size="12.5" fill="#14213d">${v.toLocaleString('tr-TR')}</text>`;
 if(g.tip==='cizgi'){const p=d.map((v,i)=>[L+bw*(i+.5),Y(v)]);s+=`<polyline points="${p.map(q=>q.join()).join(' ')}" fill="none" stroke="#e4572e" stroke-width="3"/>`+p.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="4.5" fill="#fff" stroke="#e4572e" stroke-width="3"/>`).join('')}
 else d.forEach((v,i)=>{const w=his?bw:Math.min(46,bw*.62),x=L+bw*(i+.5)-w/2;s+=`<rect x="${x}" y="${Y(v)}" width="${w}" height="${Y(0)-Y(v)}" fill="${his?'#93c5fd':['#60a5fa','#fbbf24','#4ade80','#f87171','#a78bfa','#22d3ee','#fb923c'][i%7]}" stroke="#14213d" stroke-width="1.2"/>`});
 et.forEach((t,i)=>{const w=String(t).split(' '),x=L+bw*(i+.5);if(w.length>1&&String(t).length*kf*.55>bw){const o=Math.ceil(w.length/2);s+=`<text x="${x}" y="${H-B+15}" text-anchor="middle" font-size="${Math.min(12.5,kf*1.35)}" fill="#14213d"><tspan x="${x}">${E(w.slice(0,o).join(' '))}</tspan><tspan x="${x}" dy="13">${E(w.slice(o).join(' '))}</tspan></text>`}else s+=`<text x="${x}" y="${H-B+16}" text-anchor="middle" font-size="${kf}" fill="#14213d">${E(t)}</text>`});
 s+=`<line x1="${L}" x2="${W-R}" y1="${Y(0)}" y2="${Y(0)}" stroke="#14213d" stroke-width="1.8"/><line x1="${L}" x2="${L}" y1="${T-6}" y2="${Y(0)}" stroke="#14213d" stroke-width="1.8"/>`;
 if(g.x)s+=`<text x="${L+iw/2}" y="${H-6}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#14213d">${E(g.x)}</text>`;
 if(g.y)s+=`<text transform="translate(11 ${T+ih/2}) rotate(-90)" text-anchor="middle" font-size="12.5" font-weight="700" fill="#14213d">${E(g.y)}</text>`;
 const alt=(g.ad||'Grafik')+': '+et.map((t,i)=>t+' '+d[i]).join(', ');
 return`<figure class="gor" role="img" aria-label="${E(alt)}">${g.ad?`<figcaption>${E(g.ad)}</figcaption>`:''}<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${s}</svg></figure>`;
}
