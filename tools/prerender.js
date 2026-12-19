// Pre-renders every page of the site (index.html = English home, ru.html = Russian home + the pages of tools/pages.py) for search engines (Yandex reads little JavaScript): opens index.html in Chromium, takes the
// header/main/footer that js/main.js builds and writes them into index.html between the PRERENDER markers.
// main.js replaces them on load, so visitors see the same live page. Run after every change of js/content.js:
//   node tools/prerender.js        (needs Playwright + Chromium; the cloud session has them)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.png': 'image/png' };

(async () => {
  const srv = http.createServer((req, res) => {
    const p = path.join(root, decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
    fs.readFile(p, (e, d) => { if (e) { res.writeHead(404); res.end(); } else { res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' }); res.end(d); } });
  }).listen(0);
  const port = srv.address().port;
  const browser = await chromium.launch();
  const files = ['index.html'].concat(fs.readdirSync(root).filter(f => /\.html$/.test(f) && f !== 'index.html' &&
    /data-page="/.test(fs.readFileSync(path.join(root, f), 'utf8'))));
  for (const name of files) {
    const page = await browser.newPage();
    await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort()); // no fonts, no live data: the static part only
    await page.goto('http://127.0.0.1:' + port + '/' + name);
    await page.waitForTimeout(1200);
    const parts = await page.evaluate(() => {
      const strip = el => {
        const c = el.cloneNode(true);
        c.querySelectorAll('.live__msg').forEach(m => m.remove()); // "failed to load" of the live blocks
        c.querySelectorAll('.ph figcaption').forEach(m => m.remove()); // "place for a picture" labels
        c.querySelectorAll('.timer__cell b').forEach(m => { m.textContent = '--'; }); // the countdown of the moment
        c.querySelectorAll('#timer-local').forEach(m => { m.textContent = ''; });
        return c.innerHTML.trim();
      };
      return { header: strip(document.getElementById('header')), main: strip(document.getElementById('main')), footer: strip(document.getElementById('footer')) };
    });
    await page.close();
    const file = path.join(root, name);
    let html = fs.readFileSync(file, 'utf8');
    for (const id of ['header', 'main', 'footer']) {
      const re = new RegExp('(<' + id + '[^>]*id="' + id + '"[^>]*>)[\\s\\S]*?(</' + id + '>)');
      if (!re.test(html)) throw new Error('no #' + id + ' in ' + name);
      html = html.replace(re, (m, a, b) => a + '<!-- PRERENDER: tools/prerender.js -->' + parts[id] + b);
    }
    fs.writeFileSync(file, html);
    console.log(name + ': main ' + parts.main.length + ' chars');
  }
  await browser.close();
  srv.close();
})().catch(e => { console.error(e); process.exit(1); });
