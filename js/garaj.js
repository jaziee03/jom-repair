/* GARAJ: projek motor buruk, cawangan, koleksi dan lencana. Juga pelanggan VIP dan notis kemas kini. */

/* MUSIM_BUKA: balik kampung dan raya ditutup dulu, disimpan untuk kemas kini bulan puasa. Tukar jadi true untuk hidupkan. */
const MUSIM_BUKA=false;
/* ---------- musim besar: balik kampung dua hari, lepas tu raya tiga hari ---------- */
const MUSIM={
 kampung:{id:'kampung',n:2,t:'Musim balik kampung',d:'Kedai penuh. Minyak, tayar, rantai dan plug laku keras.',s:{oil:4,tayar:3,tiub:2,rantai:2.5,plug:2.5,padf:2,shoe:2},m:1.45,b:1.08},
 raya:{id:'raya',n:3,t:'Hari raya',d:'Pelanggan ramai, ada yang bagi duit raya.',s:{cermin:2.5,cover:2.5,ekzos:2,lever:1.6,grip:1.6},m:1.3,b:1.2}};
const acaraBesar=()=>{const e=G.ev;return MUSIM_BUKA&&e&&MUSIM[e.id]&&G.hari>=e.a&&G.hari<=e.z?MUSIM[e.id]:null};
const hariMusim=()=>{const m=acaraBesar();return m?`hari ${G.hari-G.ev.a+1} dari ${m.n}`:''};
/* dipanggil setiap pagi. Pulang true kalau hiasan kedai perlu ditukar */
function gerakMusim(){if(!MUSIM_BUKA)return false;const dulu=G.evl||'';if(!G.evn)G.evn=Math.max(G.hari+2,8);if(G.ev&&G.hari>G.ev.z){if(G.ev.id==='kampung')G.ev={id:'raya',a:G.hari,z:G.hari+2};else{G.ev=null;G.evn=G.hari+11;beriLencana('raya')}}
 if(!G.ev&&G.hari>=G.evn)G.ev={id:'kampung',a:G.hari,z:G.hari+1};const k=acaraBesar()?.id||'';G.evl=k;return k!==dulu}
const notaMusim=()=>!MUSIM_BUKA?'':!G.ev&&G.evn===G.hari+1?'Esok musim balik kampung mula. Simpan duit untuk stok minyak, tayar, rantai dan plug.':G.ev?.id==='kampung'&&G.ev.z===G.hari?'Esok raya. Kedai akan dihias, dan pelanggan bagi duit raya.':'';
function duitRaya(c){if(acaraBesar()?.id!=='raya'||Math.random()>.4)return;const a=[2,5,10,20,50][Math.min(4,Math.floor(Math.random()*2.4)+Math.max(0,G.lv-2))];G.duit+=a;hr().tip+=a;setTimeout(()=>terbang(c,'Duit raya +'+rm(a)),500)}
/* baju raya: baju melayu dan songkok, atau tudung batik */
const WRAYA=['#1f8a6a','#7a2f5a','#1c5fa3','#c9852a','#a8323a','#3a7d44','#5a4a9a'];
const bajuRaya=o=>{const w=ambil(WRAYA);return o.j==='p'?{...o,b:w,s:w,pj:1,cor:['batik','#f3dfa2']}:{...o,b:w,s:w,pj:1,kot:1,cor:null,cap:0,jaket:0,...(o.sepet?{}:{t:'songkok',c:'#17181c'})}};
function ketupat(b,x,y,z,c,k=1){b.push([x,y,z],[0,0,PI/4],k);b.plat([[-.1,-.1],[.1,-.1],[.1,.1],[-.1,.1]],.05,c,'d',null,null,{b:.012});for(let i=-1;i<=1;i++){b.kotak(.2,.012,.056,gelapkan(c,.72),'d',[0,i*.055,0]);b.kotak(.012,.2,.056,gelapkan(c,.72),'d',[i*.055,0,0])}b.pop();for(const s of[-1,1])b.paip([[x,y-.13*k,z],[x+s*.03,y-.24*k,z],[x+s*.06*k,y-.34*k,z]],.01*k,c,'d',4,5)}
function pelita(b,x,z){b.sil(.022,.03,.62,'#b98a4a','d',[x,.31,z],null,8);b.larik([[0,0],[.05,.0],[.06,.07],[.035,.11],[.014,.13],[0,.13]],'#d8a42a','m',[x,.62,z],null,14);b.bola(.028,'#ffcf5a','g',[x,.785,z],[.75,1.7,.75],10);b.bola(.014,'#ff7a1f','g',[x,.775,z+.012],[.8,1.5,.8],8)}
/* hiasan musim, motor projek dan motor pameran. Semua di luar laluan pelanggan */
const sudutProjek=(lv,w)=>lv===1?[7.1,-1.9]:lv===2?[6.7,-1.7]:[w/2+1.75,.7];
function hiasBesar(b,lv,w0){const w=w0||[0,7.4,9.2][lv],e=acaraBesar(),G0=W.kedai;W.projek=null;
 if(e){const raya=e.id==='raya',yz=lv===1?[2.28,1.52]:lv===2?[2.6,1.36]:[lv===5?3.55:2.98,1.75],x0=lv===1?-2.5:lv===2?-3.3:-w/2+.1,x1=lv===1?2.4:lv===2?4.1:w/2-.1,n=Math.round((x1-x0)/.62);
  if(raya){for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;b.paip([[x,yz[0],yz[1]],[x,yz[0]-.1-(i%2)*.14,yz[1]]],.006,'#d8b04a','d',2,4);ketupat(b,x,yz[0]-.22-(i%2)*.14,yz[1],i%2?'#e8b52a':'#4f9a3a',lv===5?1.25:1.05)}
   const X=lv<3?[-4.6,5.2]:[-w/2-.55,w/2+.35];for(const x of X)for(let i=0;i<3;i++)pelita(b,x,3.55+i*.55)}
  const bx=lv===1?-6.6:lv===2?-7:-w/2-3.4,bz=4.35;for(const s of[-1,1]){b.sil(.05,.06,3.3,'#c9a55a','d',[bx+s*1.85,1.65,bz],null,9);if(raya)for(let i=0;i<3;i++)ketupat(b,bx+s*1.85,2.95-i*.42,bz+.1,['#e8b52a','#4f9a3a','#d8443a'][i],1.1)}
  const p=raya?papan(3.6,1.15,[['SELAMAT','#ffe08a',.3],['HARI RAYA','#ffffff',.46]],'#1f7a4a',{tepi:'#ffe08a'}):papan(3.6,1.15,[['BALIK KAMPUNG','#ffffff',.4],['SERVIS DULU, JALAN SELAMAT','#ffe08a',.24]],'#c2412a',{tepi:'#ffffff'});p.position.set(bx,2.55,bz+.06);G0.add(p);b.kotak(3.66,1.2,.05,'#8a6238','d',[bx,2.55,bz])}
 const[px,pz]=sudutProjek(lv,w),pm=G.pm||[];
 if(G.pj){const M=buatMotor(G.pj.m,warnaPj()),v=karatPj();if(v>0)M.traverse(o=>{if(o.isMesh&&o.geometry.attributes.color)o.geometry=karat(o.geometry,v)});M.position.set(px+.1,.03,pz);M.rotation.y=.35;G0.add(M);W.projek=M;b.kotak(2.5,.03,1.3,G.pj.w?'#3f4a50':'#2f6fb0','d',[px+.1,.015,pz],[0,.35,0]);petiAlat(b,px-.7,pz-.95,.2);krat(b,px+.75,0,pz-.85,'#d8641c');if(!G.pj.w){b.push([px+1.25,0,pz+.35]);for(let i=0;i<2;i++){b.push([0,.05+i*.09,0],[PI/2,0,0],CM);tayar3(b,28,8,0);b.pop()}b.pop()}}
 pm.forEach((q,i)=>{const x=px+.2+i*2.05,z=pz-(lv<3?1.8:2.3);if(!i)W.pamer=[x+(pm.length-1),.7,z];b.plat(bulat4(1.75,1.15,.12),.16,'#f2f4f4','g',[x,.09,z],[PI/2,0,0],{b:.03});b.plat(bulat4(1.77,1.17,.12),.05,'#ff8a34','g',[x,.06,z],[PI/2,0,0]);motorPajang(b,q.m,q.w,x,.175,z,.55);b.bola(.001,'#ffffff','d',[x,0,z],null,5)})}

/* ---------- pelanggan VIP ---------- */
const VIPN=[['Datuk Rahim','l',{k:'#b57d55',b:'#20242c',s:'#20242c',t:'songkok',mis:1,tua:1,perut:.5}],['Puan Sri Laila','p',{k:'#d7a277',b:'#6b2f4a',s:'#6b2f4a',t:'tudung',c:'#e8d2a0',pj:1}],['Tauke Lim','l',{k:'#e2b48b',b:'#2a2f38',s:'#2a2f38',t:'rambut',sepet:1,cermin:'#8a6a2c',tua:1,c:'#8f8f8f'}],['Dr. Priya','p',{k:'#8a5a3c',b:'#f1f1ee',s:'#2b3140',t:'panjang',c:'#140f0e'}],['Encik Faris','l',{k:'#c68e62',b:'#1c2f4a',s:'#1c2f4a',t:'pacak',cermin:'#17181c',muda:1}],['Datin Mei','p',{k:'#ecc6a2',b:'#1f4a44',s:'#26282d',t:'sanggul',c:'#1a1412',sepet:1}]];
function jadualVip(){G.vt=G.lv>=2&&(!G.vp||Math.random()<.55)?Math.round(rnd(18,68))/100:0}
function datangVip(){const L=motorBuka().sort((a,b)=>MOTOR[b].lv-MOTOR[a].lv).slice(0,5),n=P.length;datang({vip:1,m:ambil(L)});if(P.length===n)return false;const c=P[P.length-1];umum('VIP datang!',`${c.nama} nak cepat, bayar besar.`,4200);bunyi('kilat');setTimeout(()=>bunyi('kilat'),260);return true}
/* barang VIP: utamakan kerja rumit dan barang yang ada stok */
function buatItemVip(m,guna){const J=jenisBuka().filter(t=>!guna.includes(t)&&skuMotor(t,m)),R=J.filter(t=>RUMIT.has(t)&&stokSku(skuMotor(t,m).id)),S=J.filter(t=>stokSku(skuMotor(t,m).id)),L=!guna.length&&R.length?R:S.length?S:J;const t=ambil(L.length?L:J),it=buatItem(m,J.filter(x=>x!==t).concat(guna));it.pasang=true;it.mahu*=1.8;it.simptom=false;return it}
function bayarVip(c,q){if(!c.vip||c.vipB)return 0;c.vipB=1;if(q<.5){ubahRep(2,.03);umum(c.nama,'Hmm, longgar ni. Tak ada bonus.',3000);return 0}const u=c.items.reduce((a,i)=>a+(i.jadi?upahKerja(i):0),0),b=bundar((c.beli*.6+u*1.6+[0,15,40,90,180,320][G.lv]*nilaiKedai())*(q>=.85?1.25:1));G.duit+=b;hr().tip+=b;G.vp=(G.vp||0)+1;ubahRep(5,.05);setTimeout(()=>{umum(c.nama+' puas hati',`Bonus VIP ${rm(b)}`,3600);bunyi('kilat')},900);semakLencana();return b}

/* ---------- projek motor buruk ---------- */
const PJN=[0,0,4,5,6,7],PJU=[0,0,150,330,650,1150],HADPJ=2;
/* karat dan habuk: campur warna ikut bintik rawak pada bucu */
const _hs=(()=>{const r=rawak(88),a=new Float32Array(4096);for(let i=0;i<4096;i++)a[i]=r();return a})(),_ns=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let u=x-i,v=y-j,w=z-k;u*=u*(3-2*u);v*=v*(3-2*v);w*=w*(3-2*w);const n=i*73+j*1571+k*2311,H=_hs,a=H[n&4095],b=H[n+73&4095],c=H[n+1571&4095],d=H[n+1644&4095],e=H[n+2311&4095],f=H[n+2384&4095],g=H[n+3882&4095],h=H[n+3955&4095],p=a+(b-a)*u,q=c+(d-c)*u,r=e+(f-e)*u,s=g+(h-g)*u,l=p+(q-p)*v;return l+(r+(s-r)*v-l)*w};
function karat(G0,v){const g=G0.clone();g.T=G0.T;const P0=g.attributes.position.array,C=g.attributes.color.array=G0.attributes.color.array.slice(),a=HIJ.w('#8a4520'),d=HIJ.w('#8f7c62'),n=P0.length/3,R=G0.boundingSphere.radius,f=5.5/Math.max(.3,R);for(let i=0;i<n;i++){const j=i*3,x=P0[j]*f,y=P0[j+1]*f,z=P0[j+2]*f,q=_ns(x*2.1+3,y*2.1,z*2.1)*.6+_ns(x*6,y*6+9,z*6)*.4,t=Math.max(0,Math.min(1,(q-(1-v*.92)*.72)/.16))*.88,h=v*.34;for(let k=0;k<3;k++){const kk='rgb'[k];let c=C[j+k];c+=(d[kk]*.8-c)*h;c+=(a[kk]*(.6+q*.7)-c)*t;C[j+k]=c}}g.setAttribute('color',new T3.BufferAttribute(C,3));return g}
const segarProjek=()=>{const o=W.projek;if(!o||!G.pj)return binaSemula();const M=buatMotor(G.pj.m,warnaPj()),v=karatPj();if(v>0)M.traverse(m=>{if(m.isMesh&&m.geometry.attributes.color)m.geometry=karat(m.geometry,v)});M.position.copy(o.position);M.rotation.y=o.rotation.y;W.kedai.remove(o);o.traverse(m=>{if(m.isMesh)m.geometry.dispose()});W.kedai.add(M);W.projek=M};
const karatPj=()=>{const p=G.pj;return!p||p.w?0:Math.max(.1,.74*(1-p.i/p.k.length*.8))},warnaPj=()=>G.pj.w||G.pj.a;
function pilihanPj(){if(!G.pjo||G.hari>=G.pjo.h||G.pjo.lv!==G.lv||G.pjo.t!==TPi){const M=motorBuka().sort(()=>Math.random()-.5),L=[];while(L.length<3&&M.length){const m=M.pop(),J=jenisBuka().filter(t=>t!=='cover'&&skuMotor(t,m)),k=[];while(k.length<Math.min(PJN[Math.max(2,G.lv)],J.length)){const t=pilihBerat(J.filter(t=>!k.includes(t)),t=>RUMIT.has(t)?3:1);k.push(t)}const s=k.reduce((a,t)=>a+kosSku(skuMotor(t,m),0),0);L.push({m,a:ambil(MOTOR[m].warna),k,h:Math.round((60+s*.35+ASAL_M[m]*22)*TP.h/5)*5})}G.pjo={h:G.hari+3,lv:G.lv,t:TPi,L}}return G.pjo.L}
/* nilai jualan: balik modal, campur upah ikut tahap dan berapa kemas kerja */
function nilaiPj(p=G.pj){const s=p.k.reduce((a,t)=>a+kosSku(skuMotor(t,p.m),0),0),q=p.i?p.q/p.i:1,u=Math.max(PJU[Math.max(2,p.lv||G.lv)]*(p.h1||1),(G.un||0)*.8);return Math.round((p.h+s*1.15+u*(1+.05*ASAL_M[p.m]))*(.62+.5*Math.min(1,q)))}
const kerjaHariNi=()=>G.pj&&G.pj.d===G.hari?G.pj.n||0:0,bolehKerja=()=>G.pj&&!G.pj.w&&G.pj.i<G.pj.k.length&&kerjaHariNi()<HADPJ;
/* lepas Garaj ditutup, kamera tunjuk motor yang baru berubah */
let sorotG=0;const sorotKan=()=>{const p=sorotG===2?W.pamer:sorotG===1&&W.projek?W.projek.position.toArray():null;sorotG=0;if(p){p[1]=.7;W.sorot={p,t:0,d:3.2}}};
function beliPj(i){const o=pilihanPj()[i];if(!o||G.pj||G.duit<o.h)return;G.duit=bul2(G.duit-o.h);G.pj={m:o.m,a:o.a,k:o.k,h:o.h,i:0,q:0,w:null,lv:G.lv,h1:TP.h};G.pjo=null;bunyi('duit');binaSemula();sorotG=1;simpan();garajS('projek')}
/* satu bahagian: guna stok kalau ada, kalau tak beli terus */
function baikiPj(){const p=G.pj;if(!bolehKerja())return;const t=p.k[p.i],s=skuMotor(t,p.m),g=[1,0].find(g=>(G.stok[s.id+'|'+g]||0)>0);if(g===undefined){const k=hargaBorong(s,0);if(G.duit<k)return umum('Duit tak cukup',`${SP[t].n} ${rm(k)}`,2200);G.duit=bul2(G.duit-k)}else ubahStok(s.id+'|'+g,-1);
 modal=null;$('helai').hidden=true;$('helai').innerHTML='';const c={id:-9,projek:1,nama:'Projek',m:p.m,w:p.a,g:new T3.Group(),items:[{t,sku:s.id,jadi:1,pasang:1,gr:g??0}],i:0,st:'projek',beli:0};c.g.position.set(0,0,1);mulaBaiki(c)}
function siapBahagianPj(c,q){const p=G.pj;if(!p)return garajS('projek');if(p.d!==G.hari){p.d=G.hari;p.n=0}p.n++;p.i++;p.q+=q;G.jum.baiki++;bunyi('naik');segarProjek();sorotG=1;simpan();garajS('projek');umum(p.i>=p.k.length?'Enjin dah hidup balik!':q>=.85?'Kerja kemas!':q>=.5?'Boleh la':'Kerja longgar',p.i>=p.k.length?'Semua bahagian siap. Sekarang pilih warna cat.':`${p.i} dari ${p.k.length} bahagian siap`,2600)}
const CATX=['#f2c21a','#f4f5f5','#0f8f86','#e0641c'];
function catPj(w){const p=G.pj;if(!p||p.i<p.k.length||p.w)return;p.w=w;p.b=null;G.pjs=(G.pjs||0)+1;bunyi('naik');binaSemula();sorotG=1;simpan();semakLencana();garajS('projek')}
function pembeliPj(){const p=G.pj;if(!p.b||p.b.h!==G.hari){const v=nilaiPj(p),L=NAMA.slice().sort(()=>Math.random()-.5).slice(0,3);p.b={h:G.hari,L:L.map((n,i)=>[n,Math.round(v*[rnd(.86,.96),rnd(.95,1.06),rnd(1.02,1.2)][i])]).sort(()=>Math.random()-.5)}}return p.b.L}
function jualPj(h){const p=G.pj;if(!p?.w)return;G.duit=bul2(G.duit+h);hr().pj=(hr().pj||0)+h;ubahRep(5,.03);G.pj=null;sorotG=0;W.sorot=null;bunyi('duit');binaSemula();simpan();semakLencana();garajS('projek');umum('Motor dah terjual',`Dapat ${rm(h)}`,3000)}
function pamerPj(){const p=G.pj;G.pm=G.pm||[];if(!p?.w||G.pm.length>=3)return;G.pm.push({m:p.m,w:p.w,h:nilaiPj(p)});G.pj=null;bunyi('naik');binaSemula();sorotG=2;simpan();semakLencana();garajS('projek');umum('Dah dipamerkan','Pelanggan 4% lebih ramai untuk setiap motor pameran.',3200)}
function jualPamer(i){const q=G.pm?.[i];if(!q)return;G.pm.splice(i,1);G.duit=bul2(G.duit+q.h);hr().pj=(hr().pj||0)+q.h;bunyi('duit');binaSemula();simpan();garajS('projek')}

/* ---------- koleksi dan lencana ---------- */
function rekodBaiki(c,q){G.kl=G.kl||{};G.kl[c.m]=(G.kl[c.m]||0)+1;G.kms=q>=.85?(G.kms||0)+1:0;semakLencana()}
/* h = hadiah duit. Makin susah makin besar. Yang boleh dapat hari pertama kecil sikit supaya tahap awal tak terlangkau */
const LENCANA=[
 {id:'plg100',h:200,n:'Kedai Famous',d:'Layan 100 pelanggan',s:()=>G.jum.plg>=100,p:()=>[G.jum.plg,100]},
 {id:'plg1000',h:2000,n:'Lagenda Kampung',d:'Layan 1,000 pelanggan',s:()=>G.jum.plg>=1000,p:()=>[G.jum.plg,1000]},
 {id:'baiki50',h:300,n:'Tangan Emas',d:'Baiki 50 motor',s:()=>G.jum.baiki>=50,p:()=>[G.jum.baiki,50]},
 {id:'bin5',h:300,n:'Lima Bintang',d:'Kedai capai 4.9 bintang',s:()=>G.rep>=4.9,p:()=>[Math.round(G.rep*10)/10,4.9]},
 {id:'lv5',h:1000,n:'Tauke Besar',d:'Siap pasaraya tahap 5',s:()=>lvTinggi()>=5,p:()=>[lvTinggi(),5]},
 {id:'pj1',h:200,n:'Dari Karat ke Kilat',d:'Siapkan satu projek motor',s:()=>(G.pjs||0)>=1},
 {id:'pj5',h:1000,n:'Raja Projek',d:'Siapkan 5 projek motor',s:()=>(G.pjs||0)>=5,p:()=>[G.pjs||0,5]},
 {id:'pamer',h:500,n:'Galeri Penuh',d:'Pamer 3 motor serentak',s:()=>(G.pm||[]).length>=3,p:()=>[(G.pm||[]).length,3]},
 {id:'vip1',h:200,n:'Orang Kenamaan',d:'Puaskan hati seorang VIP',s:()=>(G.vp||0)>=1},
 {id:'vip10',h:800,n:'Pilihan VIP',d:'Puaskan hati 10 VIP',s:()=>(G.vp||0)>=10,p:()=>[G.vp||0,10]},
 ...(MUSIM_BUKA?[{id:'raya',h:500,n:'Beraya di Bengkel',d:'Buka kedai sampai habis raya',s:()=>false}]:[]),
 {id:'cw1',h:1500,n:'Dua Kedai',d:'Buka cawangan pertama',s:()=>cawSemua().length>=2},
 {id:'cw4',h:5000,n:'Empayar Moto',d:'Buka semua cawangan',s:()=>cawSemua().length>=4,p:()=>[cawSemua().length,4]},
 {id:'kl15',h:1500,n:'Kenal Semua Motor',d:'Baiki sendiri semua 15 model',s:()=>Object.keys(G.kl||{}).length>=15,p:()=>[Object.keys(G.kl||{}).length,15]},
 {id:'kemas',h:300,n:'Tak Pernah Silap',d:'10 kerja kemas berturut turut',r:1,s:()=>(G.kms||0)>=10},
 {id:'malam',h:100,n:'Burung Hantu',d:'Main lepas pukul 12 malam',r:1,s:()=>new Date().getHours()<4},
 {id:'kucing',h:100,n:'Kawan Si Oyen',d:'Usap kucing kedai',r:1,s:()=>false}];
let LQ=[],lqT=0;
function beriLencana(id,diam){G.bg=G.bg||{};if(G.bg[id])return false;const l=LENCANA.find(x=>x.id===id);if(!l)return false;G.bg[id]=G.hari;tambahHadiah('bg:'+id,'Lencana: '+l.n,l.h);if(!diam)LQ.push(l);return true}
function semakLencana(diam){const L=[];for(const l of LENCANA)if(l.s()&&beriLencana(l.id,diam))L.push(l);return L}
/* simpanan lama: lencana yang dah dapat dibayar beza hadiah baru, sekali saja */
function tambahHadiahLama(){if(G.lh)return 0;G.lh=1;const v=LENCANA.reduce((a,l)=>a+(G.bg?.[l.id]?Math.max(0,l.h-20*lvTinggi()):0),0);if(v)G.duit=bul2(G.duit+v);return v}
/* papar satu satu, tunggu notis lain habis */
function paparLencana(dt){if((lqT-=dt)>0)return;const e=$('lcn');if(!e.hidden){e.hidden=true;lqT=.4;return}if(!LQ.length||BK||rehat||$('umum').classList.contains('on')||$('hud').hidden)return;const l=LQ.shift();e.innerHTML=`<i>${IKON.piala}</i><span><b>${l.n}</b>${l.d}. Hadiah <strong>${rm(l.h)}</strong> dalam kotak Hadiah</span>`;e.hidden=false;lqT=3.4;bunyi('naik')}
/* tekan kucing */
function usapKucing(x,y){if(modal||rehat||!W.kucing?.parent)return;const p=W.kucing.getWorldPosition(new T3.Vector3()),[a,b,ok]=keSkrin(p.x,p.y+.12,p.z);if(!ok||Math.hypot(a-x,b-y)>34)return;terbang({g:{position:p}},'Meow!');bunyi('klik');beriLencana('kucing')}

/* ---------- skrin Garaj ---------- */
let gTab='projek';
const bar2=(a,b)=>`<div class="pbar"><i style="width:${hadkan(a/b,0,1)*100}%"></i><span>${Math.min(a,b).toLocaleString('en-MY')} / ${b.toLocaleString('en-MY')}</span></div>`;
function isiProjek(){if(G.lv<2&&!G.pj&&!(G.pm||[]).length)return`<p class="kata">Beli motor buruk, baiki satu satu sampai kilat, lepas tu jual atau pamer depan kedai.</p><p class="jd">Dibuka bila kedai naik ke tahap 2.</p>`;
 const p=G.pj;let a='';
 if(!p)a=`<p class="kata">Pilih motor buruk untuk dihidupkan balik.</p><p class="jd">Baiki sampai ${HADPJ} bahagian sehari. Makin kemas kerja kau, makin mahal harga jual. Pilihan bertukar setiap tiga hari.</p>${pilihanPj().map((o,i)=>`<div class="pjk">${im('k:'+o.m+':'+o.a+':70')}<div><h3>${MOTOR[o.m].n}</h3><p>${o.k.length} bahagian rosak</p><p>Anggaran jual <b>${rm(nilaiPj({...o,i:0,q:0,lv:G.lv,h1:TP.h}))}</b></p></div><button class="btn" data-pjb="${i}"${G.duit<o.h?' disabled':''}>${rm(o.h)}</button></div>`).join('')}`;
 else if(!p.w){const siap=p.i>=p.k.length,t=p.k[p.i],s=t&&skuMotor(t,p.m),ada=s&&stokSku(s.id),k=s&&hargaBorong(s,0),v=karatPj()>.5?70:karatPj()>.28?40:15;
  a=`<div class="pjb">${im('k:'+p.m+':'+p.a+':'+v)}</div><h3 class="pjt">${MOTOR[p.m].n}</h3>${bar2(p.i,p.k.length)}<div class="pjl">${p.k.map((t,i)=>`<span class="${i<p.i?'ok':i===p.i?'kini':''}">${im(skuMotor(t,p.m).id+'|0')}<b>${nm(SP[t].n)}</b>${i<p.i?`<em>${IKON.ok}</em>`:''}</span>`).join('')}</div>
  ${siap?`<h3 class="jt">Pilih warna cat</h3><div class="wrn">${[...new Set([...MOTOR[p.m].warna,...CATX])].slice(0,8).map(w=>`<button data-w="${w}" aria-label="Warna ${w}">${im('m:'+p.m+':'+w)}<i style="background:${w}"></i></button>`).join('')}</div>`:bolehKerja()?`<button class="btn bsr" id="pjB">${IKON.spana} Pasang ${nm(SP[t].n)}</button><p class="jd tgh">${ada?`Guna stok kau, ada ${ada}`:`Tak ada stok, beli terus ${rm(k)}`}. Boleh buat ${HADPJ-kerjaHariNi()} lagi hari ni. ${p.i===p.k.length-1?'Ni bahagian terakhir, lepas tu baru hidupkan enjin.':'Enjin boleh hidup bila semua bahagian siap.'}</p>`:`<p class="nt ok">Cukup untuk hari ni. Sambung esok pagi.</p>`}`}
 else a=`<div class="pjb">${im('m:'+p.m+':'+p.w)}</div><h3 class="pjt">${MOTOR[p.m].n} dah macam baru!</h3><h3 class="jt">Siapa nak beli?</h3><div class="hrg">${pembeliPj().map(([n,h])=>`<button data-jl="${h}"><span style="color:inherit"><b>${esc(n)}</b><span>${h>=nilaiPj()*1.02?'Suka sangat':h>=nilaiPj()*.95?'Harga pasaran':'Cuba nasib'}</span></span><em>${rm(h)}</em></button>`).join('')}</div><p class="jd">Tawaran bertukar esok kalau kau nak tunggu.</p><button class="btn b lbr" id="pjP"${(G.pm||[]).length>=3?' disabled':''}>${(G.pm||[]).length>=3?'Tempat pameran dah penuh':'Pamer depan kedai, pelanggan +4%'}</button>`;
 const pm=G.pm||[];return a+(pm.length?`<h3 class="jt">Motor pameran (${pm.length}/3)</h3>${pm.map((q,i)=>`<div class="pjk">${im('m:'+q.m+':'+q.w)}<div><h3>${MOTOR[q.m].n}</h3><p>Pelanggan 4% lebih ramai</p></div><button class="btn p" data-pmj="${i}">Jual ${rm(q.h)}</button></div>`).join('')}`:'')}
function isiCaw(pagi){const L=cawLain(),b=bolehCaw();return`<p class="kata">${pagi?'Pilih satu sebelum mula hari ni. Kedai lain terus berjalan kalau ada pekerja jaga.':b?'Satu duit, banyak kedai. Kedai yang kau tinggal terus berjalan kalau ada pekerja jaga.':`Siapkan kedai Kampung sampai tahap 5 dulu. Sekarang tahap ${lvDi('asal')}.`}</p>${G.buka&&b?'<p class="nt">Tutup kedai hari ni dulu, baru boleh pindah atau buka cawangan.</p>':''}${Object.keys(TEMPAT).map(id=>{const T=TEMPAT[id],kini=id===TPi,s=kini?G:L[id];return`<div class="cwk ${id}${s?'':' tutupC'}"><div class="gbr"><i></i><b>${T.n}</b>${kini?'<em>Kau di sini</em>':''}</div><div class="cwi"><p>${T.d}</p>${T.h>1?`<p class="jd">Harga jual ${pct(T.h-1)}% lebih tinggi, kos naik tahap ${T.k} kali ganda.</p>`:''}${s?`<p><b>Tahap ${s.lv}</b>, ${s.pk.length} pekerja, ${s.rep.toFixed(1)} bintang${kini?'':untungCaw(s)?`. Masuk <b class="u">${rm(untungCaw(s))}</b> sehari`:s.pk.length?'':'. <b class="x">Tak ada pekerja, kedai tutup</b>'}</p>`:''}${kini?pagi?`<button class="btn" id="cwK">Kekal di sini</button>`:'':s?`<button class="btn b" data-cwp="${id}"${G.buka?' disabled':''}>Pergi ke sini</button>`:G.duit<T.buka&&b?`<p class="jd">Kos buka ${rm(T.buka)}. Kumpul ${rm(Math.ceil(T.buka-G.duit))} lagi.</p>`:`<button class="btn${pagi?' p':''}" data-cwb="${id}"${!b||G.buka||G.duit<T.buka?' disabled':''}>Buka cawangan ${rm(T.buka)}</button>`}</div></div>`}).join('')}`}
function isiKoleksi(){const k=G.kl||{},b=G.bg||{};return`<h3 class="jt">Motor yang kau dah baiki (${Object.keys(k).length}/15)</h3><p class="jd">Baiki sendiri untuk buka. 10 kali dapat bingkai emas.</p><div class="klk">${Object.keys(MOTOR).map(m=>`<div class="${k[m]>=10?'emas':k[m]?'ada':''}">${im((k[m]?'m:':'g:')+m+':'+MOTOR[m].warna[0])}<b>${k[m]?MOTOR[m].n:'?'}</b><span>${k[m]?k[m]+' kali':'Belum'}</span></div>`).join('')}</div><h3 class="jt">Lencana (${Object.keys(b).length}/${LENCANA.length})</h3><p class="jd">Setiap lencana ada hadiah duit. Tuntut dalam kotak Hadiah di atas skrin.</p><div class="lck">${LENCANA.map(l=>{const a=b[l.id],p=!a&&l.p?l.p():null;return`<div class="${a?'ada':''}"><i>${a||!l.r?IKON.piala:IKON.kunci}</i><div><b>${a||!l.r?l.n:'Lencana rahsia'}</b><span>${a||!l.r?l.d:'Cari sendiri macam mana nak dapat'}</span><em>${a?(G.td||[]).some(x=>x.k==='bg:'+l.id)?'Belum tuntut':'Dah dapat':'Hadiah'} ${rm(l.h)}</em>${p?bar2(p[0],p[1]):''}</div></div>`}).join('')}</div>`}
function garajS(t){if(t)gTab=t;if(modal!=='garaj'&&!sorotG)$('umum').classList.remove('on');const T=[['projek','Projek'],['cawangan','Cawangan'],['koleksi','Koleksi']],lama=modal==='garaj'?$('helai').querySelector('.isi')?.scrollTop:0,sm=garajS.t===gTab;garajS.t=gTab;
 helai(kepala('Garaj')+`<div class="gred dua tiga">${T.map(([k,n])=>`<button data-gt="${k}" class="${k===gTab?'on':''}">${n}</button>`).join('')}</div><div class="isi">${gTab==='projek'?isiProjek():gTab==='cawangan'?isiCaw():isiKoleksi()}</div>`,{id:'garaj',penuh:1,tutup:()=>{tutup();sorotKan()}});const H=$('helai');if(sm&&lama)H.querySelector('.isi').scrollTop=lama;
 const ik=(s,f)=>H.querySelectorAll(s).forEach(b=>b.onclick=()=>f(b));
 ik('[data-gt]',b=>{bunyi('kertas');garajS(b.dataset.gt)});ik('[data-pjb]',b=>beliPj(+b.dataset.pjb));ik('#pjB',()=>baikiPj());ik('[data-w]',b=>catPj(b.dataset.w));ik('[data-jl]',b=>jualPj(+b.dataset.jl));ik('#pjP',()=>pamerPj());ik('[data-pmj]',b=>jualPamer(+b.dataset.pmj));
 ik('[data-cwb]',b=>{const id=b.dataset.cwb;if(!b.dataset.y){b.dataset.y=1;b.textContent=`Betul? Tekan sekali lagi, ${rm(TEMPAT[id].buka)}`;return}if(bukaCaw(id)){tutup();bunyi('naik');umum('Cawangan '+TP.n,'Mula balik dari bawah, tapi harga jual lebih tinggi.',4200);setTimeout(()=>{if(!modal&&!G.buka)borong()},3000)}});
 ik('[data-cwp]',b=>{if(pindahCaw(b.dataset.cwp)){tutup();bunyi('naik');umum(TP.n,TAHAP[G.lv-1].n+', '+G.pk.length+' pekerja',2600);setTimeout(()=>{if(!modal&&!G.buka)borong()},2200)}})}
/* setiap pagi sebelum borong: pilih kedai mana hari ni, atau buka cawangan baru kalau duit cukup.
   Player satu kedai yang tolak tawaran ditanya semula tiga hari lepas tu, supaya tak menyemak */
function pagiCaw(){const ada=Object.keys(cawLain()).length,mampu=Object.keys(TEMPAT).some(id=>!lvDi(id)&&G.duit>=TEMPAT[id].buka);if(G.duit>=0&&bolehCaw()&&(ada||(mampu&&G.hari>=(G.cwt||0))))pilihCawS();else bukaPagi()}
function pilihCawS(){const kekal=()=>{G.cwt=G.hari+3;tutup();bukaPagi()},lepas=(a,b)=>{tutup();bunyi('naik');umum(a,b,2600);setTimeout(()=>{if(!modal&&!G.buka&&!rehat)bukaPagi()},1900)};
 helai(kepala('Buka kedai mana hari ni?')+`<div class="isi pgc">${isiCaw(1)}</div>`,{id:'pagicaw',penuh:1,tutup:kekal});const H=$('helai');H.querySelector('.isi').prepend(H.querySelector('.kata'));const ini=H.querySelector('#cwK').closest('.cwk');H.querySelector('.kata').after(ini);
 $('cwK').onclick=()=>{bunyi('klik');kekal()};H.querySelectorAll('[data-cwp]').forEach(b=>b.onclick=()=>{if(pindahCaw(b.dataset.cwp))lepas(TP.n,TAHAP[G.lv-1].n+', '+G.pk.length+' pekerja')});
 H.querySelectorAll('[data-cwb]').forEach(b=>b.onclick=()=>{const id=b.dataset.cwb;if(!b.dataset.y){b.dataset.y=1;b.textContent=`Betul? Tekan sekali lagi, ${rm(TEMPAT[id].buka)}`;return}if(bukaCaw(id))lepas('Cawangan '+TP.n,'Mula balik dari bawah, tapi harga jual lebih tinggi.')})}
/* angka merah pada butang Garaj */
const nGaraj=()=>(G.lv>=2&&(bolehKerja()||(G.pj&&!G.pj.w&&G.pj.i>=G.pj.k.length))?1:0)+(bolehCaw()&&Object.keys(TEMPAT).some(id=>!lvDi(id)&&G.duit>=TEMPAT[id].buka)?1:0);

/* ---------- notis kemas kini ---------- */
const BAHARU=[['motor','Litar Drag','Butang Litar baru di bawah skrin. Beli motor buruk, pilih Bina motor lumba, pasang barang performance dan lawan 6 kelas sampai Raja Litar.'],['awan','Cuaca','Panas, mendung, hujan dan ribut. Setiap cuaca ubah barang yang laku. Tengok ramalan esok masa beli stok.'],['piala','Cabaran mingguan','3 cabaran baru setiap Isnin, sama untuk semua player. Siapkan untuk dapat hadiah.'],['bin','Kotak hadiah','Hadiah lencana dan cabaran tak masuk terus. Tekan kotak hadiah di atas skrin untuk tuntut.']];
function kemasS(siap){helai(`<div class="kep tb"><h2>Apa yang baru</h2><span class="d" style="color:inherit">v${VER}</span></div><div class="isi">${tahunBaru()}<p class="kata">Game dah dikemas kini. Kedai, duit dan stok kau semua masih ada.</p><div class="bhr">${BAHARU.map(([k,n,d])=>`<div><i>${IKON[k]}</i><p><b>${n}</b>${d}</p></div>`).join('')}</div><p class="jd">Litar Drag ada butang sendiri di bawah skrin. Cabaran dan hadiah dalam kotak hadiah di atas skrin.</p></div><div class="kaki"><button class="btn" id="kmT">Jom main</button></div>`,{id:'kemas',penuh:1});$('kmT').onclick=()=>{bunyi('klik');G.nv=VER;siap();simpan()}}
