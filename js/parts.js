/* Pembina geometri: kumpul banyak bentuk jadi satu mesh berwarna supaya ringan di telefon */
const T3=THREE,PI=Math.PI,TAU=PI*2;
const HIJ={c:new Map(),w(c){let v=this.c.get(c);if(!v){v=new T3.Color(c).convertSRGBToLinear();this.c.set(c,v)}return v}};
/* simpanan bentuk 3D dengan had MB. Yang paling lama tak diguna dibuang dari memori telefon dan kad grafik, dan dibina semula kalau perlu */
const saizG=g=>{let s=0;for(const k in g.attributes)s+=g.attributes[k].array.byteLength;return s};
class Gudang{constructor(mb){this.m=new Map();this.had=mb*1e6;this.b=0}
 get(k){const g=this.m.get(k);if(g){this.m.delete(k);this.m.set(k,g)}return g}
 set(k,g){this.b+=saizG(g);this.m.set(k,g);while(this.b>this.had&&this.m.size>1)this.buang(this.m.keys().next().value)}
 buang(k){const g=this.m.get(k);if(!g)return;this.b-=saizG(g);this.m.delete(k);g.dispose()}
 tapis(f){for(const k of[...this.m.keys()])if(f(k))this.buang(k)}
 get size(){return this.m.size}values(){return this.m.values()}}
class B{
 constructor(q=1){this.q=q;this.k={d:[],m:[],g:[]};this.st=[new T3.Matrix4()];this.tg=[];this.T={}}
 /* bahagian bernama: boleh dibuang (tanpa) atau dibina sendirian (hanya). dlm = hanya wujud bila diminta */
 bhg(n,f){if(this.tanpa&&this.tanpa.has(n))return this;this.tg.push(n);f();this.tg.pop();return this}
 dlm(n,f){if(this.hanya===n||(this.dalam&&this.dalam.has(n)))this.bhg(n,f);return this}
 buka(){return !this.hanya||this.tg.includes(this.hanya)}
 tanda(n,p,ax){const M=this.st[this.st.length-1],v=new T3.Vector3(...p).applyMatrix4(M);if(ax)v.ax=new T3.Vector3(...ax).transformDirection(M);this.T[n]=v;return this}
 s(n){return Math.max(5,Math.round(n*this.q))}
 mat(p,r,s){const e=new T3.Euler(...(r||[0,0,0])),S=typeof s==='number'?[s,s,s]:(s||[1,1,1]);
  return new T3.Matrix4().compose(new T3.Vector3(...(p||[0,0,0])),new T3.Quaternion().setFromEuler(e),new T3.Vector3(...S))}
 push(p,r,s){this.st.push(this.st[this.st.length-1].clone().multiply(this.mat(p,r,s)));return this}
 pop(){this.st.pop();return this}
 add(g,c,m='d',p,r,s){if(!this.buka())return this;
  const M=this.st[this.st.length-1].clone().multiply(this.mat(p,r,s)),N=new T3.Matrix3().getNormalMatrix(M);
  const a=g.index?g.toNonIndexed():g,P=a.attributes.position,Q=a.attributes.normal,n=P.count,o=new Float32Array(n*3),u=new Float32Array(n*3),v=new T3.Vector3();
  for(let i=0;i<n;i++){v.fromBufferAttribute(P,i).applyMatrix4(M);o[i*3]=v.x;o[i*3+1]=v.y;o[i*3+2]=v.z;v.fromBufferAttribute(Q,i).applyMatrix3(N).normalize();u[i*3]=v.x;u[i*3+1]=v.y;u[i*3+2]=v.z}
  if(M.determinant()<0)for(let i=0;i<n;i+=3)for(let j=0;j<3;j++){let t=o[i*3+3+j];o[i*3+3+j]=o[i*3+6+j];o[i*3+6+j]=t;t=u[i*3+3+j];u[i*3+3+j]=u[i*3+6+j];u[i*3+6+j]=t}
  this.k[m].push({o,u,c:HIJ.w(c),n});return this}
 /* tampal geometri siap (hasil build) */
 tampal(G,p,r,s){if(!this.buka())return this;
  const M=this.st[this.st.length-1].clone().multiply(this.mat(p,r,s)),N=new T3.Matrix3().getNormalMatrix(M),v=new T3.Vector3(),P=G.attributes.position.array,Q=G.attributes.normal.array,C=G.attributes.color.array;
  for(const g of G.groups){const n=g.count,o=new Float32Array(n*3),u=new Float32Array(n*3),h=C.slice(g.start*3,(g.start+n)*3);
   for(let i=0;i<n;i++){const j=(g.start+i)*3;v.set(P[j],P[j+1],P[j+2]).applyMatrix4(M);o[i*3]=v.x;o[i*3+1]=v.y;o[i*3+2]=v.z;v.set(Q[j],Q[j+1],Q[j+2]).applyMatrix3(N).normalize();u[i*3]=v.x;u[i*3+1]=v.y;u[i*3+2]=v.z}
   this.k['dmg'[g.materialIndex]].push({o,u,h,n})}
  return this}
 kotak(w,h,d,c,m,p,r){if(!this.buka())return this;return this.add(new T3.BoxGeometry(w,h,d),c,m,p,r)}
 sil(a,b,h,c,m,p,r,n=24,open){if(!this.buka())return this;return this.add(new T3.CylinderGeometry(a,b,h,n<9?n:this.s(n),1,!!open),c,m,p,r)}
 bola(R,c,m,p,s,n=20){if(!this.buka())return this;return this.add(new T3.SphereGeometry(R,this.s(n),this.s(n*.7)),c,m,p,null,s)}
 donat(R,r,c,m,p,rot,n=36,k=10,arc=TAU,s){if(!this.buka())return this;return this.add(new T3.TorusGeometry(R,r,this.s(k),this.s(n),arc),c,m,p,rot,s)}
 larik(pts,c,m,p,r,n=32){if(!this.buka())return this;return this.add(new T3.LatheGeometry(pts.map(a=>new T3.Vector2(a[0],a[1])),this.s(n)),c,m,p,r)}
 paip(pts,r,c,m,n=24,k=8,closed){if(!this.buka())return this;return this.add(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts.map(a=>new T3.Vector3(...a)),!!closed),this.s(n),r,Math.max(5,this.s(k)),!!closed),c,m)}
 /* bentuk 2D ditolak jadi tebal, licin kalau l=true */
 plat(pts,d,c,m,p,r,o={}){if(!this.buka())return this;let S;if(pts instanceof T3.Shape)S=pts;else{let q=pts;if(o.l)q=new T3.CatmullRomCurve3(pts.map(a=>new T3.Vector3(a[0],a[1],0)),true,'catmullrom',o.te??.5).getPoints(this.s(o.n||pts.length*5));else q=pts.map(a=>({x:a[0],y:a[1]}));S=new T3.Shape(q.map(a=>new T3.Vector2(a.x,a.y)))}
  const b=o.b||0,g=new T3.ExtrudeGeometry(S,{depth:Math.max(.001,d-2*b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:this.q>.7?4:this.q>.45?2:1,curveSegments:this.s(o.cs||12)});g.translate(0,0,-(d-2*b)/2);return this.add(o.l||b?halus(g,o.l?.72:.82):g,c,m,p,r)}
 /* loft: badan lembut ikut gelang [y, separuh dalam(x), separuh lebar(z), anjak x, anjak z]. n sudut, o.t langkah tinggi, o.e bentuk kotak bulat, o.f(sudut,y) = pengganda jejari */
 loft(R,c,m,p,r,o={}){if(!this.buka())return this;const nA=this.s(o.n||28),nY=Math.max(R.length,this.s(o.t||R.length*4)),V=[],I=[],e=2/(o.e||2),sg=(v,k)=>Math.sign(v)*Math.abs(v)**k,cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
  for(let j=0;j<=nY;j++){const u=j/nY*(R.length-1),i=Math.min(R.length-2,Math.floor(u)),t=u-i,q=[0,1,2,3,4].map(k=>{const g=x=>R[Math.max(0,Math.min(R.length-1,x))][k]||0;return cr(g(i-1),g(i),g(i+1),g(i+2),t)});for(let a=0;a<nA;a++){const w=a/nA*TAU,f=o.f?o.f(w,q[0]):1;V.push(q[3]+sg(Math.cos(w),e)*q[1]*f,q[0],q[4]+sg(Math.sin(w),e)*q[2]*f)}}
  for(let j=0;j<nY;j++)for(let a=0;a<nA;a++){const b=(a+1)%nA,k=j*nA,l=k+nA;I.push(k+a,l+a,k+b,k+b,l+a,l+b)}
  for(const[k0,s]of[[0,1],[nY*nA,-1]]){const k=V.length/3;for(let a=0;a<nA;a++)V.push(V[(k0+a)*3],V[(k0+a)*3+1],V[(k0+a)*3+2]);const c0=V.length/3;let y=0,x=0,z=0;for(let a=0;a<nA;a++){x+=V[(k+a)*3]/nA;y+=V[(k+a)*3+1]/nA;z+=V[(k+a)*3+2]/nA}V.push(x,y,z);for(let a=0;a<nA;a++){const b=(a+1)%nA;s>0?I.push(c0,k+a,k+b):I.push(c0,k+b,k+a)}}
  const naik=R[R.length-1][0]>R[0][0];if(!naik)for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(V,3));g.setIndex(I);g.computeVertexNormals();this.add(g,c,m,p,r);this.k[m||'d'][this.k[m||'d'].length-1].q=nY*nA*6;return this}
 /* kepak: kepingan nipis dua muka dari empat titik */
 kepak(Q,c,m='d'){const T=[0,1,2,0,2,3,0,2,1,0,3,2],V=T.flatMap((i,n)=>Q[i].map((v,k)=>v+(n>5&&k===0?-.004:0))),g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(V,3));g.computeVertexNormals();return this.add(g,c,m)}
 /* cat bentuk terakhir: fn(x,y,z) pulang warna, dikira setiap segi tiga (o.licin = setiap bucu) */
 cat(fn,m='d',licin){if(!this.buka())return this;const a=this.k[m][this.k[m].length-1],h=new Float32Array(a.n*3),O=a.o;for(let i=0,N;i<a.n;i+=N){N=i<(a.q||0)?6:3;const k=i*3;let c;if(!licin){let X=0,Y=0,Z=0;for(let j=0;j<N;j++){X+=O[k+j*3]/N;Y+=O[k+j*3+1]/N;Z+=O[k+j*3+2]/N}c=HIJ.w(fn(X,Y,Z))}for(let j=0;j<N;j++){if(licin)c=fn(O[k+j*3],O[k+j*3+1],O[k+j*3+2]);h[k+j*3]=c.r;h[k+j*3+1]=c.g;h[k+j*3+2]=c.b}}a.h=h;return this}
 build(){let n=0;for(const m of 'dmg')for(const a of this.k[m])n+=a.n;
  const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),G=new T3.BufferGeometry();let i=0;
  'dmg'.split('').forEach((m,mi)=>{const s=i;for(const a of this.k[m]){P.set(a.o,i*3);N.set(a.u,i*3);if(a.h)C.set(a.h,i*3);else for(let j=0;j<a.n;j++){C[(i+j)*3]=a.c.r;C[(i+j)*3+1]=a.c.g;C[(i+j)*3+2]=a.c.b}i+=a.n}if(i>s)G.addGroup(s,i-s,mi)});
  G.setAttribute('position',new T3.BufferAttribute(P,3));G.setAttribute('normal',new T3.BufferAttribute(N,3));G.setAttribute('color',new T3.BufferAttribute(C,3));G.computeBoundingSphere();G.computeBoundingBox();return G}
}
/* normal licin: muka yang hampir sebidang dikongsi supaya body nampak melengkung, bucu tajam kekal */
function halus(g,had=.75){const P=g.attributes.position.array,n=P.length/3,F=new Float32Array(n),fn=new Float32Array(n),N=new Float32Array(P.length),H=new Map();
 for(let i=0;i<n;i+=3){const a=i*3,ax=P[a+3]-P[a],ay=P[a+4]-P[a+1],az=P[a+5]-P[a+2],bx=P[a+6]-P[a],by=P[a+7]-P[a+1],bz=P[a+8]-P[a+2];F[i]=ay*bz-az*by;F[i+1]=az*bx-ax*bz;F[i+2]=ax*by-ay*bx;fn[i]=Math.hypot(F[i],F[i+1],F[i+2])||1;for(let j=0;j<3;j++){const k=Math.round(P[a+j*3]*2e4)+','+Math.round(P[a+j*3+1]*2e4)+','+Math.round(P[a+j*3+2]*2e4);let L=H.get(k);if(!L)H.set(k,L=[]);L.push(i);L['k'+i]=1}}
 for(let i=0;i<n;i+=3){const a=i*3;for(let j=0;j<3;j++){const k=Math.round(P[a+j*3]*2e4)+','+Math.round(P[a+j*3+1]*2e4)+','+Math.round(P[a+j*3+2]*2e4);let x=0,y=0,z=0;for(const f of H.get(k)){const c=(F[i]*F[f]+F[i+1]*F[f+1]+F[i+2]*F[f+2])/(fn[i]*fn[f]);if(c>had){x+=F[f];y+=F[f+1];z+=F[f+2]}}const l=Math.hypot(x,y,z)||1;N[a+j*3]=x/l;N[a+j*3+1]=y/l;N[a+j*3+2]=z/l}}
 g.setAttribute('normal',new T3.BufferAttribute(N,3));return g}
const BAHAN=[new T3.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:0,envMapIntensity:.62}),new T3.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.92}),new T3.MeshStandardMaterial({vertexColors:true,roughness:.24,metalness:.04,envMapIntensity:.72})];
const BESI='#b9bec4',KROM='#e3e7ea',HITAM='#1c1d20',GETAH='#232427',EMAS='#d8a42a',KELABU='#6d7278';
const WG=[['#8b9198',BESI],['#c9ced3',KROM],['#d8a42a','#e6b84a']];

function cincin(R,r,lub=0,rl=.3,Rl=0){const S=new T3.Shape();S.absarc(0,0,R,0,TAU);const h=new T3.Path();h.absarc(0,0,r,0,TAU,true);S.holes.push(h);
 for(let i=0;i<lub;i++){const a=i/lub*TAU,H=new T3.Path();H.absarc(Math.cos(a)*Rl,Math.sin(a)*Rl,rl,0,TAU,true);S.holes.push(H)}return S}
function gear(T,p,r,lub,rl,Rl){const R=p/(2*Math.sin(PI/T)),S=new T3.Shape();
 for(let i=0;i<T;i++){const a=i/T*TAU,s=TAU/T,f=(rr,k)=>[Math.cos(a+s*k)*rr,Math.sin(a+s*k)*rr];const P=[f(R-.36,0),f(R-.3,.14),f(R+.1,.27),f(R+.46,.42),f(R+.46,.58),f(R+.1,.73),f(R-.3,.86)];P.forEach((q,j)=>i+j?S.lineTo(...q):S.moveTo(...q))}
 const h=new T3.Path();h.absarc(0,0,r,0,TAU,true);S.holes.push(h);for(let i=0;i<lub;i++){const a=i/lub*TAU,H=new T3.Path();H.absarc(Math.cos(a)*Rl,Math.sin(a)*Rl,rl,0,TAU,true);S.holes.push(H)}S.R=R;return S}
function gelung(n,fn){const o=[];for(let i=0;i<n;i++)o.push(fn(i/n,i));return o}
function bulat4(w,h,r){const S=new T3.Shape(),x=-w/2,y=-h/2;S.moveTo(x+r,y);S.lineTo(x+w-r,y);S.quadraticCurveTo(x+w,y,x+w,y+r);S.lineTo(x+w,y+h-r);S.quadraticCurveTo(x+w,y+h,x+w-r,y+h);S.lineTo(x+r,y+h);S.quadraticCurveTo(x,y+h,x,y+h-r);S.lineTo(x,y+r);S.quadraticCurveTo(x,y,x+r,y);return S}
function rantaiLingkar(b,N,pt,p,w,c1,c2){/* N mata, pt(i)->[x,y,z] */
 for(let i=0;i<N;i++){const A=new T3.Vector3(...pt(i)),Z=new T3.Vector3(...pt(i+1)),M=A.clone().add(Z).multiplyScalar(.5),a=Math.atan2(Z.y-A.y,Z.x-A.x),L=A.distanceTo(Z),luar=i%2,t=p*.09,o=luar?w/2+t*1.6:w/2+t*.4,c=luar?c1:c2;
  b.push([M.x,M.y,M.z],[0,0,a]);for(const s of[-1,1]){b.kotak(L*.9,p*.42,t,c,'m',[0,0,s*o]);b.sil(p*.31,p*.31,t,c,'m',[-L/2,0,s*o],[PI/2,0,0],8);b.sil(p*.31,p*.31,t,c,'m',[L/2,0,s*o],[PI/2,0,0],8)}
  b.sil(p*.2,p*.2,w+t*4.4,KROM,'m',[-L/2,0,0],[PI/2,0,0],7).pop()}}
function tayar3(b,R,w,bunga=1,c=GETAH,kotak=0){const r=w/2,H=Math.min(w*.8,R*.3),pts=[],n=b.s(14);
 for(let i=0;i<=n;i++){const a=-PI*.5+PI*i/n;pts.push([R-H+Math.max(0,Math.cos(a))**.62*H-(kotak?.9:0),Math.sin(a)*r])}
 b.larik([[R-H+.3,-r*.72],...pts,[R-H+.3,r*.72]],c,'d',null,[PI/2,0,0],64);
 if(bunga&&kotak){const N=b.q>.7?30:18;for(let i=0;i<N;i++)for(const s of[-1,0,1]){const a=(i+(s?.5:0))/N*TAU,d=s?R-.75:R-.45;b.push([Math.cos(a)*d,Math.sin(a)*d,s*r*.62],[0,0,a]);b.kotak(1.5,R*TAU/N*.5,r*.46,'#1a1b1d','d',null,[0,s*-.45,0]).pop()}}
 else if(bunga){const N=b.q>.7?40:16;for(let i=0;i<N;i++)for(const s of[-1,1]){const a=(i+(s>0?.5:0))/N*TAU;b.push([Math.cos(a)*(R-.2),Math.sin(a)*(R-.2),s*r*.34],[0,0,a]);b.kotak(.5,.32,r*.62,'#0b0c0d','d',null,[s*.62,s*-.2,0]).pop()}
  for(const s of[-1,1])b.donat(R-.17,.13,'#0b0c0d','d',[0,0,s*r*.1],null,56,5)}
 if(bunga){b.donat(R-H*.55,.12,'#3a3c40','d',[0,0,r*.88],null,48,5);b.donat(R-H*.55,.12,'#3a3c40','d',[0,0,-r*.88],null,48,5)}
 return R-H}
function rim3(b,R,w,sport,c,hub=1){const r=w/2;b.larik([[R-1.5,-r*.55],[R-.4,-r],[R+.5,-r],[R+.5,-r+.3],[R-.7,-r*.5],[R-1,0],[R-.7,r*.5],[R+.5,r-.3],[R+.5,r],[R-.4,r],[R-1.5,r*.55],[R-1.9,0],[R-1.5,-r*.55]],sport?c:KROM,'m',null,[PI/2,0,0],48);
 if(sport)for(let i=0;i<5;i++){b.push(null,[0,0,i/5*TAU]);for(const s of[-1,1])b.plat([[3,s*.2],[R*.5,s*1.1],[R-1.3,s*2.6],[R-1.3,s*4.2],[R*.5,s*2.4],[3,s*2]],1.5,c,'m',null,null,{b:.25});b.pop()}
 else for(let i=0;i<36;i++){const a=i/36*TAU,s=i%2?1:-1,k=(i%4<2?1:-1)*.55,A=[Math.cos(a+k)*2.7,Math.sin(a+k)*2.7,s*2.2],Z=[Math.cos(a)*(R-1.4),Math.sin(a)*(R-1.4),0];const v=new T3.Vector3(Z[0]-A[0],Z[1]-A[1],Z[2]-A[2]),q=new T3.Euler().setFromQuaternion(new T3.Quaternion().setFromUnitVectors(new T3.Vector3(0,1,0),v.clone().normalize()));b.sil(.11,.11,v.length(),KROM,'m',[(A[0]+Z[0])/2,(A[1]+Z[1])/2,(A[2]+Z[2])/2],[q.x,q.y,q.z],5)}
 if(hub){b.sil(3.1,3.1,sport?5:5.4,sport?c:BESI,'m',null,[PI/2,0,0],24);b.sil(1.5,1.5,sport?6:6.6,KELABU,'m',null,[PI/2,0,0],16);b.sil(.7,.7,sport?6.2:6.8,HITAM,'d',null,[PI/2,0,0],14)}}
function spring3(b,r,L,gg,tb,c,y0=0){const N=b.q>.7?gg*12:gg*7,p=[];for(let i=0;i<=N;i++){const a=i/N*gg*TAU;p.push([Math.cos(a)*r,y0+i/N*L,Math.sin(a)*r])}b.add(new T3.TubeGeometry(new T3.CatmullRomCurve3(p.map(a=>new T3.Vector3(...a))),N,tb,b.q>.7?8:5),c,'g')}
function skru(b,p,r,R=.45){b.push(p,r);b.sil(R,R,R*.8,BESI,'m',null,[PI/2,0,0],6);b.sil(R*1.35,R*1.35,R*.25,KROM,'m',[0,0,-R*.45],[PI/2,0,0],14).pop()}
function botol(b,p,g,w=9,h=20,d=5.5){const c=g===1?'#e9ebee':p.c,c2=g===0?'#f4f4f2':p.c;
 b.plat([[-w/2,0],[w/2,0],[w/2,h*.62],[w*.42,h*.8],[w*.2,h*.9],[-w*.12,h*.9],[-w*.38,h*.86],[-w/2,h*.7]],d,c,'g',null,null,{b:.6});
 b.kotak(w*.12,h*.22,d*1.02,HIJ_gelap(c),'g',[-w*.32,h*.72,0],[0,0,-.25]);
 b.sil(1.5,1.5,1,c,'g',[w*.06,h*.93,0]);if(!b.tbk)b.sil(1.8,1.8,1.8,g===2?EMAS:p.c==='#1fae5a'?'#f2c500':'#22252a','d',[w*.06,h*.99,0],null,18);
 b.kotak(w*.82,h*.5,d*1.01,c2,'d',[0,h*.32,0]);b.kotak(w*.82,h*.09,d*1.025,g===2?EMAS:HITAM,'d',[0,h*.5,0]);b.kotak(w*.5,h*.03,d*1.03,g===0?p.c:'#ffffff','d',[-w*.1,h*.22,0]);b.kotak(w*.64,h*.03,d*1.03,g===0?p.c:'#ffffff','d',[-w*.03,h*.16,0]);
 b.lbl={t:p.l,p:[0,h*.375,d*.515],w:w*.8,h:h*.15,c:g===0?p.c:'#ffffff'}}
function HIJ_gelap(c){return '#'+new T3.Color(c).multiplyScalar(.7).getHexString()}
function skrin(b,w,h,c,p){b.kotak(w,h,.05,c,'g',p)}

/* Setiap sparepart ada model sendiri. b=pembina, p=parameter SKU, g=gred 0/1/2. Unit cm. */
const MODEL={
 plug(b,p,g){const k=p.w||1,r=p.r;b.push([0,-1.2,0]);b.sil(.5*k,.5*k,r,BESI,'m',[0,-r/2,0],null,20);for(let i=0;i<r/.16;i++)b.donat(.5*k,.06,KROM,'m',[0,-.1-i*.16,0],[PI/2,0,0],20,5);
  b.sil(.62*k,.62*k,.16,EMAS,'m',[0,.1,0]);b.sil(.86*k,.86*k,.75,g?KROM:BESI,'m',[0,.55,0],null,6);b.sil(.72*k,.8*k,.35,BESI,'m',[0,1.1,0]);
  b.larik([[.62*k,1.2],[.6*k,1.5],[.46*k,1.7],[.5*k,1.85],[.42*k,1.97],[.48*k,2.12],[.4*k,2.24],[.46*k,2.4],[.38*k,2.5],[.36*k,3.6],[.24,3.75]],'#f6f5f0','g',null,null,28);
  b.kotak(.5,.7,.02,'#22242a','d',[0,2.95,.37*k]);
  b.sil(.2,.24,.75,g===2?EMAS:KROM,'m',[0,4.05,0]);b.sil(.27,.27,.2,KROM,'m',[0,4.35,0]);b.sil(.1,g===2?.05:.13,.3,KROM,'m',[0,-r-.1,0]);b.paip([[.4*k,-r+.05,0],[.42*k,-r-.25,0],[.25*k,-r-.4,0],[-.05,-r-.4,0]],.09,BESI,'m',12,6);b.pop()},
 oil(b,p,g){botol(b,p,g)},
 airfil(b,p,g){if(p.span){b.sil(4.6,4.6,7,p.c||'#3b3d42','d',[0,3.5,0],null,30);b.sil(3.4,3.4,7.1,'#1c1d20','d',[0,3.55,0],null,24);for(let i=0;i<(b.q>.7?70:20);i++){const a=i*2.4,y=(i*.37)%6.6+.2;b.bola(.16,'#15161a','d',[Math.cos(a)*4.58,y,Math.sin(a)*4.58],null,5)}b.donat(4.3,.35,KELABU,'d',[0,7,0],[PI/2,0,0]);return}
  const{w,h}=p;b.push(null,[-.5,0,0]);b.plat(bulat4(w,h,1),2.2,HITAM,'g',null,null,{b:.25});const n=Math.round(w*1.1);for(let i=0;i<n;i++)b.kotak(.12,h-1.6,2.6,g===1?'#e8d28a':'#d9cfae','d',[-w/2+1.2+i*(w-2.4)/(n-1),0,.1]);for(const s of[-1,1]){b.kotak(w-1.2,.35,.4,HITAM,'g',[0,s*h*.17,1.45]);b.kotak(1.6,1,.8,HITAM,'g',[s*w/2,0,.3])}b.pop()},
 tiub(b,p,g){b.donat(p.R,p.r,'#26272b','g',null,null,60,14);b.donat(p.R,.12,'#3a3c41','d',[0,0,p.r],null,60,4);b.push([0,-p.R+p.r,0]);b.sil(.42,.42,3.6,EMAS,'m',[0,1.6,0],null,12);b.sil(.8,.8,.35,EMAS,'m',[0,.5,0],null,6);b.sil(.5,.5,.8,HITAM,'d',[0,3.6,0],null,12);b.sil(1.6,2,.4,GETAH,'d',[0,.1,0]);b.pop()},
 tayar(b,p,g){tayar3(b,p.R,p.w,1,GETAH,p.w===8.5);if(g===2){const R=p.R-p.w*.42;b.donat(R,.22,'#e8e9ea','d',[0,0,p.w*.47],null,44,5)}},
 shoe(b,p,g){const R=p.R,w=p.w;for(const s of[-1,1]){b.push(null,[0,0,s>0?0:PI]);const S=new T3.Shape();S.absarc(0,0,R-.5,-1.12,1.12,false);S.absarc(0,0,R-.95,1.12,-1.12,true);b.plat(S,w,'#c9cdd1','m');
   const F=new T3.Shape();F.absarc(0,0,R,-.92,.92,false);F.absarc(0,0,R-.5,.92,-.92,true);b.plat(F,w,'#4a3a30','d');
   const W=new T3.Shape();W.absarc(0,0,R-.9,-1.25,1.25,false);W.absarc(-1.2,0,R-1.4,1.0,-1.0,true);b.plat(W,.5,'#c9cdd1','m',null,null,{cs:16});b.sil(.6,.6,.8,BESI,'m',[(R-1.2)*.36,R*.86,0],[PI/2,0,0],14);b.sil(.5,.5,.8,BESI,'m',[(R-1.2)*.36,-R*.86,0],[PI/2,0,0],14).pop()}
  for(const y of[-1,1])b.push([-R*.32,y*R*.5,0],[0,0,-PI/2]),spring3(b,.32,R*.64,9,.07,g?'#d5662a':BESI),b.pop()},
 padf(b,p,g){padBrek(b,p,g)},
 disc(b,p,g){const R=p.R;b.plat(cincin(R,R*.72,b.q>.7?30:10,.38,R*.86),.4,KROM,'m',null,null,{cs:b.q>.7?26:14});b.plat(cincin(R*.45,R*.3,p.n,.45,R*.375),.5,g===2?EMAS:'#4a4e54','m',null,null,{cs:18});for(let i=0;i<p.n;i++){b.push(null,[0,0,(i+.5)/p.n*TAU]);b.plat([[R*.42,-1],[R*.75,-1.7],[R*.75,1.2],[R*.42,1]],.45,g===2?EMAS:'#4a4e54','m').pop()}},
 rantai(b,p,g){const N=b.q>.7?p.n:24,rx=11,ry=5.4,c=[['#7f858b','#9aa0a5'],['#6a6f76','#c7ccd0'],[EMAS,'#e8c25a']][g];const per=i=>{const a=i/N*TAU*1;return[Math.cos(a)*rx,Math.sin(a)*ry*(1+.12*Math.sin(a*2)),Math.sin(a)*.8]};rantaiLingkar(b,N,per,TAU*Math.sqrt((rx*rx+ry*ry)/2)/N,p.w,c[0],c[1])},
 sproket(b,p,g){const c=g===2?EMAS:g===1?KROM:'#9aa0a6';const G2=gear(p.b,1.27,2.9,4,.45,3.9);b.plat(G2,.7,c,'m',[1.5,0,0],null,{cs:14});const R=G2.R;for(let i=0;i<6;i++){const a=i/6*TAU;b.sil(1,1,.74,'#50555b','d',[1.5+Math.cos(a)*(R*.74),Math.sin(a)*R*.74,0],[PI/2,0,0],18)}const G1=gear(p.a,1.27,.95,2,.32,1.65);b.plat(G1,.75,'#a9aeb3','m',[-R*.86,-R*.72,1.6],[0,0,.1],{cs:10})},
 belt(b,p,g){const o=(k,n=60)=>gelung(b.s(n),t=>{const a=t*TAU;return[Math.cos(a)*(11+k)*(1+.0*k),Math.sin(a)*(5+k+Math.cos(a)*.8)]});const S=new T3.Shape(o(0).map(a=>new T3.Vector2(...a)));S.holes.push(new T3.Path(o(-.7).reverse().map(a=>new T3.Vector2(...a))));b.push(null,[-.4,.2,0]);b.plat(S,1.9,'#1b1c1f','d');const n=b.q>.7?64:30;for(let i=0;i<n;i++){const a=i/n*TAU;b.kotak(.5,.5,1.7,'#2a2c30','d',[Math.cos(a)*10,Math.sin(a)*(4+Math.cos(a)*.8),0],[0,0,a])}const Z=new T3.Shape(o(.03).map(a=>new T3.Vector2(...a)));Z.holes.push(new T3.Path(o(-.05).reverse().map(a=>new T3.Vector2(...a))));b.plat(Z,.35,g===2?EMAS:g===1?'#e9e9e9':'#c8c8c8','d');b.pop()},
 bateri(b,p,g){const{w,d,h}=p,c=['#2a2d33','#e9eaec','#16181c'][g];b.kotak(w,h*.8,d,c,'g',[0,h*.4,0]);b.kotak(w*1.01,h*.18,d*1.01,g===1?'#1b1d22':'#3c4047','g',[0,h*.89,0]);b.kotak(w*.86,h*.46,d*1.02,g===2?EMAS:g===1?'#1b4fae':'#d42a2a','d',[0,h*.42,0]);b.kotak(w*.86,h*.1,d*1.03,'#ffd83a','d',[0,h*.22,0]);for(const s of[-1,1]){b.kotak(1.5,1.1,1.3,'#9aa0a6','m',[s*w*.38,h+.45,d*.2]);b.sil(.33,.33,1.5,s<0?'#d42a2a':'#1a1a1a','d',[s*w*.38,h+.5,d*.2],[PI/2,0,0],10);skru(b,[s*w*.38,h+.5,d*.2+.8],null,.32)}for(let i=0;i<6;i++)b.sil(.45,.45,.2,HITAM,'d',[-w*.3+i*w*.12,h*.99,-d*.2],null,12);b.lbl={t:p.h>10?'12V':'12V MF',p:[0,h*.46,d*.515],w:w*.6,h:h*.24,c:'#ffffff'}},
 mentol(b,p,g){const t=p.t;if(g===2){b.sil(.75,.75,2.2,'#22252a','m',[0,1.6,0]);for(let i=0;i<6;i++)b.kotak(.12,1.2,.4,'#fff6b8','g',[Math.cos(i/6*TAU)*.72,2,Math.sin(i/6*TAU)*.72]);b.sil(1.5,1.2,2,'#3a3e45','m',[0,-1.4,0]);for(let i=0;i<8;i++)b.kotak(3.4,.12,.3,'#3a3e45','m',[0,-1.4,0],[0,i/8*PI,0])}
  else{b.larik([[0,3.6],[.35,3.55],[.62,3.2],[t===3?.6:.72,2.4],[t===3?.6:.78,1.6],[.6,.6],[.55,.3]],'#dff0f7','g',null,null,24);b.sil(.05,.05,1.3,BESI,'m',[.2,1.4,0],null,6);b.sil(.05,.05,1.3,BESI,'m',[-.2,1.4,0],null,6);b.donat(.18,.05,'#ffc45a','g',[0,2.1,0],[PI/2,0,0],10,5);if(t===3)b.sil(.63,.63,.5,'#3b5fa8','g',[0,3.3,0])}
  b.sil(t===0?.95:1.9,t===0?.95:1.9,.2,KROM,'m',[0,.15,0],null,26);if(t)for(let i=0;i<3;i++)b.kotak(.6,.18,.9,KROM,'m',[Math.sin(i/3*TAU)*2.05,.15,Math.cos(i/3*TAU)*2.05],[0,i/3*TAU,0]);b.sil(1,1,1.6,BESI,'m',[0,-.7,0]);const n=t===3||t===2?3:2;for(let i=0;i<n;i++)b.kotak(.55,1.1,.12,EMAS,'m',[(i-(n-1)/2)*.75,-1.9,i===1&&n===3?.4:0])},
 hon(b,p,g){const c=HITAM;if(g===2){b.larik([[.5,0],[1,1],[2.4,1.8],[3.6,2],[3.7,2.2],[2.2,2.1],[.6,1.4]],c,'g',[2,0,0],[PI/2,0,0],30);b.donat(1.8,1,c,'g',[-.3,.8,-.6],null,30,14);b.sil(1.6,1.6,2,HITAM,'d',[-1,-1,-1.4],[PI/2,0,0]);return}
  b.larik([[0,.9],[1.4,.9],[1.7,.6],[2.9,.75],[3.4,.3],[3.5,0],[3.4,-.4],[2.2,-.8],[2,-1.6],[0,-1.7]],c,'g',null,[PI/2,0,0],40);for(let i=0;i<3;i++)b.donat(1.9+i*.5,.07,'#4a4d53','m',[0,0,.72-i*.02],null,34,5);b.donat(3.42,.13,g?EMAS:KROM,'m',null,null,40,6);b.sil(.5,.5,.4,BESI,'m',[0,0,1],[PI/2,0,0],6);b.kotak(1,4.6,.2,BESI,'m',[0,3.2,-1.6]);b.donat(.6,.25,BESI,'m',[0,5.4,-1.6],null,16,6);for(const s of[-.7,.7])b.kotak(.6,.12,1.1,EMAS,'m',[s,-1.2,-2.1])},
 kabelm(b,p,g){kabel(b,p,g)},
 lever(b,p,g){const c=g===1?HITAM:'#c5c9cd';for(const s of[-1,1]){b.push([0,s*2.6,0],[0,0,s*.06],[1,s,1]);b.plat([[-8,.5],[-7.5,-.6],[-5.4,-.8],[-3,-.1],[2,.35],[6.4,-.3],[8.2,-.2],[8.8,.35],[8,.95],[5.6,.7],[1.5,1.35],[-3,1.15],[-5.6,1.4],[-7.6,1.2]],.95,c,'g',null,null,{b:.22,l:1,n:70});b.sil(.42,.42,1.05,KELABU,'d',[-7,.35,0],[PI/2,0,0],14);if(g===2){b.sil(.6,.6,1.3,EMAS,'m',[-3.6,.4,0],[PI/2,0,0],16);for(let i=0;i<3;i++)b.sil(.3,.3,1,HITAM,'d',[0+i*1.7,.8,0],[PI/2,0,0],12)}b.pop()}},
 grip(b,p,g){for(const s of[-1,1]){b.push([0,s*2.3,0],[0,0,PI/2]);const c='#1b1c1f';b.sil(1.45,1.5,11.5,'#1b1c1f','d');for(let i=0;i<(b.q>.7?17:8);i++)b.donat(1.5,.13,i%5===2?c:'#2b2d31','d',[0,-4.8+i*(b.q>.7?.6:1.2),0],[PI/2,0,0],24,5);b.sil(2.1,2.1,.4,c,'d',[0,-5.8,0]);b.sil(1.55,1.35,1.4,g?KROM:'#2b2d31',g?'m':'d',[0,6.4,0]);b.sil(1.15,1.15,11.6,'#0c0c0d','d',[0,-.15,0]);b.pop()}},
 cermin(b,p,g){for(const s of[-1,1]){b.push([s*7.5,0,0]);b.paip([[0,-9,0],[0,-4,0],[s*1.2,1,0],[s*3,5,.2]],.42,HITAM,'g',18,8);b.sil(.7,.7,1.3,BESI,'m',[0,-9,0],null,6);b.sil(.42,.42,1.6,KROM,'m',[0,-10.2,0],null,12);b.push([s*3.2,7.4,.4],[0,0,s*-.12]);const S=p.q?bulat4(10,6.6,2):[[-5.6*s,-2.2],[-4.6*s,2.8],[0,3.6],[5*s,2.6],[5.8*s,-.6],[2.6*s,-3.4],[-2.6*s,-3.4]];b.plat(S,2.2,HITAM,'g',null,null,{b:.7,l:1});b.push([0,0,1.12],null,[.88,.86,1]);b.plat(S,.1,'#dbe8f0','m',null,null,{l:1}).pop().pop().pop()}},
 absorber(b,p,g){const L=p.L,n=p.n;for(let i=0;i<n;i++){b.push([(i-(n-1)/2)*8.4,-L/2,0]);const c=['#d9dcdf','#d42a2a','#f2c500'][g];b.sil(1.3,1.3,L*.42,g?HITAM:BESI,g?'g':'m',[0,L*.27,0]);b.sil(.65,.65,L*.5,KROM,'m',[0,L*.62,0]);spring3(b,2.25,L*.62,n>1?10:7,n>1?.36:.52,c,L*.24);for(const y of[L*.22,L*.88])b.sil(2.9,2.9,.7,g===2?EMAS:BESI,'m',[0,y,0]);for(const y of[0,L]){b.donat(1.05,.5,g?HITAM:BESI,g?'g':'m',[0,y,0],null,20,8);b.sil(.85,.85,1.9,GETAH,'d',[0,y,0],[PI/2,0,0],16);b.sil(.5,.5,2.2,KROM,'m',[0,y,0],[PI/2,0,0],14)}b.sil(1.1,1.5,L*.1,BESI,'m',[0,L*.07,0]);b.sil(1.5,1.1,L*.08,BESI,'m',[0,L*.93,0]);if(g===2){b.sil(1.5,1.5,L*.34,EMAS,'m',[3.9,L*.76,0]);b.bola(1.5,EMAS,'m',[3.9,L*.93,0]);b.paip([[3.9,L*.6,0],[3.4,L*.52,.5],[1,L*.2,.8]],.35,HITAM,'d',14,6)}b.pop()}},
 karb(b,p,g){const a='#b4b9be';b.push(null,[.12,-.5,0]);b.sil(2.1,2.1,7,a,'m',null,[0,0,PI/2],28);b.sil(1.65,1.65,7.1,'#101113','d',null,[0,0,PI/2],24);for(const s of[-1,1]){b.sil(2.6,2.6,.6,a,'m',[s*3.4,0,0],[0,0,PI/2],28)}
  if(p.fi){b.kotak(3.6,2.6,2.6,HITAM,'g',[0,.4,2.7]);b.kotak(2,1.6,1.2,'#eceae0','g',[0,1.9,3.4]);b.sil(.62,.62,4,'#2aa24a','g',[1.5,3.4,0],[0,0,-.5],14);b.kotak(1.4,1.2,1.2,HITAM,'d',[2.6,5.4,0],[0,0,-.5]);b.sil(1.7,1.7,.5,BESI,'m',[0,0,-2.7],[PI/2,0,0],24);b.paip([[1.6,.6,-2.9],[0,1.9,-2.9],[-2.8,1.4,-2.9]],.14,KROM,'m',12,6);b.kotak(.5,3.2,.3,KROM,'m',[1.2,.2,-2.95],[0,0,.7]);b.pop();return}
  if(p.cv){b.sil(2.9,2.9,1,HITAM,'g',[0,4,0]);b.sil(2.4,2.9,1,HITAM,'g',[0,5,0]);b.sil(2,2,2.4,a,'m',[0,2.6,0])}else{b.sil(1.7,1.7,5,a,'m',[0,3.4,0]);b.sil(1.95,1.95,1.2,HITAM,'g',[0,6.2,0],null,20);b.sil(.4,.6,1.2,HITAM,'d',[0,7.3,0],null,12)}
  b.kotak(4.6,3.4,4.2,a,'m',[0,-3.1,0]);b.kotak(5,.5,4.6,BESI,'m',[0,-1.6,0]);b.sil(.8,.8,.6,EMAS,'m',[0,-5,0],null,6);for(const x of[-1,1])for(const z of[-1,1])b.sil(.3,.3,.7,KROM,'m',[x*2,-1.2,z*1.8],null,8);b.sil(.36,.36,2,EMAS,'m',[-1.2,-.6,2.6],[PI/2,0,0],10);b.sil(.5,.5,.5,EMAS,'m',[-1.2,-.6,3.6],[PI/2,0,0],8);b.paip([[1.4,-2.4,2.2],[2.2,-2.6,3.4],[2.4,-4.6,3.8]],.32,BESI,'m',10,7);b.paip([[-2,-4.4,0],[-3.4,-5.4,.4],[-3.4,-7.4,.4]],.3,'#cfd6da','g',10,6);b.pop()},
 clutch(b,p,g){for(let i=0;i<p.n;i++){b.push([(i-(p.n-1)/2)*2.2,(i-(p.n-1)/2)*.7,-i*.6],[0,-.75,0]);b.plat(cincin(5,3.7),.3,BESI,'m',null,null,{cs:26});for(let j=0;j<(b.q>.7?24:14);j++){b.push(null,[0,0,j/(b.q>.7?24:14)*TAU]);b.kotak(1.15,.95,.5,['#8a6a45','#5b4a36','#7d2f22'][g],'d',[4.35,0,0]).pop()}for(let j=0;j<8;j++){b.push(null,[0,0,(j+.5)/8*TAU]);b.kotak(1,1.4,.3,BESI,'m',[5.3,0,0]).pop()}b.pop()}},
 blok(b,p,g){const R=p.R,c='#b2b7bc';b.push([-R*1.5,0,0],[0,-.35,0]);if(p.cair){b.kotak(R*3,R*2.9,R*3,c,'m');b.sil(.9,.9,1.6,c,'m',[-R*1.7,.4,0],[0,0,PI/2],18)}else{b.sil(R*1.25,R*1.25,R*3,c,'m');for(let i=0;i<9;i++)b.plat(bulat4(R*3.5,R*3.4,1),.18,c,'m',[0,-R*1.2+i*R*.3,0],[PI/2,0,0])}b.plat(cincin(R*1.18,R),.6,g===2?EMAS:KROM,'m',[0,R*1.5,0],[PI/2,0,0],{cs:28});b.sil(R,R,.3,'#131417','d',[0,R*1.5+.02,0],null,30);b.sil(R,R*.98,1.6,KROM,'m',[0,-R*1.9,0],null,30);for(const x of[-1,1])for(const z of[-1,1])b.sil(.45,.45,.2,'#26282c','d',[x*R*1.2,R*1.5,z*R*1.2],null,12);b.pop();
  b.push([R*1.9,-R*.5,R*1.2],[.25,0,-.12]);const P='#d6d9dc';b.sil(R*.97,R*.97,R*1.25,P,'m',[0,0,0],null,32);b.sil(R*.8,R*.97,.35,P,'m',[0,R*.63+.17,0],null,32);for(let i=0;i<3;i++)b.donat(R*.965,.07,'#33363b','m',[0,R*.42-i*.4,0],[PI/2,0,0],34,5);b.sil(R*.27,R*.27,R*1.96,KROM,'m',[0,-R*.15,0],[PI/2,0,0],18);b.sil(R*.17,R*.17,R*1.98,HITAM,'d',[0,-R*.15,0],[PI/2,0,0],14);b.kotak(R*1.1,.9,R*2,'#26282c','d',[0,-R*.72,0]).pop()},
 ekzos(b,p,g){const c=g===1?'#26282c':p.b||p.p?'#2b2d31':KROM,m=g===1&&!p.b?'g':'m';if(p.c){b.paip([[30,14,0],[33,6,0],[28,-2,0],[18,-5,0]],1.9,c,'m',24,12);b.larik([[1.9,0],[5.4,14],[5.8,20],[2,34],[1.6,38]],c,'m',[18.5,-5,0],[0,0,PI/2+.04],30);b.larik([[1.6,0],[3.4,1.5],[3.5,17],[2.6,19],[1,19.2]],g===2?c:KELABU,'m',[-19,-6.4,0],[0,0,PI/2+.04],26);return}
  if(!p.p)b.paip([[28,14,0],[31,8,0],[28,0,0],[16,-4.4,0],[2,-4.6,0]],p.b?1.6:1.25,c,'m',30,12);else b.paip([[10,12,0],[13,5,0],[9,-1,0],[2,-3,0]],1.4,c,'m',20,12);const R=p.b?4.3:p.p?5:3.4,L=p.p?27:33;b.larik([[1.2,0],[R*.8,2.5],[R,6],[R,L-4],[R*.82,L-1],[R*.5,L]],c,'m',[4,-4.4,0],[0,0,PI/2-.12],30);b.sil(1.2,1.2,2.4,HITAM,'d',[3.6-L*.99,-.5,0],[0,0,PI/2-.12],16);b.push([-10,-2.9,0],[0,0,-.12]);b.plat([[-11,-1.9],[9,-1.4],[10,1],[-10,2.2]],.6,KROM,'g',[0,.6,R+.35],null,{b:.15});for(const x of[-6,0,6])b.plat([[x-.9,-.7],[x+.7,-.6],[x+1.3,.9],[x-.3,.8]],.65,HITAM,'d',[0,.6,R+.36]);b.pop();b.kotak(1.6,5,.5,BESI,'m',[-12,2.8,0]);b.kotak(4,.5,3.8,BESI,'m',[27.7,14.4,0])},
 cover(b,p,g){const c=['#d42a2a','#1b57c9','#17181c'][g],c2=g===2?EMAS:'#f1f2f4';const k=p.r==='cub';for(const s of[-1,1]){b.push([0,0,s*9],null,[1,1,s]);
   b.plat(k?[[6,24],[13,20],[22,12],[24,2],[17,-12],[9,-20],[4,-14],[8,-2],[4,10]]:[[6,24],[12,22],[19,10],[20,-4],[14,-18],[5,-20],[6,-6],[3,10]],1.6,c,'g',null,[0,.18,0],{b:.5,l:1});b.plat(k?[[10,16],[18,9],[17,5],[8,9]]:[[9,14],[16,8],[15,4],[8,8]],1.9,c2,'g',[0,0,.2],[0,.18,0],{b:.2});
   b.plat(k?[[-32,16],[-10,10],[-4,2],[-10,-6],[-20,-2],[-34,10]]:[[-30,10],[-8,9],[-4,0],[-8,-9],[-20,-8],[-31,2]],1.6,c,'g',null,[0,-.08,0],{b:.5,l:1});b.plat([[-26,9],[-10,6],[-9,3],[-24,6]],1.9,c2,'g',[0,0,.2],[0,-.08,0],{b:.2}).pop()}
  b.plat([[-7,0],[-5,7],[0,9],[5,7],[7,0],[4,-6],[0,-8],[-4,-6]],3,c,'g',[17,28,0],[0,PI/2-.2,0],{b:1,l:1});b.kotak(.5,3,9,'#e8f4fb','g',[19,28,0],[0,-.2,0])},
};
function padBrek(b,p,g){const{w,h}=p;for(const s of[-1,1]){b.push([s*.6,s*h*.36,s*1.1],[-.15,.5*s,0]);b.plat([[-w/2,-h*.35],[-w*.36,-h/2],[w*.36,-h/2],[w/2,-h*.2],[w*.46,h*.3],[w*.2,h*.5],[-w*.3,h*.5],[-w/2,h*.2]],.42,'#33363b','m',null,null,{b:.06});const f=['#4b4540','#5a5048','#8a5a3a'][g];b.plat([[-w*.4,-h*.4],[-.12,-h*.4],[-.12,h*.38],[-w*.36,h*.36]],.5,f,'d',[0,0,.44]);b.plat([[.12,-h*.4],[w*.38,-h*.38],[w*.4,h*.22],[w*.2,h*.38],[.12,h*.38]],.5,f,'d',[0,0,.44]);b.sil(.3,.3,.5,'#101113','d',[-w*.42,h*.28,0],[PI/2,0,0],12);b.pop()}}
function kabel(b,p,g){const c=g===1?'#2b2d31':HITAM,R=6.5;const P=[];const N=b.q>.7?64:26;for(let i=0;i<=N;i++){const a=i/N*TAU*2.3+.4;P.push([Math.cos(a)*(R+i/N*.8),Math.sin(a)*(R+i/N*.8),i/N*1.6])}const e=P[N],f=P[0];b.add(new T3.TubeGeometry(new T3.CatmullRomCurve3(P.map(a=>new T3.Vector3(...a))),N,.34,b.s(8)),c,'g');
 const t=(q,r,d)=>{b.push(q,[0,0,r]);b.sil(.55,.55,1.6,BESI,'m',[0,d*.8,0],null,12);b.sil(.85,.85,.5,BESI,'m',[0,d*1.4,0],null,6);b.sil(.42,.42,1.8,EMAS,'m',[0,d*2.3,0],null,12);b.sil(.1,.1,3.4,KROM,'m',[0,d*4.6,0],null,6);b.sil(p.c?.5:.38,p.c?.5:.38,.7,KROM,'m',[0,d*6.4,0],[PI/2,0,0],12).pop()};t(f,Math.atan2(f[1],f[0]),-1);t(e,Math.atan2(e[1],e[0]),1)}

/* Cache geometri siap ikut SKU + gred */
const GEO=new Gudang(30);
function geoPart(sku,g=0,q=1){const k=sku.id+'|'+g+'|'+q;let G=GEO.get(k);if(!G){const b=new B(q);MODEL[sku.t](b,sku.p,g);G=b.build();G.lbl=b.lbl;GEO.set(k,G)}return G}
function meshPart(sku,g=0,q=1){const G=geoPart(sku,g,q),m=new T3.Mesh(G,BAHAN);m.castShadow=true;if(G.lbl&&q>=1)m.add(labelMesh(G.lbl));return m}
function labelMesh(l){const c=document.createElement('canvas');c.width=256;c.height=Math.max(32,Math.round(256*l.h/l.w));const x=c.getContext('2d');x.fillStyle=l.c;x.textAlign='center';x.textBaseline='middle';let s=c.height*.95;x.font=`900 ${s}px "Saira Condensed",Arial Narrow,sans-serif`;const w=x.measureText(l.t).width;if(w>246){s*=246/w;x.font=`900 ${s}px "Saira Condensed",Arial Narrow,sans-serif`}x.fillText(l.t,128,c.height*.54);const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;const m=new T3.Mesh(new T3.PlaneGeometry(l.w,l.h),new T3.MeshBasicMaterial({map:t,transparent:true}));m.position.set(...l.p);return m}
