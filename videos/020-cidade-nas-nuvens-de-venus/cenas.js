// 020 - E se: morar nas nuvens de Venus. Do chao infernal (calor, pressao, sonda Venera 13) ate a camada de nuvens a uns 50 km, com a cidade-balao.
// Paleta: amarelo-enxofre, verde-acido, ferrugem, perola, azul-ceu e lavanda; fundos oliva-enxofre, ferrugem, telha, azul-celeste e lavanda.
// Composicao nova: altimetro subindo na esquerda, manometros 2D lado a lado, cidade dentro de uma bolha. Objetos criados uma vez no topo.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,planet,mk,std,M,c2,txt,pill} from './lib.js';
const CO={su:'#e8ff4a',ac:'#9dff5c',ru:'#ff7a2f',pe:'#fff6e6',sk:'#7fd7ff',lv:'#c9a7ff',rd:'#ff4b3a'};
const OY=1.05,PI=Math.PI;
const P2=(p,z=10)=>{const k=10/(z-p.z);return [540+p.x*263.7*k,960-(p.y-.5)*263.7*k]};
const W=new X.Vector3();
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;return t};
// ---------- texturas ----------
const rV=ramp([[205,170,95],[235,214,150],[250,240,200],[225,190,120],[190,150,85]]);
const tV=tex(1024,(x,y,z)=>{const w=fb(x*2.5,y*2.5,z*2.5,5);const v=.5+.5*Math.sin(y*7+w*5+x*1.5);return rV(v)});
const rG=ramp([[60,25,15],[120,50,25],[170,80,40],[90,40,25]]);
const tG2=tex(1024,(x,y,z)=>rG(fb(x*4,y*4,z*4,5)));
const band=(c1,c2b,n=70)=>{const t=cvs(512,128,(q,w,h)=>{for(let i=0;i<n;i++){const x=rnd()*w,y=h*(.3+rnd()*.4),r=18+rnd()*34,col=rnd()<.5?c1:c2b;[x-w,x,x+w].forEach(xx=>{const g=q.createRadialGradient(xx,y,0,xx,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,w,h)})}});t.wrapS=X.RepeatWrapping;return t};
const disc=(stops,r)=>{const t=cvs(512,512,(q)=>{const g=q.createRadialGradient(256,256,0,256,256,256);stops.forEach(s=>g.addColorStop(s[0],s[1]));q.fillStyle=g;q.fillRect(0,0,512,512)});return M(new X.CircleGeometry(r,96),new X.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}))};
const tC1=band('rgba(255,248,215,.95)','rgba(240,225,170,.9)'),tC2=band('rgba(255,240,190,.8)','rgba(225,205,150,.75)'),tC3=band('rgba(235,255,170,.85)','rgba(210,235,140,.8)');
// casinha
function casa(s=1,cor=CO.pe){const G=new X.Group();G.add(M(new X.BoxGeometry(.3,.24,.26),std(cor,{roughness:.5})));const r=M(new X.ConeGeometry(.25,.18,4),std(CO.ru,{roughness:.5}),0,.21,0);r.rotation.y=PI/4;G.add(r);
 const j=M(new X.PlaneGeometry(.08,.08),new X.MeshBasicMaterial({color:'#ffe27a',toneMapped:false}),0,0,.131);G.add(j);G.scale.setScalar(s);return G}
// ---------- gancho: Venus + casinha caindo ----------
const sH=mk('rgba(120,120,20,.5)','rgba(140,50,20,.5)',2.8);
const pH=planet(tV,1.35,'#fff0b0');pH.position.set(0,OY-.5,0);sH.add(pH);
const hotH=glow(CO.rd,4.2,0);hotH.position.set(0,OY-.5,1.4);sH.add(hotH);
const cH=casa(.9);sH.add(cH);
// ---------- chao: superficie, chumbo derretendo, pressao ----------
const sG=mk('rgba(150,60,20,.6)','rgba(110,40,30,.55)',2.6);sG.st.visible=false;
const sky=disc([[0,'rgba(255,170,80,.6)'],[1,'rgba(0,0,0,0)']],7);sky.position.set(0,OY+1.5,-4);sG.add(sky);
const ground=M(new X.PlaneGeometry(22,24,1,1),std('#7a3418',{map:tG2,roughness:1}));ground.rotation.x=-PI/2.25;ground.position.set(0,-.25,-1);sG.add(ground);
const rocks=[...Array(14)].map(()=>{const r=M(new X.DodecahedronGeometry(.08+rnd()*.14,0),std('#5a2814',{roughness:1}));r.position.set((rnd()-.5)*4,-.12+rnd()*.15,-rnd()*2);r.rotation.set(rnd()*3,rnd()*3,0);r.scale.y=.6;sG.add(r);return r});
const lead=M(new X.BoxGeometry(1.3,.85,.8),std('#aab2c0',{roughness:.35,metalness:.3,emissive:'#ff5a1a',emissiveIntensity:0}),0,-.25,.3);sG.add(lead);
const puddle=M(new X.CircleGeometry(1,48),std('#b8c0cc',{roughness:.1,metalness:.9,emissive:'#ff6a2a',emissiveIntensity:.25}));puddle.rotation.x=-PI/2;puddle.position.set(0,.06,.3);sG.add(puddle);
const heat=[...Array(18)].map(()=>{const k=glow(rnd()<.5?CO.ru:'#ffb060',.4+rnd()*.5,.3);k.ph=rnd();k.x0=(rnd()-.5)*3.6;k.v=.25+rnd()*.3;sG.add(k);return k});
const arrows=[...Array(7)].map((_,i)=>{const G=new X.Group();const sh=M(new X.CylinderGeometry(.04,.04,.6,12),std(CO.sk,{emissive:CO.sk,emissiveIntensity:.5}));const hd=M(new X.ConeGeometry(.11,.22,16),std(CO.sk,{emissive:CO.sk,emissiveIntensity:.5}),0,-.4,0);hd.rotation.x=PI;G.add(sh,hd);G.x0=(i-3)*.5;G.ph=i*.13;sG.add(G);return G});
const water=M(new X.PlaneGeometry(9,12),new X.MeshBasicMaterial({color:'#1a6fd0',transparent:true,opacity:.0,depthWrite:false,depthTest:false}));water.position.set(0,-6,1.5);water.renderOrder=5;sG.add(water);
const bubbles=[...Array(16)].map(()=>{const k=glow('#bfe9ff',.12+rnd()*.12,0);k.x0=(rnd()-.5)*3.4;k.ph=rnd();sG.add(k);return k});
// ---------- Venera 13 ----------
const sP=mk('rgba(160,70,20,.6)','rgba(120,100,20,.5)',2.8);sP.st.visible=false;
const skyP=disc([[0,'rgba(255,190,90,.6)'],[1,'rgba(0,0,0,0)']],7);skyP.position.set(0,OY+1.5,-4);sP.add(skyP);
const groundP=M(new X.PlaneGeometry(22,24),std('#7a3418',{map:tG2,roughness:1}));groundP.rotation.x=-PI/2.25;groundP.position.set(0,-.25,-1);sP.add(groundP);
function lander(){const G=new X.Group();
 const ring=M(new X.TorusGeometry(.62,.07,12,48),std('#c9ced8',{metalness:.7,roughness:.35}));ring.rotation.x=PI/2;
 const base=M(new X.CylinderGeometry(.42,.5,.3,32),std('#d8dde6',{metalness:.7,roughness:.3}),0,.15,0);
 const body=M(new X.SphereGeometry(.4,32,20),std('#e9edf3',{metalness:.6,roughness:.3}),0,.55,0);
 const ant=M(new X.CylinderGeometry(.02,.02,.5,8),std('#c8b070',{metalness:.8}),0,1.1,0);
 const dish=M(new X.SphereGeometry(.13,20,10,0,2*PI,0,PI/2),std('#e8d090',{metalness:.7,side:X.DoubleSide}),0,1.35,0);
 const lamp=glow(CO.ac,.5,.9);lamp.position.set(0,1.38,0);
 G.add(ring,base,body,ant,dish,lamp);G.parts=[ring,base,body,ant,dish];G.lamp=lamp;return G}
const LP=lander();LP.position.set(0,-.05,0);sP.add(LP);
const waves=[...Array(4)].map((_,i)=>{const m=M(new X.TorusGeometry(.3,.025,8,64),new X.MeshBasicMaterial({color:CO.ac,transparent:true,opacity:0,toneMapped:false}));m.ph=i/4;sP.add(m);return m});
const chute=M(new X.SphereGeometry(.7,32,12,0,2*PI,0,PI/2),std(CO.pe,{side:X.DoubleSide,roughness:.8,emissive:'#552a10',emissiveIntensity:.3}));chute.scale.y=.6;sP.add(chute);
// ---------- nuvens: subida ----------
const sN=mk('rgba(110,170,220,.6)','rgba(200,190,90,.5)',2.8);sN.st.visible=false;
const skyN=disc([[0,'rgba(255,245,200,.7)'],[1,'rgba(0,0,0,0)']],8);skyN.position.set(0,OY+1,-4);sN.add(skyN);
const bandMesh=(S,t,y,h,z,op)=>{const m=M(new X.PlaneGeometry(10,h),new X.MeshBasicMaterial({map:t,transparent:true,opacity:op,depthWrite:false,toneMapped:false}),0,y,z);t.repeat.set(2,1);m.y0=y;S.add(m);return m};
const cl1=[bandMesh(sN,tC1,0,1.4,0,.95),bandMesh(sN,tC2,2.2,1.2,-.5,.8),bandMesh(sN,tC1,4.4,1.4,.2,.9),bandMesh(sN,tC3,6.6,1.2,-.4,.8),bandMesh(sN,tC2,8.8,1.4,.1,.9)];
const drop=M(new X.SphereGeometry(.32,32,24),std('#5ab8ff',{roughness:.05,metalness:.1,emissive:'#1a6fd0',emissiveIntensity:.4,transparent:true,opacity:.92}));drop.scale.y=1.25;sN.add(drop);
const dropTip=M(new X.ConeGeometry(.26,.38,32),drop.material,0,.42,0);drop.add(dropTip);
const ballN=M(new X.SphereGeometry(.26,24,16),std(CO.lv,{emissive:CO.lv,emissiveIntensity:.3}));sN.add(ballN);
const floorN=M(new X.BoxGeometry(2.4,.1,.8),std('#f2e6c0',{roughness:.6}));sN.add(floorN);
// ---------- balao ----------
const sB=mk('rgba(120,180,230,.6)','rgba(190,160,230,.5)',2.8);sB.st.visible=false;
const skyB=disc([[0,'rgba(255,240,210,.7)'],[1,'rgba(0,0,0,0)']],8);skyB.position.set(0,OY+.8,-4);sB.add(skyB);
const deckB=[bandMesh(sB,tC1,-.9,1.4,.4,.95),bandMesh(sB,tC2,-.3,1.1,-.6,.75)];
function mol(co2){const G=new X.Group();if(co2){G.add(M(new X.SphereGeometry(.13,20,14),std('#3a3a44',{roughness:.4})),M(new X.SphereGeometry(.11,20,14),std(CO.rd,{roughness:.4}),-.22,0,0),M(new X.SphereGeometry(.11,20,14),std(CO.rd,{roughness:.4}),.22,0,0))}
 else{G.add(M(new X.SphereGeometry(.09,20,14),std(CO.sk,{roughness:.4,emissive:CO.sk,emissiveIntensity:.25}),-.08,0,0),M(new X.SphereGeometry(.09,20,14),std(CO.sk,{roughness:.4,emissive:CO.sk,emissiveIntensity:.25}),.08,0,0))}return G}
const molC=[...Array(10)].map((_,i)=>{const m=mol(true);m.x0=-1.55+(i%3)*.4+rnd()*.1;m.y0=OY-.35+Math.floor(i/3)*.38;m.ph=rnd()*6;sB.add(m);return m});
const molA=[...Array(8)].map((_,i)=>{const m=mol(false);m.x0=.75+(i%3)*.38+rnd()*.1;m.y0=OY+.5+Math.floor(i/3)*.38;m.ph=rnd()*6;sB.add(m);return m});
const bubble=M(new X.SphereGeometry(1.15,48,32,0,2*PI,0,PI*.62),new X.MeshPhysicalMaterial({color:'#dff4ff',transparent:true,opacity:.28,roughness:.05,metalness:0,side:X.DoubleSide,depthWrite:false}));
const bub=new X.Group();bub.add(bubble);const rim=glow(CO.sk,3,.25);rim.position.z=-.3;bub.add(rim);
const plat=M(new X.CylinderGeometry(.98,.85,.12,48),std('#e6e0d0',{roughness:.6}),0,-.46,0);bub.add(plat);
const houses=[[-.5,0,.2],[.1,0,.35],[.55,0,0],[-.15,0,-.35],[.35,0,-.4],[-.6,0,-.25]].map((p,i)=>{const h=casa(.75+(i%2)*.2,i%2?CO.pe:'#ffe9a8');h.position.set(p[0],-.3+(i%2)*.03,p[2]);bub.add(h);return h});
const trees=[[-.25,.45],[.6,.35],[-.75,.05]].map(p=>{const tr=M(new X.SphereGeometry(.12,16,12),std(CO.ac,{roughness:.6}),p[0],-.25,p[1]);bub.add(tr);return tr});
sB.add(bub);
// ---------- problema: acido + super-rotacao ----------
const sA=mk('rgba(140,170,40,.6)','rgba(110,120,30,.55)',2.6);sA.st.visible=false;
const skyA=disc([[0,'rgba(220,255,150,.5)'],[1,'rgba(0,0,0,0)']],8);skyA.position.set(0,OY+.8,-4);sA.add(skyA);
const bubA=bub.clone(true);sA.add(bubA);
const deckA=[bandMesh(sA,tC3,-.9,1.4,.4,.95),bandMesh(sA,tC3,-.3,1.1,-.6,.75)];
const acid=[...Array(40)].map(()=>{const G=new X.Group();const b=M(new X.SphereGeometry(.045,14,10),new X.MeshBasicMaterial({color:CO.ac,toneMapped:false}));b.scale.y=1.5;G.add(b,glow(CO.ac,.25,.7));G.x0=(rnd()-.5)*4;G.zz=.8-rnd()*1.6;G.ph=rnd();G.v=.4+rnd()*.3;sA.add(G);return G});
const sR=mk('rgba(110,120,30,.55)','rgba(130,80,180,.5)',2.8);
const pR=planet(tG2,1.2);pR.position.set(0,OY,0);sR.add(pR);
const shell=M(new X.SphereGeometry(1.32,64,48),new X.MeshStandardMaterial({map:tV,transparent:true,opacity:.55,roughness:.9,depthWrite:false}));shell.position.set(0,OY,0);sR.add(shell);
const shellA=(()=>{const m=new X.Mesh(new X.SphereGeometry(1.5,64,48),new X.MeshBasicMaterial({color:'#fff0b0',transparent:true,opacity:.12,side:X.BackSide,depthWrite:false}));m.position.set(0,OY,0);sR.add(m);return m})();
const flagR=M(new X.ConeGeometry(.08,.22,12),std(CO.rd,{emissive:CO.rd,emissiveIntensity:.6}));sR.add(flagR);
const flagC=glow(CO.su,.5,1);sR.add(flagC);
// ---------- fim ----------
const sE=mk('rgba(200,120,80,.55)','rgba(150,110,210,.55)',2.8);sE.st.visible=false;
const skyE=disc([[0,'rgba(255,200,140,.75)'],[1,'rgba(0,0,0,0)']],8);skyE.position.set(0,OY+.5,-4);sE.add(skyE);
const bubE=bub.clone(true);sE.add(bubE);const deckE=[bandMesh(sE,tC1,-.9,1.4,.4,.95),bandMesh(sE,tC2,-.3,1.1,-.6,.75)];
// ---------- 2D ----------
const chip=(s,col,a=1,y=200)=>{if(a<=0)return;c2.save();c2.font='900 54px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(54,54*780/tw),w=tw*fz/54+80;pill(540-w/2,y-44,w,88,col,a);txt(s,540,y+2,fz,{st:0,col:'#14100a',a})};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(150,1395,780,140,'rgba(16,12,6,.88)',a);c2.save();c2.font='800 30px Montserrat';const lw=c2.measureText(lab).width;c2.font='900 60px Montserrat';const vw=c2.measureText(val).width;c2.restore();const fz=Math.min(60,60*(885-195-lw-40)/vw);txt(lab,195,1466,30,{al:'left',st:0,w:800,col:'#f3ead2',a});txt(val,885,1468,fz,{al:'right',st:0,col,a})};
const tag=(s,p,col,a,dy=-70,z=10)=>{if(a<=0)return;const [x,y]=P2(p,z);c2.save();c2.font='900 32px Montserrat';const w=c2.measureText(s).width+44;c2.restore();const xx=cl(x,60+w/2,930-w/2);pill(xx-w/2,y+dy-28,w,56,'rgba(16,12,6,.85)',a);txt(s,xx,y+dy+1,32,{col,st:0,a})};
// altimetro na esquerda (0 a 60 km), subindo
const alti=(km,a=1)=>{if(a<=0)return;const y0=1120,y1=420,f=cl(km/60),y=mix(y0,y1,f);c2.save();c2.globalAlpha=a;c2.fillStyle='rgba(16,12,6,.6)';c2.beginPath();c2.roundRect(46,y1,22,y0-y1,11);c2.fill();const g=c2.createLinearGradient(0,y0,0,y1);g.addColorStop(0,CO.ru);g.addColorStop(.6,CO.su);g.addColorStop(1,CO.sk);c2.fillStyle=g;c2.beginPath();c2.roundRect(46,y,22,Math.max(22,y0-y),11);c2.fill();
 [0,25,50].forEach(k=>{const yy=mix(y0,y1,k/60);c2.fillStyle='rgba(255,255,255,.7)';c2.fillRect(70,yy-2,16,4)});c2.beginPath();c2.arc(57,y,20,0,7);c2.fillStyle='#fff';c2.fill();c2.restore();txt(Math.round(km)+' KM',96,y,30,{al:'left',col:'#fff',a})};
// manometro (dial) 2D
const dial=(x,y,r,f,lab,col,a=1)=>{if(a<=0)return;c2.save();c2.globalAlpha=a;c2.fillStyle='rgba(16,12,6,.82)';c2.beginPath();c2.arc(x,y,r,0,7);c2.fill();c2.lineWidth=10;c2.strokeStyle='rgba(255,255,255,.18)';c2.beginPath();c2.arc(x,y,r*.78,PI*.75,PI*2.25);c2.stroke();c2.strokeStyle=col;c2.beginPath();c2.arc(x,y,r*.78,PI*.75,PI*(.75+1.5*f));c2.stroke();
 const an=PI*(.75+1.5*f);c2.lineWidth=8;c2.strokeStyle='#fff';c2.beginPath();c2.moveTo(x,y);c2.lineTo(x+Math.cos(an)*r*.62,y+Math.sin(an)*r*.62);c2.stroke();c2.beginPath();c2.arc(x,y,12,0,7);c2.fillStyle='#fff';c2.fill();c2.restore();txt(lab,x,y+r*.55,30,{col,st:0,a})};
const spinP=(p,t,v=.3)=>{p.m.rotation.y=t*v};
const flow=(arr,t,v)=>arr.forEach((m,i)=>{m.material.map.offset.x=-(t*v*(1+i*.15))});
export default function quadro({n,t,t0,t1,u,d,at}){let S,z=10,cx=0,cy=.5,ly=.5;
if(n=='hook'){S=sH;const q=at('No chão');spinP(pH,t,.25);
 const f=ss(.2,q+1.2,t);cH.position.set(.15*Math.sin(u*1.3),mix(OY+1.55,OY+.95,f),.9);cH.rotation.set(.2*Math.sin(u*2),u*.8,.15*Math.sin(u*1.7));
 const hot=ss(q,q+1.2,t);hotH.material.opacity=.55*hot*(.85+.15*Math.sin(t*6));pH.m.material.emissive.set('#ff3a10');pH.m.material.emissiveIntensity=.45*hot;
 z=t<q?mix(11.6,10,ss(0,q,t)):mix(10,8.8,ss(q,d,t));
 chip(t<q?'E SE VOCÊ MORASSE?':'O MAIS QUENTE',t<q?CO.su:CO.ru,ss(.05,.35,u));
 cH.getWorldPosition(W);tag('SUA CASA',W,CO.pe,ss(.3,.7,u)*(1-ss(q+.8,q+1.2,t)),-70,z);
 if(t>q)panel('VÊNUS','O MAIS QUENTE',CO.ru,ss(q+.4,q+.8,t))}
if(n=='chao'){S=sG;const q1=at('calor pra derreter'),q2=at('E o ar aperta'),q3=at('900 metros');
 heat.forEach(k=>{const f=(k.ph+t*k.v)%1;k.position.set(k.x0+.1*Math.sin(t+k.ph*7),mix(-.6,2.6,f),.2);k.material.opacity=.3*Math.sin(f*PI)*(t<q2?1:.5)});
 const melt=ss(q1,q2+.3,t);lead.scale.set(1+.25*melt,1-.85*melt,1+.25*melt);lead.position.y=.07+.425*(1-.85*melt);lead.material.emissiveIntensity=.7*melt;
 puddle.scale.set(.3+1.2*melt,.3+1.2*melt,1);puddle.material.opacity=1;
 const pr=ss(q2,q2+.6,t);arrows.forEach(A=>{const b=((t*.9+A.ph)%1);A.visible=pr>0;A.position.set(A.x0,mix(2.6,1.2,b)+(1-pr)*1.5,.6);A.scale.setScalar(.9*pr)});
 const wt=ss(q3-.2,q3+1,t);water.material.opacity=.5*wt;water.position.y=mix(-6.5,-1.5,wt);
 bubbles.forEach(b=>{const f=(b.ph+t*.35)%1;b.position.set(b.x0,mix(-.8,2.8,f),1.6);b.material.opacity=.8*wt*Math.sin(f*PI)});
 z=mix(10,9.2,ss(0,d,u));
 chip(t<q2?'NO CHÃO':(t<q3?'PRESSÃO ESMAGADORA':'FUNDO DO MAR'),t<q2?CO.ru:(t<q3?CO.sk:'#5ab8ff'),ss(.05,.35,u));
 lead.getWorldPosition(W);tag(t<q1?'BLOCO DE CHUMBO':'DERRETENDO',W,t<q1?'#dfe6f0':CO.ru,ss(.3,.7,u)*(1-ss(q2-.3,q2,t)),-170,z);
 if(t>=q3-.05)panel('IGUAL A ESTAR','900 M SOB O MAR','#5ab8ff',ss(q3,q3+.3,t));
 else if(t>=q2-.05)panel('PRESSÃO','90× A TERRA',CO.sk,ss(q2,q2+.3,t));
 else panel('SUPERFÍCIE','+460 °C',CO.ru,ss(.4,.8,u))}
if(n=='venera'){S=sP;const q1=at('Era pra durar'),q2=at('Aguentou'),q3=at('e se calou');
 const land=ss(.2,q1-.4,t);LP.position.y=mix(2.6,-.05,land);LP.rotation.y=u*.25;
 chute.visible=land<.98;chute.position.set(0,LP.position.y+1.9,0);chute.scale.set(1,.6,1);chute.material.transparent=true;chute.material.opacity=1-ss(.85,.98,land);
 const dead=ss(q3,q3+.8,t),hot=ss(q2,q3+.4,t);
 LP.parts.forEach(p=>{p.material.emissive.set('#ff4a1a');p.material.emissiveIntensity=1.1*hot*(1-.6*dead)});
 LP.lamp.material.opacity=.9*(1-dead)*(.6+.4*Math.sin(t*8));
 waves.forEach(w=>{const f=(w.ph+t*.6)%1;w.position.set(0,LP.position.y+1.38+f*.1,0);w.scale.setScalar(1+f*4);w.material.opacity=.8*(1-f)*(1-dead)*ss(q1-.5,q1,t)});
z=mix(10.4,9.2,ss(0,d,u));
 chip(t<q3?'SONDA VENERA 13':'SINAL PERDIDO',t<q3?CO.ac:CO.rd,ss(.05,.35,u));
 if(t<q1)panel('POUSO','1982',CO.ac,ss(.5,.9,u));
 else if(t<q2)panel('PLANEJADO','30 MIN',CO.pe,ss(q1,q1+.3,t));
 else{const m=Math.round(mix(30,127,ss(q2,q3-.1,t)));panel(t<q3?'AGUENTOU':'E SE CALOU',m+' MIN',t<q3?CO.su:CO.rd,ss(q2,q2+.3,t))}
 LP.getWorldPosition(W);W.y+=1.4;tag(t<q3?'TRANSMITINDO':'SILÊNCIO',W,t<q3?CO.ac:CO.rd,ss(q1,q1+.4,t),-70,z)}
if(n=='nuvens'){S=sN;const q1=at('A pressão fica'),q2=at('e a temperatura'),q3=at('E a gravidade');
 const rise=ss(0,q1,t),km=mix(0,52,ss(.2,q1-.4,t));
 cl1.forEach((m,i)=>{m.position.y=m.y0-rise*8.2+(t<q1?0:-.15*Math.sin(t*.4))});flow(cl1,t,.03);
 S.background=sN.background;skyN.material.opacity=mix(.4,1,rise);
 z=mix(10,10.2,ss(0,d,u));
 // gotas e bola so depois da subida
 const wd=ss(q2,q2+.5,t)*(1-ss(q3-.2,q3,t));drop.visible=wd>0;drop.position.set(0,OY+.55+.08*Math.sin(t*2),.6);drop.rotation.y=t;drop.scale.set(wd,1.25*wd,wd);
 const gv=ss(q3,q3+.4,t);ballN.visible=gv>0;floorN.visible=gv>0;floorN.position.set(0,OY-.35,.5);const bt=((t-q3)*1.1)%1;ballN.position.set(0,OY-.04+1.3*4*bt*(1-bt)*gv,.5);ballN.scale.setScalar(gv);floorN.scale.setScalar(gv);
 chip(t<q1?'SUBINDO':(t<q3?'A UNS 50 KM':'GRAVIDADE'),t<q1?CO.su:(t<q3?CO.sk:CO.lv),ss(.05,.35,u));
 alti(km,ss(.1,.4,u)*(1-ss(q1+.6,q1+1,t)));
 const da=ss(q1,q1+.4,t)*(1-ss(q2-.2,q2,t));const nf=ss(q1+.2,q1+1.2,t);
 if(da>0){txt('TERRA',300,560,34,{col:CO.sk,a:da});txt('VÊNUS A 50 KM',780,560,34,{col:CO.su,a:da});dial(300,800,180,.33,'1 ATM',CO.sk,da);dial(780,800,180,.33*nf,nf>.95?'1 ATM':'...',CO.su,da)}
 if(t>=q3-.05)panel('GRAVIDADE','90% DA TERRA',CO.lv,ss(q3,q3+.3,t));
 else if(t>=q2-.05)panel('TEMPERATURA','ÁGUA LÍQUIDA',CO.sk,ss(q2,q2+.3,t));
 else if(t>=q1-.05)panel('PRESSÃO','IGUAL À DA TERRA',CO.sk,ss(q1,q1+.3,t));
 else panel('ALTITUDE','≈ 50 KM',CO.su,ss(.6,1,u))}
if(n=='balao'){S=sB;const q1=at('Então um balão'),q2=at('Sua casa');flow(deckB,t,.02);
 const mk2=1-ss(q1-.2,q1+.4,t);
 molC.forEach(m=>{m.visible=mk2>0;m.position.set(m.x0+.05*Math.sin(t+m.ph),m.y0-.25*ss(.8,2.5,u)+.04*Math.sin(t*1.7+m.ph),.3);m.rotation.z=t*.5+m.ph;m.scale.setScalar(mk2)});
 molA.forEach(m=>{m.visible=mk2>0;m.position.set(m.x0+.06*Math.sin(t*1.3+m.ph),m.y0+.3*ss(.8,2.5,u)+.05*Math.sin(t*2+m.ph),.3);m.rotation.z=t*.8+m.ph;m.scale.setScalar(mk2)});
 const bf=ss(q1,q1+1.6,t);bub.visible=bf>0;bub.position.set(0,mix(-2.5,OY+.2,bf)+.06*Math.sin(t*1.2),0);bub.rotation.y=.4+t*.12;bub.scale.setScalar(mix(.6,1,bf));
 const hs=ss(q2,q2+.8,t);houses.forEach((h,i)=>{h.visible=hs>0;h.scale.setScalar((.75+(i%2)*.2)*bk(cl((t-q2-i*.1)/.5)))});trees.forEach((tr,i)=>{tr.scale.setScalar(bk(cl((t-q2-.3-i*.1)/.5)))});
 z=t<q2?10:mix(10,8.6,ss(q2,t1,t));cy=t<q2?.5:mix(.5,OY,ss(q2,t1,t));ly=cy;
 chip(t<q1?'O TRUQUE':(t<q2?'BALÃO DE AR':'CIDADE FLUTUANTE'),t<q1?CO.su:(t<q2?CO.sk:CO.ac),ss(.05,.35,u));
 if(mk2>.05){W.set(-1.15,OY+.65,.3);tag('GÁS CARBÔNICO',W,CO.rd,ss(.4,.8,u)*mk2,-40,z);W.set(1.15,OY+1.6,.3);tag('NOSSO AR',W,CO.sk,ss(.8,1.2,u)*mk2,-40,z)}
 if(t>=q2-.05)panel('SUA CASA','DENTRO DO BALÃO',CO.ac,ss(q2,q2+.3,t));
 else if(t>=q1-.05)panel('AR RESPIRÁVEL','BOIA EM VÊNUS',CO.sk,ss(q1,q1+.3,t));
 else panel('AR DE VÊNUS','MAIS PESADO',CO.rd,ss(1.2,1.6,u))}
if(n=='problema'){const q1=at('E elas dão'),q2=at('enquanto Vênus');
 if(t<q1){S=sA;flow(deckA,t,.03);bubA.position.set(0,OY+.2+.06*Math.sin(t*1.2),0);bubA.rotation.y=.4+t*.12;bubA.scale.setScalar(1);
  acid.forEach(g=>{const f=(g.ph+t*g.v)%1;g.position.set(g.x0+.1*Math.sin(t+g.ph*6),mix(OY+3,OY-1.6,f),g.zz)});
  z=mix(10.4,9.6,ss(0,q1,t));chip('O PROBLEMA',CO.ac,ss(.05,.35,u));panel('AS NUVENS SÃO DE','ÁCIDO SULFÚRICO',CO.ac,ss(.6,1,u))}
 else{S=sR;pR.m.rotation.y=t*.06;shell.rotation.y=(t-q1)*1.6;z=mix(10.6,9.8,ss(q1,t1,t));
  W.set(0,0,1.33).applyAxisAngle(new X.Vector3(0,1,0),shell.rotation.y);flagC.position.set(W.x,OY+W.y+.35,W.z);flagC.visible=W.z>-.2;
  W.set(0,0,1.2).applyAxisAngle(new X.Vector3(0,1,0),pR.m.rotation.y);flagR.position.set(W.x,OY-.2+W.y,W.z);flagR.rotation.x=PI;
  chip(t<q2?'VENTO ABSURDO':'SUPER-ROTAÇÃO',CO.su,ss(q1,q1+.3,t));
  if(t<q2)panel('NUVENS: 1 VOLTA','≈ 4 DIAS',CO.su,ss(q1+.3,q1+.6,t));else panel('PLANETA: 1 VOLTA','243 DIAS',CO.lv,ss(q2,q2+.3,t));
  W.set(1.45,OY+.6,0);tag('NUVENS',W,CO.su,ss(q1+.5,q1+.9,t),-20,z);W.set(-1.2,OY-.9,0);tag('CHÃO',W,'#ffb48a',ss(q2,q2+.4,t),40,z)}}
if(n=='fim'){S=sE;const q=at('Comenta sua nota');flow(deckE,t,.02);bubE.position.set(0,OY+.05+.06*Math.sin(t*1.2),0);bubE.rotation.y=.4+t*.12;z=mix(9.6,9,ss(0,d,u));
 const k0=bk(u/.5);c2.save();c2.translate(540,200);c2.scale(k0,k0);pill(-430,-62,860,124,'rgba(16,12,6,.88)');txt('VOCÊ MORARIA AQUI?',0,2,52,{col:'#fff',st:0});c2.restore();
 // escala 0 a 10
 const a=ss(.4,.9,u);for(let i=0;i<=10;i++){const x=150+i*70,hl=Math.floor((t*3)%11)===i;c2.save();c2.globalAlpha=a;c2.fillStyle=hl?CO.su:'rgba(16,12,6,.85)';c2.beginPath();c2.arc(x,1180-60,30,0,7);c2.fill();c2.restore();txt(String(i),x,1180-58,30,{col:hl?'#14100a':'#fff',st:0,a})}
 panel('COMENTA','SUA NOTA',CO.su,ss(q,q+.4,t))}
return {S,z,cx,cy,ly};}
