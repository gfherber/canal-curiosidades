// 015 - Comparacao: quanto dura um dia em cada planeta, do mais curto (Jupiter) ao mais estranho (Venus).
// Paleta: salmao, ciano, vermelho, lilas e amarelo-mel; fundos ameixa, petroleo, vinho, indigo e ambar. Barras, relogios e orbitas em vez do velocimetro.
// Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,planet,mk,std,M,c2,txt,pill} from './lib.js';
const JU='#ff9e6d',UR='#5ce1e6',MA='#ff5d5d',ME='#c9b8ff',VE='#ffd166',EA='#6fb6ff',PI=Math.PI;
const OY=1.0;
const P2=(p)=>{const k=10/(10-p.z);return [540+p.x*263.7*k,960-(p.y-.5)*263.7*k]};
const W=new X.Vector3();
// ---------- texturas ----------
const rJ=ramp([[120,70,45],[205,140,95],[240,215,180],[250,235,210],[190,110,70]]);
const tJ=tex(1024,(x,y,z)=>{const w=fb(x*3,y*3,z*3,4);let v=.5+.5*Math.sin(y*22+w*3.2);const c=rJ(v);const s=Math.hypot(x+.45,y+.38,z-.75)<.14?1:0;return s?[200,90,60]:c});
const tU=tex(512,(x,y,z)=>{const w=fb(x*2,y*6,z*2,4);return [150+w*30,215+w*20,225+w*15]});
const rM=ramp([[110,40,25],[170,70,40],[205,105,65],[225,150,100]]);
const tM=tex(1024,(x,y,z)=>{let c=rM(cl((fb(x*2.5+4,y*2.5,z*2.5+1,6)-.25)*1.6));if(Math.abs(y)>.9)c=[245,240,235];return c});
const tMe=tex(512,(x,y,z)=>{const v=fb(x*5,y*5,z*5,6),cr=fb(x*14+3,y*14,z*14,3);const k=110+v*90-(cr>.66?45:0);return [k,k*.97,k*.95]});
const rV=ramp([[180,120,50],[230,180,95],[250,225,160],[255,240,200]]);
const tV=tex(1024,(x,y,z)=>rV(cl(fb(x*2+y*1.6,y*4,z*2-y*1.6,5)*1.25-.1)));
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[16,70,150].map((v,i)=>v+(l-.35)*[60,160,200][i]);if(Math.abs(y)>.9)c=[240,248,255];const k=ss(.55,.72,fb(x*3+9,y*5,z*3,5))*.8;return c.map(v=>mix(v,255,k))});
const rS=ramp([[170,40,0],[245,110,10],[255,185,50],[255,240,170]]);
const tS=tex(512,(x,y,z)=>rS(cl((fb(x*8,y*8,z*8,5)-.2)*1.7)));
const sunBall=(r,g)=>{const G=new X.Group();G.m=M(new X.SphereGeometry(r,64,40),new X.MeshBasicMaterial({map:tS,toneMapped:false}));G.add(glow('#ff9a30',r*g,.85),G.m);return G};
// marcador "voce": ponto no equador que gira junto com o planeta
const mark=(P,r,c='#ffffff')=>{const k=glow(c,r*.42,1);k.position.set(0,0,r*1.02);P.m.add(k);return k};
// ---------- hook: Venus grande, depois a fila de planetas ----------
const sH=mk('rgba(120,40,110,.55)','rgba(30,60,120,.5)',2.6);
const HP=[[tJ,JU,null],[tU,UR,'#9ff2ff'],[tM,MA,'#ff9a7a'],[tMe,ME,null],[tV,VE,'#ffe2a0']].map(([t,c,a])=>{const p=planet(t,.34,a);sH.add(p);return p});
const HX=[-1.6,-.8,0,.8,1.6];
// ---------- 1: Jupiter ----------
const sJ=mk('rgba(140,60,30,.55)','rgba(70,20,90,.5)',2.7);
const pJ=planet(tJ,1.05,'#ffd0a0');pJ.position.set(0,OY-.1,0);pJ.rotation.z=.05;sJ.add(pJ);mark(pJ,1.05);
// ---------- 2: Urano (de perto e em orbita) ----------
const sU=mk('rgba(10,90,110,.55)','rgba(20,40,110,.5)',2.6);
const gU=new X.Group();gU.position.set(0,OY-.1,0);sU.add(gU);const pU=planet(tU,.95,'#9ff2ff');gU.add(pU);mark(pU,.95);
const axU=M(new X.CylinderGeometry(.018,.018,2.7,10),new X.MeshBasicMaterial({color:'#e8ffff',transparent:true,opacity:.8}));gU.add(axU);
const sU2=mk('rgba(10,70,100,.55)','rgba(40,20,90,.5)',0);sU2.add(new X.AmbientLight('#5078a0',.7));
const SU=new X.Vector3(0,OY,0);const sunU=sunBall(.36,4.2);sunU.position.copy(SU);sU2.add(sunU);const lU=new X.PointLight('#fff0d8',22,0,1.1);lU.position.copy(SU);sU2.add(lU);
const RU=1.3;const orbU=new X.Line(new X.BufferGeometry().setFromPoints([...Array(161)].map((_,i)=>{const a=i/160*2*PI;return new X.Vector3(RU*Math.cos(a),-.3*RU*Math.sin(a),.8*RU*Math.sin(a))})),new X.LineBasicMaterial({color:'#7fe9ff',transparent:true,opacity:.45}));orbU.position.copy(SU);sU2.add(orbU);
const gU2=new X.Group();gU2.rotation.z=-PI/2;sU2.add(gU2);const pU2=planet(tU,.3,'#9ff2ff');gU2.add(pU2);
gU2.add(M(new X.CylinderGeometry(.01,.01,.95,8),new X.MeshBasicMaterial({color:'#e8ffff'})));const pole=glow('#ffffff',.3,1);pole.position.set(0,.33,0);gU2.add(pole);
const uPos=a=>new X.Vector3(RU*Math.cos(a),-.3*RU*Math.sin(a),.8*RU*Math.sin(a)).add(SU);
// ---------- 3: Marte x Terra ----------
const sM=mk('rgba(130,25,30,.55)','rgba(20,50,110,.5)',2.7);
const pE=planet(tE,.55,'#7fd0ff');pE.position.set(-.95,OY-.35,0);sM.add(pE);mark(pE,.55);
const pM=planet(tM,.55,'#ff9a7a');pM.position.set(.95,OY-.35,0);sM.add(pM);mark(pM,.55);
// ---------- 4: Mercurio em volta do Sol ----------
const sMe=mk('rgba(70,40,130,.55)','rgba(130,60,20,.5)',0);sMe.add(new X.AmbientLight('#504870',.3));
const SM=new X.Vector3(0,OY,0);const sunM=sunBall(.42,4.4);sunM.position.copy(SM);sMe.add(sunM);const lM=new X.PointLight('#fff0d8',24,0,1.1);lM.position.copy(SM);sMe.add(lM);
const RM=1.45;const orbM=new X.Line(new X.BufferGeometry().setFromPoints([...Array(161)].map((_,i)=>{const a=i/160*2*PI;return new X.Vector3(RM*Math.cos(a),-.3*RM*Math.sin(a),.8*RM*Math.sin(a))})),new X.LineBasicMaterial({color:ME,transparent:true,opacity:.5}));orbM.position.copy(SM);sMe.add(orbM);
const pMe=planet(tMe,.26,null);sMe.add(pMe);const mkMe=glow('#ffffff',.16,1);mkMe.position.set(-.27,0,0);pMe.m.add(mkMe);
const mPos=a=>new X.Vector3(RM*Math.cos(a),-.3*RM*Math.sin(a),.8*RM*Math.sin(a)).add(SM);
const conf=[...Array(36)].map((_,i)=>{const k=glow([ME,VE,'#ff7eb6',UR][i%4],.12+rnd()*.1,.9);k.a=rnd()*2*PI;k.v=.6+rnd()*1.2;sMe.add(k);return k});
// ---------- 5: Venus e o nascer do sol no oeste ----------
const sV=mk('rgba(140,90,20,.55)','rgba(90,30,80,.5)',2.7);
const pV=planet(tV,1.0,'#ffe2a0');pV.position.set(0,OY-.15,0);sV.add(pV);mark(pV,1.0);
const sV2=mk('rgba(230,130,40,.65)','rgba(150,60,30,.6)',1.6);sV2.st.visible=false;sV2.add(new X.AmbientLight('#ffd0a0',.6));
const gnd=M(new X.SphereGeometry(8,96,64),std('#b97a36',{roughness:.95}),0,-7.9,0);sV2.add(gnd);
const sunR=glow('#fff0b0',1.4,1),sunR2=glow('#ffb050',3.2,.7);sV2.add(sunR,sunR2);
const haze=[...Array(6)].map((_,i)=>{const k=glow('#ffd9a0',2.5,.18);k.position.set(-2+i*.8,.6+(i%2)*.4,-2);sV2.add(k);return k});
// ---------- fim ----------
const sF=mk('rgba(90,40,120,.5)','rgba(20,80,100,.5)',2.6);
const FP=[[tJ,'#ffd0a0'],[tU,'#9ff2ff'],[tM,'#ff9a7a'],[tMe,null],[tV,'#ffe2a0']].map(([t,a],i)=>{const p=planet(t,.3,a);p.position.set(HX[i]*.95,2.2,0);sF.add(p);return p});
// ---------- 2D ----------
const CO=[JU,UR,MA,ME,VE];const NM=['JÚPITER','URANO','MARTE','MERCÚRIO','VÊNUS'];const VL=['9,9 h','17 h','24h39','176 dias','243 dias'];
const chip=(s,col,a=1,y=400)=>{if(a<=0)return;c2.save();c2.font='900 50px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(50,50*760/tw),w=tw*fz/50+80;pill(540-w/2,y-42,w,84,col,a);txt(s,540,y+2,fz,{st:0,col:'#0a0a12',a})};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(150,1395,780,140,'rgba(8,6,20,.86)',a);c2.save();c2.font='800 30px Montserrat';const lw=c2.measureText(lab).width;c2.font='900 58px Montserrat';const vw=c2.measureText(val).width;c2.restore();const fz=Math.min(58,58*(885-195-lw-40)/vw);txt(lab,195,1466,30,{al:'left',st:0,w:800,col:'#e4def5',a});txt(val,885,1468,fz,{al:'right',st:0,col,a})};
// barras: rows=[[rotulo,valor,max,cor,texto,progresso]]
function bars(rows,a=1,y0=375){if(a<=0)return;const h=rows.length*78+34;pill(120,y0,830,h,'rgba(8,6,20,.82)',a);c2.save();c2.globalAlpha=a;
 rows.forEach(([lab,v,mx,col,tx,f],i)=>{const y=y0+17+i*78+39;txt(lab,150,y,30,{al:'left',st:0,w:800,col:'#e4def5',a});
  c2.globalAlpha=a*.2;c2.fillStyle='#ffffff';c2.beginPath();c2.roundRect(370,y-17,400,34,17);c2.fill();
  const L=400*cl(v/mx)*f;if(L>2){c2.globalAlpha=a;c2.fillStyle=col;c2.beginPath();c2.roundRect(370,y-17,Math.max(34,L),34,17);c2.fill()}
  txt(tx,925,y+1,36,{al:'right',st:0,col,a:a*ss(.6,1,f)})});c2.restore()}
function clock(x,y,r,f,ex,col,lab,a=1){if(a<=0)return;c2.save();c2.globalAlpha=a;c2.fillStyle='rgba(8,6,20,.82)';c2.beginPath();c2.arc(x,y,r+22,0,7);c2.fill();
 c2.lineWidth=r*.12;c2.strokeStyle='rgba(255,255,255,.15)';c2.beginPath();c2.arc(x,y,r,0,7);c2.stroke();
 const A0=-PI/2;c2.strokeStyle=col;c2.lineCap='round';if(f>0){c2.beginPath();c2.arc(x,y,r,A0,A0+2*PI*cl(f));c2.stroke()}
 if(ex>0){c2.strokeStyle='#ffffff';c2.lineWidth=r*.2;c2.beginPath();c2.arc(x,y,r,A0,A0+2*PI*ex);c2.stroke()}
 c2.lineWidth=3;c2.strokeStyle='rgba(255,255,255,.45)';for(let i=0;i<24;i++){const q=i/24*2*PI;const l=i%6?.1:.2;c2.beginPath();c2.moveTo(x+Math.cos(q)*r*(.8-l),y+Math.sin(q)*r*(.8-l));c2.lineTo(x+Math.cos(q)*r*.8,y+Math.sin(q)*r*.8);c2.stroke()}
 const q=A0+2*PI*(f+ex);c2.strokeStyle='#ffffff';c2.lineWidth=r*.07;c2.beginPath();c2.moveTo(x,y);c2.lineTo(x+Math.cos(q)*r*.72,y+Math.sin(q)*r*.72);c2.stroke();c2.fillStyle='#fff';c2.beginPath();c2.arc(x,y,r*.09,0,7);c2.fill();c2.restore();
 txt(lab,x,y+r+58,36,{col,a,st:.14})}
const tag=(s,p,col,a,dy=-70)=>{if(a<=0)return;const [x,y]=P2(p);c2.save();c2.font='900 32px Montserrat';const w=c2.measureText(s).width+44;c2.restore();const xx=cl(x,60+w/2,950-w/2);pill(xx-w/2,y+dy-28,w,56,'rgba(8,6,20,.84)',a);txt(s,xx,y+dy+1,32,{col,st:0,a})};
function arrowL(cx,cy,rx,ry,col,a){if(a<=0)return;c2.save();c2.globalAlpha=a;c2.strokeStyle=col;c2.lineWidth=14;c2.lineCap='round';c2.beginPath();c2.ellipse(cx,cy,rx,ry,0,.25*PI,.85*PI);c2.stroke();
 const x=cx+rx*Math.cos(.85*PI),y=cy+ry*Math.sin(.85*PI);c2.fillStyle=col;c2.beginPath();c2.moveTo(x-34,y-8);c2.lineTo(x+14,y-30);c2.lineTo(x+10,y+22);c2.closePath();c2.fill();c2.restore()}
export default function quadro({n,t,t0,t1,u,d,at}){let S,z=10,cx=0,cy=.5,ly=.5;
if(n=='hook'){S=sH;const q=at('mais que o ano inteiro'),q2=at('Bora comparar');const g=ss(q2-.2,q2+.9,t);
 HP.forEach((p,i)=>{p.m.rotation.y=t*[1.2,.7,.5,.12,-.15][i];if(i<4){const k=bk((t-q2-.1*i)/.5);p.scale.setScalar(Math.max(.001,k));p.position.set(HX[i],OY-.2,0)}
  else{p.scale.setScalar(mix(1/.34,1,g));p.position.set(mix(0,HX[4],g),mix(OY-.1,OY-.2,g),0)}});
 if(t<q2){chip('1 DIA MAIOR QUE 1 ANO?',VE,ss(.05,.35,u),330);panel('NESSE PLANETA','DIA > ANO',VE,ss(q,q+.4,t))}
 else{chip('QUANTO DURA UM DIA?',UR,ss(q2,q2+.3,t),330);HP.forEach((p,i)=>tag(NM[i],p.position,CO[i],ss(q2+.4+.1*i,q2+.8+.1*i,t),i%2?95:-95))}}
if(n=='jupiter'){S=sJ;const q=at('menos de 10 horas'),q2=at('É o dia mais curto');pJ.m.rotation.y=t*1.1;z=mix(10.4,9.8,ss(0,d,u));
 bars([['TERRA',24,24,EA,'24 h',ss(.3,1.2,u)],['JÚPITER',9.9,24,JU,'9,9 h',ss(q,q+1,t)]],ss(.2,.5,u));
 if(t>=q2-.05)panel('RECORDE','DIA MAIS CURTO',JU,ss(q2,q2+.4,t));else panel('UMA VOLTA EM SI MESMO',t<q?'???':'9,9 HORAS',JU,ss(.6,1,u))}
if(n=='urano'){const q=at('umas 17 horas'),q2=at('gira deitado de lado'),q3=at('Aí cada polo'),q4=at('e depois 42 anos');
 if(t<q3-.05){S=sU;pU.m.rotation.y=t*.9;gU.rotation.z=mix(.15,1.71,ss(q2,q2+1.3,t));z=mix(10.2,9.8,ss(t0,q3,t));
  bars([['TERRA',24,24,EA,'24 h',ss(.3,1.2,u)],['URANO',17,24,UR,'17 h',ss(q,q+1,t)]],ss(.2,.5,u)*(1-ss(q2-.3,q2,t)));
  if(t>=q2-.05){chip('GIRANDO DE LADO',UR,ss(q2,q2+.3,t),420);panel('EIXO','DEITADO',UR,ss(q2+.6,q2+1,t))}else panel('UM DIA',t<q?'???':'17 HORAS',UR,ss(.6,1,u))}
 else{S=sU2;sunU.m.rotation.y=t*.1;const f=ss(q4-.5,q4+1.1,t),a=PI-.3-f*(PI-.6)+.08*Math.sin(t*.8);const p=uPos(a);gU2.position.copy(p);pU2.m.rotation.y=t*2;
  const lit=cl(.5-p.x/1.2);pole.material.color.set(lit>.5?'#fff2a0':'#6f8cff');pole.scale.setScalar(.45+.12*Math.sin(t*6));
  tag('POLO',W.set(p.x,p.y+.15,p.z),'#ffffff',ss(q3,q3+.4,t),-80);
  if(t<q4-.05){chip('POLO VIRADO PRO SOL',VE,ss(q3,q3+.3,t),420);panel('POLO','42 ANOS DE DIA',VE,ss(q3+.8,q3+1.2,t))}
  else{chip('POLO DE COSTAS PRO SOL',UR,ss(q4,q4+.3,t),420);panel('POLO','42 ANOS DE NOITE','#8fa6ff',ss(q4,q4+.4,t))}}}
if(n=='marte'){S=sM;const q=at('24h39min'),q2=at('Uns 40 minutos');pE.m.rotation.y=t*.7;pM.m.rotation.y=t*.7*.973;z=10;
 const fE=ss(q-1.2,q+1.4,t),fM=ss(q-1.2,q+1.4,t),ex=.027*ss(q+1.4,q+2,t);
 clock(290,470,92,fE,0,EA,'TERRA',ss(.2,.5,u));clock(790,470,92,fM,ex,MA,'MARTE',ss(.3,.6,u));
 if(t>=q+1.5)tag('+39 MIN',pM.position,'#ffffff',ss(q+1.5,q+1.9,t)*(1-ss(q2-.2,q2,t)),-190);
 if(t>=q2-.05)panel('SONO EXTRA','+40 MIN/DIA',MA,ss(q2,q2+.4,t));else if(t>=q-.05)panel('DIA EM MARTE','24h39min',MA,ss(q,q+.4,t));else panel('QUASE GÊMEOS','TERRA E MARTE',MA,ss(.6,1,u))}
if(n=='mercurio'){S=sMe;const q=at('passam 176 dias'),q2=at('Isso dá 2 anos'),q3=at('Seriam 2 aniversários');sunM.m.rotation.y=t*.1;
 const T1=q2-.2,f=ss(q,T1,t),a=t<q?.22*(t-q):t<T1?4*PI*f:4*PI+.22*(t-T1);const p=mPos(a);pMe.position.copy(p);pMe.m.rotation.y=-1.5*a;
 const yrs=a<2*PI-.05?0:a<4*PI-.05?1:2;
 if(t>=q-.1)tag(yrs==0?'0 ANO':yrs==1?'1 ANO':'2 ANOS',p,ME,ss(q,q+.3,t),-62);
 chip('DO NASCER AO NASCER DO SOL',VE,ss(.1,.4,u)*(1-ss(q2-.3,q2,t)),420);
 conf.forEach(k=>{const e=t-q3;k.visible=e>0&&e<2.4;const r=.2+k.v*e*.9;k.position.set(p.x+Math.cos(k.a)*r,p.y+Math.sin(k.a)*r-e*e*.15,p.z+.3);k.material.opacity=.9*(1-ss(1.4,2.4,e))});
 if(t>=q3-.05)panel('ANIVERSÁRIOS','2 NUM DIA SÓ','#ff7eb6',ss(q3,q3+.4,t));else if(t>=q2-.05)panel('ANOS DE MERCÚRIO','2',ME,ss(q2,q2+.4,t));
 else if(t>=q-.05)panel('DIAS DA TERRA',String(Math.round(176*f)),ME,ss(q,q+.3,t));else panel('UM DIA EM MERCÚRIO','???',ME,ss(.6,1,u))}
if(n=='venus'){const q=at('Ele leva 243'),qa=at('225 dias'),qc=at('E gira ao contrário'),qw=at('o sol nasce no oeste');
 if(t<qw-.05){S=sV;const rv=t<qc?-.12:-.12-1.0*ss(qc,qc+.6,t);pV.m.rotation.y=-.12*t+(t>qc?-.9*(t-qc)*ss(qc,qc+.6,t):0);z=mix(10.4,9.8,ss(0,d,u));
  bars([['GIRO',243,260,VE,'243 dias',ss(q,q+1.2,t)],['ANO',225,260,'#ff8fb0','225 dias',ss(qa,qa+1.2,t)]],ss(.2,.5,u));
  if(t>=qc-.05){arrowL(540,1030,330,70,VE,ss(qc,qc+.4,t));panel('SENTIDO','AO CONTRÁRIO',VE,ss(qc,qc+.4,t))}
  else if(t>=qa+1)panel('RESULTADO','DIA > ANO',VE,ss(qa+1,qa+1.4,t));else panel('UMA VOLTA EM SI MESMO',t<q?'???':'243 DIAS',VE,ss(.6,1,u))}
 else{S=sV2;const r=ss(qw-.1,qw+1.8,t);sunR.position.set(-1.25,mix(-.3,1.0,r),-3);sunR2.position.copy(sunR.position);haze.forEach((k,i)=>k.position.x=-2+i*.8+.1*Math.sin(t*.5+i));
  chip('AMANHECER EM VÊNUS',VE,ss(qw,qw+.3,t),420);txt('OESTE',300,1130,52,{col:'#fff2c0',a:ss(qw,qw+.4,t)});txt('LESTE',780,1130,52,{col:'rgba(255,255,255,.75)',a:ss(qw+.2,qw+.6,t)});
  panel('O SOL NASCE NO','OESTE',VE,ss(qw+.3,qw+.7,t))}}
if(n=='fim'){S=sF;const q=at('Comenta o número');FP.forEach((p,i)=>{p.m.rotation.y=t*[1.2,.7,.5,.12,-.15][i];p.position.y=2.2+.06*Math.sin(t*2+i)});
 const k0=bk(u/.5);c2.save();c2.translate(540,250);c2.scale(k0,k0);pill(-380,-60,760,120,'rgba(8,6,20,.86)');txt('O DIA DE CADA UM',0,2,52,{col:'#fff',st:0});c2.restore();
 NM.forEach((s,i)=>{const a=ss(.3+i*.15,.6+i*.15,u),y=720+i*80;pill(140,y-34,800,68,'rgba(8,6,20,.82)',a);txt(`${i+1}`,182,y+2,38,{col:CO[i],st:0,a});txt(s,220,y+2,32,{al:'left',col:'#fff',st:0,a});txt(VL[i],915,y+2,32,{al:'right',col:CO[i],st:0,a})});
 panel('E O SEU DIA?','QUANTAS HORAS?',UR,ss(q,q+.5,t))}
return {S,z,cx,cy,ly};}
