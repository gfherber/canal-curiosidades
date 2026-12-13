// 006 - Uma historia so: a agua do seu copo e mais velha que o Sol. Paleta agua-marinha, gelo, coral e lilas; fundos verde-petroleo e roxo.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill,cam} from './lib.js';
const AQ='#3fffc8',ICE='#cdf3ff',COR='#ff7a59',LIL='#b48cff',GLD='#ffc14d',PI=Math.PI;
// ---------- texturas ----------
const rU=ramp([[150,30,0],[240,90,5],[255,160,30],[255,225,120]]);
const tU=tex(512,(x,y,z)=>rU(cl((fb(x*7,y*7,z*7,5)-.22)*1.8)));
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[10,80,140].map((v,i)=>v+(l-.35)*[40,170,190][i]);if(Math.abs(y)>.88)c=[240,248,255];const k=ss(.52,.7,fb(x*3+9,y*5,z*3,5))*.8;return c.map(v=>mix(v,255,k))});
const rR=ramp([[60,45,40],[110,85,70],[150,120,95]]);
const tR=tex(256,(x,y,z)=>rR(cl((fb(x*5+2,y*5,z*5,4)-.25)*1.8)));
// ---------- pecas ----------
const dropGeo=(()=>{const p=[];for(let i=0;i<=48;i++){const a=i/48*PI;p.push(new X.Vector2(Math.max(.0001,Math.sin(a)*(1-Math.cos(a))*.5),-Math.cos(a)))}return new X.LatheGeometry(p.reverse(),72)})();
const drop=(s=1)=>{const G=new X.Group();const m=new X.Mesh(dropGeo,new X.MeshStandardMaterial({color:'#36d9c0',emissive:'#063a3a',roughness:.08,metalness:.15,transparent:true,opacity:.9}));m.rotation.x=PI;G.add(m);
 const hl=glow('#ffffff',.35,.9);hl.position.set(-.22,-.15,.55);G.add(hl);const inn=glow(AQ,1.6,.45);G.add(inn);G.scale.setScalar(s);return G};
const sun=(r)=>{const G=new X.Group();const b=M(new X.SphereGeometry(r,48,32),new X.MeshBasicMaterial({map:tU,toneMapped:false}));G.add(b);const g=glow('#ffb040',r*5.5,.75);G.add(g);G.b=b;G.g=g;return G};
const grain=()=>{const G=new X.Group();const d=M(new X.DodecahedronGeometry(.11,0),std('#7a5a48',{roughness:.9}));G.add(d);
 const ice=M(new X.IcosahedronGeometry(.19,1),new X.MeshStandardMaterial({color:ICE,emissive:'#3a6a80',roughness:.15,transparent:true,opacity:.75,flatShading:true}));G.add(ice);G.ice=ice;G.d=d;return G};
const glass=()=>{const G=new X.Group();const p=[new X.Vector2(.001,-1),new X.Vector2(.62,-1),new X.Vector2(.72,1.05),new X.Vector2(.69,1.05),new X.Vector2(.59,-.94),new X.Vector2(.001,-.94)];
 G.add(new X.Mesh(new X.LatheGeometry(p,64),new X.MeshStandardMaterial({color:'#e6f6ff',roughness:.05,metalness:.1,transparent:true,opacity:.28,side:X.DoubleSide,depthWrite:false})));
 const rim=M(new X.TorusGeometry(.705,.014,8,80),new X.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.7}),0,1.05,0);rim.rotation.x=PI/2;G.add(rim);
 // agua: faixa antiga (lilas) embaixo, agua nova (aqua) em cima
 const old=M(new X.CylinderGeometry(.6,.59,1,48),new X.MeshStandardMaterial({color:LIL,emissive:'#3a1a70',roughness:.15,transparent:true,opacity:.82}));G.add(old);
 const nw=M(new X.CylinderGeometry(.66,.6,1,48),new X.MeshStandardMaterial({color:'#36d9c0',emissive:'#063a3a',roughness:.1,transparent:true,opacity:.7}));G.add(nw);
 G.old=old;G.nw=nw;G.set=(fill,frac)=>{const y0=-.94,h=Math.max(.001,1.95*fill),ho=Math.max(.001,h*frac);old.scale.y=ho;old.position.y=y0+ho/2;nw.scale.y=Math.max(.001,h-ho);nw.position.y=y0+ho+(h-ho)/2;old.visible=frac>.005;nw.visible=fill>.005};
 const sp=[...Array(22)].map(()=>{const k=glow(rnd()<.5?LIL:'#e8d8ff',.12,.9);k.a=rnd()*6.283;k.r=rnd()*.5;k.h=rnd();k.ph=rnd()*6;G.add(k);return k});G.sp=sp;return G};
const molecule=()=>{const G=new X.Group();const O=M(new X.SphereGeometry(.5,48,32),std(COR,{roughness:.3,emissive:'#3a0d05'}));G.add(O);
 const a=52*PI/180;const H1=M(new X.SphereGeometry(.3,40,28),std('#f2f6ff',{roughness:.3}),Math.sin(a)*.62,-Math.cos(a)*.62,0);const H2=M(new X.SphereGeometry(.3,40,28),std('#f2f6ff',{roughness:.3}),-Math.sin(a)*.62,-Math.cos(a)*.62,0);G.add(H1,H2);
 const nu=M(new X.SphereGeometry(.17,32,24),std(LIL,{roughness:.3,emissive:'#2a1050'}));G.add(nu);G.H1=H1;G.H2=H2;G.nu=nu;return G};
// ---------- cena hook ----------
const S0=mk('rgba(10,90,90,.6)','rgba(70,30,120,.55)');const d0=drop(1);S0.add(d0);const sn0=sun(.32);S0.add(sn0);
// ---------- cena nuvem ----------
const S1=mk('rgba(60,20,110,.6)','rgba(10,70,80,.55)',2.2);
const NC=150,cloud=[...Array(NC)].map(()=>{const r=Math.pow(rnd(),.6)*2.1,a=rnd()*6.283;const k=glow([LIL,'#5fd0d0','#8a6ad8','#2fa8a8'][Math.floor(rnd()*4)],.6+rnd()*.9,.09+rnd()*.1);k.r=r;k.a=a;k.y=(rnd()-.5)*1.1;k.sp=.05+rnd()*.12;S1.add(k);return k});
const grains=[...Array(9)].map((_,i)=>{const g=grain();g.a=i/9*6.283+rnd()*.4;g.r=.55+rnd()*.8;g.y=(rnd()-.5)*1.4;g.rs=rnd()*6;S1.add(g);return g});
const big=grain();big.scale.setScalar(4);S1.add(big);
// ---------- cena nascimento ----------
const S2=mk('rgba(90,30,90,.55)','rgba(10,60,90,.55)',2.2);
const cl2=[...Array(130)].map(()=>{const r=.4+Math.pow(rnd(),.6)*2.2,a=rnd()*6.283;const k=glow([LIL,'#5fd0d0','#ff9a70'][Math.floor(rnd()*3)],.6+rnd()*1,.3);k.r=r;k.a=a;k.y=(rnd()-.5)*.9;S2.add(k);return k});
const sn2=sun(.55);S2.add(sn2);const fl2=glow('#fff3c8',1,1);S2.add(fl2);
const ig=[...Array(7)].map((_,i)=>{const g=grain();g.scale.setScalar(.8);g.a=i/7*6.283;g.r=1.5+(i%3)*.25;S2.add(g);return g});
// ---------- cena pista ----------
const S3=mk('rgba(10,80,100,.55)','rgba(90,20,100,.5)');const mol=molecule();S3.add(mol);
const bars=new X.Group();S3.add(bars);const bA=M(new X.BoxGeometry(.8,1,.8),std(AQ,{emissive:'#0a4a3a',roughness:.35}));const bB=M(new X.BoxGeometry(.8,1,.8),std(COR,{emissive:'#4a1505',roughness:.35}));bars.add(bA,bB);
const line=M(new X.BoxGeometry(2.8,.03,.03),new X.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.8}));bars.add(line);
const floor3=M(new X.BoxGeometry(3,.05,1.2),std('#2a3550'),0,-.6,0);bars.add(floor3);
// ---------- cena viagem ----------
const S4=mk('rgba(10,70,110,.6)','rgba(60,20,100,.5)');const e4=planet(tE,.95,'#58d8ff');S4.add(e4);
const com=new X.Group();S4.add(com);com.add(M(new X.IcosahedronGeometry(.17,1),new X.MeshStandardMaterial({color:ICE,emissive:'#2a5a70',flatShading:true})),glow(ICE,.8,.8));
const tail=[...Array(24)].map((_,i)=>{const k=glow(i%2?ICE:AQ,.35-i*.008,.6);S4.add(k);return k});
const rocks=[...Array(5)].map((_,i)=>{const r=M(new X.DodecahedronGeometry(.1+rnd()*.06,0),new X.MeshStandardMaterial({map:tR,roughness:.9,emissive:'#201010'}));r.sx=-1.9+rnd()*.5;r.sy=3.2+rnd()*.8;r.dl=i*.35;r.tx=(rnd()-.5)*.8;S4.add(r);return r});
const fl4=glow('#c8fff2',1,1);S4.add(fl4);const ocean4=atm(AQ,1.2,1.6);S4.add(ocean4);
// ---------- cena copo / fim ----------
const S5=mk('rgba(70,30,130,.55)','rgba(10,90,90,.55)');const g5=glass();S5.add(g5);const sn5=sun(.3);S5.add(sn5);const amb5=new X.PointLight('#c8b0ff',6,0,1);amb5.position.set(1.5,1,3);S5.add(amb5);
const S6=mk('rgba(10,80,90,.6)','rgba(80,30,120,.5)');const g6=glass();S6.add(g6);
// ---------- 2D ----------
const pix=(x,y,cx=0,cy=0,z=10,ly=0)=>{cam.position.set(cx,cy,z);cam.lookAt(0,ly,0);cam.updateMatrixWorld();const v=new X.Vector3(x,y,0).project(cam);return [(v.x+1)*540,(1-v.y)*960]};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(130,1395,820,140,'rgba(4,14,22,.85)',a);txt(lab,175,1466,34,{al:'left',st:0,w:800,col:'#d4f4ee',a});c2.save();c2.font='900 70px Montserrat';const w=c2.measureText(val).width;c2.restore();txt(val,905,1468,Math.min(70,70*430/w),{al:'right',st:0,col,a})};
const chip=(s,col,a=1,y=230,fc='#06121a')=>{if(a<=0)return;c2.save();c2.font='900 64px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(64,64*760/tw),w=tw*fz/64+90;pill(540-w/2,y-52,w,104,col,a);txt(s,540,y+2,fz,{st:0,col:fc,a})};
const tag=(s,x,y,col,a=1,sz=40)=>{if(a<=0)return;c2.save();c2.font=`900 ${sz}px Montserrat`;const w=c2.measureText(s).width+44;c2.restore();pill(x-w/2,y-sz*.75,w,sz*1.5,'rgba(4,14,22,.85)',a);txt(s,x,y+2,sz,{st:0,col,a})};

export default function quadro({n,t,t0,t1,u,d,at,ini}){let S=S0,z=10,cx=0,cy=0,ly=0;
if(n=='hook'){const q=at('Olha essa');const zm=ss(q-.2,t1,t);
 d0.position.set(mix(-.45,0,zm),.85+.06*Math.sin(t*2),0);d0.rotation.y=t*.6;d0.scale.setScalar(mix(1,1.15,zm));
 sn0.position.set(1.2,2.3,-1);sn0.b.rotation.y=t*.3;sn0.scale.setScalar(bk((t-1.2)/.6)*(1-zm)+.001);
 z=mix(9,6.5,zm);cy=mix(.6,.85,zm);ly=mix(.6,.85,zm);
 const k=bk(u/.6);c2.save();c2.translate(540,250);c2.scale(k,k);txt('MAIS VELHA',0,-60,100,{col:'#fff'});txt('QUE O SOL?',0,55,110,{col:GLD});c2.restore();
 panel('QUEM É MAIS VELHA?','a água',AQ,ss(.4,.9,u)*(1-zm))}
if(n=='nuvem'){S=S1;const q=at('Ela era gelada'),q2=at('Ali, a água');
 cloud.forEach(k=>{const a=k.a+t*k.sp;k.position.set(Math.cos(a)*k.r,.55+k.y+Math.sin(a)*k.r*.45,Math.sin(a)*k.r*.6-1)});
 const ic=ss(q2,q2+2.5,t),zb=ss(q2-.3,q2+1,t);
 grains.forEach(g=>{const a=g.a+t*.15;g.position.set(Math.cos(a)*g.r,.55+g.y,Math.sin(a)*g.r*.5);g.rotation.set(t*.5+g.rs,t*.4,0);g.ice.scale.setScalar(.001+ic);g.ice.visible=ic>0;g.visible=zb<.98});
 big.visible=zb>0;big.position.set(0,.6,mix(-6,2.2,zb));big.rotation.set(t*.3,t*.45,0);big.ice.scale.setScalar(.001+ss(q2+.4,q2+2.6,t));big.ice.visible=t>q2+.4;
 z=mix(9.5,10,ss(0,d,u));cy=.5;ly=.5;
 if(t<q-.15)chip('NUVEM DE GÁS E POEIRA',LIL,ss(.1,.5,u),230,'#fff');
 else if(t<q2-.15){const f=ss(q,q+1.6,t);panel('TEMPERATURA','-'+Math.round(260*f)+' °C',ICE,ss(q-.15,q+.2,t));chip('MAIS FRIA QUE FREEZER',ICE,ss(q-.15,q+.2,t))}
 else{chip('GELO NA POEIRA',AQ,ss(q2-.15,q2+.3,t));panel('ÁGUA CONGELADA','em grãos',AQ,ss(q2+.6,q2+1,t))}}
if(n=='nascimento'){S=S2;const q=at('essa nuvem desabou'),q2=at('E ficou a');const qs=at('acendeu o Sol');
 const col=ss(q-.3,qs+.2,t),on=ss(qs-.1,qs+.7,t);
 cl2.forEach(k=>{const a=k.a+t*(.1+col*.8)/Math.max(.3,k.r);const r=k.r*mix(1,.06,col);k.position.set(Math.cos(a)*r,.55+k.y*(1-col)+Math.sin(a)*r*.4,Math.sin(a)*r*.5);k.material.opacity=.16*(1-on*.85)});
 sn2.position.set(0,.55,0);sn2.scale.setScalar(.001+on*(1+.03*Math.sin(t*3)));sn2.b.rotation.y=t*.3;fl2.position.set(0,.55,.2);const fk=ss(qs-.1,qs+.2,t)*(1-ss(qs+.2,qs+1.2,t));fl2.scale.setScalar(.5+fk*6);fl2.material.opacity=fk;
 // graos de gelo em volta do Sol novo: o gelo comeca a evaporar
 const ev=ss(q2,t1,t);ig.forEach((g,i)=>{g.visible=t>q2-.3;const a=g.a+t*.25;g.position.set(Math.cos(a)*g.r,.55+Math.sin(a)*g.r*.55,Math.sin(a)*.4);g.rotation.set(t,t*.7,0);g.ice.scale.setScalar(mix(1,i%2?.35:.75,ev));g.ice.material.opacity=mix(.75,.4,ev)});
 z=mix(10.5,9.5,ss(0,d,u));cy=.5;ly=.5;
 if(t<qs-.1){panel('HÁ UNS','4,6 bilhões de anos',GLD,ss(.1,.5,u));chip('A NUVEM DESABA',LIL,ss(q-.3,q+.1,t),230,'#fff')}else if(t<q2-.15)chip('NASCE O SOL',GLD,ss(qs-.1,qs+.3,t));
 if(t>q2-.15){chip('A ÁGUA SOBREVIVEU?',COR,ss(q2-.15,q2+.3,t),230,'#fff');panel('PERTO DO SOL','gelo some',COR,ss(q2+.3,q2+.7,t))}}
if(n=='pista'){S=S3;const qh=at('É água com'),qn=at('um nêutron a mais'),qf=at('Gelo formado'),qo=at('E os oceanos'),qd=at('o disco do Sol');
 const sw=ss(qf-.3,qf+.5,t);mol.visible=sw<.99;bars.visible=sw>0;
 mol.position.set(0,.7,0);mol.scale.setScalar(1-sw+.001);mol.rotation.set(.15*Math.sin(t),.5*Math.sin(t*.6),.08*Math.sin(t*.8));
 const gh=ss(qh+.6,qh+1.6,t);mol.H1.scale.setScalar(1+gh*.45);mol.H1.material.color.set(gh>.5?LIL:'#f2f6ff');
 const nn=ss(qn-.1,qn+.5,t);mol.nu.visible=nn>0;mol.nu.scale.setScalar(bk(nn)+.001);{const a=52*PI/180,r=.62+.3*1.45*.75;mol.nu.position.set(Math.sin(a)*r+.08,-Math.cos(a)*r-.12,.28)}
 // barras
 const ph3=t>qo-.2;const hA=ph3?1.9:mix(.05,2.2,ss(qf+.2,qf+1.4,t)),hB=ph3?mix(.05,.9,ss(qd-.2,qd+1.6,t)):mix(.05,.55,ss(qf+.6,qf+1.6,t));
 bA.scale.y=hA;bA.position.set(-.75,-.58+hA/2,0);bB.scale.y=hB;bB.position.set(.75,-.58+hB/2,0);bB.material.color.set(ph3?GLD:COR);
 line.visible=ph3;line.position.y=-.58+1.9;line.material.opacity=.5+.4*Math.sin(t*6);bars.position.y=.75;bars.rotation.y=-.25+.08*Math.sin(t*.7);
 z=mix(9.4,9.8,ss(0,d,u));cy=.6;ly=.6;
 if(t<qh-.1)chip('ÁGUA PESADA',LIL,ss(.1,.5,u),230,'#fff');
 else if(t<qf-.2){ if(t>qn-.1)panel('NO HIDROGÊNIO','+1 nêutron',LIL,ss(qn-.1,qn+.3,t));chip('H₂O MAIS PESADA',LIL,1,230,'#fff')}
 else if(!ph3){const a=ss(qf+.3,qf+.8,t);const[xa,ya]=pix(-.75,-.58+.75,0,.6,z,.6),[xb]=pix(.75,0,0,.6,z,.6);tag('NO FRIO',xa,ya+55,AQ,a,48);tag('NO CALOR',xb,ya+55,COR,a,48);chip('FRIO JUNTA MAIS',AQ,a);panel('ÁGUA PESADA','muito mais',AQ,a)}
 else{const a=ss(qo-.2,qo+.3,t);const[xa,ya]=pix(-.75,-.58+.75,0,.6,z,.6),[xb]=pix(.75,0,0,.6,z,.6);tag('OCEANOS',xa,ya+55,AQ,a,48);tag('SOL JOVEM',xb,ya+55,GLD,a,48);
  chip('NÃO FECHA A CONTA',COR,a,230,'#fff');if(t>qd)panel('O SOL JOVEM FAZ','menos',GLD,ss(qd,qd+.4,t))}}
if(n=='viagem'){S=S4;const qe=at('E acabou');e4.m.rotation.y=t*.2;e4.position.set(0,.85,0);e4.scale.setScalar(.8);
 const f=cl((t-t0)/(qe+.4-t0));const cxp=mix(1.6,.25,f),cyp=mix(3.6,1.55,f);com.position.set(cxp,cyp,.4);com.visible=f<1;com.rotation.set(t,t*.6,0);
 tail.forEach((k,i)=>{k.position.set(cxp+i*.07*(1.55/2.6),cyp+i*.07,.4-i*.01);k.material.opacity=.6*(1-i/24)*(f<1?1:0)});
 rocks.forEach(r=>{const g=cl((t-t0-r.dl)/(qe+.3-t0-r.dl));r.visible=g>0&&g<1;r.position.set(mix(r.sx+.3,-.3+r.tx*.6,g),mix(r.sy-.5,1.5,g),.4);r.rotation.set(t*2,t*1.4,0)});
 const hit=ss(qe+.2,qe+.6,t)*(1-ss(qe+.6,qe+1.6,t));fl4.position.set(0,1.5,.6);fl4.scale.setScalar(.2+hit*2.5);fl4.material.opacity=hit;
 ocean4.position.copy(e4.position);ocean4.scale.setScalar(.68+.08*ss(qe+.4,qe+1.5,t));ocean4.material.uniforms.c.value.set(t>qe+.4?AQ:'#58d8ff');
 const zm=ss(qe+.3,t1,t);z=mix(9.2,7,zm);cy=mix(1.3,1.1,zm);ly=mix(1.3,1.05,zm);
 if(t<qe-.1){chip('ROCHAS E COMETAS',ICE,ss(.1,.5,u));panel('LEVANDO','gelo antigo',AQ,ss(.6,1,u))}else{chip('NOS OCEANOS',AQ,ss(qe-.1,qe+.3,t))}}
if(n=='copo'){S=S5;const qp=at('veio daquela'),qe=at('Então, no seu');
 const fill=ss(t0,t0+1.4,t)*.85,fr=t<qp-.6?0:mix(0,.3,ss(qp-.6,qp+.4,t))+.2*ss(qp+.6,qp+1.8,t)*(.5+.5*Math.sin((t-qp)*3));
 g5.set(fill,fr);g5.position.set(0,1.0,0);g5.rotation.y=t*.2;
 g5.sp.forEach(k=>{const h=-.9+fill*1.95*fr*k.h;k.position.set(Math.cos(k.a+t)*k.r,h,Math.sin(k.a+t)*k.r);k.visible=fr>.02;k.material.opacity=.6+.4*Math.sin(t*5+k.ph)});
 const so=ss(qe-.1,qe+.6,t);sn5.position.set(1.3,2.6,-1);sn5.scale.setScalar(.001+so);sn5.b.rotation.y=t*.3;
 z=mix(8.4,9,ss(0,d,u));cy=.6;ly=.6;
 if(t<qe-.15){panel('VEIO DA NUVEM','30 a 50%',LIL,ss(.1,.5,u));chip('ÁGUA DE ANTES DO SOL',LIL,ss(qp-.6,qp-.2,t),230,'#fff')}
 else{chip('MAIS VELHA QUE O SOL',GLD,ss(qe-.15,qe+.3,t));panel('IDADE DO SOL','4,6 bi anos',GLD,ss(qe+.4,qe+.8,t))}}
if(n=='fim'){S=S6;g6.set(.85*(1-ss(0,d,u)*.6),.4);g6.position.set(0,.95+.05*Math.sin(t*1.5),0);g6.rotation.set(.12,t*.3,0);g6.sp.forEach(k=>{k.position.set(Math.cos(k.a+t)*k.r,-.9+k.h*.6,Math.sin(k.a+t)*k.r);k.material.opacity=.6+.4*Math.sin(t*5+k.ph)});z=8.6;cy=.5;ly=.5;
 const k=bk(u/.5);c2.save();c2.translate(540,330);c2.scale(k,k);pill(-440,-120,880,240,'rgba(4,14,22,.85)');txt('QUANTOS COPOS',0,-45,74,{col:'#fff',st:0});txt('HOJE?',0,50,88,{col:AQ,st:0});c2.restore();
 ['1','2','3','4+'].forEach((s,j)=>{const a=bk((u-.4-j*.12)/.35);if(u<.4+j*.12)return;c2.save();c2.translate(240+j*200,1470);c2.scale(a,a);c2.fillStyle=[AQ,LIL,GLD,COR][j];c2.beginPath();c2.arc(0,0,72,0,7);c2.fill();txt(s,0,3,64,{st:0,col:'#06121a'});c2.restore()})}
return {S,z,cx,cy,ly};}
