// 019 - Comparacao: a historia do universo espremida em um ano (calendario cosmico).
// Paleta: azul-gelo, ambar, menta, coral e magenta; fundos violeta, anil, rosa-ambar, esmeralda, oliva e ameixa.
// Barra do ano no topo, relogio de 24 h e semana de dezembro no lugar do relogio/velocimetro dos videos anteriores.
// Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,planet,mk,std,M,c2,txt,pill} from './lib.js';
const ES='#8ec5ff',SO='#ffcf5c',VI='#7cf5c4',DI='#ff8a6b',HU='#ff6ad5',PI=Math.PI;
const OY=1.0;
const P2=(p)=>{const k=10/(10-p.z);return [540+p.x*263.7*k,960-(p.y-.5)*263.7*k]};
// fracoes do ano (dia 0 = 1o de janeiro 00:00, 365 dias)
const F={jan3:2/365,set1:243.33/365,set30:272.96/365,dez25:358.52/365,dez30:363.25/365,h2348:1-11.43/525600};
const MES=['J','F','M','A','M','J','J','A','S','O','N','D'];
// ---------- texturas ----------
const rS=ramp([[170,40,0],[245,110,10],[255,185,50],[255,240,170]]);
const tS=tex(512,(x,y,z)=>rS(cl((fb(x*8,y*8,z*8,5)-.2)*1.7)));
// Terra jovem: oceano escuro, pouca terra, muita nuvem
const tE0=tex(1024,(x,y,z)=>{const l=fb(x*2.2+1,y*2.2+5,z*2.2+2,6);let c=l>.6?[120,90,70]:[20,60,110].map((v,i)=>v+(l-.35)*[50,120,160][i]);const k=ss(.5,.7,fb(x*3+4,y*4,z*3,5))*.75;return c.map(v=>mix(v,235,k))});
// Terra verde (dinossauros)
const tE1=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.66?[120,140,70]:[40,130,55]):[16,70,150].map((v,i)=>v+(l-.35)*[60,160,200][i]);if(Math.abs(y)>.92)c=[240,248,255];const k=ss(.58,.75,fb(x*3+9,y*5,z*3,5))*.7;return c.map(v=>mix(v,255,k))});
// Terra de noite com luzes
const tE2=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);if(l<=.53)return [8,18,45];const s=fb(x*40,y*40,z*40,2);return s>.62?[255,210,120]:[22,26,30]});
// ---------- hook: 12 meses em roda, depois o Big Bang ----------
const sH=mk('rgba(70,30,130,.55)','rgba(20,30,90,.5)',2.4);
const MC=['#8ec5ff','#9fb0ff','#b49cff','#d08cff','#ff8ae0','#ff8ab0','#ff9a7a','#ffb35c','#ffcf5c','#d9f06a','#7cf5c4','#5ce1e6'];
const HM=MC.map(c=>{const g=new X.Group();g.add(M(new X.SphereGeometry(.17,32,20),std(c,{emissive:c,emissiveIntensity:.35})));g.add(glow(c,.7,.5));sH.add(g);return g});
const bang=glow('#fff4d8',1,1),bang2=glow('#ffb86b',1,.7);bang.position.set(0,OY,0);bang2.position.set(0,OY,0);sH.add(bang,bang2);
const NB=500,bp=new Float32Array(NB*3),bd=[...Array(NB)].map(()=>{const a=rnd()*2*PI,b=Math.acos(2*rnd()-1),v=.6+rnd()*2.2;return [Math.sin(b)*Math.cos(a)*v,Math.cos(b)*v*.9,Math.sin(b)*Math.sin(a)*v]});
const bG=new X.BufferGeometry();bG.setAttribute('position',new X.BufferAttribute(bp,3));
const bC=new Float32Array(NB*3);for(let i=0;i<NB;i++){const c=new X.Color(MC[i%12]);bC[i*3]=c.r;bC[i*3+1]=c.g;bC[i*3+2]=c.b}bG.setAttribute('color',new X.BufferAttribute(bC,3));
const bPts=new X.Points(bG,new X.PointsMaterial({size:.14,vertexColors:true,transparent:true,depthWrite:false,blending:X.AdditiveBlending}));bPts.position.set(0,OY,0);sH.add(bPts);
// ---------- 1: primeiras estrelas e galaxias ----------
const sE=mk('rgba(15,30,110,.55)','rgba(10,80,110,.45)',1.5);sE.st.visible=false;
const FS=[...Array(14)].map((_,i)=>{const g=glow(['#cfe6ff','#8ec5ff','#ffffff','#b9d4ff'][i%4],.5+rnd()*.6,1);g.position.set((rnd()-.5)*3.6,OY+(rnd()-.5)*2.8,(rnd()-.5)*1.5);g.d=rnd()*1.6;sE.add(g);return g});
function galaxy(c1,c2c,n=900){const p=new Float32Array(n*3),c=new Float32Array(n*3),A=new X.Color(c1),B=new X.Color(c2c);
 for(let i=0;i<n;i++){const arm=i%2,r=Math.pow(rnd(),.7)*1,a=arm*PI+r*4.2+(rnd()-.5)*.6;p[i*3]=Math.cos(a)*r;p[i*3+1]=(rnd()-.5)*.06;p[i*3+2]=Math.sin(a)*r;const k=A.clone().lerp(B,r);c[i*3]=k.r;c[i*3+1]=k.g;c[i*3+2]=k.b}
 const G=new X.BufferGeometry();G.setAttribute('position',new X.BufferAttribute(p,3));G.setAttribute('color',new X.BufferAttribute(c,3));
 const g=new X.Group();g.add(new X.Points(G,new X.PointsMaterial({size:.07,vertexColors:true,transparent:true,depthWrite:false,blending:X.AdditiveBlending})));g.add(glow(c1,.6,.9));return g}
const GX=[[-1.0,OY+1.0,0,.7,'#fff2d0','#8ec5ff',.9],[1.05,OY+.25,-.5,.85,'#ffe0f0','#b49cff',1.2],[-.75,OY-.85,.3,.6,'#fff6e0','#5ce1e6',.6],[.9,OY+1.45,-1.5,.5,'#ffffff','#9fb0ff',1.5]].map(([x,y,z,s,a,b,tl])=>{const g=galaxy(a,b);g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.x=tl;sE.add(g);return g});
// ---------- 2: o Sol nasce de um disco de poeira ----------
const sSo=mk('rgba(140,70,20,.55)','rgba(120,30,80,.5)',0);sSo.add(new X.AmbientLight('#806050',.6));
const sun=new X.Group();sun.m=M(new X.SphereGeometry(.8,64,40),new X.MeshBasicMaterial({map:tS,toneMapped:false}));sun.add(glow('#ff9a30',3.4,.85),sun.m);sun.position.set(0,OY,0);sSo.add(sun);
const ND=1400,dp=new Float32Array(ND*3),dd=[...Array(ND)].map(()=>[.9+rnd()*1.6,rnd()*2*PI,(rnd()-.5)*.08]);
const dG=new X.BufferGeometry();dG.setAttribute('position',new X.BufferAttribute(dp,3));
const disk=new X.Points(dG,new X.PointsMaterial({size:.06,color:'#ffcf8a',transparent:true,opacity:.9,depthWrite:false,blending:X.AdditiveBlending}));disk.position.set(0,OY,0);disk.rotation.x=.35;sSo.add(disk);
// ---------- 3: vida - Terra jovem e microbios ----------
const sV=mk('rgba(10,90,70,.55)','rgba(15,40,100,.5)',2.6);
const pE0=planet(tE0,1.0,'#8fe8ff');pE0.position.set(0,OY-.05,0);sV.add(pE0);
const sV2=mk('rgba(10,110,80,.6)','rgba(5,60,60,.55)',2.2);sV2.st.visible=false;
const dish=M(new X.CircleGeometry(1.75,64),new X.MeshBasicMaterial({color:'#0b3b33',transparent:true,opacity:.75}),0,OY,-.3);sV2.add(dish);
const ringD=M(new X.TorusGeometry(1.78,.06,12,96),std('#bff8e4',{emissive:'#3fd9a8',emissiveIntensity:.4}),0,OY,-.3);sV2.add(ringD);
const MB=[...Array(22)].map((_,i)=>{const c=['#7cf5c4','#a8ff8a','#5ce1e6','#d9f06a'][i%4];const k=M(new X.CapsuleGeometry(.07+rnd()*.05,.18+rnd()*.25,6,12),std(c,{emissive:c,emissiveIntensity:.3,roughness:.4}));
 k.b=[(rnd()-.5)*2.6,(rnd()-.5)*2.6,rnd()*2*PI,.3+rnd()*.6];sV2.add(k);return k});
// ---------- 4: dinossauros - Terra verde e o meteoro ----------
const sD=mk('rgba(110,60,20,.55)','rgba(40,70,40,.5)',2.7);
const pE1=planet(tE1,1.0,'#9fe0ff');pE1.position.set(0,OY-.15,0);sD.add(pE1);
const met=glow('#fff0c0',.9,1),tail=[...Array(10)].map((_,i)=>{const g=glow(i%2?'#ffb070':'#ff7a40',.8-.05*i,.9-.06*i);sD.add(g);return g});sD.add(met);
const flash=glow('#fff1c8',1,1);flash.material.depthTest=false;flash.renderOrder=5;sD.add(flash);
const MA=new X.Vector3(2.6,OY+3.4,1.5),MB2=new X.Vector3(.45,OY+.35,.95);
// ---------- 5: a gente - Terra de noite ----------
const sHu=mk('rgba(110,20,90,.55)','rgba(20,20,80,.5)',.9);
const pE2=planet(tE2,.62,'#d07cff');pE2.position.set(0,OY-.55,0);pE2.m.material.emissive=new X.Color('#ffffff');pE2.m.material.emissiveMap=tE2;pE2.m.material.emissiveIntensity=.9;sHu.add(pE2);
// ---------- fim ----------
const sF=mk('rgba(20,80,100,.5)','rgba(90,30,120,.5)',2.6);
const pF=planet(tE1,.42,'#9fe0ff');pF.position.set(0,2.35,0);sF.add(pF);
// ---------- 2D ----------
const chip=(s,col,a=1,y=560)=>{if(a<=0)return;c2.save();c2.font='900 46px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(46,46*760/tw),w=tw*fz/46+80;pill(540-w/2,y-40,w,80,col,a);txt(s,540,y+2,fz,{st:0,col:'#0a0a12',a})};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(150,1395,780,140,'rgba(8,6,20,.86)',a);c2.save();c2.font='800 30px Montserrat';const lw=c2.measureText(lab).width;c2.font='900 58px Montserrat';const vw=c2.measureText(val).width;c2.restore();const fz=Math.min(58,58*(885-195-lw-40)/vw);txt(lab,195,1466,30,{al:'left',st:0,w:800,col:'#e4def5',a});txt(val,885,1468,fz,{al:'right',st:0,col,a})};
// barra do ano: f = fracao preenchida, mk = fracao do marcador, hl = trecho destacado [a,b]
function yearBar(f,col,a=1,hl=null,y0=350){if(a<=0)return;const L=160,W=760;pill(110,y0,860,132,'rgba(8,6,20,.84)',a);c2.save();c2.globalAlpha=a;
 MES.forEach((m,i)=>{const x=L+W*(i+.5)/12;const on=(i+.5)/12<=f+.001;txt(m,x,y0+40,28,{st:0,col:on?col:'rgba(255,255,255,.45)',a})});
 c2.globalAlpha=a;for(let i=1;i<12;i++){c2.fillStyle='rgba(255,255,255,.18)';c2.fillRect(L+W*i/12-1,y0+66,2,42)}
 c2.globalAlpha=a*.22;c2.fillStyle='#fff';c2.beginPath();c2.roundRect(L,y0+78,W,20,10);c2.fill();
 if(hl){c2.globalAlpha=a*.55;c2.fillStyle='#ffffff';c2.beginPath();c2.roundRect(L+W*hl[0],y0+72,Math.max(12,W*(hl[1]-hl[0])),32,16);c2.fill()}
 c2.globalAlpha=a;c2.fillStyle=col;if(f>0){c2.beginPath();c2.roundRect(L,y0+78,Math.max(20,W*cl(f)),20,10);c2.fill()}
 const x=L+W*cl(f);c2.fillStyle='#fff';c2.beginPath();c2.arc(x,y0+88,17,0,7);c2.fill();c2.fillStyle=col;c2.beginPath();c2.arc(x,y0+88,10,0,7);c2.fill();c2.restore()}
// relogio de 24 h do dia 31
function clock24(x,y,r,h,col,a=1){if(a<=0)return;c2.save();c2.globalAlpha=a;c2.fillStyle='rgba(8,6,20,.84)';c2.beginPath();c2.arc(x,y,r+24,0,7);c2.fill();
 c2.lineWidth=r*.1;c2.strokeStyle='rgba(255,255,255,.14)';c2.beginPath();c2.arc(x,y,r,0,7);c2.stroke();
 const A0=-PI/2;c2.strokeStyle=col;c2.lineCap='round';if(h>0){c2.beginPath();c2.arc(x,y,r,A0,A0+2*PI*cl(h/24));c2.stroke()}
 c2.lineWidth=3;c2.strokeStyle='rgba(255,255,255,.5)';for(let i=0;i<24;i++){const q=i/24*2*PI+A0;const l=i%6?.08:.18;c2.beginPath();c2.moveTo(x+Math.cos(q)*r*(.8-l),y+Math.sin(q)*r*(.8-l));c2.lineTo(x+Math.cos(q)*r*.8,y+Math.sin(q)*r*.8);c2.stroke()}
 const q=A0+2*PI*h/24;c2.strokeStyle='#fff';c2.lineWidth=r*.06;c2.beginPath();c2.moveTo(x,y);c2.lineTo(x+Math.cos(q)*r*.7,y+Math.sin(q)*r*.7);c2.stroke();c2.fillStyle='#fff';c2.beginPath();c2.arc(x,y,r*.08,0,7);c2.fill();c2.restore();
 const hh=Math.floor(h),mm=Math.floor((h-hh)*60);txt(`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`,x,y+r*.42,r*.3,{col,a,st:0})}
// semana do fim de dezembro: dias 25..31, destaca de d0 ate d1 (fracionario)
function week(p0,p1,a=1,y=600){if(a<=0)return;pill(110,y-70,860,140,'rgba(8,6,20,.84)',a);c2.save();c2.globalAlpha=a;
 for(let i=0;i<7;i++){const d=25+i,x=160+i*(760/7)+(760/7)/2;const on=d>=Math.floor(p0)&&d<p1;
  c2.globalAlpha=a*(on?.95:.18);c2.fillStyle=on?DI:'#ffffff';c2.beginPath();c2.roundRect(x-46,y-46,92,92,20);c2.fill();
  c2.globalAlpha=a;txt(String(d),x,y+2,42,{st:0,col:on?'#0a0a12':'rgba(255,255,255,.7)',a})}c2.restore()}
const MID=[540,950];
export default function quadro({n,t,t0,t1,u,d,at}){let S,z=10,cx=0,cy=.5,ly=.5;
if(n=='hook'){S=sH;const q=at('13,8 bilhões'),qb=at('O Big Bang'),qm=at('1º de janeiro');
 const col=ss(qb,qb+.6,t),ex=t-(qb+.6);
 HM.forEach((g,i)=>{const a=i/12*2*PI-PI/2+t*.25,R=mix(1.55,0,col);g.position.set(Math.cos(a)*R,OY+Math.sin(a)*R*.95,Math.sin(a)*.4*R);const s=ex>0?0.001:bk((t-.1-.05*i)/.4)*(1+.25*ss(q+.05*i,q+.3+.05*i,t));g.scale.setScalar(Math.max(.001,s))});
 const bs=ex>0?mix(.2,5,ss(0,1.2,ex)):.001;bang.scale.set(bs,bs,1);bang2.scale.set(bs*1.8,bs*1.8,1);bang.material.opacity=ex>0?1-.5*ss(.8,2,ex):0;bang2.material.opacity=bang.material.opacity*.7;
 const e=Math.max(0,ex);for(let i=0;i<NB;i++){const k=Math.min(e*1.1,1.7);bp[i*3]=bd[i][0]*k;bp[i*3+1]=bd[i][1]*k;bp[i*3+2]=bd[i][2]*k}bG.attributes.position.needsUpdate=true;bPts.visible=ex>0;bPts.rotation.y=t*.15;
 z=mix(10.3,9.8,ss(0,d,u));
 if(t<q-.05){chip('O UNIVERSO EM 1 ANO',HU,ss(.05,.35,u),400);panel('A GENTE CHEGA','NO FINZINHO',HU,ss(.6,1,u))}
 else if(t<qb-.05){chip('1 MÊS = 1,15 BILHÃO DE ANOS',SO,ss(q,q+.3,t),400);panel('13,8 BILHÕES DE ANOS','EM 12 MESES',SO,ss(q,q+.4,t))}
 else{yearBar(0,ES,ss(qb,qb+.4,t));panel('BIG BANG',t<qm?'MEIA-NOITE':'1º DE JANEIRO',ES,ss(qb,qb+.4,t))}}
if(n=='estrelas'){S=sE;const q=at('podem ter acendido'),qg=at('Daí pra frente');
 FS.forEach((g,i)=>{const k=ss(t0+.15+g.d*.7,t0+.55+g.d*.7,t);g.material.opacity=k*(.75+.25*Math.sin(t*5+i));const s=(.5+i%3*.25)*(1-.6*ss(qg,qg+1,t));g.scale.set(s*k+.001,s*k+.001,1)});
 GX.forEach((g,i)=>{const k=ss(qg+.3*i,qg+.3*i+.8,t);g.scale.setScalar(Math.max(.001,k*[.7,.85,.6,.5][i]));g.rotation.y=t*(.25+.08*i)});
 z=mix(10.4,9.6,ss(0,d,u));
 const f=t<qg?F.jan3*ss(.2,1,u):mix(F.jan3,.08,ss(qg,qg+2.5,t));yearBar(f,ES,ss(.1,.4,u));
 if(t>=qg-.05)panel('DEPOIS','GALÁXIAS',ES,ss(qg,qg+.4,t));else panel('PRIMEIRAS ESTRELAS',t<at('3 de janeiro')?'JÁ?':'3 DE JANEIRO',ES,ss(.5,.9,u))}
if(n=='sol'){S=sSo;const q=at('1º de setembro'),q2=at('Dois terços');
 const g=ss(q-1.2,q+.8,t);sun.scale.setScalar(Math.max(.001,mix(.05,1,g)));sun.m.rotation.y=t*.15;
 for(let i=0;i<ND;i++){const [r,a,h]=dd[i];const rr=mix(r,r*.55+.75,g),aa=a+t*(1.1/r);dp[i*3]=Math.cos(aa)*rr;dp[i*3+1]=h;dp[i*3+2]=Math.sin(aa)*rr}dG.attributes.position.needsUpdate=true;disk.material.opacity=mix(.95,.45,g);
 z=mix(10.3,9.7,ss(0,d,u));
 const f=mix(.08,F.set1,ss(.1,q-t0,u));yearBar(f,SO,ss(.05,.3,u),t>=q2?[0,F.set1]:null);
 if(t>=q2-.05){chip('2/3 DO ANO SEM SOL',SO,ss(q2,q2+.3,t),560);panel('SEM O SOL','8 MESES',SO,ss(q2,q2+.4,t))}
 else panel('O SOL NASCE',t<q?'...':'1º DE SETEMBRO',SO,ss(.4,.8,u))}
if(n=='vida'){const qm=at('Micróbios');const f=mix(F.set1,F.set30,ss(.1,1.6,u));
 if(t<qm-.05){S=sV;pE0.m.rotation.y=t*.4;z=mix(10.2,9.2,ss(0,qm-t0,u));yearBar(f,VI,ss(.05,.3,u));panel('VIDA MAIS ANTIGA','FIM DE SETEMBRO',VI,ss(.4,.8,u))}
 else{S=sV2;const e=t-qm;MB.forEach((k,i)=>{const [x,y,r,v]=k.b;const a=r+e*v;k.position.set(x*.6+.25*Math.cos(a+i),OY+y*.6+.25*Math.sin(a*1.3),0);k.rotation.z=a*1.5;k.scale.setScalar(Math.max(.001,bk((e-.03*i)/.4)))});
  ringD.rotation.z=e*.1;yearBar(F.set30,VI,ss(qm,qm+.3,t));chip('VISTA DE MICROSCÓPIO',VI,ss(qm+.2,qm+.5,t),560);panel('TAMANHO','MICROSCÓPICO',VI,ss(qm+.3,qm+.7,t))}}
if(n=='dinossauros'){S=sD;const qs=at('E somem'),qw=at('Nem uma semana');pE1.m.rotation.y=t*.35;
 const m=cl((t-qs)/1.1),imp=t-(qs+1.1);const P=new X.Vector3().lerpVectors(MA,MB2,m);met.position.copy(P);met.visible=t>qs&&imp<0;
 tail.forEach((g,i)=>{const k=Math.max(0,m-.05*(i+1));g.position.lerpVectors(MA,MB2,k);g.visible=met.visible});
 const fl=imp>0?Math.exp(-imp*1.6)*(1-Math.exp(-imp*12)):0;flash.position.copy(MB2);flash.scale.set(.3+3*fl+.6*ss(0,.4,imp),.3+3*fl+.6*ss(0,.4,imp),1);flash.material.opacity=imp>0?cl(fl*1.4+.15*(1-ss(.5,2,imp))):0;
 z=mix(10.2,9.6,ss(0,d,u));
 if(t<qw-.05){const f=t<qs?F.dez25:mix(F.dez25,F.dez30,ss(qs,qs+1,t));yearBar(f,DI,ss(.05,.3,u),[F.dez25,f]);
  panel(t<qs?'CHEGADA':'SAÍDA',t<qs?'25 DE DEZEMBRO':'30 DE DEZEMBRO',DI,ss(.4,.8,u))}
 else{const p1=mix(25,30.25,ss(qw,qw+1.2,t));week(25,p1+.01,ss(qw,qw+.3,t),600);panel('TEMPO NO CALENDÁRIO','< 1 SEMANA',DI,ss(qw,qw+.4,t))}}
if(n=='humanos'){S=sHu;const q=at('A nossa espécie'),qh=at('23h48'),qf=at('Faltando'),qv=at('E uma vida inteira');pE2.m.rotation.y=t*.3;z=mix(10.2,9.7,ss(0,d,u));
 const h=t<q?0:mix(0,23.8,ss(q,qh+.6,t));
 if(t<q-.05){yearBar(mix(F.dez30,F.h2348,ss(0,q-t0,u)),HU,ss(.05,.3,u));chip('E A GENTE?',HU,ss(.1,.4,u),620);panel('DIA','31 DE DEZEMBRO',HU,ss(.3,.7,u))}
 else if(t<qv-.05){clock24(540,600,150,h,HU,ss(q,q+.3,t));if(t>=qf-.05)panel('ATÉ A MEIA-NOITE','FALTAM 11 MIN',HU,ss(qf,qf+.4,t));else panel('NOSSA ESPÉCIE',t<qh?'DIA 31':'23h48',HU,ss(q,q+.4,t))}
 else{const e=t-qv;const blink=e>1.6&&e<1.95?1:0;clock24(540,600,150,23.8,HU,1-ss(qv,qv+.3,t));
  chip('UMA VIDA DE 80 ANOS',SO,ss(qv+.2,qv+.5,t),470);
  c2.save();c2.globalAlpha=ss(qv+.3,qv+.6,t);pill(290,560,500,150,'rgba(8,6,20,.86)');c2.restore();
  txt('0,2 s',540,638,104,{col:blink?'#ffffff':HU,st:0,a:ss(qv+.3,qv+.6,t)});panel('DURA MENOS DE','0,2 SEGUNDO',HU,ss(qv+.5,qv+.9,t))}}
if(n=='fim'){S=sF;const q=at('Comenta o número');pF.m.rotation.y=t*.4;pF.position.y=2.35+.05*Math.sin(t*2);
 const k0=bk(u/.5);c2.save();c2.translate(540,250);c2.scale(k0,k0);pill(-380,-60,760,120,'rgba(8,6,20,.86)');txt('O ANO DO UNIVERSO',0,2,50,{col:'#fff',st:0});c2.restore();
 const L=[['ESTRELAS','3 JAN',ES],['O SOL','1º SET',SO],['VIDA','FIM DE SET',VI],['DINOSSAUROS','25 A 30 DEZ',DI],['A GENTE','31 DEZ, 23h48',HU]];
 L.forEach(([s,v,c],i)=>{const a=ss(.3+i*.15,.6+i*.15,u),y=720+i*80;pill(140,y-34,800,68,'rgba(8,6,20,.82)',a);txt(`${i+1}`,182,y+2,38,{col:c,st:0,a});txt(s,220,y+2,32,{al:'left',col:'#fff',st:0,a});txt(v,915,y+2,32,{al:'right',col:c,st:0,a})});
 panel('O BRASIL TEM','QUANTOS SEGUNDOS?',SO,ss(.2,.6,u)*(1-ss(q-.2,q,t))+0);if(t>=q-.2)panel('COMENTA','O NÚMERO',SO,ss(q,q+.4,t))}
return {S,z,cx,cy,ly};}
