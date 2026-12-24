#!/usr/bin/env node
// Dependency-free sanity checks for the Cutline static PWA (no build step).
// Usage: node scripts/check-pwa.mjs   (run from the repo root)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const errors = [];
const fail = (msg) => errors.push(msg);
const exists = (p) => fs.existsSync(p) && fs.statSync(p).isFile();
const read = (p) => fs.readFileSync(p, 'utf8');
const isLocal = (u) => u && !/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(u);
const clean = (u) => decodeURIComponent(u.split('#')[0].split('?')[0]);

// 1. manifest.webmanifest: valid JSON, required PWA fields, icons exist
let manifest = null;
try {
  manifest = JSON.parse(read('manifest.webmanifest'));
} catch (e) {
  fail(`manifest.webmanifest is not valid JSON: ${e.message}`);
}
if (manifest) {
  for (const k of ['name', 'short_name', 'start_url', 'display', 'icons']) {
    if (!manifest[k]) fail(`manifest.webmanifest: missing required field "${k}"`);
  }
  if (!['standalone', 'fullscreen', 'minimal-ui', 'browser'].includes(manifest.display)) {
    fail(`manifest.webmanifest: unexpected display "${manifest.display}"`);
  }
  const icons = Array.isArray(manifest.icons) ? manifest.icons : [];
  const sizes = icons.flatMap((i) => String(i.sizes || '').split(/\s+/));
  for (const need of ['192x192', '512x512']) {
    if (!sizes.includes(need)) fail(`manifest.webmanifest: no icon with size ${need}`);
  }
  for (const i of icons) {
    if (!i.src || !i.type) fail(`manifest.webmanifest: icon needs src and type: ${JSON.stringify(i)}`);
    else if (isLocal(i.src) && !exists(clean(i.src))) fail(`manifest.webmanifest: icon file missing: ${i.src}`);
  }
  if (isLocal(manifest.start_url) && !exists(clean(manifest.start_url))) {
    fail(`manifest.webmanifest: start_url target missing: ${manifest.start_url}`);
  }
}

// 2. Syntax of JS files (parse only, nothing is executed)
const parse = (code, name) => {
  try {
    new vm.Script(code, { filename: name });
  } catch (e) {
    fail(`syntax error in ${name}: ${e.message}`);
  }
};
for (const f of ['sw.js', 'mp4-muxer.js']) {
  if (!exists(f)) fail(`${f} is missing`);
  else parse(read(f), f);
}

// 3. index.html: inline scripts parse, ids are unique, local references exist
const html = read('index.html');
// Split the document into <script> blocks and the remaining markup with plain
// string scanning (no HTML-stripping regexps).
const scripts = [];
let markup = '';
{
  const lower = html.toLowerCase();
  let pos = 0;
  for (;;) {
    const open = lower.indexOf('<script', pos);
    if (open < 0) break;
    const openEnd = lower.indexOf('>', open);
    const close = lower.indexOf('</script', openEnd);
    if (openEnd < 0 || close < 0) {
      fail('index.html: unterminated <script> element');
      break;
    }
    markup += html.slice(pos, open);
    scripts.push({ attrs: html.slice(open + 7, openEnd), code: html.slice(openEnd + 1, close) });
    pos = lower.indexOf('>', close) + 1;
  }
  markup += html.slice(pos);
}
let n = 0;
for (const { attrs, code } of scripts) {
  const src = /\bsrc\s*=\s*["']([^"']+)["']/i.exec(attrs);
  if (src) {
    if (isLocal(src[1]) && !exists(clean(src[1]))) fail(`index.html: script src missing: ${src[1]}`);
    continue;
  }
  if (/type\s*=\s*["']module["']/i.test(attrs)) continue;
  n += 1;
  parse(code, `index.html inline script #${n}`);
}
const ids = new Map();
for (const m of markup.matchAll(/\sid\s*=\s*["']([^"']+)["']/gi)) {
  ids.set(m[1], (ids.get(m[1]) || 0) + 1);
}
for (const [id, c] of ids) if (c > 1) fail(`index.html: duplicate id "${id}" (${c}x)`);

for (const m of markup.matchAll(/<(link|img|source|video|audio|iframe)\b[^>]*?\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)) {
  if (isLocal(m[2]) && !exists(clean(m[2]))) fail(`index.html: <${m[1]}> references missing file: ${m[2]}`);
}
for (const m of markup.matchAll(/<a\b[^>]*?\bhref\s*=\s*["']([^"']+)["']/gi)) {
  if (isLocal(m[1]) && clean(m[1]) && !fs.existsSync(clean(m[1]))) fail(`index.html: link target missing: ${m[1]}`);
}
if (!/<meta[^>]+name=["']viewport["']/i.test(html)) fail('index.html: missing viewport meta tag');
if (!/<title>[^<]+<\/title>/i.test(html)) fail('index.html: missing <title>');
if (!/<link[^>]+rel=["']manifest["']/i.test(html)) fail('index.html: missing manifest link');

// 4. Service worker: precache list files exist and cover the manifest
const sw = read('sw.js');
const list = /\bFILES\s*=\s*\[([\s\S]*?)\]/.exec(sw);
if (!list) {
  fail('sw.js: could not find the precache list (const FILES = [...])');
} else {
  const files = [...list[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]);
  if (!files.length) fail('sw.js: precache list is empty');
  for (const f of files) {
    const p = f === './' ? 'index.html' : clean(f);
    if (!exists(p)) fail(`sw.js: precached file does not exist: ${f}`);
  }
  const have = new Set(files.map((f) => (f === './' ? 'index.html' : path.posix.normalize(clean(f)))));
  const need = ['index.html', 'manifest.webmanifest', ...(manifest?.icons || []).map((i) => clean(i.src))];
  for (const f of need) if (!have.has(path.posix.normalize(f))) fail(`sw.js: ${f} is not in the precache list`);
}
if (!/CACHE\s*=\s*['"][^'"]+['"]/.test(sw)) fail('sw.js: CACHE name constant not found');

// 5. Activation removes only this app's old caches: other apps on the same origin keep theirs
{
  const own = /CACHE\s*=\s*['"]([^'"]+)['"]/.exec(sw)?.[1];
  const on = {};
  const waits = [];
  const keys = new Set(['cutline-v1', own, 'phonk-studio-v2']);
  vm.runInNewContext(sw, {
    self: { addEventListener: (type, fn) => { on[type] = fn; }, clients: { claim: async () => {} } },
    caches: { keys: async () => [...keys], delete: async (k) => keys.delete(k) },
  });
  on.activate({ waitUntil: (p) => waits.push(p) });
  await Promise.all(waits);
  if (keys.has('cutline-v1')) fail('sw.js: activation keeps an old cache of this app');
  if (!keys.has(own)) fail('sw.js: activation deletes the current cache');
  if (!keys.has('phonk-studio-v2')) fail('sw.js: activation deletes the cache of another app on the same origin');
}

if (errors.length) {
  console.error(`PWA checks failed (${errors.length}):`);
  for (const e of errors) console.error(` - ${e}`);
  process.exit(1);
}
console.log('PWA checks passed: manifest, icons, JS syntax, HTML references, service worker precache.');
