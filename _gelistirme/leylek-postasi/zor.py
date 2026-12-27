from sun import ac
from playwright.sync_api import sync_playwright
U=ac();E=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    def yeni(w,h,kay=None):
        x=b.new_context(viewport={'width':w,'height':h});x.route('**/fonts.g*',lambda r:r.abort());g=x.new_page();g.on('pageerror',lambda e:E.append(str(e)))
        if kay is not None:g.add_init_script(f"if(!sessionStorage.x){{sessionStorage.x=1;localStorage.setItem('zirve_leylek_kayit',{kay!r})}}")
        g.goto(U+'?cocuk=0');g.wait_for_selector('#yukle',state='detached',timeout=20000);g.wait_for_timeout(200);return g
    g=yeni(360,640,'{"surum":1,"yildiz":{"1-0":3},"mektup":"1111100000111110000011111","ses":false}')
    print('eski kayit',g.evaluate("[kayit.hayvan,kayit.yildiz['1-0'],kayit.mektup.slice(0,6),kayit.ses]"),g.locator('.sinif').nth(1).inner_text().replace('\n',' '))
    for bozuk in ('{{{','{"surum":1,"hayvan":"kaplan"}','null'): print('bozuk',bozuk,yeni(390,760,bozuk).evaluate("kayit.hayvan"))
    g.locator('.hayvan').nth(1).click();g.locator('.sinif').nth(1).click();g.locator('.kart[data-c=C]').click();g.locator('.kart[data-c=M]').click();g.locator('.kart[data-c=L]').click()
    B=g.locator('#bBasla')
    B.click();g.wait_for_timeout(700);B.click();g.wait_for_timeout(200);print('DUR',B.inner_text(),g.evaluate('calisiyor'))
    B.dblclick();g.wait_for_timeout(300);print('cift',g.evaluate('calisiyor'))
    B.click() if not g.evaluate('calisiyor') else None;g.wait_for_timeout(500);g.mouse.click(180,120);g.mouse.move(180,150);g.mouse.down();g.mouse.move(60,150);g.mouse.up();g.locator('#bGeri').click();g.wait_for_timeout(200);g.locator('.hayvan').nth(2).click();g.locator('.sinif').nth(2).click();print('geri sonrasi',g.evaluate('[calisiyor,ana.length,kayit.hayvan]'))
    g.evaluate("seviyeAc()")
    for i in range(3):
        g.locator('.kart[data-c=Y]').click() if i==0 else None;B.click();g.wait_for_timeout(700)
    print('3 hata:',g.inner_text('#balon').replace('\n',' | '));g.screenshot(path='q1.png');g.get_by_text('Ben denerim').click();print('kapandi',g.locator('#balon').is_visible());B.click();g.wait_for_timeout(700);g.get_by_text('Birlikte yapalım').click();B.click();g.wait_for_timeout(12500);print(g.inner_text('#balon').replace('\n',' | '));g.screenshot(path='q2.png')
    g.get_by_text('Sınıflar',exact=True).click();g.get_by_text('Serbest Gezi').click()
    for c in 'CSYML':g.locator(f'.kart[data-c={c}]').click()
    B.click();g.wait_for_timeout(11500);print('serbest',g.inner_text('#balon'));g.locator('#bGeri').click();g.locator('.sinif').nth(8).click();g.wait_for_timeout(400);g.screenshot(path='q3.png')
    for (w,h) in ((360,640),(390,760)):
        g.set_viewport_size({'width':w,'height':h});g.wait_for_timeout(200);print(w,h,g.evaluate("[$('#g1').clientHeight,innerHeight-Math.round($('#masa').getBoundingClientRect().bottom),document.documentElement.scrollWidth-innerWidth,Math.min(...[...document.querySelectorAll('#masa button')].filter(b=>b.offsetParent).map(b=>Math.min(b.offsetWidth,b.offsetHeight)))]"))
    print('hata',E);b.close()
