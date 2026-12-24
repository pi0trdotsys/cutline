#!/usr/bin/env node
// Project storage tests in a real browser: two tabs, hiding, closing, opening and deleting. Also the start screen and the library header.
// Dependency-free: drives an installed Chrome/Chromium over the DevTools protocol. Needs Node 22+.
// Usage: node scripts/test-projects.mjs   (run from the repo root; CHROME_BIN=/path/to/chrome if it is not found)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const assert = (ok, msg) => { if (!ok) throw new Error(msg); };

// ---------- static server (no service worker: every test loads the current files) ----------
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const name = new URL(req.url, 'http://x').pathname.slice(1) || 'index.html';
  if (name === 'blank') { res.writeHead(200, { 'Content-Type': 'text/html' }); res.end('<title>blank</title>'); return; }
  if (name === 'sw.js' || !/^[\w.-]+$/.test(name) || !fs.existsSync(name)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(name)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  res.end(fs.readFileSync(name));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;

// ---------- browser ----------
const bin = [process.env.CHROME_BIN, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && fs.existsSync(p));
if (!bin) { console.error('Chrome not found, set CHROME_BIN'); process.exit(1); }
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cutline-test-'));
const chrome = spawn(bin, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check',
  '--disable-background-networking', '--disable-gpu', ...(process.env.CI ? ['--no-sandbox'] : []), 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise((res, rej) => {
  let out = '';
  chrome.stderr.on('data', (d) => { out += d; const m = /DevTools listening on (ws:\S+)/.exec(out); if (m) res(m[1]); });
  chrome.on('exit', () => rej(new Error(`Chrome exited:\n${out}`)));
  setTimeout(() => rej(new Error(`Chrome did not start:\n${out}`)), 30000);
});
const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0;
const waiting = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && waiting.has(m.id)) { const w = waiting.get(m.id); waiting.delete(m.id); if (m.error) w.rej(new Error(m.error.message)); else w.res(m.result); }
};
const send = (method, params = {}, sessionId) => new Promise((res, rej) => { const id = ++seq; waiting.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params, sessionId })); });

// Runs in every page: database helpers and a way to hide the tab. No tab has the focus unless a test says so.
const HELPERS = `
Document.prototype.hasFocus = () => false;
window.T = {
  async db(fn) {
    const db = await new Promise((res, rej) => { const r = indexedDB.open('cutline', 1); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const t = db.transaction(['projects', 'blobs']), rq = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    try { return await fn(t.objectStore('projects'), t.objectStore('blobs'), rq); } finally { db.close(); }
  },
  list: () => T.db(async (p, b, rq) => { const all = await rq(p.getAll()), keys = await rq(b.getAllKeys());
    return all.map((x) => ({ id: x.id, name: x.name, clips: x.clips.length, media: x.media.length, files: keys.filter((k) => k.startsWith(x.id + '/')).length, updated: x.updated })); }),
  async get(id) { return (await T.list()).find((x) => x.id === id) || null; },
  see(hidden) { Object.defineProperty(document, 'hidden', { value: hidden, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); if (!hidden) window.dispatchEvent(new Event('focus')); },
  add: () => __cutline.opAppend(__cutline.media.find((m) => m.type === 'gen')),
  png: (name) => new Promise((res) => { const c = document.createElement('canvas'); c.width = c.height = 8; c.getContext('2d').fillRect(0, 0, 8, 8); c.toBlob((b) => res(new File([b], name, { type: 'image/png' })), 'image/png'); }),
  // image decoding waits until T.go() is called, so a test can act while a project is being opened
  hold() { const real = HTMLImageElement.prototype.decode; let go; const gate = new Promise((r) => { go = r; }); T.held = 0; T.go = go;
    HTMLImageElement.prototype.decode = async function () { T.held++; await gate; return real.call(this); }; },
  async until(fn, what) { for (let i = 0; i < 200; i++) { if (await fn()) return; await new Promise((r) => setTimeout(r, 50)); } throw new Error('timeout: ' + what); },
  remove: async (id) => { document.querySelector('#bProj').click(); const q = '#mbox [data-d="' + id + '"]'; await T.until(() => document.querySelector(q), 'project list');
    document.querySelector(q).click(); document.querySelector(q).click(); },
  // a .cutline file with one picture; broken: valid header, no media list
  async file(broken) { const pic = await T.png('picture.png'), meta = { fmt: 'cutline', v: 1, name: 'From file', clips: [], markers: [], media: [{ id: 'i1', name: 'picture.png', type: 'image', duration: 5, w: 8, h: 8, mime: 'image/png', off: 0, size: pic.size }] };
    if (broken) delete meta.media;
    const hdr = new TextEncoder().encode(JSON.stringify(meta)), head = new Uint8Array(12 + hdr.length); head.set(new TextEncoder().encode('CUTLINE1')); new DataView(head.buffer).setUint32(8, hdr.length, true); head.set(hdr, 12);
    return new File([head, pic], 'x.cutline'); },
};`;

class Tab {
  static async open(ctx, url = '/?lang=en') {
    const tab = new Tab();
    tab.targetId = (await send('Target.createTarget', { url: 'about:blank', browserContextId: ctx })).targetId;
    tab.session = (await send('Target.attachToTarget', { targetId: tab.targetId, flatten: true })).sessionId;
    await send('Page.enable', {}, tab.session);
    await send('Page.addScriptToEvaluateOnNewDocument', { source: HELPERS }, tab.session);
    await tab.go(url);
    if (url !== '/blank') await tab.run(`T.until(() => window.__cutline && document.querySelector('#stat').textContent.startsWith('Saved'), 'start')`);
    return tab;
  }
  async go(url) {
    await send('Page.navigate', { url: ORIGIN + url }, this.session);
    for (let i = 0; i < 200; i++) { if (await this.run(`document.readyState === 'complete' && location.href.startsWith(${JSON.stringify(ORIGIN + url)})`).catch(() => false)) return; await sleep(50); }
    throw new Error(`page did not load: ${url}`);
  }
  async run(expression) {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, this.session);
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  }
  close() { return send('Target.closeTarget', { targetId: this.targetId }); }
}

// ---------- tests ----------
const tests = [];
const test = (name, fn) => tests.push([name, fn]);
const SETTLE = 1200; // longer than the 700 ms autosave delay

test('hiding an old tab keeps the newer version saved in another tab', async (ctx) => {
  const old = await Tab.open(ctx), cur = await Tab.open(ctx), id = await cur.run('__cutline.S.pid');
  assert(id === await old.run('__cutline.S.pid'), 'both tabs should show the same project');
  await cur.run('T.add(); __cutline.saveNow()');
  const want = (await cur.run(`T.get('${id}')`)).clips;
  await old.run('T.see(true)'); await sleep(SETTLE);
  const all = await cur.run('T.list()');
  assert(all.find((p) => p.id === id).clips === want, `expected ${want} clips, got ${all.find((p) => p.id === id).clips}`);
  assert(all.length === 1, `an unchanged tab should not create projects, got ${all.length}`);
});

test('closing an old tab keeps the newer version', async (ctx) => {
  const old = await Tab.open(ctx), cur = await Tab.open(ctx), id = await cur.run('__cutline.S.pid');
  await cur.run('T.add(); __cutline.saveNow()');
  const want = (await cur.run(`T.get('${id}')`)).clips;
  await old.go('/blank'); await sleep(SETTLE);
  assert((await cur.run(`T.get('${id}')`)).clips === want, 'the closed tab overwrote the project');
});

test('changes made in two tabs are both kept, with files', async (ctx) => {
  const a = await Tab.open(ctx);
  await a.run(`T.png('one.png').then((f) => __cutline.importFiles([f])).then(() => __cutline.saveNow())`);
  const b = await Tab.open(ctx), id = await a.run('__cutline.S.pid');
  await b.run('T.add(); T.add(); __cutline.saveNow()');
  await a.run('T.add(); __cutline.saveNow()'); await sleep(SETTLE);
  const all = await b.run('T.list()'), orig = all.find((p) => p.id === id), copy = all.find((p) => p.id !== id);
  assert(all.length === 2 && copy, `expected the project and its copy, got ${JSON.stringify(all)}`);
  assert(orig.clips === copy.clips + 1, `both versions should survive: ${orig.clips} and ${copy.clips} clips`);
  assert(orig.files === 1 && copy.files === 1, `both versions need their file: ${orig.files} and ${copy.files}`);
  assert(await a.run('__cutline.S.pid') === copy.id, 'the tab should go on with its copy');
  await a.run('T.add(); __cutline.saveNow()');
  assert((await b.run('T.list()')).length === 2, 'the next save should update the copy, not create another one');
});

test('an old tab without changes loads the newer version when it is shown again', async (ctx) => {
  const old = await Tab.open(ctx), cur = await Tab.open(ctx);
  await old.run('T.see(true)');
  await cur.run('T.add(); __cutline.saveNow()');
  const want = await cur.run('__cutline.S.clips.length');
  await old.run('T.see(false)');
  await old.run(`T.until(() => __cutline.S.clips.length === ${want}, 'newer version')`);
  // the other tab may finish saving after this one was shown
  await old.run('document.hasFocus = () => true');
  await cur.run('T.add(); __cutline.saveNow()');
  await old.run(`T.until(() => __cutline.S.clips.length === ${want + 1}, 'version saved a moment later')`);
});

test('typed text and zoom are saved when the tab is hidden', async (ctx) => {
  const t = await Tab.open(ctx), id = await t.run('__cutline.S.pid');
  // the same object changes the way a text field changes it: without a save being scheduled
  await t.run(`__cutline.S.clips.find((c) => c.text).text = 'typed'; document.querySelector('#zIn').click(); T.see(true)`); await sleep(SETTLE);
  const p = await t.run(`T.db((p, b, rq) => rq(p.get('${id}')))`);
  assert(p.clips.some((c) => c.text === 'typed'), 'typed text was not saved');
  const pps = await t.run(`document.querySelector('#zIn').click(); T.see(true); __cutline.S.pps`); await sleep(SETTLE);
  const q = await t.run(`T.db((p, b, rq) => rq(p.get('${id}')))`);
  assert(q.pps === pps, 'zoom was not saved');
  assert(q.updated === p.updated, 'zoom alone should not count as a new version of the project');
});

for (const [how, start] of [['a saved project', (id) => `__cutline.openProject('${id}')`], ['a project file', () => 'T.file().then((f) => __cutline.openProjectFile(f))']]) {
  test(`hiding the tab while ${how} is being opened keeps the previous project`, async (ctx) => {
    const t = await Tab.open(ctx);
    await t.run(`T.png('one.png').then((f) => __cutline.importFiles([f])).then(() => __cutline.saveNow())`);
    const other = await t.run('__cutline.S.pid');
    await t.run('__cutline.newProject()');
    await t.run(`T.add(); T.png('two.png').then((f) => __cutline.importFiles([f])).then(() => __cutline.saveNow())`);
    const id = await t.run('__cutline.S.pid'), before = await t.run(`T.get('${id}')`);
    await t.run(`T.hold(); window.opened = ${start(other)}; T.until(() => T.held, 'opening')`);
    await t.run('T.see(true)'); await sleep(SETTLE);
    await t.run('T.go(); window.opened'); await sleep(SETTLE);
    const after = await t.run(`T.get('${id}')`);
    assert(after && after.clips === before.clips && after.media === before.media, `project damaged: ${JSON.stringify(before)} -> ${JSON.stringify(after)}`);
    assert(await t.run('__cutline.S.pid') !== id, 'the other project should be open now');
  });
}

test('edits made while another project is loading are saved', async (ctx) => {
  const t = await Tab.open(ctx);
  await t.run(`T.png('one.png').then((f) => __cutline.importFiles([f])).then(() => __cutline.saveNow())`);
  const other = await t.run('__cutline.S.pid');
  await t.run('__cutline.newProject()'); await t.run('T.add(); __cutline.saveNow()');
  const id = await t.run('__cutline.S.pid'), before = await t.run(`T.get('${id}')`);
  await t.run(`T.hold(); window.opened = __cutline.openProject('${other}'); T.until(() => T.held, 'opening')`);
  await t.run(`if (__cutline.S.pid === '${id}') T.add(); T.go(); window.opened`);
  const after = await t.run(`T.get('${id}')`);
  assert(after.clips === before.clips + 1, `expected ${before.clips + 1} clips, got ${after.clips}`);
});

test('a damaged project file does not touch the open project', async (ctx) => {
  const t = await Tab.open(ctx), id = await t.run('__cutline.S.pid'), before = await t.run(`T.get('${id}')`);
  await t.run('T.file(true).then((f) => __cutline.openProjectFile(f))');
  assert(await t.run('__cutline.S.clips.length') === before.clips, 'the open project disappeared from the screen');
  await t.run('T.see(true)'); await sleep(SETTLE);
  const after = await t.run(`T.get('${id}')`);
  assert(after && after.clips === before.clips && after.media === before.media, `project damaged: ${JSON.stringify(after)}`);
});

test('a project that could not be saved is not closed without asking', async (ctx) => {
  const t = await Tab.open(ctx), id = await t.run('__cutline.S.pid');
  await t.run(`IDBObjectStore.prototype.put = () => { throw new DOMException('full', 'QuotaExceededError'); }; window.asked = 0; window.confirm = () => { window.asked++; return false; }; T.add()`);
  const clips = await t.run('__cutline.S.clips.length');
  await t.run('__cutline.newProject()');
  assert(await t.run('window.asked') === 1, 'no question before closing');
  assert(await t.run('__cutline.S.pid') === id && await t.run('__cutline.S.clips.length') === clips, 'unsaved changes were dropped');
});

test('a deleted open project does not come back', async (ctx) => {
  const t = await Tab.open(ctx);
  await t.run(`T.png('one.png').then((f) => __cutline.importFiles([f])).then(() => __cutline.saveNow())`);
  const id = await t.run('__cutline.S.pid');
  await t.run(`T.add(); T.remove('${id}').then(() => T.until(() => __cutline.S.pid && __cutline.S.pid !== '${id}', 'new project'))`); await sleep(SETTLE);
  assert(await t.run(`T.get('${id}')`) === null, 'the deleted project is back');
  assert(!(await t.run(`T.db(async (p, b, rq) => (await rq(b.getAllKeys())).some((k) => k.startsWith('${id}/')))`)), 'files of the deleted project are still there');
});

test('a project deleted in one tab stays deleted when the other tab is hidden, and new edits there keep its files', async (ctx) => {
  const a = await Tab.open(ctx);
  await a.run(`T.png('one.png').then((f) => __cutline.importFiles([f])).then(() => __cutline.saveNow())`);
  const b = await Tab.open(ctx), id = await a.run('__cutline.S.pid');
  await b.run(`T.remove('${id}').then(() => T.until(() => __cutline.S.pid && __cutline.S.pid !== '${id}', 'new project'))`); await sleep(SETTLE);
  await a.run('T.see(true)'); await sleep(SETTLE);
  assert(await b.run(`T.get('${id}')`) === null, 'the hidden tab brought the project back');
  await a.run('T.see(false); T.add(); __cutline.saveNow()');
  const p = await b.run('T.list()').then((l) => l.find((x) => x.media === 5));
  assert(p && p.files === 1, `edited project should be saved with its file, got ${JSON.stringify(p)}`);
});

for (const lang of ['pl', 'en']) {
  test(`the media counter does not cover the library tabs (${lang})`, async (ctx) => {
    const t = await Tab.open(ctx, '/blank');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }, t.session);
    await t.go(`/?lang=${lang}`);
    await t.run(`T.until(() => document.querySelector('#mcount')?.textContent, 'media counter')`);
    const hit = await t.run(`(() => { const c = document.querySelector('#mcount').getBoundingClientRect();
      return [...document.querySelectorAll('#browser .tabs button, #bbar > :not(#mcount)')].filter((e) => { const r = e.getBoundingClientRect(); return r.left < c.right && r.right > c.left && r.top < c.bottom && r.bottom > c.top; }).map((e) => e.id || e.className); })()`);
    assert(hit.length === 0, `the counter overlaps: ${hit.join(', ')}`);
  });
}

// Notes when the start screen appears, and what its own CSS says about its length.
const START = `window.starts = [];
new MutationObserver(() => { const s = document.querySelector('#splash.on'); if (s && !window.starts.length) window.starts.push(Math.max(...s.getAnimations({ subtree: true }).map((a) => a.effect.getComputedTiming().endTime))); })
  .observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });`;
async function startTab(ctx, features = []) {
  const t = await Tab.open(ctx, '/blank');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: START }, t.session);
  await send('Emulation.setEmulatedMedia', { features }, t.session);
  await t.go('/?lang=en');
  return t;
}

test('the start screen is shown once per tab, for 0.9 s', async (ctx) => {
  const t = await startTab(ctx);
  assert(JSON.stringify(await t.run('window.starts')) === '[900]', `expected one start screen of 900 ms, got ${JSON.stringify(await t.run('window.starts'))}`);
  await t.run(`T.until(() => !document.querySelector('#splash'), 'start screen removed')`);
  await t.go('/?lang=pl');
  assert((await t.run('window.starts.length')) === 0 && !(await t.run(`!!document.querySelector('#splash')`)), 'the start screen came back after a reload');
});

test('the start screen goes away on its own when scripts fail', async (ctx) => {
  const t = await startTab(ctx);
  // the same markup without its script: only the CSS is left to hide it
  await t.run(`fetch('index.html').then((r) => r.text()).then((h) => { document.querySelector('#splash')?.remove(); const s = new DOMParser().parseFromString(h, 'text/html').querySelector('#splash'); s.classList.add('on'); document.body.append(s); })`);
  assert(await t.run(`document.elementFromPoint(innerWidth / 2, innerHeight / 2).closest('#splash') !== null`), 'the start screen should cover the page at first');
  await t.run(`document.querySelector('#splash').getAnimations({ subtree: true }).forEach((a) => a.finish())`);
  assert(await t.run(`document.elementFromPoint(innerWidth / 2, innerHeight / 2).closest('#splash') === null && getComputedStyle(document.querySelector('#splash')).visibility === 'hidden'`), 'the start screen still covers the page');
});

test('the start screen closes on a click or a key', async (ctx) => {
  for (const how of [`document.querySelector('#splash').click()`, `dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }))`]) {
    const t = await Tab.open(ctx, '/blank');
    // stop the clock of the start screen, so that only the click or the key can close it
    await send('Page.addScriptToEvaluateOnNewDocument', { source: `addEventListener('animationstart', () => document.querySelector('#splash')?.getAnimations({ subtree: true }).forEach((a) => a.pause()), true);` }, t.session);
    await t.go('/?lang=en');
    await t.run(`T.until(() => window.__cutline && document.querySelector('#splash')?.getAnimations().every((a) => a.playState === 'paused'), 'paused start screen')`);
    await t.run(how);
    assert(!(await t.run(`!!document.querySelector('#splash')`)), `still there after ${how}`);
  }
});

test('no start screen with reduced motion', async (ctx) => {
  const t = await startTab(ctx, [{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  assert((await t.run('window.starts.length')) === 0 && !(await t.run(`!!document.querySelector('#splash')`)), 'the start screen was shown');
});

// ---------- run ----------
let failed = 0;
const only = process.argv[2];
for (const [name, fn] of tests) {
  if (only && !name.includes(only)) continue;
  const ctx = (await send('Target.createBrowserContext')).browserContextId;
  try { await Promise.race([fn(ctx), sleep(90000).then(() => { throw new Error('timeout'); })]); console.log(`ok   ${name}`); } catch (e) { failed++; console.log(`FAIL ${name}\n     ${e.message.split('\n')[0]}`); }
  await send('Target.disposeBrowserContext', { browserContextId: ctx }).catch(() => {});
}
chrome.removeAllListeners('exit');
await Promise.race([send('Browser.close').catch(() => {}), sleep(3000)]);
chrome.kill();
server.close();
try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* the system cleans its temp folder */ }
console.log(failed ? `${failed} of ${tests.length} tests failed` : 'All browser tests passed.');
process.exit(failed ? 1 : 0);
