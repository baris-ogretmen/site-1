"""Minik Robotçular v16 bulut köprüsü testi: sahte Firestore + tahta + telefon."""
import json, re, time, threading, datetime, http.server, socketserver, os, functools
from urllib.parse import urlparse, unquote
from playwright.sync_api import sync_playwright

KOK = '/home/claude/site-1'
PORT = 8790
DOCS = {}  # yol -> {fields, st}
SAYAC = {'n': 0}


def zaman():
    SAYAC['n'] += 1
    t = datetime.datetime.utcnow() + datetime.timedelta(microseconds=SAYAC['n'])
    return t.strftime('%Y-%m-%dT%H:%M:%S.%fZ')


def sunucu():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=KOK)
    class S(socketserver.ThreadingMixIn, http.server.HTTPServer): daemon_threads = True
    s = S(('127.0.0.1', PORT), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()


def fs_route(route, req):
    u = urlparse(req.url); yol = unquote(u.path).split('/documents', 1)[1].lstrip('/')
    m = req.method
    def cevap(o, st=200): route.fulfill(status=st, content_type='application/json', body=json.dumps(o), headers={'Access-Control-Allow-Origin': '*'})
    if m == 'OPTIONS':
        return route.fulfill(status=200, headers={'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': '*', 'Access-Control-Allow-Headers': '*'})
    if yol.startswith(':commit') or yol.endswith(':commit'):
        b = json.loads(req.post_data)
        for w in b['writes']:
            name = w['update']['name'].split('/documents/', 1)[1]
            f = dict(w['update']['fields']); f['st'] = {'timestampValue': zaman()}
            DOCS[name] = {'name': 'x/documents/' + name, 'fields': f}
        return cevap({})
    if yol.endswith(':runQuery'):
        ana = yol[:-len(':runQuery')]; b = json.loads(req.post_data)['structuredQuery']
        son = b['where']['fieldFilter']['value']['timestampValue']
        kol = ana + '/' + b['from'][0]['collectionId'] + '/'
        l = [d for k, d in DOCS.items() if k.startswith(kol) and '/' not in k[len(kol):] and d['fields'].get('st', {}).get('timestampValue', '') > son]
        l.sort(key=lambda d: d['fields']['st']['timestampValue'])
        return cevap([{'document': d} for d in l] or [{}])
    if m == 'GET':
        d = DOCS.get(yol)
        return cevap(d) if d else cevap({'error': 'yok'}, 404)
    if m == 'PATCH':
        b = json.loads(req.post_data); maske = [unquote(x.split('=', 1)[1]) for x in u.query.split('&') if x.startswith('updateMask.fieldPaths=')]
        d = DOCS.setdefault(yol, {'name': 'x/documents/' + yol, 'fields': {}})
        for k, v in b['fields'].items():
            if not maske or k in maske: d['fields'][k] = v
        return cevap(d)
    cevap({}, 400)


sunucu()
with sync_playwright() as p:
    br = p.chromium.launch()
    ctx = br.new_context()
    ctx.route(re.compile(r'https://firestore\.googleapis\.com/.*'), fs_route)
    ctx.route(re.compile(r'.*peerjs.*'), lambda r, q: r.abort())  # doğrudan bağlantıyı kapat → bulut yolu denenir
    hata = []
    tahta = ctx.new_page(); tahta.set_viewport_size({'width': 1600, 'height': 900})
    tahta.on('pageerror', lambda e: hata.append('T:' + str(e)))
    tahta.add_init_script("localStorage.setItem('mr_role',JSON.stringify('board'))")
    tahta.goto(f'http://127.0.0.1:{PORT}/minikrobutcular.html'); tahta.wait_for_timeout(4000)
    kod = tahta.evaluate('db.code'); print('kod', kod, 'oda var mı', ('robi_pist_odalar/mr' + kod) in DOCS)
    tel = ctx.new_page(); tel.set_viewport_size({'width': 390, 'height': 844})
    tel.on('pageerror', lambda e: hata.append('P:' + str(e)))
    tel.goto(f'http://127.0.0.1:{PORT}/minikrobutcular.html#k={kod}'); tel.wait_for_timeout(7000)
    print('telefon durumu:', tel.inner_text('#pStat'))
    tahta.wait_for_timeout(3000); print('tahta durumu:', tahta.inner_text('#conTxt'))
    # adsız fotoğraf gönder
    tel.evaluate("""()=>{const c=document.createElement('canvas');c.width=400;c.height=500;const g=c.getContext('2d');g.fillStyle='#fc8';g.fillRect(0,0,400,500);g.fillStyle='#333';g.beginPath();g.arc(200,180,80,0,7);g.fill();
      const im=new Image();im.src=c.toDataURL();return new Promise(r=>{im.onload=()=>{pImg=im;try{pAna=null}catch(e){};pRender();r()}})}""")
    tel.wait_for_timeout(500)
    tel.screenshot(path='/tmp/mr_tel_foto.png')
    tel.evaluate('pSendPhoto()'); tel.wait_for_timeout(500)
    tahta.wait_for_timeout(4000)
    print('tahtadaki öğrenciler:', tahta.evaluate('db.students.map(s=>s.name)'))
    foto_kaldi = [k for k, d in DOCS.items() if 'data:image' in json.dumps(d)]
    print('bulutta fotoğraf kalan belge:', len(foto_kaldi))
    tel.wait_for_timeout(3000)
    tel.evaluate("pTab('kumanda')"); tel.wait_for_timeout(2500)
    tel.screenshot(path='/tmp/mr_tel_kumanda.png')
    renk = tel.evaluate("""[...document.querySelectorAll('#pBody .pDpad button')].map(b=>(b.textContent.trim().replace(/\\s+/g,' '))+' '+getComputedStyle(b).backgroundColor)""")
    print('kumanda düğmeleri:', renk)
    once = tahta.evaluate('JSON.stringify(pos)')
    tel.evaluate("send({t:'cmd',c:'sag'})"); tahta.wait_for_timeout(4500)
    print('komut tahtada işlendi mi:', once != tahta.evaluate('JSON.stringify(pos)'))
    tahta.screenshot(path='/tmp/mr_tahta.png')
    # telefon yeniden açılınca kendiliğinden bağlansın
    tel.goto(f'http://127.0.0.1:{PORT}/minikrobutcular.html'); tel.wait_for_timeout(7000)
    print('yeniden açınca:', tel.inner_text('#pStat'))
    print('HATALAR:', hata[:6])
    br.close()
