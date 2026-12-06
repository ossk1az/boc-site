// Banners for server catalogs (img/promo): node tools/banners.js (Playwright + Chromium). Background = img/hero.jpg.
const { chromium } = require('playwright');
const path = require('path');
const root = path.resolve(__dirname, '..');
const hero = 'data:image/jpeg;base64,' + require('fs').readFileSync(path.join(root, 'img', 'hero.jpg')).toString('base64');
const css = `*{margin:0;padding:0;box-sizing:border-box}body{width:W;height:H;overflow:hidden;font-family:'Liberation Serif','FreeSerif',serif;
 background:#0f0c0a url(${hero}) POS/SIZE no-repeat;color:#f6dfa3;position:relative}
 .sh{text-shadow:0 0 6px rgba(0,0,0,.9),0 2px 3px rgba(0,0,0,.9)}
 .t{font-weight:700;letter-spacing:.04em;color:#f8dc8e}.s{color:#f3ead8}.dim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(15,12,10,.75),rgba(15,12,10,.2) 60%,rgba(15,12,10,.6))}`;
const banners = [
  { name: '468x60', w: 468, h: 60, pos: 'center 63%', size: '520px auto', html: `<div class=dim></div>
    <div class=sh style="position:absolute;left:12px;top:7px"><div class=t style="font-size:23px">BRIDGE OF CONFLICT</div>
    <div class=s style="font-size:13px;margin-top:2px">PvP-шард Ultima Online · три фракции · бесплатно</div></div>
    <div class=sh style="position:absolute;right:12px;top:10px;text-align:right"><div class=t style="font-size:15px">Битва за мост</div><div class=s style="font-size:12px">каждый день в 20:00</div></div>` },
  { name: '88x31', w: 88, h: 31, pos: 'center 64%', size: '170px auto', html: `<div class=dim style="background:rgba(15,12,10,.35)"></div>
    <div class=sh style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1">
    <div class=t style="font-size:11px;letter-spacing:.02em">BRIDGE OF</div><div class=t style="font-size:11px;letter-spacing:.02em">CONFLICT</div></div>
    <div style="position:absolute;inset:0;border:1px solid #8a6a3a"></div>` },
  { name: '728x90', w: 728, h: 90, pos: 'center 62%', size: '760px auto', html: `<div class=dim></div>
    <div class=sh style="position:absolute;left:18px;top:12px"><div class=t style="font-size:34px">BRIDGE OF CONFLICT</div>
    <div class=s style="font-size:16px;margin-top:3px">Бесплатный PvP-шард Ultima Online · Орден, Хаос и Изгои</div></div>
    <div class=sh style="position:absolute;right:18px;top:18px;text-align:right"><div class=t style="font-size:20px">Битва за мост</div><div class=s style="font-size:15px">каждый день в 20:00 (Киев)</div></div>` },
  { name: '300x250', w: 300, h: 250, pos: '48% 70%', size: 'auto 290px', html: `<div class=dim style="background:linear-gradient(180deg,rgba(15,12,10,.7),rgba(15,12,10,.1) 45%,rgba(15,12,10,.75))"></div>
    <div class=sh style="position:absolute;top:16px;width:100%;text-align:center"><div class=t style="font-size:27px">BRIDGE OF</div><div class=t style="font-size:27px">CONFLICT</div>
    <div class=s style="font-size:14px;margin-top:4px">PvP-шард Ultima Online</div></div>
    <div class=sh style="position:absolute;bottom:14px;width:100%;text-align:center"><div class=t style="font-size:17px">Три фракции · один мост</div><div class=s style="font-size:13px">бесплатно · без прокачки · бои каждый день</div></div>` },
  { name: '512x512', w: 512, h: 512, pos: '50% 66%', size: 'auto 600px', html: `<div class=dim style="background:linear-gradient(180deg,rgba(15,12,10,.55),rgba(15,12,10,0) 50%,rgba(15,12,10,.5))"></div>
    <div class=sh style="position:absolute;top:60px;width:100%;text-align:center"><div class=t style="font-size:58px;line-height:1.05">BRIDGE<br>OF CONFLICT</div>
    <div class=s style="font-size:24px;margin-top:10px">Ultima Online · PvP</div></div>` },
];
(async () => {
  const b = await chromium.launch();
  for (const x of banners) {
    const p = await b.newPage({ viewport: { width: x.w, height: x.h } });
    await p.setContent(`<style>${css.replace('W', x.w + 'px').replace('H', x.h + 'px').replace('POS', x.pos).replace('SIZE', x.size)}</style>${x.html}`);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(root, 'img', 'promo', 'banner_' + x.name + (x.w < 100 ? '.png' : '.jpg')), quality: x.w < 100 ? undefined : 90, type: x.w < 100 ? 'png' : 'jpeg' });
    console.log('banner_' + x.name);
  }
  await b.close();
})();
