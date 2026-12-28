'use strict';
/* urus.js: halaman tuan punya. Kunci di bawah memang awam, yang menjaga data ialah peraturan Firestore. */
const $ = id => document.getElementById(id), F = window.FB;
const app = F.initializeApp({ apiKey: 'AIzaSyA_SS4BybEkj08uJBseFpEjyc4zZ7_yMM0', authDomain: 'jom-repair.firebaseapp.com', projectId: 'jom-repair', appId: '1:811604925331:web:ece59fb6526de4aba1e666' }, 'urus'); // nama lain, supaya tak bercampur dengan log masuk player dalam game
const APP = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches, IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), DROID = /android/i.test(navigator.userAgent);
const au = APP && IOS ? F.initializeAuth(app, { persistence: F.browserLocalPersistence, popupRedirectResolver: F.browserPopupRedirectResolver }) : F.getAuth(app), db = F.getFirestore(app), kol = n => F.collection(db, n);
const TAHAP = ['Bawah Pokok', 'Bangsal Zink', 'Kedai Kampung', 'Kedai Dua Pintu', 'Pasaraya Moto'], PLAT = { web: 'Browser', pwa: 'Home Screen', apk: 'App Android' };
const KINI = 6 * 6e4;
const no = x => Math.round(+x || 0).toLocaleString('en-MY'), rm = x => (x < 0 ? '-RM' : 'RM') + no(Math.abs(x)), masa = m => m < 60 ? Math.round(m) + ' min' : Math.floor(m / 60) + 'j ' + Math.round(m % 60) + 'm';
const kunci = d => '' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
const lepas = t => { const s = (Date.now() - t.toMillis()) / 1000; return s < 90 ? 'baru tadi' : s < 3600 ? Math.round(s / 60) + ' minit lepas' : s < 86400 ? Math.round(s / 3600) + ' jam lepas' : Math.round(s / 86400) + ' hari lepas'; };
const sel = (tr, t, k, l) => { const d = document.createElement('td'); d.textContent = t; if (k) d.className = k; if (l) d.dataset.l = l; tr.append(d); return d; };
const kira = async q => (await F.getCount(q)).data().count;
const ralat = e => { $('ralat').hidden = false; $('ralat').textContent = e.code === 'permission-denied' ? 'Akaun ni tak ada akses. Log keluar dan guna akaun Google yang kau guna untuk Firebase.' : 'Ada masalah: ' + (e.message || e.code); };
function bar(el, L) { const h = Math.max(1, ...L.map(x => x[1])); el.replaceChildren(...L.map(([n, v]) => { const d = document.createElement('div'), s = document.createElement('span'), g = document.createElement('span'), u = document.createElement('u'), b = document.createElement('b'); d.className = 'bar'; s.textContent = n; u.style.width = v / h * 100 + '%'; if (!v) u.style.visibility = 'hidden'; g.append(u); b.textContent = no(v); d.append(s, g, b); return d; })); }

async function harian() {
  const D = [...Array(14)].map((_, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - 13 + i); return d; });
  const V = await Promise.all(D.map(async d => { const h = F.where('h', '==', kunci(d)); return [await kira(F.query(kol('hadir'), h)), await kira(F.query(kol('hadir'), h, F.where('b', '==', 1)))]; }));
  const had = Math.max(1, ...V.map(v => v[0])), puncak = V.map(v => v[0]).lastIndexOf(had), nama = d => d.toLocaleDateString('ms-MY', { day: 'numeric', month: 'short' });
  $('carta').replaceChildren(...D.map((d, i) => { const b = document.createElement('button'), t = document.createElement('b'), n = document.createElement('i'), kata = `${nama(d)}: ${no(V[i][0])} player, ${no(V[i][1])} baru`; b.setAttribute('aria-label', kata); if (V[i][0] && (i === puncak || i === 13)) t.textContent = no(V[i][0]); n.style.height = V[i][0] / had * 85 + '%'; b.append(t, n); b.onmouseenter = b.onfocus = b.onclick = () => { $('petua').textContent = kata; }; return b; }));
  $('tar').replaceChildren(...D.map(d => { const s = document.createElement('span'); s.textContent = d.getDate() + '/' + (d.getMonth() + 1); return s; }));
  $('petua').textContent = `Hari ni: ${no(V[13][0])} player, ${no(V[13][1])} baru`; $('pH').textContent = no(V[13][0]);
}
async function ringkasan() {
  const P = kol('pemain'), [a, m, L, K] = await Promise.all([
    F.getAggregate(P, { min: F.sum('min') }).then(s => s.data()), kira(F.query(P, F.where('akhir', '>=', F.Timestamp.fromMillis(Date.now() - 7 * 864e5)))),
    Promise.all(TAHAP.map((n, i) => kira(F.query(P, F.where('lv', '==', i + 1))).then(c => [`${i + 1}. ${n}`, c]))),
    Promise.all(Object.keys(PLAT).map(k => kira(F.query(P, F.where('plat', '==', k))).then(c => [PLAT[k], c])))]);
  const [j, kn] = await Promise.all([kira(P), kira(F.query(P, F.where('akhir', '>=', F.Timestamp.fromMillis(Date.now() - KINI))))]); $('pK').textContent = no(kn); $('pJ').textContent = no(j); $('pM').textContent = no(m); $('pP').textContent = masa(j ? (a.min || 0) / j : 0); bar($('tahap'), L); bar($('plat'), K);
}
let hujung = null;
/* game hantar data setiap 5 minit masa dimainkan */
async function player(baru) {
  const s = await F.getDocs(F.query(kol('pemain'), F.orderBy('akhir', 'desc'), ...(hujung && !baru ? [F.startAfter(hujung)] : []), F.limit(50))); if (baru) $('player').replaceChildren();
  for (const d of s.docs) { const x = d.data(), r = document.createElement('tr'); sel(r, x.nama || '(tiada nama)', 'nm'); { const kini = Date.now() - x.akhir.toMillis() < KINI; sel(r, kini ? 'Tengah main' : lepas(x.akhir), 'akh' + (kini ? ' main' : '')); }
    sel(r, x.lv + '. ' + TAHAP[x.lv - 1], '', 'Tahap'); sel(r, no(x.hari), 'n', 'Hari'); sel(r, (+x.rep).toFixed(1), 'n lbh', 'Bintang'); sel(r, rm(x.jual), 'n lbh', 'Jualan'); sel(r, rm(x.duit), 'n', 'Duit'); sel(r, rm(x.hutang || 0), 'n lbh', 'Hutang'); sel(r, no(x.baiki), 'n lbh', 'Dibaiki'); sel(r, masa(x.min), 'n lbh', 'Masa main'); sel(r, no(x.sesi) + 'x', 'n lbh', 'Buka'); sel(r, (PLAT[x.plat] || x.plat) + ', ' + (x.os || ''), 'lbh', 'Guna'); sel(r, x.ver, 'lbh', 'Versi');
    r.onclick = () => r.classList.toggle('buka'); $('player').append(r); }
  if (!s.docs.length && baru) { const r = document.createElement('tr'); sel(r, 'Belum ada player lagi').colSpan = 13; $('player').append(r); }
  hujung = s.docs[s.docs.length - 1] || null; $('lagi').hidden = s.docs.length < 50;
}
async function papan() {
  const s = await F.getDocs(F.query(kol('papan'), F.orderBy('jual', 'desc'), F.limit(50))); $('papan').replaceChildren();
  for (const d of s.docs) { const x = d.data(), r = document.createElement('tr'), b = document.createElement('button'); sel(r, x.nama, 'nm'); sel(r, String(x.lv)); sel(r, rm(x.jual), 'n'); b.className = 'padam'; b.textContent = 'Buang'; let y = 0;
    b.onclick = async () => { if (!y) { y = 1; b.textContent = 'Betul? Tekan lagi'; return; } b.disabled = true; try { await F.setDoc(F.doc(db, 'sekat', d.id), { t: F.serverTimestamp() }); await F.deleteDoc(F.doc(db, 'papan', d.id)); r.remove(); } catch (e) { ralat(e); b.disabled = false; } }; sel(r, '').append(b); $('papan').append(r); }
  if (!s.docs.length) { const r = document.createElement('tr'); sel(r, 'Belum ada kedai dalam papan').colSpan = 4; $('papan').append(r); }
}
let akhirMuat = 0, sibuk = false;
const jam = () => { $('kini2').textContent = 'Dikemas kini ' + new Date().toLocaleTimeString('ms-MY', { hour: 'numeric', minute: '2-digit' }); };
async function muat() { if (sibuk) return; sibuk = true; $('ralat').hidden = true; $('segar').disabled = true; try { await player(true); $('isi').hidden = false; await Promise.all([ringkasan(), harian(), papan()]); akhirMuat = Date.now(); jam(); } catch (e) { ralat(e); } $('segar').disabled = false; sibuk = false; }
/* bilangan yang tengah main disemak setiap minit, semua yang lain setiap 5 minit dan bila app dibuka balik */
async function semakKini() { try { $('pK').textContent = no(await kira(F.query(kol('pemain'), F.where('akhir', '>=', F.Timestamp.fromMillis(Date.now() - KINI))))); jam(); } catch (e) { } }
const buka = () => !$('isi').hidden && !document.hidden;
setInterval(() => { if (!buka() || sibuk) return; if (Date.now() - akhirMuat > 5 * 6e4) muat(); else semakKini(); }, 6e4);
document.addEventListener('visibilitychange', () => { if (buka() && Date.now() - akhirMuat > 3e4) muat(); });

/* ---------- log masuk ---------- */
const kataLog = e => ({ 'auth/operation-not-allowed': 'Login kata laluan belum dibuka. Dalam Firebase, pergi Authentication, Sign-in method, hidupkan Email/Password.', 'auth/invalid-credential': 'Emel atau kata laluan salah.', 'auth/wrong-password': 'Emel atau kata laluan salah.', 'auth/user-not-found': 'Emel atau kata laluan salah.', 'auth/too-many-requests': 'Terlalu banyak cubaan. Tunggu sekejap, lepas tu cuba lagi.', 'auth/weak-password': 'Kata laluan terlalu senang. Guna yang lebih panjang.', 'auth/password-does-not-meet-requirements': 'Kata laluan terlalu senang. Campur huruf, nombor dan simbol.', 'auth/network-request-failed': 'Tak dapat sambung. Semak internet dan cuba lagi.' })[e.code] || 'Ada masalah: ' + (e.message || e.code);
const tunjukRalat = t => { $('ralat').hidden = false; $('ralat').textContent = t; };
F.onAuthStateChanged(au, u => { const ok = !!u && !u.isAnonymous; $('google').disabled = false; $('masuk').hidden = ok; $('keluar').hidden = $('segar').hidden = !ok; pasang(ok); if (ok) { $('kE').value = u.email || ''; muat(); } else $('isi').hidden = true; });
$('google').onclick = async () => { $('ralat').hidden = true; try { await F.signInWithPopup(au, new F.GoogleAuthProvider()); } catch (e) { if (!/popup-closed|cancelled/.test(e.code)) ralat(e); else if (APP && IOS) tunjukRalat('Login Google tak habis dalam app ni. Guna emel dan kata laluan.'); } };
const bukaE = () => { $('fE').hidden = false; $('gunaE').hidden = true; }; $('gunaE').onclick = () => { bukaE(); $('eE').focus(); }; if (APP && IOS) bukaE();
$('fE').onsubmit = async ev => { ev.preventDefault(); $('ralat').hidden = true; $('eB').disabled = true; try { await F.signInWithEmailAndPassword(au, $('eE').value.trim(), $('eK').value); } catch (e) { tunjukRalat(kataLog(e)); } $('eK').value = ''; $('eB').disabled = false; };
$('fK').onsubmit = async ev => {
  ev.preventDefault(); const u = au.currentUser, k = $('kK').value, R = $('kR'); if (!u) return; $('kB').disabled = true; R.textContent = '';
  const simpan = () => u.providerData.some(p => p.providerId === 'password') ? F.updatePassword(u, k) : F.linkWithCredential(u, F.EmailAuthProvider.credential(u.email, k));
  try { try { await simpan(); } catch (e) { if (e.code !== 'auth/requires-recent-login') throw e; await F.reauthenticateWithPopup(u, new F.GoogleAuthProvider()); await simpan(); } R.style.color = ''; R.textContent = 'Siap. Guna emel ni dan kata laluan tadi dalam app.'; $('kK').value = ''; }
  catch (e) { R.style.color = 'var(--merah)'; R.textContent = kataLog(e); } $('kB').disabled = false;
};
$('kunciS').hidden = APP && IOS;

/* ---------- letak di Home Screen ---------- */
let ajak = null, dahMasuk = false;
function pasang(ok = dahMasuk) {
  dahMasuk = ok; const el = $('pasang'); if (APP || !(ajak || IOS || DROID)) { el.hidden = true; return; } el.hidden = false; const I = $('pasangI');
  if (ajak) { const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Pasang app Urus Jom'; b.onclick = async () => { ajak.prompt(); await ajak.userChoice; ajak = null; pasang(); }; I.replaceChildren(b); }
  else I.innerHTML = IOS ? '<ol><li>Buka halaman ni dalam Safari.</li><li>Tekan butang Kongsi, pilih <b>Add to Home Screen</b>.</li><li>Tekan <b>Add</b>.</li></ol>' : '<ol><li>Tekan menu tiga titik dalam Chrome.</li><li>Pilih <b>Add to Home screen</b> atau <b>Install app</b>.</li></ol>';
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ajak = e; pasang(); }); addEventListener('appinstalled', () => { $('pasang').hidden = true; });
$('keluar').onclick = () => { $('ralat').hidden = true; F.signOut(au); }; $('segar').onclick = muat; $('lagi').onclick = () => player(false).catch(ralat);
