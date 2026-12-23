// 016 - E se: mergulhar em Jupiter. Descida em camadas: nuvens, sonda Galileo, hidrogenio metalico, chuva de helio, nucleo diluido.
// Paleta: turquesa, magenta, ambar, creme e azul-eletrico; fundos petroleo, vinho, ambar escuro e azul-marinho. Corte do planeta em discos.
// Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,planet,mk,std,M,c2,txt,pill} from './lib.js';
const CO={tq:'#2ee6c5',mg:'#ff4fa3',am:'#ffb000',cr:'#fff1d6',az:'#5aa9ff',vm:'#ff5a3c'};
const OY=1.05,PI=Math.PI;
const P2=(p,z=10)=>{const k=10/(z-p.z);return [540+p.x*263.7*k,960-(p.y-.5)*263.7*k]};
const W=new X.Vector3();
// ---------- texturas ----------
const rJ=ramp([[110,60,45],[200,130,90],[238,210,170],[250,238,215],[185,105,75],[150,95,80]]);
const tJ=tex(1024,(x,y,z)=>{const w=fb(x*3,y*3,z*3,4);const v=.5+.5*Math.sin(y*20+w*3.4);const c=rJ(v),k=1-ss(.1,.19,Math.hypot(x+.4,(y+.36)*1.6,z-.8));return c.map((a,i)=>mix(a,[205,85,60][i],k))});
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;return t};
// faixa de nuvem (horizontal, repetivel)
const band=(c1,c2b,seed)=>{const t=cvs(512,128,(q,w,h)=>{q.clearRect(0,0,w,h);for(let i=0;i<70;i++){const x=rnd()*w,y=h*(.3+rnd()*.4),r=18+rnd()*34;const g=q.createRadialGradient(x,y,0,x,y,r);const col=rnd()<.5?c1:c2b;g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,w,h);
 [x-w,x+w].forEach(xx=>{const g2=q.createRadialGradient(xx,y,0,xx,y,r);g2.addColorStop(0,col);g2.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g2;q.fillRect(0,0,w,h)})}});t.wrapS=X.RepeatWrapping;return t};
// disco radial (corte do planeta)
const disc=(stops,r)=>{const t=cvs(512,512,(q)=>{const g=q.createRadialGradient(256,256,0,256,256,256);stops.forEach(s=>g.addColorStop(s[0],s[1]));q.fillStyle=g;q.fillRect(0,0,512,512)});return M(new X.CircleGeometry(r,96),new X.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}))};
// ---------- "voce": capsula branca com brilho magenta ----------
function cap(s=1){const G=new X.Group();const b=new X.Group();
 b.add(M(new X.CapsuleGeometry(.07,.16,8,20),std('#f6f4ff',{roughness:.3,emissive:'#ff9ccf',emissiveIntensity:.35})),M(new X.SphereGeometry(.045,20,14),std('#2a1240',{roughness:.1,metalness:.6,emissive:CO.mg,emissiveIntensity:.7}),0,.1,.05));
 const g=glow(CO.mg,.55,.6);G.add(g,b);G.b=b;G.scale.setScalar(s);return G}
// corte de Jupiter: gas (faixas), hidrogenio liquido, hidrogenio metalico, nucleo difuso
function corte(R){const G=new X.Group();
 const gas=M(new X.CircleGeometry(R,128),new X.MeshBasicMaterial({map:tJ,toneMapped:false}));
 const liq=disc([[0,'#1d3f8f'],[.8,'#1a4aa8'],[1,'#2d6fd0']],R*.86);liq.position.z=.01;
 const met=disc([[0,'#a9c8ff'],[.55,'#6f8fd8'],[.9,'#4a63b8'],[1,'#7fa6ff']],R*.62);met.position.z=.02;
 const core=new X.Group();core.position.z=.03;[...Array(9)].forEach((_,i)=>{const k=glow(i%2?CO.am:'#ffd27a',R*(.28+rnd()*.18),.55);k.position.set((rnd()-.5)*R*.22,(rnd()-.5)*R*.22,0);k.p0=[k.position.x,k.position.y];k.ph=rnd()*6;core.add(k)});
 const rim=glow('#ffc890',R*2.6,.35);rim.position.z=-.2;
 G.add(rim,gas,liq,met,core);G.gas=gas;G.liq=liq;G.met=met;G.core=core;G.R=R;return G}
const coreAnim=(C,t,spread=0)=>C.core.children.forEach(k=>{const s=1+spread*1.6;k.position.set(k.p0[0]*s+.04*Math.sin(t*1.3+k.ph),k.p0[1]*s+.04*Math.cos(t*1.1+k.ph),0);k.material.opacity=(.55-.25*spread)*(.85+.15*Math.sin(t*2+k.ph))});
// ---------- gancho ----------
const sH=mk('rgba(20,100,110,.55)','rgba(120,20,80,.5)',2.7);
const pH=planet(tJ,1.35,'#ffd0a0');pH.position.set(0,OY-.55,0);pH.rotation.z=.05;sH.add(pH);const cH=cap();sH.add(cH);
const trailH=[...Array(10)].map((_,i)=>{const k=glow(CO.mg,.18-.012*i,.5);sH.add(k);return k});
// ---------- nuvens: faixas que correm de lado ----------
const sN=mk('rgba(150,80,30,.55)','rgba(40,90,120,.5)',2.4);sN.st.visible=false;
const sky=disc([[0,'rgba(255,214,150,.55)'],[1,'rgba(0,0,0,0)']],6);sky.position.set(0,OY,-3);sN.add(sky);
const bandMesh=(t,y,h,z,op)=>{const m=M(new X.PlaneGeometry(9,h),new X.MeshBasicMaterial({map:t,transparent:true,opacity:op,depthWrite:false,toneMapped:false}),0,y,z);t.repeat.set(2,1);sN.add(m);return m};
const tA=band('rgba(255,250,240,.95)','rgba(230,240,255,.9)'),tA2=band('rgba(255,245,230,.8)','rgba(210,225,245,.7)');
const tW=band('rgba(215,150,95,.95)','rgba(180,110,80,.9)'),tW2=band('rgba(230,170,110,.8)','rgba(160,95,70,.8)');
const bA=bandMesh(tA,OY+1.25,1.3,0,.95),bA2=bandMesh(tA2,OY+1.6,1.1,-.6,.7);
const bW=bandMesh(tW,OY-.35,1.4,0,.95),bW2=bandMesh(tW2,OY-.05,1.1,-.6,.75);
const cN=cap();sN.add(cN);
const streaks=[...Array(16)].map((_,i)=>{const m=M(new X.PlaneGeometry(.9+rnd()*.8,.018),new X.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false,toneMapped:false}));m.y0=OY-.7+rnd()*2.9;m.ph=rnd();m.v=1.5+rnd();m.position.z=.3;sN.add(m);return m});
// ---------- sonda Galileo ----------
const sS0=mk('rgba(20,70,110,.55)','rgba(110,30,90,.5)',2.6);
const pS0=planet(tJ,1.15,'#ffd0a0');pS0.position.set(.1,OY-.25,0);sS0.add(pS0);
function probe(){const G=new X.Group();
 const shield=M(new X.ConeGeometry(.32,.26,40),std('#8a5a3a',{roughness:.6,metalness:.2}));shield.rotation.x=PI;shield.position.y=-.05;
 const body=M(new X.CylinderGeometry(.2,.24,.2,32),std('#d9dde6',{roughness:.35,metalness:.7}),0,.15,0);
 const top=M(new X.CylinderGeometry(.07,.12,.08,24),std('#c8a050',{roughness:.3,metalness:.8}),0,.29,0);
 const chute=new X.Group();const dome=M(new X.SphereGeometry(.55,32,16,0,2*PI,0,PI/2),std('#ffe2b0',{side:X.DoubleSide,roughness:.7,emissive:'#5a2a10',emissiveIntensity:.3}));dome.position.y=1.15;dome.scale.y=.7;chute.add(dome);
 [...Array(8)].forEach((_,i)=>{const a=i/8*2*PI,p=new X.Vector3(.53*Math.cos(a),1.15,.53*Math.sin(a));const L=new X.Line(new X.BufferGeometry().setFromPoints([p,new X.Vector3(0,.33,0)]),new X.LineBasicMaterial({color:'#fff4dc'}));chute.add(L)});
 const heat=glow('#ffd28a',1.3,0),heat2=glow(CO.vm,2.2,0);heat.position.y=-.22;heat2.position.y=-.25;
 G.add(heat2,heat,shield,body,top,chute);G.shield=shield;G.chute=chute;G.heat=heat;G.heat2=heat2;G.parts=[shield,body,top];return G}
const sS=mk('rgba(140,50,20,.6)','rgba(110,20,70,.5)',2.8);sS.st.visible=false;
const hazeS=disc([[0,'rgba(255,170,90,.5)'],[1,'rgba(0,0,0,0)']],5);hazeS.position.set(0,OY,-3);sS.add(hazeS);
const prS=probe();sS.add(prS);const pr0=probe();pr0.scale.setScalar(.34);pr0.chute.visible=false;sS0.add(pr0);
const fire=[...Array(22)].map((_,i)=>{const k=glow(i%2?'#ffd28a':CO.vm,.12+rnd()*.25,.8);k.x0=(rnd()-.5)*.5;k.ph=rnd();k.v=.6+rnd()*.8;sS.add(k);return k});
const ashes=[...Array(40)].map(()=>{const k=glow(rnd()<.5?CO.am:CO.vm,.08+rnd()*.12,.9);k.d=new X.Vector3(rnd()-.5,rnd()-.5,(rnd()-.5)*.4).normalize().multiplyScalar(.6+rnd()*1.4);sS.add(k);return k});
const passS=[...Array(14)].map(()=>{const m=M(new X.PlaneGeometry(4,.35+rnd()*.4),new X.MeshBasicMaterial({map:rnd()<.5?tW:tA2,transparent:true,opacity:.55,depthWrite:false,toneMapped:false}));m.ph=rnd();m.position.z=-1-rnd()*.8;m.x0=(rnd()-.5)*1.5;sS.add(m);return m});
// ---------- metal: corte + atomos ----------
const sM=mk('rgba(30,40,120,.6)','rgba(110,20,90,.5)',2.4);
const cM=corte(1.45);cM.position.set(0,OY,0);sM.add(cM);const cpM=cap(.75);cpM.position.z=.3;sM.add(cpM);
const sA=mk('rgba(20,40,140,.65)','rgba(60,20,120,.55)',2.4);sA.st.visible=false;
const seaA=disc([[0,'rgba(120,160,255,.45)'],[1,'rgba(0,0,0,0)']],5);seaA.position.set(0,OY,-2);sA.add(seaA);
const atoms=[...Array(9)].map((_,i)=>{const G=new X.Group();const p=M(new X.SphereGeometry(.13,24,16),std('#ff6a6a',{emissive:'#ff3b3b',emissiveIntensity:.6,roughness:.4}));
 const ring=M(new X.TorusGeometry(.38,.006,6,80),new X.MeshBasicMaterial({color:'#9fd0ff',transparent:true,opacity:.5}));const e=new X.Group();const eb=M(new X.SphereGeometry(.055,16,12),new X.MeshBasicMaterial({color:'#bfe6ff',toneMapped:false}));e.add(eb,glow(CO.az,.35,.9));
 G.add(p,ring,e);G.e=e;G.ring=ring;G.position.set(((i%3)-1)*1.25,OY+(1-Math.floor(i/3))*1.15,0);G.ph=rnd()*6;G.dr=new X.Vector2(rnd()-.5,rnd()-.5);sA.add(G);return G});
const sparks=[...Array(10)].map(()=>{const k=glow('#e6f4ff',.5,0);k.ph=rnd();k.y=OY+(rnd()-.5)*2.6;sA.add(k);return k});
// campo magnetico: Jupiter + linhas de dipolo
const sF=mk('rgba(20,60,130,.6)','rgba(120,20,90,.5)',2.6);
const pF=planet(tJ,.8,'#ffd0a0');pF.position.set(0,OY,0);sF.add(pF);
const loops=[];[1.6,2.3,3.1].forEach((Lk,j)=>[0,PI].forEach(ph=>{const pts=[];for(let i=0;i<=80;i++){const th=.18+i/80*(PI-.36),r=.8*Lk*Math.sin(th)**2;pts.push(new X.Vector3(r*Math.sin(th)*Math.cos(ph),r*Math.cos(th),r*Math.sin(th)*Math.sin(ph)*.3))}
 const L=new X.Mesh(new X.TubeGeometry(new X.CatmullRomCurve3(pts),80,.018,6,false),new X.MeshBasicMaterial({color:j==1?CO.tq:CO.az,transparent:true,opacity:0,toneMapped:false}));L.position.set(0,OY,0);L.k=j;sF.add(L);loops.push(L)}));
// ---------- chuva de helio ----------
const sC=mk('rgba(30,50,140,.65)','rgba(20,90,120,.55)',2.4);sC.st.visible=false;
const seaC=disc([[0,'rgba(150,180,255,.5)'],[.6,'rgba(70,90,200,.25)'],[1,'rgba(0,0,0,0)']],6);seaC.position.set(0,OY,-2.5);sC.add(seaC);
const drops=[...Array(36)].map(()=>{const G=new X.Group();const b=M(new X.SphereGeometry(.05,16,12),new X.MeshBasicMaterial({color:'#fff3b0',toneMapped:false}));b.scale.y=1.6;G.add(b,glow('#ffe066',.28,.8));G.x=(rnd()-.5)*3.6;G.zz=-rnd()*1.5;G.ph=rnd();G.v=.35+rnd()*.3;G.s=.7+rnd()*.7;G.scale.setScalar(G.s);sC.add(G);return G});
const swirl=[...Array(18)].map(()=>{const k=glow('#9fb8ff',.5+rnd()*.6,.25);k.ph=rnd()*6;k.r=.5+rnd()*1.8;sC.add(k);return k});
// ---------- centro ----------
const sK=mk('rgba(110,50,20,.6)','rgba(30,40,120,.55)',2.4);
const cK=corte(1.45);cK.position.set(0,OY,0);sK.add(cK);
const sK2=mk('rgba(20,90,110,.55)','rgba(120,20,80,.5)',2.6);
const pK2=planet(tJ,1.2,'#ffd0a0');pK2.position.set(0,OY-.1,0);sK2.add(pK2);const cK2=cap(.7);sK2.add(cK2);
// ---------- fim ----------
const sE=mk('rgba(110,20,80,.55)','rgba(20,90,110,.55)',2.4);
const cE=corte(1.4);cE.position.set(0,OY,0);sE.add(cE);
// ---------- 2D ----------
const chip=(s,col,a=1,y=200)=>{if(a<=0)return;c2.save();c2.font='900 54px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(54,54*780/tw),w=tw*fz/54+80;pill(540-w/2,y-44,w,88,col,a);txt(s,540,y+2,fz,{st:0,col:'#0a0a12',a})};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(150,1395,780,140,'rgba(8,6,16,.88)',a);c2.save();c2.font='800 30px Montserrat';const lw=c2.measureText(lab).width;c2.font='900 60px Montserrat';const vw=c2.measureText(val).width;c2.restore();const fz=Math.min(60,60*(885-195-lw-40)/vw);txt(lab,195,1466,30,{al:'left',st:0,w:800,col:'#e6dcf5',a});txt(val,885,1468,fz,{al:'right',st:0,col,a})};
const tag=(s,p,col,a,dy=-70,z=10)=>{if(a<=0)return;const [x,y]=P2(p,z);c2.save();c2.font='900 32px Montserrat';const w=c2.measureText(s).width+44;c2.restore();const xx=cl(x,60+w/2,930-w/2);pill(xx-w/2,y+dy-28,w,56,'rgba(8,6,16,.85)',a);txt(s,xx,y+dy+1,32,{col,st:0,a})};
// profundimetro na lateral esquerda
const depth=(f,lab,a=1)=>{if(a<=0)return;c2.save();c2.globalAlpha=a;c2.fillStyle='rgba(8,6,16,.6)';c2.beginPath();c2.roundRect(46,420,22,700,11);c2.fill();const g=c2.createLinearGradient(0,420,0,1120);g.addColorStop(0,CO.cr);g.addColorStop(.3,CO.am);g.addColorStop(.65,CO.az);g.addColorStop(1,CO.mg);c2.fillStyle=g;c2.beginPath();c2.roundRect(46,420,22,Math.max(22,700*f),11);c2.fill();c2.beginPath();c2.arc(57,420+700*f,20,0,7);c2.fillStyle='#fff';c2.fill();c2.restore();if(lab)txt(lab,90,420+700*f,28,{al:'left',col:'#fff',a})};
const spinP=(p,t,v=.35)=>{p.m.rotation.y=t*v};
// atomo: electron em orbita (k=0) ou solto vagando (k=1)
const atomPos=(A,t,k)=>{const a=t*3+A.ph,ox=.38*Math.cos(a),oy=.38*Math.sin(a)*.45;const fx=A.dr.x*1.2*k+.25*k*Math.sin(t*1.7+A.ph),fy=A.dr.y*1.2*k+.25*k*Math.cos(t*1.3+A.ph);A.e.position.set(mix(ox,fx,k),mix(oy,fy,k),.1);A.ring.material.opacity=.5*(1-k)};
export default function quadro({n,t,t0,t1,u,d,at}){let S,z=10,cx=0,cy=.5,ly=.5;
if(n=='hook'){S=sH;const q=at('Spoiler');spinP(pH,t,.3);
 const f=cl(u/(q+.6)),y=mix(OY+1.85,OY+1.05,ss(0,1,f));cH.position.set(.25*Math.sin(u*1.4)*(1-f),y,.6);cH.b.rotation.z=PI+.3*Math.sin(u*2);
 trailH.forEach((k,i)=>{const yy=y+.09*(i+1);k.position.set(cH.position.x,yy,.55);k.material.opacity=.5*(1-i/10)*ss(.1,.4,u)});
 z=t<q?mix(11.5,10,ss(0,q,t)):mix(10,8.6,ss(q,d,t));
 chip(t<q?'E SE VOCÊ MERGULHASSE?':'SEM CHÃO NENHUM',t<q?CO.am:CO.mg,ss(.05,.35,u));
 cH.getWorldPosition(W);tag('VOCÊ',W,'#ffd1ea',ss(.3,.7,u),-64,z);
 if(t>q){pH.getWorldPosition(W);W.x+=1.05;W.y+=.15;tag('SÓ GÁS',W,CO.tq,ss(q+.4,q+.8,t),0,z)}}
if(n=='nuvens'){S=sN;const q=at('amônia'),q1=at('céu de hidrogênio'),q2=at('E o vento');
 const wv=t<q2?.05:mix(.05,.55,ss(q2,q2+1,t));const sh=(tt,v)=>{tt.offset.x=-(t*v)};sh(tA,wv);sh(tA2,wv*.7);sh(tW,wv*.9);sh(tW2,wv*.6);
 const f=ss(0,d*.95,u);cN.position.set(-.6+.15*Math.sin(u*1.2),mix(OY+2.3,OY-.55,f),.4);cN.b.rotation.z=PI+.2*Math.sin(u*2)+(t>q2?.5*ss(q2,q2+1,t):0);cN.position.x+= t>q2?.5*ss(q2,q2+1.5,t):0;
 streaks.forEach(m=>{const fx=((m.ph+t*m.v*.5)%1);m.position.set(mix(3,-3,fx),m.y0,.3);m.material.opacity=.55*ss(q2,q2+.6,t)*ss(0,.15,fx)*(1-ss(.85,1,fx))});
 z=mix(10.2,9.6,ss(0,d,u));
 chip(t<q2?'1ª CAMADA: NUVENS':'VENTANIA',t<q2?CO.cr:CO.tq,ss(.05,.35,u));
 W.set(1.0,OY+1.25,0);tag('AMÔNIA',W,'#eef4ff',ss(q,q+.4,t),-90,z);W.set(1.0,OY-.35,0);tag('ÁGUA',W,'#ffc590',ss(q+.4,q+.8,t),-100,z);
 if(t>=q2-.05)panel('VENTO NO EQUADOR','+500 KM/H',CO.tq,ss(q2+.8,q2+1.1,t));else panel('O CÉU É DE','HIDROGÊNIO + HÉLIO',CO.cr,ss(q1,q1+.3,t))}
if(n=='sonda'){const q1=at('A sonda Galileo'),q2=at('Mandou dados'),q3=at('aguentou'),q4=at('vaporizou');
 if(t<q1){S=sS0;spinP(pS0,t,.3);z=mix(10.5,9.8,ss(0,q1,t));const f=ss(.2,q1,t);pr0.position.set(mix(1.5,.35,f),mix(OY+2.0,OY+.95,f),1.2);pr0.rotation.z=.5;pr0.heat.material.opacity=.7;pr0.heat2.material.opacity=.4;
  chip('JÁ FIZERAM ISSO',CO.am,ss(.05,.35,u));panel('MISSÃO GALILEO','1995',CO.am,ss(.6,.9,u));pr0.getWorldPosition(W);tag('SONDA',W,CO.cr,ss(.4,.8,u),-60,z)}
 else{S=sS;const hot=t<q2,ch=ss(q2-.2,q2+.8,t),vap=ss(q4,q4+1.2,t);
  prS.position.set(0,OY+.2+.05*Math.sin(t*3)-.3*ch,0);prS.rotation.z=.06*Math.sin(t*2);prS.scale.setScalar(hot?1.25:mix(1.25,.85,ch));
  prS.chute.visible=!hot;prS.chute.scale.setScalar(ss(q2-.2,q2+.6,t));prS.shield.visible=hot;
  const hk=hot?(.8+.2*Math.sin(t*20)):0;prS.heat.material.opacity=hk;prS.heat2.material.opacity=hk*.7;
  fire.forEach(k=>{const f=(k.ph+t*k.v)%1;k.position.set(prS.position.x+k.x0*(1+f),prS.position.y-.3+f*2.2,.2);k.material.opacity=hot?.8*(1-f):0});
  passS.forEach(m=>{const sp=hot?1.6:.25,f=(m.ph+t*sp*.3)%1;m.position.set(m.x0,mix(-1.8,4.2,f)+OY-1,m.position.z);m.material.opacity=.5*ss(0,.1,f)*(1-ss(.85,1,f))});
  // calor que vaporiza
  const red=ss(q3,q4,t);prS.parts.forEach(p=>{p.material.emissive.set('#ff4a1a');p.material.emissiveIntensity=1.6*red;p.material.transparent=true;p.material.opacity=1-vap});prS.chute.visible=!hot&&vap<.6;prS.chute.children[0].material.transparent=true;prS.chute.children[0].material.opacity=1-vap;
  prS.heat.material.opacity=Math.max(prS.heat.material.opacity,red*.6*(1-vap));
  ashes.forEach(k=>{k.visible=vap>0;k.position.copy(prS.position).addScaledVector(k.d,vap*1.4);k.material.opacity=.9*(1-ss(.5,1,vap))});
  hazeS.material.opacity=mix(.7,1,red);z=hot?mix(9.4,8.8,ss(q1,q2,t)):mix(9.2,9.8,ss(q2,t1,t));
  chip(t>=q4-.05?'FIM DA SONDA':(hot?'ENTRADA':'PARAQUEDAS'),t>=q4-.05?CO.vm:(hot?CO.am:CO.cr),ss(q1,q1+.3,t));
  if(t>=q4-.05)panel('O CALOR','VAPORIZOU',CO.vm,ss(q4,q4+.3,t));
  else if(t>=q3-.05)panel('PRESSÃO','≈23× A TERRA',CO.mg,ss(q3,q3+.3,t));
  else if(t>=q2-.05){const m=Math.round(58*ss(q2,q3-.2,t));panel('ENVIANDO DADOS',m+' MIN',CO.tq,ss(q2,q2+.3,t))}
  else panel('VELOCIDADE','170 MIL KM/H',CO.am,ss(q1+.6,q1+.9,t))}}
if(n=='metal'){const q1=at('A pressão fica'),q2=at('arranca'),q3=at('Ele vira'),q4=at('Daí sai');
 if(t<q1){S=sM;coreAnim(cM,t);const f=ss(0,q1,t);cpM.position.set(0,mix(OY+1.75,OY+.55,f),.3);cpM.b.rotation.z=PI;z=mix(10.4,9.8,f);
  chip('DESCENDO MAIS',CO.az,ss(.05,.35,u));depth(mix(.12,.45,f),'',ss(.1,.4,u));
  W.set(0,OY+1.45*.93,0);tag('GÁS',W,CO.cr,ss(.2,.5,u),-10,z);W.set(0,OY+1.45*.74,0);tag('HIDROGÊNIO LÍQUIDO',W,'#9fc3ff',ss(.5,.8,u),-10,z);W.set(0,OY+.15,0);tag('?',W,'#fff',ss(1,1.3,u),0,z)}
 else if(t<q4){S=sA;const k=ss(q2,q2+1.4,t);atoms.forEach(A=>{atomPos(A,t,k)});z=mix(10.6,10,ss(q1,q4,t));
  const el=ss(q3,q3+.5,t);sparks.forEach(s=>{const f=(s.ph+t*.8)%1;s.position.set(mix(-2.4,2.4,f),s.y+.15*Math.sin(t*5+s.ph*9),.3);s.material.opacity=.8*el*Math.sin(f*PI)});
  chip(t<q3?'APERTO EXTREMO':'METAL LÍQUIDO',t<q3?CO.mg:CO.az,ss(q1,q1+.3,t));
  atoms[4].getWorldPosition(W);tag(t<q2?'HIDROGÊNIO':'ELÉTRONS SOLTOS',W,t<q2?'#ff9a9a':'#bfe6ff',ss(q1+.3,q1+.7,t),-120,z);
  if(t>=q3-.05)panel('HIDROGÊNIO','CONDUZ ELETRICIDADE',CO.az,ss(q3,q3+.3,t))}
 else{S=sF;spinP(pF,t,.4);z=mix(9.6,10.6,ss(q4,t1,t));loops.forEach(L=>{L.material.opacity=.85*ss(q4+.2+L.k*.35,q4+.6+L.k*.35,t)*(.75+.25*Math.sin(t*4-L.k))});
  chip('CAMPO MAGNÉTICO',CO.tq,ss(q4,q4+.3,t));panel('MAIS FORTE QUE A TERRA','16 A 54×',CO.tq,ss(q4+.8,q4+1.1,t))}}
if(n=='chuva'){S=sC;const q=at('pode chover hélio');z=mix(10.2,9.6,ss(0,d,u));
 const rain=mix(.45,1,ss(q-.6,q+.2,t));drops.forEach(g=>{const f=(g.ph+t*g.v)%1;g.visible=rain>0;g.position.set(g.x+.1*Math.sin(t+g.ph*6),mix(OY+2.6,OY-1.3,f),g.zz);g.scale.setScalar(g.s*rain)});
 swirl.forEach(k=>{const a=k.ph+t*.25;k.position.set(k.r*Math.cos(a),OY+k.r*.6*Math.sin(a),-1.2)});
 chip(t<q?'11 MIL KM PRA BAIXO':'CHUVA DE HÉLIO?',t<q?CO.az:'#ffe066',ss(.05,.35,u));depth(.68,'11 MIL KM',ss(.2,.5,u)*(1-ss(q-.2,q,t)));
 if(t>=q-.05)panel('HIPÓTESE','EXPERIMENTO COM LASER','#ffe066',ss(q,q+.3,t))}
if(n=='centro'){const q1=at('A sonda Juno'),q2=at('nem deve ser sólido'),q3=at('Ou seja');
 if(t<q3){S=sK;const sp=ss(q2,q2+1.2,t);coreAnim(cK,t,sp);z=mix(10,7.2,ss(0,q1+1,t));ly=mix(.5,OY,ss(0,q1+1,t));cy=ly;
  chip('O CENTRO',CO.am,ss(.05,.35,u));W.set(0,OY+.35,0);tag(t<q2?'SÓLIDO?':'DILUÍDO',W,t<q2?'#fff':CO.am,ss(q1,q1+.4,t),-90,z);
  if(t>=q1-.05)panel('SONDA JUNO',t<q2?'O NÚCLEO É...':'NÃO DEVE SER SÓLIDO',CO.am,ss(q1,q1+.3,t))}
 else{S=sK2;spinP(pK2,t,.3);const f=ss(q3,t1,t);cK2.position.set(.1*Math.sin(t*1.5),mix(OY+1.8,OY+.85,f),.7);cK2.b.rotation.z=PI;z=mix(10,8.8,f);
  chip('O MAIOR PLANETA',CO.mg,ss(q3,q3+.3,t));panel('CHÃO FIRME','NENHUM',CO.mg,ss(q3+.8,q3+1.1,t));cK2.getWorldPosition(W);tag('VOCÊ',W,'#ffd1ea',ss(q3+.3,q3+.7,t),-60,z)}}
if(n=='fim'){S=sE;const q=at('Comenta 1 2 ou 3');coreAnim(cE,t,.5);z=10;
 const k0=bk(u/.5);c2.save();c2.translate(540,200);c2.scale(k0,k0);pill(-410,-62,820,124,'rgba(8,6,16,.88)');txt('ATÉ ONDE VOCÊ DESCIA?',0,2,50,{col:'#fff',st:0});c2.restore();
 W.set(0,OY+1.4*.93,0);tag('1 · NUVENS',W,CO.cr,ss(.3,.7,u),-10,z);W.set(0,OY+1.4*.45,0);tag('2 · METAL',W,'#bcd3ff',ss(.6,1,u),-10,z);W.set(0,OY,0);tag('3 · CENTRO',W,CO.am,ss(.9,1.3,u),0,z);
 cE.scale.setScalar(1+.03*Math.sin(t*3));
 panel('COMENTA','1, 2 OU 3',CO.mg,ss(q,q+.5,t))}
return {S,z,cx,cy,ly};}
