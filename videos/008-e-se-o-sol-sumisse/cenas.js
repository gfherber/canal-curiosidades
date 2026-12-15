// 008 - "E se": o Sol sumisse agora. Sol no alto a esquerda, Terra embaixo a direita, luz viajando na diagonal.
// Paleta: ouro, tomate, menta, azul-ceu e creme; fundos ambar/indigo que escurecem pra azul-tinta; fundo do mar petroleo.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,bg,mk,std,M,c2,txt,pill,cam} from './lib.js';
const GLD='#ffc93c',TOM='#ff5340',MNT='#5cf2b0',SKY='#8fb8ff',WH='#fff6e8',PI=Math.PI;
const SUN=[-.95,2.15],EAR=[0.8,0.62],RS=.68,RE=.6;
// ---------- texturas ----------
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.8+5,y*1.8+2,z*1.8+1,6);let c=l>.53?(l>.62?[160,130,82]:[52,124,60]):[18,66,140].map((v,i)=>v+(l-.35)*[50,150,190][i]);if(Math.abs(y)>.85)c=[240,248,255];const k=ss(.55,.72,fb(x*3+4,y*5,z*3+2,5))*.8;return c.map(v=>mix(v,255,k))});
const tN=tex(1024,(x,y,z)=>{const l=fb(x*1.8+5,y*1.8+2,z*1.8+1,6);if(l<=.53||Math.abs(y)>.8)return [0,0,0];const c=fb(x*40,y*40,z*40,2);const k=c>.62?ss(.62,.75,c):0;return [255*k,200*k,110*k]});
const rU=ramp([[170,40,0],[245,110,10],[255,180,40],[255,235,150]]);
const tU=tex(512,(x,y,z)=>rU(cl((fb(x*6,y*6,z*6,5)-.2)*1.7)));
const tM=tex(512,(x,y,z)=>{const v=150+70*(fb(x*4+1,y*4,z*4,5)-.5)-40*ss(.6,.7,fb(x*9,y*9,z*9+3,3));return [v,v,v*1.02]});
const tI=tex(512,(x,y,z)=>{const v=fb(x*6+2,y*6,z*6,4);return [mix(200,250,v),mix(225,252,v),255]});
const bgDay=bg('rgba(110,65,10,.55)','rgba(30,40,110,.55)'),bgDark=bg('rgba(20,30,80,.5)','rgba(40,20,70,.45)');
// ---------- cena principal ----------
const SS=mk('rgba(110,65,10,.55)','rgba(30,40,110,.55)',0);SS.background=bgDay;const W=new X.Group();SS.add(W);
const sunL=new X.DirectionalLight('#fff1d6',3);SS.add(sunL);const amb=new X.AmbientLight('#6a7ab8',.3);SS.add(amb);
const sun=M(new X.SphereGeometry(RS,64,48),new X.MeshBasicMaterial({map:tU,toneMapped:false}),SUN[0],SUN[1],0);W.add(sun);
const sunG=glow('#ffb030',3,.85);sunG.position.set(SUN[0],SUN[1],-.1);W.add(sunG);
const ghost=M(new X.RingGeometry(RS-.02,RS+.02,96),new X.MeshBasicMaterial({color:GLD,transparent:true,opacity:.6,side:X.DoubleSide}),SUN[0],SUN[1],0);W.add(ghost);
const flash=M(new X.RingGeometry(.9,1,96),new X.MeshBasicMaterial({color:WH,transparent:true,side:X.DoubleSide}),SUN[0],SUN[1],.05);W.add(flash);
const ear=new X.Group();W.add(ear);
const eM=new X.Mesh(new X.SphereGeometry(RE,96,64),new X.MeshStandardMaterial({map:tE,roughness:.9,emissiveMap:tN,emissive:'#ffffff',emissiveIntensity:0}));ear.add(eM);
const eA=atm(SKY,RE*1.16);ear.add(eA);
const ice=new X.Mesh(new X.SphereGeometry(RE*1.01,96,64),new X.MeshStandardMaterial({map:tI,roughness:.4,transparent:true,opacity:0,emissive:'#9cc8ff',emissiveIntensity:.45}));ear.add(ice);
const moon=new X.Mesh(new X.SphereGeometry(.13,48,32),new X.MeshStandardMaterial({map:tM,roughness:1}));W.add(moon);
const mRing=M(new X.RingGeometry(.2,.215,64),new X.MeshBasicMaterial({color:SKY,transparent:true,side:X.DoubleSide}));W.add(mRing);const mG=glow('#9fb4e6',.5,.35);W.add(mG);
const orbit=M(new X.RingGeometry(1.79,1.81,160),new X.MeshBasicMaterial({color:SKY,transparent:true,opacity:.35,side:X.DoubleSide}),0,0,-.05);W.add(orbit);
const phot=[...Array(40)].map(()=>{const k=glow(GLD,.22,.9);k.s=rnd();W.add(k);return k});
const front=glow(WH,.9,1);W.add(front);
const waves=[...Array(4)].map(()=>{const r=M(new X.RingGeometry(.96,1,96),new X.MeshBasicMaterial({color:MNT,transparent:true,side:X.DoubleSide}),0,0,-.02);W.add(r);return r});
const nsA=glow('#cfe6ff',.5,1),nsB=glow('#ffd9a8',.5,1),nsF=glow(WH,1,1);[nsA,nsB,nsF].forEach(k=>W.add(k));
const trail=[...Array(22)].map(()=>{const k=glow(SKY,.2,.6);W.add(k);return k});
const leafs=[...Array(7)].map((_,i)=>{const g=new X.Group(),c=M(new X.ConeGeometry(.11,.42,4),std('#3cc46a',{roughness:.6,emissive:'#3cc46a',emissiveIntensity:.8}));c.scale.z=.35;g.add(c);g.a=i/7*PI*2;W.add(g);g.m=c;return g});
// ---------- fundo do mar ----------
const SV=mk('rgba(0,90,100,.6)','rgba(10,25,70,.6)',0);SV.st.visible=false;
SV.add(new X.AmbientLight('#4a8aa0',.9));const vL=new X.PointLight('#ff9a50',6,6,1.4);vL.position.set(0,.9,1);SV.add(vL);const vT=new X.DirectionalLight('#9fd8ff',.8);vT.position.set(-2,4,3);SV.add(vT);
const tS=tex(512,(x,y,z)=>{const v=fb(x*8,y*8,z*8,4);return [40+50*v,55+50*v,60+40*v]});
const floor=M(new X.CircleGeometry(6,64),new X.MeshStandardMaterial({map:tS,roughness:1}),0,-.3,0);floor.rotation.x=-PI/2+.25;SV.add(floor);
const chim=M(new X.CylinderGeometry(.12,.38,1.5,20,6),std('#4b4440',{roughness:.95}),0,.4,0);SV.add(chim);
const chim2=M(new X.CylinderGeometry(.08,.24,.9,16),std('#3f3a38',{roughness:.95}),-.9,.1,-.6);SV.add(chim2);
const plume=[...Array(46)].map(()=>{const k=glow(rnd()<.5?'#ff8a3d':'#9aa3b5',.5,.5);k.s=rnd();k.dx=(rnd()-.5);SV.add(k);return k});
const mic=[...Array(60)].map(()=>{const k=glow(MNT,.09,.95);k.a=rnd()*6.28;k.r=.2+rnd()*.5;k.h=rnd()*1.3-.25;k.w=.3+rnd()*.6;SV.add(k);return k});
const tubes=[...Array(9)].map((_,i)=>{const g=new X.Group(),b=M(new X.CylinderGeometry(.025,.03,.5,8),std('#e8e2d0'),0,.25,0),h=M(new X.SphereGeometry(.05,16,12),std(TOM,{emissive:TOM,emissiveIntensity:.3}),0,.52,0);g.add(b,h);const a=i/9*PI*2+.3,r=.55+(i%3)*.12;g.position.set(Math.cos(a)*r,-.25,Math.sin(a)*r*.6+.2);SV.add(g);return g});
// ---------- 2D ----------
const pix=(x,y,zz,cx,cy,z,ly)=>{x+=W.position.x;cam.position.set(cx,cy,z);cam.lookAt(0,ly,0);cam.updateMatrixWorld();const v=new X.Vector3(x,y,zz).project(cam);return [(v.x+1)*540,(1-v.y)*960]};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(130,1395,820,140,'rgba(8,8,22,.84)',a);c2.save();c2.font='800 34px Montserrat';const lw=c2.measureText(lab).width;c2.font='900 70px Montserrat';const vw=c2.measureText(val).width;c2.restore();const fz=Math.min(70,70*(700-lw-40)/vw);txt(lab,175,1466,34,{al:'left',st:0,w:800,col:'#dfe6ff',a});txt(val,905,1468,fz,{al:'right',st:0,col,a})};
const chip=(s,col,a=1,y=230,fc='#140c04')=>{if(a<=0)return;c2.save();c2.font='900 64px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(64,64*780/tw),w=tw*fz/64+90;pill(540-w/2,y-52,w,104,col,a);txt(s,540,y+2,fz,{st:0,col:fc,a})};
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
// ---------- estado ----------
const base=(lit)=>{SS.background=lit>.5?bgDay:bgDark;sunL.intensity=.06+2.9*lit;sunL.position.set(SUN[0]-EAR[0],SUN[1]-EAR[1],1.2);amb.intensity=mix(.55,.3,lit);
 eM.material.emissiveIntensity=mix(1.3,0,lit);eA.visible=true;eA.material.uniforms.c.value.set(lit>.5?SKY:'#4a5fa8');
 sun.visible=sunG.visible=true;sun.scale.setScalar(1);sunG.scale.setScalar(3);ghost.visible=flash.visible=orbit.visible=front.visible=false;
 phot.forEach(k=>k.visible=false);waves.forEach(k=>k.visible=false);[nsA,nsB,nsF].forEach(k=>k.visible=false);trail.forEach(k=>k.visible=false);leafs.forEach(k=>k.visible=false);
 ice.material.opacity=0;mRing.visible=mG.visible=false;moon.visible=true;ear.position.set(EAR[0],EAR[1],0);ear.scale.setScalar(1);SS.st.position.x=0;W.position.set(0,0,0);SS.st.material.size=.42;SS.st.material.opacity=1};
const putMoon=(t,r=.82,sp=.5)=>{const a=t*sp+.6;moon.position.set(ear.position.x+Math.cos(a)*r,ear.position.y+Math.sin(a)*r*.35,Math.sin(a)*r*.9)};
const sunGone=()=>{sun.visible=sunG.visible=false;ghost.visible=true;ghost.material.opacity=.45};
export default function quadro({n,t,t0,t1,u,d,at,ini}){let S=SS,z=10,cx=0,cy=.75,ly=.75;
 const tD=at('escuridão');const lit=n=='calma'||n=='fim'?1:1-ss(tD-.15,tD+.5,t);base(lit);eM.rotation.y=t*.25;moon.rotation.y=t*.1;putMoon(t);
if(n=='hook'){const q=at('Por 8 minutos'),q2=at('E aí fica');
 if(t<q-.1){z=mix(9,10,ss(0,q,t));sun.scale.setScalar(1+.04*Math.sin(t*3));chip('E SE O SOL SUMISSE?',GLD,ss(.05,.35,u))}
 else{const f=ss(q-.1,q+.5,t);sun.scale.setScalar(Math.max(.001,1-f));sunG.scale.setScalar(Math.max(.001,3*(1-f)));flash.visible=f<1;flash.scale.setScalar(.6+2*f);flash.material.opacity=1-f;ghost.visible=f>.9;
  if(t<q2-.1){chip('8 MINUTOS',GLD,ss(q-.1,q+.25,t));panel('NA TERRA','NADA MUDA',MNT,ss(q+.2,q+.6,t))}
  else{chip('ESTRANHO...',TOM,ss(q2-.1,q2+.25,t),230,'#fff');panel('NA TERRA','NADA MUDA?',TOM,1);ear.scale.setScalar(1+.03*Math.sin(t*8))}}}
if(n=='luz'){sunGone();const q=at('O céu continuaria');const f=ss(0,d-.3,u);
 const A=new X.Vector3(SUN[0],SUN[1],0),B=new X.Vector3(EAR[0],EAR[1],0);
 const fr=f*.97;front.visible=true;front.position.lerpVectors(A,B,fr);front.scale.setScalar(.9+.2*Math.sin(t*9));
 phot.forEach(k=>{const p=fr-k.s*.6;k.visible=p>0&&p<1;k.position.lerpVectors(A,B,Math.max(0,p));k.position.x+=(k.s-.5)*.18;k.material.opacity=.8*(1-k.s)});
 z=mix(10,9.5,f);panel('LUZ A CAMINHO',mmss(500*f),GLD,ss(0,.4,u));
 if(t<q-.1)chip('8 MIN E 20 S',GLD,ss(0,.3,u));else chip('LUZ SEM DONO',WH,ss(q-.1,q+.2,t))}
if(n=='gravidade'){sunGone();const q=at('Porque a gravidade'),q2=at('Em 2017');
 if(t<q2-.1){const a=(t-t0)*.5+.2;ear.position.set(SUN[0]+Math.cos(a)*1.8*.95,SUN[1]-1.05+Math.sin(a)*1.8*.55,0);putMoon(t,.7);
  orbit.visible=true;orbit.position.set(SUN[0],SUN[1]-1.05,-.05);orbit.scale.set(.95,.55,1);ghost.position.set(SUN[0],SUN[1]-1.05,0);
  z=10;W.position.x=.3;cy=ly=1.1;
  if(t<q-.1){chip('GIRANDO EM VOLTA DO NADA',SKY,ss(0,.3,u));const p=pix(SUN[0],SUN[1]-1.05,0,cx,cy,z,ly);txt('?',p[0],p[1],120,{col:GLD,a:ss(.4,.8,u)})}
  else{chip('GRAVIDADE = LUZ',MNT,ss(q-.1,q+.2,t));waves.forEach((w,i)=>{const v=((t-q)*.7+i/4)%1;w.visible=true;w.position.set(SUN[0],SUN[1]-1.05,-.02);w.scale.setScalar(.2+2.6*v);w.material.opacity=.8*(1-v)});
   panel('VELOCIDADE','A MESMA',MNT,ss(q+.3,q+.7,t))}
  ghost.position.set(SUN[0],SUN[1]-1.05,0)}
 else{sun.visible=sunG.visible=ghost.visible=false;ear.position.set(1.15,-.15,-1.5);ear.scale.setScalar(.6);moon.position.set(1.6,-.05,-1.3);
  const s=t-q2,m=ss(0,2.4,s),r=mix(.75,.02,m),a=s*mix(3,14,m);nsA.visible=nsB.visible=true;
  nsA.position.set(-.1+Math.cos(a)*r,1.55+Math.sin(a)*r*.6,0);nsB.position.set(-.1-Math.cos(a)*r,1.55-Math.sin(a)*r*.6,0);
  const b=s-2.4;nsF.visible=b>0;if(b>0){nsF.scale.setScalar(.8+3*ss(0,.5,b)-1.2*ss(.5,2,b));nsF.material.opacity=1}
  waves.forEach((w,i)=>{const v=((s*.8+i/4)%1);w.visible=true;w.position.set(-.1,1.55,-.02);w.scale.setScalar(.2+2.4*v);w.material.opacity=.7*(1-v)});
  chip('2017: ESTRELAS COLIDEM',MNT,ss(q2-.1,q2+.2,t));panel('ONDAS E LUZ','QUASE JUNTAS',GLD,ss(q2+.3,q2+.7,t));
  const p=pix(-.1,.85,0,cx,cy,z,ly);txt('1,7 s de diferença',p[0],p[1]-20,44,{col:WH,a:ss(2.6,3.2,s)})}}
if(n=='escuro'){sunGone();const q=at('A Lua apagaria'),q2=at('Só as estrelas');
 if(t<q-.1){const w=ss(t0,tD+.4,t);z=mix(10,9.4,w);const A=new X.Vector3(SUN[0],SUN[1],0),B=new X.Vector3(EAR[0],EAR[1],0);front.visible=t<tD+.1;front.position.lerpVectors(A,B,mix(.85,1,ss(t0,tD,t)));
  chip(t<tD-.1?'A ÚLTIMA LUZ':'ESCURIDÃO',t<tD-.1?GLD:SKY,1,230,t<tD-.1?'#140c04':'#0a0f22');panel('LUZ DO SOL',t<tD?'ACABANDO':'0%',t<tD?GLD:SKY,ss(.2,.5,u))}
 else if(t<q2-.1){moon.position.set(EAR[0]-1.0,EAR[1]+1.5,.4);const f=ss(q-.1,q+.8,t);z=mix(9.4,5.2,f);W.position.x=-mix(0,moon.position.x,f);cy=ly=mix(.75,moon.position.y,f);
  mRing.visible=mG.visible=true;mRing.position.copy(moon.position);mG.position.copy(moon.position);mRing.material.opacity=.7*f;mG.material.opacity=.35*f;chip('A LUA APAGA',SKY,ss(q-.1,q+.2,t),230,'#0a0f22');panel('LUZ DA LUA','REFLEXO',SKY,ss(q+.3,q+.6,t));
  const p=pix(moon.position.x,moon.position.y,moon.position.z,cx,cy,z,ly);txt('LUA',p[0],p[1]-200*f-40,50,{col:WH,a:f})}
 else{moon.position.set(EAR[0]-1.0,EAR[1]+1.5,.4);const f=ss(q2-.1,q2+1,t);z=mix(5.2,11,f);W.position.x=-mix(moon.position.x,0,f);cy=ly=mix(moon.position.y,.75,f);SS.st.material.size=.42+.35*f*(.8+.2*Math.sin(t*6));
  chip('SÓ AS ESTRELAS',WH,ss(q2-.1,q2+.2,t));panel('AINDA BRILHAM','ESTRELAS',WH,ss(q2+.2,q2+.6,t))}}
if(n=='reta'){sunGone();ghost.visible=u<1.2;ghost.material.opacity=.45*(1-ss(0,1.2,u));const q=at('A Lua iria');const s=u;
 SS.st.position.x=-s*.35;ear.position.set(EAR[0],EAR[1],0);
 trail.forEach((k,i)=>{k.visible=true;k.position.set(EAR[0]-.25-i*.09,EAR[1]+(i%2?.01:-.01),-.05);k.material.opacity=.5*(1-i/22)*ss(0,.6,u)});
 putMoon(t,.82,.9);
 if(t<q-.1){z=10;chip('LINHA RETA',SKY,ss(0,.3,u),230,'#0a0f22');panel('VELOCIDADE','30 km/s',SKY,ss(.3,.7,u))}
 else{const f=ss(q-.1,q+.8,t);z=mix(10,6.5,f);W.position.x=-mix(0,EAR[0],f);cy=ly=mix(.75,EAR[1],f);chip('A LUA VAI JUNTO',MNT,ss(q-.1,q+.2,t));panel('A LUA','PRESA NA GENTE',MNT,ss(q+.2,q+.6,t))}}
if(n=='frio'){sunGone();moon.visible=false;ghost.visible=false;const q=at('E a superfície');z=7;W.position.x=-EAR[0];cy=ly=EAR[1]-.25;
 if(t<q-.1){const g=ss(.4,d*.5,u);leafs.forEach((l,i)=>{l.visible=true;const a=l.a+t*.2;l.position.set(EAR[0]+Math.cos(a)*1.0,EAR[1]+.15+Math.sin(a)*1.0,.3);l.rotation.z=a-PI/2;const lc=new X.Color('#3cc46a').lerp(new X.Color('#6b6258'),g);l.m.material.color.copy(lc);l.m.material.emissive.copy(lc);l.scale.setScalar(1-.25*g)});
  chip('SEM FOTOSSÍNTESE',MNT,ss(0,.3,u));panel('PLANTAS','DESLIGANDO',MNT,ss(.3,.7,u))}
 else{const f=ss(q-.1,t1-.3,t);ice.material.opacity=.85*f;ice.rotation.y=eM.rotation.y;chip('CONGELANDO',SKY,ss(q-.1,q+.2,t),230,'#0a0f22');
  pill(130,1395,820,140,'rgba(8,8,22,.84)');txt('SUPERFÍCIE',175,1466,34,{al:'left',st:0,w:800,col:'#dfe6ff'});pill(560,1446,340,40,'rgba(255,255,255,.15)');pill(560,1446,mix(340,40,f),40,f>.5?SKY:TOM);
  const p=pix(EAR[0]+.55,EAR[1]+.6,0,cx,cy,z,ly);txt('❄',p[0],p[1],90,{col:WH,a:f})}}
if(n=='vida'){S=SV;const q=at('Micróbios das'),q2=at('Esses talvez');
 plume.forEach(k=>{const v=((k.s+t*.25)%1);k.position.set(k.dx*.25*(1+v*3),1.15+v*2.2,0);k.scale.setScalar(.3+v*1.1);k.material.opacity=.45*(1-v)});
 mic.forEach(k=>{const a=k.a+t*k.w;k.position.set(Math.cos(a)*k.r,k.h+.1*Math.sin(t*2+k.a),Math.sin(a)*k.r*.6+.3)});
 tubes.forEach((g,i)=>{g.rotation.z=.12*Math.sin(t*1.5+i)});
 if(t<q-.1){z=mix(8,7,ss(0,q-t0,u));cy=1.2;ly=.6;mic.forEach(k=>k.visible=false);chip('NUNCA VIU O SOL',MNT,ss(0,.3,u));panel('FUNDO DO MAR','SEM LUZ',MNT,ss(.3,.7,u))}
 else{const f=ss(q-.1,q+1,t);mic.forEach(k=>{k.visible=true;k.material.opacity=.95*f});z=mix(7,4,f);cy=mix(1.2,.75,f);ly=mix(.6,.35,f);
  if(t<q2-.1){chip('ENERGIA QUÍMICA',GLD,ss(q-.1,q+.2,t));panel('MICRÓBIOS','QUIMIOSSÍNTESE',MNT,ss(q+.2,q+.6,t))}
  else{chip('TALVEZ NEM NOTASSEM',MNT,ss(q2-.1,q2+.2,t));panel('HIPÓTESE','SEGUEM VIVOS?',GLD,ss(q2+.2,q2+.6,t))}}}
if(n=='calma'){const q=at('Ele ainda tem');const k=bk(u/.7);sun.scale.setScalar(Math.max(.001,k));sunG.scale.setScalar(Math.max(.001,3*k));sun.rotation.y=t*.2;
 if(t<q-.1){z=mix(9,10,ss(0,1,u));chip('CALMA!',GLD,ss(0,.3,u));panel('O SOL','NÃO VAI SUMIR',GLD,ss(.4,.8,u))}
 else{z=10;chip('COMBUSTÍVEL DE SOBRA',GLD,ss(q-.1,q+.2,t));panel('AINDA TEM','5 BI DE ANOS',GLD,ss(q+.2,q+.6,t));sunG.scale.setScalar(3+.25*Math.sin(t*4))}}
if(n=='fim'){sun.rotation.y=t*.2;sunG.scale.setScalar(3+.2*Math.sin(t*3));z=10;
 const k=bk(u/.5);c2.save();c2.translate(540,250);c2.scale(k,k);pill(-440,-115,880,230,'rgba(8,8,22,.86)');txt('DE 0 A 10,',0,-42,70,{col:'#fff',st:0});txt('QUANTO MEDO?',0,48,74,{col:GLD,st:0});c2.restore();
 panel('COMENTA','O NÚMERO',GLD,ss(.5,1,u))}
return {S,z,cx,cy,ly};}
