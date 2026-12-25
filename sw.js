'use strict';
/* sw.js: simpan semua fail supaya game boleh dimainkan tanpa internet.
   Kod dan halaman: ambil dari internet dulu, guna simpanan bila luar talian. Bunyi, fon, ikon dan Three.js: guna simpanan dulu. */
const VERSI = 'jomrepair-14174ce6';
const FAIL = [
 "./",
 "bunyi/besar.mp3",
 "bunyi/dua.mp3",
 "bunyi/kecil.mp3",
 "bunyi/kembar.mp3",
 "bunyi/laju.mp3",
 "bunyi/skuter.mp3",
 "bunyi/sport.mp3",
 "fon/barlow-condensed-latin-700-normal.woff2",
 "fon/barlow-condensed-latin-900-normal.woff2",
 "fon/barlow-latin-500-normal.woff2",
 "fon/barlow-latin-600-normal.woff2",
 "fon/barlow-latin-700-normal.woff2",
 "fon/fon.css",
 "fon/lilita-one-latin-400-normal.woff2",
 "fon/passion-one-latin-400-normal.woff2",
 "fon/passion-one-latin-700-normal.woff2",
 "fon/passion-one-latin-900-normal.woff2",
 "ikon/apple-touch-icon.png",
 "ikon/ikon-192.png",
 "ikon/ikon-512.png",
 "ikon/ikon-maskable-512.png",
 "js/baiki.js",
 "js/bike.js",
 "js/bunyi.js",
 "js/data.js",
 "js/game.js",
 "js/mudah.js",
 "js/parts.js",
 "js/radio.js",
 "js/world.js",
 "lib/three.min.js",
 "index.html",
 "manifest.webmanifest",
 "pwa.js"
];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(FAIL.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('jomrepair-') && n !== VERSI).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || /\.apk$/.test(u.pathname)) return;
  const tetap = /\/(bunyi|fon|ikon|lib)\//.test(u.pathname);
  e.respondWith((async () => {
    const c = await caches.open(VERSI), ada = await c.match(r, { ignoreSearch: true }); if (tetap && ada) return ada;
    const had = new AbortController(), t = ada && setTimeout(() => had.abort(), 4000);
    try { const j = await fetch(u.href, { cache: 'no-cache', signal: had.signal }); if (j.ok) c.put(u.origin + u.pathname, j.clone()); return j; }
    catch (x) { return ada || (r.mode === 'navigate' && await c.match('./')) || Response.error(); } finally { clearTimeout(t); }
  })());
});
