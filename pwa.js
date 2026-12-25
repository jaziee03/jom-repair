'use strict';
/* pwa.js: butang install dan sokongan luar talian */
{
  const b = document.getElementById('pasang'), cara = document.getElementById('cara'), isi = document.getElementById('caraI'), muka = document.getElementById('muka'); let ajak = null; document.getElementById('mula').append(b);
  const app = /JomRepairApp/.test(navigator.userAgent), sudah = app || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), droid = /android/i.test(navigator.userAgent);
  const APK = '<a class="btn b" href="jom-repair.apk" download>Muat turun APK Android</a>';
  const papar = () => { b.hidden = sudah || muka.hidden || !(ajak || ios || droid); };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ajak = e; papar(); });
  addEventListener('appinstalled', () => { b.hidden = true; });
  new MutationObserver(papar).observe(muka, { attributes: true, attributeFilter: ['hidden'] }); papar();
  b.onclick = async () => {
    if (ajak) { ajak.prompt(); await ajak.userChoice; ajak = null; return papar(); }
    isi.innerHTML = ios ? '<ol><li>Buka laman ni dalam Safari.</li><li>Tekan butang Kongsi <svg viewBox="0 0 24 24"><path d="M12 15V3m-4 4l4-4 4 4M7 11H5v10h14V11h-2"/></svg></li><li>Pilih <b>Add to Home Screen</b>, lepas tu <b>Add</b>.</li></ol>' : '<ol><li>Buka menu browser (tiga titik).</li><li>Pilih <b>Install app</b> atau <b>Add to Home screen</b>.</li></ol><p style="margin:12px 0 8px">Atau pasang fail APK:</p>' + APK;
    cara.hidden = false;
  };
  document.getElementById('caraT').onclick = () => { cara.hidden = true; };
  if (!app && 'serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
}
