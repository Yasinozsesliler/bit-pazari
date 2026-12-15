// Bit Pazarı reklamı için kasmasız HD çekim: oyun saati durdurulur ve her karede tam 1/30 sn ilerletilir
// (zamanlayıcılar oyun saatine bağlı kuyrukta), sonra 5x piksel yoğunluğunda ekran görüntüsü alınır.
// Çekim kopyası: www/index.html'de oyun fonksiyonunun sonuna window.__BP (S, render, save, CAT, newItem, pgS, mzCands, val) eklenmiş hâli.
// Çalıştırma: CHROME=... node tools/reklam/hd-yakala2.mjs <çıktı> [sahneler]   (önce: npx serve <çekim-kopyası> -s -l 8091)
import { mkdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire('/home/claude/work/oyun/package.json');
const puppeteer = require('puppeteer-core');
const [OUT, SADECE = 'mezat,pazarlik,inceleme,menu'] = process.argv.slice(2);
const hedef = SADECE.split(',');
const URL = 'http://localhost:8091/';
mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SAAT = () => {
  const oP = performance.now.bind(performance), oD = Date.now, oSI = window.setInterval.bind(window), oRAF = window.requestAnimationFrame.bind(window);
  let durdu = false, vb = oP(), rb = oP();
  const v = () => (durdu ? vb : vb + (oP() - rb));
  const d0 = oD() - oP();
  window.__dondur = () => { vb = v(); durdu = true; };
  window.__coz = () => { rb = oP(); durdu = false; };
  // CSS animasyonları da (yorum kayması, kalpler, damga) oyun saatiyle birlikte kare kare ilerletilir
  window.__ilerle = (ms) => new Promise((res) => {
    vb += ms; kos();
    for (const an of document.getAnimations()) { try { if (!an.__k) { an.__k = 1; const tg = an.effect && an.effect.target; const r = tg && tg.getBoundingClientRect ? tg.getBoundingClientRect() : null; if (r && r.width > 300 && r.height > 500) an.finish(); else an.pause(); } else if (an.playState !== 'finished') { an.currentTime = (an.currentTime || 0) + ms; } } catch (e) {} }
    oRAF(() => oRAF(() => { for (const an of document.getAnimations()) { try { if (!an.__k) { an.__k = 1; const tg = an.effect && an.effect.target; const r = tg && tg.getBoundingClientRect ? tg.getBoundingClientRect() : null; if (r && r.width > 300 && r.height > 500) an.finish(); else an.pause(); } } catch (e) {} } res(); }));
  });
  performance.now = v; Date.now = () => Math.round(d0 + v());
  const q = []; let no = 1;
  const kos = () => { const t = v(); for (const x of q.filter((x) => x.due <= t)) { if (x.tekrar) x.due += Math.max(1, x.ms); else q.splice(q.indexOf(x), 1); try { x.fn(...x.a); } catch (e) { console.error(e); } } };
  window.setTimeout = (fn, ms = 0, ...a) => { const i = no++; q.push({ i, due: v() + (+ms || 0), ms: +ms || 0, fn: typeof fn === 'function' ? fn : () => {}, a }); return i; };
  window.setInterval = (fn, ms = 0, ...a) => { const i = no++; q.push({ i, due: v() + (+ms || 0), ms: +ms || 0, fn, a, tekrar: true }); return i; };
  window.clearTimeout = window.clearInterval = (i) => { const k = q.findIndex((x) => x.i === i); if (k >= 0) q.splice(k, 1); };
  oSI(kos, 4);
  window.requestAnimationFrame = (cb) => oRAF(() => cb(v()));
};
const browser = await puppeteer.launch({ executablePath: process.env.CHROME, headless: true, args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let page, cdp;
const ac = async () => {
  if (page) await page.close();
  page = await browser.newPage();
  await page.setViewport({ width: 432, height: 768, deviceScaleFactor: +(process.env.DPR || 5), isMobile: true, hasTouch: true });
  await page.evaluateOnNewDocument(SAAT);
  // aynı tohum → iki çekimde aynı açılış fiyatı ve teklif sırası (mezat ve satış sahneleri birbirini tutsun)
  if (process.env.TOHUM) await page.evaluateOnNewDocument((sd) => { let a = sd >>> 0; Math.random = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }, +process.env.TOHUM);
  await page.evaluateOnNewDocument(() => { if (!sessionStorage.getItem('x')) { sessionStorage.setItem('x', 1); localStorage.clear(); } localStorage.setItem('bitpazari.lang', 'tr'); });
  page.on('pageerror', (e) => console.log('sayfa hatası:', e.message.slice(0, 140)));
  await page.goto(URL, { waitUntil: 'load', timeout: 90000 }); await sleep(2500);
  cdp = await page.createCDPSession(); await cdp.send('Animation.enable');
  // telefon kaplaması her yeniden çizimde 0,2 sn'lik solmayla yeniden doğuyor; çekimde bu tek karelik titremeyi kapat
  await page.addStyleTag({ content: '#phone{animation:none!important}' });
};
const tik = (act, onEk = false) => page.evaluate((act, onEk) => { const e = [...document.querySelectorAll('[data-act]')].find((e) => e.getBoundingClientRect().width > 0 && (onEk ? e.dataset.act.startsWith(act) : e.dataset.act === act)); if (!e) return false; e.click(); return true; }, act, onEk);
const kayit = async (ad, sure, plan = []) => {
  const dir = `${OUT}/${ad}`; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  await page.evaluate(() => window.__dondur());
  let pi = 0; const n = Math.round(sure * 30);
  for (let i = 0; i < n; i++) {
    const t = i / 30;
    while (pi < plan.length && plan[pi][0] <= t + 1e-6) await plan[pi++][1]();
    await page.evaluate(() => window.__ilerle(1000 / 30));
    await page.screenshot({ path: `${dir}/${String(i + 1).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 });
  }
  await page.evaluate(() => { window.__coz(); for (const an of document.getAnimations()) { try { an.__k = 0; an.play(); } catch (e) {} } });
  console.log('✓', ad, n);
};
const yeniOyun = async () => { await ac(); await tik('menuNew'); await sleep(500); await tik('nm:', true); await sleep(200); await tik('nameGo'); await sleep(1500); await tik('intro'); await sleep(800); if (await tik('y4:zor:', true)) await sleep(800); };
const KURNAZ = { id: 'rk1', kind: 'seller', type: 'kurnaz', tag: 'Kurnaz', name: 'Cevdet Dayı', seed: 4242,
  item: { id: 'rkit1', k: 'gramofon', n: 'Borulu Gramofon', i: '📯', cond: 4, fake: true, appear: 3800, worth: 900, paid: 0, known: { insp: false, lo: 0, hi: 0, suspect: false, expert: false }, story: null, isNew: true, rar: 2 },
  ask: 3400, minAccept: 2100, patience: 2, maxPat: 2, line: 'Bak usta, bu gramofon Pera’dan çıkma, tek sahibinden! 3.400 ₺, kaçırma bence.', done: false, trzK: 'seller:3400:0:0', hist: [], fz: 1.05 };
const durumKur = (phase, kurnaz) => page.evaluate((phase, K) => { const B = window.__BP, S = B.S;
  S.zor = S.zor || 'normal';
  Object.assign(S, { day: 17, money: 48650, lv: 9, xp: 300, rep: 72, phase, intro: true });
  S.ach = S.ach || {}; (B.ACH || []).forEach((a) => { S.ach[a[0]] = 1; });
  const pg = B.pgS(); pg.f = 2480; pg.live = 0;
  const mk = (k, o) => { const c = B.CAT.find((x) => x.k === k); const it = B.newItem(c, o); it.paid = Math.round(B.val(it) * 0.3); it.known = { insp: true, lo: 0, hi: 0, suspect: false, expert: true }; return it; };
  S.inv = [mk('gramofon', { cond: 5, rar: 3, fake: false }), mk('cepsaati', { cond: 5, rar: 2, fake: false }), mk('semaver', { cond: 4, rar: 2, fake: false })];
  S.tips = new Proxy({}, { get: () => 1 });
  if (K) S.cust = K;
  B.save(); B.render(); document.querySelectorAll('.toast,.achpop').forEach((e) => e.remove()); const z = document.querySelector('[data-act^="y4:zor:"]'); if (z) z.click(); }, phase, kurnaz ?? null);
if (hedef.includes('mezat')) {
  await yeniOyun(); await durumKur('dayEnd');
  await tik('phone'); await sleep(900); await tik('phApp:gram'); await sleep(1200); await tik('pgLive'); await sleep(900);
  const TAVAN = +(process.env.TAVAN || 0);
  const plan = [[0.5, () => tik('pgLSel:', true)], [1.3, () => tik('pgLStart')], [1.4, () => page.evaluate((T) => { const z = window.__BP.MZ; if (T && z && z.bd) z.bd.forEach((b) => { b.max = Math.min(b.max, T); }); }, TAVAN)], [2.6, () => tik('mzHype')]];
  const SURE = +(process.env.SURE || 24);
  for (let t = +(process.env.CAGRI || 6); t < SURE; t += 0.7) plan.push([t, () => tik('mzCall')]);
  await kayit('mezat', SURE, plan);
  await page.screenshot({ path: `${OUT}/mezat-son.jpg`, type: 'jpeg', quality: 92 });
}
if (hedef.includes('satis')) {
  // Çekiç anı: teklifler gerçek zamanda tavana yaklaşınca teklifçiler çekilir, üç çağrıyla "Satıldı!"
  await yeniOyun(); await durumKur('dayEnd');
  await tik('phone'); await sleep(900); await tik('phApp:gram'); await sleep(1200); await tik('pgLive'); await sleep(900);
  await tik('pgLSel:', true); await sleep(300); await tik('pgLStart'); await sleep(600); await tik('mzHype');
  await sleep(+(process.env.BEKLE || 9000));
  await kayit('satis', 4.6, [[0.2, () => page.evaluate(() => { const z = window.__BP.MZ; z.bd.forEach((b) => { b.max = 0; b.out = true; }); })], [0.5, () => tik('mzCall')], [1.3, () => tik('mzCall')], [2.1, () => tik('mzCall')]]);
  await page.screenshot({ path: `${OUT}/satis-son.jpg`, type: 'jpeg', quality: 92 });
}
if (hedef.includes('harita')) {
  await yeniOyun(); await durumKur('dayEnd');
  await tik('phone'); await sleep(900);
  await kayit('harita', 3.4, [[0.2, () => tik('phApp:harita')], [1.3, () => tik('mapSel:kapali')], [2.3, () => tik('mapSel:galata')]]);
}
if (hedef.includes('pazarlik')) {
  await yeniOyun(); await durumKur('shop', KURNAZ);
  await kayit('pazarlik', 3.2, [[1.3, () => tik('trz:', true)], [2.6, () => tik('offer')]]);
}
if (hedef.includes('inceleme')) {
  await yeniOyun(); await durumKur('shop', KURNAZ);
  await kayit('inceleme', 4.3, [[0.2, () => tik('inspect')], [1.6, () => tik('vright')], [2.8, () => tik('xt:uv')], [4.3, () => tik('vback')], [5.4, () => tik('xt:mag')]]);
}
if (hedef.includes('menu')) {
  await ac();
  await kayit('menu', 3.5);
}
await browser.close();
