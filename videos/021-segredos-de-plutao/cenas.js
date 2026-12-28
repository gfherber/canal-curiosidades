// 021 - Lista: 5 segredos de Plutao (tamanho, ceu azul, coracao de nitrogenio, Caronte parada no ceu, ano de 248 anos).
// Paleta: pessego, azul-ceu, rosa, lavanda e verde-menta; fundos indigo, azul-noite, ameixa, violeta e petroleo.
// Faixa no topo: a luz do Sol viajando ate Plutao (5h30) ao longo do video inteiro.
// Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill,cam} from './lib.js';
const PI=Math.PI;
const scr=(v,cx,cy,z,ly)=>{cam.position.set(cx,cy,z);cam.lookAt(0,ly,0);cam.updateMatrixWorld();const p=v.clone().project(cam);return [(p.x+1)*540,(1-p.y)*960]};
const box=(w,lbl,val,col,a,y=1395)=>{if(a<=0)return;pill(540-w/2,y,w,110,'rgba(10,8,20,.84)',a);txt(lbl,540-w/2+40,y+55,34,{al:'left',st:0,w:800,col:'#ece6f4',a});txt(val,540+w/2-40,y+57,60,{al:'right',st:0,col,a})};
const chip=(s,col,a,y=1450)=>{if(a<=0)return;c2.font='900 46px Montserrat';const w=c2.measureText(s).width+90;pill(540-w/2,y-45,w,90,'rgba(10,8,20,.84)',a);txt(s,540,y,46,{st:0,col,a})};
const W=new X.Vector3();
const lit=(S,col,i,pos,amb='#4a4070',ai=.4)=>{const l=new X.DirectionalLight(col,i);l.position.set(...pos);S.add(l,new X.AmbientLight(amb,ai));return l};

// ---------- texturas ----------
// coracao centrado na direcao (-1,0,0) do three; rotation.y=PI/2 vira ele pra camera
const heart=(x,y,z)=>{if(x<.2)return 0;const a=z/.5,b=(y+.08)/.5*1.08+.15;const f=Math.pow(a*a+b*b-1,3)-a*a*b*b*b;return ss(.05,-.12,f+.08*(fb(x*9,y*9,z*9,3)-.5))};
const rP=ramp([[120,80,60],[185,140,110],[225,190,160],[240,220,200]]);
const tPl=tex(1024,(x,y,z)=>{let c=rP(cl(.55+.6*(fb(x*4,y*4,z*4,5)-.5)));
 const belt=ss(.35,.05,Math.abs(y+.05))*ss(.5,.62,fb(x*3+7,y*3,z*3,4))*(x<.3?1:.3);c=c.map((v,i)=>mix(v,[70,30,25][i],belt*.85));
 const h=heart(x,y,z);return c.map((v,i)=>mix(v,[250,240,236][i],h*.95))});
const rC=ramp([[90,88,92],[140,138,142],[180,178,182]]);
const tCh=tex(1024,(x,y,z)=>{let c=rC(cl(.5+.6*(fb(x*6,y*6,z*6,5)-.5)));const cap=ss(.72,.85,y+.08*fb(x*5,y*5,z*5,3));return c.map((v,i)=>mix(v,[110,50,40][i],cap*.8))});
const rM=ramp([[90,90,96],[150,150,156],[200,200,206]]);
const tMo=tex(1024,(x,y,z)=>{let c=rM(cl(.6+.6*(fb(x*5,y*5,z*5,5)-.5)));const ma=ss(.55,.62,fb(x*2+3,y*2,z*2,4));return c.map(v=>v*(1-.35*ma))});

// ---------- faixa da luz (topo, video todo) ----------
const fx0=110,fx1=880,fy=350;
function faixa(t,dur,a){if(a<=0)return;const f=cl(t/dur),x=mix(fx0,fx1,f);
 c2.globalAlpha=a*.85;c2.fillStyle='rgba(255,255,255,.22)';c2.fillRect(fx0,fy-3,fx1-fx0,6);c2.fillStyle='#ffe08a';c2.fillRect(fx0,fy-3,x-fx0,6);c2.globalAlpha=1;
 pill(fx0-22,fy-22,44,44,'#ffd23f',a);pill(fx1-15,fy-15,30,30,'#e8c4a8',a);
 const g=c2.createRadialGradient(x,fy,0,x,fy,30);g.addColorStop(0,'rgba(255,250,210,'+a+')');g.addColorStop(1,'rgba(255,230,120,0)');c2.fillStyle=g;c2.beginPath();c2.arc(x,fy,30,0,7);c2.fill();
 const h=5.5*f,hh=Math.floor(h),mm=Math.floor((h-hh)*60);txt('LUZ DO SOL A CAMINHO',fx0-22,fy+46,28,{al:'left',st:.2,w:800,col:'#fff2c8',a});txt(`${hh}h${String(mm).padStart(2,'0')}`,fx1+15,fy+46,34,{al:'right',st:.2,col:'#ffe08a',a})}

// ---------- Plutao (gancho, 5, 3) ----------
const sP=mk('rgba(60,40,120,.55)','rgba(140,80,60,.45)',0);
lit(sP,'#fff0dc',2.9,[-4,2.5,5],'#5a4a80',.45);
const plu=planet(tPl,1.1);sP.add(plu);plu.m.rotation.y=PI/2;
const sunF=glow('#ffe7a0',2.2,.9);sunF.position.set(-3.2,4.2,-14);sP.add(sunF);const sunF2=glow('#ffd06a',6,.35);sunF.add(sunF2);
const BN=40,beams=[...Array(BN)].map(()=>{const g=glow(rnd()<.5?'#fff4c0':'#ffd36a',.1+rnd()*.12,0);g.ph=rnd();g.o=[(rnd()-.5)*.5,(rnd()-.5)*.5];sP.add(g);return g});
function luz(t,a){const A=new X.Vector3(-3.2,4.2,-14),B=plu.position.clone();beams.forEach(g=>{const f=(g.ph+t*.25)%1;g.position.lerpVectors(A,B,f);g.position.x+=g.o[0];g.position.y+=g.o[1];g.material.opacity=a*.9*ss(0,.1,f)*(1-ss(.85,1,f))})}
const moon=planet(tMo,1.1/0.68);moon.position.set(1.4,.9,-.5);sP.add(moon);
// superficie do coracao: celulas de gelo
const sH=mk('rgba(150,50,110,.6)','rgba(60,30,110,.55)',0);sH.st.visible=false;
lit(sH,'#ffe6ee',1.5,[-4,3,2],'#704060',.6);sH.fog=new X.Fog('#4a2050',6,13);
const floorH=M(new X.PlaneGeometry(14,10),new X.MeshStandardMaterial({color:'#c89aac',roughness:.8}),0,-1,-2);floorH.rotation.x=-PI/2;sH.add(floorH);
const cells=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=1;j++){const r=.42+rnd()*.15;const m=M(new X.SphereGeometry(r,32,16),new X.MeshStandardMaterial({color:rnd()<.5?'#fff6fa':'#ffd9e6',roughness:.35,emissive:'#ff8fab',emissiveIntensity:.08}),i*1.0+(j%2)*.5,-1,j*.9);m.scale.y=.25;m.ph=rnd()*6.28;cells.push(m);sH.add(m)}
const skyH=glow('#ffb3c8',9,.25);skyH.position.set(0,3,-8);sH.add(skyH);

// ---------- 4: ceu azul (contraluz) ----------
const sB=mk('rgba(10,40,110,.65)','rgba(20,20,70,.6)',0);
lit(sB,'#fff4e0',1.2,[0,1,-6],'#6070b0',.8);{const f=new X.DirectionalLight('#a8b8ff',1.6);f.position.set(3,2,5);sB.add(f)}
const pluB=planet(tPl,1.25);pluB.position.set(0,.7,0);sB.add(pluB);
const hz1=atm('#4aa8ff',1.32,1.2),hz2=atm('#7fc8ff',1.42,2.2),hz3=atm('#2c6cff',1.55,3.4);pluB.add(hz1,hz2,hz3);
const sunB=glow('#fff6d8',1.4,.0);sunB.position.set(0,.7,-3);sB.add(sunB);
const bands=[0,1,2,3].map(k=>{const m=M(new X.RingGeometry(1.29+k*.07,1.31+k*.07,128),new X.MeshBasicMaterial({color:'#8fd0ff',transparent:true,opacity:0,side:X.DoubleSide,blending:X.AdditiveBlending,depthWrite:false}),0,.7,.2);sB.add(m);return m});
const PN=50,parts=[...Array(PN)].map(()=>{const g=glow(rnd()<.6?'#7fc8ff':'#c8e8ff',.12+rnd()*.12,0);g.a=rnd()*6.283;g.r=1.3+rnd()*.35;g.ph=rnd()*6;sB.add(g);return g});

// ---------- 2: Caronte ----------
const sK=mk('rgba(90,60,170,.55)','rgba(30,40,110,.55)',0);
lit(sK,'#fff0e0',2.8,[-4,3,5],'#5a5090',.45);
const pair=new X.Group();pair.position.set(0,.8,0);sK.add(pair);
const pluK=planet(tPl,.75);const chK=planet(tCh,.38);pair.add(pluK,chK);
const RP=.25,RC=1.55;pluK.position.x=-RP;chK.position.x=RC-RP;
const face=c=>{const m=M(new X.CylinderGeometry(.015,.015,1,8),new X.MeshBasicMaterial({color:c,transparent:true,opacity:.9}));m.rotation.z=PI/2;return m};
const tie=face('#c8b6ff');tie.scale.y=RC-1.13;tie.position.x=(-RP+.75+RC-RP-.38)/2;pair.add(tie);
// vista do chao de Plutao
const sG=mk('rgba(40,30,90,.6)','rgba(90,40,90,.45)',0);
lit(sG,'#ffe8d0',2.4,[-2,2,6],'#8a70a0',1.0);
const gnd=M(new X.SphereGeometry(40,128,64),new X.MeshStandardMaterial({map:tPl,roughness:1,color:'#ffe0d0'}),0,-41.3,-6);sG.add(gnd);
const mts=[...Array(7)].map((_,i)=>{const h=.4+rnd()*.7;const m=M(new X.ConeGeometry(.5+rnd()*.4,h,5),new X.MeshStandardMaterial({color:'#d9c2b6',roughness:.9,flatShading:true}),-3.4+i*1.15,-1.35+h/2,-3-rnd()*1.5);sG.add(m);return m});
const chG=planet(tCh,.75);chG.position.set(.5,2.0,-6);sG.add(chG);const chGl=glow('#d8ccff',3.2,.25);chG.add(chGl);
const sunG=glow('#fff2c0',.6,.95);sG.add(sunG);const sunG2=glow('#ffe08a',2,.3);sunG.add(sunG2);
const skyStars=sG.st;

// ---------- 1: o ano de 248 anos ----------
const sA=mk('rgba(20,90,90,.55)','rgba(30,30,90,.55)',0);
const sunA=M(new X.SphereGeometry(.32,48,32),new X.MeshBasicMaterial({color:'#ffd860'}));sunA.position.set(0,.75,0);sA.add(sunA);const sunAG=glow('#ffcf50',2.6,.8);sunA.add(sunAG);
const orbA=1.3,orbB=1.5,orbX=0,ON=240;
const op=(f)=>{const a=f*2*PI-PI/2;return new X.Vector3(orbX+orbA*Math.cos(a),.75+orbB*Math.sin(a)*-1,0)};
const orbitG=new X.BufferGeometry().setFromPoints([...Array(ON+1)].map((_,i)=>op(i/ON)));
const orbit=new X.Line(orbitG,new X.LineBasicMaterial({color:'#9ef0d0',transparent:true,opacity:.35}));sA.add(orbit);
const TN=120,trail=[...Array(TN)].map(()=>{const g=glow('#9ef0d0',.16,0);sA.add(g);return g});
const pDot=M(new X.SphereGeometry(.12,32,16),std('#f0d6c0',{emissive:'#9ef0d0',emissiveIntensity:.35}));sA.add(pDot);const pDG=glow('#c8fff0',.8,.7);pDot.add(pDG);
const eDot=M(new X.SphereGeometry(.06,24,12),std('#5aa8ff',{emissive:'#3a80ff',emissiveIntensity:.6}));sA.add(eDot);
const AN=1930;

// ---------- fim ----------
const AC=['#ffc9a8','#8ec5ff','#ff8fab','#c8b6ff','#9ef0d0'];
const NOMES=['Menor que a Lua','Céu azul','Coração de gelo','Caronte parada','Ano de 248 anos'];

export default function quadro({n,t,t0,t1,u,d,at,ini,T}){let S,z=10,cx=0,cy=0,ly=0;const dur=T?T.dur:70;
moon.visible=false;plu.visible=true;pair.position.set(0,.8,0);pair.scale.setScalar(1);pair.rotation.set(0,0,0);
if(n=='hook'){S=sP;const e=at('E isso nem');plu.position.set(.3,-.2,0);plu.scale.setScalar(.75);plu.m.rotation.y=PI/2+t*.15;luz(t,1);
 z=mix(9,8,ss(0,d,u));cy=.6;ly=.6;
 const k=bk(.6+u/.8);c2.save();c2.translate(540,540);c2.scale(k,k);txt('A LUZ DO SOL',0,-50,82,{col:'#ffffff'});txt('DEMORA QUANTO?',0,40,70,{col:'#ffe08a'});c2.restore();
 const a=ss(1.2,1.6,u);box(620,'ATÉ PLUTÃO','5h30',AC[0],a*(t<e?1:1))}
if(n=='tamanho'){S=sP;const s=at('Tem só');luz(t,.35);plu.m.rotation.y=PI/2+t*.2;
 const f=ss(s,s+1,t);plu.scale.setScalar(1);plu.position.set(mix(0,-1.05,f),mix(.7,.35,f),0);moon.visible=f>0;moon.position.set(mix(4,.95,f),.55,-.3);moon.m.rotation.y=t*.1;moon.scale.setScalar(.62);
 z=mix(8.4,9.8,f);cy=.6;ly=.7;
 if(f>0){plu.getWorldPosition(W);const [x1,y1]=scr(new X.Vector3(W.x,W.y+1.35,0),cx,cy,z,ly);txt('PLUTÃO',x1,y1,44,{col:AC[0],a:ss(s+.6,s+1,t)});const [x2,y2]=scr(new X.Vector3(.95,.55+1.25,0),cx,cy,z,ly);txt('LUA',x2,y2,44,{col:'#dfe3ea',a:ss(s+.8,s+1.2,t)})}
 if(t<s)chip('PLANETA ANÃO',AC[0],ss(t0+.6,t0+1,t)*(1-ss(s-.3,s,t)));else box(760,'TAMANHO','2/3 da Lua',AC[0],ss(s+1,s+1.4,t))}
if(n=='ceu'){S=sB;const nv=at('É uma névoa'),az=at('espalha a luz');pluB.m.rotation.y=PI/2+t*.1;
 const g=ss(t0,t0+1.5,t);[hz1,hz2,hz3].forEach((h,i)=>h.scale.setScalar(1+.02*Math.sin(t*2+i)));hz1.visible=hz2.visible=hz3.visible=g>.05;sunB.material.opacity=.8*g;sunB.scale.setScalar(1.4+.4*g);
 if(t<nv){z=mix(9.5,8.3,ss(t0,nv,t));cy=.6;ly=.7;chip('VISTO CONTRA O SOL',AC[1],ss(t0+.8,t0+1.2,t)*(1-ss(nv-.3,nv,t)))}
 else{const f=ss(nv,nv+1.2,t);z=mix(8.3,4.6,f);cx=mix(0,.9,f);cy=mix(.6,1.6,f);ly=mix(.7,1.5,f);
  bands.forEach((m,k)=>{m.material.opacity=.55*ss(nv+.4+k*.2,nv+.8+k*.2,t)});
  parts.forEach(p=>{const a=p.a+t*.08;p.position.set(Math.cos(a)*p.r,.7+Math.sin(a)*p.r,.25);p.material.opacity=ss(az-.2,az+.4,t)*(.5+.5*Math.sin(t*4+p.ph))});
  chip('FULIGEM FININHA',AC[1],ss(nv+.6,nv+1,t)*(1-ss(az-.2,az,t)));chip('ESPALHA O AZUL',AC[1],ss(az,az+.3,t))}
 if(t<nv){bands.forEach(m=>m.material.opacity=0);parts.forEach(p=>p.material.opacity=0)}}
if(n=='coracao'){const sb=at('Esse gelo sobe'),pi=at('Por isso');
 if(t<sb){S=sP;luz(t,.25);plu.position.set(0,.75,0);plu.scale.setScalar(1.15);plu.m.rotation.y=PI/2+.25*Math.sin(u*.6);plu.m.rotation.x=.08;
  plu.m.material.emissive.set('#ff8fab');plu.m.material.emissiveIntensity=.12+.1*Math.sin(t*3);
  z=mix(9.6,7.6,ss(t0,sb,t));cy=.6;ly=.75;chip('GELO DE NITROGÊNIO',AC[2],ss(t0+1.2,t0+1.6,t)*(1-ss(sb-.3,sb,t)))}
 else{S=sH;plu.m.material.emissiveIntensity=0;
  cells.forEach(m=>{const w=Math.sin(t*1.3+m.ph);m.position.y=-1+.12*w;m.scale.y=.25+.08*w;m.scale.x=m.scale.z=1+.04*w;m.material.emissiveIntensity=.06+.12*(w*.5+.5)});
  z=6.2;cy=mix(2.4,2.0,ss(sb,t1,t));cx=.3*Math.sin(t*.2);ly=-.6;
  if(t<pi)chip('SOBE E DESCE DEVAGAR',AC[2],ss(sb+.3,sb+.6,t)*(1-ss(pi-.3,pi,t)));
  else{box(720,'IDADE DO CHÃO','< 1 milhão',AC[2],ss(pi,pi+.3,t))}}}
if(n=='caronte'){const mc=at('Os dois mostram'),en=at('Então, pra quem');
 if(t<en){S=sK;pair.position.y=1.0;const a=t*.55;pair.rotation.set(1.15,0,a);pluK.m.rotation.y=chK.m.rotation.y=0;
  const tv=ss(mc,mc+.6,t);tie.material.opacity=.9*tv;tie.visible=tv>0;
  z=mix(9,10,ss(t0,en,t));cy=.9;ly=1.1;
  if(t<mc){chK.getWorldPosition(W);const [x,y]=scr(new X.Vector3(W.x,W.y+.75,W.z),cx,cy,z,ly);txt('CARONTE',cl(x,170,830),Math.max(y,470),40,{col:AC[3],a:ss(t0+.6,t0+1,t)});box(600,'TAMANHO','½ Plutão',AC[3],ss(t0+1.4,t0+1.8,t)*(1-ss(mc-.3,mc,t)))}
  else chip('SEMPRE CARA A CARA',AC[3],ss(mc+.3,mc+.6,t))}
 else{S=sG;const h=(t-en);const sa=-.9+h*.35;sunG.position.set(Math.cos(sa)*6-1,Math.sin(sa)*1.5+2.8,-9);
  skyStars.rotation.z=h*.05;chG.m.rotation.y=0;
  z=6;cy=-.4;ly=.6;
  const pr=at('Nunca nasce');chG.getWorldPosition(W);const [x,y]=scr(new X.Vector3(W.x,W.y+1,W.z),cx,cy,z,ly);txt('CARONTE',x,y,42,{col:AC[3],a:ss(en+.5,en+.9,t)});
  const hrs=Math.min(6.4*24,h*20);box(700,'HORAS PASSANDO',Math.floor(hrs)+' h',AC[3],ss(en+.4,en+.8,t));
  if(t>pr)txt('PARADA',540,560,90,{col:'#ffffff',a:ss(pr,pr+.3,t)})}}
if(n=='ano'){S=sA;const v=at('Plutão leva'),ds=at('Foi descoberto');
 let f;if(t<ds){f=ss(v,ds-.2,t)}else{f=.387*ss(ds+.4,t1-.6,t)}
 const dir=t<ds?1:0;pDot.position.copy(op(f));
 trail.forEach((g,i)=>{const q=f*(i/(TN-1));g.position.copy(op(q));g.material.opacity=(t<v?0:.75)*ss(0,.02,f)})
 const ea=t*2.2;eDot.position.set(Math.cos(ea)*.55,.75+Math.sin(ea)*.55,0);
 orbit.material.opacity=t<v?.15:.4;z=mix(9.6,10.4,ss(t0,t1,t));cy=.7;ly=.85;
 if(t<v){chip('UMA VOLTA NO SOL',AC[4],ss(t0+.6,t0+1,t))}
 else if(t<ds){box(620,'UM ANO','248 anos',AC[4],ss(v+.3,v+.7,t))}
 else{const yr=Math.round(AN+(2026-AN)*ss(ds+.4,t1-.6,t));box(700,'DESDE 1930',String(yr),AC[4],ss(ds,ds+.3,t));
  const [x,y]=scr(op(0).add(new X.Vector3(0,.35,0)),cx,cy,z,ly);txt('1930',x,y,40,{col:'#c8fff0',a:ss(ds+.2,ds+.6,t)});
  txt('MENOS DE MEIA VOLTA',540,520,58,{col:AC[4],a:ss(t1-1.6,t1-1.2,t)})}}
if(n=='fim'){S=sK;pair.rotation.z=t*.4;tie.visible=false;z=10;cy=-1.4;ly=-1.4;pair.position.set(-.6,-4.4,-2);pair.scale.setScalar(.55);
 ['5','4','3','2','1'].forEach((s,j)=>{if(u<j*.1)return;const k=bk((u-j*.1)/.35),y=520+j*130;c2.save();c2.translate(150,y);c2.scale(k,k);pill(-60,-52,780,104,'rgba(10,8,20,.84)');c2.fillStyle=AC[j];c2.beginPath();c2.arc(0,0,46,0,7);c2.fill();txt(s,0,3,56,{st:0,col:'#0a0a12'});txt(NOMES[j],80,3,40,{al:'left',st:0,w:800});c2.restore()});
 const eb=at('Tem mais mundos');chip('DOSSIÊ DO UNIVERSO · NO PERFIL','#ffe08a',ss(eb,eb+.3,t))}
faixa(t,dur,1);
return {S,z,cx,cy,ly};}
