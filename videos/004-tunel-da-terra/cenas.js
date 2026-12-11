// 004 - "E se": pular num tunel que atravessa a Terra. Paleta azul-eletrico, verde-limao e magma, fundo azul-noite e vinho.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill,cam} from './lib.js';
const BLU='#4da3ff',LIM='#c6ff3d',MAG='#ff5a2a',YEL='#ffd23f',PI=Math.PI;
const CY=.85,RT=1.38; // centro e raio da Terra em corte
// texturas
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[16,70,150].map((v,i)=>v+(l-.35)*[60,160,200][i]);if(Math.abs(y)>.86)c=[240,248,255];const k=ss(.52,.7,fb(x*3+9,y*5,z*3,5))*.85;return c.map(v=>mix(v,255,k))});
const rU=ramp([[150,30,0],[240,90,5],[255,160,30],[255,225,120]]);
const tU=tex(512,(x,y,z)=>rU(cl((fb(x*7,y*7,z*7,5)-.22)*1.8)));
// corte da Terra desenhado num canvas: crosta, manto, nucleo externo, nucleo interno (raios em proporcao real)
const tX=(()=>{const W=1024,c=document.createElement('canvas');c.width=c.height=W;const q=c.getContext('2d'),C=W/2,R=W/2-4;
 const ring=(r,a,b)=>{const g=q.createRadialGradient(C,C,0,C,C,r);g.addColorStop(0,a);g.addColorStop(1,b);q.fillStyle=g;q.beginPath();q.arc(C,C,r,0,7);q.fill()};
 ring(R,'#3a6a2c','#4f8a3a');ring(R*.985,'#7a4a2a','#6b3f22');ring(R*.96,'#ff7a2a','#8f2a14');ring(R*.546,'#ffd25a','#ff9a28');ring(R*.19,'#fffbe0','#ffe680');
 for(let i=0;i<500;i++){const a=rnd()*6.283,r=R*(.56+rnd()*.39);q.fillStyle=`rgba(255,${120+rnd()*80|0},40,${.08+rnd()*.12})`;q.beginPath();q.arc(C+r*Math.cos(a),C+r*Math.sin(a),3+rnd()*9,0,7);q.fill()}
 const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;return t})();
// ---------- cena do corte ----------
const SX=mk('rgba(25,50,140,.6)','rgba(110,20,50,.55)');
const disc=M(new X.CircleGeometry(RT,128),new X.MeshBasicMaterial({map:tX,toneMapped:false}),0,CY,0);SX.add(disc);
const rim=atm(BLU,RT*1.05,2.2);rim.position.set(0,CY,-.6);SX.add(rim);
const coreG=glow('#ffcc55',1.4,.7);coreG.position.set(0,CY,.05);SX.add(coreG);
const tun=M(new X.PlaneGeometry(.075,RT*2+.04),new X.MeshBasicMaterial({color:'#070912'}),0,CY,.02);SX.add(tun);
const edge=[-1,1].map(s=>{const e=M(new X.PlaneGeometry(.014,RT*2+.04),new X.MeshBasicMaterial({color:LIM,transparent:true,opacity:.8}),s*.044,CY,.03);SX.add(e);return e});
const ball=M(new X.SphereGeometry(.07,32,24),new X.MeshStandardMaterial({color:LIM,emissive:LIM,emissiveIntensity:.9}),0,CY+RT,.1);SX.add(ball);
const bG=glow(LIM,.55,.9);SX.add(bG);
const trail=[...Array(26)].map(()=>{const k=glow(LIM,.16,.6);SX.add(k);return k});
const sunS=M(new X.SphereGeometry(.32,48,32),new X.MeshBasicMaterial({map:tU,toneMapped:false}),1.32,2.35,.3);SX.add(sunS);const sunG=glow('#ff9a30',1.6,.8);sunG.position.copy(sunS.position);SX.add(sunG);
const drill=M(new X.ConeGeometry(.12,.34,24),std('#d8dde6',{metalness:.6,roughness:.3}),0,CY+RT+.12,.12);drill.rotation.x=PI;SX.add(drill);
const rule=M(new X.PlaneGeometry(.06,RT),new X.MeshBasicMaterial({color:BLU,transparent:true}),-1.62,CY+RT/2,.05);SX.add(rule);
const ruleR=M(new X.PlaneGeometry(.1,.025),new X.MeshBasicMaterial({color:MAG,transparent:true}),-1.62,CY+RT-.012,.06);SX.add(ruleR);
const ring=M(new X.RingGeometry(.1,.13,48),new X.MeshBasicMaterial({color:LIM,transparent:true,side:X.DoubleSide}),0,CY-RT,.12);SX.add(ring);
// ---------- cena da Terra 3D (polos) ----------
const SP=mk('rgba(20,60,150,.6)','rgba(90,20,60,.5)',2.8);
const ear=planet(tE,RT,'#58a8ff');ear.position.set(0,CY,0);SP.add(ear);
const ax=new X.Group();ax.position.set(0,CY,0);SP.add(ax);
const tube=(c)=>M(new X.CylinderGeometry(.05,.05,RT*2+.7,20),new X.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.8}));
const tP=tube(LIM);ax.add(tP);const tQ=tube(MAG);tQ.rotation.z=1.0;ax.add(tQ);
const air=[...Array(30)].map(()=>{const k=glow('#bfe4ff',.3+rnd()*.2,.9);k.s=rnd();k.side=rnd()<.5?1:-1;k.dx=(rnd()-.5)*.5;ax.add(k);return k});
const hitB=M(new X.SphereGeometry(.07,24,16),new X.MeshStandardMaterial({color:LIM,emissive:LIM,emissiveIntensity:.9}));ax.add(hitB);
// ---------- 2D ----------
const pix=(x,y,cx,cy,z,ly)=>{cam.position.set(cx,cy,z);cam.lookAt(0,ly,0);cam.updateMatrixWorld();const v=new X.Vector3(x,y,0).project(cam);return [(v.x+1)*540,(1-v.y)*960]};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(130,1395,820,140,'rgba(6,8,22,.84)',a);txt(lab,175,1466,34,{al:'left',st:0,w:800,col:'#cfe0ff',a});txt(val,905,1468,74,{al:'right',st:0,col,a})};
const chip=(s,col,a=1,y=230,fc='#0a0c18')=>{if(a<=0)return;c2.save();c2.font='900 64px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(64,64*780/tw),w=tw*fz/64+90;pill(540-w/2,y-52,w,104,col,a);txt(s,540,y+2,fz,{st:0,col:fc,a})};
const fmt=(v,dec)=>{let s=v.toFixed(dec).replace('.',',');const [a,b]=s.split(',');return a.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(b?','+b:'')};
// bola no tunel: fase 0 = topo, PI/2 = centro, PI = fundo. velocidade relativa = |sen(fase)|
const put=(ph,tr=true,tf=.05)=>{const y=CY+RT*Math.cos(ph);ball.position.set(0,y,.1);bG.position.set(0,y,.11);bG.scale.setScalar(.45+.15*Math.abs(Math.sin(ph)));
 trail.forEach((k,i)=>{const p=ph-(i+1)*tf*Math.max(.15,Math.abs(Math.sin(ph)));k.visible=tr&&p>0;k.position.set(0,CY+RT*Math.cos(p),.1);k.material.opacity=.55*(1-i/26)})};
const reset=()=>{sunS.visible=sunG.visible=drill.visible=rule.visible=ruleR.visible=ring.visible=false;coreG.scale.setScalar(1.4);coreG.material.color.set('#ffcc55');edge.forEach(e=>e.material.color.set(LIM));tun.visible=true;edge.forEach(e=>e.visible=true);ball.visible=bG.visible=true;trail.forEach(k=>k.visible=false)};
export default function quadro({n,t,t0,t1,u,d,at,ini}){let S=SX,z=10,cx=0,cy=.9,ly=.35;reset();
if(n=='hook'){const q=at('Você chegaria'),q2=at('Mas a viagem');
 if(t<q-.05){S=SP;ear.m.rotation.y=t*.35;ear.rotation.x=.25;ax.visible=false;z=mix(8.6,10,ss(0,q,t));chip('E SE...?',LIM,ss(.05,.35,u));
  const a=ss(.6,1.1,u);c2.save();c2.globalAlpha=a;c2.strokeStyle=LIM;c2.lineWidth=10;c2.setLineDash([26,20]);c2.beginPath();c2.moveTo(540,420);c2.lineTo(540,1150);c2.stroke();c2.restore()}
 else{const f=ss(q,q2-.3,t);put(PI*f);z=mix(10.6,10,f);chip('DO OUTRO LADO',LIM,ss(q,q+.3,t)*(t<q2-.1?1:0));
  panel('TEMPO DE QUEDA',fmt(38*f,0)+' min',LIM,ss(q,q+.4,t));
  if(t>=q2-.1){chip('PEGADINHAS',MAG,ss(q2-.1,q2+.25,t),230,'#fff');ring.visible=true;const r=1+2*((t-q2)%1);ring.scale.setScalar(r);ring.material.opacity=1-((t-q2)%1)}}}
if(n=='buraco'){const q=at('Até o centro');tun.visible=false;edge.forEach(e=>e.visible=false);ball.visible=bG.visible=false;
 if(t<q-.05){drill.visible=true;drill.rotation.y=t*14;drill.position.y=CY+RT+.17-.05*ss(0,1.2,u);z=mix(3.2,2.8,ss(0,q-t0,u));cy=CY+RT+.2;ly=CY+RT;cx=0;
  const k=ss(.3,.8,u);chip('BURACO MAIS FUNDO',YEL,ss(0,.3,u));panel('PROFUNDIDADE','12 km',YEL,k);
  const p=pix(0,CY+RT-.015,cx,cy,z,ly);c2.save();c2.globalAlpha=k;c2.strokeStyle=MAG;c2.lineWidth=8;c2.beginPath();c2.moveTo(p[0],p[1]-30);c2.lineTo(p[0],p[1]+40);c2.stroke();c2.restore();txt('← 12 km',p[0]+40,p[1]+60,46,{al:'left',col:MAG,a:k})}
 else{const f=ss(q-.05,q+1.4,t);z=mix(2.8,10,f);cy=mix(CY+RT+.2,.9,f);ly=mix(CY+RT,.35,f);drill.visible=true;drill.rotation.y=t*14;drill.position.y=CY+RT+.12;
  rule.visible=ruleR.visible=true;const g=ss(q+.8,q+1.8,t);rule.scale.y=Math.max(.001,g);rule.position.y=CY+RT-RT*g/2;
  const p=pix(-1.62,CY+RT/2,cx,cy,z,ly);txt('6.371 km',p[0]+24,p[1],46,{al:'left',col:BLU,a:g});
  chip('ATÉ O CENTRO',BLU,ss(q,q+.3,t),230,'#fff');panel('12 km de','6.371 km',BLU,g)}}
if(n=='polo'){S=SP;ax.visible=true;ear.m.rotation.y=t*.35;ear.rotation.x=0;ax.rotation.x=.28;ear.rotation.x=.28;const q=at('Em qualquer'),q2=at('E sem ar');
 tP.scale.y=mix(.01,1,ss(0,.8,u));tP.visible=true;
 tQ.visible=t>=q-.1;tQ.scale.y=Math.max(.01,ss(q-.1,q+.5,t));
 hitB.visible=t>=q&&t<q2-.1;if(hitB.visible){const e=cl((t-q)/1.4),r=mix(RT+.38,RT+.06,ss(0,.7,e)),sh=.1*ss(.6,.8,e)+.03*Math.sin(t*30)*ss(.6,.8,e);hitB.position.set(-Math.sin(1)*r+Math.cos(1)*sh,Math.cos(1)*r+Math.sin(1)*sh,0)}
 air.forEach(k=>{const v=((k.s+(t-q2)*.6)%1+1)%1;k.visible=t>=q2;k.position.set(k.dx*(1+v*2),k.side*(RT+.3+v*1.6),0);k.material.opacity=.7*(1-v)});
 z=mix(10,9.2,ss(0,d,u));
 if(t<q-.1)chip('DE POLO A POLO',LIM,ss(0,.3,u));else if(t<q2-.1)chip('PAREDE!',MAG,ss(q-.1,q+.2,t),230,'#fff');else chip('SEM AR DENTRO','#bfe4ff',ss(q2-.1,q2+.2,t));
 if(t>=q-.1&&t<q2-.1){const p=pix(-1.25,CY+1.0,cx,cy,z,ly);txt('✕',p[0],p[1],120,{col:MAG,a:ss(q+.9,q+1.2,t)})}
 panel(t<q-.1||t>=q2-.1?'O TÚNEL':'OUTRO ÂNGULO',t<q-.1?'NORTE → SUL':t<q2-.1?'BATE!':'VÁCUO',t<q-.1||t>=q2-.1?LIM:MAG,ss(.3,.8,u))}
if(n=='queda'){const q=at('Na queda'),q2=at('E vai cada');const ph=mix(0,PI/2*.92,ss(.3,d,u)*ss(.3,d,u));put(ph);z=mix(10,9.4,ss(0,d,u));
 const v=8*Math.sin(ph);
 if(t<q-.1)chip('PULOU!',LIM,ss(0,.3,u));else if(t<q2-.1)chip('PESO: ZERO',YEL,ss(q-.1,q+.2,t));else chip('ACELERANDO',LIM,ss(q2-.1,q2+.2,t));
 panel('VELOCIDADE',fmt(v,1)+' km/s',LIM,ss(.2,.6,u));
 if(t>=q-.1&&t<q2-.1){const p=pix(0,ball.position.y,cx,cy,z,ly);txt('0 kg',p[0]+90,p[1],50,{al:'left',col:YEL,a:ss(q,q+.3,t)})}}
if(n=='centro'){const q=at('E ali faz'),q2=at('Nenhum material');const ph=PI/2*.92+PI/2*.16*ss(0,d,u);put(ph);
 const zi=ss(q-.2,q+1.2,t);z=mix(10,9,zi);cy=mix(.9,1.0,zi);ly=mix(.35,.5,zi);
 coreG.scale.setScalar(1.4+zi*1.2+.2*Math.sin(t*5));
 if(t<q-.1){chip('NO CENTRO',LIM,ss(0,.3,u));panel('VELOCIDADE','8 km/s',LIM,ss(.2,.6,u))}
 else{const hot=ss(q2-.1,q2+.8,t);edge.forEach(e=>e.material.color.set(hot>.5?MAG:LIM));coreG.material.color.set(hot>.5?'#ff7a30':'#ffcc55');
  chip(t<q2-.1?'QUENTE COMO O SOL':'NADA AGUENTA',MAG,ss(q-.1,q+.2,t),230,'#fff');
  panel(t<q2-.1?'NO NÚCLEO':'SÓLIDO A ESSE CALOR',t<q2-.1?'5.000 °C+':'NADA',YEL,1);
  if(t<q2+.3){sunS.visible=sunG.visible=true;const a=ss(q+.6,q+1.2,t);sunS.scale.setScalar(Math.max(.01,a));sunG.scale.setScalar(1.2*a+.01);sunS.rotation.y=t*.3;sunS.position.set(-1.3,2.45,.3);sunG.position.copy(sunS.position);const ps=pix(-1.3,2.45,cx,cy,z,ly);txt('SOL',ps[0]+110,ps[1],44,{al:'left',col:YEL,a})}}}
if(n=='saida'){const q=at('Você sobe'),q2=at('38 minutos');const ph=mix(PI/2*1.08,PI,ss(0,q2-t0+.2,u));put(ph);z=mix(9.4,10,ss(0,d,u));
 panel('VELOCIDADE',fmt(8*Math.sin(ph),1)+' km/s',t<q2?LIM:YEL,ss(0,.3,u)*(t<q2-.1?1:0));
 if(t<q-.1)chip('FREANDO',MAG,ss(0,.3,u),230,'#fff');else if(t<q2-.1)chip('DEVAGARINHO...',BLU,ss(q-.1,q+.2,t),230,'#fff');
 else{chip('38 MINUTOS',YEL,ss(q2-.1,q2+.25,t));panel('CHEGOU','38 min',YEL,ss(q2-.1,q2+.3,t));ring.visible=true;const r=1+2*((t-q2)%1);ring.scale.setScalar(r);ring.material.opacity=1-((t-q2)%1)}}
if(n=='volta'){const q=at('Você cai'),q2=at('Ida e volta');const s=Math.max(0,t-q+.2);const ph=PI+PI*s/2.2;put(t<q-.2?PI:ph);
 const tr=Math.floor(s/2.2)+1;z=mix(10,9.5,ss(0,d,u));
 if(t<q-.1)chip('E SE NINGUÉM SEGURAR?',BLU,ss(0,.3,u),230,'#fff');else if(t<q2-.1)chip('VOLTA TUDO',LIM,ss(q-.1,q+.2,t));else chip('PRA SEMPRE ∞',YEL,ss(q2-.1,q2+.25,t));
 panel('VIAGENS',t<q-.1?'1':String(tr+1),LIM,ss(.2,.6,u))}
if(n=='fim'){const s=t-ini('fim');put(PI*(1+s/2.2));z=10;
 const k=bk(u/.5);c2.save();c2.translate(540,270);c2.scale(k,k);pill(-460,-115,920,230,'rgba(6,8,22,.86)');txt('QUANTAS VIAGENS',0,-42,68,{col:'#fff',st:0});txt('VOCÊ AGUENTARIA?',0,48,72,{col:LIM,st:0});c2.restore();
 panel('COMENTA','O NÚMERO',LIM,ss(.5,1,u))}
return {S,z,cx,cy,ly};}
