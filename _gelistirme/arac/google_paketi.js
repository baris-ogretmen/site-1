// Panelin "Sayfaları oluştur ve yükle" işini GitHub Actions'ta yapar.
// Üretici kodu her seferinde yonetici.html'den okunur (panel ile birebir aynı sonuç).
// Kullanım: node google_paketi.js  (depo kökünden; veri/icerik-yedek.json gerekir)
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = 'https://baris-ogretmen.github.io/site-1/';
const panel = fs.readFileSync('yonetici.html', 'utf8');
const bas = panel.indexOf("const $k=s=>document.querySelector(s);", panel.indexOf('GOOGLE PAKETİ'));
const son = panel.indexOf('return {dosyalar,sayi:L.length}}', bas);
if (bas < 0 || son < 0) throw new Error('Panelde Google paketi üreticisi bulunamadı');
const kod = panel.slice(bas, son + 'return {dosyalar,sayi:L.length}}'.length) + '\n;globalThis.__uret=uret;';
const veri = JSON.parse(fs.readFileSync('veri/icerik-yedek.json', 'utf8'));
const ts = v => (typeof v === 'string' && /^\d{4}-\d\d-\d\dT/.test(v)) ? { seconds: Math.floor(Date.parse(v) / 1000) } : v;
const records = [];
for (const col of ['projeler', 'videolar', 'kitaplar', 'yazilar', 'kaynaklar']) {
  const d = veri[col] || {};
  if (d._hata) throw new Error(col + ' okunamadı: ' + d._hata);
  for (const [id, x] of Object.entries(d)) {
    const r = { ...x, id, col };
    for (const k of ['tarih', 'guncellendi']) if (r[k]) r[k] = ts(r[k]);
    records.push(r);
  }
}
const ctx = { records, SITE_HOME: SITE, base: SITE, URL, Date, JSON, Math, Map, Set, String, Array, Object, Promise, console,
  document: { querySelector: () => null, addEventListener: () => {} }, window: {}, globalThis: null };
ctx.globalThis = ctx; ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(kod, ctx);
const { dosyalar, sayi } = ctx.__uret();
if (sayi < 50) throw new Error('Çok az içerik üretildi (' + sayi + ') — veri eksik olabilir, yükleme yapılmadı');
// ── Google düzeltmeleri (20 Ara 2026, Barış'ın 10 madde kontrolü) ──
// 1) Aynı bağlantı ve aynı başlıkla birden çok kez eklenmiş kayıtların sayfaları "asıl" sayfayı gösterir (canonical)
//    ve site haritasından çıkar; böylece Google kopya içerik görmez. Hiçbir sayfa ve kayıt silinmez.
// 2) Çok kısa açıklamalar (50 karakterden az) başlık + etiketlerle tamamlanır (Google sonucundaki gri yazı).
(function googleDuzelt() {
  const idOf = h => (h.match(/icerik=([a-z]+)%3A([A-Za-z0-9_-]+)/) || [])[2];
  const kayit = {}; for (const r of records) kayit[r.id] = r;
  const grup = {};
  for (const p of Object.keys(dosyalar)) {
    if (!/^sayfa\/[^/]+\.html$/.test(p) || /^sayfa\/(index|kademe-)/.test(p)) continue;
    const h = dosyalar[p];
    // kısa açıklama
    const md = h.match(/<meta name="description" content="([^"]*)">/);
    if (md && md[1].replace(/&[a-z#0-9]+;/gi, 'x').trim().length < 50) {
      const bas = ((h.match(/<title>([^<]*)<\/title>/) || [])[1] || '').replace(/ · Barış Öğretmen$/, '').trim();
      const et = [...((h.match(/<ul class="et">([\s\S]*?)<\/ul>/) || [])[1] || '').matchAll(/<li>([^<]*)<\/li>/g)].map(m => m[1].trim()).filter(Boolean);
      const eski = md[1].trim();
      let yeni = bas + (eski && eski.toLowerCase() !== bas.toLowerCase() ? ': ' + eski.replace(/[.\s]+$/, '') : '');
      if (!/[.!?…]$/.test(yeni)) yeni += '.';
      if (et.length) yeni += ' ' + et.join(' · ') + '.';
      yeni += " Barış Öğretmen'in tarayıcıda ücretsiz açılan eğitsel çalışması.";
      yeni = yeni.replace(/"/g, '&quot;');
      let h2 = h.replace(md[0], `<meta name="description" content="${yeni}">`);
      h2 = h2.replace(`<meta property="og:description" content="${md[1]}">`, `<meta property="og:description" content="${yeni}">`);
      dosyalar[p] = h2;
    }
    const i = idOf(h), r = i && kayit[i];
    if (!r || !r.link || r.arsivlendi) continue;
    const bas = ((h.match(/<title>([^<]*)<\/title>/) || [])[1] || '').trim();
    const k = r.col + '|' + String(r.link).trim().replace(/^\.\//, '').toLowerCase() + '|' + bas;
    (grup[k] = grup[k] || []).push(p);
  }
  const cikar = new Set();
  for (const ps of Object.values(grup)) {
    if (ps.length < 2) continue;
    const ekli = f => /-\d+\.html$/.test(f) ? 1 : 0; // '-2', '-3' ekli adlar kopya sayılır; asıl genelde eksiz olandır
    ps.sort((a, b) => ekli(a) - ekli(b) || a.length - b.length || a.localeCompare(b));
    const asil = SITE + ps[0];
    for (const p of ps.slice(1)) {
      dosyalar[p] = dosyalar[p].replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${asil}">`);
      cikar.add(SITE + p);
    }
  }
  if (cikar.size && dosyalar['sitemap.xml']) {
    dosyalar['sitemap.xml'] = dosyalar['sitemap.xml'].split('\n').filter(l => {
      const m = l.match(/<loc>([^<]+)<\/loc>/); return !(m && cikar.has(m[1]));
    }).join('\n');
  }
  console.log('Google düzeltmeleri:', cikar.size, 'kopya sayfa asıl sayfaya bağlandı');
  // 3) Görsel site haritası (21 Ara 2026, Barış: "fotoğrafım bütün arama motorlarında görünsün"):
  //    her sayfaya kapak görseli, ana sayfaya Barış'ın fotoğrafı eklenir (Google, Bing ve Yandex görsel aramaları okur).
  if (dosyalar['sitemap.xml']) {
    const xe = v => String(v).replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, '&amp;');
    let sm = dosyalar['sitemap.xml'];
    if (!sm.includes('xmlns:image=')) sm = sm.replace('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">');
    let gorsel = 0;
    sm = sm.split('\n').map(l => {
      const m = l.match(/^<url><loc>([^<]+)<\/loc>(.*)<\/url>$/);
      if (!m || l.includes('<image:image>')) return l;
      let img = '';
      if (m[1] === SITE) img = SITE + 'profil.jpg.jpeg';
      else {
        const p = m[1].startsWith(SITE) ? decodeURI(m[1].slice(SITE.length)) : '';
        const h = dosyalar[p] || (p && fs.existsSync(p) ? fs.readFileSync(p, 'utf8').slice(0, 20000) : '');
        img = ((h || '').match(/<meta property="og:image" content="([^"]+)"/) || [])[1] || '';
      }
      if (!/^https:\/\/baris-ogretmen\.github\.io\//.test(img)) return l;
      gorsel++;
      return `<url><loc>${m[1]}</loc>${m[2]}<image:image><image:loc>${xe(img)}</image:loc></image:image></url>`;
    }).join('\n');
    dosyalar['sitemap.xml'] = sm;
    console.log('Görsel site haritası:', gorsel, 'sayfaya görsel eklendi');
  }

})();
// 4) Google'dan gelenler sayacı (31 Ara 2026, Barış'ın isteği): üretilen her sayfaya google-sayac.js eklenir.
for (const p of Object.keys(dosyalar)) if (p.endsWith('.html') && !dosyalar[p].includes('google-sayac.js'))
  dosyalar[p] = dosyalar[p].replace(/<\/body>(?![\s\S]*<\/body>)/, '<script src="/site-1/google-sayac.js" async></script></body>');
// Değişiklik var mı? (yalnız tarih satırları farklıysa yazma)
const tarihsiz = s => s.replace(/<lastmod>[^<]*<\/lastmod>/g, '').replace(/© \d{4}/g, '');
let degisen = 0;
const yeniSayfalar = new Set();
for (const [p, icerik] of Object.entries(dosyalar)) {
  if (p.startsWith('sayfa/')) yeniSayfalar.add(path.basename(p));
  const eski = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
  if (eski !== null && tarihsiz(eski) === tarihsiz(icerik)) continue;
  fs.mkdirSync(path.dirname(p) || '.', { recursive: true });
  fs.writeFileSync(p, icerik); degisen++;
}
// Karşılığı kalmayan eski sayfa SİLİNMEZ (Google'daki bağlantı kırılmasın): aynı içeriğin yeni sayfasına,
// içerik arşivlendiyse "Tüm içerikler"e yönlendiren küçük bir sayfaya dönüşür (noindex).
let kalkan = [];
const idBul = h => (h.match(/icerik=([a-z]+)%3A([A-Za-z0-9_-]+)/) || [])[2];
const idSayfa = {};
for (const f of yeniSayfalar) { try { const i = idBul(fs.readFileSync(path.join('sayfa', f), 'utf8')); if (i) idSayfa[i] = f; } catch (e) {} }
// Gizlenen (Sadece ben) kopya kayıtların eski sayfaları, aynı bağlantıdaki asıl içeriğin sayfasına yönlensin (21 Ara 2026)
const kayitById = {}; for (const r of records) kayitById[r.id] = r;
const bagNorm = l => String(l || '').trim().replace(/^\.\//, '').toLowerCase();
const linkSayfa = {};
for (const [i, f] of Object.entries(idSayfa)) { const r = kayitById[i]; if (r && r.link && !linkSayfa[bagNorm(r.link)]) linkSayfa[bagNorm(r.link)] = f; }
for (const f of fs.readdirSync('sayfa')) if (f.endsWith('.html') && !yeniSayfalar.has(f)) {
  const yol = path.join('sayfa', f), eski = fs.readFileSync(yol, 'utf8');
  const i = idBul(eski) || (eski.match(/data-icerik="([^"]+)"/) || [])[1];
  let hedef = (i && idSayfa[i]) || (i && kayitById[i] && kayitById[i].link && linkSayfa[bagNorm(kayitById[i].link)]) || 'index.html';
  // hedef sayfa bir kopyaysa (canonical başka sayfayı gösteriyorsa) doğrudan asıl sayfaya yönlendir (zincir olmasın)
  try { const c = (fs.readFileSync(path.join('sayfa', hedef), 'utf8').match(/<link rel="canonical" href="[^"]*\/sayfa\/([^"]+)">/) || [])[1]; if (c && c !== hedef && fs.existsSync(path.join('sayfa', c))) hedef = c; } catch (e) {}
  const yeni = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}sayfa/${hedef}"><meta http-equiv="refresh" content="0;url=${hedef}"><title>Barış Öğretmen</title></head><body data-yonlendirme="1" data-icerik="${i || ''}"><p><a href="${hedef}">Bu içerik taşındı — devam et</a></p></body></html>`;
  if (eski !== yeni) { fs.writeFileSync(yol, yeni); kalkan.push(f); }
}
fs.writeFileSync('veri/google-paketi.json', JSON.stringify({ zaman: new Date().toISOString(), icerik: sayi, dosya: Object.keys(dosyalar).length, degisen, kalkan }, null, 1));
console.log('Google paketi:', sayi, 'içerik,', degisen, 'dosya değişti,', kalkan.length, 'eski sayfa kalktı');
