// 025 - Lista: 5 segredos dos aneis de Saturno (finos, feitos de gelo, somem de lado, a lua Pan, chuva de anel).
// Paleta: ambar, azul-gelo, lilas, coral e verde-menta; fundos petroleo, ocre, azul-noite e vinho.
// Faixa no topo: litros de gelo dos aneis caindo em Saturno desde o comeco do video (uma piscina olimpica a cada 30 min, ~1.389 L/s).
// Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,n3,fb,tex,ramp,glow,planet,mk,std,M,c2,txt,pill,cam} from './lib.js';
const PI=Math.PI;
const scr=(v,cx,cy,z,ly)=>{cam.position.set(cx,cy,z);cam.lookAt(0,ly,0);cam.updateMatrixWorld();const p=v.clone().project(cam);return [(p.x+1)*540,(1-p.y)*960]};
const box=(w,lbl,val,col,a,y=1395)=>{if(a<=0)return;pill(540-w/2,y,w,110,'rgba(8,12,22,.85)',a);txt(lbl,540-w/2+40,y+55,34,{al:'left',st:0,w:800,col:'#e6edf4',a});txt(val,540+w/2-40,y+57,56,{al:'right',st:0,col,a})};
const chip=(s,col,a,y=1450)=>{if(a<=0)return;c2.font='900 46px Montserrat';const w=c2.measureText(s).width+90;pill(540-w/2,y-45,w,90,'rgba(8,12,22,.85)',a);txt(s,540,y,46,{st:0,col,a})};
const lit=(S,col,i,pos,amb='#405070',ai=.45)=>{const l=new X.DirectionalLight(col,i);l.position.set(...pos);S.add(l,new X.AmbientLight(amb,ai));return l};
const W=new X.Vector3();
const AC=['#ffc46b','#a8e4ff','#d2a6ff','#ff9a76','#8ff0b4'];

// ---------- texturas ----------
const rS=ramp([[150,110,70],[205,165,110],[230,200,150],[245,225,185]]);
const tS=tex(1024,(x,y,z)=>{const b=.5+.32*Math.sin(y*19+2.2*fb(x*2,y*6,z*2,3))+.18*(fb(x*3,y*24,z*3,4)-.5);let c=rS(cl(b));const pole=ss(.8,.95,Math.abs(y));return c.map((v,i)=>mix(v,[120,140,150][i],pole*.6))});
const tR=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=4;const q=c.getContext('2d');
 for(let i=0;i<1024;i++){const f=i/1024;let a=.3+.65*n3(f*34,1,2);if(f<.2)a*=.3;if(f>.6&&f<.665)a=.03;if(f>.915&&f<.925)a=.02;if(f>.97)a*=.25;
  const v=175+70*n3(f*55,3,1);q.fillStyle=`rgba(${v|0},${(v*.9)|0},${(v*.74)|0},${a.toFixed(3)})`;q.fillRect(i,0,1,4)}
 const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;return t})();
function sat(r){const G=new X.Group(),p=planet(tS,r);G.add(p);G.p=p;
 const ge=new X.RingGeometry(r*1.24,r*2.3,240,1),P=ge.attributes.position,U=ge.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,(Math.hypot(P.getX(i),P.getY(i))-r*1.24)/(r*1.06),.5);
 const m=M(ge,new X.MeshBasicMaterial({map:tR,transparent:true,side:2,depthWrite:false}));m.rotation.x=-PI/2;m.renderOrder=1;G.add(m);G.ring=m;G.r=r;return G}
function rain(G,N){const r=G.r;return [...Array(N)].map(()=>{const g=glow(rnd()<.5?'#c8f6ff':'#8ff0b4',.08+rnd()*.08,0);g.a=rnd()*2*PI;g.rr=r*(1.26+rnd()*.4);g.s=rnd()<.5?1:-1;g.lat=.55+rnd()*.35;g.ph=rnd();G.add(g);return g})}
function chove(G,arr,t,a,sp=.35){const r=G.r;arr.forEach(g=>{const f=(g.ph+t*sp)%1,u=1-f,ca=Math.cos(g.a),sa=Math.sin(g.a);
 const A=[ca*g.rr,0,sa*g.rr],C=[ca*g.rr*.95,g.s*r*.85,sa*g.rr*.95],E=[ca*Math.cos(g.lat)*r,g.s*Math.sin(g.lat)*r,sa*Math.cos(g.lat)*r];
 g.position.set(u*u*A[0]+2*u*f*C[0]+f*f*E[0],u*u*A[1]+2*u*f*C[1]+f*f*E[1],u*u*A[2]+2*u*f*C[2]+f*f*E[2]);g.material.opacity=a*ss(0,.15,f)*(1-ss(.85,1,f))})}

// ---------- Saturno grande (gancho, 5, 1) ----------
const sH=mk('rgba(20,80,110,.55)','rgba(150,95,30,.45)');
const satH=sat(.8);sH.add(satH);const rH=rain(satH,90);

// ---------- 4: dentro dos aneis ----------
const sI=mk('rgba(30,60,120,.6)','rgba(140,105,50,.4)',0);
lit(sI,'#fff2dc',2.7,[-4,3,3],'#5070a0',.55);
const gI=new X.IcosahedronGeometry(1,0);
const ice=[...Array(150)].map(()=>{const big=rnd()>.85,s=big?.18+rnd()*.2:.03+rnd()*.11;const m=M(gI,std(rnd()<.8?'#e6f3ff':'#b9a58c',{flatShading:true,roughness:.35}));m.scale.set(s,s*(.7+rnd()*.5),s);m.x0=(rnd()-.5)*14;m.position.y=(rnd()-.5)*.7;m.position.z=2-rnd()*16;m.v=.25+rnd()*.3;m.r0=[rnd()*6,rnd()*6];sI.add(m);return m});
const dust=[...Array(160)].map(()=>{const g=glow('#d8ecff',.03+rnd()*.05,.7);g.x0=(rnd()-.5)*14;g.position.y=(rnd()-.5)*.8;g.position.z=2-rnd()*14;g.v=.3+rnd()*.3;sI.add(g);return g});
const mg=new X.IcosahedronGeometry(1,2);{const P=mg.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=1+.4*(n3(x*1.7+3,y*1.7,z*1.7)-.5);P.setXYZ(i,x*k,y*k*.8,z*k)}mg.computeVertexNormals()}
const mont=M(mg,std('#dfe9f2',{flatShading:true,roughness:.5}));sI.add(mont);

// ---------- 3: anel de lado no telescopio ----------
const sT=mk('rgba(40,30,90,.45)','rgba(20,40,80,.45)');
const satT=sat(.6);satT.position.set(0,.9,0);sT.add(satT);

// ---------- 2: Pan no corredor ----------
const sP=mk('rgba(90,35,30,.5)','rgba(30,40,100,.5)',0);
lit(sP,'#fff0dc',2.6,[-3,4,2],'#605080',.55);
const tP=(()=>{const c=document.createElement('canvas');c.width=8;c.height=512;const q=c.getContext('2d');
 for(let j=0;j<512;j++){const f=j/512,g=Math.abs(f-.5);let a=.55+.4*n3(f*70,2,5);if(g<.045)a=.03;else if(g<.06)a*=.55;const v=185+60*n3(f*90,1,1);q.fillStyle=`rgba(${v|0},${(v*.88)|0},${(v*.72)|0},${a.toFixed(3)})`;q.fillRect(0,j,8,1)}
 const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;return t})();
const plane=M(new X.PlaneGeometry(40,14),new X.MeshBasicMaterial({map:tP,color:'#8c7c6c',transparent:true,side:2,depthWrite:false}),0,0,0);plane.rotation.x=-PI/2;sP.add(plane);
const bits=[...Array(140)].map(()=>{let zz;do{zz=(rnd()-.5)*12}while(Math.abs(zz)<.75);const g=glow('#fff1d8',.05+rnd()*.07,.75);g.x0=(rnd()-.5)*20;g.position.set(0,.01,zz);g.v=.15+.05*Math.abs(zz);sP.add(g);return g});
const pan=new X.Group();sP.add(pan);
{const b=M(new X.SphereGeometry(.12,48,32),std('#cdb89c',{roughness:.8}));b.scale.y=.72;const rg=M(new X.TorusGeometry(.115,.038,20,80),std('#f2e4cc',{roughness:.6}));rg.rotation.x=PI/2;pan.add(b,rg)}
const panG=glow('#ffd9b0',.5,.35);pan.add(panG);

// ---------- fim ----------
const sF=mk('rgba(20,80,110,.5)','rgba(120,50,120,.4)');
const satF=sat(.36);satF.position.set(0,1.8,0);sF.add(satF);
const NOMES=['Finos demais','Feitos de gelo','Anéis invisíveis','A lua pastel','Chuva de anel'];

// ---------- faixa: gelo caindo (video todo) ----------
const fmt=n=>Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
function faixa(t){const a=1;pill(110,338,860,76,'rgba(8,12,22,.78)',a);
 const k=(t*1.3)%1;for(let i=0;i<3;i++){const y=356+((k+i/3)%1)*40;c2.globalAlpha=1-((k+i/3)%1);c2.fillStyle='#8ff0b4';c2.beginPath();c2.arc(160,y,7,0,7);c2.fill()}c2.globalAlpha=1;
 txt('GELO DOS ANÉIS CAINDO EM SATURNO',195,376,26,{al:'left',st:0,w:800,col:'#d8f6e6'});txt(fmt(t*1389)+' L',940,378,36,{al:'right',st:0,col:'#8ff0b4'})}

export default function quadro({n,t,t0,t1,u,d,at,ini,T}){let S,z=10,cx=0,cy=0,ly=0;
satH.ring.material.opacity=1;satH.position.set(0,0,0);satH.rotation.set(.45,0,.12);satH.p.m.rotation.y=t*.12;rH.forEach(g=>g.material.opacity=0);
if(n=='hook'){S=sH;const e=at('E já dá');satH.position.set(0,.3,0);chove(satH,rH,t,1,.4);
 z=mix(9.6,8.4,ss(0,d,u));cy=.5;ly=.35;
 const k=bk(.6+u/.8);c2.save();c2.translate(540,560);c2.scale(k,k);txt('SATURNO ESTÁ',0,-45,78,{col:'#ffffff'});txt('PERDENDO OS ANÉIS',0,45,70,{col:AC[0]});c2.restore();
 chip('QUANTO TEMPO FALTA?',AC[4],ss(e,e+.4,t))}
if(n=='finos'){S=sH;const mp=at('Mas os principais'),pr=at('um prédio');satH.position.set(0,.5,0);
 const f=ss(mp,mp+1.4,t);satH.rotation.set(mix(.45,.012,f),0,mix(.12,0,f));chove(satH,rH,t,.35);
 z=mix(10,7.6,f);cy=mix(.9,.5,f);ly=.5;satH.updateMatrixWorld();
 if(t<mp){const a=ss(t0+.8,t0+1.3,t)*(1-ss(mp-.3,mp,t));const A=satH.localToWorld(new X.Vector3(0,0,0)),B=satH.localToWorld(new X.Vector3(.8*2.3,0,0));
  const [x1,y1]=scr(A,cx,cy,z,ly),[x2,y2]=scr(B,cx,cy,z,ly);const q=ss(t0+.8,t0+2,t);const xe=mix(x1,x2,q),ye=mix(y1,y2,q);
  c2.globalAlpha=a;c2.strokeStyle='#ffe3a8';c2.lineWidth=7;c2.setLineDash([18,12]);c2.beginPath();c2.moveTo(x1,y1);c2.lineTo(xe,ye);c2.stroke();c2.setLineDash([]);c2.fillStyle='#ffe3a8';c2.beginPath();c2.arc(xe,ye,13,0,7);c2.fill();c2.globalAlpha=1;
  box(680,'ALCANCE','282 mil km',AC[0],ss(t0+1.4,t0+1.8,t)*(1-ss(mp-.3,mp,t)))}
 else{box(560,'ALTURA','~10 m',AC[0],ss(mp+.8,mp+1.2,t));
  if(t>pr){const a=ss(pr,pr+.4,t),k=bk((t-pr)/.5);c2.save();c2.translate(540,600);c2.scale(k,k);c2.globalAlpha=a;
   pill(-180,-150,360,300,'rgba(8,12,22,.8)',a);c2.globalAlpha=a;c2.fillStyle=AC[0];c2.fillRect(-60,-100,120,170);c2.fillStyle='#2a1c08';
   for(let r=0;r<3;r++)for(let s=0;s<2;s++)c2.fillRect(-42+s*50,-84+r*56,34,30);c2.fillStyle='#e6edf4';c2.fillRect(-110,70,220,6);c2.globalAlpha=1;
   txt('3 ANDARES',0,112,40,{col:'#ffffff',a});c2.restore()}}}
if(n=='gelo'){S=sI;const bi=at('São bilhões'),al=at('Alguns do tamanho');
 ice.forEach(m=>{const x=((m.x0+t*m.v+7)%14+14)%14-7;m.position.x=x;m.rotation.set(m.r0[0]+t*.4,m.r0[1]+t*.3,0)});
 dust.forEach(g=>{g.position.x=((g.x0+t*g.v+7)%14+14)%14-7});
 const f=ss(al,al+1.2,t);mont.visible=t>al-.1;mont.position.set(mix(6,1.3,f),.2,-3);mont.scale.setScalar(1.3);mont.rotation.set(t*.15,t*.2,0);
 z=mix(5.2,4.6,ss(t0,t1,t));cx=.3*Math.sin(t*.3);cy=mix(1.1,1.3,f);ly=0;
 if(t<bi)chip('NÃO É UM DISCO SÓLIDO',AC[1],ss(t0+.5,t0+.9,t)*(1-ss(bi-.3,bi,t)));
 else if(t<al)box(760,'TAMANHOS','poeira → casa',AC[1],ss(bi+.3,bi+.7,t));
 else chip('DO TAMANHO DE MONTANHAS',AC[1],ss(al+.3,al+.7,t))}
if(n=='somem'){S=sT;const em=at('Em março'),tv=at('a Terra viu'),qs=at('e eles quase sumiram'),ac=at('Acontece a cada');
 let tilt=mix(.5,.35,ss(t0,em,t));tilt=mix(tilt,.008,ss(tv,qs+.4,t));tilt=mix(tilt,.3,ss(ac+.3,t1,t));satT.rotation.set(tilt,0,0);satT.p.m.rotation.y=t*.12;
 const m=ss(em-.2,em+.4,t);z=mix(9,10,m);cy=ly=.9;
 if(m>0){c2.globalAlpha=m;c2.fillStyle='#03040a';c2.beginPath();c2.rect(0,0,1080,1920);c2.arc(540,930,390,0,2*PI,true);c2.fill('evenodd');c2.strokeStyle='#5a5470';c2.lineWidth=14;c2.beginPath();c2.arc(540,930,390,0,2*PI);c2.stroke();c2.globalAlpha=1;
  txt('VISTA DA TERRA',540,500,40,{col:AC[2],a:m})}
 if(t<em)chip('SOMEM?',AC[2],ss(t0+.5,t0+.9,t)*(1-ss(em-.3,em,t)));
 else if(t<ac){box(560,'MARÇO','2025',AC[2],ss(em+.3,em+.7,t))}
 else chip('A CADA ~15 ANOS',AC[2],ss(ac,ac+.4,t))}
if(n=='pan'){S=sP;const pm=at('Pan mantém'),tf=at('Tem formato');
 bits.forEach(g=>{g.position.x=((g.x0+t*g.v+10)%20+20)%20-10});pan.rotation.set(.12,t*.5,0);pan.position.set(0,0,0);
 const f=ss(tf-.2,tf+1.3,t);z=mix(mix(6,5,ss(t0,tf,t)),1.05,f);cy=mix(3.2,.32,f);cx=mix(0,.15,f);ly=0;
 if(f<.5){const [x,y]=scr(new X.Vector3(0,.32,0),cx,cy,z,ly);txt('PAN',x,y,42,{col:AC[3],a:ss(t0+.8,t0+1.2,t)*(1-f*2)})}
 if(t<pm)chip('UMA LUA DENTRO DOS ANÉIS',AC[3],ss(t0+.5,t0+.9,t)*(1-ss(pm-.3,pm,t)));
 else if(t<tf){box(640,'CORREDOR','300 km',AC[3],ss(pm+.3,pm+.7,t));}
 else chip('POEIRA NA CINTURA',AC[3],ss(tf+1,tf+1.4,t))}
if(n=='chuva'){S=sH;const gd=at('O gelo deles'),pi=at('uma piscina olímpica'),pc=at('Pela conta');satH.position.set(0,.45,0);satH.rotation.set(.5,0,-.1);
 chove(satH,rH,t,ss(gd-.5,gd+.5,t)*.95+.15,.45);satH.ring.material.opacity=mix(1,.3,ss(pc,t1-.5,t));
 z=mix(9,7.6,ss(t0,t1,t));cy=.7;ly=.45;
 if(t<gd)chip('O RELÓGIO DOS ANÉIS',AC[4],ss(t0+.4,t0+.8,t)*(1-ss(gd-.3,gd,t)));
 else if(t<pc){chip('CHUVA DE ANEL',AC[4],ss(gd+.3,gd+.7,t)*(t<pi?1:0));
  if(t>pi){const a=ss(pi,pi+.4,t),q=ss(pi+.3,pc-.3,t);pill(230,1380,620,170,'rgba(8,12,22,.85)',a);c2.globalAlpha=a;c2.fillStyle='#1e3a4a';c2.fillRect(300,1410,240,110);c2.fillStyle='#5fd0f0';c2.fillRect(300,1520-110*q,240,110*q);c2.strokeStyle='#e6edf4';c2.lineWidth=5;c2.strokeRect(300,1410,240,110);c2.globalAlpha=1;
   txt('1 PISCINA',700,1440,40,{col:'#ffffff',a});txt('A CADA 30 MIN',700,1495,34,{col:AC[4],a,w:800})}}
 else box(900,'VIDA DOS ANÉIS','< 100 mi anos',AC[4],ss(pc+.3,pc+.7,t))}
if(n=='fim'){S=sF;satF.rotation.set(.45,0,.12);satF.p.m.rotation.y=t*.12;z=10;cy=0;ly=0;
 ['5','4','3','2','1'].forEach((s,j)=>{if(u<j*.1)return;const k=bk((u-j*.1)/.35),y=610+j*122;c2.save();c2.translate(150,y);c2.scale(k,k);pill(-60,-50,780,100,'rgba(8,12,22,.85)');c2.fillStyle=AC[j];c2.beginPath();c2.arc(0,0,44,0,7);c2.fill();txt(s,0,3,54,{st:0,col:'#0a0a12'});txt(NOMES[j],80,3,40,{al:'left',st:0,w:800});c2.restore()});
 const eb=at('Tem mais planetas');chip('DOSSIÊ DO UNIVERSO · NO PERFIL','#ffe08a',ss(eb,eb+.3,t))}
faixa(t);
return {S,z,cx,cy,ly};}
