// Drives the scroll journey with a stubbed Mapbox style. See verification.md.
// Usage: node docs/seo/journey-check.mjs <screenshot-dir>  (site on localhost:3100, built with a placeholder token)
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==','base64');
const run = async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const out = process.argv[2] ?? './journey-shots';
  mkdirSync(out, { recursive: true });
  for (const [name, vp] of [['desk', {width:1440,height:900}], ['mob', {width:390,height:844}]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    const errs = [];
    p.on('console', m => { if (m.type()==='error') errs.push(m.text().slice(0,160)); });
    p.on('pageerror', e => errs.push('PAGEERR '+e.message.slice(0,200)));
    await p.route(/mapbox\.com/, async (route) => {
      const u = route.request().url();
      if (u.includes('/styles/v1/')) return route.fulfill({ json: { version: 8, sources: { s: { type:'raster', tiles:['https://api.mapbox.com/t/{z}/{x}/{y}.png'], tileSize:256 } }, layers: [{ id:'satellite', type:'raster', source:'s' }] } });
      if (u.includes('/t/')) return route.fulfill({ body: PNG, contentType: 'image/png' });
      return route.fulfill({ status: 204, body: '' });
    });
    // What is on screen before any script runs?
    const noJs = await b.newContext({ viewport: vp, javaScriptEnabled: false });
    const q = await noJs.newPage();
    await q.goto('http://localhost:3100/'); await q.screenshot({ path: `${out}/${name}-nojs-top.png` });
    await q.evaluate(() => window.scrollTo(0, innerHeight * 0.9)).catch(()=>{});
    await q.mouse.wheel(0, vp.height*0.9); await q.waitForTimeout(200); await q.screenshot({ path: `${out}/${name}-nojs-scrolled.png` });
    await noJs.close();

    await p.goto('http://localhost:3100/', { waitUntil: 'load' });
    await p.waitForTimeout(3000);
    const state = async (label) => {
      const s = await p.evaluate(() => {
        const track = [...document.querySelectorAll('main > div[aria-hidden]')].find(d => d.style.height);
        const canvas = document.querySelector('.mapboxgl-canvas');
        const vis = (sel, txt) => { const e=[...document.querySelectorAll(sel)].find(x=>x.textContent.includes(txt)); if(!e) return null; let o=1; for(let n=e;n;n=n.parentElement){o*=parseFloat(getComputedStyle(n).opacity)} return +o.toFixed(2); };
        return { scrollY: Math.round(scrollY), docH: document.documentElement.scrollHeight, trackH: track?.offsetHeight, vh: innerHeight, map: !!canvas, h1: vis('h1','done for you'), contact: vis('h2','Tell us your buy box'), offRail: vis('h2','Off Market'), whatTop: Math.round(document.querySelector('#what-heading').getBoundingClientRect().top) };
      });
      console.log(name, label, JSON.stringify(s));
      return s;
    };
    let s = await state('top');
    await p.screenshot({ path: `${out}/${name}-j-top.png` });
    const limit = s.trackH - s.vh;
    // Jump into the off-market chapter, let snap settle.
    await p.evaluate((y) => window.scrollTo(0, y), limit*0.33); await p.waitForTimeout(2500);
    s = await state('near 0.33 (expect snap to 0.34 => '+Math.round(limit*0.34)+')');
    await p.screenshot({ path: `${out}/${name}-j-off.png` });
    await p.evaluate((y) => window.scrollTo(0, y), limit*0.98); await p.waitForTimeout(2500);
    s = await state('near 0.98 (expect snap to end => '+Math.round(limit)+')');
    await p.screenshot({ path: `${out}/${name}-j-contact.png` });
    // Past the track: the content sheet should rise and stay put (no snap back).
    await p.evaluate((y) => window.scrollTo(0, y), limit + vp.height*0.6); await p.waitForTimeout(2500);
    s = await state('past track by 0.6vh (expect no snap => '+Math.round(limit+vp.height*0.6)+')');
    await p.screenshot({ path: `${out}/${name}-j-sheet.png` });
    await p.evaluate((y) => window.scrollTo(0, y), limit + vp.height*2.2); await p.waitForTimeout(2000);
    s = await state('deep in content');
    await p.screenshot({ path: `${out}/${name}-j-content.png` });
    // Nav "Get in touch" from the top should land on the contact rest (track end).
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(2000);
    await p.locator('nav button', { hasText: 'Get in touch' }).click(); await p.waitForTimeout(3000);
    s = await state('after Get in touch (expect '+Math.round(limit)+')');
    // Footer link on the contact screen navigates.
    await p.locator('nav[aria-label="More about Ten Ventra"] a', { hasText: 'FAQ' }).click();
    await p.waitForURL('**/faq', { timeout: 8000 }); console.log(name, 'contact-link nav ->', p.url());
    console.log(name, 'errors:', errs);
    await ctx.close();
  }
  await b.close();
};

await run();
