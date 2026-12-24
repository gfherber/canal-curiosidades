// 017 - Lista: 5 luas mais estranhas que muito planeta (Encelado, Io, Miranda, Tita, Europa).
// Paleta: ciano gelo, laranja enxofre, lilas, amarelo nevoa e verde agua; fundos azul-petroleo, vinho, roxo e ambar.
// Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill,cam} from './lib.js';
const PI=Math.PI;
const scr=(v,cx,cy,z,ly)=>{cam.position.set(cx,cy,z);cam.lookAt(0,ly,0);cam.updateMatrixWorld();const p=v.clone().project(cam);return [(p.x+1)*540,(1-p.y)*960]};
const box=(w,lbl,val,col,a,y=1395)=>{pill(540-w/2,y,w,110,'rgba(8,10,18,.82)',a);txt(lbl,540-w/2+40,y+55,34,{al:'left',st:0,w:800,col:'#dfe6f0',a});txt(val,540+w/2-40,y+57,62,{al:'right',st:0,col,a})};
const chip=(s,col,a,y=1440)=>{if(a<=0)return;c2.font='900 46px Montserrat';const w=c2.measureText(s).width+90;pill(540-w/2,y-45,w,90,'rgba(8,10,18,.82)',a);txt(s,540,y,46,{st:0,col,a})};
const W=new X.Vector3();

// ---------- texturas ----------
const rE=ramp([[170,200,225],[220,236,248],[250,253,255]]);
const tEn=tex(1024,(x,y,z)=>{let c=rE(cl(.6+.5*(fb(x*6,y*6,z*6,5)-.5)));const s=ss(-.55,-.85,y)*(1-ss(.05,.12,Math.abs(Math.sin(x*14+fb(x*3,y*3,z*3,3)*3))));return c.map((v,i)=>mix(v,[70,150,200][i],.7*s))});
const rIo=ramp([[120,70,20],[215,160,40],[245,220,90],[250,240,170]]);
const tIo=tex(1024,(x,y,z)=>{let c=rIo(cl(.55+.6*(fb(x*4,y*4,z*4,5)-.5)));const sp=ss(.68,.74,fb(x*9+3,y*9,z*9,4));c=c.map((v,i)=>mix(v,[40,20,15][i],sp*.9));const r=ss(.7,.76,fb(x*5+9,y*5,z*5,3));return c.map((v,i)=>mix(v,[200,60,30][i],r*.7))});
const rMi=ramp([[70,72,80],[120,122,130],[170,170,178],[205,205,212]]);
const tMi=tex(1024,(x,y,z)=>{const w=fb(x*3,y*3,z*3,4);let c=rMi(cl(.5+.6*(fb(x*8,y*8,z*8,5)-.5)));const ch=Math.abs(Math.sin((x+y*.6)*16+w*4));const band=ss(.3,-.1,Math.abs(z-.2))*(1-ss(.0,.25,ch));return c.map(v=>v*(1-.35*band))});
const rTi=ramp([[150,80,20],[205,125,40],[235,165,70]]);
const tTi=tex(512,(x,y,z)=>rTi(cl(.55+.35*(fb(x*2,y*2,z*2,4)-.5)+.12*Math.sin(y*6))));
const rEu=ramp([[200,185,165],[230,222,205],[248,244,236]]);
const tEu=tex(1024,(x,y,z)=>{let c=rEu(cl(.6+.5*(fb(x*5,y*5,z*5,5)-.5)));const l1=1-ss(0,.035,Math.abs(Math.sin(x*9+y*4+fb(x*2,y*2,z*2,3)*5))),l2=1-ss(0,.03,Math.abs(Math.sin(z*11-y*6+fb(x*3+5,y*3,z*3,3)*4)));const k=Math.max(l1,l2)*.85;return c.map((v,i)=>mix(v,[150,75,45][i],k))});
const rSa=ramp([[150,120,80],[205,180,130],[235,215,170],[190,160,115]]);
const tSa=tex(512,(x,y,z)=>rSa(cl(.5+.5*Math.sin(y*22+fb(x*2,y*2,z*2,3)*2))));
const rJu=ramp([[140,80,50],[210,150,100],[240,215,180],[180,110,70]]);
const tJu=tex(512,(x,y,z)=>rJu(cl(.5+.5*Math.sin(y*18+fb(x*3,y*3,z*3,3)*3))));
const rG=ramp([[60,58,72],[100,96,112],[140,136,150]]);
const tRock=tex(1024,(x,y,z)=>rG(cl(.5+.7*(fb(x*30,y*30,z*30,5)-.5))));

const lit=(S,col,i,pos,amb='#3a4a70',ai=.35)=>{const l=new X.DirectionalLight(col,i);l.position.set(...pos);S.add(l,new X.AmbientLight(amb,ai));return l};

// ---------- Miranda: penhasco (gancho e 3) ----------
const sC=mk('rgba(90,40,140,.55)','rgba(20,60,110,.5)',0);
lit(sC,'#f0ecff',3.4,[3,2.5,5],'#8070c0',.9);const edge=M(new X.BoxGeometry(3,.04,.04),new X.MeshBasicMaterial({color:'#c39bff'}),-2.1,2.31,1.2);sC.add(edge);
const rockM=new X.MeshStandardMaterial({map:tRock,roughness:1,color:'#d8d4f0'});
const wall=M(new X.BoxGeometry(3,3.6,2.4),rockM,-2.1,.5,0);sC.add(wall);
const ground=M(new X.BoxGeometry(9,.6,4),rockM,0,-1.6,0);sC.add(ground);
const meter=M(new X.BoxGeometry(.03,3.6,.03),new X.MeshBasicMaterial({color:'#c39bff'}),-.35,.5,1.25);sC.add(meter);
const tick1=M(new X.BoxGeometry(.25,.03,.03),new X.MeshBasicMaterial({color:'#c39bff'}),-.35,2.3,1.25),tick2=tick1.clone();tick2.position.y=-1.3;sC.add(tick1,tick2);
const stone=M(new X.IcosahedronGeometry(.16,1),std('#ffffff',{emissive:'#c39bff',emissiveIntensity:.8,flatShading:true}));sC.add(stone);const stG=glow('#e8dcff',1.2,.9);stone.add(stG);
const uraG=glow('#7fe8ff',6,.35);uraG.position.set(2.5,3.2,-12);sC.add(uraG);
function queda(f,t){stone.position.set(-.48,mix(2.4,-1.18,f*f*(3-2*f)*.4+f*.6),.6);stone.rotation.set(t*2,t*1.5,0)}
const timer=(m,a,col='#c39bff')=>{const mm=Math.floor(m),s=Math.floor((m-mm)*60);box(640,'QUEDA',`${String(mm).padStart(2,'0')}:${String(s).padStart(2,'0')} min`,col,a)};

// ---------- Miranda vista de longe ----------
const sMi=mk('rgba(60,30,120,.55)','rgba(20,90,120,.5)',0);
lit(sMi,'#ffffff',2.8,[-4,2.5,4]);
const mir=planet(tMi,1.25);mir.position.set(0,.6,0);sMi.add(mir);
const ura=planet(tex(256,(x,y,z)=>[120,215,230]),3.2,'#9ff4ff');ura.position.set(3.4,3.6,-9);sMi.add(ura);

// ---------- 5: Encelado ----------
const sE=mk('rgba(20,90,130,.6)','rgba(20,30,90,.55)',0);
lit(sE,'#ffffff',2.6,[-3,3,4],'#406080',.45);
const enc=planet(tEn,1.05);enc.position.set(.1,1.5,0);enc.rotation.z=-.35;sE.add(enc);
const encHalo=glow('#d8f6ff',4.2,0);encHalo.position.set(.1,1.5,-.5);sE.add(encHalo);
const JN=70,jets=[...Array(JN)].map(()=>{const g=glow(rnd()<.5?'#e8fbff':'#7ee8fa',.12+rnd()*.14,0);g.ph=rnd();g.ang=(rnd()-.5)*.7;g.v=.35+rnd()*.3;sE.add(g);return g});
const pole=new X.Vector3();
function jatos(t,a,scene){const o=new X.Vector3(0,-1.05,0).applyEuler(enc.rotation).add(enc.position);pole.copy(o);
 jets.forEach(g=>{const f=(g.ph+t*g.v)%1,dir=new X.Vector3(Math.sin(-.35+g.ang),-Math.cos(-.35+g.ang),.2);g.position.copy(o).addScaledVector(dir,f*.75);g.material.opacity=a*.85*(1-f);g.visible=scene})}
// Saturno com o anel E
const sSa=mk('rgba(40,60,120,.55)','rgba(110,70,30,.45)',0);
lit(sSa,'#fff2e0',2.6,[-4,2,5]);
const sat=planet(tSa,.95,'#ffe0a0');sSa.add(sat);
const rings=new X.Group();rings.rotation.set(1.25,0,.32);sSa.add(rings);sat.position.set(0,.7,0);rings.position.copy(sat.position);
const ringA=M(new X.RingGeometry(1.25,1.95,128),new X.MeshBasicMaterial({color:'#e8d6b0',side:X.DoubleSide,transparent:true,opacity:.75}));rings.add(ringA);
const EN=260,eR=new X.InstancedMesh(new X.SphereGeometry(.018,6,4),new X.MeshBasicMaterial({color:'#9feeff',transparent:true,opacity:.8}),EN);eR.frustumCulled=false;rings.add(eR);
const EP=[...Array(EN)].map(()=>({a:rnd()*6.283,r:2.25+rnd()*1.0,h:(rnd()-.5)*.12,s:.5+rnd()}));
const encS=M(new X.SphereGeometry(.07,24,16),std('#ffffff',{emissive:'#bff4ff',emissiveIntensity:.9}));rings.add(encS);const encSG=glow('#bff4ff',.6,.8);encS.add(encSG);

// ---------- 4: Io ----------
const sI=mk('rgba(140,40,30,.6)','rgba(60,20,80,.55)',0);
lit(sI,'#fff4e0',2.8,[-4,2,4],'#604040',.4);
const io=planet(tIo,1.2);io.position.set(0,.75,0);sI.add(io);
const jup=planet(tJu,4.5,'#ffc080');jup.position.set(-4.6,4.8,-10);sI.add(jup);
const PL=[[-1,.15],[1,.4],[.25,1],[-.7,.75]].map(([x,y])=>new X.Vector3(x,y,0).normalize());
const PN=40,plumes=PL.map(n=>[...Array(PN)].map(()=>{const g=glow(rnd()<.6?'#ffcf60':'#ff5a30',.1+rnd()*.12,0);g.ph=rnd();g.sp=(rnd()-.5)*.9;sI.add(g);return g}));
function vulc(t,a,k){PL.forEach((n,i)=>{const o=n.clone().multiplyScalar(1.2*io.scale.x).add(io.position),tg=new X.Vector3(-n.y,n.x,0);
 plumes[i].forEach(g=>{const f=(g.ph+t*.45+i*.17)%1,h=k*.75*4*f*(1-f);g.position.copy(o).addScaledVector(n,h).addScaledVector(tg,g.sp*f*.5);g.position.z=.4;g.material.opacity=a*.9*(1-f*.6)})})}

// ---------- 2: Tita ----------
const sT=mk('rgba(150,90,20,.55)','rgba(70,30,60,.5)',0);
lit(sT,'#ffe8c0',2.4,[-4,2,4],'#604830',.4);
const tit=planet(tTi,1.25);tit.position.set(0,.7,0);sT.add(tit);
const haze1=atm('#ffb040',1.42,1.4),haze2=atm('#ffd070',1.6,2.4);tit.add(haze1,haze2);
const satT=planet(tSa,2.2,'#ffe0a0');satT.position.set(3.4,3.6,-8);sT.add(satT);
// superficie: lago escuro, ceu laranja, chuva
const sL=mk('rgba(200,110,30,.75)','rgba(120,60,30,.7)',0);sL.st.visible=false;
lit(sL,'#ffd8a0',1.6,[0,4,-3],'#a06a40',.8);
const shore=M(new X.SphereGeometry(30,96,48),new X.MeshStandardMaterial({color:'#6a4a30',roughness:1}),0,-31.2,-6);sL.add(shore);
const lake=M(new X.CircleGeometry(4.2,96),new X.MeshStandardMaterial({color:'#5a3a2a',roughness:.25,metalness:.5,emissive:'#2a1408',emissiveIntensity:.6}),0,-1.05,0);lake.rotation.x=-PI/2;lake.scale.set(1.5,1,1);sL.add(lake);
const sunT=glow('#ffe2a0',3,.6);sunT.position.set(-.8,2.6,-8);sL.add(sunT);
const refl=glow('#ffcf80',1.6,.35);refl.position.set(-.4,-1.0,-1.2);refl.scale.set(.5,2.2,1);sL.add(refl);
const ripples=[...Array(6)].map(()=>{const r=M(new X.RingGeometry(.9,1,48),new X.MeshBasicMaterial({color:'#ffcf8a',transparent:true,opacity:0,side:X.DoubleSide}));r.rotation.x=-PI/2;r.p=[(rnd()-.5)*3,-1.04,(rnd()-.2)*2];r.ph=rnd();sL.add(r);return r});
const RN=70,rain=[...Array(RN)].map(()=>{const m=M(new X.PlaneGeometry(.025,.22),new X.MeshBasicMaterial({color:'#ffe0b0',transparent:true,opacity:0,depthWrite:false}));m.p=[(rnd()-.5)*4.5,rnd(),-.5+rnd()*2.2];m.v=.25+rnd()*.15;sL.add(m);return m});
const glider=new X.Group();sL.add(glider);
glider.add(M(new X.CapsuleGeometry(.06,.3,6,12),std('#f4f0ff',{emissive:'#ffe066',emissiveIntensity:.3})));glider.children[0].rotation.z=PI/2;
const wingG=new X.Shape();wingG.moveTo(0,0);wingG.lineTo(.6,.18);wingG.lineTo(.55,-.05);wingG.lineTo(0,-.08);
const wmat=std('#ffe066',{side:X.DoubleSide,emissive:'#7a5a00',emissiveIntensity:.4,roughness:.4});
const wL=new X.Mesh(new X.ShapeGeometry(wingG),wmat),wR=wL.clone();const pL=new X.Group(),pR=new X.Group();pL.add(wL);pR.add(wR);wL.rotation.x=-PI/2;wR.rotation.x=-PI/2;wR.scale.z=-1;pR.rotation.y=PI;glider.add(pL,pR);
pL.position.z=.0;pR.position.z=0;const gG=glow('#ffe9a0',1,.4);glider.add(gG);

// ---------- 1: Europa ----------
const sU=mk('rgba(20,110,100,.55)','rgba(20,30,90,.55)',0);
lit(sU,'#ffffff',2.7,[-4,2.5,4],'#406070',.4);
const eur=planet(tEu,1.3);eur.position.set(0,.75,0);sU.add(eur);
const jupU=planet(tJu,5,'#ffc080');jupU.position.set(5,-3.5,-12);sU.add(jupU);
// corte em camadas (discos de frente pra camera)
const cut=new X.Group();cut.position.set(0,1.1,.05);sU.add(cut);
const dsk=(r,c,z,op=1)=>{const m=M(new X.CircleGeometry(r,96),new X.MeshBasicMaterial({color:c,transparent:op<1,opacity:op,toneMapped:false}),0,0,z);cut.add(m);return m};
const dIce=dsk(1.3,'#eef4fa',0),dOc=dsk(1.18,'#1d6fd0',.01),dRock=dsk(.62,'#8a5a3a',.02),dCore=dsk(.3,'#d08a40',.03);
const shim=[...Array(18)].map(()=>{const g=glow('#7fd0ff',.18+rnd()*.15,.5);g.a=rnd()*6.283;g.r=.72+rnd()*.4;g.ph=rnd()*6;cut.add(g);g.position.z=.04;return g});
// comparacao de agua
const water=(c)=>new X.MeshPhysicalMaterial({color:c,roughness:.08,metalness:0,clearcoat:1,transmission:0,emissive:c,emissiveIntensity:.25});
const wT=M(new X.SphereGeometry(.5,64,48),water('#3a8cff'),-.8,1.0,0),wE=M(new X.SphereGeometry(.5*Math.cbrt(2),64,48),water('#2fe0a8'),.8,1.0,0);sU.add(wT,wE);
// sonda
const probe=new X.Group();sU.add(probe);
probe.add(M(new X.BoxGeometry(.22,.3,.22),std('#d8dce6',{metalness:.7,roughness:.3})));
const dish=M(new X.CylinderGeometry(.2,.05,.06,32),std('#f4f4f8',{metalness:.4,roughness:.3}),0,.2,0);probe.add(dish);
[-1,1].forEach(s=>{const p=M(new X.BoxGeometry(.9,.02,.28),std('#1a2a6a',{metalness:.6,roughness:.25,emissive:'#102050',emissiveIntensity:.5}),s*.58,0,0);probe.add(p)});
const pG=glow('#5cffb0',1.1,.45);probe.add(pG);

// ---------- fim ----------
const AC=['#7ee8fa','#ffb347','#c39bff','#ffe066','#5cffb0'];
const NOMES=['Encélado: jatos','Io: vulcões','Miranda: penhasco','Titã: lagos de metano','Europa: oceano'];

const spin=(p,t,v=.2)=>{p.m.rotation.y=t*v};
export default function quadro({n,t,t0,t1,u,d,at,ini}){let S,z=10,cx=0,cy=0,ly=0;
if(n=='hook'){S=sC;const e=at('E essa nem');queda(ss(.3,e,t),t);meter.visible=tick1.visible=tick2.visible=false;
 z=mix(8.4,7.6,ss(0,d,u));cx=.7;cy=.6;ly=.4;
 const k=bk(.6+u/.8);c2.save();c2.translate(540,420);c2.scale(k,k);txt('UMA QUEDA DE',0,-60,80,{col:'#ffffff'});pill(-230,0,460,100,'#c39bff');txt('12 minutos?',0,50,58,{st:0,w:900,col:'#0a0a12'});c2.restore();
 timer(12*ss(.3,e,t),ss(.2,.5,u))}
if(n=='encelado'){const b=at('É o que mais'),j=at('E seus jatos');
 if(t<j){S=sE;spin(enc,t,.25);const br=ss(b,b+.8,t);enc.m.material.emissive.set('#bfefff');enc.m.material.emissiveIntensity=.55*br;encHalo.material.opacity=.55*br;
  jatos(t,1-.6*br,true);z=mix(8.6,7.8,ss(0,j-t0,u));cy=.7;ly=.8;
  enc.getWorldPosition(W);W.x+=0;W.y-=1.5;const a=ss(t0+.8,t0+1.2,t)*(1-ss(b-.3,b,t));if(a>0)chip('SATURNO',AC[0],a);
  if(t>b){chip('O MAIS BRILHANTE',AC[0],ss(b,b+.3,t))}
  const ja=ss(t0+.3,t0+.8,t)*(1-ss(b-.3,b,t));if(ja>0){const [x,y]=scr(new X.Vector3(pole.x+.9,pole.y+.1,0),cx,cy,z,ly);txt('JATOS',x+40,y-40,44,{col:'#bff4ff',a:ja})}}
 else{S=sSa;spin(sat,t,.3);const f=ss(j,j+1.5,t);const O=new X.Object3D();EP.forEach((p,i)=>{const a=p.a+t*.15,r=p.r;O.position.set(Math.cos(a)*r,Math.sin(a)*r,p.h);O.scale.setScalar(p.s*f+.0001);O.updateMatrix();eR.setMatrixAt(i,O.matrix)});eR.instanceMatrix.needsUpdate=true;
  const ea=t*.5;encS.position.set(Math.cos(ea)*2.6,Math.sin(ea)*2.6,0);z=mix(11,10,ss(j,t1,t));cy=.3;ly=.6;
  chip('ANEL E · FEITO DE GELO',AC[0],ss(j+.6,j+1,t))}}
if(n=='io'){S=sI;const c=at('Tem centenas'),a=at('Júpiter aperta'),m=at('100 metros');spin(io,t,.18);
 const sq=t>a?ss(a,a+.8,t):0,w=Math.sin(t*3.2)*sq;io.scale.set(1+.1*w,1-.08*w,1+.1*w);
 vulc(t,ss(c-.3,c+.4,t),t<a?1:.6);jup.position.x=mix(-4.6,-3.6,ss(a,a+1.2,t));jup.position.y=mix(4.8,4.2,ss(a,a+1.2,t));
 z=t<a?mix(9.6,8.4,ss(0,a-t0,u)):mix(8.4,9.2,ss(a,t1,t));cy=.55;ly=.75;
 if(t>c&&t<a){chip('CENTENAS DE VULCÕES',AC[1],ss(c,c+.3,t)*(1-ss(a-.3,a,t)))}
 if(t>a){const al=ss(a+.3,a+.6,t);txt('JÚPITER',230,700,44,{col:'#ffd0a0',a:al})}
 if(t>m-.2){box(720,'O CHÃO SOBE','100 m',AC[1],ss(m-.2,m+.2,t))}}
if(n=='miranda'){const p=at('Tem o penhasco'),k=at('uns 20 km'),g=at('Com a gravidade');
 if(t<p){S=sMi;spin(mir,t,.3);z=mix(9.4,8.2,ss(0,p-t0,u));cy=.5;ly=.6;const a=ss(t0+.5,t0+.9,t);chip('URANO AO FUNDO',AC[2],a*(1-ss(p-.3,p,t)))}
 else{S=sC;meter.visible=tick1.visible=tick2.visible=true;const mk2=ss(k-.3,k+1,t);meter.scale.y=Math.max(.001,mk2);meter.position.y=2.3-1.8*mk2;tick2.visible=mk2>.95;
  queda(t<g?0:ss(g,t1-.2,t),t);z=mix(8.6,8.0,ss(p,t1,t));cx=.7;cy=.6;ly=.4;
  if(t<g){const al=ss(k,k+.3,t);if(al>0){const v=Math.round(20*ss(k,k+1,t));box(640,'ALTURA',v+' km',AC[2],al)}}
  else{timer(12*ss(g,t1-.2,t),ss(g,g+.3,t));if(t>at('uns 12 minutos'))txt('BEM DEVAGAR',600,520,64,{col:'#c39bff',a:ss(at('uns 12 minutos'),at('uns 12 minutos')+.3,t)})}
  if(t>k){txt('20 km',260,880,64,{col:'#e8dcff',a:ss(k+.6,k+1,t)})}}}
if(n=='tita'){const l=at('Tem lagos'),r=at('O ar é'),v=at('Cientistas dizem');
 if(t<l){S=sT;spin(tit,t,.15);z=mix(9.6,8.4,ss(0,l-t0,u));cy=.5;ly=.7;chip('NÉVOA LARANJA',AC[3],ss(t0+.6,t0+1,t)*(1-ss(l-.3,l,t)))}
 else{S=sL;z=6.5;cy=.25+.1*Math.sin(t*.3);ly=-.2;cx=.15*Math.sin(t*.25);
  const ra=t<r?1:.5;ripples.forEach(m=>{const f=(m.ph+t*.4)%1;m.position.set(...m.p);m.scale.setScalar(.05+f*.5);m.material.opacity=.6*(1-f)*ra});
  rain.forEach(m=>{const f=(m.p[1]+t*m.v)%1;m.position.set(m.p[0],mix(3.2,-1,f),m.p[2]);m.material.opacity=.55*ra*(1-ss(.9,1,f))});
  const gv=ss(v-.4,v+.4,t);glider.visible=gv>0;const gf=cl((t-v)/(t1-v+.01));glider.position.set(mix(-2.2,2.2,gf),mix(.1,.8,gf)+.12*Math.sin(t*2.2),.6);glider.scale.setScalar(gv*1.7+.001);
  const fl=.55*Math.sin(t*7);pL.rotation.x=fl;pR.rotation.x=-fl;glider.rotation.set(.85,0,.12);
  if(t<r)chip('LAGO DE METANO',AC[3],ss(l,l+.3,t)*(1-ss(r-.3,r,t)));
  else if(t<v){const a=ss(r,r+.3,t)*(1-ss(v-.3,v,t));pill(160,1395,360,100,'rgba(8,10,18,.82)',a);txt('AR DENSO',340,1446,42,{st:0,col:AC[3],a});pill(560,1395,380,100,'rgba(8,10,18,.82)',a);txt('GRAVIDADE ↓',750,1446,42,{st:0,col:'#ffd0a0',a})}
  else chip('VOAR COM ASAS?',AC[3],ss(v+.2,v+.5,t))}}
if(n=='europa'){const o=at('esconde um oceano'),dv=at('Deve ter o dobro'),na=at('E a NASA'),vi=at('vida');
 const mode=t<o?0:t<dv?1:t<na?2:3;S=sU;
 eur.visible=mode==0||mode==3;cut.visible=mode==1;wT.visible=wE.visible=mode==2;probe.visible=mode==3;jupU.visible=mode!=2;spin(eur,t,.2);
 if(mode==0){eur.position.set(0,.75,0);eur.scale.setScalar(1);z=mix(9.6,8.2,ss(0,o-t0,u));cy=.5;ly=.75;chip('EUROPA',AC[4],ss(t0+.6,t0+1,t)*(1-ss(o-.3,o,t)))}
 if(mode==1){const k=bk(ss(o,o+.7,t));cut.scale.setScalar(Math.max(.001,k*.8));dOc.scale.setScalar(ss(o+.3,o+1.2,t)*.999+.001);z=8.2;cy=.5;ly=.75;
  shim.forEach(g=>{const a=g.a+t*.3;g.position.set(Math.cos(a)*g.r,Math.sin(a)*g.r,.04);g.material.opacity=.5*ss(o+.8,o+1.4,t)*(.6+.4*Math.sin(t*3+g.ph))});
  const al=ss(o+.6,o+1,t);const [xi,yi]=scr(new X.Vector3(.0,1.1+1.04,0),cx,cy,z,ly);txt('GELO',540,yi-40,46,{col:'#ffffff',a:al});
  const [xo,yo]=scr(new X.Vector3(0,1.1+.72,.1),cx,cy,z,ly),[xr,yr]=scr(new X.Vector3(0,1.1,.1),cx,cy,z,ly);txt('OCEANO',540,yo,48,{col:'#ffffff',a:ss(o+1,o+1.4,t)});txt('ROCHA',540,yr,38,{col:'#f0c090',a:ss(o+1.3,o+1.7,t)})}
 if(mode==2){const g1=bk(ss(dv,dv+.6,t)),g2=bk(ss(dv+.5,dv+1.2,t));wT.scale.setScalar(Math.max(.001,g1));wE.scale.setScalar(Math.max(.001,g2));wT.rotation.y=wE.rotation.y=t*.4;z=7.4;cy=.45;ly=.6;
  const [x1,y1]=scr(new X.Vector3(-.8,1.75,0),cx,cy,z,ly),[x2,y2]=scr(new X.Vector3(.8,1.9,0),cx,cy,z,ly);
  txt('TERRA',x1,y1,44,{col:'#9fc8ff',a:ss(dv+.3,dv+.7,t)});txt('EUROPA',x2,y2,44,{col:AC[4],a:ss(dv+.8,dv+1.2,t)});
  const a=ss(dv+1.2,dv+1.6,t);pill(390,1395,300,110,AC[4],a);txt('2×',540,1452,76,{st:0,col:'#0a0a12',a})}
 if(mode==3){eur.position.set(.55,.55,0);eur.scale.setScalar(1);const f=ss(na,t1-.3,t);probe.position.set(mix(-2.2,-.5,f),mix(2.6,2.0,f),1.2);probe.scale.setScalar(.7);probe.rotation.set(.3,t*.4,.25);z=mix(9.2,8.6,ss(na,t1,t));cy=.6;ly=.8;
  probe.getWorldPosition(W);const [x,y]=scr(W,cx,cy,z,ly);txt('SONDA',x,y-90,40,{col:'#d8ffe8',a:ss(na+.3,na+.7,t)});
  if(t>vi-.1){txt('VIDA?',540,560,96,{col:AC[4],a:ss(vi-.1,vi+.3,t)})}}}
if(n=='fim'){S=sU;eur.visible=true;cut.visible=false;wT.visible=wE.visible=false;probe.visible=false;jupU.visible=true;eur.position.set(1.3,-2.6,-2);eur.scale.setScalar(1);spin(eur,t,.25);z=10;
 ['5','4','3','2','1'].forEach((s,j)=>{if(u<j*.1)return;const k=bk((u-j*.1)/.35),y=380+j*150;c2.save();c2.translate(150,y);c2.scale(k,k);pill(-60,-58,820,116,'rgba(8,10,18,.84)');c2.fillStyle=AC[j];c2.beginPath();c2.arc(0,0,52,0,7);c2.fill();txt(s,0,3,62,{st:0,col:'#0a0a12'});txt(NOMES[j],85,3,42,{al:'left',st:0,w:800});c2.restore()})}
return {S,z,cx,cy,ly};}
