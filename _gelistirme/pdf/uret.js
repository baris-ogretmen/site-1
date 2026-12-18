// Kitapların ve Ebeveyn Köşesi yazılarının yazdırılabilir A4 PDF'lerini üretir (Barış, 6 Ara 2026: "veliler çıktı alabilsin").
// Çıktı: pdf/kitap-<ad>.pdf, pdf/yazi-<belgeId>.pdf ve veri/pdf-listesi.json (sitedeki "📄 PDF İndir" düğmeleri bu listeyi okur).
// Yalnız değişen içerik yeniden üretilir (hash). Hiçbir PDF silinmez; arşivlenen içerik listede "arsivlendi" olarak kalır.
// Kullanım: node _gelistirme/pdf/uret.js [--hepsi]
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { chromium } = require('playwright');
const KOK = path.resolve(__dirname, '..', '..');
const SURUM = 1;                       // üretici değişirse artır → hepsi yeniden üretilir
const HARIC = ['cizim-atolyesi.html']; // kitap koleksiyonunda olup kitap olmayan araçlar
const HEPSI = process.argv.includes('--hepsi');
const URETICI = require('crypto').createHash('sha1').update(fs.readFileSync(__filename)).digest('hex').slice(0, 8); // üretici değişince hepsi yenilenir
const SITE = 'baris-ogretmen.github.io/site-1';
const os = require('os'), { execFileSync } = require('child_process');
const KUCUK = path.join(os.tmpdir(), 'bo-pdf-resim');
function kucult(liste) { const l = [...new Set(liste)].filter(f => f && fs.existsSync(path.join(KOK, f))); if (l.length) execFileSync('python3', [path.join(__dirname, 'kucult.py'), KOK, KUCUK, ...l], { stdio: 'inherit' }); }
const kucukYol = rel => { const f = path.join(KUCUK, String(rel).replace(/^\.\//, '').replace(/\//g, '__') + '.jpg'); return fs.existsSync(f) ? 'file://' + f : rel; };
const h = s => crypto.createHash('sha1').update(String(s)).digest('hex').slice(0, 16);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ms = t => (t && (t._seconds || t.seconds)) ? (t._seconds || t.seconds) * 1000 : (typeof t === 'string' ? Date.parse(t) || 0 : 0);

const yedek = JSON.parse(fs.readFileSync(path.join(KOK, 'veri/icerik-yedek.json'), 'utf8'));
const LISTE = path.join(KOK, 'veri/pdf-listesi.json');
const eski = fs.existsSync(LISTE) ? JSON.parse(fs.readFileSync(LISTE, 'utf8')) : { kitaplar: [], yazilar: [] };
const eskiHash = {}; for (const x of [...(eski.kitaplar || []), ...(eski.yazilar || [])]) eskiHash[x.pdf] = x.hash;
fs.mkdirSync(path.join(KOK, 'pdf'), { recursive: true });

// Kitap sayfası PDF görünümü: kart başına bir sayfa, resim üstte, metin altta; site düğmeleri gizli.
const KITAP_CSS = `
html.pdf-mod, html.pdf-mod body{background:#fff!important}
html.pdf-mod header, html.pdf-mod #bo-don, html.pdf-mod #bo-pdf-dugme, html.pdf-mod .onceki, html.pdf-mod a.back-btn, html.pdf-mod .pdf-gizle{display:none!important}
html.pdf-mod .container{max-width:none!important;margin:0!important;padding:0 6mm!important}
html.pdf-mod .story-card{flex-direction:column!important;break-inside:avoid;page-break-inside:avoid;break-before:page;box-shadow:none!important;margin:0 0 6mm!important}
html.pdf-mod .story-img-box{flex:none!important;height:100mm!important;min-height:0!important}
html.pdf-mod .story-img{height:100mm!important;object-fit:cover}
html.pdf-mod .pdf-kapak ~ .cover-card{display:none!important}
html.pdf-mod .story-text-box{padding:6mm 8mm!important}
html.pdf-mod .p-text{font-size:14pt!important;line-height:1.55!important;margin-bottom:3mm!important}
html.pdf-mod .sozluk{font-size:10.5pt!important;margin-top:3mm!important;break-inside:avoid}
html.pdf-mod .ebeveyn-box, html.pdf-mod .teaser-box{break-inside:avoid;box-shadow:none!important}
html.pdf-mod .ebeveyn-box{break-before:page}
html.pdf-mod .teaser-box a{display:none!important}
html.pdf-mod .cover-card{box-shadow:none!important}
html.pdf-mod .pdf-kapak{break-after:page;height:262mm;display:flex;align-items:center;justify-content:center}
html.pdf-mod .pdf-kapak img{max-width:100%;max-height:262mm;border-radius:6mm}
html.pdf-mod *{animation:none!important;transition:none!important}
html.pdf-mod [style*="position: fixed"], html.pdf-mod [style*="position:fixed"]{display:none!important}
`;
// Ben Ali dışındaki kitaplar (farklı kalıplar): yalnız sabit düğmeleri gizle, renkleri koru.
const GENEL_CSS = `
html.pdf-mod #bo-don, html.pdf-mod #bo-pdf-dugme, html.pdf-mod .pdf-gizle{display:none!important}
html.pdf-mod *{animation:none!important;transition:none!important}
html.pdf-mod [style*="position: fixed"], html.pdf-mod [style*="position:fixed"]{display:none!important}
html.pdf-mod img{break-inside:avoid}
html.pdf-mod body{background:#fff!important}
html.pdf-mod .back-btn, html.pdf-mod .cliffhanger a, html.pdf-mod .cliffhanger button{display:none!important}
html.pdf-mod .story-row, html.pdf-mod .story-row.reverse{display:block!important;break-inside:avoid;page-break-inside:avoid;break-before:page;box-shadow:none!important}
html.pdf-mod .story-row .image-side img{display:block;width:100%!important;height:120mm!important;object-fit:cover}
html.pdf-mod .story-row .text-side{font-size:14pt!important;line-height:1.6}
html.pdf-mod .cliffhanger, html.pdf-mod .intro-box{break-inside:avoid;box-shadow:none!important}
`;
const altBilgi = baslik => `<div style="width:100%;font-size:8px;color:#64748b;padding:0 10mm;display:flex;justify-content:space-between;font-family:sans-serif"><span>${esc(baslik)} · © Barış Öğretmen</span><span>Google'da “Barış Öğretmen” yazın · ${SITE}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;

async function resimleriBekle(page) {
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; i.decoding = 'sync'; });
    await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 8000); })));
    try { await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 5000))]); } catch (e) {}
  });
}

(async () => {
  const kitaplar = Object.entries(yedek.kitaplar || {}).map(([id, k]) => ({ id, ...k }))
    .filter(k => k.link && /^[\w.-]+\.html$/.test(k.link) && !HARIC.includes(k.link) && fs.existsSync(path.join(KOK, k.link)))
    .sort((a, b) => (Number(a.sira) || 0) - (Number(b.sira) || 0) || String(a.baslik).localeCompare(String(b.baslik), 'tr'));
  const yazilar = Object.entries(yedek.yazilar || {}).map(([id, y]) => ({ id, ...y })).filter(y => y.icerik)
    .sort((a, b) => (Number(a.seriSira) || 99) - (Number(b.seriSira) || 99) || ms(b.tarih) - ms(a.tarih));

  const tarayici = await chromium.launch();
  const sayfa = await tarayici.newPage({ viewport: { width: 794, height: 1123 } });
  await sayfa.emulateMedia({ media: 'screen' });
  const yeni = { surum: SURUM, guncelleme: new Date().toISOString(), kitaplar: [], yazilar: [] };
  let uretilen = 0;

  for (const k of kitaplar) {
    const dosya = 'pdf/kitap-' + k.link.replace(/\.html$/, '') + '.pdf';
    const html = fs.readFileSync(path.join(KOK, k.link), 'utf8');
    const kapakVar = k.kapak && /^gorseller\/[\w.-]+\.(png|jpe?g)$/i.test(k.kapak) && fs.existsSync(path.join(KOK, k.kapak));
    const resimler = [...html.matchAll(/src="([\w.\/-]+\.(?:jpe?g|png))"/g)].map(m => m[1]).filter(f => fs.existsSync(path.join(KOK, f)));
    const hash = h([URETICI, html, kapakVar ? fs.statSync(path.join(KOK, k.kapak)).size : '', ...resimler.map(f => f + fs.statSync(path.join(KOK, f)).size)].join('|'));
    const kayit = { id: k.id, baslik: k.baslik, altBaslik: k.altBaslik || '', link: k.link, kapak: kapakVar ? k.kapak : '', sira: Number(k.sira) || 0, pdf: dosya, hash, arsivlendi: !!k.arsivlendi };
    if (HEPSI || eskiHash[dosya] !== hash || !fs.existsSync(path.join(KOK, dosya))) {
      await sayfa.goto('file://' + path.join(KOK, k.link), { waitUntil: 'domcontentloaded' });
      await sayfa.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      // Sayfa çevirmeli kitaplar (hikaye.html: SAYFALAR, rabbani-yukle.html: veriler): bütün sayfaları sırayla bas.
      const cevirmeli = await sayfa.evaluate(() => {
        try { if (typeof SAYFALAR !== 'undefined') return SAYFALAR.map(x => ({ img: x.img, baslik: x.title || '', metin: (typeof metniIsle === 'function' ? metniIsle(x.text) : x.text) })); } catch (e) {}
        try { if (typeof veriler !== 'undefined') return veriler.map(x => ({ img: x.img, baslik: x.title || x.baslik || '', metin: x.text || '' })); } catch (e) {}
        return null;
      });
      if (cevirmeli && cevirmeli.length) {
        const css = await sayfa.evaluate(() => [...document.querySelectorAll('style')].map(s => s.textContent).join('\n'));
        kucult(cevirmeli.map(x => x.img));
        const sayfalar = cevirmeli.map(x => `<section class="pdf-s"><img src="${esc(kucukYol(x.img))}" alt="">${x.baslik ? `<h1>${esc(x.baslik)}</h1>` : ''}<div class="pdf-m">${x.metin}</div></section>`).join('');
        await sayfa.setContent(`<!doctype html><html lang="tr"><head><meta charset="utf-8"><base href="file://${KOK}/"><style>${css}</style><style>
          html,body{background:#fff!important;margin:0!important;padding:0!important;display:block!important;height:auto!important;min-height:0!important;overflow:visible!important}
          .pdf-s{break-after:page;padding:0 12mm;font-family:'Fredoka','Segoe UI',sans-serif;color:#334155}
          .pdf-s img{display:block;width:100%;height:150mm;object-fit:cover;border-radius:6mm;margin:0 0 6mm;transform:none!important}
          .pdf-s h1{font-size:22pt;color:#7c2d12;margin:0 0 4mm}.pdf-m{font-size:14.5pt;line-height:1.6}.pdf-m h2{font-size:18pt;margin:0}
        </style></head><body>${sayfalar}</body></html>`, { waitUntil: 'domcontentloaded' });
        await resimleriBekle(sayfa);
        await sayfa.pdf({ path: path.join(KOK, dosya), format: 'A4', printBackground: true, margin: { top: '10mm', bottom: '12mm', left: '0', right: '0' },
          displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: altBilgi([k.baslik, k.altBaslik].filter(Boolean).join(' – ')) });
        uretilen++; console.log('kitap (çevirmeli)', dosya);
        kayit.kb = Math.round(fs.statSync(path.join(KOK, dosya)).size / 1024); yeni.kitaplar.push(kayit); continue;
      }
      kucult([...resimler, kapakVar ? k.kapak : '']);
      const benAli = await sayfa.evaluate(() => !!document.querySelector('.story-card'));
      await sayfa.addStyleTag({ content: benAli ? KITAP_CSS : GENEL_CSS });
      await sayfa.evaluate(([kapak]) => {
        document.documentElement.classList.add('pdf-mod');
        if (kapak) { const d = document.createElement('div'); d.className = 'pdf-kapak'; d.innerHTML = '<img src="' + kapak + '" alt="">'; (document.querySelector('.container') || document.body).prepend(d); }
      }, [benAli && kapakVar ? k.kapak : '']);
      const harita = {}; for (const f of [...resimler, kapakVar ? k.kapak : '']) if (f) harita[f] = kucukYol(f);
      await sayfa.evaluate(m => document.querySelectorAll('img').forEach(i => { const a = i.getAttribute('src'); if (a && m[a]) i.src = m[a]; }), harita);
      await resimleriBekle(sayfa); await sayfa.waitForTimeout(600);
      await sayfa.pdf({ path: path.join(KOK, dosya), format: 'A4', printBackground: true, margin: { top: '8mm', bottom: '12mm', left: '0', right: '0' },
        displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: altBilgi([k.baslik, k.altBaslik].filter(Boolean).join(' – ')) });
      uretilen++; console.log('kitap', dosya);
    }
    kayit.kb = Math.round(fs.statSync(path.join(KOK, dosya)).size / 1024);
    yeni.kitaplar.push(kayit);
  }

  for (const y of yazilar) {
    const dosya = 'pdf/yazi-' + y.id + '.pdf';
    const hash = h([URETICI, y.baslik, y.icerik].join('|'));
    const kayit = { id: y.id, baslik: y.baslik, seriSira: Number(y.seriSira) || null, pdf: dosya, hash, arsivlendi: !!y.arsivlendi };
    if (HEPSI || eskiHash[dosya] !== hash || !fs.existsSync(path.join(KOK, dosya))) {
      const zengin = /<div[^>]+style=/i.test(y.icerik);
      const govde = zengin ? y.icerik : `<h1 style="color:#9d174d">${esc(y.baslik)}</h1>` + y.icerik;
      await sayfa.setContent(`<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>${esc(y.baslik)}</title><style>
        body{margin:0;font-family:'Segoe UI',system-ui,sans-serif;color:#1e293b;line-height:1.7;font-size:15px}
        .ust{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#64748b;border-bottom:2px solid #e2e8f0;padding:0 0 8px;margin:0 0 16px}
        .ust b{color:#9d174d}.kap{padding:0 14mm} img{max-width:100%} *{break-inside:auto}
        div[style*="dashed"]{break-inside:avoid}
      </style></head><body><div class="kap"><div class="ust"><b>✍️ Ebeveyn Köşesi · Barış Öğretmen</b><span>${SITE}</span></div>${govde}</div></body></html>`, { waitUntil: 'domcontentloaded' });
      await resimleriBekle(sayfa);
      await sayfa.pdf({ path: path.join(KOK, dosya), format: 'A4', printBackground: true, margin: { top: '12mm', bottom: '14mm', left: '0', right: '0' },
        displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: altBilgi(y.baslik) });
      uretilen++; console.log('yazı', dosya);
    }
    kayit.kb = Math.round(fs.statSync(path.join(KOK, dosya)).size / 1024);
    yeni.yazilar.push(kayit);
  }
  await tarayici.close();
  // Önceki listede olup artık yedekte görünmeyenler silinmez, arşiv olarak kalır.
  for (const tur of ['kitaplar', 'yazilar']) for (const x of (eski[tur] || [])) if (!yeni[tur].some(z => z.pdf === x.pdf)) yeni[tur].push({ ...x, arsivlendi: true });
  if (uretilen || JSON.stringify(eski.kitaplar) !== JSON.stringify(yeni.kitaplar) || JSON.stringify(eski.yazilar) !== JSON.stringify(yeni.yazilar)) {
    fs.writeFileSync(LISTE, JSON.stringify(yeni, null, 1));
  }
  console.log('üretilen PDF:', uretilen, '· kitap', yeni.kitaplar.length, '· yazı', yeni.yazilar.length);
})().catch(e => { console.error(e); process.exit(1); });
