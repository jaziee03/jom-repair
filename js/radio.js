/* RADIO: siaran langsung Malaysia, dimainkan terus dari strim stesen. Senarai utama di sini,
   siaran lain diambil dari direktori terbuka radio-browser.info. Lagu dalam game (SALURAN) guna Web Audio.
   G.rd: 0 1 2 lagu game, 3 siaran langsung (G.siaran), 4 tutup. */
/* halaman claude.ai menyekat bunyi dari laman lain, jadi siaran langsung hanya hidup dalam versi web dan app */
const BOLEHSIAR=!window.claude&&!/claude/.test(location.hostname);
const _rv=i=>'https://stream.rcs.revma.com/'+i,_sw=i=>'https://playerservices.streamtheworld.com/api/livestream-redirect/'+i;
const SIARAN=[
 ['Melayu',[['ERA',_rv('gs7xxfmbv4uvv')],['SINAR',_rv('azatk0tbv4uvv')],['Hot FM',_rv('drakdf8mtd3vv')],['Suria',_sw('SURIA_FM.mp3')],['Kool FM',_rv('3930238mtd3vv')],['THR Gegar',_rv('5k0z5ssbv4uvv')],['Manis FM',_rv('nzgauqq1v7zuv')],['Zayan',_rv('7ww2a4tbv4uvv')],['IKIMfm',_rv('kz3pdu9wz2nwv')]]],
 ['RTM',[['Nasional FM',_sw('NASIONAL_FM.mp3')],['Radio Klasik',_sw('RADIO_KLASIK.mp3')],['TraXX FM',_sw('TRAXX_FM.mp3')],['Ai FM',_sw('AI_FM.mp3')],['Asyik FM',_sw('ASYIK_FM.mp3')]]],
 ['Negeri',[['Perlis FM','PERLIS_FM'],['Kedah FM','KEDAH_FM'],['Langkawi FM','LANGKAWI_FM'],['Mutiara FM','MUTIARA_FM'],['Perak FM','PERAK_FM'],['Selangor FM','SELANGOR_FM'],['KL FM','KL_FM'],['Negeri FM','NEGERI_FM'],['Melaka FM','MELAKA_FM'],['Johor FM','JOHOR_FM'],['Pahang FM','PAHANG_FM'],['Terengganu FM','TERENGGANU_FM'],['Kelantan FM','KELANTAN_FM'],['Labuan FM','LABUAN_FM'],['Sabah FM','SABAH_FM'],['Sarawak FM','SARAWAK_FM'],['Sibu FM','SIBU_FM'],['Miri FM','MIRI_FM']].map(([a,b])=>[a,_sw(b+'.mp3')])],
 ['Inggeris',[['HITZ',_rv('488kt4sbv4uvv')],['Fly FM',_rv('q17aka9mtd3vv')],['MIX',_rv('v5pq3htbv4uvv')],['LITE',_rv('bn4ex8sbv4uvv')],['BFM 89.9',_sw('BFM_SC')],['Cats FM',_rv('51qe53rv0y3vv.m4a')]]],
 ['Cina, Tamil',[['MY FM',_rv('hc3unrtbv4uvv')],['MELODY',_rv('2u1n6dtbv4uvv')],['988',_sw('988_FM.mp3')],['Eight FM',_rv('qp0xrd9mtd3vv')],['goXUAN',_rv('xt9nhzsbv4uvv')],['RAAGA',_rv('1ut6qwtbv4uvv')]]]];
/* samakan alamat strim: https, alamat tetap, dan strim terus */
const kemasStrim=u=>{let m=/^https?:\/\/(?:playerservices|\d+\.live)\.streamtheworld\.com\/(?:api\/livestream-redirect\/)?([^?]+)/.exec(u);if(m)return _sw(m[1]);m=/^https?:\/\/[\w-]+\.rcs\.revma\.com\/([a-z0-9]+(?:\.m4a)?)/.exec(u);if(m)return _rv(m[1]);return/^https:/.test(u)&&!/\.m3u8/.test(u)?u:''};
const kunciStrim=u=>/streamtheworld/.test(u)?u.replace(/\.\w+$/,'').replace(/_SC$/,'').replace(/AAC$/,''):u;
const RAD=(()=>{let el=null,gn=null,cors=1,kini='',st='',gagal='',t=0,lain=null,ambilT=0;const r={get st(){return st},get lain(){return lain},pelayan:'https://de1.api.radio-browser.info'};
 const lapor=x=>{if(x!==st){st=x;r.lukis()}},patut=()=>BOLEHSIAR&&punya('radio')&&(G.rv??.6)>0&&G.rd===3&&G.siaran&&!document.hidden&&!rehat&&$('muka').hidden;
 r.henti=()=>{clearTimeout(t);if(el&&kini){el.pause();el.removeAttribute('src');el.load()}kini='';if(st!=='gagal')lapor('')};
 const rosak=()=>{gagal=kini;r.henti();lapor('gagal')};
 /* iPhone tak benarkan web ubah el.volume, jadi di situ bunyi radio dilalukan ikut Web Audio supaya kuat perlahan boleh dikawal.
    Kalau strim tak izinkan cara tu, main terus dan kuatnya ikut button volume telefon */
 const kunciVol=(()=>{try{const a=new Audio();a.volume=.5;return Math.abs(a.volume-.5)>.01}catch(e){return false}})();
 const kuatkan=(k=1)=>{const v=hadkan((G.rv??.6)*k,0,1);if(gn&&AC)gn.gain.setTargetAtTime(v,AC.currentTime,.04);else if(el)el.volume=v};
 const sedia=()=>{if(el){el.pause();el.removeAttribute('src')}gn=null;const e=el=new Audio();e.preload='none';if(kunciVol&&cors&&audio()){e.crossOrigin='anonymous';gn=AC.createGain();gn.gain.value=G.rv??.6;AC.createMediaElementSource(e).connect(gn).connect(AC.destination)}
  e.addEventListener('playing',()=>{if(!kini||e!==el)return;clearTimeout(t);lapor('main')});e.addEventListener('waiting',()=>kini&&e===el&&lapor('sambung'));e.addEventListener('ended',()=>kini&&e===el&&rosak());
  e.addEventListener('error',()=>{if(!kini||e!==el||!e.getAttribute('src'))return;if(gn){cors=0;const u=kini;kini='';sedia();gagal='';r.segerak();if(kini!==u)rosak()}else rosak()})};
 Object.defineProperty(r,'terhad',{get:()=>kunciVol&&!gn&&!!el});
 /* dipanggil setiap kali keadaan berubah dan pada setiap sentuhan, sebab iPhone hanya benarkan bunyi selepas sentuhan */
 r.segerak=()=>{if(!patut()){if(kini)r.henti();return}const u=G.siaran.u;if(u===gagal||(kini===u&&el&&!el.paused))return;
  if(!el)sedia();
  if(kini!==u){st='';el.src=u;kini=u}kuatkan();lapor('sambung');clearTimeout(t);t=setTimeout(()=>{if(kini===u&&st!=='main')rosak()},20000);
  const j=el.play();if(j)j.catch(e=>{if(kini===u&&e.name==='NotAllowedError'){clearTimeout(t);kini='';lapor('tekan')}})};
 r.kuat=kuatkan;
 r.pasang=x=>{gagal='';st='';if(x.k!=null){G.rd=x.k;suN.rt=0;suN.bar=0}else{G.rd=3;G.siaran={n:x.n,u:x.u,id:x.id}}if(G.rd!==3)r.henti();else if(!BOLEHSIAR)G.rd=4;r.segerak();simpan();r.lukis();if(x.id&&BOLEHSIAR)fetch(`${r.pelayan}/json/url/${x.id}`).catch(()=>{})};
 /* senarai lengkap ikut turutan, untuk butang channel */
 r.senarai=()=>[...(BOLEHSIAR?[...SIARAN.flatMap(k=>k[1].map(([n,u])=>({n,u}))),...(lain||[])]:[]),...SALURAN.map((s,i)=>({n:s.n,k:i}))];
 r.kini=()=>!punya('radio')?'Belum ada radio':G.rd===3?G.siaran?.n||'Radio':G.rd===4?'Radio tutup':SALURAN[G.rd||0].n;
 r.pusing=d=>{if(!punya('radio'))return radioS();const L=r.senarai();let i=L.findIndex(x=>G.rd===3?x.u===G.siaran?.u:x.k===(G.rd||0));if(i<0)i=d>0?-1:0;const x=L[(i+d+L.length)%L.length];desisCari();r.pasang(x)};
 r.muat=async()=>{if(!BOLEHSIAR||(lain&&lain.length)||Date.now()-ambilT<8000)return;ambilT=Date.now();const KR='jom-repair-siaran';try{const a=JSON.parse(localStorage.getItem(KR));if(a&&Date.now()-a.t<864e5){lain=a.l;return r.lukis()}}catch(e){}
  const guna=new Set(SIARAN.flatMap(k=>k[1].map(x=>kunciStrim(x[1])))),nama=new Set(SIARAN.flatMap(k=>k[1].map(x=>x[0].toLowerCase())));
  for(const h of['de1','fi1','all'])try{const p=`https://${h}.api.radio-browser.info`,had=new AbortController(),w=setTimeout(()=>had.abort(),9000),j=await(await fetch(p+'/json/stations/search?countrycode=MY&hidebroken=true&order=clickcount&reverse=true&limit=300',{signal:had.signal})).json();clearTimeout(w);r.pelayan=p;lain=[];
   for(const q of j){const u=kemasStrim(q.url_resolved||q.url||''),n=String(q.name||'').trim().slice(0,32);if(!u||!n||guna.has(kunciStrim(u))||nama.has(n.toLowerCase()))continue;guna.add(kunciStrim(u));nama.add(n.toLowerCase());lain.push({n,u,id:q.stationuuid})}
   try{localStorage.setItem(KR,JSON.stringify({t:Date.now(),l:lain}))}catch(e){}return r.lukis()}catch(e){}
  lain=lain||[];r.lukis()};
 r.lukis=()=>{const n=r.kini(),b=$('radN');if(b&&b.textContent!==n)b.textContent=n;if(modal==='radio')lukisLcd()};
 return r})();
/* kuat radio: sama untuk siaran luar dan lagu dalam game */
function setKuat(v){G.rv=hadkan(Math.round(v*20)/20,0,1);RAD.kuat();RAD.segerak();simpan();if(modal==='radio')lukisKuat()}
function lukisKuat(){const v=G.rv??.6,e=$('rVol');if(!e)return;e.value=v;$('rVn').textContent=Math.round(v*100)+'%';$('rVs').innerHTML=v?IKON.spk:IKON.sepi}
/* belum beli radio: tunjuk apa yang dia dapat dan terus boleh beli */
function radioKunci(){const u=NAIK.find(n=>n.id==='radio');helai(`<div class="kep"><h2>Radio kedai</h2>${X}</div><div class="isi rkc"><i>${IKON.kunci}</i><p class="kata">Kedai kau belum ada radio.</p><p class="jd">Beli radio dulu, baru boleh dengar siaran Malaysia dan lagu dalam game. Pelanggan pun sabar 10% lebih lama.</p><button class="btn" id="rkB"${G.duit<u.kos?' disabled':''}>Beli radio ${rm(u.kos)}</button>${G.duit<u.kos?`<p class="jd">Duit kau baru ${rm(Math.floor(G.duit),0)}.</p>`:''}</div>`,{id:'radio0'});
 $('rkB').onclick=()=>{if(G.duit<u.kos)return;G.duit-=u.kos;G.up.push('radio');W.baru='radio';binaSemula();mulaSuasana();bunyi('naik');RAD.segerak();simpan();hud();radioS()}}
/* bunyi cari siaran bila tukar channel */
function desisCari(){if(G.bunyi&&audio()&&!document.hidden){desis(0,.16,.12,1800,.7,'bandpass',4200);desis(.12,.1,.07,3000,2)}}
const KETST={main:'LIVE',sambung:'Mencari siaran…',gagal:'Siaran ni tak dapat, cuba lain',tekan:'Tekan main'};
let rKat=0;
function lukisLcd(){const e=$('lcd');if(!e)return;const hd=G.rd!==4;$('lcdN').textContent=RAD.kini();$('lcdS').textContent=G.rd===3?(KETST[RAD.st]||''):hd?'Lagu dalam game':'Tekan main untuk pasang';e.classList.toggle('on',G.rd===3?RAD.st==='main':hd);$('rMain').innerHTML=hd&&RAD.st!=='tekan'&&RAD.st!=='gagal'?IKON.henti:IKON.main;$('helai').querySelectorAll('[data-x]').forEach(b=>{const x=radioS.L[+b.dataset.x];b.classList.toggle('on',G.rd===3?x.u===G.siaran?.u:x.k===(G.rd||0))});const L=RAD.senarai(),i=L.findIndex(x=>G.rd===3?x.u===G.siaran?.u:x.k===(G.rd||0));$('jrd').style.left=(L.length>1&&i>=0?4+92*i/(L.length-1):4)+'%'}
function radioS(){if(!punya('radio'))return radioKunci();RAD.muat();const K=[...(BOLEHSIAR?[...SIARAN.map(k=>[k[0],k[1].map(([n,u])=>({n,u}))]),['Lagi',RAD.lain||[]]]:[]),['Lagu game',SALURAN.map((s,i)=>({n:s.n,k:i}))]];if(rKat>=K.length)rKat=0;const L=radioS.L=K[rKat][1];
 helai(`<div class="kep"><h2>Radio</h2>${X}</div><div class="isi radio"><div class="rbadan"><div class="rsp"></div><div id="lcd"><b id="lcdN"></b><span id="lcdS"></span><i class="eq"><u></u><u></u><u></u><u></u><u></u></i></div><div class="rsp"></div><div class="rdail"><i id="jrd"></i></div><div class="rbut"><button id="rBlk" aria-label="Channel sebelum">${IKON.blk}</button><button id="rMain" class="b" aria-label="Main atau henti"></button><button id="rDpn" aria-label="Channel seterusnya">${IKON.dpn}</button></div><div class="rvol"><button id="rVd" aria-label="Perlahankan radio">−</button><i id="rVs"></i><input type="range" id="rVol" min="0" max="1" step=".05" aria-label="Kuat radio"><b id="rVn"></b><button id="rVu" aria-label="Kuatkan radio">+</button></div></div>
 ${BOLEHSIAR?'':`<p class="jd">Siaran langsung tak boleh main dalam pratonton ni. Dalam versi web dan app, ia terus main. Sementara tu, stesen ni boleh dibuka dalam tab lain:</p><div class="stn">${STESEN.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</div>`}
 <div class="cip rc">${K.map((k,i)=>`<button data-kt="${i}" class="${i===rKat?'on':''}">${k[0]}</button>`).join('')}</div><div class="rstn">${L.map((x,i)=>`<button data-x="${i}">${esc(x.n)}</button>`).join('')||`<p class="jd">${RAD.lain?'Tak dapat senarai. Semak internet, lepas tu cuba lagi.':'Mengambil senarai dari radio-browser.info…'}</p>`}</div>${BOLEHSIAR?'<p class="jd" style="margin-top:10px">Siaran terus dari stesen masing masing. Senarai Lagi dari radio-browser.info. Guna data internet.'+(RAD.terhad?' Stesen ni ikut button volume telefon.':'')+'</p>':''}</div>`,{id:'radio',penuh:1});
 const H=$('helai');lukisLcd();H.querySelectorAll('[data-kt]').forEach(b=>b.onclick=()=>{rKat=+b.dataset.kt;bunyi('klik');radioS()});H.querySelector('.rc .on')?.scrollIntoView({inline:'center',block:'nearest'});H.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{desisCari();RAD.pasang(L[+b.dataset.x])});
 $('rBlk').onclick=()=>RAD.pusing(-1);$('rDpn').onclick=()=>RAD.pusing(1);$('rMain').onclick=()=>{if(G.rd===4||RAD.st==='tekan'||RAD.st==='gagal')RAD.pasang(G.siaran&&BOLEHSIAR?G.siaran:{k:0});else{G.rlama=G.rd;RAD.pasang({k:4})}};$('rVol').oninput=e=>setKuat(+e.target.value);$('rVd').onclick=()=>{setKuat((G.rv??.6)-.1);bunyi('klik')};$('rVu').onclick=()=>{setKuat((G.rv??.6)+.1);bunyi('klik')};lukisKuat()}
