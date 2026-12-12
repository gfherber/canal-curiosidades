// 005 - Lista: 5 segredos da Lua. Paleta rosa-choque, ciano, ambar e prata, fundos violeta e petroleo.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,spr,glow,atm,planet,mk,std,M,c2,txt,pill,cam} from './lib.js';
const PNK='#ff4fa3',CYA='#39d5ff',AMB='#ffb02e',ORG='#ff6a3d',SIL='#d9dcff',PI=Math.PI;
// ---------- texturas ----------
const tM=tex(1024,(x,y,z)=>{const m=fb(x*1.3+2,y*1.3+.5,z*1.3+5,5),d=fb(x*7,y*7,z*7,4),cr=fb(x*16+3,y*16,z*16+1,3);
 let v=mix(178,92,ss(.5,.6,m))+(d-.5)*46+ss(.7,.76,cr)*38-ss(.62,.7,cr)*ss(.76,.7,cr)*30;return [v,v*.98,v*1.02]});
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[16,70,150].map((v,i)=>v+(l-.35)*[60,160,200][i]);if(Math.abs(y)>.86)c=[240,248,255];const k=ss(.52,.7,fb(x*3+9,y*5,z*3,5))*.85;return c.map(v=>mix(v,255,k))});
const rY=ramp([[40,8,6],[120,22,8],[220,70,10],[255,150,40],[255,220,120]]);
const tY=tex(1024,(x,y,z)=>{const w=fb(x*2,y*2,z*2,4);return rY(cl((fb(x*3+w*2,y*3+w,z*3,5)-.3)*2.2))});
const rT=ramp([[70,50,40],[130,95,70],[170,130,95]]);
const tT=tex(512,(x,y,z)=>rT(cl((fb(x*4+8,y*4,z*4,5)-.25)*1.7)));
const rU=ramp([[150,30,0],[240,90,5],[255,160,30],[255,225,120]]);
const tU=tex(512,(x,y,z)=>rU(cl((fb(x*7,y*7,z*7,5)-.22)*1.8)));
const moon=(r,a=SIL)=>planet(tM,r,a);
// ---------- hook / fim ----------
const S0=mk('rgba(80,30,130,.6)','rgba(10,80,110,.5)');const m0=moon(1.25,'#c8ccff');S0.add(m0);
// ---------- cheiro ----------
const S1=mk('rgba(20,70,100,.55)','rgba(120,20,80,.5)',3);
const gnd=moon(6,null);gnd.position.set(0,-6.6,0);S1.add(gnd);
const lan=new X.Group();S1.add(lan);{const gold=std('#d9a63a',{metalness:.7,roughness:.35}),gr=std('#9aa0ad',{metalness:.5,roughness:.4});
 const b=M(new X.CylinderGeometry(.55,.62,.62,8),gold,0,.55,0);lan.add(b);lan.add(M(new X.CylinderGeometry(.34,.5,.42,8),gr,0,1.07,0));
 lan.add(M(new X.BoxGeometry(.26,.32,.06),std('#1b1e2a',{emissive:'#3a1030'}),0,.55,.62));
 for(let i=0;i<4;i++){const a=i*PI/2+PI/4,l=M(new X.CylinderGeometry(.03,.03,.8,8),gr,Math.cos(a)*.7,.15,Math.sin(a)*.7);l.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);lan.add(l);lan.add(M(new X.CylinderGeometry(.11,.11,.03,16),gr,Math.cos(a)*.88,-.22,Math.sin(a)*.88))}}
lan.position.set(.15,-.2,0);
const dust=[...Array(46)].map(()=>{const k=glow('#cfc8d8',.16+rnd()*.12,.85);k.a=rnd()*6.28;k.r=.9+rnd()*1.3;k.o=rnd();S1.add(k);return k});
const smoke=[...Array(16)].map((_,i)=>{const k=glow(i%3?'#b9b3c4':PNK,.6,.5);k.o=rnd();k.dx=(rnd()-.5)*.8;S1.add(k);return k});
// ---------- lado ----------
const S2=mk('rgba(10,60,130,.6)','rgba(40,20,100,.5)',0);S2.add(new X.AmbientLight('#8090c0',.55));const sl=new X.DirectionalLight('#fff4e0',2.6);sl.position.set(-4,3,5);S2.add(sl);
const orb=new X.Group();S2.add(orb);const ea2=planet(tE,.55,'#58a8ff');orb.add(ea2);
const oring=M(new X.TorusGeometry(1.55,.01,8,200),new X.MeshBasicMaterial({color:CYA,transparent:true,opacity:.55}));oring.rotation.x=PI/2;orb.add(oring);
const mg=new X.Group();orb.add(mg);const m2=moon(.3,null);mg.add(m2);
const face=M(new X.ConeGeometry(.12,.34,16),new X.MeshBasicMaterial({color:PNK}),-.46,0,0);face.rotation.z=PI/2;mg.add(face);
const mBig=moon(1.3,'#bfe9ff');S2.add(mBig);
// ---------- tremor ----------
const S3=mk('rgba(110,60,10,.5)','rgba(30,20,90,.55)');const m3=moon(1.05,'#ffd9a0');S3.add(m3);
const rings=[0,1,2].map(()=>{const r=M(new X.RingGeometry(1,1.04,96),new X.MeshBasicMaterial({color:AMB,transparent:true,side:X.DoubleSide,depthWrite:false}));S3.add(r);return r});
const ea3=planet(tE,.45,'#58a8ff');S3.add(ea3);
const bell=new X.Group();S3.add(bell);{const pts=[[0,.95],[.12,.92],[.3,.8],[.38,.5],[.44,.1],[.62,-.3],[.7,-.42],[.66,-.46],[0,-.4]].map(a=>new X.Vector2(...a));
 bell.add(M(new X.LatheGeometry(pts,64),std('#e2a640',{metalness:.85,roughness:.28,side:X.DoubleSide})));bell.add(M(new X.TorusGeometry(.1,.035,12,32),std('#e2a640',{metalness:.85,roughness:.3}),0,1.02,0))}
// ---------- origem ----------
const S4=mk('rgba(130,30,10,.55)','rgba(60,10,70,.5)');const ey=planet(tY,.95,'#ff7a3a');S4.add(ey);
const imp=planet(tT,.5,null);S4.add(imp);const flash=glow('#fff0c0',1,1);S4.add(flash);const hot=glow(ORG,3,.6);S4.add(hot);
const ND=150,deb=new X.InstancedMesh(new X.DodecahedronGeometry(.05,0),std('#c9b8a6',{roughness:.8,emissive:'#4a1a08'}),ND);deb.frustumCulled=false;S4.add(deb);
const DB=[...Array(ND)].map(()=>({a:rnd()*6.283,r:1.25+rnd()*.8,h:(rnd()-.5)*.18,s:.6+rnd()*1.2,w:rnd()*6}));
const m4=moon(.32,SIL);S4.add(m4);const m4g=glow(SIL,1.2,.5);S4.add(m4g);
// ---------- fuga ----------
const S5=mk('rgba(20,40,110,.6)','rgba(70,70,120,.45)');const ea5=planet(tE,.55,'#58a8ff');S5.add(ea5);const m5=moon(.22,SIL);S5.add(m5);
const sunG=new X.Group();S5.add(sunG);sunG.add(glow('#ffb050',3.6,.5));const sunB=M(new X.SphereGeometry(1,64,48),new X.MeshBasicMaterial({map:tU,toneMapped:false}));sunG.add(sunB);
const cor=new X.Sprite(new X.SpriteMaterial({map:spr([[0,'rgba(0,0,0,0)'],[.55,'rgba(255,240,200,0)'],[.59,'rgba(255,232,185,.8)'],[.72,'rgba(255,175,100,.3)'],[1,'rgba(255,120,40,0)']]),blending:X.AdditiveBlending,transparent:true,depthWrite:false}));cor.scale.set(3.4,3.4,1);cor.position.z=.06;sunG.add(cor);const disk=M(new X.CircleGeometry(1,96),new X.MeshBasicMaterial({color:'#04050a'}));sunG.add(disk);disk.position.z=.12;sunB.scale.z=.02;
// ---------- 2D ----------
const pix=(x,y,cx=0,cy=0,z=10,ly=0)=>{cam.position.set(cx,cy,z);cam.lookAt(0,ly,0);cam.updateMatrixWorld();const v=new X.Vector3(x,y,0).project(cam);return [(v.x+1)*540,(1-v.y)*960]};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(130,1395,820,140,'rgba(6,8,22,.85)',a);txt(lab,175,1466,34,{al:'left',st:0,w:800,col:'#d6dcff',a});c2.save();c2.font='900 70px Montserrat';const w=c2.measureText(val).width;c2.restore();txt(val,905,1468,Math.min(70,70*430/w),{al:'right',st:0,col,a})};
const chip=(s,col,a=1,y=230,fc='#0a0c18')=>{if(a<=0)return;c2.save();c2.font='900 64px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(64,64*780/tw),w=tw*fz/64+90;pill(540-w/2,y-52,w,104,col,a);txt(s,540,y+2,fz,{st:0,col:fc,a})};
const wisp=(x0,y0,t,col,a)=>{if(a<=0)return;c2.save();c2.globalAlpha=a;c2.strokeStyle=col;c2.lineWidth=12;c2.lineCap='round';for(let i=0;i<3;i++){c2.beginPath();for(let k=0;k<=30;k++){const f=k/30,y=y0-f*220-((t*60+i*40)%40),x=x0+(i-1)*80+Math.sin(f*7+t*3+i)*22*f;k?c2.lineTo(x,y):c2.moveTo(x,y)}c2.stroke()}c2.restore()};
const L=['Cheiro de pólvora','O lado escondido','Tremor de 10 minutos','Um pedaço da Terra','A Lua indo embora'],AC=[PNK,CYA,AMB,ORG,SIL];
export default function quadro({n,t,t0,t1,u,d,at,ini}){let S=S0,z=10,cx=0,cy=0,ly=0;const O=new X.Object3D();
if(n=='hook'){const q=at('E esse nem');m0.m.rotation.y=t*.18+2;m0.rotation.x=.2;
 if(t<q-.05){const f=ss(0,q,t);m0.position.set(0,mix(.1,.35,f),0);z=mix(7.4,8.6,f);
  wisp(540,560,t,PNK,ss(1.2,2,t)*.9);chip('CHEIRO ESTRANHO?',PNK,ss(.3,.7,t),230,'#fff')}
 else{const f=ss(q-.05,q+.8,t);m0.position.set(0,mix(.35,.15,f),0);z=mix(8.6,10,f);
  const k=bk((t-q)/.6);c2.save();c2.translate(540,330);c2.scale(k,k);txt('5 SEGREDOS',0,-60,130,{col:'#fff'});pill(-260,22,520,110,PNK);txt('DA LUA',0,80,84,{st:0,col:'#fff'});c2.restore()}}
if(n=='cheiro'){S=S1;const q=at('A poeira grudava'),q2=at('E todos sentiram');gnd.m.rotation.y=.4;lan.rotation.y=.35+.06*Math.sin(t*.5);z=mix(8.6,8,ss(0,d,u));cy=.5;ly=.35;
 const hatch=[.15,.35];
 dust.forEach((k,i)=>{const s=((k.o+t*.35)%1);let x=Math.cos(k.a)*k.r,y=-.55+.25*Math.sin(s*PI)+.05,zz=Math.sin(k.a)*k.r*.4;
  if(t>=q){const f=ss(q,q+1.6,t)*ss(0,1,((k.o*3+t*.5)%1)*1.2);x=mix(x,hatch[0],f);y=mix(y,hatch[1]+.1*Math.sin(t*4+i),f);zz=mix(zz,.75,f)}
  k.position.set(x,y,zz);k.material.opacity=t<q2?.85:.85*(1-ss(q2,q2+1,t))});
 smoke.forEach((k,i)=>{const s=((k.o+t*.3)%1),on=ss(q2-.2,q2+.6,t);k.visible=on>0;k.position.set(.15+k.dx*s*1.6,1.4+s*1.6,.4);k.scale.setScalar((.4+s*1.4)*on);k.material.opacity=.55*(1-s)*on});
 if(t<q)panel('A LUA TEM','CHEIRO',PNK,ss(.3,.8,u));else if(t<q2)panel('A POEIRA','ENTRAVA NA NAVE',SIL,ss(q,q+.4,t));
 else{panel('CHEIRO DE','PÓLVORA QUEIMADA',PNK,ss(q2,q2+.4,t));wisp(540,620,t,PNK,ss(q2+.3,q2+.9,t)*.8)}}
if(n=='lado'){S=S2;const q=at('Ela gira uma'),q2=at('Por isso a');
 if(t<q2-.05){orb.visible=true;mBig.visible=false;orb.position.set(0,.55,0);orb.rotation.x=mix(.25,.95,ss(t0,q,t));ea2.m.rotation.y=t*.8;
  const a=(t-t0)*.75-1.2;mg.position.set(Math.cos(a)*1.55,0,-Math.sin(a)*1.55);mg.rotation.y=a;z=mix(9.6,8.4,ss(0,d,u));
  if(t<q)panel('O LADO DE LÁ','NUNCA VISTO',CYA,ss(.3,.8,u));else panel('1 GIRO','= 1 VOLTA',CYA,ss(q,q+.4,t));
  if(t>=q){const p=pix(mg.position.x,.55+mg.position.y,cx,cy,z,ly);}}
 else{orb.visible=false;mBig.visible=true;const f=ss(q2-.05,q2+.7,t);mBig.position.set(0,.6,0);mBig.scale.setScalar(Math.max(.01,bk(f)));mBig.m.rotation.y=-1.6+.12*Math.sin(t*1.3);mBig.rotation.x=.08*Math.sin(t*.9);z=mix(9,8.6,f);
  panel('DAQUI, SÓ','UM LADO',CYA,ss(q2,q2+.4,t))}}
if(n=='tremor'){S=S3;const q=at('Alguns tremores'),q2=at('Na Terra'),q3=at('Lá a rocha');const qa=at('tem terremoto');
 const shake=t>=qa-.1?1:0,j=.035*shake;m3.m.rotation.y=t*.15;
 let mx=0,my=.6,ms=1;if(t>=q2-.1&&t<q3-.1){const f=ss(q2-.1,q2+.5,t);mx=mix(0,.85,f);ms=mix(1,.72,f)}
 const bf=ss(q3-.1,q3+.5,t);if(t>=q3-.1){mx=mix(.85,0,bf);ms=mix(.72,.001,bf)}
 m3.visible=ms>.01;m3.scale.setScalar(ms);m3.position.set(mx+j*Math.sin(t*47),my+j*Math.sin(t*61+1),0);
 rings.forEach((r,i)=>{const s=((t*.7+i/3)%1);r.visible=shake>0;r.position.set(bf>.5?0:m3.position.x,bf>.5?.55:my,-.2);r.scale.setScalar((bf>.5?.8:ms*1.1)+s*1.6);r.material.opacity=.8*(1-s)});
 ea3.visible=t>=q2-.1&&t<q3+.4;if(ea3.visible){const f=ss(q2-.1,q2+.5,t)*(1-ss(q3-.1,q3+.3,t));ea3.scale.setScalar(Math.max(.01,f));const sh=t<q2+1.2?.03*Math.sin(t*55):0;ea3.position.set(-1.15+sh,.6,0);ea3.m.rotation.y=t*.4}
 bell.visible=bf>0;bell.scale.setScalar(Math.max(.01,bk(bf))*.95);bell.position.set(0,.45,0);bell.rotation.z=.18*Math.sin(t*4)*bf;bell.rotation.y=t*.4;
 z=mix(9.6,9,ss(0,d,u));
 if(t<q)panel('NA LUA','TEM TREMOR',AMB,ss(.3,.8,u));
 else if(t<q2-.1){const s=Math.min(600,600*ss(q,q+2.4,t)),m=Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');panel('DURAÇÃO',s>=600?'10+ min':m,AMB,ss(q,q+.3,t))}
 else if(t<q3-.1){const a=ss(q2-.1,q2+.3,t);pill(130,1395,820,140,'rgba(6,8,22,.85)',a);txt('TERRA',290,1440,34,{st:0,w:800,col:'#d6dcff',a});txt('SEGUNDOS',290,1495,52,{st:0,col:CYA,a});txt('LUA',730,1440,34,{st:0,w:800,col:'#d6dcff',a});txt('10+ MIN',730,1495,52,{st:0,col:AMB,a});
  const pe=pix(-1.15,.6+.62,cx,cy,z,ly),pm=pix(.85,.6+.9,cx,cy,z,ly);txt('TERRA',pe[0],pe[1]-20,44,{col:CYA,a});txt('LUA',pm[0],pm[1]-20,44,{col:AMB,a})}
 else panel('ROCHA SECA','VIBRA FEITO SINO',AMB,ss(q3,q3+.4,t))}
if(n=='origem'){S=S4;const q=at('Os cientistas'),qb=at('bateu aqui'),q2=at('Os destroços se');ey.m.rotation.y=t*.25;ey.position.set(-.35,.45,0);
 const C=[ey.position.x+.6*1.45,ey.position.y+.8*1.45,0];
 const ap=ss(q,qb,t);imp.visible=t<qb+.35;imp.position.set(mix(2.6,C[0],ap*ap),mix(3.6,C[1],ap*ap),0);imp.m.rotation.y=t*.5;imp.scale.setScalar(t<qb?1:Math.max(.01,1-ss(qb,qb+.35,t)));
 const fl=t>=qb?Math.max(0,1-(t-qb)/.9):0;flash.visible=fl>0;flash.position.set(ey.position.x+.6*.95,ey.position.y+.8*.95,.6);flash.scale.setScalar(.5+4*(1-fl));flash.material.opacity=fl;
 hot.position.set(ey.position.x,ey.position.y,-.1);hot.material.opacity=.35+.4*ss(qb,qb+.5,t)*(1-ss(q2,q2+2,t));
 const e1=ss(qb,qb+2.4,t),e2=ss(q2,q2+2.2,t),MP=[1.25,1.6,.3];deb.visible=t>=qb;
 DB.forEach((p,i)=>{const a=p.a+t*.5*p.s/p.r;let x=ey.position.x+Math.cos(a)*p.r,y=ey.position.y+Math.sin(a)*p.r*.28+p.h,zz=Math.sin(a)*p.r*.8;
  const ix=flash.position.x,iy=flash.position.y;x=mix(ix,x,e1);y=mix(iy,y,e1);zz=mix(.5,zz,e1);x=mix(x,MP[0],e2);y=mix(y,MP[1],e2);zz=mix(zz,MP[2],e2);
  O.position.set(x,y,zz);O.rotation.set(p.w+t,p.w*2+t*.7,0);O.scale.setScalar((1-e2*.9)*(.6+e1*.6));O.updateMatrix();deb.setMatrixAt(i,O.matrix)});deb.instanceMatrix.needsUpdate=true;
 m4.visible=e2>.25;m4.scale.setScalar(Math.max(.01,ss(.25,1,e2)));m4.position.set(...MP);m4.m.rotation.y=t*.3;m4g.position.set(MP[0],MP[1],MP[2]-.1);m4g.material.opacity=.5*ss(.4,1,e2);m4g.visible=m4.visible;
 z=mix(9.6,10,ss(0,d,u));
 if(t<q)panel('SERÁ QUE É','DA TERRA?',ORG,ss(.3,.8,u));else if(t<qb)panel('HIPÓTESE','IMPACTO GIGANTE',ORG,ss(q,q+.4,t));
 else if(t<q2)panel('HÁ CERCA DE','4,5 BI DE ANOS',ORG,ss(qb,qb+.4,t));else panel('DESTROÇOS','VIRAM A LUA',SIL,ss(q2,q2+.4,t));
 if(t>=q&&t<qb){const p=pix(imp.position.x,imp.position.y+.62,cx,cy,z,ly);txt('TAMANHO DE MARTE',Math.min(p[0],760),Math.max(390,p[1]-10),40,{col:'#ffd6b0',a:ss(q+.6,q+1.1,t)})}
 if(m4.visible){const p=pix(MP[0],MP[1]+.55,cx,cy,z,ly);txt('LUA',p[0],p[1],44,{col:SIL,a:ss(.6,1,e2)})}}
if(n=='fuga'){S=S5;const q=at('São 3,8'),qn=at('quase o que'),q2=at('Daqui a uns'),q3=at('E os eclipses');
 if(t<q2-.05){sunG.visible=false;ea5.visible=m5.visible=true;ea5.position.set(-1.0,.6,0);ea5.m.rotation.y=t*.5;const dx=mix(.3,1.12,ss(t0,q2,t));m5.position.set(dx,.6,0);m5.m.rotation.y=t*.2;z=8.2;
  const a=ss(.3,.8,u),pe=pix(-1.0+.6,.6,cx,cy,z,ly),pm=pix(dx-.26,.6,cx,cy,z,ly),pr=pix(dx,1.05,cx,cy,z,ly);c2.save();c2.globalAlpha=a;c2.strokeStyle=SIL;c2.lineWidth=6;c2.setLineDash([18,14]);c2.lineDashOffset=-t*40;c2.beginPath();c2.moveTo(pe[0],pe[1]);c2.lineTo(pm[0],pm[1]);c2.stroke();c2.restore();
  txt('→',pr[0],pr[1],80,{col:SIL,a:a*(.6+.4*Math.sin(t*5))});
  if(t<q)panel('A LUA ESTÁ','SE AFASTANDO',SIL,a);
  else if(t<qn)panel('POR ANO','+3,8 cm',SIL,ss(q,q+.4,t));
  else{const b=ss(qn,qn+.4,t),g=ss(qn+.2,qn+1.4,t);pill(130,1395,820,140,'rgba(6,8,22,.85)',b);txt('LUA',175,1440,32,{al:'left',st:0,w:800,col:'#d6dcff',a:b});txt('UNHA',175,1497,32,{al:'left',st:0,w:800,col:'#d6dcff',a:b});
   pill(300,1424,560*g+20,30,SIL,b);pill(300,1482,530*g+20,30,PNK,b);txt('≈',900,1468,60,{st:0,col:'#fff',a:b*g})}}
 else{ea5.visible=m5.visible=false;sunG.visible=true;sunG.position.set(0,.65,0);sunB.rotation.z=t*.05;const s=mix(1.03,.88,ss(q2+1.5,q3+.6,t));disk.scale.setScalar(s);disk.position.x=.02*Math.sin(t*.7);
  z=mix(9.2,8.6,ss(q2,t1,t));
  if(t<q3-.1)panel('DAQUI A UNS','600 MI DE ANOS',SIL,ss(q2,q2+.4,t));else panel('ECLIPSE TOTAL','COMEÇA A SUMIR',ORG,ss(q3-.1,q3+.3,t));
  txt(s>1?'COBRE O SOL':'NÃO COBRE MAIS',540,1110,48,{col:s>1?SIL:ORG})}}
if(n=='fim'){S=S0;m0.m.rotation.y=t*.18+2;m0.position.set(0,-.2,0);z=10;
 L.forEach((s,j)=>{const k=bk((u-j*.1)/.35);if(u<j*.1)return;const y=330+j*150;c2.save();c2.translate(150,y);c2.scale(k,k);pill(-60,-58,810,116,'rgba(8,10,22,.82)');c2.fillStyle=AC[j];c2.beginPath();c2.arc(0,0,52,0,7);c2.fill();txt(String(5-j),0,3,62,{st:0,col:'#0a0a12'});txt(s,85,3,46,{al:'left',st:0,w:800});c2.restore()})}
return {S,z,cx,cy,ly};}
