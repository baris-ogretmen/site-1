import sys,time
from playwright.sync_api import sync_playwright
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-webgl","--ignore-gpu-blocklist","--enable-unsafe-swiftshader"]
URL="file:///home/claude/site-1/oyunlar/uyanan-meydan.html"
def ac(p,w,h,test=True,dokun=False,q='',ls=None,dpr=1):
    b=p.chromium.launch(args=ARGS);c=b.new_context(viewport={'width':w,'height':h},has_touch=dokun,device_scale_factor=dpr);
    c.route("**/firestore.googleapis.com/**",lambda r:r.abort())
    g=c.new_page();g.hatalar=[];g.on('pageerror',lambda e:g.hatalar.append(str(e)));g.on('console',lambda m:g.hatalar.append(m.text) if m.type=='error' else None)
    if test:g.add_init_script("window.__TEST=1")
    for k,v in (ls or {}).items():g.add_init_script(f"localStorage.setItem({k!r},{v!r})")
    g.goto(URL+q);g.wait_for_timeout(1500);g.b=b;return g
def ileri(g,s): # sahneyi hızlı ileri sar
    g.evaluate("s=>{const n=Math.round(s/0.04);for(let i=0;i<n;i++)S3.adim(.04);S3.ciz();}",s)
