'use strict';
/* cabaran.js: kotak hadiah (tuntut sendiri), cabaran mingguan, paparan cuaca, kilat ribut dan ucapan tahun baru */

/* ---------- kotak hadiah ---------- */
const tdL = () => G.td || (G.td = []);
function tambahHadiah(k, n, h) { const L = tdL(); if (L.some(x => x.k === k)) return; L.push({ k, n, h: Math.round(h) }); if (L.length > 40) L.shift(); hudHadiah(); }
function tuntut(i) {
  const L = tdL(), x = L[i]; if (!x) return 0; L.splice(i, 1); G.duit = bul2(G.duit + x.h); hr().hd = (hr().hd || 0) + x.h; return x.h;
}
function hudHadiah() { const e = $('hdN'), b = $('hdB'); if (!e) return; { const l = $('nLumba'), n = G.lv >= 2 && rlu().length ? HADL - lumbaHariNi() : 0; l.classList.toggle('kci', G.lv < 2); $('nLe').hidden = !n; $('nLe').textContent = n; } const n = tdL().length, siap = cabaranSiap(); e.hidden = !n; e.textContent = n; b.classList.toggle('ada', !!n); b.classList.toggle('cs', !n && !siap); }

/* ---------- cabaran mingguan: sama untuk semua player, tukar setiap Isnin 12 pagi waktu Malaysia ---------- */
const MY = 8 * 36e5, mingguKini = () => Math.floor((Math.floor((Date.now() + MY) / 864e5) + 3) / 7), tamatMinggu = w => (w + 1) * 7 * 864e5 - 3 * 864e5 - MY;
const KIRA = { plg: () => G.jum.plg, baiki: () => G.jum.baiki, jual: () => G.jum.jual, lm: () => G.jum.lm || 0, pj: () => G.pjs || 0, hari: () => G.hari };
const TGC = [
  { id: 'plg', n: n => `Layan ${n} pelanggan`, s: [15, 25, 35, 45, 60] },
  { id: 'baiki', n: n => `Baiki ${n} motor`, s: [6, 10, 14, 18, 24] },
  { id: 'jual', n: n => `Buat jualan ${rm(n)}`, s: [1500, 4000, 9000, 16000, 26000] },
  { id: 'hari', n: n => `Main ${n} hari dalam game`, s: [3, 3, 4, 4, 5] },
  { id: 'pj', n: n => n > 1 ? `Siapkan ${n} projek motor` : 'Siapkan 1 projek motor', s: [0, 1, 1, 2, 2] },
  { id: 'lm', n: n => `Menang ${n} lumba drag`, s: [0, 2, 3, 3, 4] }];
const HDC = [150, 300, 500, 800, 1200];
function rawakMinggu(w) { let s = (w * 2654435761) % 4294967296; return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296; }
function cabaran() {
  const w = mingguKini(); let c = G.cm;
  if (!c || c.w !== w) { const a = {}; for (const k in KIRA) a[k] = KIRA[k](); c = G.cm = { w, lv: G.lv, a, g: [] }; }
  const r = rawakMinggu(c.w), lv = c.lv, ada = TGC.filter(t => t.s[lv - 1] > 0 && (t.id !== 'lm' || lv >= 2)), T = [];
  while (T.length < 3 && ada.length) T.push(ada.splice(Math.floor(r() * ada.length), 1)[0]);
  return T.map((t, i) => { const n = t.s[lv - 1], v = Math.max(0, KIRA[t.id]() - (c.a[t.id] || 0)); return { i, id: t.id, n: t.n(n), sasar: n, v: Math.min(v, n), siap: v >= n, h: Math.round(HDC[lv - 1] * [1, 1.3, 1.6][i] / 10) * 10, dah: c.g.includes(i) }; });
}
const cabaranSiap = () => { try { return G.cm && G.cm.w === mingguKini() && G.cm.g.includes(3); } catch (e) { return false; } };
function semakCabaran(diam) {
  if (!G || $('hud').hidden) return; const C = cabaran(), c = G.cm; let baru = 0;
  for (const t of C) if (t.siap && !c.g.includes(t.i)) { c.g.push(t.i); tambahHadiah(`cm:${c.w}:${t.i}`, 'Cabaran: ' + t.n, t.h); baru++; if (!diam) umum('Cabaran siap!', t.n + '. Tuntut ' + rm(t.h) + ' dalam kotak hadiah.', 4200); }
  if (C.length && C.every(t => t.siap) && !c.g.includes(3)) { c.g.push(3); tambahHadiah(`cm:${c.w}:3`, 'Bonus: semua cabaran minggu ni', HDC[c.lv - 1] * 2); baru++; }
  if (baru) { bunyi('naik'); simpan(); }
  hudHadiah();
}
function bakiMinggu() { const m = tamatMinggu(G.cm.w) - Date.now(), h = Math.max(0, Math.floor(m / 36e5)); return h >= 24 ? `${Math.floor(h / 24)} hari ${h % 24} jam lagi` : `${h} jam ${Math.max(0, Math.floor(m / 6e4) % 60)} minit lagi`; }

function hadiahS() {
  semakCabaran(1); const L = tdL(), C = cabaran(), jum = L.reduce((a, x) => a + x.h, 0);
  helai(`<div class="kep tb"><h2>Hadiah dan cabaran</h2>${X}</div><div class="isi hdS">
    <h3 class="jt">Hadiah belum tuntut</h3>${L.length ? `<div class="tdl">${L.map((x, i) => `<div><span><b>${esc(x.n)}</b></span><strong>${rm(x.h)}</strong><button class="btn k" data-td="${i}">Tuntut</button></div>`).join('')}</div>${L.length > 1 ? `<button class="btn bsr" id="tdS">Tuntut semua, ${rm(jum)}</button>` : ''}` : '<p class="jd">Tiada hadiah buat masa ni. Siapkan cabaran atau kumpul lencana.</p>'}
    <h3 class="jt">Cabaran minggu ni</h3><p class="jd">Sama untuk semua player. Tukar setiap Isnin, ${bakiMinggu()}.</p>
    <div class="cbl">${C.map(t => `<div class="${t.siap ? 'siap' : ''}"><p><b>${t.n}</b><strong>${rm(t.h)}</strong></p><i><u style="width:${t.v / t.sasar * 100}%"></u></i><span>${t.siap ? 'Siap' : (t.id === 'jual' ? rm(t.v) + ' / ' + rm(t.sasar) : t.v + ' / ' + t.sasar)}</span></div>`).join('')}
    <div class="bon ${G.cm.g.includes(3) ? 'siap' : ''}"><b>Siapkan ketiga-tiga</b><strong>Bonus ${rm(HDC[G.cm.lv - 1] * 2)}</strong></div></div></div>`, { id: 'hadiah', penuh: 1 });
  const H = $('helai'), lepas = (n, h) => { bunyi('duit'); hud(); hudHadiah(); simpan(); hadiahS(); umum(n > 1 ? n + ' hadiah dituntut' : 'Hadiah dituntut', rm(h) + ' masuk dalam duit kedai.', 2600); };
  H.querySelectorAll('[data-td]').forEach(b => b.onclick = () => lepas(1, tuntut(+b.dataset.td)));
  if ($('tdS')) $('tdS').onclick = () => { let h = 0, n = 0; while (tdL().length) { h += tuntut(0); n++; } lepas(n, h); };
}

/* ---------- paparan cuaca ---------- */
const IKC = {
  cerah: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#f5b316"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="#f5b316" stroke-width="2" stroke-linecap="round"/></svg>',
  panas: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6" fill="#ff6a1a"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="#ff6a1a" stroke-width="2.4" stroke-linecap="round"/></svg>',
  mendung: '<svg viewBox="0 0 24 24"><path d="M7 19a5 5 0 01-.6-9.96A6.5 6.5 0 0118.8 10 4.6 4.6 0 0118 19z" fill="#9fb0b8"/></svg>',
  hujan: '<svg viewBox="0 0 24 24"><path d="M7 15a5 5 0 01-.6-9.96A6.5 6.5 0 0118.8 6 4.6 4.6 0 0118 15z" fill="#8ea3ad"/><path d="M8 17l-1.5 4m5.5-4l-1.5 4m5.5-4l-1.5 4" stroke="#3d8fd6" stroke-width="2" stroke-linecap="round"/></svg>',
  ribut: '<svg viewBox="0 0 24 24"><path d="M7 15a5 5 0 01-.6-9.96A6.5 6.5 0 0118.8 6 4.6 4.6 0 0118 15z" fill="#6b7d86"/><path d="M13 13l-3 5h3l-2 5 5-7h-3l2-3z" fill="#f5c518"/></svg>'};
function kadCuaca() {
  cuaca(); const w = CUACA[G.cu.i], e = CUACA[G.cu.e];
  if (arguments[0]) return `<div class="bk cuK g"><i>${IKC[w.id]}</i><p><b>${w.n}</b>${w.s ? `<span class="cuS">${Object.keys(w.s).slice(0, 4).map(t => im(Object.values(SKU).find(k => k.t === t)?.id + '|0')).join('')}</span>` : ''}<span class="esk">Esok ${IKC[e.id]}</span></p></div>`;
  return `<div class="bk cuK"><i>${IKC[w.id]}</i><p><b>Hari ni ${w.n.toLowerCase()}.</b> ${w.d}<span class="esk">Ramalan esok: ${IKC[e.id]} ${e.n}</span></p></div>`;
}
function hudCuaca() { const e = $('cuI'); if (!e || !G) return; const id = CUACA[cuaca()].id; if (e.dataset.c !== id) { e.dataset.c = id; e.innerHTML = IKC[id]; e.setAttribute('aria-label', 'Cuaca ' + CUACA[cuaca()].n); } }

/* ---------- kilat masa ribut ---------- */
let kilatT = 0;
function guruh(jauh) {
  try { if (!audio() || diamKan() || !G.suasana) return; const t = AC.currentTime + jauh, s = AC.createBufferSource(), x = tapis('lowpass', 180 + Math.random() * 160, .7), g = gan(0, AMB); s.buffer = BIS; s.connect(x).connect(g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.9, t + .05); g.gain.exponentialRampToValueAtTime(.45, t + .5); g.gain.exponentialRampToValueAtTime(.001, t + 3.2); s.start(t, Math.random() * 1.5); s.stop(t + 3.3); } catch (e) { }
}
function langkahCuaca(dt) {
  if (W.kilat) W.kilat = Math.max(0, W.kilat - dt * 6);
  if ((kilatT -= dt) > 0 || !ACR().cu?.ribut || modal === 'baiki' || rehat) return;
  kilatT = 5 + Math.random() * 9; W.kilat = 1; setTimeout(() => { W.kilat = .8; }, 140); guruh(.3 + Math.random() * 1.2);
}

/* ---------- tahun baru ---------- */
function tahunBaru() {
  const t = new Date(Date.now() + MY), y = t.getUTCFullYear(), b = t.getUTCMonth(), h = t.getUTCDate();
  if (!(y === 2027 && b === 0 && h <= 15) && !(y === 2026 && b === 11 && h === 31)) return '';
  return `<div class="thb">${'<i></i>'.repeat(10)}<b>Selamat Tahun Baru 2027!</b><span>Terima kasih sebab main Jom Repair! Semoga tahun ni kedai kau makin laris dan motor kau makin laju.</span></div>`;
}

/* ---------- sambung ke game ---------- */
{
  const d0 = detik; let s = 0; detik = function (dt) { d0(dt); if (typeof LB !== 'undefined' && LB) return; langkahCuaca(dt); if ((s -= dt) < 0) { s = 1; hudCuaca(); semakCabaran(); } };
  const r0 = lukisRehat; lukisRehat = function () { r0(); const L = $('rehat').querySelector('.rhl'); if (!L || BK) return; const b = document.createElement('button'); b.id = 'rhN'; b.innerHTML = `<i>${IKON.piala}</i><b>Apa yang baru</b><em>v${VER}</em>`; b.onclick = () => { tamatRehat(); kemasS(() => tutup()); }; L.append(b); };
  $('hdB').onclick = () => { bunyi('klik'); hadiahS(); };
  $('nLumba').onclick = () => { bunyi('klik'); if (G.lv < 2) return umum('Litar Drag dibuka di tahap 2', 'Naik ke ' + TAHAP[1].n + ' dulu, lepas tu beli motor buruk untuk dijadikan motor lumba.', 3800); garajLumba(); };
  const e0 = esok; esok = function () { e0(); hudCuaca(); semakCabaran(1); };
}
{
  const st = document.createElement('style'); st.textContent = `
#hdB{position:relative}#hdB.ada{background:var(--kuning);animation:hdG 1.6s ease-in-out infinite}#hdB.ada svg{fill:var(--dakwat)}#hdN{position:absolute;top:-6px;right:-6px;min-width:22px;height:22px;border-radius:11px;background:var(--merah);color:#fff;font:700 14px/22px Barlow,sans-serif;font-style:normal;padding:0 5px}
@keyframes hdG{0%,100%{transform:none}8%{transform:rotate(-12deg)}16%{transform:rotate(10deg)}24%{transform:none}}@media(prefers-reduced-motion:reduce){#hdB.ada{animation:none}}
.masa{position:relative}#cuI{position:absolute;top:-7px;right:-7px;display:grid;place-items:center;width:24px;height:24px;background:#fff;border-radius:50%;box-shadow:0 1px 3px #0005}#cuI svg{width:19px;height:19px}#cuI:empty{display:none}
@media(max-width:420px){.kanan{gap:4px!important}.kanan .ik{width:38px!important}.atas .wang{padding-left:9px!important;padding-right:9px!important}}.nav{grid-template-columns:repeat(5,1fr)!important}.nav button{font-size:15px!important;padding:0 2px}.nav button.kci{opacity:.55}.nav em{right:3px!important}.cuK{display:flex;gap:10px;align-items:flex-start}.cuK>i{flex:none;width:40px;height:40px}.cuK>i svg{width:40px;height:40px}.cuK p{margin:0}.cuK.g p{display:flex;align-items:center;gap:10px;flex-wrap:wrap;width:100%}.cuK.g b{font:700 20px/1 var(--tajuk)}.cuS{display:flex;gap:4px}.cuS img{width:40px;height:40px;border-radius:8px;background:#fff}.cuK.g .esk{margin:0 0 0 auto}.esk{display:flex;align-items:center;gap:4px;margin-top:4px;font-weight:700}.esk svg{width:20px;height:20px}
.hdS .tdl{display:grid;gap:8px}.tdl>div{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;background:var(--alas);border-radius:14px 6px 14px 6px;padding:8px 8px 8px 14px}.tdl b{font-weight:700;line-height:1.25;display:block}.tdl strong{font:800 20px/1 var(--tajuk);color:#0f6b3d}.tdl .btn{min-height:44px;padding:0 16px;font-size:18px}.hdS .bsr{margin-top:10px;width:100%}
.cbl{display:grid;gap:10px}.cbl>div{background:var(--alas);border-radius:14px 6px 14px 6px;padding:12px 14px}.cbl p{display:flex;justify-content:space-between;gap:10px;margin:0 0 8px}.cbl b{font-weight:700}.cbl strong{font:800 19px/1.1 var(--tajuk);color:#0f6b3d;white-space:nowrap}.cbl i{display:block;height:10px;border-radius:5px;background:#d3dde0;overflow:hidden}.cbl u{display:block;height:100%;background:var(--teal,#1f8a86);border-radius:5px}.cbl span{display:block;font-size:14px;margin-top:4px;color:#3d5560}.cbl .siap u{background:#1f8f4d}.cbl .siap span{color:#0f6b3d;font-weight:700}
.bon{display:flex;justify-content:space-between;gap:10px;border:2px dashed #9db0b6;border-radius:14px 6px 14px 6px;padding:12px 14px;background:none!important}.bon.siap{border-color:#1f8f4d;background:#e3f5ea!important}
.thb{position:relative;overflow:hidden;border-radius:18px 6px 18px 6px;padding:18px 16px;margin-bottom:12px;background:linear-gradient(135deg,#0b2a33,#16495a);color:#fff;display:grid;gap:6px}.thb b{font:800 28px/1.05 var(--tajuk);color:#ffd23f;position:relative}.thb span{position:relative;font-size:15px;line-height:1.35}
.thb i{position:absolute;width:6px;height:6px;border-radius:50%;opacity:0;animation:thB 2.4s ease-out infinite}.thb i:nth-child(odd){background:#ff7a1f;box-shadow:0 0 6px 2px #ff7a1f}.thb i:nth-child(even){background:#5ee0c9;box-shadow:0 0 6px 2px #5ee0c9}.thb i:nth-child(3n){background:#ffd23f;box-shadow:0 0 6px 2px #ffd23f}
${[...Array(10)].map((_, k) => `.thb i:nth-child(${k + 1}){left:${8 + k * 9.3}%;top:${[20, 60, 35, 75, 15, 50, 28, 70, 40, 22][k]}%;animation-delay:${(k * .37) % 2.4}s}`).join('')}
@keyframes thB{0%{opacity:0;transform:scale(.2)}15%{opacity:1;transform:scale(1.4)}60%{opacity:.7;transform:scale(2.6) translateY(6px)}100%{opacity:0;transform:scale(3) translateY(14px)}}@media(prefers-reduced-motion:reduce){.thb i{animation:none;opacity:.6}}`;
  document.head.append(st);
}
