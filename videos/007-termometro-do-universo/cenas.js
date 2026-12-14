// 007 - Comparacao: um termometro gigante do lugar mais frio ao mais quente. Termometro fixo na esquerda, objeto 3D a direita.
// Paleta: gelo ciano, lilas, ambar, vermelho-rosado e branco quente.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill} from './lib.js';
const ICE='#7fe6ff',LIL='#b9a2ff',AMB='#ffb347',HOT='#ff4d6d',WH='#fff4e0';
const OX=.35,OY=1.15; // centro dos objetos (a direita do termometro)
// ---------- texturas ----------
const rU=ramp([[170,40,0],[245,110,10],[255,185,50],[255,240,170]]);
const tU=tex(1024,(x,y,z)=>rU(cl((fb(x*8,y*8,z*8,5)-.2)*1.7)));
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[16,70,150].map((v,i)=>v+(l-.35)*[60,160,200][i]);if(y<-.9)c=[235,245,255];if(y>.9)c=[240,248,255];const k=ss(.55,.72,fb(x*3+9,y*5,z*3,5))*.8;return c.map(v=>mix(v,255,k))});
const rV=ramp([[150,95,40],[215,160,80],[240,205,130],[250,232,185]]);
const tV=tex(1024,(x,y,z)=>{const w=fb(x*2+4,y*3,z*2,4);return rV(cl((fb(x*1.5+w*2.4,y*4+w*2,z*1.5+w,5)-.22)*1.8))});
const rMe=ramp([[70,66,62],[120,115,108],[165,160,152],[200,196,190]]);
const tMe=tex(512,(x,y,z)=>rMe(cl((fb(x*5,y*5,z*5,5)-.2)*1.7)));
// ---------- cena: Nebulosa do Bumerangue ----------
const sN=mk('rgba(20,70,120,.55)','rgba(60,40,130,.5)',1.8);const neb=new X.Group();neb.position.set(OX,OY,0);sN.add(neb);
const NG=[...Array(240)].map(()=>{const s=rnd()<.5?1:-1,f=Math.pow(rnd(),.8),a=rnd()*6.283,r=f*.85*Math.sqrt(rnd());const k=glow([ICE,LIL,'#9fb8ff','#d8c8ff'][Math.floor(rnd()*4)],.25+rnd()*.5,.22+rnd()*.15);
 k.c0=k.material.color.clone();k.p=new X.Vector3(r*Math.cos(a)*.9,s*(.08+f*1.45),r*Math.sin(a));k.ph=rnd()*6;neb.add(k);return k});
neb.add(glow('#ffffff',.9,1),glow(LIL,2.2,.55));neb.rotation.z=-.5;
const C5=new X.Color('#5fa8ff');const ice=std('#dff8ff',{roughness:.15,metalness:.1,emissive:'#3aa0d0',emissiveIntensity:.35,flatShading:true});
const frost=[...Array(28)].map(()=>{const m=M(new X.OctahedronGeometry(.06+rnd()*.07),ice);m.x0=OX+(rnd()-.5)*3;m.y0=rnd()*4-.6;m.z0=.5+rnd()*2;m.v=.12+rnd()*.2;m.r=rnd()*6;sN.add(m);return m});
// ---------- cena: Terra vista de baixo (Antartida) ----------
const sT=mk('rgba(20,60,110,.55)','rgba(20,90,110,.5)',2.6);const tilt=new X.Group();tilt.position.set(OX,OY,0);sT.add(tilt);const ea=planet(tE,1.2,'#58a8ff');tilt.add(ea);tilt.rotation.x=-.95;
const pin=new X.Group();pin.add(M(new X.ConeGeometry(.07,.26,20),std(HOT,{emissive:HOT,emissiveIntensity:.5}),0,-.13,0),M(new X.SphereGeometry(.08,20,16),std(HOT,{emissive:HOT,emissiveIntensity:.5}),0,-.3,0));pin.position.y=-1.2;pin.rotation.x=Math.PI;pin.rotation.x=0;ea.add(pin);
const snow=[...Array(60)].map(()=>{const k=glow('#ffffff',.08+rnd()*.1,.85);k.x0=OX+(rnd()-.5)*4;k.y0=rnd()*5;k.z0=2+rnd()*3;k.v=.5+rnd()*.6;k.w=rnd()*6;sT.add(k);return k});
// ---------- cena: Venus, Mercurio e o chumbo ----------
const sV=mk('rgba(120,70,15,.55)','rgba(110,30,40,.5)',0);sV.add(new X.AmbientLight('#806050',.5));const lV=new X.PointLight('#fff0d8',30,0,1.3);sV.add(lV);
const sunV=new X.Group();sunV.add(M(new X.SphereGeometry(.45,48,32),new X.MeshBasicMaterial({map:tU,toneMapped:false})),glow('#ffa030',3,.85));sV.add(sunV);
const ven=planet(tV,1.2,'#ffc070');sV.add(ven);const mer=planet(tMe,.32,null);sV.add(mer);
const LG=new X.Group();LG.position.set(OX,.15,.9);LG.rotation.x=.55;sV.add(LG);const plate=M(new X.CylinderGeometry(.75,.8,.08,48),std('#3a2a26',{roughness:.6}));LG.add(plate);
const lead=M(new X.BoxGeometry(.8,.34,.4),std('#8d949c',{roughness:.35,metalness:.6}));LG.add(lead);
const pud=M(new X.CircleGeometry(1,48).rotateX(-Math.PI/2),std('#a9b0b8',{roughness:.12,metalness:.8,emissive:'#ff5020',emissiveIntensity:.0}));LG.add(pud);
const haze=[...Array(16)].map((_,i)=>{const k=glow(i%2?'#ffb060':'#ff7040',1.2+rnd(),.0);k.a=rnd()*6;k.r=.9+rnd()*.5;sV.add(k);return k});
// ---------- cena: o Sol e a coroa ----------
const sS=mk('rgba(130,50,10,.55)','rgba(110,20,50,.5)',0);const sun=new X.Group();sun.position.set(OX,OY,0);sS.add(sun);
const sm=M(new X.SphereGeometry(1,72,48),new X.MeshBasicMaterial({map:tU,toneMapped:false}));sun.add(glow('#ff8a20',3.6,.8),sm);
const cor=new X.Group();sun.add(cor);const rays=[...Array(36)].map((_,i)=>{const k=glow(i%3?'#ffe2a0':'#ffffff',.5+rnd()*.5,.0);k.a=i/36*6.283+rnd()*.1;k.l=1.2+rnd()*.9;k.ph=rnd()*6;cor.add(k);return k});
const halo=glow('#fff0c0',4,0);sun.add(halo);
// ---------- cena: o acelerador ----------
const sL=mk('rgba(90,20,90,.55)','rgba(20,40,120,.55)',2.2);const ring=new X.Group();ring.position.set(OX,OY,0);ring.rotation.x=1.18;sL.add(ring);
ring.add(M(new X.TorusGeometry(1.25,.08,20,180),std('#4a5670',{roughness:.3,metalness:.7})),M(new X.TorusGeometry(1.25,.02,8,180),new X.MeshBasicMaterial({color:'#ff8ad8'})));
for(let i=0;i<16;i++){const a=i/16*6.283;const b=M(new X.BoxGeometry(.22,.22,.24),std('#c9d2e0',{roughness:.4,metalness:.4}));b.position.set(1.25*Math.cos(a),1.25*Math.sin(a),0);b.rotation.z=a;ring.add(b)}
const bunch=c=>{const G=new X.Group();G.tr=[...Array(10)].map((_,i)=>{const k=glow(c,.8-i*.05,.95-i*.08);k.material.depthTest=false;k.renderOrder=3;G.add(k);return k});return G};const bA=bunch(ICE),bB=bunch(HOT);ring.add(bA,bB);
const flash=glow('#ffffff',.1,0);flash.material.depthTest=false;sL.add(flash);const burst=[...Array(130)].map(()=>{const k=glow([WH,HOT,'#ff9ae0',AMB,ICE][Math.floor(rnd()*5)],.22+rnd()*.3,.0);const th=rnd()*6.283,ph=Math.acos(2*rnd()-1);k.d=new X.Vector3(Math.sin(ph)*Math.cos(th),Math.sin(ph)*Math.sin(th),Math.cos(ph));k.s=.8+rnd()*1.6;sL.add(k);return k});
const miniSun=new X.Group();miniSun.add(M(new X.SphereGeometry(.22,40,24),new X.MeshBasicMaterial({map:tU,toneMapped:false})),glow('#ff9a30',.9,.8));sL.add(miniSun);
// ---------- cena: coluna de calor (gancho e fim) ----------
const sC=mk('rgba(20,70,120,.5)','rgba(120,30,60,.5)',2);const colR=ramp([[127,230,255],[185,162,255],[255,179,71],[255,77,109],[255,244,224]]);
const colG=[...Array(110)].map(()=>{const k=glow('#fff',.18+rnd()*.35,.5);k.f=rnd();k.x0=(rnd()-.5)*1.3;k.z0=(rnd()-.5);k.ph=rnd()*6;sC.add(k);return k});
// ---------- termometro 2D ----------
const TX=82,TT=400,TB=1140,LV=[.06,.22,.42,.66,.97],NOMES=['Nebulosa do Bumerangue','Antártida','Vênus','Sol','Acelerador'],CORES=[ICE,'#cfe8ff',AMB,'#ff8a3d',HOT];
const ly=l=>TB-(TB-TT)*l;
const therm=(L,a=1,over=0)=>{if(a<=0)return;c2.save();c2.globalAlpha=a;c2.fillStyle='rgba(6,8,18,.82)';c2.beginPath();c2.roundRect(TX-25,TT-30,50,TB-TT+60,25);c2.fill();c2.beginPath();c2.arc(TX,TB+22,42,0,7);c2.fill();
 const g=c2.createLinearGradient(0,TB,0,TT);[[0,ICE],[.25,LIL],[.5,AMB],[.78,HOT],[1,WH]].forEach(s=>g.addColorStop(...s));c2.fillStyle=g;const top=ly(cl(L,0,1.04));c2.beginPath();c2.roundRect(TX-12,top,24,TB-top+10,12);c2.fill();
 c2.fillStyle=ICE;c2.beginPath();c2.arc(TX,TB+22,31,0,7);c2.fill();
 if(over>0){const gg=c2.createRadialGradient(TX,TT-10,0,TX,TT-10,90*over);gg.addColorStop(0,'rgba(255,255,255,.95)');gg.addColorStop(.4,'rgba(255,90,150,.6)');gg.addColorStop(1,'rgba(255,60,120,0)');c2.fillStyle=gg;c2.fillRect(TX-100,TT-110,200,200)}
 c2.restore();LV.forEach((v,i)=>{const k=ss(v-.03,v+.005,L);if(k<=0)return;const y=ly(v);c2.save();c2.globalAlpha=a*k;c2.fillStyle=CORES[i];c2.beginPath();c2.arc(TX+56,y,21,0,7);c2.fill();c2.restore();txt(String(i+1),TX+56,y+2,28,{st:0,col:'#0a0a12',a:a*k})})};
// ---------- textos ----------
const chip=(s,col,a=1,y=200)=>{if(a<=0)return;c2.save();c2.font='900 58px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(58,58*700/tw),w=tw*fz/58+80;pill(580-w/2,y-46,w,92,col,a);txt(s,580,y+2,fz,{st:0,col:'#0a0a12',a})};
const temp=(s,col,a=1,k=1)=>{if(a<=0)return;c2.save();c2.translate(580,330);c2.scale(k,k);c2.font='900 104px Montserrat';const tw=c2.measureText(s).width;const fz=Math.min(104,104*760/tw);txt(s,0,0,fz,{col,a,st:.14});c2.restore()};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(150,1395,800,140,'rgba(6,8,18,.84)',a);c2.save();c2.font='800 30px Montserrat';const lw=c2.measureText(lab).width;c2.font='900 62px Montserrat';const vw=c2.measureText(val).width;c2.restore();const fz=Math.min(62,62*(905-195-lw-40)/vw);txt(lab,195,1466,30,{al:'left',st:0,w:800,col:'#dbe6f5',a});txt(val,905,1468,fz,{al:'right',st:0,col,a})};
const fmt=v=>Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
// ---------- posicionadores ----------
const nebPose=(t,cold)=>{neb.rotation.y=t*.25;neb.rotation.z=-.5+.05*Math.sin(t*.4);NG.forEach(k=>{k.position.copy(k.p).multiplyScalar(1+.04*Math.sin(t*1.3+k.ph));k.material.color.copy(cold>.5&&k.ph>3?C5:k.c0)});
 frost.forEach(m=>{m.visible=cold>0;m.position.set(m.x0,((m.y0-t*m.v)%4.6+4.6)%4.6-.9,m.z0);m.rotation.set(t*.8+m.r,t*.6,m.r);m.scale.setScalar(cold)})};
const colPose=(t,a=1)=>colG.forEach(k=>{const f=((k.f+t*.08)%1);k.position.set(OX+k.x0*(1-.4*f)+.08*Math.sin(t*2+k.ph),-1+f*4.3,k.z0);const c=colR(f);k.material.color.setRGB(c[0]/255,c[1]/255,c[2]/255);k.material.opacity=.5*a*ss(0,.1,f)*(1-ss(.9,1,f))});
const ringPose=(t,tc)=>{const w=2.6,e=t-tc,base=-Math.PI/2;[[bA,1],[bB,-1]].forEach(([b,s])=>{b.visible=e<0;b.tr.forEach((k,i)=>{const a=base+s*w*(e-i*.035);k.position.set(1.25*Math.cos(a),1.25*Math.sin(a),0)})});
 const P=new X.Vector3(0,-1.25,0).applyEuler(ring.rotation).add(ring.position);const f=e>0?1:0;flash.position.copy(P);flash.material.opacity=f*Math.exp(-e*2.2);flash.scale.setScalar(f*(.5+6*ss(0,.25,e)));
 burst.forEach(k=>{k.visible=e>0;const ee=Math.max(0,e),r=k.s*1.2*(1-Math.exp(-ee*1.6));k.scale.setScalar(k.s*.3*(1+1.5*Math.exp(-ee)));k.position.copy(P).addScaledVector(k.d,r);k.material.opacity=.9*Math.exp(-Math.max(0,e)*.25)})};
export default function quadro({n,t,t0,t1,u,d,at}){let S,z=10,cx=0,cy=.5,ly0=.5;
if(n=='hook'){const q=at('E o mais quente'),q2=at('Bora subir');
 if(t<q-.05){S=sN;nebPose(t,0);z=mix(13,10,ss(0,q,t));chip('O MAIS FRIO',ICE,ss(.1,.4,u));panel('DISTÂNCIA','5 mil anos-luz',ICE,ss(2.6,3.2,u));temp('???',ICE,ss(.5,.9,u))}
 else if(t<q2-.05){S=sL;ringPose(t,q+.9);z=mix(10.5,9.6,ss(q,q2,t));chip('O MAIS QUENTE',HOT,ss(q,q+.3,t));panel('FEITO POR','HUMANOS',HOT,ss(q+.6,q+1.1,t));temp('???',HOT,ss(q+.2,q+.6,t))}
 else{S=sC;colPose(t);const f=ss(q2,q2+1.4,t)*(1-ss(q2+1.6,t1-.1,t));therm(f,ss(q2,q2+.3,t));chip('O TERMÔMETRO',WH,ss(q2,q2+.3,t))}}
if(n=='bumerangue'){S=sN;const q=at('-272'),q2=at('Mais gelada');const cold=ss(q,q+.8,t);nebPose(t,cold);z=mix(10.4,9.2,ss(0,d,u));
 therm(.06*ss(0,.8,u),1);chip('NEBULOSA DO BUMERANGUE',ICE,ss(0,.3,u));
 if(t<q-.05)temp('0 °C',WH,ss(.2,.5,u));else temp(`-${fmt(272*ss(q,q+.9,t))} °C`,ICE,1,1+.08*(1-ss(q+.9,q+1.2,t))*ss(q+.8,q+.9,t));
 if(t<q2-.05)panel('ZERO ABSOLUTO','-273 °C','#cfe8ff',ss(q+1,q+1.5,t));else panel('FUNDO DO ESPAÇO','-270 °C',LIL,ss(q2-.05,q2+.3,t))}
if(n=='terra'){S=sT;const q=at('Na Antártida'),q2=at('Perto da nebulosa');ea.m.rotation.y=-.6+t*.12;tilt.rotation.x=mix(-.4,-1.05,ss(0,q+.5,t));
 const zi=ss(q,q+1.2,t);z=mix(10,7.6,zi)*(1-.25*ss(q2,q2+.8,t)*0)+0;cy=mix(.5,.35,zi);ly0=mix(.5,.55,zi);pin.scale.setScalar(bk(cl((t-q)/.5)));pin.visible=t>q;
 snow.forEach(k=>{k.visible=t>q;k.position.set(k.x0+.15*Math.sin(t+k.w),((k.y0-t*k.v)%5+5)%5-1.2,k.z0);});
 therm(mix(.06,.22,ss(0,1.2,u)),1);chip(t<q?'RECORDE DA TERRA':'ANTÁRTIDA · 1983','#cfe8ff',ss(0,.3,u));
 temp(t<q+.3?'?':`-${fmt(89*ss(q+.3,q+1.3,t))} °C`,'#cfe8ff',ss(.2,.5,u));
 if(t>=q2-.05)panel('NEBULOSA: -272 °C','183 °C MAIS FRIA',ICE,ss(q2,q2+.4,t));else panel('ESTAÇÃO VOSTOK','-89,2 °C','#cfe8ff',ss(q+1,q+1.5,t))}
if(n=='venus'){S=sV;const q=at('Mercúrio é mais'),q2=at('A atmosfera grossa');
 const m=ss(q-.1,q+.8,t)*(1-ss(q2-.1,q2+.7,t)),c=ss(q2-.1,q2+.7,t);
 sunV.position.set(mix(OX-1,-1.1,m),mix(3.4,2.3,m),-.5);sunV.visible=m>.02&&c<.3;lV.position.set(-2,3,3);
 ven.position.set(mix(OX,.95,m),mix(OY,-.15,m)+c*.75,-c*1.2);ven.scale.setScalar(mix(1,.62,m)*(1-.2*c));ven.m.rotation.y=t*.08;
 mer.visible=m>.02&&c<.3;mer.position.set(mix(OX,-.2,m),mix(OY,.95,m),0);mer.m.rotation.y=t*.2;
 haze.forEach((k,i)=>{k.position.set(ven.position.x+k.r*.9*ven.scale.x*Math.cos(k.a+t*.3),ven.position.y+k.r*.9*ven.scale.x*Math.sin(k.a+t*.3),.2);k.material.opacity=.18*(1-m)});
 const mlt=ss(q2+1.4,q2+3.6,t);plate.visible=lead.visible=pud.visible=c>0;plate.position.set(0,0,0);plate.scale.setScalar(c);lead.position.set(0,.04+.17*(1-mlt)*c,0);lead.scale.set(c*(1+.25*mlt),c*Math.max(.05,1-mlt),c*(1+.25*mlt));
 pud.position.set(0,.045,0);pud.scale.setScalar(.05+.65*mlt*c);pud.material.emissiveIntensity=.5*mlt;cy=.5+.15*c;ly0=.5+.1*c;
 therm(mix(.22,.42,ss(0,1.2,u)),1);chip(t<q?'VÊNUS':(t<q2?'VÊNUS × MERCÚRIO':'O CHÃO DE VÊNUS'),AMB,ss(0,.3,u));
 temp(`${fmt(464*ss(.2,1.4,u))} °C`,AMB,ss(.1,.4,u));
 if(t>=q2-.05)panel('CHUMBO DERRETE A','327 °C','#c9d2e0',ss(q2+.3,q2+.8,t));else if(t>=q-.05)panel('MERCÚRIO: NO MÁXIMO','430 °C','#d8d2c8',ss(q,q+.5,t));
 if(m>.3){txt('MERCÚRIO',mer.position.x*263.7+540,960-(mer.position.y-.5)*263.7+105,32,{a:ss(.3,.6,m)});txt('VÊNUS',ven.position.x*263.7+540,960-(ven.position.y-.5)*263.7+215,38,{a:ss(.3,.6,m),col:AMB})}}
if(n=='sol'){S=sS;const q=at('Só que a'),q2=at('Por quê');const co=ss(q,q+1.2,t);sm.rotation.y=t*.08;
 sun.scale.setScalar(mix(1,.72,co));rays.forEach(k=>{const l=k.l*(1+.15*Math.sin(t*2+k.ph))*mix(.9,1.6,co);k.position.set(l*Math.cos(k.a+t*.05),l*Math.sin(k.a+t*.05),-.1);k.material.opacity=.55*co});
 halo.material.opacity=.55*co*(1+.25*Math.sin(t*3));halo.scale.setScalar(mix(3,5.4,co));z=mix(9.4,10.4,ss(0,d,u));
 therm(mix(.42,.66,ss(0,1.2,u))+.14*co,1);chip(t<q?'SUPERFÍCIE DO SOL':'COROA DO SOL',t<q?AMB:'#fff0c0',1);
 if(t<q-.05)temp(`${fmt(5500*ss(.3,1.6,u))} °C`,AMB,ss(.1,.4,u));else temp('+1 MILHÃO °C','#fff0c0',1,1+.1*ss(q,q+.2,t)*(1-ss(q+.2,q+.5,t)));
 if(t>=q2-.05){const k=bk(cl((t-q2)/.4));c2.save();c2.translate(OX*263.7+540,960-(OY-.5)*263.7);c2.scale(k,k);txt('?',0,0,260,{col:'#0a0a12',st:.06});c2.restore();panel('MISTÉRIO','AINDA EM ESTUDO','#fff0c0',ss(q2,q2+.4,t))}
 else if(t>=q-.05)panel('SUPERFÍCIE','5.500 °C',AMB,ss(q+1,q+1.4,t))}
if(n=='lhc'){S=sL;const q=at('Em 2012'),q2=at('A sopa'),q3=at('Mais de 100');ringPose(t,q2+.25);ring.rotation.z=t*.05;miniSun.visible=t>q3;miniSun.position.set(OX-.7,.15,.5);miniSun.scale.setScalar(bk(cl((t-q3)/.5)));
 const sh=ss(q2+.2,q2+.5,t)*(1-ss(q2+.8,q2+1.8,t))*.05;cx=sh*Math.sin(t*47);cy=.5+sh*Math.cos(t*41);z=mix(10,9.2,ss(0,d,u));
 const ex=ss(q2+.25,q2+1.4,t);therm(mix(.66,.8,ss(0,1,u))+.24*ex,1,ex*(1+.2*Math.sin(t*8)));
 chip(t<q-.05?'O TOPO DO TERMÔMETRO':'ACELERADOR · 2012',HOT,ss(0,.3,u));
 if(t<q2+.25)temp('???',HOT,ss(.1,.4,u));else temp(`${fmt(Math.max(1,5*ss(q2+.25,q2+1.3,t)))} TRILHÕES °C`,WH,1,1+.12*ss(q2+1.2,q2+1.3,t)*(1-ss(q2+1.3,q2+1.6,t)));
 if(t>=q3-.05){panel('VEZES O CENTRO DO SOL','+100 MIL',HOT,ss(q3,q3+.4,t));txt('CENTRO DO SOL',(OX-.7)*263.7+540,960-(.15-.5)*263.7+80,30,{a:ss(q3+.2,q3+.6,t)})}
 else if(t>=q-.05)panel('CHUMBO A QUASE','VEL. DA LUZ',ICE,ss(q+.3,q+.8,t))}
if(n=='fim'){S=sC;colPose(t,.6);therm(1,1);const q=at('Comenta o número');
 const k=bk(u/.5);c2.save();c2.translate(580,230);c2.scale(k,k);pill(-400,-110,800,220,'rgba(6,8,18,.86)');txt('QUAL VOCÊ',0,-42,70,{col:'#fff',st:0});txt('VISITARIA?',0,44,78,{col:AMB,st:0});c2.restore();
 LV.forEach((v,i)=>{const a=ss(.3+i*.18,.6+i*.18,u);const y=ly(v);pill(TX+90,y-36,620,72,'rgba(6,8,18,.78)',a);txt(NOMES[i],TX+115,y+2,40,{al:'left',col:CORES[i],st:0,a})});
 panel('COMENTA','DE 1 A 5',AMB,ss(q,q+.5,t))}
return {S,z,cx,cy,ly:ly0};}
