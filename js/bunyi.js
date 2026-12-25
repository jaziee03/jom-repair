/* BUNYI: enjin dibina dari rakaman motor sebenar dan alat dari rakaman bebas guna (folder bunyi/, sumber dalam LESEN.txt).
   Suasana dan ganti sementara dihasilkan terus dengan Web Audio.
   SFX = bunyi kerja, SUASANA = bunyi tempat (kampung, bangsal, kedai, pasaraya) */
let AC=null,OUT=null,SFXG,AMB,BIS,JLN;
const NB={};
function audio(){if(AC)return AC;try{AC=new(window.AudioContext||webkitAudioContext)()}catch(e){return null}
 OUT=AC.createDynamicsCompressor();OUT.threshold.value=-14;OUT.ratio.value=5;OUT.connect(AC.destination);SFXG=AC.createGain();AMB=AC.createGain();SFXG.connect(OUT);AMB.connect(OUT);/* semua enjin di jalan lalu sini, disenyapkan bila skrin lain dibuka */JLN=AC.createGain();JLN.connect(SFXG);kuat();setTimeout(muatSemuaEnjin,60);muatAlat();
 const n=AC.sampleRate*3,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;BIS=b;return AC}
function kuat(){if(!AC)return;SFXG.gain.setTargetAtTime(G.bunyi?.9:0,AC.currentTime,.05);AMB.gain.setTargetAtTime(G.suasana?.55:0,AC.currentTime,.3)}
const tapis=(ty,f,q=1)=>{const x=AC.createBiquadFilter();x.type=ty;x.frequency.value=f;x.Q.value=q;return x},gan=(v,k)=>{const g=AC.createGain();g.gain.value=v;if(k)g.connect(k);return g};
function nada(f,a,d,ty='sine',v=.12,f2,out=SFXG){const t=AC.currentTime+a,o=AC.createOscillator(),g=gan(0,out);o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.008,d*.2));g.gain.exponentialRampToValueAtTime(.0006,t+d);o.connect(g);o.start(t);o.stop(t+d+.02);return o}
function desis(a,d,v,f,q=1,ty='bandpass',f2,out=SFXG){const t=AC.currentTime+a,s=AC.createBufferSource(),x=tapis(ty,f,q),g=gan(0,out);s.buffer=BIS;s.loop=true;if(f2)x.frequency.setValueAtTime(f,t),x.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.01,d*.2));g.gain.exponentialRampToValueAtTime(.0006,t+d);s.connect(x).connect(g);s.start(t,Math.random()*2);s.stop(t+d+.02)}
/* besi: beberapa nada tak harmonik */
const besi=(f,d,v,a=0)=>{for(const[k,w]of[[1,1],[2.76,.6],[5.4,.35],[8.93,.18]])nada(Math.min(14000,f*k),a,d/(k*.5+.5),'sine',v*w)};
const SFX={
 klik(){nada(640,0,.05,'triangle',.09);desis(0,.02,.08,3000)},
 duit(){desis(0,.05,.18,2600);nada(1568,.03,.14,'triangle',.13);nada(2093,.1,.5,'triangle',.13);besi(2600,.18,.03,.12)},
 salah(){nada(233,0,.16,'sawtooth',.06,180);nada(175,.14,.26,'sawtooth',.06,120)},
 naik(){[392,523,659,784,1047].forEach((f,i)=>{nada(f,i*.1,.5,'triangle',.11);nada(f*2,i*.1,.3,'sine',.04)});desis(.4,.5,.05,6000)},
 ratchet(){desis(0,.018,.34,4200,3);desis(.0,.03,.16,1700,4);nada(2300,0,.02,'square',.025)},
 impak(){desis(0,.035,.4,1500,1.2);nada(170,0,.04,'square',.12);desis(0,.05,.12,5200)},
 driver(){desis(0,.05,.09,2600,6);nada(900+Math.random()*200,0,.03,'triangle',.02)},
 klang(){besi(740,.5,.09);desis(0,.03,.2,3400)},
 letak(){desis(0,.06,.3,420,1,'lowpass');besi(420,.2,.05);desis(.01,.03,.12,2600)},
 ngam(){desis(0,.025,.4,2400,3);besi(1180,.16,.07,.015);desis(.03,.05,.2,600,1,'lowpass')},
 tork(){desis(0,.02,.45,3000,2);nada(1900,0,.05,'square',.05);desis(.05,.02,.35,2200,2)},
 skrujatuh(){for(let i=0;i<4;i++)besi(2600+i*240,.09,.035/(i+1),i*.07*(1.2-i*.18))},
 getah(){for(let i=0;i<5;i++)nada(300+Math.random()*180,i*.045,.06,'sawtooth',.022,210);desis(0,.25,.07,700,3)},
 plastik(){desis(0,.04,.3,1500,2);desis(.05,.05,.2,2400,3)},
 rantai(){for(let i=0;i<9;i++)besi(1500+Math.random()*1400,.06,.03,i*.035)},
 tayar(){desis(0,.14,.4,150,1,'lowpass');nada(85,0,.18,'sine',.25,50)},
 spring(){nada(140,0,.45,'triangle',.12,330);nada(420,.02,.35,'sine',.05,250)},
 angin(){desis(0,.35,.22,3800,.7,'highpass')},
 brek(){nada(1850,.0,.5,'sine',.035,1500);nada(2350,.02,.42,'triangle',.018,1900);desis(0,.5,.1,900,2)},
 lampu(){desis(0,.015,.3,2800,3);nada(1200,0,.02,'square',.03);desis(.05,.012,.16,3600,3)},
 hon(){const T=AC.currentTime,f=tapis('bandpass',1500,.7),g=gan(0,SFXG);f.connect(g);for(const h of[392,494]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=h;o.connect(f);o.start(T);o.stop(T+.62)}g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(.32,T+.02);g.gain.setValueAtTime(.32,T+.5);g.gain.linearRampToValueAtTime(0,T+.6)},
 honjauh(){const T=AC.currentTime,f=tapis('lowpass',1300),g=gan(.05,SFXG);f.connect(g);for(const a of[0,.22])for(const h of[420,520]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=h;o.connect(f);o.start(T+a);o.stop(T+a+.13)}},
 kertas(){desis(0,.09,.12,4200,.8);desis(.08,.1,.1,3200,.8)},
 kotak(){desis(0,.08,.2,300,1,'lowpass');desis(.02,.05,.1,1200,2)},
 kilat(){[1760,2217,2637,3520].forEach((f,i)=>nada(f,i*.06,.4,'sine',.05))},
 pamt(){desis(0,.26,.2,520,1.1,'bandpass',1500);nada(150,.24,.07,'triangle',.08,90)},
 umpil(){for(let i=0;i<3;i++)nada(210+Math.random()*90,i*.05,.07,'sawtooth',.03,150);desis(0,.14,.1,600,2)},
 pam1(){desis(0,.16,.16,900,.8,'bandpass',2600)},
 lif(){const T=AC.currentTime,f=tapis('lowpass',520),g=gan(0,SFXG);f.connect(g);for(const h of[96,97.4,193]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(h,T);o.frequency.linearRampToValueAtTime(h*1.18,T+.75);o.connect(f);o.start(T);o.stop(T+.9)}g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(.1,T+.05);g.gain.setValueAtTime(.1,T+.68);g.gain.linearRampToValueAtTime(0,T+.8);desis(0,.8,.05,2400,.8);desis(.74,.1,.16,500,1,'lowpass')},
 scan(){[1318,1318,1760].forEach((f,i)=>nada(f,i*.16,.09,'square',.02))},
 letup(){desis(0,.03,.26,900,.8,'lowpass');desis(0,.045,.1,2400,1);nada(120,0,.05,'triangle',.12,60)},
 loceng(){nada(988,0,.9,'sine',.05);nada(784,.35,1.1,'sine',.05)},
};
/* ---------- rakaman alat (bunyi/alat.mp3): setiap bunyi ada beberapa versi supaya tak kedengaran berulang ---------- */
const ALB={"ratchet":[[0.0454,0.124],[0.2098,0.13],[0.3801,0.114],[0.5345,0.089],[0.6646,0.124],[0.829,0.084],[0.9535,0.093],[1.0868,0.084],[1.2113,0.094]],"driver":[[1.3457,0.256],[1.6422,0.226],[1.9094,0.216],[2.1659,0.223],[2.4297,0.186],[2.657,0.176]],"impak":[[2.8735,0.13],[3.0443,0.13],[3.2151,0.13],[3.3859,0.13],[3.5568,0.13]],"klang":[[3.7276,0.177],[3.9454,0.122],[4.1084,0.163]],"letak":[[4.3125,0.149],[4.5024,0.132],[4.6755,0.144]],"ngam":[[4.8605,0.095],[4.9963,0.341]],"tork":[[5.3777,0.164],[5.5827,0.148]],"skru":[[5.771,0.348],[6.1599,0.348],[6.5492,0.34]],"getah":[[6.9304,0.169],[7.1405,0.179],[7.36,0.267]],"plastik":[[7.6679,0.276],[7.9846,0.308]],"rantai":[[8.3339,0.546],[8.9209,0.326],[9.2874,0.292]],"tayar":[[9.6205,0.247],[9.9086,0.278]],"spring":[[10.2272,0.327],[10.5951,0.261]],"hembus":[[10.8964,0.776],[11.7136,0.8]],"suis":[[12.5549,0.067],[12.6628,0.075]],"hon":[[12.779,0.75]],"kotak":[[13.5699,0.648],[14.259,0.16]],"kertas":[[14.4596,0.118],[14.6183,0.354],[15.013,0.2]],"duit":[[15.2538,0.784]],"syiling":[[16.0788,0.572]],"umpil":[[16.6918,0.165],[16.898,0.266]],"pamt":[[17.2051,0.42]],"kaki":[[17.6659,0.046],[17.7529,0.049],[17.8431,0.048],[17.9324,0.046]]},ALG={"angin":[18.079,1.25],"gun":[19.4899,1.25],"tuang":[20.9007,2.2],"titis":[23.2615,3.6]};
let ABf=null,ABm=0;const ALk={};
function muatAlat(){if(ABf||ABm||!AC)return;ABm=1;fetch('bunyi/alat-2.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>{const p=AC.decodeAudioData(b,y,n);p?.catch?.(n)})).then(b=>ABf=b).catch(()=>setTimeout(()=>ABm=0,20000))}
/* n nama, v kuat, k kelajuan, j beza nada rawak. Pulang false kalau rakaman belum siap */
function rkm(n,v=1,k=1,j=.05,a=0){if(!ABf||!ALB[n])return false;const L=ALB[n];let i=Math.floor(Math.random()*L.length);if(L.length>1&&i===ALk[n])i=(i+1)%L.length;ALk[n]=i;const s=AC.createBufferSource();s.buffer=ABf;s.playbackRate.value=k*(1+(Math.random()*2-1)*j);s.connect(gan(v,SFXG));s.start(AC.currentTime+a,L[i][0],L[i][1]);return true}
const RKM={ratchet:()=>rkm('ratchet',.55,.92),impak:()=>rkm('impak',.6,1,.04),driver:()=>rkm('driver',1),klang:()=>rkm('klang',.6),letak:()=>rkm('letak',.8),ngam:()=>rkm('ngam',.85),tork:()=>rkm('tork',.8),skrujatuh:()=>rkm('skru',.8),getah:()=>rkm('getah',1),plastik:()=>rkm('plastik',.8),rantai:()=>rkm('rantai',.8),tayar:()=>rkm('tayar',.9),spring:()=>rkm('spring',.7,.8),angin:()=>rkm('hembus',.8),lampu:()=>rkm('suis',.9),hon:()=>rkm('hon',.7,1.12,.01),kertas:()=>rkm('kertas',.9),kotak:()=>rkm('kotak',.9),umpil:()=>rkm('umpil',1),pamt:()=>rkm('pamt',.9),duit:()=>rkm('duit',.6,1,.02)};
const diamKan=()=>document.hidden||rehat;
/* keadaan semasa tentukan apa yang patut berbunyi. Dipanggil setiap bingkai, jadi tiada bunyi yang tertinggal */
let jlnKini=-1;const HID=new Set();
function jagaBunyi(){if(!AC)return;const v=modal||jeda?0:1;if(v!==jlnKini){jlnKini=v;JLN.gain.cancelScheduledValues(AC.currentTime);JLN.gain.setTargetAtTime(v,AC.currentTime,v?.25:.06)}if(!BK||!BK.S[BK.lk])for(const n in LG)hentiGelung(n);for(const e of HID)if(e.tuan&&!e.tuan())e.mati(.05)}
function hentiSemua(){for(const n in LG)hentiGelung(n);if(BK){BK.tahan=0;BK.ps=0}}
function bunyi(n){if(!G.bunyi||diamKan()||!audio())return;if(AC.state!=='running')AC.resume();try{if(!(RKM[n]&&RKM[n]()))(SFX[n]||SFX.klik)()}catch(e){}}

/* ---------- bunyi berterusan: gelung(n) mula, hentiGelung(n) tamat ---------- */
const LG={};
function gelungB(n){if(!G.bunyi||diamKan()||!audio()||LG[n])return LG[n];const t=AC.currentTime,g=gan(0,SFXG),N=[];const bis=(ty,f,q,v)=>{const s=AC.createBufferSource(),x=tapis(ty,f,q),h=gan(v,g);s.buffer=BIS;s.loop=true;s.connect(x).connect(h);s.start(t,Math.random()*2);N.push(s);return[x,h]},lfo=(f,a,p)=>{const o=AC.createOscillator(),h=gan(a);o.frequency.value=f;o.connect(h).connect(p);o.start();N.push(o)};
 if(ABf&&ALG[n]){const s=AC.createBufferSource(),[a,l]=ALG[n];s.buffer=ABf;s.loop=true;s.loopStart=a;s.loopEnd=a+l;s.connect(g);s.start(t,a+Math.random()*l*.8);N.push(s);g.gain.setTargetAtTime({angin:1.5,gun:1.6,tuang:1.7,titis:1.8}[n]||1,t,n==='gun'?.02:.04);return LG[n]={g,N}}
 if(n==='gun'){bis('bandpass',900,1.2,.12);const o=AC.createOscillator(),k=gan(.05,g);o.type='triangle';o.frequency.value=176;o.connect(k);o.start();N.push(o)}
 if(n==='titis'){const[x]=bis('bandpass',620,3,.5);lfo(9,260,x.frequency);lfo(2.3,140,x.frequency);bis('bandpass',1900,2,.08)}
 if(n==='tuang'){const[x]=bis('bandpass',420,5,.55);lfo(5.2,190,x.frequency);lfo(13,90,x.frequency);bis('highpass',3000,1,.02)}
 if(n==='pam'){const[x,h]=bis('bandpass',1300,.8,.22);lfo(7,.16,h.gain);const o=AC.createOscillator(),k=gan(.09,g);o.type='sawtooth';o.frequency.value=62;o.connect(tapis('lowpass',260)).connect(k);o.start();N.push(o)}
 if(n==='angin'){bis('highpass',3200,.7,.3);bis('bandpass',1500,1,.08)}
 if(n==='roda'){const[x,h]=bis('bandpass',1800,6,.12);lfo(14,.1,h.gain)}
 g.gain.setTargetAtTime(1,t,.04);return LG[n]={g,N}}
function hentiGelung(n){const L=LG[n];if(!L)return;delete LG[n];const t=AC.currentTime;L.g.gain.setTargetAtTime(0,t,.05);for(const o of L.N)o.stop(t+.35);setTimeout(()=>L.g.disconnect(),500)}

/* ---------- enjin: letupan silinder dalam satu buffer, laju dikawal playbackRate ---------- */
const JE={kecil:{f:19,b:150,r:.30,v:1},skuter:{f:22,b:120,r:.34,v:.8},sport:{f:20,b:115,r:.42,v:1.1},besar:{f:30,b:88,r:.5,v:1.15},dua:{f:36,b:330,r:.2,v:1}};
function bufEnjin(j){if(NB[j])return NB[j];const e=JE[j],sr=AC.sampleRate,P=Math.floor(sr/e.f),K=16,n=P*K,b=AC.createBuffer(1,n,sr),d=b.getChannelData(0);let lp=0;for(let k=0;k<K;k++){const v=.82+Math.random()*.3,o=Math.floor(P*k+Math.random()*P*.03);for(let i=0;i<P*1.8;i++){const t=i/sr,x=Math.exp(-t*(j==='dua'?58:34)),y=(Math.sin(t*TAU*e.b*(1-t*2))*.8+Math.sin(t*TAU*e.b*2.6)*.32+(Math.random()*2-1)*e.r*Math.exp(-t*90))*x*v;d[(o+i)%n]+=y}}let m=0;for(let i=0;i<n;i++){lp+=(d[i]-lp)*.42;d[i]=lp;m=Math.max(m,Math.abs(lp))}for(let i=0;i<n;i++)d[i]=Math.tanh(d[i]/m*1.5)*.7;return NB[j]=b}
/* cipta enjin hidup: {rpm(x), vol(x), mati()} */
/* rakaman tiap enjin: i rpm melahu, m hidupkan enjin [mula,lama], g ram minyak, l gelung [rpm,mula,lama] */
const REKOD={"kecil":{"i":1450,"m":[0.06,2.62],"g":[2.74,3.3],"l":[[1450,6.18,1.90345],[2538,8.31345,1.18224],[4205,9.72569,1.17002],[6525,11.12571,1.17701]]},"laju":{"i":1550,"m":[0.06,2.62],"g":[2.74,3.3],"l":[[1550,6.18,1.93546],[2712,8.34546,1.15023],[4495,9.72569,1.17463],[6975,11.13032,1.16989]]},"skuter":{"i":1700,"m":[0.06,2.62],"g":[2.74,3.3],"l":[[1700,6.18,1.90587],[2975,8.31587,1.16973],[4930,9.7156,1.16834],[7650,11.11395,1.17646]]},"dua":{"i":1500,"m":[0.06,2.62],"g":[2.74,3.3],"l":[[1500,6.18,1.92],[2625,8.33,1.18857],[4350,9.74857,1.15862],[7500,11.13719,1.16798]]},"sport":{"i":1500,"m":[0.06,2.62],"g":[2.74,3.3],"l":[[1500,6.18,1.92],[2625,8.33,1.18857],[4350,9.74857,1.15862],[7500,11.13719,1.16798]]},"besar":{"i":1100,"m":[0.06,2.78],"g":[2.9,3.3],"l":[[1100,6.34,1.85454],[1925,8.42454,1.1844],[3190,9.83893,1.16612],[4950,11.23506,1.16363]]},"kembar":{"i":1650,"m":[0.06,2.62],"g":[2.74,3.3],"l":[[1650,6.18,1.89091],[2888,8.30091,1.16363],[4785,9.69454,1.17866],[8250,11.1032,1.16363]]}};
const RB={},RM={};
function muatEnjin(j){if(RB[j]||RM[j]||!AC||!REKOD[j])return;RM[j]=1;fetch('bunyi/'+j+'-2.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>{const p=AC.decodeAudioData(b,y,n);p?.catch?.(n)})).then(b=>RB[j]=b).catch(()=>{setTimeout(()=>delete RM[j],20000)})}
function muatSemuaEnjin(){const k=new Set(motorBuka(Math.min(5,G.lv+1)).map(m=>MOTOR[m].enjin));[...k].forEach((j,i)=>setTimeout(()=>muatEnjin(j),i*250))}
/* main sekali: 'm' hidupkan enjin, 'g' ram. pulang {lama, mati()} */
function rekod(j,b,v=.3,out,had){if(!G.bunyi||diamKan()||!audio())return null;muatEnjin(j);const B=RB[j];if(!B)return null;const[a,l0]=REKOD[j][b],l=Math.min(l0,had||9),t=AC.currentTime,s=AC.createBufferSource(),g=gan(v*2.1,out||SFXG);s.buffer=B;s.connect(g);s.start(t,a,l+.05);g.gain.setValueAtTime(v*2.1,t+l-.18);g.gain.linearRampToValueAtTime(0,t+l+.02);return{lama:l,mati(k=.08){g.gain.cancelScheduledValues(AC.currentTime);g.gain.setTargetAtTime(0,AC.currentTime,k);try{s.stop(AC.currentTime+k*6)}catch(e){}}}}
/* enjin berterusan: empat gelung rpm bersilang, {rpm(x) kali rpm melahu, vol(x), mati()} */
/* tuan(): masih diperlukan atau tak. Enjin tanpa tuan dimatikan oleh jagaBunyi */
function enjinHidup(j,v=.3,out,tuan){if(!G.bunyi||diamKan()||!audio())return null;muatEnjin(j);const e=RB[j]?enjinRakaman(j,v,out):enjinSintetik(j,v,out),m=e.mati;e.tuan=tuan;e.mati=k=>{HID.delete(e);m(k)};HID.add(e);return e}
function enjinRakaman(j,v,out){const R=REKOD[j],g=gan(0,out||SFXG),t=AC.currentTime,V=2.1,N=R.l.map(([r,a,l])=>{const s=AC.createBufferSource(),h=gan(0,g);s.buffer=RB[j];s.loop=true;s.loopStart=a;s.loopEnd=a+l;s.connect(h);s.start(t,a+Math.random()*l*.9);return{s,h,r}});
 const set=(x,k)=>{const r=R.i*hadkan(x,.8,8),t=AC.currentTime;let a=0;while(a<N.length-2&&r>N[a+1].r)a++;const u=hadkan(Math.log(r/N[a].r)/Math.log(N[a+1].r/N[a].r),0,1);N.forEach((n,i)=>{const w=i===a?Math.cos(u*PI/2):i===a+1?Math.sin(u*PI/2):0;n.h.gain.setTargetAtTime(w,t,k);n.s.playbackRate.setTargetAtTime(hadkan(r/n.r,.4,2.4),t,k)})};
 set(1,.001);g.gain.setTargetAtTime(v*V,t,.06);return{rpm(x,k=.07){set(x,k)},vol(x,k=.1){g.gain.setTargetAtTime(x*V,AC.currentTime,k)},mati(k=.12){const t=AC.currentTime;g.gain.setTargetAtTime(0,t,k);for(const n of N)try{n.s.stop(t+k*6)}catch(e){}}}}
/* ganti sementara fail belum siap dimuat */
const SAMA={laju:'kecil',kembar:'besar'};
function enjinSintetik(j0,v,out){const j=SAMA[j0]||j0,s=AC.createBufferSource(),f=tapis('lowpass',1500,.6),g=gan(0,out||SFXG);s.buffer=bufEnjin(j);s.loop=true;s.connect(f).connect(g);s.start(0,Math.random()*.5);const V=JE[j].v;g.gain.setTargetAtTime(v*V,AC.currentTime,.06);return{rpm(x,k=.09){s.playbackRate.setTargetAtTime(x,AC.currentTime,k);f.frequency.setTargetAtTime(900+x*900,AC.currentTime,k)},vol(x,k=.1){g.gain.setTargetAtTime(x*V,AC.currentTime,k)},mati(k=.12){g.gain.setTargetAtTime(0,AC.currentTime,k);try{s.stop(AC.currentTime+k*6)}catch(e){}}}}
/* ganti kalau rakaman enjin belum siap: enjin dipusing perlahan, bunyi rendah */
function starter(v=1){if(!G.bunyi||!audio())return;for(let i=0;i<4;i++){nada(92-i*2,i*.14,.11,'triangle',.12*v,64);desis(i*.14,.09,.05*v,420,1,'lowpass')}}

/* ---------- suasana ---------- */
let SU=null,suT=0,suN={};
function burung(){const f=2400+Math.random()*2200,n=2+Math.floor(Math.random()*4),v=.012+Math.random()*.03,g=Math.random()<.5;for(let i=0;i<n;i++)nada(f*(g?1:1+i*.04),i*(.1+Math.random()*.03),.09,'sine',v,f*(g?1.35:.72),AMB)}
function merbok(){const f=760+Math.random()*80;[0,.22,.34,.46,.58].forEach((a,i)=>nada(f*(i?1:1.18),a,i?.1:.2,'sine',.045,f*.96,AMB))}
function ayam(){const g=gan(.05,AMB),f=tapis('bandpass',1250,1.4);f.connect(g);const T=AC.currentTime;for(const[a,d,x,y]of[[0,.14,520,640],[.2,.14,560,700],[.4,.2,640,820],[.62,.75,860,470]]){const o=AC.createOscillator(),h=gan(0,f);o.type='sawtooth';o.frequency.setValueAtTime(x,T+a);o.frequency.linearRampToValueAtTime(y,T+a+d);h.gain.setValueAtTime(0,T+a);h.gain.linearRampToValueAtTime(1,T+a+.03);h.gain.linearRampToValueAtTime(0,T+a+d);o.connect(h);o.start(T+a);o.stop(T+a+d+.02)}}
function cengkerik(){const f=4300+Math.random()*500;for(let i=0;i<14;i++)nada(f,i*.052,.034,'sine',.012,null,AMB)}
function lalu(){const j=ambil(['kecil','laju','skuter','sport','dua']);if(!G.suasana)return;const e=enjinHidup(j,0,AMB);if(!e)return;e.rpm(2.2,.02);e.rpm(3.6,.55);e.vol(.13,.9);const t0=AC.currentTime;e.tuan=()=>AC.currentTime-t0<4.4;setTimeout(()=>{e.rpm(2.4,.06);e.vol(0,.9)},1700)}
/* radio kedai: tiga saluran lagu rekaan sendiri, bunyi pembesar suara kecil. G.rd 3 = radio luar, 4 = tutup */
const SALURAN=[
 {n:'Pop kedai',d:'Rancak dan ceria',bt:.27,r:262,a:[[0,1,2,3,0,2,1,3]],akor:[[0,4,7],[-3,0,4],[5,9,12],[7,11,14]],l:[[0,2,4,7,4,2,0,-3],[4,4,7,9,7,4,2,2],[9,7,4,2,4,7,4,0],[-3,0,2,4,2,0,-3,-5]],ty:'triangle',dram:'xoxoxoxo'},
 {n:'Joget lama',d:'Rentak joget dengan gendang',bt:.19,r:294,akor:[[0,3,7],[-2,2,5],[-4,0,3],[-5,-1,2]],a:[[0,0,1,1,2,2,3,3]],l:[[0,3,7,7,8,7,5,3],[5,7,8,10,8,7,5,2],[3,5,7,3,0,2,3,0],[2,3,5,2,-1,2,0,0]],ty:'square',dram:'x.oxo.xo'},
 {n:'Santai petang',d:'Perlahan, sesuai waktu petang',bt:.42,r:220,akor:[[0,4,7,11],[-3,0,4,7],[2,5,9,12],[-5,-1,2,5]],a:[[0,1,2,3]],l:[[7,null,11,null,9,7,null,4],[null,4,7,null,12,null,11,9],[9,null,5,null,7,9,null,null],[7,null,2,null,4,null,null,null]],ty:'sine',dram:'x...o...'}];
function radio(v,t0){const f=suN.rf||(suN.rf=(()=>{const a=tapis('highpass',340),b=tapis('lowpass',3000),g=gan(1,AMB);a.connect(b).connect(g);return a})()),C=SALURAN[G.rd]||SALURAN[0],n=suN.bar,L=C.l[(n+(n>>3))%4],A=C.akor[C.a[0][n%C.a[0].length]],T=t0,bt=C.bt;const P=(h,a,d,ty,vv)=>{const o=AC.createOscillator(),g=gan(0,f);o.type=ty;o.frequency.value=C.r*Math.pow(2,h/12);g.gain.setValueAtTime(0,T+a);g.gain.linearRampToValueAtTime(vv*v,T+a+.015);g.gain.exponentialRampToValueAtTime(.0005,T+a+d);o.connect(g);o.start(T+a);o.stop(T+a+d+.02)},Q=(a,fr,d,vv,q)=>{const s=AC.createBufferSource(),x=tapis('bandpass',fr,q),g=gan(0,f);s.buffer=BIS;g.gain.setValueAtTime(vv*v,T+a);g.gain.exponentialRampToValueAtTime(.0005,T+a+d);s.connect(x).connect(g);s.start(T+a,Math.random()*2);s.stop(T+a+d+.02)};
 L.forEach((h,i)=>{if(h!==null&&!(n%8===7&&i>4))P(h+12,i*bt,bt*1.6,C.ty,C.ty==='square'?.035:.1)});for(const i of G.rd===2?[0,4]:[0,3,6])A.forEach(h=>P(h,i*bt,G.rd===2?bt*3.6:.3,G.rd===2?'triangle':'sawtooth',G.rd===2?.04:.022));P(A[0]-12,0,bt*2,'sine',.13);P(A[2]-12,4*bt,bt*2,'sine',.11);[...C.dram].forEach((c,i)=>{if(c==='x')Q(i*bt,G.rd===1?420:380,.09,.5,2);if(c==='o')Q(i*bt,G.rd===1?1300:5200,.05,.22,1.2)});suN.bar++}
function mulaSuasana(){if(diamKan()||!audio())return;if(AC.state!=='running')AC.resume();hentiSuasana();const t=AC.currentTime,N=[],lv=G.lv,hj=ACR().hujan;const bis=(ty,f,q,v,l,a)=>{const s=AC.createBufferSource(),x=tapis(ty,f,q),h=gan(v,AMB);s.buffer=BIS;s.loop=true;s.connect(x).connect(h);s.start(t,Math.random()*2);N.push(s);if(l){const o=AC.createOscillator(),k=gan(a);o.frequency.value=l;o.connect(k).connect(h.gain);o.start();N.push(o)}},dgn=(f,v,ty='sine')=>{const o=AC.createOscillator(),h=gan(v,AMB),x=tapis('lowpass',420);o.type=ty;o.frequency.value=f;o.connect(x).connect(h);o.start();N.push(o)};
 /* daun dan angin */bis('bandpass',lv<3?900:600,.5,lv<3?.05:.022,.13,lv<3?.028:.01);if(lv<3)bis('highpass',3800,.5,.012,.21,.007);
 /* jalan raya */if(lv>=3)bis('lowpass',210,.5,[0,0,0,.1,.13,.11][lv],.09,.035);
 /* hujan: atas tanah, atas zink, atau dari dalam kedai */if(hj){bis('bandpass',lv===2?2100:1300,.5,lv===2?.34:lv===1?.2:.13);bis('highpass',4200,.4,lv===2?.13:.07);if(lv===2)bis('bandpass',520,2.5,.16,11,.05)}
 if(punya('kipas')){bis('lowpass',330,.7,.05,7,.018);dgn(58,.02)}if(punya('aircond')){bis('bandpass',420,.6,.045);dgn(100,.012,'sawtooth')}if(punya('mesinair'))dgn(120,.007,'sawtooth');
 /* orang berbual */if(lv>=4){bis('bandpass',480,2.2,lv===5?.05:.03,3.1,.018);bis('bandpass',1150,3,lv===5?.022:.013,4.7,.01)}
 SU={N,lv,hj};suN={b:1.5,a:6,m:3,c:2,l:7,p:14,bar:0,rt:0}}
function hentiSuasana(){if(!SU)return;for(const o of SU.N)try{o.stop()}catch(e){}SU=null}
function suasana(dt){if(!SU||!G.suasana||AC.state!=='running')return;const lv=G.lv,j=G.jam,hj=SU.hj;const kira=(k,a,b,f)=>{if((suN[k]-=dt)<=0){suN[k]=a+Math.random()*(b-a);f()}};
 if(!hj&&j<.85)kira('b',lv<3?1.4:4,lv<3?5:14,burung);if(!hj&&lv<4&&j<.8)kira('m',8,22,merbok);if(!hj&&lv<3&&j<.3)kira('a',9,26,ayam);if(j>.72&&lv<4)kira('c',.9,1.8,cengkerik);kira('l',lv<3?11:5,lv<3?24:12,lalu);if(lv===5)kira('p',22,45,()=>{if(G.bunyi)[988,784].forEach((f,i)=>nada(f,i*.4,1,'sine',.03,null,AMB))});
 if(punya('radio')&&(G.rv??.6)>0&&(G.rd||0)<3&&AC.currentTime>suN.rt-.3){const t=Math.max(AC.currentTime+.05,suN.rt||0);radio((lv===5?.55:.8)*(G.rv??.6)/.6,t);suN.rt=t+8*(SALURAN[G.rd]||SALURAN[0]).bt}}
/* tab disorok, telefon dikunci, atau rehat: semua bunyi berhenti. Balik semula: sambung */
function segarAudio(){if(!AC)return;if(diamKan()){hentiSemua();AC.suspend()}else if(!$('muka')||$('muka').hidden)AC.resume();RAD.segerak()}
document.addEventListener('visibilitychange',segarAudio);addEventListener('pagehide',()=>{hentiSemua();AC?.suspend();RAD.henti()});addEventListener('blur',hentiSemua);
/* iPhone kadang kadang hentikan bunyi sendiri; hidupkan balik pada sentuhan */
addEventListener('pointerup',()=>{if(AC&&!diamKan()&&AC.state!=='running'&&$('muka').hidden)AC.resume();RAD.segerak()});
