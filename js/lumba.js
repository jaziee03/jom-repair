/* LITAR DRAG (preview sahaja, belum masuk versi sebenar).
   Motor projek boleh dibina untuk dijual atau untuk berlumba. Motor lumba dipasang barang performance, lepas tu lawan 201 meter di litar.
   Fail ini membalut fungsi game sedia ada, jadi game asal tak berubah kalau fail ini dibuang. */
const DRAG = 201, HADL = 3;
/* kuasa kuda, berat, bilangan gear (0 = skuter automatik) */
const SPEK = { k100: [7.5, 96, 4], a110: [9, 99, 4], s125: [10, 110, 0], v125: [9.5, 112, 0], h135: [13, 108, 4], j150: [15.5, 116, 5], d125: [18.5, 104, 6], x150: [12.5, 120, 5], m155: [15.5, 131, 0], b135: [17, 112, 6], t150: [18.5, 117, 6], g155: [18.5, 121, 6], n150: [19.5, 138, 6], c250: [21, 165, 5], r250: [38, 168, 6] };
/* barang performance: tahap 0 asal, 1 street, 2 racing, 3 litar */
const PERF = {
  blok: { n: 'Blok dan piston', i: 'blok', h: [350, 900, 2200], hp: [.12, .26, .46] },
  ecu: { n: 'ECU racing', i: 'bateri', h: [220, 600, 1400], hp: [.05, .11, .19] },
  karb: { n: 'Throttle body', i: 'karb', h: [200, 560, 1300], hp: [.05, .1, .17] },
  ekzos: { n: 'Ekzos racing', i: 'ekzos', h: [180, 520, 1200], hp: [.04, .09, .15] },
  tayar: { n: 'Tayar drag', i: 'tayar', h: [160, 480, 1100], mu: [.1, .2, .32] },
  ringan: { n: 'Rangka ringan', i: 'absorber', h: [240, 700, 1700], kg: [7, 15, 25] }
};
const TPF = ['Asal', 'Street', 'Racing', 'Litar'], SPROK = [['Pecut', 'Laju di awal, cepat habis gear', .86], ['Seimbang', 'Sesuai untuk semua', 1], ['Laju', 'Lambat di awal, laju di hujung', 1.13]];
/* kelas lawan: t masa sasaran (termasuk reaksi), rt reaksi, k kecekapan, h hadiah. Pelumba dan motor dalam setiap kelas dirawak */
const KELAS = [
  { n: 'Kampung', t: 13.8, rt: .42, k: .62, h: 180 }, { n: 'Pekan', t: 12.8, rt: .36, k: .7, h: 380 }, { n: 'Street', t: 10.75, rt: .32, k: .76, h: 800 },
  { n: 'Racing', t: 9.95, rt: .28, k: .83, h: 1600 }, { n: 'Pro', t: 9.15, rt: .24, k: .9, h: 3000 }, { n: 'Raja Litar', t: 8.78, rt: .2, k: .95, h: 6000 }];
const NMP = { l: ['Din', 'Acap', 'Mat', 'Faiz', 'Wan', 'Bob', 'Zack', 'Ijat', 'Leman', 'Kimi', 'Hakim', 'Pak Su', 'Jojo', 'Epul', 'Siva', 'Kumar', 'Raj', 'Boon', 'Wei', 'Jack'], t: ['Kak Yam', 'Ain', 'Yana', 'Kak Long', 'Tasha', 'Mira', 'Zati', 'Kak Ros'], p: ['Mei', 'Ling', 'Devi', 'Priya', 'Suzy', 'Nina', 'Joey', 'Lina'] };
const GLR = ['Kilat', 'Lejang', 'Angin', 'Petir', 'Turbo', 'Ribut', 'Pecut', 'Asap', 'Halilintar', 'Meluru', 'Gear Lima', 'Klac', 'Lipas', 'Senyap', 'Tornado', 'Peluru'], WBJ = ['#c4232a', '#1b5fae', '#1f8a86', '#e8b417', '#d96b12', '#17181c', '#7a3fa0', '#2f9a3c', '#e4e2d6', '#c23a78'], WTP = ['#f1f2f4', '#1b1d21', '#1b5fae', '#f0a024', '#1f8a86', '#7a3fa0', '#2f9a3c', '#e8d23a'];

/* ---------- kira prestasi ---------- */
function spekMoto(m, p = {}, g = 1) {
  const [a, b, n] = SPEK[m]; let hp = 1, kg = b, mu = .74;
  for (const k in PERF) { const t = p[k] || 0; if (t) { const x = PERF[k]; if (x.hp) hp += x.hp[t - 1]; if (x.kg) kg -= x.kg[t - 1]; if (x.mu) mu += x.mu[t - 1]; } }
  const hk = a * hp, P = hk * 745 * .84, vm = Math.cbrt(2 * P / .56) * SPROK[g][2], N = n || 1, v1 = vm * (n ? .27 : .95), r = n > 1 ? Math.pow(1.03 / .27, 1 / (n - 1)) : 1;
  return { hp: hk, kg, mu, P, n, cvt: !n, vg: [...Array(N)].map((_, i) => v1 * Math.pow(r, i)) };
}
const kuasaR = r => r > 1.025 ? 0 : Math.max(.12, 1 - 3 * (.93 - Math.min(r, .93)) ** 2 - (r > .985 ? (r - .985) * 9 : 0));
/* satu langkah masa untuk satu motor */
function langkahMoto(c, dt) {
  if (!c.jalan) return; const s = c.s; c.t += dt;
  let r = c.v / s.vg[c.g], F = 0;
  if (c.tk > 0) c.tk -= dt; else {
    let e = s.cvt ? .72 : r; if (c.g === 0 && !s.cvt) e = Math.max(r, .78 - c.t * .1);
    let k = kuasaR(e); if (c.mati > 0) { c.mati -= dt; k *= .42; }
    F = s.P * k / Math.max(c.v, 2.4); let had = s.mu * (s.kg + 62) * 9.8 * .78; if (c.slip > 0) { c.slip -= dt; had *= .46; } F = Math.min(F, had);
  }
  const a = (F - .28 * c.v * c.v - 14) / (s.kg + 62); c.v = Math.max(0, c.v + a * dt); c.x += c.v * dt; c.a = a; c.r = r;
  if (c.x >= DRAG && !c.tamat) { c.tamat = c.t - (c.x - DRAG) / Math.max(c.v, 1); c.vh = c.v; }
}
/* lepas klac: q 0..1 ikut rpm masa lepas. Terlalu tinggi tayar selip, terlalu rendah enjin lemau */
function lepasKlac(c, rev) { c.jalan = 1; c.t = 0; const z = zonLepas(c.s); c.ql = rev > z[1] ? 'selip' : rev < z[0] ? 'lemau' : 'cun'; if (rev > z[1]) c.slip = .35 + (rev - z[1]) * 2.6; if (rev < z[0]) c.mati = .35 + (z[0] - rev) * 1.5; }
const zonLepas = s => { const m = hadkan(.5 + (s.mu - .74) * .62, .5, .7); return [m - .02, m + .17 + (s.mu - .74) * .1]; };
/* masa 201 meter kalau ditunggang elok, untuk anggaran */
function masaCun(m, p, g, k = .92) { const c = { s: spekMoto(m, p, g), g: 0, v: 0, x: 0, t: 0, tk: 0, mati: 0, slip: 0 }; lepasKlac(c, zonLepas(c.s)[0] + .08); while (!c.tamat && c.t < 60) { langkahMoto(c, .01); if (c.r > .955 && c.g < c.s.vg.length - 1) { c.g++; c.tk = .12 + (1 - k) * .5; } } return c.tamat; }

/* ---------- data pemain ---------- */
const rlu = () => G.rl || (G.rl = []), lumbaHariNi = () => G.rld === G.hari ? G.rln || 0 : 0;
let rAktif = 0;
function jadiLumba() { const p = G.pj; if (!p || !p.w || rlu().length >= 3) return; rlu().push({ m: p.m, w: p.w, p: {}, g: 1, mn: 0, q: p.i ? p.q / p.i : 1 }); G.pj = null; rAktif = G.rl.length - 1; sorotG = 0; W.sorot = null; bunyi('naik'); binaSemula(); simpan(); garajLumba(); umum('Motor lumba dah siap', 'Pasang barang performance, lepas tu masuk litar.', 3200); }

/* ---------- lawan rawak: tukar setiap kali lepas berlumba dan setiap pagi ---------- */
function lawanBaru(i, L = []) {
  const K = KELAS[i], lama = lawanBaru.a || (lawanBaru.a = []), guna = L.filter(Boolean), M = Object.keys(SPEK).filter(m => !guna.some(l => l.m === m) && !lama.slice(-3).some(x => x[1] === m)), sasar = K.t * (.988 + Math.random() * .03);
  let c = null;
  for (let n = 0; n < 60; n++) {
    const m = ambil(M), a = Math.floor(Math.random() * 4), p = {}; for (const k in PERF) { const t = hadkan(a + Math.floor(Math.random() * 3) - 1, 0, 3); if (t) p[k] = t; }
    const g = Math.floor(Math.random() * 3), jm = masaCun(m, p, g, K.k) + (1 - K.k) * .8 + K.rt, e = Math.abs(jm - sasar); if (!c || e < c.e) c = { m, p, g, jm, e }; if (e < K.t * (i < 2 ? .03 : .008)) break;
  }
  const o = { ...ambil(WATAK), b: ambil(WBJ), h: ambil(WTP) }, N = NMP[o.j === 'l' ? 'l' : o.t === 'tudung' ? 't' : 'p']; let n; do n = ambil(N) + ' ' + ambil(GLR); while (guna.some(l => l.n.split(' ')[0] === n.split(' ')[0]) || lama.some(x => x[0] === n));
  lama.push([n, c.m]); if (lama.length > 14) lama.shift();
  return { n, m: c.m, w: ambil(MOTOR[c.m].warna), o, p: c.p, g: c.g, k: K.k, rt: K.rt, h: K.h, jm: Math.round(c.jm * 100) / 100 };
}
function lawanS() { let w = G.lwr; if (!w || w.d !== G.hari || w.L.length !== KELAS.length) { w = G.lwr = { d: G.hari, L: [] }; for (let i = 0; i < KELAS.length; i++) w.L.push(lawanBaru(i, w.L)); simpan(); } return w.L; }
function tukarLawan(i) { const L = lawanS(); L[i] = lawanBaru(i, L); }

/* ---------- balut skrin Projek: pilih untuk jual atau untuk lumba ---------- */
{
  const isi0 = isiProjek, garaj0 = garajS, cat0 = catPj, beli0 = beliPj;
  isiProjek = function () {
    let a = isi0(); const p = G.pj, R = rlu(), penuh = R.length >= 3;
    if (p && !p.w) a = `<div class="gred dua tjn"><button data-tj="jual" class="${p.tj !== 'lumba' ? 'on' : ''}">Untuk dijual</button><button data-tj="lumba" class="${p.tj === 'lumba' ? 'on' : ''}"${penuh ? ' disabled' : ''}>Untuk berlumba</button></div>` + a;
    if (p && p.w && !penuh) a += `<button class="btn lbr" id="pjL">Jadikan motor lumba</button>`;
    if (G.lv >= 2 || R.length) a = `<button class="ltr" id="pjR"><b>Litar Drag</b><span>${R.length ? `${R.length} motor lumba, menang ${R.reduce((x, q) => x + q.mn, 0)} kali` : 'Bina motor lumba sendiri untuk masuk'}</span></button>` + a;
    return a;
  };
  garajS = function (t) {
    garaj0(t); const H = $('helai');
    H.querySelectorAll('[data-tj]').forEach(b => b.onclick = () => { G.pj.tj = b.dataset.tj; bunyi('klik'); simpan(); garajS('projek'); });
    if (H.querySelector('#pjL')) H.querySelector('#pjL').onclick = jadiLumba; if (H.querySelector('#pjR')) H.querySelector('#pjR').onclick = () => { bunyi('klik'); garajLumba(); };
  };
  catPj = function (w) { const l = G.pj?.tj === 'lumba'; cat0(w); if (l && G.pj?.w) jadiLumba(); };
  /* lepas beli bangkai: tanya nak buat apa */
  beliPj = function (i) {
    beli0(i); if (!G.pj || rlu().length >= 3) return; const p = G.pj;
    helai(`<div class="kep tb"><h2>Nak buat apa dengan motor ni?</h2></div><div class="isi"><div class="pjb">${im('k:' + p.m + ':' + p.a + ':70')}</div><h3 class="pjt">${MOTOR[p.m].n}</h3><div class="tj2"><button data-tp="jual"><b>Baiki untuk jual</b><span>Siapkan, cat, jual balik lebih kurang ${rm(nilaiPj({ ...p, i: 0, q: 0 }))}</span></button><button data-tp="lumba"><b>Bina motor lumba</b><span>Pasang barang performance dan lawan di Litar Drag</span></button></div><p class="jd">Boleh tukar fikiran bila bila masa sebelum siap.</p></div>`, { id: 'tujuan', penuh: 1 });
    $('helai').querySelectorAll('[data-tp]').forEach(b => b.onclick = () => { p.tj = b.dataset.tp; bunyi('naik'); simpan(); garajS('projek'); });
  };
}

/* ---------- garaj motor lumba ---------- */
const bar3 = (n, v, a, t) => `<div class="bpf"><span>${n}</span><i><u style="width:${hadkan(v / a, .04, 1) * 100}%"></u></i><b>${t}</b></div>`;
function garajLumba() {
  const R = rlu(); if (rAktif >= R.length) rAktif = 0; const q = R[rAktif]; let isi;
  if (!q) isi = `<div class="lkos"><p class="kata">Belum ada motor lumba.</p><p>Beli motor buruk dalam Projek dan pilih <b>Bina motor lumba</b>. Bila siap dicat, dia masuk ke sini.</p><button class="btn bsr" id="lPj">Pergi ke Projek</button></div>`;
  else {
    const s = spekMoto(q.m, q.p, q.g), jam = masaCun(q.m, q.p, q.g), had = lumbaHariNi() >= HADL;
    isi = `${R.length > 1 ? `<div class="gred dua tjn">${R.map((x, i) => `<button data-ra="${i}" class="${i === rAktif ? 'on' : ''}">${MOTOR[x.m].n}</button>`).join('')}</div>` : ''}
    <div class="pjb lmb">${im('m:' + q.m + ':' + q.w)}</div><h3 class="pjt">${MOTOR[q.m].n}</h3>
    <div class="spf">${bar3('Kuasa', s.hp, 60, s.hp.toFixed(1) + ' hp')}${bar3('Ringan', 200 - s.kg, 125, s.kg + ' kg')}${bar3('Cengkaman', s.mu, 1.06, Math.round(s.mu * 100) + '')}</div>
    <p class="jd tgh">Boleh buat 201 m dalam <b>${jam.toFixed(2)} saat</b> kalau kau tunggang elok.</p>
    <h3 class="jt">Lawan hari ni</h3><div class="lwn">${lawanS().map((l, i) => { const b = i <= (G.lw || 0), m = i < (G.lw || 0); return `<button data-lw="${i}"${!b || had ? ' disabled' : ''} class="${m ? 'mng' : b ? 'buka' : ''}">${im((b ? 'm:' : 'g:') + l.m + ':' + l.w)}<span><i>${KELAS[i].n}</i><b>${b ? l.n : '???'}</b><em>${b ? MOTOR[l.m].n + ', sekitar ' + l.jm.toFixed(1) + ' s' : 'Menang kelas ' + KELAS[i - 1].n + ' dulu'}</em></span><strong>${rm(m ? Math.round(l.h * .35) : l.h)}</strong></button>`; }).join('')}</div>
    <p class="jd">${had ? 'Cukup lumba untuk hari ni. Datang lagi esok.' : `Boleh lumba ${HADL - lumbaHariNi()} kali lagi hari ni. Pelumba dan motor bertukar setiap kali kau habis lumba. Hadiah penuh untuk menang kali pertama setiap kelas.`}</p>
    <h3 class="jt">Barang performance</h3><div class="pfl">${Object.entries(PERF).map(([k, x]) => { const t = q.p[k] || 0, h = x.h[t]; return `<div>${im(gbrP(x.i, q.m))}<p><b>${x.n}</b><span class="pip">${[1, 2, 3].map(i => `<i class="${i <= t ? 'on' : ''}"></i>`).join('')}${TPF[t]}</span><small>${t < 3 ? tambahP(q, k, s) : 'Dah paling tinggi'}</small></p>${t < 3 ? `<button class="btn" data-pf="${k}"${G.duit < h ? ' disabled' : ''}>${rm(h)}</button>` : ''}</div>`; }).join('')}</div>
    <h3 class="jt">Sproket</h3>${s.cvt ? '<p class="jd">Skuter automatik tak guna sproket.</p>' : `<div class="gred dua tiga">${SPROK.map((x, i) => `<button data-sp="${i}" class="${i === q.g ? 'on' : ''}">${x[0]}</button>`).join('')}</div><p class="jd">${SPROK[q.g][1]}.</p>`}
    <button class="btn p lbr" id="lJ">Jual motor ni ${rm(nilaiL(q))}</button>`;
  }
  const lama = modal === 'glumba' ? $('helai').querySelector('.isi').scrollTop : 0;
  helai(kepala('Litar Drag') + `<div class="isi">${isi}</div>`, { id: 'glumba', penuh: 1 }); const H = $('helai'), ik = (s, f) => H.querySelectorAll(s).forEach(b => b.onclick = () => f(b)); H.querySelector('.isi').scrollTop = lama;
  ik('#lPj', () => garajS('projek')); ik('[data-ra]', b => { rAktif = +b.dataset.ra; garajLumba(); });
  ik('[data-pf]', b => { const k = b.dataset.pf, t = q.p[k] || 0, h = PERF[k].h[t]; if (G.duit < h) return; G.duit = bul2(G.duit - h); q.p[k] = t + 1; bunyi('duit'); setTimeout(() => bunyi('naik'), 180); simpan(); garajLumba(); });
  ik('[data-sp]', b => { q.g = +b.dataset.sp; bunyi('klik'); simpan(); garajLumba(); }); ik('[data-lw]', b => mulaLumba(q, +b.dataset.lw));
  ik('#lJ', b => { if (!b.dataset.y) { b.dataset.y = 1; b.textContent = 'Betul nak jual? Tekan sekali lagi'; return; } G.duit = bul2(G.duit + nilaiL(q)); G.rl.splice(rAktif, 1); rAktif = 0; bunyi('duit'); simpan(); garajLumba(); });
}
const SKUL = Object.values(SKU), gbrP = (t, m) => { const u = SP[t] ? t : 'plug'; return ((SKUL.some(z => z.t === u) && skuMotor(u, m)) || SKUL.find(z => z.t === u)).id + '|1'; };
const nilaiL = q => Math.round(PJU[Math.max(2, G.lv)] * 1.1 + 200 + Object.entries(q.p).reduce((a, [k, t]) => a + PERF[k].h.slice(0, t).reduce((x, y) => x + y, 0) * .5, 0) + q.mn * 40);
const tambahP = (q, k, s) => { const t = spekMoto(q.m, { ...q.p, [k]: (q.p[k] || 0) + 1 }, q.g); return PERF[k].hp ? `+${(t.hp - s.hp).toFixed(1)} hp` : PERF[k].kg ? `${t.kg - s.kg} kg` : 'Kurang selip masa start'; };
const lvlP = n => n ? { blok: n, ecu: n, karb: n, ekzos: n, tayar: n, ringan: n } : {};

/* ---------- dunia litar ---------- */
let LB = null, DL = null;
function binaLitar() {
  if (DL) return DL; const S = new T3.Scene(), r = rawak(515), b = new B(.6), g = new B(.6), D = new Daun(), L = { S }; S.environment = W.env; S.fog = new T3.Fog(lin('#e9b48c'), 60, 260);
  const lg = W.langit.material.clone(); lg.uniforms = { a: { value: lin('#3f6f9f') }, b: { value: lin('#ffbd86') }, t: { value: 40 }, aw: { value: .5 } }; L.langit = new T3.Mesh(W.langit.geometry, lg); S.add(L.langit);
  S.add(new T3.HemisphereLight(lin('#ffe3c8'), lin('#6d6048'), .5)); const m = L.m = new T3.DirectionalLight(lin('#ffcf9a'), 2.4); m.castShadow = true; m.shadow.mapSize.set(1024, 1024); Object.assign(m.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); m.shadow.bias = -.0006; m.shadow.normalBias = .03; S.add(m, m.target);
  L.cam = new T3.PerspectiveCamera(60, W.w / W.h, .1, 420);
  const X0 = -40, X1 = 330, PJ = X1 - X0, CX = (X0 + X1) / 2;
  S.add(lantaiTx(PJ + 200, 240, CX, -.05, 0, 'rumput', 5, '#d6cfa0'), lantaiTx(PJ, 9.6, CX, 0, 0, 'aspal', 4.2, '#c9cdd2'), lantaiTx(22, 9.6, 3, .004, 0, 'simen', 4, '#b9b7b0'));
  /* garisan lorong */
  for (const z of [-4.4, 4.4]) g.kotak(PJ, .01, .16, '#f4f4f0', 'd', [CX, .008, z]); for (let x = X0; x < X1; x += 7) g.kotak(3.6, .01, .12, '#f0c23a', 'd', [x, .008, 0]);
  for (const z of [-1.3, 1.3]) { for (let i = 0; i < 5; i++) g.kotak(26 - i * 4, .006, .1 + i * .04, '#26272a', 'd', [10 + i, .009, z + (i - 2) * .11]); g.kotak(.22, .012, 2.3, '#ffffff', 'd', [1.05, .01, z]); g.kotak(.12, .012, 2.3, '#ff7a1f', 'd', [.6, .01, z]); }
  /* petak tamat */
  for (let i = 0; i < 4; i++) for (let j = 0; j < 18; j++) g.kotak(.5, .012, .5, (i + j) % 2 ? '#17181b' : '#ffffff', 'd', [DRAG + 1 + i * .5, .01, -4.25 + j * .5]);
  for (const d of [50, 100, 150]) for (const s of [-1, 1]) { const q = papan(1.5, .8, [[d + ' m', '#ffffff', .7]], '#1b5fae', { tepi: '#ffffff' }); q.position.set(d + 1, 1.55, s * 5.4); q.rotation.y = -PI / 2; S.add(q); g.sil(.04, .04, 1.2, '#8b979c', 'm', [d + 1.05, .6, s * 5.4], null, 8); }
  /* penghadang konkrit dan papan iklan rekaan */
  for (let x = X0; x < X1; x += 4) for (const s of [-1, 1]) { const c = (x / 4) % 2 ? '#e8302a' : '#f4f4f0'; b.plat([[-.3, 0], [.3, 0], [.13, .3], [.09, .78], [-.09, .78], [-.13, .3]], 3.96, c, 'd', [x + 2, 0, s * 6], [0, PI / 2, 0]); }
  const IK = [['JOM REPAIR!', '#e8302a'], ['PETROMAJU', '#e2582a'], ['MINYAK KILAT', '#14606e'], ['TAYAR CENGKAM', '#17181c'], ['PLUG PETIR', '#c9921a']].map(([t, c]) => papan(6, 1, [[t, '#ffffff', .72]], c, { tepi: '#ffffff' }));
  for (let i = 0; i < 36; i++) { const s = i % 2 ? 1 : -1, x = 8 + Math.floor(i / 2) * 14, q = new T3.Mesh(IK[(i * 3 + (i >> 1)) % 5].geometry, IK[(i * 3 + (i >> 1)) % 5].material); q.position.set(x, 1.35, s * 6.4); q.rotation.y = s > 0 ? PI : 0; S.add(q); g.kotak(6.1, 1.06, .06, '#4a565c', 'd', [x, 1.35, s * 6.45]); }
  /* grandstand dan penonton */
  const KL = ['#b98058', '#8d5a3a', '#d7a277', '#ecc6a2', '#7a4c31'], BJ = ['#e8302a', '#ffb52a', '#1b5fae', '#19b5a5', '#f4f4f0', '#2f8a55', '#17181c', '#ff7a1f', '#d86a9a'];
  for (const [x, z, n] of [[16, -10.6, 26], [62, -10.6, 26], [178, -10.6, 26], [206, 10.6, 20]]) {
    const s = z < 0 ? -1 : 1; for (let k = 0; k < 5; k++) { g.kotak(n, .5, 1.05, '#b7bcc0', 'd', [x, .5 + k * .5, z + s * k * 1.02]); g.kotak(n, .06, .5, ['#1b5fae', '#e8302a'][k % 2], 'g', [x, .8 + k * .5, z + s * (k * 1.02 + .12)]); }
    g.kotak(n + 1, .12, 6.6, '#dfe3e4', 'd', [x, 6, z + s * 2.4], [s * .07, 0, 0]); for (const u of [-n / 2, 0, n / 2]) for (const v of [-.6, 5.4]) g.sil(.08, .08, 6, '#8b979c', 'm', [x + u, 3, z + s * v], null, 8);
    for (let k = 0; k < 5; k++) for (let i = 0; i < n * 1.35; i++) { if (r() < .24) continue; const px = x - n / 2 + .4 + i / 1.35 + r() * .2, py = .82 + k * .5, pz = z + s * (k * 1.02 + .1), c = BJ[r() * BJ.length | 0]; b.kotak(.36, .52, .24, c, 'd', [px, py + .26, pz]); b.bola(.12, KL[r() * 5 | 0], 'd', [px, py + .68, pz], null, 7); if (r() < .3) b.kotak(.09, .42, .09, c, 'd', [px + .2, py + .66, pz], [0, 0, -.3]); }
  }
  /* pintu tamat dan pintu mula */
  for (const [x, t, c] of [[DRAG + 2, 'TAMAT', '#e8302a'], [-6, 'LITAR DRAG', '#14606e']]) { for (const s of [-1, 1]) { g.kotak(.36, 6, .36, '#cfd6d9', 'm', [x, 3, s * 5.3]); g.kotak(.9, .3, .9, '#8b979c', 'd', [x, .15, s * 5.3]); } g.kotak(.5, 1.5, 11, gelapkan(c, .8), 'd', [x, 5.6, 0]); const q = papan(9.6, 1.3, [[t, '#ffffff', .82]], c); q.position.set(x - .27, 5.6, 0); q.rotation.y = -PI / 2; S.add(q); }
  /* lampu mula */
  g.sil(.07, .09, 2.3, '#3a4247', 'm', [4.4, 1.15, 0], null, 12); g.plat(bulat4(.62, 1.75, .1), .2, '#1b1f22', 'g', [4.4, 1.7, 0], [0, PI / 2, 0], { b: .02 });
  L.lp = []; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const mm = new T3.MeshBasicMaterial({ color: 0x222222 }), o = new T3.Mesh(new T3.SphereGeometry(.105, 14, 10), mm); o.position.set(4.27, 2.36 - i * .31, s * .16); S.add(o); L.lp.push([i, mm]); }
  /* lampu limpah, pokok dan bukit */
  for (let x = -20; x < X1; x += 38) for (const s of [-1, 1]) { g.sil(.09, .13, 10, '#8b979c', 'm', [x, 5, s * 8.2], null, 8); g.kotak(.3, .9, 1.9, '#4a565c', 'd', [x, 10.1, s * 8.1]); for (let i = 0; i < 6; i++) g.bola(.17, '#fff6dc', 'g', [x, 9.85 + (i > 2 ? .45 : 0), s * (7.9) + ((i % 3) - 1) * .55], null, 8); }
  for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1, x = X0 + i / 40 * PJ + r() * 5, z = s * (19 + r() * 9), R = 1.7 + r(); D.rimbun(x, 2 + R * .5, z, R, 26, r, HD); b.paip([[x, -.1, z], [x + .1, 1.2, z], [x, 2.4, z]], .14, '#6f5a43', 'd', 5, 6); }
  const M = new T3.Mesh(b.build(), BAHAN), N = new T3.Mesh(g.build(), BAHAN), dd = D.mesh(); dd.castShadow = false; N.receiveShadow = true; S.add(M, N, dd);
  const bk = new B(.5); for (let i = 0; i < 20; i++) bk.bola(22 + r() * 16, ['#a58f7c', '#8d8a78', '#b79a80'][i % 3], 'd', [X0 - 60 + i * 28, -8, (i % 2 ? 1 : -1) * (110 + r() * 40)], [1.7, .8, .6], 16); S.add(new T3.Mesh(bk.build(), new T3.MeshBasicMaterial({ vertexColors: true })));
  L.g = new T3.Group(); S.add(L.g); L.as = [...Array(20)].map(() => { const s = new T3.Sprite(new T3.SpriteMaterial({ map: teksturAsap(), transparent: true, depthWrite: false, opacity: 0, color: 0xe9e4dc })); s.userData.t = 9; S.add(s); return s; });
  return DL = L;
}
function penunggang(m, w, o, z) { const g = new T3.Group(), mm = buatMotor(m, w), d = buatOrang(o, true), [dx, dy] = DUDUK[MOTOR[m].rangka]; d.position.set(dx, dy, 0); g.add(mm, d); g.position.z = z; return { g, mm, d }; }
const tunduk = (d, k) => { const U = d.userData; U.b.rotation.z = -.16 - k * .5; U.k.rotation.z = .12 + k * .46; for (const t of U.t) { t.rotation.z = .78 + k * .5; t.userData.l.rotation.z = .5 - k * .12; } };

/* ---------- lumba ---------- */
const skrL = document.createElement('div'); skrL.id = 'lumba'; skrL.hidden = true; document.body.append(skrL);
function mulaLumba(q, i) {
  if (lumbaHariNi() >= HADL) return; const l = lawanS()[i], L = binaLitar(); audio(); for (const o of [...L.g.children]) L.g.remove(o); if (G.rld !== G.hari) { G.rld = G.hari; G.rln = 0; } G.rln++; tukarLawan(i); simpan();
  const buat = (m, w, o, p, g, z) => ({ ...penunggang(m, w, o, z), m, s: spekMoto(m, p, g), gr: 0, v: 0, x: 0, t: 0, tk: 0, slip: 0, mati: 0, a: 0, r: 0, jalan: 0 });
  const ad = c => { Object.defineProperty(c, 'gg', { value: c.g }); c.obj = c.g; c.g = 0; return c; }, a = ad(buat(q.m, q.w, { ...KAU_O, h: '#e8302a' }, q.p, q.g, 1.3)), b = ad(buat(l.m, l.w, l.o, l.p, l.g, -1.3)); L.g.add(a.obj, b.obj); b.k = l.k; b.rt = l.rt * (.85 + Math.random() * .4);
  modal = 'lumba'; jeda = true; $('helai').hidden = true; $('helai').innerHTML = ''; $('hud').style.visibility = 'hidden'; $('umum').classList.remove('on'); document.body.classList.add('md');
  LB = { L, a, b, l, i, q, fasa: 'sedia', f: 0, rev: 0, tekan: 0, lampu: -1, kj: 0, cs: null }; muatEnjin(MOTOR[q.m].enjin); muatEnjin(MOTOR[l.m].enjin);
  skrL.innerHTML = `<div class="lgr"><div><b>Kau</b><i><u id="lgA"></u></i></div><div><b>${l.n}</b><i><u id="lgB"></u></i></div></div><div class="lkt" id="lkt"></div><div class="llm" id="llm">${'<i></i>'.repeat(4)}</div><div class="lbw"><svg id="ltc" viewBox="0 0 220 140"><path d="${busur(0, 1)}" class="t0"/><path id="ltz" class="tz"/><path d="${busur(.94, 1)}" class="tm"/><g id="ltj"><path d="M110 118L104 112L110 30L116 112Z"/></g><circle cx="110" cy="114" r="9"/></svg><div class="lsp"><b id="lkm">0</b><span>km/j</span></div><div class="lgg"><b id="lge">N</b><span>gear</span></div></div><button id="lgs"><b>GAS</b><span>Tahan, lepas</span></button><button id="lbt"><b id="lbn">${SPEK[q.m][2]?'LEPAS KLAC':'LEPAS BREK'}</b><span id="lbs">Tekan bila hijau</span></button><button id="lkl" aria-label="Keluar">${SVGX}</button>`;
  skrL.hidden = false; const pas = (e, f, g) => { e.addEventListener('pointerdown', v => { v.preventDefault(); f(); }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) e.addEventListener(n, v => { v.preventDefault(); g?.(); }); e.addEventListener('contextmenu', v => v.preventDefault()); }; pas($('lgs'), () => gasL(1), () => gasL(0)); pas($('lbt'), klacL, () => $('lbt')?.classList.remove('tkn')); $('lkl').onclick = () => tamatLumba(); saizLitar(); LB.ea = enjinHidup(MOTOR[q.m].enjin, .34, SFXG, () => !!LB); LB.eb = enjinHidup(MOTOR[l.m].enjin, .1, SFXG, () => !!LB); kata2('Sedia', `Lawan ${MOTOR[l.m].n}. Tahan GAS sampai zon hijau`);
}
function busur(a, b) { const p = u => { const t = PI * (1 - u) * 1.06 - .09; return [110 + Math.cos(t) * 92, 114 - Math.sin(t) * 92].map(x => x.toFixed(1)).join(' '); }; return `M${p(a)}A92 92 0 0 1 ${p(b)}`; }
function kata2(a, b = '') { const e = $('lkt'); if (e) { e.innerHTML = `<b>${a}</b>${b ? `<span>${b}</span>` : ''}`; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; LB.kt = 1.5; } }
function saizLitar() { if (DL) { DL.cam.aspect = W.w / W.h; DL.cam.updateProjectionMatrix(); } }
addEventListener('resize', saizLitar);
function gasL(v) { const x = LB; if (!x) return; x.tekan = v; $('lgs')?.classList.toggle('tkn', !!v); if (v && x.fasa === 'sedia') { x.fasa = 'lampu'; x.f = 0; } }
function klacL() {
  const x = LB; if (!x) return; $('lbt').classList.add('tkn');
  if (x.fasa === 'sedia') return kata2('Tahan GAS dulu');
  if (x.fasa === 'lampu') { if (x.lampu < 0) return kata2('Tunggu lampu'); x.fasa = 'tamat'; x.awal = 1; x.f = 0; kata2('Start awal!', 'Kau lepas klac sebelum hijau'); bunyi('salah'); return; }
  if (x.fasa === 'hijau') { x.tekan = 0; x.fasa = 'lumba'; x.rt = x.f; lepasKlac(x.a, x.rev); kata2(x.a.ql === 'cun' ? (x.rt < .3 ? 'Start power!' : 'Start cun!') : x.a.ql === 'selip' ? 'Tayar selip!' : 'Enjin lemau!', `Reaksi ${x.rt.toFixed(2)} s`); getar(25); return; }
  if (x.fasa === 'lumba') gearNaik(x);
}
function gearNaik(x) { const a = x.a; if (a.s.cvt || a.g >= a.s.vg.length - 1 || a.tk > 0) return; const r = a.r; a.g++; let t; if (r >= .89 && r <= 1) { a.tk = .1; t = 'Cun!'; x.cn = (x.cn || 0) + 1; } else if (r >= .8) { a.tk = .24; t = r < .89 ? 'Awal sikit' : 'Lambat sikit'; } else { a.tk = .4; t = r < .89 ? 'Terlalu awal' : 'Lambat!'; } x.gn = (x.gn || 0) + 1; kata2(t); bunyi('klik'); getar(t === 'Cun!' ? 18 : 40); x.kj = t === 'Cun!' ? .5 : 1; }
const getar = n => { try { navigator.vibrate?.(n); } catch (e) { } };
function asapL(c, n) { const L = LB.L; for (const s of L.as) { if (n <= 0) break; if (s.userData.t > 1) { n--; s.userData.t = 0; s.position.set(c.x - .7 + Math.random() * .3, .15 + Math.random() * .2, c.obj.position.z + (Math.random() - .5) * .5); s.userData.v = [-.6 - Math.random(), .5 + Math.random() * .5, (Math.random() - .5) * .9]; } } }
function langkahLumba(dt) {
  const x = LB, L = x.L, a = x.a, b = x.b; x.f += dt; x.kj = Math.max(0, x.kj - dt * 3);
  if (x.fasa === 'sedia' || x.fasa === 'lampu' || x.fasa === 'hijau') { x.rev = hadkan(x.rev + (x.tekan ? .62 : -.5) * dt, 0, 1); if (x.rev >= 1) x.rev = .94; }
  if (x.fasa === 'lampu') { const n = x.f < 1 ? -1 : Math.min(3, Math.floor((x.f - 1) / .62)); if (n !== x.lampu && n < 3) { x.lampu = n; bunyi('klik'); } if (x.f > 1 + .62 * 3) { x.lampu = 3; x.fasa = 'hijau'; x.f = 0; x.t0 = 0; bunyi('naik'); kata2('HIJAU!', 'Lepas klac!'); } }
  if (x.fasa === 'hijau' || x.fasa === 'lumba' || (x.fasa === 'tamat' && !x.awal)) {
    x.jm = (x.jm || 0) + dt; if (!b.jalan && x.jm >= b.rt) { const z = zonLepas(b.s); lepasKlac(b, z[0] + .04 + (Math.random() < b.k ? .05 : .28)); asapL(b, 5); }
    if (b.jalan && b.r > .93 + (Math.random() - .5) * .06 * (1 - b.k) && b.g < b.s.vg.length - 1 && b.tk <= 0) { b.g++; b.tk = .1 + (1 - b.k) * .55; }
    if (x.fasa === 'hijau' && x.f > 3) { x.fasa = 'lumba'; x.rt = x.f; x.tekan = 0; lepasKlac(a, .3); kata2('Lambat!'); }
    langkahMoto(a, dt); langkahMoto(b, dt);
  }
  if (x.fasa === 'lumba') { if (a.slip > 0) { asapL(a, 1); x.kj = Math.max(x.kj, .5); } if (a.tamat && !x.wa) x.wa = a.tamat + x.rt; if (a.tamat) { x.fasa = 'tamat'; x.f = 0; const w = b.tamat ? b.tamat + b.rt : 1e9; x.mng = a.tamat + x.rt < w; kata2(x.mng ? 'MENANG!' : 'KALAH', (a.tamat + x.rt).toFixed(3) + ' s'); bunyi(x.mng ? 'naik' : 'salah'); } }
  if (x.fasa === 'tamat' && !x.habis && (x.awal ? x.f > 1.6 : x.f > 2.2)) { x.habis = 1; keputusan(); return; }
  /* selepas garisan: brek */ for (const c of [a, b]) if (c.x > DRAG + 14) c.v = Math.max(9, c.v - 13 * dt);
  for (const c of [a, b]) { c.obj.position.x = c.x; const an = hadkan((c.a || 0) * .006, 0, .06) * (c.jalan ? 1 : 0); c.angk = (c.angk || 0) + (an - (c.angk || 0)) * Math.min(1, dt * 7); c.obj.rotation.z = c.angk; for (const [h, R] of c.mm.userData.roda) h.rotation.z -= c.v * dt / R * (c.slip > 0 ? 2.4 : 1); c.td = (c.td || 0) + ((c.jalan ? 1 : .25) - (c.td || 0)) * Math.min(1, dt * 3); tunduk(c.d, c.td); if (!c.jalan) c.obj.position.y = Math.sin(performance.now() * .05 + c.obj.position.z) * .0016; }
  for (const s of L.as) { const u = s.userData; if (u.t > 1) { s.material.opacity = 0; continue; } u.t += dt * 1.1; s.position.x += u.v[0] * dt; s.position.y += u.v[1] * dt; s.position.z += u.v[2] * dt; s.scale.setScalar(.35 + u.t * 1.7); s.material.opacity = .5 * (1 - u.t); }
  for (const [i, m] of L.lp) m.color.setHex(i < 3 ? (x.lampu === i || (x.fasa === 'lampu' && x.lampu > i) ? 0xffb020 : 0x33270f) : i === 3 ? (x.lampu === 3 && !x.awal ? 0x3dff7a : 0x0f2a18) : x.awal ? 0xff3020 : 0x2a0f0c);
  L.m.position.set(a.x - 9, 11, 9); L.m.target.position.set(a.x + 1, 0, 0); L.langit.position.x = a.x; L.langit.material.uniforms.t.value += dt;
  /* kamera */ const u = hadkan(a.x / 14, 0, 1), e = u * u * (3 - 2 * u), tm = x.fasa === 'tamat' && !x.awal ? hadkan(x.f / 1.1, 0, 1) : 0, C = [a.x - 5.6 - e * .5, 2.15, 1.5 - e * .35], T = [a.x + 3 + e * 3, .15 + e * .2, -.55 + e * .25], v = a.v; if (tm) { C[0] += tm * 1.4; C[2] += tm * 2.2; T[0] -= tm * 3; }
  const kj = (x.kj * .035 + v * .0004) * (matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 1); L.cam.position.set(C[0] + (Math.random() - .5) * kj, C[1] + (Math.random() - .5) * kj, C[2]); L.cam.lookAt(...T); const fv = (W.w > W.h ? 40 : 60) + Math.min(14, v * .36); if (Math.abs(fv - L.cam.fov) > .05) { L.cam.fov += (fv - L.cam.fov) * Math.min(1, dt * 4); L.cam.updateProjectionMatrix(); }
  /* bunyi */ const ra = a.jalan ? (a.s.cvt ? hadkan(.55 + a.v / 40, .5, 1) : a.g === 0 ? Math.max(a.r, .72 - a.t * .15) : a.r) : x.rev; if (x.ea) { x.ea.rpm(1 + ra * 4.6 * (a.tk > 0 ? .8 : 1), .035); x.ea.vol(x.habis ? 0 : a.tk > 0 ? .16 : .24 + ra * .14, .05); } if (x.eb) { const d = Math.abs(a.x - b.x), rb = b.jalan ? Math.max(b.r, .45) : .35 + Math.sin(x.f * 5) * .1; x.eb.rpm(1 + rb * 4.4, .05); x.eb.vol(x.habis ? 0 : hadkan(.13 - d * .004, .015, .13), .1); }
  /* papan pemuka */ if ((x.kt -= dt) < 0 && x.fasa !== 'tamat' && $('lkt').innerHTML) $('lkt').innerHTML = ''; const rd = hadkan(ra, 0, 1.04) * .96; $('ltj').style.transform = `rotate(${(rd - .5) * 190}deg)`; const z = a.jalan ? [.89, 1] : zonLepas(a.s); const zk = z.join(); if (x.zk !== zk) { x.zk = zk; $('ltz').setAttribute('d', a.jalan && a.s.cvt ? '' : busur(z[0] * .96, z[1] * .96)); }
  const cun = a.jalan ? !a.s.cvt && a.r >= .89 && a.r <= 1 && a.g < a.s.vg.length - 1 : x.rev >= z[0] && x.rev <= z[1]; $('lbt').classList.toggle('cun', a.jalan ? cun : x.fasa === 'hijau'); if (!a.jalan) $('lgs').classList.toggle('cun', cun); $('lkm').textContent = Math.round(a.v * 3.6); $('lge').textContent = !a.jalan ? 'N' : a.s.cvt ? 'A' : a.g + 1; $('lgA').style.width = hadkan(a.x / DRAG, 0, 1) * 100 + '%'; $('lgB').style.width = hadkan(b.x / DRAG, 0, 1) * 100 + '%';
  [...$('llm').children].forEach((o, i) => o.className = i < 3 ? (x.fasa !== 'sedia' && x.lampu >= i && x.lampu < 3 ? 'k' : '') : x.awal ? 'm' : x.lampu === 3 ? 'h' : ''); $('llm').classList.toggle('pdr', a.x > 12); if (a.jalan && !x.bt) { x.bt = 1; $('lbt').className = 'gearB'; $('lgs').hidden = true; $('lbn').textContent = a.s.cvt ? 'AUTOMATIK' : 'TUKAR GEAR'; $('lbs').textContent = a.s.cvt ? 'Skuter tukar gear sendiri' : 'Tekan bila jarum masuk hijau'; } if (x.bt && !a.s.cvt && a.g >= a.s.vg.length - 1 && !x.gt) { x.gt = 1; $('lbn').textContent = 'GEAR AKHIR'; $('lbs').textContent = 'Tunduk, jangan lepas!'; }
}
function hentiL() { LB.ea?.mati(); LB.eb?.mati(); skrL.hidden = true; skrL.innerHTML = ''; LB = null; }
function tamatLumba() { if (!LB) return; hentiL(); tutup(); garajLumba(); }
function keputusan() {
  const x = LB, { a, b, l, i, q } = x, mng = x.mng && !x.awal, baru = mng && i >= (G.lw || 0), h = mng ? baru ? l.h : Math.round(l.h * .35) : 0, tb = b.tamat || l.jm - l.rt; if (mng) { q.mn++; G.jum.lm = (G.jum.lm || 0) + 1; G.duit = bul2(G.duit + h); hr().pj = (hr().pj || 0) + h; if (baru) G.lw = i + 1; }
  const et = a.tamat, rekod = et && (!q.bs || et < q.bs); if (rekod) q.bs = et; hentiL(); simpan();
  helai(`<div class="isi kpL ${mng ? 'mn' : ''}"><h2>${mng ? 'Kau menang!' : x.awal ? 'Start awal' : 'Kalah kali ni'}</h2><p class="kata">${mng ? baru && i < KELAS.length - 1 ? `Kelas ${KELAS[i + 1].n} dah dibuka.` : baru ? 'Kau Raja Litar yang baru!' : `${l.n} balik tangan kosong.` : x.awal ? 'Tekan KLAC lepas lampu hijau menyala, jangan sebelum.' : tip(x)}</p>${h ? `<div class="hdL">${rm(h)}</div>` : ''}${x.awal ? '' : `<table class="jdl"><tr><th></th><th>Kau</th><th>${l.n}</th></tr><tr><td>Reaksi</td><td>${x.rt.toFixed(2)}</td><td>${b.rt.toFixed(2)}</td></tr><tr><td>201 meter</td><td>${et.toFixed(2)}</td><td>${tb.toFixed(2)}</td></tr><tr><td>Jumlah</td><td><b>${(et + x.rt).toFixed(2)}</b></td><td><b>${(tb + b.rt).toFixed(2)}</b></td></tr><tr><td>Laju akhir</td><td>${Math.round(a.vh * 3.6)}</td><td>${b.vh ? Math.round(b.vh * 3.6) : '-'}</td></tr></table>${a.s.cvt ? '' : `<p class="jd tgh">Gear cun ${x.cn || 0} dari ${x.gn || 0}${rekod ? '. Rekod baru motor ni!' : ''}</p>`}`}</div><div class="kaki">${lumbaHariNi() < HADL ? '<button class="btn" id="lUl">Lawan orang lain</button>' : ''}<button class="btn p" id="lBk">Garaj lumba</button></div>`, { id: 'kplumba' });
  if ($('lUl')) $('lUl').onclick = () => mulaLumba(q, mng && baru && i < KELAS.length - 1 ? i + 1 : i); $('lBk').onclick = () => garajLumba(); if (mng) setTimeout(() => bunyi('duit'), 200);
}
const tip = x => x.a.ql === 'selip' ? 'Tayar selip masa start. Jangan ram sampai merah, atau pasang tayar drag.' : x.a.ql === 'lemau' ? 'Rpm rendah masa start. Tahan GAS sampai jarum masuk zon hijau.' : !x.a.s.cvt && (x.cn || 0) < (x.gn || 1) * .6 ? 'Tukar gear bila jarum masuk zon hijau.' : x.rt > .45 ? 'Lambat sikit masa hijau. Tekan KLAC lebih cepat.' : 'Tunggangan dah cun. Motor kau perlu lebih kuasa.';
{ const d0 = detik, l0 = lukis; detik = function (dt) { if (LB) { jagaBunyi(); langkahLumba(dt); return; } d0(dt); }; lukis = function () { if (LB) W.R.render(LB.L.S, LB.L.cam); else l0(); }; }
document.head.insertAdjacentHTML('beforeend', `<style>
.isi .gred.tjn{margin:0 0 12px;padding:0;background:none}.isi .gred.tiga{margin:0;padding:0;background:none;grid-template-columns:repeat(3,1fr)}.isi .gred button{background:#d3dde0;color:#0b2a33}.isi .gred button.on{background:var(--utama)}.tjn button{font-size:18px}.ltr{display:grid;gap:2px;width:100%;text-align:left;background:linear-gradient(100deg,#17181c 62%,#e8302a 62.4%);color:#fff;border-radius:16px 6px 16px 6px;padding:13px 16px;margin-bottom:14px;box-shadow:inset 0 -5px 0 #0004}.ltr b{font:italic 800 23px/1 var(--besar);color:#ffd21f}.ltr span{font-size:15px;max-width:60%;line-height:1.25}
.tj2{display:grid;gap:10px;margin:12px 0}.tj2 button{display:grid;gap:4px;text-align:left;background:var(--alas);border-radius:16px 6px 16px 6px;padding:16px}.tj2 b{font:700 22px/1.1 var(--tajuk)}.tj2 span{font-size:15px;line-height:1.3}.tj2 button+button{background:#17181c;color:#fff}.tj2 button+button b{color:#ffd21f}
.spf{display:grid;gap:7px;margin:8px 0}.bpf{display:grid;grid-template-columns:92px 1fr 72px;gap:9px;align-items:center;font-size:15px}.bpf i{height:12px;background:#d3dde0;border-radius:4px;overflow:hidden}.bpf u{display:block;height:100%;background:#e8302a}.bpf b{text-align:right}
.lwn{display:grid;gap:8px}.lwn button{display:grid;grid-template-columns:78px 1fr auto;gap:10px;align-items:center;text-align:left;background:var(--alas);border-radius:14px;padding:6px 14px 6px 6px}.lwn button:disabled{opacity:.6}.lwn img{width:78px;height:60px;object-fit:cover}.lwn i{display:block;font:700 14px/1.2 var(--tajuk);color:#c2410c}.lwn .mng i{color:#0f6b3d}.lwn b{display:block;font:700 19px/1.1 var(--tajuk)}.lwn em{font-style:normal;font-size:14px;color:#46575d}.lwn strong{font:800 20px/1 var(--tajuk)}.lwn .buka{background:#ffe6d2;box-shadow:inset 0 0 0 2px #ff7a1f}.lwn .mng{background:#dff3e7}
.pfl{display:grid;gap:4px}.pfl>div{display:grid;grid-template-columns:62px 1fr auto;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid var(--garis)}.pfl img{width:62px;height:62px}.pfl b{display:block;font:700 19px/1.1 var(--tajuk)}.pfl small{font-size:14px;color:#46575d}.pip{display:flex;align-items:center;gap:4px;font-size:14px;margin:3px 0}.pip i{width:16px;height:7px;border-radius:2px;background:#c5d0d3}.pip i.on{background:#e8302a}.pip i:last-of-type{margin-right:5px}.pfl .btn{min-height:46px;font-size:18px;padding:5px 12px}.lkos{display:grid;gap:12px;font-size:17px;line-height:1.4}
#lumba{position:fixed;inset:0;z-index:40;color:#fff;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-family:Barlow,sans-serif}#lumba[hidden]{display:none}
.lgr{position:absolute;left:14px;right:66px;top:calc(env(safe-area-inset-top,0px) + 14px);display:grid;gap:6px;background:#0b2a33e6;border-radius:14px 5px 14px 5px;padding:10px 12px}.lgr div{display:grid;grid-template-columns:92px 1fr;gap:8px;align-items:center;font-size:15px}.lgr b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lgr i{height:10px;border-radius:3px;background:#ffffff33;overflow:hidden}.lgr u{display:block;height:100%;width:0;background:#ff7a1f}.lgr div+div u{background:#9fd6e0}
#lkl{position:absolute;right:12px;top:calc(env(safe-area-inset-top,0px) + 14px);width:46px;height:46px;border-radius:12px;background:#0b2a33e6;display:grid;place-items:center}#lkl svg{width:18px;height:18px;stroke:#fff;fill:#fff}
.llm{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 92px);transform:translateX(-50%);display:flex;gap:9px;background:#17181c;border-radius:16px;padding:9px 13px;transition:opacity .3s}.llm i{width:34px;height:34px;border-radius:50%;background:#3a3f45}.llm .k{background:#ffb020;box-shadow:0 0 18px #ffb020}.llm .h{background:#3dff7a;box-shadow:0 0 26px #3dff7a}.llm .m{background:#ff3020;box-shadow:0 0 22px #ff3020}.llm.pdr{opacity:0}
.lkt{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top,0px) + 160px);text-align:center;animation:lkt .22s}.lkt b{display:block;font:italic 800 44px/1 var(--besar);color:#ffd21f;-webkit-text-stroke:7px #17181c;paint-order:stroke fill}.lkt span{display:inline-block;margin-top:6px;background:#17181cd9;border-radius:9px;padding:6px 12px;font-size:16px;font-weight:600}@keyframes lkt{from{transform:scale(1.35);opacity:0}}@media(prefers-reduced-motion:reduce){.lkt{animation:none}}
.lbw{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 128px);transform:translateX(-50%);width:min(88vw,330px)}.lbw svg{display:block;width:100%;filter:drop-shadow(0 3px 5px #0006)}.lbw path{fill:none;stroke-width:17}.t0{stroke:#17181ce6}.tz{stroke:#35d873}.tm{stroke:#e8302a}#ltj{transform-origin:110px 114px}#ltj path{fill:#ff7a1f;stroke:none}.lbw circle{fill:#f4f4f0}.lsp,.lgg{position:absolute;bottom:-4px;text-align:center;background:#17181ce6;border-radius:12px;padding:6px 10px;min-width:74px}.lsp{left:0}.lgg{right:0}.lsp b,.lgg b{display:block;font:800 31px/1 var(--tajuk)}.lgg b{color:#ffd21f}.lsp span,.lgg span{font-size:13px}
#lbt,#lgs{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);height:100px;color:#fff;display:grid;align-content:center;gap:4px;text-align:center;box-shadow:inset 0 -7px 0 #0003;touch-action:none}#lgs{left:14px;width:calc(42% - 20px);border-radius:24px 6px 6px 24px;background:#17181c}#lgs[hidden]{display:none}#lbt{right:14px;left:42%;border-radius:6px 24px 24px 6px;background:#e8302a}#lbt b,#lgs b{font:italic 800 28px/1 var(--besar)}#lbt span,#lgs span{font-size:15px;font-weight:600}#lbt.tkn,#lgs.tkn{transform:translateY(3px);box-shadow:inset 0 -3px 0 #0003}#lbt.gearB{left:14px;border-radius:24px 8px 24px 8px;background:#14606e}#lbt.cun,#lgs.cun{background:#1f8f4d}
.kpL{text-align:center;padding-top:26px}.kpL h2{font:italic 800 38px/1.05 var(--besar)}.kpL.mn h2{color:#c2410c}.hdL{font:800 50px/1 var(--tajuk);color:#0f6b3d;margin:14px 0}.kpL table{width:100%;margin-top:12px;text-align:left}.kpL td+td,.kpL th+th{text-align:right}
@media(min-width:800px){.lgr{left:24px;right:auto;width:420px}#lbt,#lbt.gearB{left:auto;right:28px;width:250px;bottom:28px}#lgs{left:auto;right:290px;width:170px;bottom:28px}.lbw{left:28px;transform:none;bottom:28px}}
</style>`);
