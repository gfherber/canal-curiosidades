// 026 - Uma historia so: a nave DART bateu no asteroide Dimorphos de proposito (2022) e encurtou a volta dele em 32 min; em 2026 a Hera viu a cratera.
// Paleta: ciano, rosa-choque, laranja e verde-limao; fundos petroleo, magenta escuro e roxo.
// Faixa no topo (video todo): barra da nave indo ate o alvo; depois da batida, relogio da volta de Dimorphos (11h55 -> 11h23).
// Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,n3,fb,glow,mk,std,M,c2,txt,pill,cam} from './lib.js';
const PI=Math.PI;
const scr=(v,cx,cy,z,ly)=>{cam.position.set(cx,cy,z);cam.lookAt(0,ly,0);cam.updateMatrixWorld();const p=v.clone().project(cam);return [(p.x+1)*540,(1-p.y)*960]};
const box=(w,lbl,val,col,a,y=1395)=>{if(a<=0)return;pill(540-w/2,y,w,110,'rgba(10,8,24,.86)',a);txt(lbl,540-w/2+40,y+55,34,{al:'left',st:0,w:800,col:'#e9e6f4',a});txt(val,540+w/2-40,y+57,56,{al:'right',st:0,col,a})};
const chip=(s,col,a,y=1450)=>{if(a<=0)return;c2.font='900 46px Montserrat';const w=c2.measureText(s).width+90;pill(540-w/2,y-45,w,90,'rgba(10,8,24,.86)',a);txt(s,540,y,46,{st:0,col,a})};
const lit=(S,col,i,pos,amb='#403060',ai=.4)=>{const l=new X.DirectionalLight(col,i);l.position.set(...pos);S.add(l,new X.AmbientLight(amb,ai));return l};
const C={ci:'#5ef2e0',rs:'#ff5fa2',lj:'#ff8a3d',lm:'#c6f25e',br:'#f4f1ff'};
const mira=(a,col=C.ci,nm='CÂMERA DA NAVE')=>{if(a<=0)return;c2.globalAlpha=a;c2.strokeStyle=col;c2.lineWidth=8;const L=90,x0=150,y0=440,x1=930,y1=1130;
 [[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]].forEach(([x,y,sx,sy])=>{c2.beginPath();c2.moveTo(x+sx*L,y);c2.lineTo(x,y);c2.lineTo(x,y+sy*L);c2.stroke()});
 c2.fillStyle=C.rs;c2.beginPath();c2.arc(190,480,12,0,7);c2.fill();c2.globalAlpha=1;txt(nm,215,482,30,{al:'left',st:0,col:'#ffffff',a})};

// ---------- pedras ----------
function pedra(r,sq,seed,col,ridge=0,cr=0){const g=new X.IcosahedronGeometry(r,5),P=g.attributes.position,CC=new Float32Array(P.count*3),b=new X.Color(col);
 for(let i=0;i<P.count;i++){const x=P.getX(i)/r,y=P.getY(i)/r,z=P.getZ(i)/r;let k=1+.28*(fb(x*1.6+seed,y*1.6,z*1.6,4)-.5)+.08*(n3(x*6+seed,y*6,z*6)-.5);k+=ridge*Math.exp(-y*y*30);let sh=1;
  if(cr){const a=Math.acos(cl(z,-1,1))/cr;if(a<1){k-=.32*(1-a*a);sh=.22+.4*a*a}else if(a<1.3){k+=.07*(1-Math.abs(a-1.12)/.18);sh=1.25}}
  P.setXYZ(i,x*r*k,y*r*k*sq,z*r*k);CC[i*3]=b.r*sh;CC[i*3+1]=b.g*sh;CC[i*3+2]=b.b*sh}
 g.setAttribute('color',new X.BufferAttribute(CC,3));g.computeVertexNormals();return M(g,std('#ffffff',{flatShading:true,roughness:.95,vertexColors:true}))}
function rochas(G,r,N,col,sq=1,fora=0){const gI=new X.IcosahedronGeometry(1,0);for(let i=0;i<N;i++){const th=rnd()*2*PI,ph=Math.acos(2*rnd()-1),s=r*(.05+.1*rnd()*rnd());if(fora&&Math.sin(ph)*Math.sin(th)>fora)continue;
 const m=M(gI,std(col,{flatShading:true,roughness:.9}),r*.93*Math.sin(ph)*Math.cos(th),r*.93*Math.cos(ph)*sq,r*.93*Math.sin(ph)*Math.sin(th));m.scale.set(s,s*.8,s);m.rotation.set(rnd()*6,rnd()*6,0);G.add(m)}}
function nave(painel='#1e3a8a',corpo='#d9dde6',lado=.9){const G=new X.Group();const b=M(new X.BoxGeometry(.2,.2,.24),std(corpo,{metalness:.5,roughness:.35}));G.add(b);
 [-1,1].forEach(s=>{const p=M(new X.BoxGeometry(lado,.012,.2),std(painel,{metalness:.3,roughness:.3,emissive:painel,emissiveIntensity:.35}),s*(.1+lado/2),0,0);G.add(p)});
 const an=M(new X.CylinderGeometry(.07,.07,.02,24),std('#f4f4f4'),0,.12,0);G.add(an);const gl=glow(C.ci,.35,.8);gl.position.z=-.16;G.add(gl);return G}

// ---------- sistema Didymos + Dimorphos ----------
const sA=mk('rgba(20,90,100,.5)','rgba(120,30,90,.45)',0);lit(sA,'#fff3e0',3,[-5,3,4]);
const sys=new X.Group();sA.add(sys);
const didy=pedra(.8,.82,1.3,'#8a7f74',.12);sys.add(didy);
const dimo=new X.Group();dimo.add(pedra(.2,.8,7.1,'#9c8f80'));sys.add(dimo);
const orb=(r,col,op)=>{const pts=[];for(let i=0;i<=200;i++){const a=i/200*2*PI;pts.push(new X.Vector3(Math.cos(a)*r,0,Math.sin(a)*r))}
 const l=new X.LineLoop(new X.BufferGeometry().setFromPoints(pts),new X.LineDashedMaterial({color:col,dashSize:.08,gapSize:.06,transparent:true,opacity:op}));l.computeLineDistances();return l};
const oA=orb(2,C.ci,.6);sys.add(oA);
const dartA=nave();dartA.scale.setScalar(.5);sA.add(dartA);

// ---------- viagem ----------
const sV=mk('rgba(70,20,110,.55)','rgba(10,70,100,.5)',0);lit(sV,'#ffffff',3,[-3,4,5],'#503080',.55);
const dartV=nave();sV.add(dartV);
const riscos=[...Array(120)].map(()=>{const g=glow(rnd()<.5?'#cfe8ff':'#ffd0ea',.05+rnd()*.06,.8);g.x0=(rnd()-.5)*8;g.y0=(rnd()-.5)*12;g.z0=-2-rnd()*10;g.v=.6+rnd()*.8;sV.add(g);return g});

// ---------- Dimorphos de perto (camera, batida, Hera) ----------
const sC=mk('rgba(110,30,60,.5)','rgba(30,30,100,.5)',0);lit(sC,'#fff0e0',3.2,[-3,3,4],'#604070',.45);
const big=new X.Group();big.add(pedra(1,.78,7.1,'#9c8f80'));rochas(big,1,110,'#7d7266',.78);sC.add(big);
const bigH=new X.Group();bigH.add(pedra(1,.78,7.1,'#9c8f80',0,.6));rochas(bigH,1,110,'#7d7266',.78,.7);sC.add(bigH);const crat={};
const flash=glow('#fff6d8',3,0);flash.position.set(0,0,1.1);sC.add(flash);
const ej=[...Array(220)].map(()=>{const g=glow(rnd()<.6?'#ffd9a8':'#f4f1ff',.05+rnd()*.09,0);const a=rnd()*2*PI,s=rnd()*.9;g.d=new X.Vector3(Math.cos(a)*s,Math.sin(a)*s,1).normalize();g.v=1.2+rnd()*2.2;g.scale.multiplyScalar(.7);sC.add(g);return g});
const dartC=nave();dartC.scale.setScalar(.35);sC.add(dartC);
const hera=nave('#24408f','#e8b64c',.55);hera.scale.setScalar(.45);sC.add(hera);

// ---------- cauda ----------
const sT=mk('rgba(20,40,90,.5)','rgba(110,30,80,.45)',0);lit(sT,'#fff',2,[-4,3,4]);
const nucleo=glow('#fff3dc',.5,1);nucleo.position.set(-1.2,-.3,0);sT.add(nucleo);
const cauda=[...Array(260)].map(()=>{const g=glow(rnd()<.5?'#ffb98a':'#ff8fc3',.05+rnd()*.12,0);g.f=rnd();g.w=(rnd()-.5);sT.add(g);return g});

// ---------- resultado: orbitas vistas de cima ----------
const sR=mk('rgba(10,70,80,.5)','rgba(80,30,110,.5)',0);lit(sR,'#fff3e0',3,[-3,5,4]);
const sysR=new X.Group();sR.add(sysR);const didyR=pedra(.55,.82,1.3,'#8a7f74',.12);sysR.add(didyR);
const dimoR=new X.Group();dimoR.add(pedra(.15,.8,7.1,'#9c8f80'));sysR.add(dimoR);
const oVelha=orb(1.55,'#9aa0b4',.7),oNova=orb(1.32,C.lm,.95);sysR.add(oVelha,oNova);

// ---------- faixa: nave a caminho / relogio da volta ----------
function faixa(t,ti,tr){pill(110,130,860,80,'rgba(10,8,24,.8)');
 if(t<ti){const f=cl(t/ti);txt('DART → DIMORPHOS',150,170,28,{al:'left',st:0,col:'#e9e6f4'});
  c2.fillStyle='rgba(255,255,255,.18)';c2.fillRect(520,164,380,12);c2.fillStyle=C.ci;c2.fillRect(520,164,380*f,12);c2.beginPath();c2.arc(520+380*f,170,14,0,7);c2.fill();c2.fillStyle=C.rs;c2.beginPath();c2.arc(912,170,11,0,7);c2.fill()}
 else{const a=t*1.6;c2.strokeStyle='rgba(255,255,255,.35)';c2.lineWidth=3;c2.beginPath();c2.arc(170,170,24,0,7);c2.stroke();c2.fillStyle='#b9a995';c2.beginPath();c2.arc(170,170,8,0,7);c2.fill();
  c2.fillStyle=C.lm;c2.beginPath();c2.arc(170+24*Math.cos(a),170+24*Math.sin(a),7,0,7);c2.fill();
  txt('1 VOLTA DE DIMORPHOS',215,170,28,{al:'left',st:0,col:'#e9e6f4'});const nv=t>=tr;txt(nv?'11h23':'11h55',935,172,40,{al:'right',st:0,col:nv?C.lm:'#ffffff'})}}

const fz=(i,x0,v,span)=>((x0+i*v+span/2)%span+span)%span-span/2;
export default function quadro({n,t,t0,t1,u,d,at,ini,T}){let S,z=10,cx=0,cy=0,ly=0;
const ti=ini('impacto')+.8;let tr=1e9;try{tr=at('11h23')}catch(e){}
// sistema padrao
sys.position.set(0,.5,0);sys.rotation.set(.38,0,.1);sys.scale.setScalar(1);didy.rotation.y=t*.35;
const ang=t*.55;dimo.position.set(Math.cos(ang)*2,0,Math.sin(ang)*2);dimo.rotation.y=t*.4;oA.material.opacity=.45;dartA.visible=false;
if(n=='hook'){S=sA;const dp=at('De propósito'),ed=at('E deu pra');
 sys.position.set(.2,.7,0);dartA.visible=true;const f=ss(0,d+.5,u);dartA.position.set(mix(-1.9,-.4,f),mix(-1.6,.1,f),mix(2.5,1.2,f));dartA.rotation.set(.3,.6+t*.1,-.2);
 z=mix(9.5,8.6,ss(0,d,u));cy=.6;ly=.5;
 const k=bk(.6+u/.8);c2.save();c2.translate(540,560);c2.scale(k,k);txt('UMA NAVE CONTRA',0,-45,74,{col:'#ffffff'});txt('UM ASTEROIDE',0,45,80,{col:C.rs});c2.restore();
 if(t<ed)chip('DE PROPÓSITO',C.lj,ss(dp,dp+.3,t));else chip('QUANTO ELE SAIU DO CAMINHO?',C.ci,ss(ed,ed+.4,t))}
if(n=='alvo'){S=sA;const uv=at('Uma volta levava'),nd=at('Nenhum dos dois');{const a2=-PI/2+.12+u*.06;dimo.position.set(Math.cos(a2)*2,0,Math.sin(a2)*2)}
 const f=ss(uv-.3,uv+1,t);z=mix(8,8.8,f);cy=mix(.7,2.6,f);ly=.5;oA.material.opacity=mix(.3,1,f);
 const [x,y]=scr(sys.localToWorld(dimo.position.clone()),cx,cy,z,ly);
 if(t<uv){const a=ss(t0+.5,t0+.9,t)*(1-ss(uv-.3,uv,t));c2.globalAlpha=a;c2.strokeStyle=C.rs;c2.lineWidth=6;c2.beginPath();c2.arc(x,y,60,0,7);c2.stroke();c2.globalAlpha=1;
  txt('DIMORPHOS',Math.min(x,850),y-100,40,{col:C.rs,a});const [x2,y2]=scr(sys.localToWorld(new X.Vector3(0,.8,0)),cx,cy,z,ly);txt('DIDYMOS',x2-150,y2-10,34,{col:'#e9e6f4',a:a*ss(t0+1.6,t0+2,t)});
  box(620,'TAMANHO','~160 m',C.rs,a)}
 else if(t<nd)box(640,'1 VOLTA','11h55',C.ci,ss(uv+.3,uv+.7,t));
 else chip('SEM RISCO PRA TERRA',C.lm,ss(nd,nd+.4,t))}
if(n=='viagem'){S=sV;const nf=at('No fim mirou'),ec=at('E a câmera');
 if(t<ec){const sp=t<nf?1:2.6;riscos.forEach(g=>{const zz=((g.z0+t*g.v*sp*3+12)%12+12)%12-10;g.position.set(g.x0,g.y0,zz);g.scale.set(.06,.06+(sp-1)*.25,1)});
  dartV.position.set(0,.6+.08*Math.sin(t*1.5),0);dartV.rotation.set(.35+.05*Math.sin(t),mix(-.5,.2,ss(t0,nf,t))+t*.05,.1*Math.sin(t*.7));
  z=mix(4.2,3.4,ss(t0,ec,t));cy=.9;ly=.5;
  if(t<nf)box(620,'VIAGEM','10 meses',C.ci,ss(t0+.4,t0+.8,t)*(1-ss(nf-.3,nf,t)));
  else{box(760,'VELOCIDADE','22 mil km/h',C.lj,ss(nf+.3,nf+.7,t)*(1-ss(ec-.3,ec,t)));chip('MIRA SOZINHA, SEM PILOTO',C.ci,ss(nf+1.2,nf+1.6,t)*(1-ss(ec-.3,ec,t)),560)}}
 else{S=sC;flash.material.opacity=0;ej.forEach(g=>g.material.opacity=0);dartC.visible=false;hera.visible=false;
  big.rotation.set(.2,t*.05,0);big.position.set(0,0,0);const f=ss(ec,t1,t);z=mix(6.5,2.6,f);cy=mix(.3,.1,f);ly=0;
  mira(ss(ec,ec+.3,t));chip('PEDRA PRA TODO LADO',C.rs,ss(ec+.8,ec+1.2,t),1450)}}
if(n=='impacto'){S=sC;const nb=at('a nave bateu'),oa=at('O asteroide ganhou');hera.visible=false;
 if(t<oa){big.rotation.set(.2,.6,0);big.position.set(0,0,0);const q=ss(t0,nb,t);dartC.visible=t<nb;dartC.position.set(mix(1.6,0,q),mix(1.8,0,q),mix(4,1.05,q));dartC.rotation.set(.3,t,.2);
  const e=t-nb;flash.material.opacity=e>0?Math.max(0,1-e/.7):0;flash.scale.setScalar(2+e*4);
  ej.forEach(g=>{if(e<=0){g.material.opacity=0;return}const s=Math.min(e,2)*g.v*.9;g.position.set(g.d.x*s,g.d.y*s,1+g.d.z*s);g.material.opacity=.95*(1-ss(1.2,2.4,e))});
  const sh=e>0&&e<.5?.05*Math.sin(t*70)*(1-e/.5):0;z=4.6;cx=sh;cy=.4;ly=.1;
  chip('26 DE SETEMBRO DE 2022',C.lj,ss(t0+.3,t0+.7,t)*(1-ss(nb-.2,nb,t)));if(e>0)chip('BUM!',C.rs,ss(nb,nb+.2,t),1450)}
 else{S=sT;const e=t-oa;cauda.forEach(g=>{const L=ss(0,2.5,e)*6.5*g.f;g.position.set(-1.2+L*.62,-.3+L*.76+g.w*(.08+.35*g.f),0);g.material.opacity=.85*(1-g.f*.5)*ss(0,.3,e)});
  z=mix(9,9.6,ss(oa,t1,t));cy=1.2;ly=1.2;box(760,'CAUDA DE POEIRA','+10 mil km',C.lj,ss(oa+.4,oa+.8,t))}}
bigH.visible=n=='hera';big.visible=n!='hera';
if(n=='resultado'){S=sR;const on=at('11h23'),tm=at('32 minutos a menos'),an=at('A NASA esperava');
 sysR.position.set(0,.9,0);sysR.rotation.set(1.05,0,0);didyR.rotation.y=t*.35;const aR=t*.7;const nv=ss(on-.2,on+.6,t);const rr=mix(1.55,1.32,nv);
 dimoR.position.set(Math.cos(aR)*rr,0,Math.sin(aR)*rr);oVelha.material.opacity=mix(.8,.35,nv);oNova.material.opacity=nv;
 z=mix(8.2,7.6,ss(t0,t1,t));cy=.6;ly=.55;
 if(t<on){box(640,'ANTES','11h55','#ffffff',ss(t0+.8,t0+1.2,t)*(1-ss(on-.2,on,t)));chip('CRONOMETRANDO...',C.ci,ss(t0+.3,t0+.7,t)*(1-ss(on-.2,on,t)),560)}
 else if(t<tm)box(640,'DEPOIS','11h23',C.lm,ss(on,on+.4,t));
 else if(t<an){const k=bk((t-tm)/.5);c2.save();c2.translate(540,560);c2.scale(k,k);txt('−32 MIN',0,0,140,{col:C.lm});c2.restore();box(640,'DEPOIS','11h23',C.lm,1)}
 else{txt('−32 MIN',540,560,140,{col:C.lm});box(720,'A NASA ESPERAVA','~10 min',C.lj,ss(an,an+.4,t))}
 txt('ÓRBITAS FORA DE ESCALA',540,1150,24,{st:0,w:700,col:'rgba(233,230,244,.7)',a:ss(on,on+.4,t)})}
if(n=='hera'){S=sC;const e6=at('Em 2026'),ef=at('E fotografou');dartC.visible=false;flash.material.opacity=0;ej.forEach(g=>g.material.opacity=0);
 bigH.rotation.set(-.05,mix(-1.3,0,ss(t0,ef+1,t)),0);bigH.position.set(0,.35,0);hera.visible=t<ef+.3;const q=ss(t0,ef,t);hera.position.set(mix(.95,.3,q),mix(1.6,1.15,q),mix(1.2,2,q));hera.rotation.set(.3,-.8+t*.2,.1);
 const f=ss(ef,t1-.3,t);z=mix(5.6,3.5,f);cy=mix(.9,.4,f);ly=mix(.4,0,f);
 if(t<e6)chip('A HISTÓRIA NÃO ACABOU',C.ci,ss(t0+.3,t0+.7,t)*(1-ss(e6-.2,e6,t)));
 else if(t<ef)box(720,'2026','SONDA HERA','#e8b64c',ss(e6+.2,e6+.6,t));
 else{mira(ss(ef,ef+.3,t),'#e8b64c','CÂMERA DA HERA');chip('A CRATERA DA BATIDA',C.rs,ss(ef+.8,ef+1.2,t))}}
if(n=='fim'){S=sA;sys.position.set(0,2.05,0);sys.scale.setScalar(.55);oA.material.opacity=.7;z=10;cy=0;ly=0;
 [['2022','A NAVE BATE',C.rs],['−32 MIN','NA VOLTA DA PEDRA',C.lm],['2026','HERA VÊ A CRATERA','#e8b64c']].forEach(([a,b,col],j)=>{if(u<j*.12)return;const k=bk((u-j*.12)/.35),y=820+j*118;c2.save();c2.translate(540,y);c2.scale(k,k);pill(-400,-50,800,100,'rgba(10,8,24,.86)');txt(a,-360,3,44,{al:'left',st:0,col});txt(b,370,3,36,{al:'right',st:0,w:800});c2.restore()});
 const eb=at('Tem mais histórias');chip('DOSSIÊ DO UNIVERSO · NO PERFIL','#ffe08a',ss(eb,eb+.3,t))}
faixa(t,ti,tr);
return {S,z,cx,cy,ly};}
