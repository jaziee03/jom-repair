'use strict';
/* sw.js: simpan semua fail supaya game boleh dimainkan tanpa internet.
   Kod dan halaman: ambil dari internet dulu, guna simpanan bila luar talian. Bunyi, fon, ikon dan Three.js: guna simpanan dulu. */
const VERSI = 'jomrepair-d7c05a9e';
const FAIL = [
 "./",
 "bunyi/alat-2.mp3",
 "bunyi/besar-2.mp3",
 "bunyi/dua-2.mp3",
 "bunyi/kecil-2.mp3",
 "bunyi/kembar-2.mp3",
 "bunyi/laju-2.mp3",
 "bunyi/skuter-2.mp3",
 "bunyi/sport-2.mp3",
 "fon/barlow-latin-500-normal.woff2",
 "fon/barlow-latin-600-normal.woff2",
 "fon/barlow-latin-700-normal.woff2",
 "fon/fon-2.css",
 "fon/kanit-latin-700-italic.woff2",
 "fon/kanit-latin-800-italic.woff2",
 "fon/saira-condensed-latin-700-normal.woff2",
 "fon/saira-condensed-latin-800-normal.woff2",
 "fon/saira-condensed-latin-900-normal.woff2",
 "ikon/apple-touch-icon.png",
 "ikon/ikon-192.png",
 "ikon/ikon-512.png",
 "ikon/ikon-maskable-512.png",
 "js/awan.js",
 "js/baiki.js",
 "js/bike.js",
 "js/bunyi.js",
 "js/cabaran.js",
 "js/cawangan.js",
 "js/data.js",
 "js/game.js",
 "js/garaj.js",
 "js/hias.js",
 "js/kewangan.js",
 "js/lumba.js",
 "js/mudah.js",
 "js/orang.js",
 "js/parts.js",
 "js/radio.js",
 "js/world.js",
 "lib/firebase-game-13.5.1.js",
 "lib/three.min.js",
 "index.html",
 "privasi.html",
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
