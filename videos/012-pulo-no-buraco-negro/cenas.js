// 012 - E se: pular num buraco negro. Buraco negro 3D com disco de acrescao; "voce" e uma capsula branca e ciano.
// Paleta: laranja-brasa, coral, ciano, violeta e creme. Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,glow,mk,std,M,c2,txt,pill} from './lib.js';
const CO={laranja:'#ff9f1c',coral:'#ff5e5b',ciano:'#4cd7f0',violeta:'#9b5de5',creme:'#ffe8c2',verm:'#ff3b3b'};
const OY=1.0; // centro dos objetos 3D
const P2=(p,z=10)=>{const k=10/(z-p.z);return [540+p.x*263.7*k,960-(p.y-.5)*263.7*k]};
// ---------- textura do disco ----------
function discTex(c0,c1,c2b){const c=document.createElement('canvas');c.width=c.height=512;const q=c.getContext('2d');
 const g=q.createRadialGradient(256,256,0,256,256,256);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.42,'rgba(0,0,0,0)');g.addColorStop(.46,c0);g.addColorStop(.6,c1);g.addColorStop(.85,c2b);g.addColorStop(1,'rgba(0,0,0,0)');
 q.fillStyle=g;q.fillRect(0,0,512,512);q.globalCompositeOperation='lighter';
 for(let i=0;i<260;i++){const r=120+rnd()*125,a=rnd()*6.283,l=.2+rnd()*.9;q.strokeStyle=`rgba(255,${180+Math.floor(rnd()*70)},${120+Math.floor(rnd()*100)},${.05+rnd()*.12})`;q.lineWidth=1+rnd()*3;q.beginPath();q.arc(256,256,r,a,a+l);q.stroke()}
 q.globalCompositeOperation='destination-in';const m=q.createRadialGradient(256,256,0,256,256,256);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(.44,'rgba(0,0,0,0)');m.addColorStop(.48,'#000');m.addColorStop(.9,'#000');m.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=m;q.fillRect(0,0,512,512);
 const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;return t}
const tDq=discTex('#fff6dc','#ffab3d','rgba(200,40,60,.7)'), tDf=discTex('#e8fbff','#5ad1ff','rgba(120,60,230,.7)');
// buraco negro: esfera preta + disco + anel de foton + brilho atras
function bh(r,tD,cor,tilt=1.25){const G=new X.Group();
 const core=M(new X.SphereGeometry(r,64,48),new X.MeshBasicMaterial({color:'#000000'}));
 const back=glow(cor,r*6.5,.55);back.position.z=-r*1.5;const ring=glow('#ffffff',r*2.5,.5);ring.position.z=-r*.3;
 const dk=new X.Group();dk.rotation.x=tilt;const disk=M(new X.PlaneGeometry(r*7,r*7),new X.MeshBasicMaterial({map:tD,transparent:true,blending:X.AdditiveBlending,depthWrite:false,side:X.DoubleSide,toneMapped:false}));dk.add(disk);
 // arco de cima (luz do disco de tras dobrada pela gravidade)
 const arc=M(new X.TorusGeometry(r*1.32,r*.09,8,120,Math.PI),new X.MeshBasicMaterial({color:cor,transparent:true,opacity:.75,blending:X.AdditiveBlending,depthWrite:false,toneMapped:false}));arc.position.z=-r*.2;
 const hz=M(new X.TorusGeometry(r*1.04,r*.035,8,160),new X.MeshBasicMaterial({color:CO.ciano,transparent:true,opacity:0,toneMapped:false}));
 G.add(back,ring,arc,core,dk,hz);G.disk=disk;G.hz=hz;G.r=r;G.back=back;return G}
// capsula "voce"
function cap(){const G=new X.Group();const body=new X.Group();
 body.add(M(new X.CapsuleGeometry(.07,.16,8,20),std('#f4f7ff',{roughness:.3,emissive:'#8fdcff',emissiveIntensity:.35})),M(new X.SphereGeometry(.045,20,14),std('#123a55',{roughness:.1,metalness:.6,emissive:'#4cd7f0',emissiveIntensity:.6}),0,.1,.05));
 const g=glow(CO.ciano,.55,.6);G.add(g,body);G.body=body;G.g=g;return G}
// raios de luz (pontos que caem)
const beams=(S,n,col)=>[...Array(n)].map((_,i)=>{const k=glow(col,.22,.9);k.a=i/n*6.283+rnd()*.3;k.f=rnd();S.add(k);return k});
// ---------- gancho ----------
const sH=mk('rgba(120,40,20,.55)','rgba(40,20,90,.5)',2.4);
const bH=bh(.62,tDq,'#ff8a2a');bH.position.set(0,OY-.05,0);sH.add(bH);const cH=cap();sH.add(cH);
const bHs=bh(.22,tDq,'#ff8a2a');bHs.position.set(-1.05,OY+.1,0);sH.add(bHs);const bHb=bh(.62,tDf,'#5ab8ff');bHb.position.set(.85,OY+.1,0);sH.add(bHb);
// ---------- borda ----------
const sB=mk('rgba(20,60,110,.55)','rgba(110,30,60,.5)',2.4);
const bB=bh(.75,tDq,'#ff8a2a',1.32);bB.position.set(0,OY,0);sB.add(bB);const lB=beams(sB,14,'#fff4d6');
// ---------- pequeno ----------
const sP=mk('rgba(130,30,40,.6)','rgba(90,40,10,.5)',2.6);
const bP=bh(.3,tDq,'#ff7a2a',1.2);bP.position.set(0,OY-.35,0);sP.add(bP);const cP=cap();sP.add(cP);
// ---------- gigante ----------
const sG=mk('rgba(30,40,130,.6)','rgba(70,20,110,.5)',2.6);
const bG=bh(1.15,tDf,'#5ab8ff',1.3);bG.position.set(0,OY,0);sG.add(bG);
const sunG=new X.Group();sunG.add(M(new X.SphereGeometry(.07,24,16),new X.MeshBasicMaterial({color:'#ffe08a',toneMapped:false})),glow('#ffb347',.4,.9));sG.add(sunG);
// ---------- dentro ----------
const sD=mk('rgba(40,30,120,.55)','rgba(120,20,60,.5)',2.6);
const bD=bh(1.1,tDf,'#5ab8ff',1.38);bD.position.set(0,OY,-0.2);sD.add(bD);const cD=cap();sD.add(cD);
const sDi=mk('rgba(110,0,25,.65)','rgba(50,0,80,.55)',2.6);sDi.st.visible=false;const cDi=cap();sDi.add(cDi);
const inner=[...Array(46)].map((_,i)=>{const k=glow(i%2?'#ff3b3b':'#9b5de5',.18+rnd()*.3,.5);k.p=[(rnd()-.5)*4,OY+(rnd()-.5)*4,-1-rnd()*2];k.v=.3+rnd()*.6;k.ph=rnd();sDi.add(k);return k});
// ---------- fora ----------
const sF=mk('rgba(20,70,90,.55)','rgba(80,20,40,.5)',2.6);
const bF=bh(.8,tDq,'#ff8a2a',1.3);bF.position.set(-.15,OY+.1,0);sF.add(bF);const cF=cap();sF.add(cF);
// ---------- fim ----------
const sE=mk('rgba(110,40,20,.5)','rgba(30,40,120,.55)',2.4);
const bE1=bh(.28,tDq,'#ff8a2a',1.25);bE1.position.set(-.95,OY+.15,0);sE.add(bE1);const bE2=bh(.62,tDf,'#5ab8ff',1.25);bE2.position.set(.8,OY+.15,0);sE.add(bE2);
// ---------- 2D ----------
const chip=(s,col,a=1,y=200)=>{if(a<=0)return;c2.save();c2.font='900 54px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(54,54*780/tw),w=tw*fz/54+80;pill(540-w/2,y-44,w,88,col,a);txt(s,540,y+2,fz,{st:0,col:'#0a0a12',a})};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(150,1395,780,140,'rgba(8,6,16,.88)',a);c2.save();c2.font='800 30px Montserrat';const lw=c2.measureText(lab).width;c2.font='900 60px Montserrat';const vw=c2.measureText(val).width;c2.restore();const fz=Math.min(60,60*(885-195-lw-40)/vw);txt(lab,195,1466,30,{al:'left',st:0,w:800,col:'#e6dcf5',a});txt(val,885,1468,fz,{al:'right',st:0,col,a})};
const tag=(s,p,col,a,dy=-70,z=10)=>{if(a<=0)return;const [x,y]=P2(p,z);c2.save();c2.font='900 32px Montserrat';const w=c2.measureText(s).width+44;c2.restore();const xx=cl(x,60+w/2,940-w/2);pill(xx-w/2,y+dy-28,w,56,'rgba(8,6,16,.85)',a);txt(s,xx,y+dy+1,32,{col,st:0,a})};
function arrow(x,y,len,col,a){if(a<=0||len<4)return;c2.save();c2.globalAlpha=a;c2.strokeStyle=col;c2.fillStyle=col;c2.lineWidth=12;c2.lineCap='round';c2.beginPath();c2.moveTo(x,y);c2.lineTo(x,y+len-18);c2.stroke();c2.beginPath();c2.moveTo(x-22,y+len-26);c2.lineTo(x+22,y+len-26);c2.lineTo(x,y+len+6);c2.closePath();c2.fill();c2.restore()}
const W=new X.Vector3();
const spin=(b,t,v=.25)=>{b.disk.rotation.z=-t*v};
// capsula esticada: s=0 normal, s=1 macarrao. dir = rotacao no plano da tela (0 = em pe)
const stretch=(c,s,rz=0)=>{c.body.rotation.z=rz;c.body.scale.set(1/(1+2.5*s),1+5*s,1/(1+2.5*s));c.g.scale.setScalar(.55*(1+s))};
export default function quadro({n,t,t0,t1,u,d,at}){let S,z=10,cx=0,cy=.5,ly=.5;
if(n=='hook'){S=sH;const q=at('O jeito que você acaba'),q2=at('o tamanho dele');spin(bH,t);spin(bHs,t,.4);spin(bHb,t);
 const one=t<q2-.1;bH.visible=cH.visible=one;bHs.visible=bHb.visible=!one;
 const f=cl(u/(q2-t0)),y=mix(OY+2.0,OY+.75,ss(0,1,f));cH.position.set(.35*Math.sin(u*1.3)*(1-f),y,.4);cH.body.rotation.z=u*1.6;stretch(cH,0,u*1.6);
 z=one?mix(11.5,10,ss(0,q,t)):mix(10.4,10,ss(q2,q2+2,t));
 chip(one?'E SE VOCÊ PULASSE?':'DEPENDE DO TAMANHO',one?CO.laranja:CO.ciano,ss(.05,.35,u));
 if(one){cH.getWorldPosition(W);tag('VOCÊ',W,CO.ciano,ss(.3,.7,u),-62,z)}
 else{bHs.getWorldPosition(W);tag('PEQUENO',W,CO.laranja,ss(q2,q2+.4,t),-120,z);bHb.getWorldPosition(W);tag('GIGANTE',W,'#9fd8ff',ss(q2+.2,q2+.6,t),-215,z)}}
if(n=='borda'){S=sB;const q=at('horizonte de eventos'),q1=at('Passou dali'),q2=at('Nem a luz');spin(bB,t);z=mix(10.6,9.6,ss(0,d,u));
 bB.hz.material.opacity=.9*ss(q-.4,q+.2,t)*(.75+.25*Math.sin(t*6));
 lB.forEach(k=>{const f=(k.f+(t-q1)*.45)%1,r=mix(2.4,.78,f);k.visible=t>q1-.2;k.position.set(bB.position.x+r*Math.cos(k.a),bB.position.y+r*Math.sin(k.a)*1.25,.5);k.material.opacity=.95*ss(0,.12,f)*(1-ss(.85,1,f))});
 chip('A BORDA',CO.ciano,ss(0,.3,u));W.set(0,OY+.8,0);tag('HORIZONTE DE EVENTOS',W,CO.ciano,ss(q,q+.4,t),-95,z);
 if(t>=q2-.05)panel('NEM A LUZ','NÃO ESCAPA',CO.creme,ss(q2,q2+.3,t));else panel('PASSOU DA BORDA','SEM VOLTA',CO.coral,ss(q1,q1+.3,t))}
if(n=='pequeno'){S=sP;const q=at('puxa seus pés'),q1=at('esticado feito macarrão'),q2=at('espaguetificação');spin(bP,t,.5);z=mix(9.6,9.2,ss(0,d,u));
 const f=ss(0,1,u/d),y=mix(OY+1.75,OY+.95,f);cP.position.set(0,y,.3);const s=ss(q1-.3,q1+2.4,t);stretch(cP,s*.9,0);
 chip('BURACO NEGRO PEQUENO',CO.laranja,ss(0,.3,u));bP.getWorldPosition(W);tag('MASSA DE ALGUMAS ESTRELAS',W,CO.laranja,ss(.4,.8,u)*(1-ss(q-.2,q+.2,t)),70,z);
 const [px,py]=P2(cP.position,z),aA=ss(q,q+.4,t)*(1-ss(q2+.2,q2+.6,t));arrow(px+90,py-150-60*s,60,'#ffd6a5',aA);arrow(px+90,py+40+60*s,150+60*s,CO.coral,aA);
 if(aA>0){txt('CABEÇA',px+150,py-120-60*s,28,{al:'left',col:'#ffd6a5',a:aA});txt('PÉS',px+150,py+110+60*s,28,{al:'left',col:CO.coral,a:aA})}
 if(t>=q2-.05)panel('O NOME','ESPAGUETIFICAÇÃO',CO.laranja,ss(q2,q2+.3,t));else if(t>=q1-.05)panel('ANTES DA BORDA','ESTICADO',CO.coral,ss(q1,q1+.3,t))}
if(n=='gigante'){S=sG;const q=at('centro da nossa galáxia'),q1=at('4 milhões'),q2=at('25 milhões de km');spin(bG,t,.18);z=mix(10.8,10,ss(0,d,u));
 bG.hz.material.opacity=.85*ss(q2,q2+.4,t);sunG.visible=t>q2+.3;sunG.position.set(1.45,OY+1.45,0);sunG.scale.setScalar(ss(q2+.3,q2+.8,t));
 chip('O GIGANTE DA GALÁXIA','#9fd8ff',ss(0,.3,u));
 if(t>q2){const a=ss(q2,q2+.4,t),[x1,yy]=P2(new X.Vector3(-1.2,OY,0),z),[x2]=P2(new X.Vector3(1.2,OY,0),z);c2.save();c2.globalAlpha=a;c2.strokeStyle=CO.ciano;c2.lineWidth=6;c2.setLineDash([18,12]);c2.beginPath();c2.moveTo(x1,yy-420);c2.lineTo(x2,yy-420);c2.stroke();c2.setLineDash([]);
  [x1,x2].forEach(x=>{c2.beginPath();c2.moveTo(x,yy-450);c2.lineTo(x,yy-390);c2.stroke()});c2.restore();
  sunG.getWorldPosition(W);tag('SOL',W,'#ffe08a',ss(q2+.6,q2+1,t),-52,z)}
 if(t>=q2-.05)panel('LARGURA DA BORDA','25 MILHÕES DE KM',CO.ciano,ss(q2,q2+.3,t));else if(t>=q1-.05)panel('MASSA','4 MILHÕES DE SÓIS','#9fd8ff',ss(q1,q1+.3,t));
 else{bG.getWorldPosition(W);tag('CENTRO DA VIA LÁCTEA',W,'#9fd8ff',ss(q,q+.4,t),-430,z)}}
if(n=='dentro'){const q=at('3 horas'),q1=at('ainda inteiro'),q2=at('12,8 segundos');spin(bD,t,.18);
 const ins=t>q1+.5;S=ins?sDi:sD;
 const cnt=cl(12.8*(1-(t-q2)/Math.max(1,t1-q2-.3)),0,12.8),s=t>q2?ss(4,0,cnt):0;
 if(!ins){const f=ss(0,q1+.5,t);z=mix(10.2,6.5,ss(q1-.6,q1+.5,t));cD.position.set(0,mix(OY+2.0,OY+.85,f),mix(.6,1.2,f));stretch(cD,0,0);cD.body.rotation.y=t*.8;}
 else{z=mix(8.4,7.6,ss(q1+.5,t1,t));cDi.position.set(0,OY+.7-.1*s,0);stretch(cDi,s*.85,0);cDi.body.rotation.y=t*.8;
  inner.forEach(k=>{const f=(k.ph+(t)*k.v*.25)%1;k.position.set(k.p[0]*(1-f*.6),k.p[1]-f*1.2,k.p[2]);k.material.opacity=.6*ss(0,.15,f)*(1-ss(.85,1,f))})}
 chip(ins?'LÁ DENTRO':'A QUEDA',ins?CO.verm:'#9fd8ff',ss(0,.3,u));
 (ins?cDi:cD).getWorldPosition(W);tag(s>.3?'O ESTICÃO':(ins?'AINDA INTEIRO':'VOCÊ'),W,s>.3?CO.coral:CO.ciano,ss(.3,.7,u),-90-60*s,z);
 if(t>=q2-.05)panel('ATÉ O ESTICÃO',cnt.toFixed(1).replace('.',',')+' s',CO.coral,ss(q2,q2+.3,t));else panel('QUEDA ATÉ A BORDA','~3 HORAS','#9fd8ff',ss(q,q+.3,t))}
if(n=='fora'){S=sF;const q=at('lado de fora'),q1=at('cada vez mais lento'),q2=at('nunca termina de cair'),qc=at('congelado');spin(bF,t,.25);z=mix(10.2,9.6,ss(0,d,u));
 // aproxima da borda cada vez mais devagar
 const g=1-Math.exp(-Math.max(0,u)*.55),R=mix(2.0,.92,g),a=.95;cF.position.set(bF.position.x+R*Math.cos(a),bF.position.y+R*Math.sin(a),.4);cF.body.rotation.z=.3+1.2*(1-Math.exp(-u*.6));
 const red=ss(q1,qc+.5,t);cF.body.children[0].material.emissive.set(red>.5?'#ff3b3b':'#8fdcff');cF.body.children[0].material.emissiveIntensity=.35+.4*red;cF.g.material.color.set(red>.4?'#ff4d4d':CO.ciano);cF.g.material.opacity=.6*(1-.6*red);
 bF.hz.material.opacity=.6*ss(q1,q1+.5,t);
 chip('QUEM VÊ DE FORA',CO.creme,ss(0,.3,u));cF.getWorldPosition(W);tag(t>qc-.05?'CONGELADO?':'VOCÊ',W,t>qc-.05?CO.verm:CO.ciano,ss(.3,.7,u),-70,z);
 const tick=t<q1?1:Math.max(.02,Math.exp(-(t-q1)*.9));
 if(t>=q2-.05)panel('PRA QUEM VÊ DE FORA','NUNCA CHEGA',CO.verm,ss(q2,q2+.3,t));else panel('SEU RELÓGIO, VISTO DE FORA',tick<.05?'PARADO':`${Math.round(tick*100)}%`,tick<.05?CO.verm:CO.creme,ss(q1,q1+.3,t))}
if(n=='fim'){S=sE;const q=at('Comenta 1 ou 2');spin(bE1,t,.45);spin(bE2,t,.2);z=10;
 const k0=bk(u/.5);c2.save();c2.translate(540,200);c2.scale(k0,k0);pill(-400,-62,800,124,'rgba(8,6,16,.88)');txt('VOCÊ PULAVA EM QUAL?',0,2,50,{col:'#fff',st:0});c2.restore();
 bE1.getWorldPosition(W);tag('1 · PEQUENO',W,CO.laranja,ss(.3,.7,u),-150,z);bE2.getWorldPosition(W);tag('2 · GIGANTE',W,'#9fd8ff',ss(.6,1,u),-230,z);
 const p1=1+.06*Math.sin(t*4),p2=1+.06*Math.sin(t*4+3);bE1.scale.setScalar(p1);bE2.scale.setScalar(p2);
 panel('COMENTA','1 OU 2',CO.laranja,ss(q,q+.5,t))}
return {S,z,cx,cy,ly};}
