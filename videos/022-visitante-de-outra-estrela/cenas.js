// 022 - Uma historia so: 'Oumuamua, o primeiro visitante de outra estrela. Chegada, descoberta no Havai, forma, velocidade, empurrao misterioso, hipotese do hidrogenio e saida rumo a Pegaso.
// Paleta: cobre/ferrugem (objeto), ciano-gelo, magenta-nebulosa, ambar do Sol e verde-agua; fundos azul-noite, magenta-escuro, petroleo e indigo.
// Composicao nova: trilha da rota no topo (o ponto avanca do comeco ao fim), objeto comprido no centro, comparacoes lado a lado. Objetos criados uma vez no topo.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,planet,mk,std,M,c2,txt,pill} from './lib.js';
const CO={cu:'#ff9a5c',ic:'#7fe8ff',mg:'#ff6ad5',am:'#ffd166',aq:'#6dffc4',wh:'#f4f1ff',rd:'#ff5a5a'};
const OY=.9,PI=Math.PI;
const P2=(p,z=10)=>{const k=10/(z-p.z);return [540+p.x*263.7*k,960-(p.y-.5)*263.7*k]};
const W=new X.Vector3();
// ---------- o objeto: rocha comprida (10 x 1) ----------
const rR=ramp([[90,40,25],[150,70,40],[190,100,60],[120,55,35]]);
const tR=tex(512,(x,y,z)=>rR(fb(x*3,y*3,z*3,5)));
function rocha(){const g=new X.IcosahedronGeometry(1,4),P=g.attributes.position,v=new X.Vector3();
 for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const k=1+.18*(fb(v.x*2+3,v.y*2,v.z*2,4)-.5);v.multiplyScalar(k);P.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();
 const m=new X.Mesh(g,new X.MeshStandardMaterial({map:tR,color:'#ffb08a',roughness:.85,emissive:'#3a1206',emissiveIntensity:.3}));m.scale.set(1.5,.15,.17);const G=new X.Group();G.add(m);G.m=m;return G}
const trail=(S,col,n=26)=>[...Array(n)].map((_,i)=>{const k=glow(col,.5*(1-i/n)+.08,.5*(1-i/n));S.add(k);return k});
// ---------- gancho: chegando de outra estrela ----------
const sH=mk('rgba(40,60,150,.55)','rgba(150,40,120,.45)',3);
const starH=glow(CO.mg,3.2,.9);starH.position.set(-3.2,OY+2.6,-6);sH.add(starH);const starH2=glow('#fff',.8,1);starH2.position.copy(starH.position);sH.add(starH2);
const sunH=glow(CO.am,2.6,0);sunH.position.set(1.6,OY-1.3,-1);sH.add(sunH);
const oH=rocha();sH.add(oH);const trH=trail(sH,CO.cu);
const eyes=[...Array(6)].map((_,i)=>{const k=glow(CO.ic,.35,0);k.position.set(-1.6+i*.65,-1.1,1);sH.add(k);return k});
// ---------- descoberta: observatorio no Havai ----------
const sD=mk('rgba(30,50,120,.6)','rgba(20,80,110,.5)',2.6);
const hill=M(new X.SphereGeometry(6,48,24),std('#141a33',{roughness:1}),0,-6.6,-1);sD.add(hill);
const dome=new X.Group();dome.add(M(new X.CylinderGeometry(.5,.5,.45,32),std('#dfe6f5',{roughness:.4,metalness:.3})),M(new X.SphereGeometry(.5,32,16,0,2*PI,0,PI/2),std('#eef2fb',{roughness:.35,metalness:.4}),0,.22,0));
const slit=M(new X.BoxGeometry(.16,.5,.1),std('#0a0f20'),0,.42,.42);slit.rotation.x=-.5;dome.add(slit);dome.position.set(-.9,-.45,.5);sD.add(dome);
const beam=M(new X.CylinderGeometry(.02,.35,4.5,24,1,true),new X.MeshBasicMaterial({color:CO.ic,transparent:true,opacity:.18,side:X.DoubleSide,depthWrite:false,blending:X.AdditiveBlending}));sD.add(beam);
const oD=rocha();sD.add(oD);const trD=trail(sD,CO.cu,18);
const sunD=glow(CO.am,2,.8);sunD.position.set(-2.4,OY+2.3,-3);sD.add(sunD);
// ---------- forma: close do objeto ----------
const sF=mk('rgba(110,40,30,.55)','rgba(40,60,140,.5)',3.2);
const oF=rocha();oF.position.set(0,OY,0);sF.add(oF);
const ruler=new X.Group();ruler.add(M(new X.BoxGeometry(3,.03,.03),std(CO.ic,{emissive:CO.ic,emissiveIntensity:.8})));
[-1.5,1.5].forEach(x=>ruler.add(M(new X.BoxGeometry(.03,.22,.03),std(CO.ic,{emissive:CO.ic,emissiveIntensity:.8}),x,0,0)));ruler.position.set(0,OY-.75,0);sF.add(ruler);
const blocks=[...Array(10)].map((_,i)=>{const b=M(new X.BoxGeometry(.27,.27,.27),std(CO.aq,{emissive:CO.aq,emissiveIntensity:.35,transparent:true,opacity:.85}),-1.35+i*.3,OY+.75,0);sF.add(b);return b});
// ---------- velocidade: passagem pelo Sol ----------
const sV=mk('rgba(140,90,20,.5)','rgba(120,30,90,.45)',0);
const sunV=new X.Group();sunV.add(M(new X.SphereGeometry(.42,48,32),new X.MeshBasicMaterial({color:'#ffd27a',toneMapped:false})),glow(CO.am,2.4,.9),glow('#ff8a3a',4,.4));sunV.position.set(.3,OY,0);sV.add(sunV);
const lV=new X.PointLight('#fff1d0',30,0,1.6);lV.position.copy(sunV.position);sV.add(lV);sV.add(new X.AmbientLight('#6070a0',.6));
const orbV=M(new X.TorusGeometry(1.25,.008,6,128),new X.MeshBasicMaterial({color:'#8fb0ff',transparent:true,opacity:.35}),.3,OY,0);sV.add(orbV);
const earthV=M(new X.SphereGeometry(.09,24,16),std('#4aa3ff',{emissive:'#1a4aa0',emissiveIntensity:.5}));sV.add(earthV);
const oV=rocha();oV.scale.setScalar(.45);sV.add(oV);const trV=trail(sV,CO.cu,34);
// trajetoria hiperbolica (parametro s), focal no Sol
const hyp=s=>{const e=1.6,p=1.6,f=s*2.1,r=p/(1+e*Math.cos(f));return [.3+r*Math.cos(f+PI*.55)*1,OY+r*Math.sin(f+PI*.55)*1]};
// ---------- empurrao: caminho previsto x real, cometa x objeto ----------
const sE=mk('rgba(20,90,110,.55)','rgba(110,40,140,.45)',3);
const oE=rocha();oE.scale.setScalar(.5);sE.add(oE);const trE=trail(sE,CO.cu,22);
const dotsP=[...Array(22)].map((_,i)=>{const k=glow('#ffffff',.14,.0);sE.add(k);return k});
const comet=new X.Group();comet.add(M(new X.SphereGeometry(.16,24,16),std('#cfe6ff',{emissive:'#7fc8ff',emissiveIntensity:.6})));
const tail=M(new X.ConeGeometry(.35,2.2,32,1,true),new X.MeshBasicMaterial({color:CO.ic,transparent:true,opacity:.35,blending:X.AdditiveBlending,depthWrite:false,side:X.DoubleSide}));tail.rotation.z=PI/2;tail.position.x=.8;tail.scale.set(.7,.7,.7);comet.add(tail,glow(CO.ic,1,.8));sE.add(comet);
const oE2=rocha();oE2.scale.setScalar(.45);sE.add(oE2);
const sunE=glow(CO.am,2.4,.7);sunE.position.set(-2.6,OY,-2);sE.add(sunE);
// ---------- hipotese: raios cosmicos, gelo, hidrogenio ----------
const sP=mk('rgba(30,40,130,.6)','rgba(20,110,120,.5)',3.2);
const oP=rocha();oP.position.set(0,OY,0);sP.add(oP);
const ice=M(new X.IcosahedronGeometry(1,3),new X.MeshPhysicalMaterial({color:'#bff4ff',transparent:true,opacity:.0,roughness:.1,emissive:'#3ab8e0',emissiveIntensity:.3,depthWrite:false}));ice.scale.set(1.55,.2,.22);oP.add(ice);
const rays=[...Array(9)].map((_,i)=>{const m=M(new X.CylinderGeometry(.012,.012,1.6,6),new X.MeshBasicMaterial({color:CO.mg,transparent:true,opacity:0,toneMapped:false,blending:X.AdditiveBlending}));m.ph=rnd();m.x0=-1.2+i*.3;m.an=(rnd()-.5)*.8;sP.add(m);return m});
const hits=rays.map(()=>{const k=glow(CO.mg,.35,0);sP.add(k);return k});
const h2=[...Array(16)].map(()=>{const G=new X.Group();G.add(M(new X.SphereGeometry(.06,14,10),std('#ffffff',{emissive:CO.aq,emissiveIntensity:.7}),-.05,0,0),M(new X.SphereGeometry(.06,14,10),std('#ffffff',{emissive:CO.aq,emissiveIntensity:.7}),.05,0,0));G.ph=rnd();G.x0=-1.3+rnd()*2.6;G.zz=(rnd()-.5)*.5;sP.add(G);return G});
const sunP=glow(CO.am,3.4,0);sunP.position.set(-2.8,OY+.4,-1);sP.add(sunP);
const lP=new X.DirectionalLight('#ffd08a',0);lP.position.set(-5,1,2);sP.add(lP);
const push=new X.Group();push.add(M(new X.CylinderGeometry(.05,.05,.7,12),std(CO.aq,{emissive:CO.aq,emissiveIntensity:.8})),M(new X.ConeGeometry(.14,.26,16),std(CO.aq,{emissive:CO.aq,emissiveIntensity:.8}),0,.48,0));push.rotation.z=-PI/2;sP.add(push);
// ---------- rumo: Pegaso e os outros visitantes ----------
const sG=mk('rgba(40,30,120,.6)','rgba(130,40,110,.45)',3);
const PEG=[[-1.2,2.6],[.9,2.7],[.8,.9],[-1.1,.8],[-1.9,1.9],[1.7,3.3],[-.2,.2]];
const pegS=PEG.map(p=>{const k=glow('#dfe8ff',.55,0);k.position.set(p[0],OY+p[1]-1,-2);sG.add(k);return k});
const pegL=[[0,1],[1,2],[2,3],[3,0],[0,4],[1,5],[2,6]].map(([a,b])=>{const A=pegS[a].position,B=pegS[b].position,d=A.distanceTo(B);const m=M(new X.CylinderGeometry(.012,.012,d,6),new X.MeshBasicMaterial({color:'#9fb4ff',transparent:true,opacity:0}));m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new X.Vector3(0,1,0),B.clone().sub(A).normalize());sG.add(m);return m});
const oG=rocha();oG.scale.setScalar(.35);sG.add(oG);const trG=trail(sG,CO.cu,20);
const vis=[CO.ic,CO.aq].map(c=>{const G=new X.Group();G.add(M(new X.SphereGeometry(.12,20,14),std('#e8f6ff',{emissive:c,emissiveIntensity:.8})),glow(c,.9,.9));const tl=M(new X.ConeGeometry(.2,1.2,24,1,true),new X.MeshBasicMaterial({color:c,transparent:true,opacity:.35,blending:X.AdditiveBlending,depthWrite:false,side:X.DoubleSide}));tl.position.y=.65;G.add(tl);sG.add(G);return G});
// ---------- fim ----------
const sZ=mk('rgba(120,40,110,.55)','rgba(30,70,140,.55)',3.2);
const oZ=rocha();oZ.position.set(0,OY,0);sZ.add(oZ);const sunZ=glow(CO.am,2,.6);sunZ.position.set(-2.4,OY-1.8,-3);sZ.add(sunZ);
// ---------- 2D ----------
const chip=(s,col,a=1,y=360)=>{if(a<=0)return;c2.save();c2.font='900 54px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(54,54*760/tw),w=tw*fz/54+80;pill(540-w/2,y-44,w,88,col,a);txt(s,540,y+2,fz,{st:0,col:'#0b0a18',a})};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(150,1395,780,140,'rgba(10,10,26,.88)',a);c2.save();c2.font='800 30px Montserrat';const lw=c2.measureText(lab).width;c2.font='900 60px Montserrat';const vw=c2.measureText(val).width;c2.restore();const fz=Math.min(60,60*(885-195-lw-40)/vw);txt(lab,195,1466,30,{al:'left',st:0,w:800,col:'#e9e6ff',a});txt(val,885,1468,fz,{al:'right',st:0,col,a})};
const tag=(s,p,col,a,dy=-70,z=10)=>{if(a<=0)return;const [x,y]=P2(p,z);c2.save();c2.font='900 32px Montserrat';const w=c2.measureText(s).width+44;c2.restore();const xx=cl(x,60+w/2,930-w/2);pill(xx-w/2,y+dy-28,w,56,'rgba(10,10,26,.85)',a);txt(s,xx,y+dy+1,32,{col,st:0,a})};
// trilha da rota no topo: o ponto avanca o video inteiro
const rota=(p,a=1)=>{if(a<=0)return;const x0=130,x1=880,y=200,xs=mix(x0,x1,.42),x=mix(x0,x1,cl(p));c2.save();c2.globalAlpha=a;pill(80,140,860,120,'rgba(10,10,26,.7)',a);c2.globalAlpha=a;
 c2.setLineDash([10,12]);c2.lineWidth=4;c2.strokeStyle='rgba(255,255,255,.35)';c2.beginPath();c2.moveTo(x0,y);c2.lineTo(x1,y);c2.stroke();c2.setLineDash([]);
 const g=c2.createLinearGradient(x0,0,x1,0);g.addColorStop(0,CO.mg);g.addColorStop(.42,CO.am);g.addColorStop(1,CO.ic);c2.strokeStyle=g;c2.lineWidth=8;c2.beginPath();c2.moveTo(x0,y);c2.lineTo(x,y);c2.stroke();
 c2.fillStyle=CO.am;c2.beginPath();c2.arc(xs,y,16,0,7);c2.fill();c2.fillStyle=CO.mg;c2.beginPath();c2.arc(x0,y,9,0,7);c2.fill();
 c2.fillStyle='#fff';c2.beginPath();c2.ellipse(x,y,22,9,0,0,7);c2.fill();c2.fillStyle=CO.cu;c2.beginPath();c2.ellipse(x,y,16,6,0,0,7);c2.fill();c2.restore();
 txt('OUTRA ESTRELA',x0-10,170,20,{al:'left',st:0,col:'#ffc4ee',a});txt('SOL',xs,170,20,{st:0,col:CO.am,a});txt('PÉGASO',x1+10,170,20,{al:'right',st:0,col:'#bfeaff',a});txt('ROTA DO VISITANTE',510,240,18,{st:0,w:800,col:'rgba(255,255,255,.75)',a})};
const R=(n,u,d)=>{const r={hook:[0,.36],descoberta:[.36,.5],forma:[.5,.55],velocidade:[.55,.6],empurrao:[.6,.66],hipotese:[.66,.76],rumo:[.76,.95],fim:[.95,1]}[n];return mix(r[0],r[1],cl(u/d))};
const runTrail=(arr,f,step)=>arr.forEach((k,i)=>{const [x,y,z]=f(i*step);k.position.set(x,y,z)});
const tumble=(o,t,v=1)=>{o.rotation.set(.5*Math.sin(t*.7*v),t*.35*v,t*.9*v)};
export default function quadro({n,t,t0,t1,u,d,at}){let S,z=10,cx=0,cy=.5,ly=.5;
let pr=R(n,u,d);
if(n=='hook'){S=sH;const q=at('E ninguém viu');
 const pos=s=>{const f=cl(s);return [mix(-2.1,1.1,f),mix(OY+1.9,OY-.4,f),mix(-4,.6,f)]};const f=ss(0,d,u);
 const p=pos(f);oH.position.set(...p);oH.scale.setScalar(mix(.35,.85,f));tumble(oH,t);
 runTrail(trH,s=>pos(f-.012-s),.012);trH.forEach((k,i)=>k.material.opacity=.45*(1-i/trH.length)*ss(.1,.6,u));
 starH.material.opacity=.9-.5*f;sunH.material.opacity=.8*ss(q-.6,q+.4,t);
 const dk=ss(q,q+.4,t);eyes.forEach((e,i)=>{e.material.opacity=.7*dk*(.5+.5*Math.sin(t*3+i));e.position.y=-1.1+.05*Math.sin(t*2+i)});
 z=mix(11,9.6,ss(0,d,u));
 chip(t<q?'VEIO DE OUTRA ESTRELA':'NINGUÉM VIU CHEGAR',t<q?CO.mg:CO.ic,ss(.05,.35,u));
 starH.getWorldPosition(W);tag('OUTRA ESTRELA',W,'#ffc4ee',ss(.4,.8,u)*(1-ss(q-.5,q,t)),70,z);
 panel(t<q?'ANO':'TELESCÓPIOS',t<q?'2017':'NÃO VIRAM',t<q?CO.am:CO.ic,ss(.6,1,u))}
if(n=='descoberta'){S=sD;const q=at('O nome');
 const f=ss(0,d,u),pos=s=>[mix(-.2,1.2,s),mix(OY+.4,OY+1.5,s),mix(0,-3,s)];
 const p=pos(f);oD.position.set(...p);oD.scale.setScalar(mix(.5,.25,f));tumble(oD,t);
 runTrail(trD,s=>pos(Math.max(0,f-.02-s)),.02);trD.forEach((k,i)=>k.material.opacity=.4*(1-i/trD.length));
 const B=new X.Vector3(...p),A=new X.Vector3(-.9,-.15,.5);beam.position.copy(A).add(B).multiplyScalar(.5);beam.scale.y=A.distanceTo(B)/4.5;beam.quaternion.setFromUnitVectors(new X.Vector3(0,-1,0),B.clone().sub(A).normalize());beam.material.opacity=.22*ss(.3,1,u)*(.8+.2*Math.sin(t*5));
 dome.rotation.y=.4*Math.sin(u*.5);
 z=mix(10,9.4,ss(0,d,u));
 chip(t<q?'ACHADO NO HAVAÍ':'OUMUAMUA',t<q?CO.ic:CO.cu,ss(.05,.35,u));
 oD.getWorldPosition(W);tag(t<q?'JÁ INDO EMBORA':'O MENSAGEIRO',W,CO.cu,ss(.6,1,u),70,z);
 if(t<q)panel('DESCOBERTO','OUTUBRO DE 2017',CO.ic,ss(.6,1,u));else panel('EM HAVAIANO','MENSAGEIRO DE LONGE',CO.cu,ss(q,q+.3,t))}
if(n=='forma'){S=sF;const q1=at('10 vezes'),q2=at('E girava');
 const sp=t<q2?.25:1.4;oF.rotation.set(t<q2?.15*Math.sin(t):.6*Math.sin(t*1.3),t<q2?.2*Math.sin(t*.5):t*.5,t<q2?.05*Math.sin(t*.8):(t-q2)*2.2);
 oF.scale.setScalar(mix(.6,1,bk(cl(u/.8))));
 const ra=ss(.5,1,u)*(1-ss(q2-.3,q2,t));ruler.visible=ra>0;ruler.scale.set(ra,1,1);
 blocks.forEach((b,i)=>{const a=ss(q1+i*.06,q1+i*.06+.25,t)*(1-ss(q2-.3,q2,t));b.visible=a>0;b.scale.setScalar(a);b.position.y=OY+.75+.03*Math.sin(t*3+i)});
 z=t<q2?mix(9.6,9,ss(t0,q2,t)):mix(9,9.4,ss(q2,t1,t));
 chip(t<q1?'COMPRIDO DEMAIS':(t<q2?'10 POR 1':'CAMBALHOTA'),t<q1?CO.cu:(t<q2?CO.aq:CO.mg),ss(.05,.35,u));
 if(t>=q2)panel('MOVIMENTO','GIRA E TOMBA',CO.mg,ss(q2,q2+.3,t));else if(t>=q1)panel('PROPORÇÃO','10× MAIS COMPRIDO',CO.aq,ss(q1,q1+.3,t));else panel('TAMANHO','ATÉ 400 M',CO.ic,ss(.5,.9,u))}
if(n=='velocidade'){S=sV;const q=at('Rápido demais');
 const s=mix(-.8,.85,ss(0,d,u));const [x,y]=hyp(s);oV.position.set(x,y,0);tumble(oV,t,2);
 trV.forEach((k,i)=>{const [a,b]=hyp(s-.012*(i+1));k.position.set(a,b,0);k.material.opacity=.5*(1-i/trV.length)});
 const ea=t*.4;earthV.position.set(.3+1.25*Math.cos(ea),OY+1.25*Math.sin(ea),0);
 z=mix(10.2,9.4,ss(0,d,u));
 chip(t<q?'PASSANDO PELO SOL':'NÃO FICA PRESO',t<q?CO.am:CO.ic,ss(.05,.35,u));
 const kms=Math.round(mix(26,87,ss(t0+.3,at('87 km/s')+.3,t)));panel(t<q?'VELOCIDADE':'ÓRBITA',t<q?kms+' KM/S':'SÓ DE IDA',t<q?CO.am:CO.ic,ss(.4,.8,u));
 W.set(earthV.position.x,earthV.position.y,0);tag('TERRA',W,'#8fc4ff',ss(.6,1,u),-45,z)}
if(n=='empurrao'){S=sE;const q1=at('Ele acelerou'),q2=at('Cometa faz');
 if(t<q2){const f=ss(t0,q2,t),pos=(s,dev)=>[mix(-1.7,1.3,s),OY+mix(0,.5,s)+dev*s*s*.8,0];const dev=ss(q1,q2,t);
  const p=pos(f,dev);oE.position.set(...p);tumble(oE,t,1.5);oE.visible=true;
  runTrail(trE,s=>pos(Math.max(0,f-s),dev),.018);trE.forEach((k,i)=>{k.visible=true;k.material.opacity=.45*(1-i/trE.length)});
  dotsP.forEach((k,i)=>{const s=i/21;const [a,b]=pos(s,0);k.position.set(a,b,0);k.material.opacity=.7*ss(q1-.3,q1+.3,t)*(s>f-.05?1:.4)});
  comet.visible=false;oE2.visible=false;z=mix(10,9.6,f);
  chip(t<q1?'O MISTÉRIO':'UM EMPURRÃO',t<q1?CO.mg:CO.aq,ss(.05,.35,u));
  W.set(1.05,pos(.92,0)[1],0);tag('PREVISTO',W,'#ffffff',ss(q1,q1+.4,t),60,z);W.set(1.0,pos(.9,1)[1],0);tag('REAL',W,CO.aq,ss(q1+.4,q1+.8,t),-60,z);
  panel(t<q1?'O VISITANTE':'ELE ACELEROU',t<q1?'FEZ ALGO ESTRANHO':'SEM EXPLICAÇÃO',t<q1?CO.mg:CO.aq,ss(.4,.8,u))}
 else{oE.visible=false;trE.forEach(k=>k.visible=false);dotsP.forEach(k=>k.material.opacity=0);comet.visible=true;oE2.visible=true;const k=bk(cl((t-q2)/.6));
  comet.position.set(-.8,OY+1+.05*Math.sin(t*2),0);comet.scale.setScalar(k);tail.material.opacity=.35*(.85+.15*Math.sin(t*6));
  oE2.position.set(.1,OY-.6+.05*Math.sin(t*1.7),0);oE2.scale.setScalar(.45*k);tumble(oE2,t,1.2);z=9.6;
  chip('CADÊ A CAUDA?',CO.ic,ss(q2,q2+.3,t));
  W.set(-.3,OY+1,0);tag('COMETA: TEM CAUDA',W,CO.ic,ss(q2+.3,q2+.7,t),80,z);W.set(.1,OY-.6,0);tag('ELE: NENHUMA',W,CO.cu,ss(q2+.8,q2+1.2,t),90,z);
  panel('CAUDA DE GÁS','NÃO TINHA',CO.rd,ss(q2+.3,q2+.6,t))}}
if(n=='hipotese'){S=sP;const q1=at('Na viagem'),q2=at('No calor');
 oP.rotation.set(.1*Math.sin(t*.6),.3+.25*Math.sin(t*.3),.08*Math.sin(t*.5));oP.position.x=t<q2?0:mix(0,.35,ss(q2,t1,t));
 const ra=ss(q1-.2,q1+.3,t)*(1-ss(q2-.3,q2+.2,t));
 rays.forEach((r,i)=>{const f=(r.ph+t*1.1)%1;r.rotation.z=r.an;r.position.set(r.x0+Math.sin(r.an)*mix(1.3,0,f),OY+mix(.9,.2,f),.3);r.material.opacity=.9*ra*ss(0,.2,f)*(f<.85?1:0);r.scale.y=.4;hits[i].position.set(r.x0,OY+.1,.35);hits[i].material.opacity=.8*ra*(f>.8?1:0)});
 ice.material.opacity=.5*ss(q1+.5,q1+2,t);
 const ht=ss(q2,q2+.6,t);sunP.material.opacity=.9*ht;lP.intensity=2.5*ht;
 h2.forEach(g=>{const f=(g.ph+t*.5)%1;g.visible=ht>0;g.position.set(g.x0*.8+mix(.4,2.6,f),OY+.1*Math.sin(f*7+g.ph*5),g.zz);g.scale.setScalar(ht*(1-f*.6));g.children.forEach(c=>{c.material.transparent=true;c.material.opacity=1-f})});
 push.visible=ht>0;push.position.set(oP.position.x-1.75,OY,.3);push.scale.setScalar(ht*(.9+.1*Math.sin(t*6)));
 z=mix(9.4,9,ss(0,d,u));
 chip(t<q1?'HIPÓTESE DE 2023':(t<q2?'RAIOS CÓSMICOS':'GÁS INVISÍVEL'),t<q1?CO.am:(t<q2?CO.mg:CO.aq),ss(.05,.35,u));
 if(t>=q2){W.set(1.6,OY,0);tag('HIDROGÊNIO',W,CO.aq,ss(q2+.4,q2+.8,t),-90,z);panel('O EMPURRÃO','HIDROGÊNIO',CO.aq,ss(q2,q2+.3,t))}
 else if(t>=q1){W.set(0,OY,0);tag('GELO',W,CO.ic,ss(q1+.8,q1+1.2,t),110,z);panel('GELO DE ÁGUA','VIRA HIDROGÊNIO',CO.mg,ss(q1,q1+.3,t))}
 else panel('CIENTISTAS','PROPUSERAM',CO.am,ss(.4,.8,u))}
if(n=='rumo'){S=sG;const q=at('E depois dele');
 const f=ss(t0,q+.5,t),pos=s=>[mix(-1.4,-.3,s),mix(OY-.7,OY+.9,s),mix(1.5,-2,s)];const p=pos(f);oG.position.set(...p);oG.scale.setScalar(mix(.4,.12,f));tumble(oG,t);
 runTrail(trG,s=>pos(Math.max(0,f-s)),.025);trG.forEach((k,i)=>k.material.opacity=.4*(1-i/trG.length));
 const pa=ss(.3,1.5,u);pegS.forEach((k,i)=>k.material.opacity=pa*(.7+.3*Math.sin(t*2+i)));pegL.forEach(m=>m.material.opacity=.45*ss(.8,2,u));
 vis.forEach((v,i)=>{const a=ss(q+.3+i*.9,q+.9+i*.9,t);v.visible=a>0;v.scale.setScalar(a);const tt=t-q-i*.9;v.position.set(i?1.1:-1.3,OY+(i?.2:-.6)-tt*.08+.04*Math.sin(t*2+i),.5);v.rotation.z=i?-.6:.5});
 z=mix(10.4,9.8,ss(0,d,u));
 chip(t<q?'RUMO A PÉGASO':'MAIS VISITANTES',t<q?CO.ic:CO.aq,ss(.05,.35,u));
 if(t<q){W.set(-.35,OY+1.7,-2);tag('PÉGASO',W,'#bfd0ff',ss(1,1.5,u),-60,z);panel('DESTINO','CONSTELAÇÃO DE PÉGASO',CO.ic,ss(.4,.8,u))}
 else{vis.forEach((v,i)=>{if(v.visible){v.getWorldPosition(W);tag(i?'2025':'2019',W,i?CO.aq:CO.ic,ss(q+.6+i*.9,q+1+i*.9,t),-80,z)}});panel('DEPOIS DELE','+2 VISITANTES',CO.aq,ss(q,q+.3,t))}}
if(n=='fim'){S=sZ;const q=at('Esse e outros');tumble(oZ,t,.8);oZ.position.y=OY+.05*Math.sin(t*1.5);z=mix(9.6,9,ss(0,d,u));
 chip(t<q?'MANDA PRA ALGUÉM':'DOSSIÊ DO UNIVERSO',t<q?CO.mg:CO.am,ss(.05,.35,u));
 oZ.getWorldPosition(W);tag('CARONA?',W,CO.cu,ss(.4,.8,u),-110,z);
 panel(t<q?'GOSTOU?':'NOSSO EBOOK',t<q?'SEGUE A ÓRBITA':'TÁ NO PERFIL',t<q?CO.mg:CO.am,ss(.3,.7,u))}
rota(pr,1);
return {S,z,cx,cy,ly};}
