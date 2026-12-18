// 011 - Comparacao: um velocimetro do universo, da Terra girando ate a luz. Velocimetro 2D no alto, objeto 3D embaixo.
// Paleta: verde-limao, turquesa, dourado, rosa, violeta e branco-azulado. Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill} from './lib.js';
const CO=['#b6ff5c','#3ee6c1','#ffd166','#ff5fa2','#a77bff','#e8f6ff'];
const V=[1600,28000,107000,692000,720000,1.08e9];
const NM=['TERRA GIRANDO','ESTAÇÃO ESPACIAL','TERRA EM VOLTA DO SOL','SONDA SOLAR','SOL NA GALÁXIA','LUZ'];
const VL=['1.600 km/h','28 mil km/h','107 mil km/h','692 mil km/h','720 mil km/h','300 mil km/s'];
const OY=.42; // centro dos objetos 3D (abaixo do velocimetro)
const P2=(p)=>{const k=10/(10-p.z);return [540+p.x*263.7*k,960-(p.y-.5)*263.7*k]};
const W=new X.Vector3();
// ---------- texturas ----------
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[16,70,150].map((v,i)=>v+(l-.35)*[60,160,200][i]);if(Math.abs(y)>.9)c=[240,248,255];const k=ss(.55,.72,fb(x*3+9,y*5,z*3,5))*.8;return c.map(v=>mix(v,255,k))});
const rU=ramp([[170,40,0],[245,110,10],[255,185,50],[255,240,170]]);
const tU=tex(1024,(x,y,z)=>rU(cl((fb(x*8,y*8,z*8,5)-.2)*1.7)));
const sunBall=(r,g)=>{const G=new X.Group();G.m=M(new X.SphereGeometry(r,64,40),new X.MeshBasicMaterial({map:tU,toneMapped:false}));G.add(glow('#ff9a30',r*g,.85),G.m);return G};
// ---------- galaxia (gancho e cena 5) ----------
const sG=mk('rgba(70,30,120,.55)','rgba(20,80,100,.5)',0);
const gal=new X.Group();gal.position.set(0,OY+.15,0);gal.rotation.x=-1.05;sG.add(gal);const gd=new X.Group();gal.add(gd);
const GR=ramp([[255,236,190],[255,150,210],[167,123,255],[62,200,230]]);
for(let i=0;i<560;i++){const arm=i%2,f=Math.pow(rnd(),.65),r=.12+f*1.95,a=arm*Math.PI+r*2.3+(rnd()-.5)*(.35+.4*f);const c=GR(f+(rnd()-.5)*.2);
 const k=glow(new X.Color(c[0]/255,c[1]/255,c[2]/255),.08+rnd()*.22,.35+.45*rnd());k.position.set(r*Math.cos(a),r*Math.sin(a),(rnd()-.5)*.1*(1-f));gd.add(k)}
gd.add(glow('#fff0c8',1.2,.95),glow('#ff9ad5',2.8,.35));
const RS=1.25,sunM=glow('#ffd166',.55,1),sunC=glow('#ffffff',.18,1);gal.add(sunM,sunC);
const trail=[...Array(16)].map((_,j)=>{const k=glow('#ffd166',.3-j*.012,.7*(1-j/16));gal.add(k);return k});
const gring=M(new X.TorusGeometry(RS,.012,8,220),new X.MeshBasicMaterial({color:'#ffd166',transparent:true,opacity:0}));gal.add(gring);
const galPose=(t,ringA=0)=>{gd.rotation.z=t*.1;const a=2.3+t*.45;sunM.position.set(RS*Math.cos(a),RS*Math.sin(a),0);sunC.position.copy(sunM.position);
 trail.forEach((k,j)=>{const b=a-(j+1)*.055;k.position.set(RS*Math.cos(b),RS*Math.sin(b),0)});gring.material.opacity=.75*ringA;sunM.scale.setScalar(.55*(1+.15*Math.sin(t*5)))};
// ---------- 1: Terra girando + aviao ----------
const sE=mk('rgba(30,90,40,.5)','rgba(10,60,90,.55)',2.6);
const eT=new X.Group();eT.position.set(0,OY,0);eT.rotation.z=.25;eT.rotation.x=.18;sE.add(eT);const e1=planet(tE,.8,'#7fd0ff');eT.add(e1);
const eqR=M(new X.TorusGeometry(.815,.012,8,200),new X.MeshBasicMaterial({color:CO[0]}));eqR.rotation.x=Math.PI/2;eT.add(eqR);
const eqM=glow(CO[0],.32,1);eT.add(eqM);const eqTr=[...Array(10)].map((_,j)=>{const k=glow(CO[0],.24-j*.015,.8*(1-j/10));eT.add(k);return k});
const plane=new X.Group();const wht=std('#f4f6fa',{roughness:.35});
plane.add(M(new X.CylinderGeometry(.022,.018,.22,14).rotateZ(Math.PI/2),wht),M(new X.BoxGeometry(.06,.006,.26),wht),M(new X.BoxGeometry(.035,.06,.006),wht,-.1,.03,0),M(new X.BoxGeometry(.03,.005,.1),wht,-.1,0,0));
plane.scale.setScalar(1.3);eT.add(plane);
// ---------- 2: estacao espacial ----------
const sI=mk('rgba(10,90,90,.55)','rgba(30,40,120,.5)',2.6);
const e2=planet(tE,.75,'#7fd0ff');e2.position.set(0,OY,0);sI.add(e2);
const orbI=new X.Group();orbI.position.set(0,OY,0);orbI.rotation.set(.32,0,.35);sI.add(orbI);
const st=new X.Group();const mtl=std('#d8dde6',{roughness:.4,metalness:.5}),sol=std('#2a3f7a',{roughness:.3,metalness:.6,emissive:'#d8a040',emissiveIntensity:.25});
st.add(M(new X.BoxGeometry(.5,.025,.025),mtl),M(new X.CylinderGeometry(.03,.03,.16,14).rotateX(Math.PI/2),mtl));
[-.21,-.14,.14,.21].forEach(x=>{st.add(M(new X.BoxGeometry(.06,.004,.2),sol,x,0,.13),M(new X.BoxGeometry(.06,.004,.2),sol,x,0,-.13))});st.scale.setScalar(.75);orbI.add(st);
const stTr=[...Array(12)].map((_,j)=>{const k=glow(CO[1],.16-j*.01,.8*(1-j/12));orbI.add(k);return k});
const sr=glow('#ffe7a8',1.1,0);sI.add(sr);
// ---------- 3: Terra em volta do Sol ----------
const sO=mk('rgba(110,70,10,.55)','rgba(20,40,110,.5)',0);sO.add(new X.AmbientLight('#506080',.3));
const SO=new X.Vector3(-.25,OY,0);const sunO=sunBall(.42,4.5);sunO.position.copy(SO);sO.add(sunO);const lO=new X.PointLight('#fff0d8',25,0,1.2);lO.position.copy(SO);sO.add(lO);
const orbO=new X.Group();orbO.position.copy(SO);orbO.rotation.x=1.18;sO.add(orbO);
orbO.add(M(new X.TorusGeometry(1.55,.008,8,240),new X.MeshBasicMaterial({color:'#ffd166',transparent:true,opacity:.45})));
const e3=planet(tE,.16,'#7fd0ff');sO.add(e3);const e3Tr=[...Array(14)].map((_,j)=>{const k=glow(CO[2],.2-j*.01,.7*(1-j/14));orbO.add(k);return k});
// ---------- 4: sonda solar ----------
const sP=mk('rgba(140,40,20,.6)','rgba(110,20,80,.5)',0);sP.add(new X.AmbientLight('#604050',.4));
const SP=new X.Vector3(-1.95,OY,0);const sunP=sunBall(1.25,3.6);sunP.position.copy(SP);sP.add(sunP);const lP=new X.PointLight('#fff0d8',30,0,1.1);lP.position.copy(SP);sP.add(lP);
const corP=[...Array(24)].map((_,i)=>{const k=glow(i%2?'#ffd08a':'#fff4d0',.5+rnd()*.5,.4);k.a=i/24*6.283;k.ph=rnd()*6;sP.add(k);return k});
const pr=new X.Group();pr.add(M(new X.CylinderGeometry(.13,.13,.025,32).rotateZ(Math.PI/2),std('#f2efe8',{roughness:.6,emissive:'#ffd8b0',emissiveIntensity:.45}),.0,0,0),M(new X.BoxGeometry(.13,.09,.09),std('#e0b050',{roughness:.35,metalness:.4,emissive:'#a07020',emissiveIntensity:.6}),-.09,0,0),
 M(new X.BoxGeometry(.03,.005,.22),std('#2a3f7a',{metalness:.5,roughness:.3}),-.12,0,0));pr.scale.setScalar(1.6);sP.add(pr);
const prTr=[...Array(18)].map((_,j)=>{const k=glow(CO[3],.22-j*.01,.8*(1-j/18));sP.add(k);return k});
const prTh=u=>mix(-.55,.55,ss(0,1,u)),prR=th=>1.65+.9*th*th;
// ---------- 6: luz ----------
const sL=mk('rgba(20,50,120,.6)','rgba(60,20,110,.5)',2.4);
const e6=planet(tE,.6,'#7fd0ff');e6.position.set(0,OY,0);sL.add(e6);
const orbL=new X.Group();orbL.position.set(0,OY,0);orbL.rotation.set(1.25,0,.2);sL.add(orbL);
const ringL=M(new X.TorusGeometry(.78,.01,8,220),new X.MeshBasicMaterial({color:'#bfe8ff',transparent:true,opacity:0}));orbL.add(ringL);
const bead=glow('#ffffff',.36,1),beadC=glow('#9fe0ff',.9,.6);orbL.add(bead,beadC);const bTr=[...Array(22)].map((_,j)=>{const k=glow('#bfe8ff',.22-j*.008,.9*(1-j/22));orbL.add(k);return k});
const streaks=[...Array(5)].map((_,i)=>{const k=glow(i%2?'#bfe8ff':'#ffffff',1,.9);k.y0=OY-1+i*.55;k.ph=rnd()*8;k.v=7+rnd()*4;sL.add(k);return k});
// ---------- fim: tunel de velocidade ----------
const sF=mk('rgba(40,90,40,.45)','rgba(90,30,120,.5)',0);sF.st.visible=false;
const warp=[...Array(90)].map((_,i)=>{const k=glow(CO[i%6],.3,.8);const a=rnd()*6.283;k.d=[Math.cos(a),Math.sin(a)];k.f=rnd();k.v=.25+rnd()*.35;sF.add(k);return k});
// ---------- 2D: velocimetro e textos ----------
const A=f=>Math.PI*(5/6)+f*Math.PI*(4/3),fv=v=>cl((Math.log10(v)-3)/6.1);
const GC=ramp([[182,255,92],[62,230,193],[255,209,102],[255,95,162],[167,123,255],[232,246,255]]);
const rgb=c=>`rgb(${c.map(Math.round).join(',')})`;
function gauge(v,{x=540,y=520,r=200,a=1,k=0,lab='',col='#fff',sh=0,over=0}={}){if(a<=0)return;const f=fv(v);c2.save();c2.lineCap='round';
 c2.globalAlpha=a;c2.fillStyle='rgba(6,8,20,.74)';c2.beginPath();c2.arc(x,y,r+40,0,7);c2.fill();
 c2.lineWidth=r*.11;c2.strokeStyle='rgba(255,255,255,.13)';c2.beginPath();c2.arc(x,y,r,A(0),A(1));c2.stroke();
 const N=48;for(let i=0;i<N;i++){const f0=i/N,f1=(i+1)/N;if(f0>=f)break;c2.strokeStyle=rgb(GC(f0));c2.beginPath();c2.arc(x,y,r,A(f0),A(Math.min(f,f1))+.01);c2.stroke()}
 c2.lineWidth=3;c2.strokeStyle='rgba(255,255,255,.4)';for(let i=0;i<=12;i++){const q=A(i/12);c2.beginPath();c2.moveTo(x+Math.cos(q)*(r-r*.15),y+Math.sin(q)*(r-r*.15));c2.lineTo(x+Math.cos(q)*(r-r*.25),y+Math.sin(q)*(r-r*.25));c2.stroke()}
 for(let i=0;i<k;i++){const q=A(fv(V[i]));c2.globalAlpha=a;c2.fillStyle=CO[i];c2.strokeStyle='#05060c';c2.lineWidth=4;c2.beginPath();c2.arc(x+Math.cos(q)*r,y+Math.sin(q)*r,r*.075,0,7);c2.fill();c2.stroke();
  const ql=q+[0,0,0,-.15,.15,0][i];txt(String(i+1),x+Math.cos(ql)*(r-r*.42),y+Math.sin(ql)*(r-r*.42),r*.17,{col:CO[i],st:.14,a})}
 const q=A(f)+sh;c2.globalAlpha=a;c2.strokeStyle='#ffffff';c2.lineWidth=r*.045;c2.beginPath();c2.moveTo(x-Math.cos(q)*r*.12,y-Math.sin(q)*r*.12);c2.lineTo(x+Math.cos(q)*r*.78,y+Math.sin(q)*r*.78);c2.stroke();
 c2.fillStyle='#ffffff';c2.beginPath();c2.arc(x,y,r*.09,0,7);c2.fill();c2.fillStyle='#05060c';c2.beginPath();c2.arc(x,y,r*.04,0,7);c2.fill();
 if(over>0){const px=x+Math.cos(q)*r,py=y+Math.sin(q)*r,g=c2.createRadialGradient(px,py,0,px,py,r*.9*over);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.35,'rgba(160,220,255,.55)');g.addColorStop(1,'rgba(120,180,255,0)');c2.globalAlpha=a;c2.fillStyle=g;c2.fillRect(px-r,py-r,2*r,2*r)}
 c2.restore();if(lab){c2.save();c2.font=`900 ${r*.31}px Montserrat`;const tw=c2.measureText(lab).width;c2.restore();txt(lab,x,y+r*.68,Math.min(r*.31,r*.31*r*1.45/tw),{col,a,st:.12})}}
const chip=(s,col,a=1,y=200)=>{if(a<=0)return;c2.save();c2.font='900 54px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(54,54*760/tw),w=tw*fz/54+80;pill(540-w/2,y-44,w,88,col,a);txt(s,540,y+2,fz,{st:0,col:'#0a0a12',a})};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(150,1395,780,140,'rgba(6,8,18,.86)',a);c2.save();c2.font='800 30px Montserrat';const lw=c2.measureText(lab).width;c2.font='900 60px Montserrat';const vw=c2.measureText(val).width;c2.restore();const fz=Math.min(60,60*(885-195-lw-40)/vw);txt(lab,195,1466,30,{al:'left',st:0,w:800,col:'#dbe6f5',a});txt(val,885,1468,fz,{al:'right',st:0,col,a})};
const dots=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const fmt=v=>v<1e4?`${dots(Math.round(v/100)*100)} km/h`:v<1e6?`${dots(Math.round(v/1000))} mil km/h`:`${dots(Math.round(v/1e6))} MILHÕES km/h`;
const sp=(a,b,q,t,du=1.3)=>Math.pow(10,mix(Math.log10(a),Math.log10(b),ss(q,q+du,t)));
const tag=(s,p,col,a,dy=-70)=>{if(a<=0)return;const [x,y]=P2(p);c2.save();c2.font='900 32px Montserrat';const w=c2.measureText(s).width+44;c2.restore();const xx=cl(x,60+w/2,950-w/2);pill(xx-w/2,y+dy-28,w,56,'rgba(6,8,18,.82)',a);txt(s,xx,y+dy+1,32,{col,st:0,a})};
export default function quadro({n,t,t0,t1,u,d,at}){let S,z=10,cx=0,cy=.5,ly0=.5;
if(n=='hook'){S=sG;const q=at('mais rápido que a nave'),q2=at('Bora ligar');galPose(t);z=mix(12.5,10,ss(0,q2,t));
 sunM.getWorldPosition(W);tag('VOCÊ ESTÁ AQUI',W,'#ffd166',ss(.4,.8,u)*(1-ss(q2,q2+.3,t)),-62);
 chip(t<q2?'VOCÊ TÁ PARADO?':'O VELOCÍMETRO',t<q2?'#ffd166':CO[0],ss(.05,.35,u));
 if(t<q2)panel('VOCÊ','> NAVE MAIS RÁPIDA',CO[3],ss(q,q+.4,t));
 else{const w=Math.sin(Math.PI*ss(q2,q2+1.5,t));gauge(Math.pow(10,3+6.1*w*.97),{a:ss(q2,q2+.3,t),lab:''})}}
if(n=='giro'){S=sE;const q=at('1.600 km/h'),q2=at('Mais rápido que um avião');e1.m.rotation.y=t*.45;z=mix(9.6,9,ss(0,d,u));
 const a=t*1.6;eqM.position.set(.815*Math.cos(a),0,-.815*Math.sin(a));eqTr.forEach((k,j)=>{const b=a-(j+1)*.07;k.position.set(.815*Math.cos(b),0,-.815*Math.sin(b))});
 plane.visible=t>q2-.3;const pa=t*.85+1.2,R=1.0;plane.position.set(R*Math.cos(pa),.0,-R*Math.sin(pa));plane.rotation.set(0,pa+Math.PI/2,0);plane.scale.setScalar(1.3*ss(q2-.3,q2+.2,t));
 const v=sp(1000,V[0],q,t);gauge(v,{k:t>q+1?1:0,lab:t<q?'???':fmt(v),col:CO[0]});chip('1 · TERRA GIRANDO',CO[0],ss(0,.3,u),200);
 if(t>=q2-.05)panel('AVIÃO','~900 km/h','#f4f6fa',ss(q2,q2+.4,t));else panel('NO EQUADOR','1.600 km/h',CO[0],ss(q+.6,q+1,t))}
if(n=='estacao'){S=sI;const q=at('28 mil km/h'),q2=at('Ela vê 16');e2.m.rotation.y=t*.15;z=mix(9.4,8.8,ss(0,d,u));
 const a=t*2.1,R=1.08;st.position.set(R*Math.cos(a),0,-R*Math.sin(a));st.rotation.y=a;stTr.forEach((k,j)=>{const b=a-(j+1)*.09;k.position.set(R*Math.cos(b),0,-R*Math.sin(b))});
 const c=Math.floor(16*ss(q2,q2+2.4,t)),fr=(16*ss(q2,q2+2.4,t))%1;sr.position.set(-.55,OY+.5,.3);sr.material.opacity=t>q2?.8*(1-fr)*(c<16?1:0):0;
 const v=sp(V[0],V[1],q,t);gauge(v,{k:t>q+1?2:1,lab:t<q?fmt(V[0]):fmt(v),col:CO[1]});chip('2 · ESTAÇÃO ESPACIAL',CO[1],ss(0,.3,u));
 if(t>=q2-.05)panel('NASCERES DO SOL POR DIA',String(Math.max(1,c)),'#ffe7a8',ss(q2,q2+.3,t));else panel('UMA VOLTA NA TERRA','1H30',CO[1],ss(q+.6,q+1,t))}
if(n=='orbita'){S=sO;const q=at('107 mil km/h');sunO.m.rotation.y=t*.1;z=mix(9.8,9.2,ss(0,d,u));
 const a=-.6+t*.5,R=1.55;const p=new X.Vector3(R*Math.cos(a),R*Math.sin(a),0).applyEuler(orbO.rotation).add(SO);e3.position.copy(p);e3.m.rotation.y=t*1.5;
 e3Tr.forEach((k,j)=>{const b=a-(j+1)*.06;k.position.set(R*Math.cos(b),R*Math.sin(b),0)});
 const v=sp(V[1],V[2],q,t);gauge(v,{k:t>q+1?3:2,lab:t<q?fmt(V[1]):fmt(v),col:CO[2]});chip('3 · TERRA EM VOLTA DO SOL',CO[2],ss(0,.3,u));
 tag('TERRA',p,'#9fd8ff',ss(.3,.7,u),-52);panel('POR SEGUNDO','QUASE 30 km',CO[2],ss(q+.6,q+1,t))}
if(n=='sonda'){S=sP;const q=at('692 mil km/h'),q0=at('Em 2024');sunP.m.rotation.y=t*.08;z=10;
 corP.forEach(k=>{const l=1.45+.18*Math.sin(t*2+k.ph);k.position.set(SP.x+l*Math.cos(k.a+t*.04),SP.y+l*Math.sin(k.a+t*.04),-.2)});
 const pos=th=>new X.Vector3(SP.x+prR(th)*Math.cos(th),SP.y+prR(th)*Math.sin(th)*.6,.3);const uu=u/d,th=prTh(uu);pr.position.copy(pos(th));pr.rotation.set(.5,-.6,th+Math.PI);
 prTr.forEach((k,j)=>{k.position.copy(pos(prTh(uu-(j+1)*.012)))});
 const v=sp(V[2],V[3],q,t);gauge(v,{k:t>q+1?4:3,lab:t<q?fmt(V[2]):fmt(v),col:CO[3]});chip('4 · SONDA SOLAR',CO[3],ss(0,.3,u));
 tag('SONDA',pr.position,CO[3],ss(.4,.8,u),-60);if(t>=q0-.05)panel('RECORDE HUMANO','2024',CO[3],ss(q0,q0+.4,t))}
if(n=='galaxia'){S=sG;const q=at('720 mil km/h'),q2=at('Mais rápido que a sonda'),q3=at('Uma volta inteira');galPose(t,ss(q3,q3+1.2,t));z=mix(10.4,9.6,ss(0,d,u));
 sunM.getWorldPosition(W);tag('SOL',W,'#ffd166',ss(.3,.7,u),-62);
 const v=sp(V[3],V[4],q,t,1.6);gauge(v,{k:t>q+1.2?5:4,lab:t<q?fmt(V[3]):fmt(v),col:CO[4]});chip('5 · SOL NA GALÁXIA',CO[4],ss(0,.3,u));
 if(t>=q3-.05)panel('UMA VOLTA','+200 MILHÕES DE ANOS',CO[4],ss(q3,q3+.4,t));else if(t>=q2-.05)panel('SONDA 692 MIL','SOL 720 MIL',CO[4],ss(q2,q2+.4,t))}
if(n=='luz'){S=sL;const q=at('é a luz'),q1=at('300 mil km/s'),q2=at('Em um segundo');e6.m.rotation.y=t*.2;
 streaks.forEach(k=>{const x=((t*k.v+k.ph)%9)-4.5;k.position.set(x,k.y0,-1);k.scale.set(2.6,.05,1);k.visible=t<q2});
 const L=7.5*cl((t-q2)/2.8),a=L*6.283+1.2,R=.78;bead.visible=beadC.visible=t>q2-.2;bead.position.set(R*Math.cos(a),R*Math.sin(a),0);beadC.position.copy(bead.position);ringL.material.opacity=.5*ss(q2,q2+.4,t);
 bTr.forEach((k,j)=>{const b=a-(j+1)*.09;k.visible=t>q2;k.position.set(R*Math.cos(b),R*Math.sin(b),0)});
 const f=ss(q+.2,q+1.1,t),v=Math.pow(10,mix(Math.log10(V[4]),Math.log10(V[5]),f)),sh=f>.98?.03*Math.sin(t*40)*(1-ss(q+1.1,q+2.2,t)):0,fl=ss(q+.9,q+1.1,t)*(1-ss(q+1.3,q+2.4,t));
 const sk=.04*fl;cx=sk*Math.sin(t*47);cy=.5+sk*Math.cos(t*41);
 gauge(v,{k:t>q+1.2?6:5,lab:t<q1?(t<q+.2?fmt(V[4]):fmt(v)):'300 mil km/s',col:'#e8f6ff',sh,over:fl});chip('6 · LUZ',CO[5],ss(0,.3,u));
 if(t>=q2-.05)panel('VOLTAS NA TERRA EM 1 s',L.toFixed(1).replace('.',','),'#bfe8ff',ss(q2,q2+.3,t));else panel('EM KM/H','1,08 BILHÃO','#bfe8ff',ss(q1+.4,q1+.8,t))}
if(n=='fim'){S=sF;const q=at('Comenta de 1 a 6');warp.forEach(k=>{const f=(k.f+t*k.v)%1,r=.2+f*3.2;k.position.set(k.d[0]*r,OY+.3+k.d[1]*r*1.4,-1);k.material.opacity=.8*ss(0,.15,f)});
 const k0=bk(u/.5);c2.save();c2.translate(540,200);c2.scale(k0,k0);pill(-380,-62,760,124,'rgba(6,8,18,.86)');txt('QUAL MAIS TE ASSUSTOU?',0,2,50,{col:'#fff',st:0});c2.restore();
 gauge(V[5],{x:540,y:470,r:150,k:6,lab:''});
 V.forEach((_,i)=>{const a=ss(.3+i*.15,.6+i*.15,u),y=735+i*74;pill(140,y-32,800,64,'rgba(6,8,18,.8)',a);txt(`${i+1}`,180,y+2,38,{col:CO[i],st:0,a});txt(NM[i],215,y+2,30,{al:'left',col:'#fff',st:0,a});txt(VL[i],915,y+2,30,{al:'right',col:CO[i],st:0,a})});
 panel('COMENTA','DE 1 A 6',CO[0],ss(q,q+.5,t))}
return {S,z,cx,cy,ly:ly0};}
