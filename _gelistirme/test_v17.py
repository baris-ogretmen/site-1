import re, threading, http.server, socketserver, functools, json
from playwright.sync_api import sync_playwright
KOK='/home/claude/site-1';PORT=8791
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=KOK)
class S(socketserver.ThreadingMixIn,http.server.HTTPServer):daemon_threads=True
srv=S(('127.0.0.1',PORT),h);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    br=p.chromium.launch();ctx=br.new_context()
    ctx.route(re.compile(r'https://firestore\.googleapis\.com/.*'),lambda r,q:r.fulfill(status=200,content_type='application/json',body='[{}]',headers={'Access-Control-Allow-Origin':'*'}))
    ctx.route(re.compile(r'.*peerjs.*'),lambda r,q:r.abort())
    err=[];pg=ctx.new_page();pg.set_viewport_size({'width':1600,'height':900});pg.on('pageerror',lambda e:err.append(str(e)))
    pg.add_init_script("localStorage.setItem('mr_role',JSON.stringify('board'));localStorage.setItem('zirve_karsilama_goruldu','1');localStorage.setItem('mr_campos',JSON.stringify('ozel'));localStorage.setItem('mr_lrflip','true')")
    pg.goto(f'http://127.0.0.1:{PORT}/minikrobutcular.html');pg.wait_for_timeout(3500)
    r=pg.evaluate("""()=>{const o={};o.surum=SURUM;o.campos=LS.get('mr_campos');o.lr=live.lr;o.dirs=JSON.stringify(lv.dirs);
      live.lr=true;LS.set('mr_lrflip',true);extMsg({t:'yonfix',cm:'arka'},{send(){}});o.lrAfterFix=live.lr;
      // tahta: adım olayları
      const ev=[];const og=onGesture;onGesture=function(e){ev.push(e)};live.g.ra=null;
      const n={};KN.forEach(k=>n[k]={x:0,y:0,v:1});const P=KN.map(()=>[0,0,1]).flat();
      const send=(a,b)=>{for(let i=0;i<4;i++)onPose({t:'pose',p:P,ox:a,oy:0,st:[a,b],bid:1})};
      send(0,0);send(1,0);send(0,0);send(0,1);send(0,0);send(-1,0);onGesture=og;o.ev=ev.join(',');
      // telefon: kollar havadayken ileri dondurulur
      lv.base={x:100,y:200,T:100};lv.gain={a:1,b:1};lv.lastB17=null;
      const Pn={};KN.forEach(k=>Pn[k]={x:100,y:150,v:1});Pn.lh.y=200;Pn.rh.y=200;Pn.ls.y=100;Pn.rs.y=100;Pn.lw.y=180;Pn.rw.y=180;lv.P17=Pn;
      const b0=lvSolve([0,-0.9]);Pn.lw.y=50;const b1=lvSolve([0,-1.6]);o.hold=[b0[1].toFixed(2),b1[1].toFixed(2),lv.hold17];
      o.arkaSag=lvSolve([1.1,0])[0]>0; Pn.lw.y=180; o.arkaIleri=lvSolve([0,-1.1])[1]>0;
      return o}""")
    print(json.dumps(r,ensure_ascii=False))
    # yön testi: çocuk önce SOLA basıyor → ters çevrilmemeli
    r2=pg.evaluate("""async()=>{lv.run=true;const said=[];ywSay=t=>said.push(t);calUI=()=>{};sendQ=()=>{};let F=[0,0];lvFeat=()=>F;
      setCamPos('arka',true);const d0=JSON.stringify(lv.dirs);YW={st:'sag',t0:performance.now()-1000,ok:0,fails:0};
      const tick=async(f,ms)=>{F=f;const t=performance.now();while(performance.now()-t<ms){ywTick(0,0,null);await new Promise(r=>setTimeout(r,40))}};
      await tick([-0.9,0],1200);const st1=YW.st;await tick([0,0],1100);await tick([0.7,0],1300);const st2=YW.st;await tick([0,0],1100);const st3=YW.st;await tick([0,-0.6],1300);await tick([0,0],1100);
      return {st1,st2,st3,dirsSame:d0===JSON.stringify(lv.dirs),campos:LS.get('mr_campos'),gain:LS.get('mr_gain'),said}}""")
    print(json.dumps(r2,ensure_ascii=False))
    # öğrenciler + takım + çalışmalar + rapor
    pg.evaluate("""()=>{lv.run=false;['Ayaz Deneme','Elif Deneme','Mert Deneme','Zeynep Deneme'].forEach(nm=>addStudent(nm,null,db.cur));}""");pg.wait_for_timeout(1500);pg.evaluate("()=>setActive(db.students[0].id,false)")
    pg.evaluate("()=>{setTab('zeka');zStart('boyama')}");pg.wait_for_timeout(600)
    pg.evaluate("()=>{document.querySelectorAll('#bmSvg .fp').forEach((e,i)=>e.setAttribute('fill',['#1f86e0','#f2b705','#1f7a3a','#f97316'][i%4]));bmDone()}");pg.wait_for_timeout(1500)
    pg.evaluate("()=>{actRec('renk',true);actRec('renk',true);yRec('sag',true)}")
    pg.wait_for_timeout(4000);pg.evaluate("()=>{document.querySelectorAll('.modal').forEach(m=>m.remove());setTab('sinif');tkOpen()}");pg.wait_for_timeout(800);pg.screenshot(path='/home/claude/aa/v17_takim.png')
    r3=pg.evaluate("""async()=>{tkStart('zeka');const a1=active;actRec('sayma',true);await new Promise(r=>setTimeout(r,2100));const a2=active;
      tkGorev('insanrobot',0,null);return {a1,a2,turn:TK.turn,pts:TK.teams.map(t=>t.pt),bar:!!document.getElementById('tkBar')}}""")
    print(json.dumps(r3,ensure_ascii=False));pg.wait_for_timeout(300);pg.screenshot(path='/home/claude/aa/v17_bar.png')
    pg.evaluate("()=>{tkFinish()}");pg.wait_for_timeout(400)
    pg.evaluate("()=>document.querySelectorAll('.modal').forEach(m=>m.remove())")
    print(pg.evaluate("()=>[typeof IDS, JSON.stringify(window.IDS), db.students.map(s=>s.id).join(',')]"));pg.evaluate("()=>{const s=stu(db.students[0].id);s.note='';showProfile(db.students[0].id)}");pg.wait_for_timeout(1200);pg.screenshot(path='/home/claude/aa/v17_dosya.png')
    pg.evaluate("()=>document.querySelectorAll('.modal').forEach(m=>m.remove())")
    pg.evaluate("()=>{db.teacher='Barış Öğretmen';showReport(db.students[0].id,'hafta')}");pg.wait_for_timeout(2500)
    pg.evaluate("()=>{const b=document.querySelectorAll('#repChips button');b[0].click();b[3].click()}");pg.wait_for_timeout(2500)
    pg.screenshot(path='/home/claude/aa/v17_rapor_modal.png')
    src=pg.evaluate("()=>document.getElementById('repImg').src")
    import base64;open('/home/claude/aa/v17_veliye_not.png','wb').write(base64.b64decode(src.split(',')[1]))
    txt=pg.evaluate("()=>reportText(stu(db.students[0].id),'hafta',aggr(stu(db.students[0].id),perRange('hafta')[0],perRange('hafta')[1]),perRange('hafta')[2],perRange('hafta')[3])")
    print(txt);print('note:',pg.evaluate("stu(db.students[0].id).note"))
    print('HATALAR',err)
    br.close()
