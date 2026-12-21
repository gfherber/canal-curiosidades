// 014 - Uma historia so: a viagem da luz do centro do Sol ate o seu rosto. Paleta laranja-sol, amarelo, turquesa, coral e verde-limao (neutrino); fundos petroleo, ferrugem e ameixa.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,planet,mk,std,M,c2,txt,pill} from './lib.js';
const SUN='#ff8a1f',YEL='#ffd23f',TEA='#2ee6c8',COR='#ff5470',LIM='#b6ff3b',ICE='#d8f3ff',PI=Math.PI;
// ---------- texturas ----------
const rS=ramp([[170,40,0],[240,100,10],[255,160,40],[255,220,120]]);
const tSun=tex(512,(x,y,z)=>rS(cl((fb(x*6,y*6,z*6,5)-.25)*1.6)));
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[10,80,140].map((v,i)=>v+(l-.35)*[40,170,190][i]);if(Math.abs(y)>.88)c=[240,248,255];const k=ss(.52,.7,fb(x*3+9,y*5,z*3,5))*.8;return c.map(v=>mix(v,255,k))});
// ---------- pecas ----------
const light=(S,c,i,x,y,z)=>{const p=new X.PointLight(c,i,0,1);p.position.set(x,y,z);S.add(p);return p};
const sun=(r)=>{const G=new X.Group();const b=M(new X.SphereGeometry(r,64,48),new X.MeshBasicMaterial({map:tSun,toneMapped:false}));G.add(b);const g=glow('#ff9a30',r*4.2,.75);G.add(g);const g2=glow(YEL,r*2.4,.5);G.add(g2);G.b=b;G.g=g;return G};
const photon=(c=YEL,s=.5)=>{const G=new X.Group();const a=glow(c,s,1),b=glow('#ffffff',s*.35,1);G.add(a,b);G.a=a;return G};
const disc=(r,c,z)=>M(new X.CircleGeometry(r,96),new X.MeshBasicMaterial({color:c,toneMapped:false}),0,0,z);
// ---------- hook ----------
const S0=mk('rgba(10,90,100,.55)','rgba(150,60,10,.5)');const sun0=sun(1.05);S0.add(sun0);const e0=planet(tE,.32,'#58d8ff');S0.add(e0);light(S0,'#fff0d0',6,-1,2,3);
const beam0=[...Array(14)].map((_,i)=>{const k=glow(i?YEL:'#ffffff',.42-i*.022,.9);S0.add(k);return k});
// ---------- nucleo ----------
const S1=mk('rgba(140,40,10,.55)','rgba(90,20,90,.55)');const cut=new X.Group();S1.add(cut);
const L1=[disc(2.2,'#c23a0a',0),disc(1.55,'#ef6a12',.01),disc(.6,'#ffd04a',.02)];L1.forEach(m=>cut.add(m));const cg=glow('#fff3b0',1.8,.9);cg.position.z=.05;cut.add(cg);
const rim=M(new X.RingGeometry(2.2,2.32,96),new X.MeshBasicMaterial({color:'#ffb050',toneMapped:false}),0,0,.03);cut.add(rim);
const prot=[...Array(4)].map((_,i)=>{const s=M(new X.SphereGeometry(.16,24,16),new X.MeshBasicMaterial({color:COR,toneMapped:false}));const g=glow(COR,.6,.7);s.add(g);S1.add(s);return s});
const hel=M(new X.SphereGeometry(.26,32,20),new X.MeshBasicMaterial({color:TEA,toneMapped:false}));hel.add(glow(TEA,1,.7));S1.add(hel);
const fl1=glow('#ffffff',1,1);S1.add(fl1);const ph1=[...Array(8)].map(()=>{const p=photon(YEL,.35);S1.add(p);return p});
// ---------- labirinto ----------
const S2=mk('rgba(150,50,0,.55)','rgba(60,10,70,.6)');const L2=[disc(2.6,'#5a1606',-.02),disc(2.5,'#9a2c08',-.01)];L2.forEach(m=>S2.add(m));
const NW=320,pw=[[0,0]];for(let i=1;i<NW;i++){const a=rnd()*6.283,r=.12+rnd()*.1;let[x,y]=pw[i-1];x+=Math.cos(a)*r;y+=Math.sin(a)*r+.006;const d=Math.hypot(x,y);if(d>2.2){x*=2.2/d;y*=2.2/d}pw.push([x,y])}
const lg=new X.BufferGeometry();lg.setAttribute('position',new X.BufferAttribute(new Float32Array(pw.flatMap(([x,y])=>[x,y,.02])),3));
const path=new X.Line(lg,new X.LineBasicMaterial({color:'#ffe9a0',transparent:true,opacity:.85}));S2.add(path);
const dots=pw.map(([x,y],i)=>{const k=glow(i%7?'#ffcc66':ICE,.13,.55);k.position.set(x,y,.03);S2.add(k);return k});
const ph2=photon(YEL,.7);S2.add(ph2);const core2=glow('#fff3b0',1.2,.9);S2.add(core2);
const atoms=[...Array(40)].map(()=>{const k=M(new X.SphereGeometry(.05,10,8),new X.MeshBasicMaterial({color:'#ff9a6a'}));k.position.set((rnd()-.5)*4.4,(rnd()-.5)*4.4,.04);if(Math.hypot(k.position.x,k.position.y)>2.3)k.position.multiplyScalar(.6);S2.add(k);return k});
// ---------- bolhas ----------
const S3=mk('rgba(60,10,80,.6)','rgba(160,70,0,.55)');const top3=new X.Group();S3.add(top3);top3.add(M(new X.PlaneGeometry(6,6),new X.MeshBasicMaterial({color:'#5a1a04'}),0,0,-.02));
const cells=[];for(let r=0;r<7;r++)for(let c=0;c<6;c++){const x=-2.5+c*.95+(r%2)*.47+(rnd()-.5)*.15,y=-2.6+r*.82+(rnd()-.5)*.12;const m=M(new X.CircleGeometry(.43,6),new X.MeshBasicMaterial({color:'#ffb040',toneMapped:false}),x,y,0);m.rotation.z=rnd();m.ph=rnd()*6.283;top3.add(m);const g=glow('#fff0a0',.55,.6);g.position.set(x,y,.01);top3.add(g);m.g=g;cells.push(m)}
const side3=new X.Group();S3.add(side3);side3.add(M(new X.PlaneGeometry(4.6,3.4),new X.MeshBasicMaterial({color:'#7a2408'}),0,0,-.05));
const surf=M(new X.PlaneGeometry(4.6,.08),new X.MeshBasicMaterial({color:'#ffd27a',toneMapped:false}),0,1.7,0);side3.add(surf);
const blobs=[...Array(10)].map((_,i)=>{const s=M(new X.SphereGeometry(.22,24,16),new X.MeshBasicMaterial({color:YEL,toneMapped:false}));s.x0=-1.9+(i%5)*.95;s.ph=i*.37+(i>4?.5:0);side3.add(s);return s});
const arrows=[-1,1].map(sg=>{const G=new X.Group();const c=M(new X.TorusGeometry(.9,.03,8,60,PI*1.6),new X.MeshBasicMaterial({color:ICE,transparent:true,opacity:.6}));G.add(c);G.sg=sg;side3.add(G);return G});
// ---------- fuga ----------
const S4=mk('rgba(10,80,110,.6)','rgba(140,40,30,.5)');const sun4=sun(1.15);S4.add(sun4);const e4=planet(tE,.36,'#58d8ff');S4.add(e4);light(S4,'#fff0d0',6,-2,3,3);
const ph4=photon(YEL,.75);S4.add(ph4);const trail4=[...Array(16)].map((_,i)=>{const k=glow(YEL,.4-i*.02,.6);S4.add(k);return k});
const barL=M(new X.BoxGeometry(1,.34,.2),std(COR,{emissive:'#5a1020'}));const barS=M(new X.BoxGeometry(1,.34,.2),std(TEA,{emissive:'#0a4a40'}));S4.add(barL,barS);
// ---------- atalho ----------
const S5=mk('rgba(30,70,20,.55)','rgba(110,30,90,.55)');const sun5=sun(1.1);S5.add(sun5);
const neu=[...Array(26)].map((_,i)=>{const G=new X.Group();[...Array(7)].forEach((_,j)=>{const k=glow(j?LIM:'#ffffff',.28-j*.03,.9-j*.1);k.position.x=-j*.13;G.add(k)});G.y0=-1.4+rnd()*2.8+.9;G.ph=rnd();G.v=.55+rnd()*.25;S5.add(G);return G});
const ph5=photon(YEL,.45);S5.add(ph5);
const nail=new X.Group();S5.add(nail);const nb=M(new X.CapsuleGeometry(.62,1.6,8,24),std('#e0a07e',{roughness:.7,emissive:'#3a1a10'}),0,-.45,0);nb.scale.set(1,1,.45);nail.add(nb);
const nt=M(new X.CapsuleGeometry(.42,.42,8,24),std('#f6c8c0',{roughness:.15,emissive:'#3a2020'}),0,.2,.26);nt.scale.set(1,1,.12);nail.add(nt);light(S5,'#ffffff',5,1,2,4);
// ---------- fim ----------
const S6=mk('rgba(150,80,0,.55)','rgba(10,90,100,.55)');const sun6=sun(.95);S6.add(sun6);
const rays=[...Array(12)].map((_,i)=>{const r=M(new X.ConeGeometry(.12,.55,12),new X.MeshBasicMaterial({color:YEL,toneMapped:false}));r.a=i/12*6.283;S6.add(r);return r});
// ---------- 2D ----------
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(130,1395,820,140,'rgba(10,8,18,.86)',a);txt(lab,175,1466,34,{al:'left',st:0,w:800,col:'#ffeedd',a});c2.save();c2.font='900 70px Montserrat';const w=c2.measureText(val).width;c2.font='800 34px Montserrat';const lw=c2.measureText(lab).width;c2.restore();const room=Math.max(250,730-lw-40);txt(val,905,1468,Math.min(70,70*room/w),{al:'right',st:0,col,a})};
const chip=(s,col,a=1,y=230,fc='#1a0a04')=>{if(a<=0)return;c2.save();c2.font='900 64px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(64,64*760/tw),w=tw*fz/64+90;pill(540-w/2,y-52,w,104,col,a);txt(s,540,y+2,fz,{st:0,col:fc,a})};

export default function quadro({n,t,t0,t1,u,d,at,ini}){let S=S0,z=10,cx=0,cy=.8,ly=.8;
if(n=='hook'){const qm=at('mamute'),qo=at('Olha essa');
 sun0.position.set(-1.05,1.9,-.5);sun0.b.rotation.y=t*.2;sun0.g.material.opacity=.65+.1*Math.sin(t*3);
 e0.position.set(1.15,.55,0);e0.m.rotation.y=t*.4;
 const p=((t*.45)%1);beam0.forEach((k,i)=>{const q=cl(p-i*.012);k.position.set(mix(-.45,.95,q),mix(1.6,.7,q),.3);k.visible=q>0&&q<.98});
 const zm=ss(qo-.2,t1,t);z=mix(9.6,8.4,zm);
 const k=bk(u/.6);c2.save();c2.translate(540,250);c2.scale(k,k);txt('ESSA LUZ É',0,-60,100,{col:'#fff'});txt('MAIS VELHA?',0,55,104,{col:YEL});c2.restore();
 if(t>qm-.2)panel('PODE SER DO','tempo dos mamutes',TEA,ss(qm-.2,qm+.3,t))}
if(n=='nucleo'){S=S1;const qc=at('centro do Sol'),ql=at('Lá'),qf=at('em forma');
 const zi=ss(qc-.3,qc+1.2,t);cut.position.set(0,.8,0);cut.scale.setScalar(mix(.75,1.6,zi));cg.material.opacity=.7+.2*Math.sin(t*5);
 const fu=t>ql-.2,P=1.6,f=((t-ql)%P)/P;
 prot.forEach((s,i)=>{s.visible=fu&&f<.55;const a=i*PI/2+t*.6,r=mix(1.1,.05,ss(0,.55,f));s.position.set(Math.cos(a)*r,.8+Math.sin(a)*r,.3)});
 const fk=fu?ss(.5,.56,f)*(1-ss(.56,.8,f)):0;fl1.position.set(0,.8,.35);fl1.scale.setScalar(.4+fk*3.5);fl1.material.opacity=fk;
 hel.visible=fu&&f>.52;hel.position.set(0,.8,.32);hel.scale.setScalar(.001+bk((f-.52)/.15));
 const lo=t>qf-.4;ph1.forEach((p,i)=>{const a=i/8*6.283+.3,r=lo&&f>.55?mix(.2,2.2,ss(.55,1,f)):0;p.visible=r>0;p.position.set(Math.cos(a)*r,.8+Math.sin(a)*r,.34)});
 z=9.4;
 if(t<ql-.2){chip('CENTRO DO SOL',YEL,ss(.1,.5,u));if(t>qc+.6)panel('TEMPERATURA','15 milhões °C',SUN,ss(qc+.6,qc+1,t))}
 else{chip('HIDROGÊNIO VIRA HÉLIO',TEA,ss(ql-.2,ql+.2,t));panel('A FUSÃO SOLTA',t<qf?'energia':'luz',YEL,ss(ql+.5,ql+.9,t))}}
if(n=='labirinto'){S=S2;const qe=at('Ela é engolida'),qs=at('Essa saída');
 const oy=.8;
 const prog=ss(t0+.3,t1-.6,t),N=Math.max(2,Math.floor(prog*(NW-1))+1);
 path.position.y=oy;lg.setDrawRange(0,N);dots.forEach((k,i)=>{k.visible=i<N;k.position.y=pw[i][1]+oy;k.material.opacity=i==N-1?1:.45});
 L2.forEach(m=>m.position.y=oy);core2.position.set(0,oy,.05);
 const h=pw[N-1];ph2.position.set(h[0],h[1]+oy,.06);ph2.a.scale.setScalar(.7+.25*Math.sin(t*14));
 atoms.forEach((k,i)=>{k.position.z=.04;k.visible=t>qe-.2;k.userData.y0??=k.position.y;k.position.y=k.userData.y0+oy+.04*Math.sin(t*6+i)});
 z=mix(8.6,9.8,ss(t0,t1,t));
 if(t<qe-.2){chip('NADA DE LINHA RETA',COR,ss(.1,.5,u),230,'#fff');panel('O SOL É','denso demais',SUN,ss(.8,1.2,u))}
 else if(t<qs-.2){chip('ENGOLIDA E CUSPIDA',YEL,ss(qe-.2,qe+.2,t));panel('ISSO ACONTECE','trilhões de vezes',YEL,ss(qe+.6,qe+1,t))}
 else{chip('PRA SAIR DO SOL',TEA,ss(qs-.2,qs+.2,t));panel('LEVA','dezenas de milênios',TEA,ss(qs+.6,qs+1,t))}}
if(n=='bolhas'){S=S3;const qb=at('em bolhas'),qp=at('país'),qe=at('Elas sobem');const sd=t>qe-.2;
 top3.visible=!sd;top3.position.set(0,.8,0);top3.scale.setScalar(mix(1.4,1,ss(t0,qb,t)));
 cells.forEach(m=>{const b=.5+.5*Math.sin(t*2.2+m.ph);m.material.color.setRGB(1,.5+.3*b,.15+.15*b);m.scale.setScalar(.92+.08*b);m.g.material.opacity=.3+.4*b});
 side3.visible=sd;side3.position.set(0,.6,0);side3.scale.setScalar(bk((t-qe+.2)/.5)+.001);
 blobs.forEach(s=>{const c=((t*.35+s.ph)%1),up=c<.5,k=up?c*2:(c-.5)*2;s.position.set(s.x0+(up?0:.35),up?mix(-1.4,1.4,k):mix(1.4,-1.4,k),.05);
  s.material.color.set(new X.Color(YEL).lerp(new X.Color('#b8240a'),up?ss(.7,1,k):1-ss(.6,1,k)*0));s.scale.setScalar(up?1:.75)});
 arrows.forEach((G,i)=>{G.position.set(i?1.15:-1.15,0,.1);G.rotation.z=G.sg*t*.8});
 z=sd?8.6:9.6;cy=sd?.6:.8;ly=cy;
 if(!sd){chip('BOLHAS DE GÁS QUENTE',SUN,ss(qb-.3,qb+.1,t));if(t>qp-.2)panel('CADA UMA DO','tamanho de um país',YEL,ss(qp-.2,qp+.2,t))}
 else{chip('SOBE, ESFRIA, AFUNDA',TEA,ss(qe-.2,qe+.2,t));panel('PARECE','sopa fervendo',SUN,ss(qe+1,qe+1.4,t))}}
if(n=='fuga'){S=S4;const qs=at('se solta'),qd=at('Daí até'),qm=at('pra sair de casa');const ph3=t>qm-.2;
 sun4.position.set(-1.2,2.25,-.3);sun4.b.rotation.y=t*.2;e4.position.set(1.05,.45,0);e4.m.rotation.y=t*.4;
 const out=ss(qs-.2,qs+.4,t),go=ss(qd,qd+2.2,t);const sx=mix(-1.2,-.35,out),sy=mix(2.25,1.5,out);
 const px=mix(sx,.85,go),py=mix(sy,.6,go);ph4.visible=!ph3&&out>0;ph4.position.set(px,py,.4);ph4.scale.setScalar(.6+.3*Math.sin(t*10));
 trail4.forEach((k,i)=>{const q=cl(go-i*.02);k.visible=!ph3&&go>0&&go<1;k.position.set(mix(sx,.85,q),mix(sy,.6,q),.38)});
 const b=ss(qm-.2,qm+.6,t),b2=ss(qm+1.2,qm+1.8,t);barL.visible=barS.visible=ph3;
 barL.scale.x=.01+3.0*b;barL.position.set(-1.7+barL.scale.x/2,1.5,.5);barS.scale.x=.01+.12*b2;barS.position.set(-1.7+barS.scale.x/2,.95,.5);
 sun4.visible=e4.visible=true;if(ph3){sun4.visible=false;e4.visible=false}
 z=9.6;
 if(t<qd-.2){chip('A LUZ ESCAPA!',YEL,ss(.1,.5,u));panel('SUPERFÍCIE','5.500 °C',SUN,ss(.9,1.3,u))}
 else if(!ph3){chip('RUMO À TERRA',TEA,ss(qd-.2,qd+.2,t));panel('A VIAGEM LEVA','só 8 minutos',TEA,ss(qd+1,qd+1.4,t))}
 else{chip('SAIR DE CASA × RESTO',COR,ss(qm-.2,qm+.2,t),230,'#fff');
  txt('milhares de anos',540,640,52,{col:COR,a:b});if(b2>0)txt('8 minutos',540,990,52,{col:TEA,a:b2})}}
if(n=='atalho'){S=S5;const qu=at('Pela unha'),qn=at('E você nem');const ph2=t>qu-.2;
 sun5.visible=!ph2;sun5.position.set(0,.8,-.4);sun5.b.rotation.y=t*.2;sun5.g.material.opacity=.55;
 ph5.visible=!ph2;const w=t*1.3;ph5.position.set(.35*Math.sin(w*3.1)+.2*Math.sin(w*7.3),.8+.35*Math.cos(w*2.7)+.2*Math.cos(w*5.9),.9);
 nail.visible=ph2;nail.position.set(0,.85,0);nail.rotation.set(.2+.06*Math.sin(t),.25*Math.sin(t*.7),0);nail.scale.setScalar(.001+bk((t-qu+.2)/.5)*1.3);
 neu.forEach(G=>{const p=((t*G.v+G.ph)%1);G.position.set(mix(-3,3.2,p),G.y0,ph2?.6:.95)});
 z=9.4;
 if(!ph2){chip('NEUTRINO: ATALHO',LIM,ss(.1,.5,u));panel('ATRAVESSA','o Sol inteiro',LIM,ss(1.2,1.6,u))}
 else if(t<qn-.2){chip('NA UNHA DO DEDÃO',LIM,ss(qu-.2,qu+.2,t));panel('POR SEGUNDO','100 bilhões',LIM,ss(qu+1.4,qu+1.8,t))}
 else{chip('E VOCÊ NEM SENTE',ICE,ss(qn-.2,qn+.2,t));panel('POR SEGUNDO','100 bilhões',LIM)}}
if(n=='fim'){S=S6;sun6.position.set(0,1.1,0);sun6.scale.setScalar(.85);sun6.b.rotation.y=t*.2;rays.forEach((r,i)=>{const a=r.a+t*.4,R=1.2+.08*Math.sin(t*3+i);r.position.set(Math.cos(a)*R,1.1+Math.sin(a)*R,0);r.scale.setScalar(.8);r.rotation.z=a-PI/2});z=8.6;
 const k=bk(u/.5);c2.save();c2.translate(540,320);c2.scale(k,k);pill(-440,-120,880,240,'rgba(10,8,18,.86)');txt('QUANTAS HORAS',0,-45,72,{col:'#fff',st:0});txt('DE SOL HOJE?',0,50,88,{col:YEL,st:0});c2.restore();
 ['0','1','2','3+'].forEach((s,j)=>{const a=bk((u-.4-j*.12)/.35);if(u<.4+j*.12)return;c2.save();c2.translate(240+j*200,1470);c2.scale(a,a);c2.fillStyle=[YEL,TEA,COR,LIM][j];c2.beginPath();c2.arc(0,0,72,0,7);c2.fill();txt(s,0,3,64,{st:0,col:'#1a0a04'});c2.restore()})}
return {S,z,cx,cy,ly};}
