// 013: 5 coisas de Marte que parecem mentira. Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill,cam} from './lib.js';

// ---------- texturas ----------
const rM=ramp([[70,28,16],[128,52,26],[176,86,44],[206,128,78],[226,170,120]]);
const tM=tex(1024,(x,y,z)=>{let c=rM(cl(.5+.55*(fb(x*2,y*2,z*2,5)-.5)+.25*(fb(x*7,y*7,z*7,4)-.5)));
 const lo=Math.atan2(z,x),cw=.028*(.6+.8*fb(x*9,y*9,z*9,3))*ss(-.95,-.6,lo)*(1-ss(.6,.95,lo)),cv=1-ss(cw*.4,cw,Math.abs(y+.12+.04*Math.sin(lo*3)));c=c.map(v=>v*(1-.5*cv));
 const p=ss(.86,.92,Math.abs(y)+.05*fb(x*6,y*6,z*6,3));return c.map(v=>mix(v,245,p))});
const rG=ramp([[60,26,16],[110,48,26],[150,72,40],[180,104,64]]);
const tG2=tex(1024,(x,y,z)=>rG(cl((fb(x*40,y*40,z*40,5)-.2)*1.4)));
const rI=ramp([[70,60,70],[150,160,185],[215,228,245],[245,250,255]]);
const tI=tex(1024,(x,y,z)=>rI(cl(.55+.6*(fb(x*35,y*35,z*35,5)-.5))));
const rP=ramp([[50,46,44],[92,86,80],[130,122,112]]);
const lumpy=(r,s)=>{const ge=new X.IcosahedronGeometry(r,3),p=ge.attributes.position;for(let i=0;i<p.count;i++){const v=new X.Vector3().fromBufferAttribute(p,i);v.x*=1.35;v.multiplyScalar(.82+.32*fb(v.x*4+s,v.y*4,v.z*4,3));p.setXYZ(i,v.x,v.y,v.z)}ge.computeVertexNormals();return ge};

// projeta um ponto 3D pra coordenada da tela (1080x1920) com a camera desta cena
const scr=(v,cx,cy,z,ly)=>{cam.position.set(cx,cy,z);cam.lookAt(0,ly,0);cam.updateMatrixWorld();const p=v.clone().project(cam);return [(p.x+1)*540,(1-p.y)*960]};
const box=(w,lbl,val,col,a,y=1395)=>{pill(540-w/2,y,w,110,'rgba(10,8,14,.8)',a);txt(lbl,540-w/2+40,y+55,36,{al:'left',st:0,w:800,col:'#e2d8d0',a});txt(val,540+w/2-40,y+57,66,{al:'right',st:0,col,a})};

// ---------- Marte visto de longe (5, 4, 3, fim) ----------
const sMa=mk('rgba(150,50,20,.45)','rgba(20,80,100,.45)',0);
const ml=new X.DirectionalLight('#fff0e0',3);ml.position.set(-4,2.5,4);sMa.add(ml,new X.AmbientLight('#506080',.3));
const mars=planet(tM,1.45,'#ffab7a');mars.position.y=.65;sMa.add(mars);
const blueRim=atm('#5ad0ff',1.62,2.2);blueRim.material.uniforms.c.value.set('#000');mars.add(blueRim);

// ---------- 5: por do sol (Terra x Marte) ----------
const sS=mk('rgba(0,0,0,0)','rgba(0,0,0,0)',0);sS.st.visible=false;
const sky=M(new X.PlaneGeometry(60,40),new X.ShaderMaterial({uniforms:{a:{value:new X.Color()},b:{value:new X.Color()}},depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying vec2 u;void main(){gl_FragColor=vec4(mix(a,b,smoothstep(.35,.62,u.y)),1.);}'}),0,0,-20);sS.add(sky);
const gr=M(new X.SphereGeometry(30,128,64),new X.MeshStandardMaterial({map:tG2,roughness:1}),0,-31.2,0);sS.add(gr);
const sl=new X.DirectionalLight('#ffd0a0',1.2);sl.position.set(0,1,-4);sS.add(sl);const sam=new X.AmbientLight('#806050',.5);sS.add(sam);
const sun=glow('#ffffff',.55,1),halo=glow('#ffa040',5,.9),halo2=glow('#ffa040',11,.45);[sun,halo,halo2].forEach(g=>sS.add(g));
const rocks=[...Array(7)].map((_,i)=>{const r=M(lumpy(.12+rnd()*.15,i),new X.MeshStandardMaterial({color:'#7a3a20',roughness:1,flatShading:true}),(rnd()-.5)*4,-1.15+rnd()*.1,-.5+rnd()*2);sS.add(r);return r});
const dust=[...Array(40)].map(()=>{const g=glow('#e0a070',.09,0);g.ph=rnd();g.yy=-1+rnd()*3.2;g.zz=-1+rnd()*3;sS.add(g);return g});

// ---------- 4 e gancho: neve de gelo seco ----------
const sN=mk('rgba(20,60,120,.55)','rgba(40,20,70,.6)',0);
const nl=new X.DirectionalLight('#a8c8ff',1.6);nl.position.set(-2,4,3);sN.add(nl,new X.AmbientLight('#4a5a90',.7));
const ice=M(new X.SphereGeometry(30,128,64),new X.MeshStandardMaterial({map:tI,roughness:.8}),0,-31.3,0);sN.add(ice);
const NC=150,cubes=new X.InstancedMesh(new X.BoxGeometry(.09,.09,.09),new X.MeshStandardMaterial({color:'#f2fbff',roughness:.25,metalness:.1,emissive:'#4a8ab0',emissiveIntensity:.5}),NC);cubes.frustumCulled=false;sN.add(cubes);
const CP=[...Array(NC)].map(()=>({x:(rnd()-.5)*5,y:rnd()*6,z:-2.5+rnd()*4.5,v:.35+rnd()*.35,s:.6+rnd()*.8,r:rnd()*6,w:rnd()*6}));
const big=M(new X.BoxGeometry(1,1,1),new X.MeshStandardMaterial({color:'#eef8ff',roughness:.15,metalness:.05,emissive:'#5aa0d0',emissiveIntensity:.35,transparent:true,opacity:.92}),0,.8,1);sN.add(big);
const bigG=glow('#9fe0ff',3,0);big.add(bigG);
const hair=M(new X.CylinderGeometry(.55,.55,14,48),new X.MeshStandardMaterial({color:'#9a6640',roughness:.4,metalness:.1,emissive:'#3a2010',emissiveIntensity:.6}),0,-.15,0);hair.rotation.z=Math.PI/2;hair.rotation.y=.15;sN.add(hair);

// ---------- 3: canion (comparacao) ----------
const sC=mk('rgba(160,60,30,.5)','rgba(30,40,90,.5)',0);
const cl1=new X.DirectionalLight('#ffe8d0',2.6);cl1.position.set(-3,5,3);sC.add(cl1,new X.AmbientLight('#605070',.6));
const slab=new X.Group();sC.add(slab);
slab.add(M(new X.BoxGeometry(3.6,.5,2.4),new X.MeshStandardMaterial({map:tG2,roughness:1,color:'#d08a60'}),0,-.25,0));
const cMars=M(new X.BoxGeometry(1,.08,.28),new X.MeshBasicMaterial({color:'#ff6f61'}),0,.01,.5);slab.add(cMars);
const cGC=M(new X.BoxGeometry(1,.08,.28),new X.MeshBasicMaterial({color:'#ffd9a0'}),0,.01,-.6);slab.add(cGC);

// ---------- 2: vulcao ----------
const sV=mk('rgba(170,90,20,.5)','rgba(60,20,60,.55)',0);
const vl=new X.DirectionalLight('#ffe6c8',2.8);vl.position.set(-4,3,3);sV.add(vl,new X.AmbientLight('#705a70',.55));
const vg=M(new X.SphereGeometry(30,128,64),new X.MeshStandardMaterial({map:tG2,roughness:1}),0,-30.6,0);sV.add(vg);
const prof=[[0,.86],[.3,.86],[.38,.93],[.55,.9],[1.1,.62],[1.8,.24],[2.3,.04],[2.5,0]].reverse().map(([a,b])=>new X.Vector2(a,b));
const oly=M(new X.LatheGeometry(prof,96),new X.MeshStandardMaterial({color:'#c87448',roughness:.95,side:X.DoubleSide}),0,-.6,0);sV.add(oly);
const ev=new X.Group();ev.position.set(-.1,-.7,2.6);sV.add(ev);
ev.add(M(new X.ConeGeometry(.28,.346,7),new X.MeshStandardMaterial({color:'#8a8c96',roughness:.8,flatShading:true}),0,.173,0));
ev.add(M(new X.ConeGeometry(.1,.125,7),new X.MeshStandardMaterial({color:'#ffffff',roughness:.6,flatShading:true}),0,.29,0));

// ---------- 1: Fobos ----------
const sF=mk('rgba(140,30,80,.5)','rgba(20,50,100,.55)',0);
const fl=new X.DirectionalLight('#fff0e0',3);fl.position.set(-4,2,4);sF.add(fl,new X.AmbientLight('#605070',.35));
const fM=planet(tM,1.25,'#ffab7a');fM.position.set(0,.55,0);sF.add(fM);
const orb=new X.Group();orb.position.copy(fM.position);orb.rotation.set(.42,0,.12);sF.add(orb);
const fring=M(new X.TorusGeometry(1,.006,8,200),new X.MeshBasicMaterial({color:'#ff8ac8',transparent:true,opacity:.55}));fring.rotation.x=Math.PI/2;orb.add(fring);
const phob=M(lumpy(.2,3),new X.MeshStandardMaterial({color:'#8a8078',roughness:1,flatShading:true}));orb.add(phob);
const NF=220,frag=new X.InstancedMesh(new X.IcosahedronGeometry(.035,0),new X.MeshStandardMaterial({color:'#b0a49a',roughness:1,flatShading:true,emissive:'#3a2030'}),NF);frag.frustumCulled=false;orb.add(frag);
const FP=[...Array(NF)].map((_,j)=>({a:j/NF*6.283+(rnd()-.5)*.05,dr:(rnd()-.5)*.22,dy:(rnd()-.5)*.04,s:.5+rnd()*1.1,o:(rnd()-.5)*.5,r:rnd()*6}));

const AC=['#4dd8ff','#a8ffcf','#ff6f61','#ffc145','#ff4fb0'];
const NOMES=['Pôr do sol azul','Neve em cubinhos','Cânion de 4 mil km','Vulcão de 22 km','A lua condenada'];

function neve(t,g){const O=new X.Object3D();CP.forEach((p,j)=>{const y=((p.y-t*p.v)%6+6)%6-1.4;O.position.set(p.x+.15*Math.sin(t*.7+p.w),y,p.z);O.rotation.set(p.r+t*.8,p.r*2+t*.6,0);O.scale.setScalar(p.s*g+.0001);O.updateMatrix();cubes.setMatrixAt(j,O.matrix)});cubes.instanceMatrix.needsUpdate=true;cubes.visible=g>0}

export default function quadro({n,t,t0,t1,u,d,at,ini}){let S;const O=new X.Object3D();
let z=10,cx=0,cy=0,ly=0;
if(n=='hook'){S=sN;big.visible=false;hair.visible=false;neve(t,1);z=mix(7.5,6.6,ss(0,d,u));cy=.9;ly=.7;
 const k=bk(.6+u/.8);c2.save();c2.translate(540,430);c2.scale(k,k);txt('NEVE EM MARTE',0,-60,92,{col:'#a8ffcf'});pill(-250,10,500,90,'#ff4fb0');txt('em cubinhos?',0,56,54,{st:0,w:800,col:'#0a0a12'});c2.restore()}
if(n=='azul'){const q=at('Aqui ele fica');
 if(t<q){S=sMa;mars.position.set(0,.65,0);mars.m.rotation.y=t*.2;const b=at('é azul');blueRim.material.uniforms.c.value.set('#5ad0ff').multiplyScalar(ss(b,b+.6,t)*1.2);z=mix(9.5,8.6,ss(0,q-t0,u));
  if(t>b){const a=ss(b,b+.3,t);txt('AZUL?!',540,1150,80,{col:'#4dd8ff',a})}}
 else{S=sS;const l=at('Lá'),e=ss(l-.2,l+.6,t),f=cl((t-q)/(t1-q));
  sky.material.uniforms.a.value.set('#ff6a28').lerp(new X.Color('#4a3428'),e);sky.material.uniforms.b.value.set('#2a1446').lerp(new X.Color('#07090f'),e);
  const hc=new X.Color('#ffa040').lerp(new X.Color('#5ad0ff'),e);halo.material.color.copy(hc);halo2.material.color.copy(hc);
  const sy=mix(1.9,.35,ss(q,t1,t)),sx=mix(-.4,.3,f);[sun,halo,halo2].forEach(g=>g.position.set(sx,sy,-8));sun.material.color.set(e>.5?'#e8f6ff':'#fff6d0');
  sl.color.set('#ffb070').lerp(new X.Color('#a0c0e0'),e);sam.color.set('#806050').lerp(new X.Color('#3a3040'),e);
  const pd=at('a poeira fina');dust.forEach(g=>{const ff=(g.ph+t*.08)%1;g.position.set(mix(-3,3,ff),g.yy+.2*Math.sin(t+g.ph*6),g.zz);g.material.opacity=ss(pd,pd+.6,t)*.8*Math.sin(ff*Math.PI)});
  rocks.forEach((r,i)=>r.rotation.y=i);z=7;cy=.2;ly=.4;cx=mix(-.2,.2,f);
  const al1=ss(q,q+.3,t)*(1-ss(l-.3,l,t));if(al1>0){pill(330,1395,420,90,'rgba(10,8,14,.8)',al1);txt('NA TERRA',540,1440,48,{st:0,col:'#ffb070',a:al1})}
  const al2=ss(l,l+.3,t);if(al2>0){pill(330,1395,420,90,'rgba(10,8,14,.8)',al2);txt('EM MARTE',540,1440,48,{st:0,col:'#7fe0ff',a:al2})}
  if(t>pd){const a=ss(pd,pd+.4,t)*(1-ss(at('Então o céu')-.2,at('Então o céu')+.2,t));txt('poeira fina',540,1060,44,{col:'#f0c090',a,w:800})}}}
if(n=='neve'){const q=at('Nos polos'),c=at('Os flocos devem'),h=at('mais finos que');
 if(t<q){S=sMa;mars.position.set(0,.65,0);mars.m.rotation.set(mix(.2,.75,ss(0,q-t0,u)),t*.2,0);blueRim.material.uniforms.c.value.set('#000');z=mix(9.4,8,ss(0,q-t0,u));cy=.3;ly=.8}
 else if(t<c){S=sN;big.visible=false;hair.visible=false;neve(t,ss(q,q+.6,t));z=6.8;cy=.9;ly=.7;cx=.15*Math.sin(t*.4);
  const a=ss(q,q+.3,t);pill(250,1395,580,80,'rgba(10,8,14,.8)',a);txt('POLO · À NOITE',540,1436,44,{st:0,col:'#cfe8ff',a});
  const g=at('gás carbônico');if(t>g){const al=ss(g,g+.3,t);txt('gás carbônico',540,1000,56,{col:'#a8ffcf',a:al});txt('congelado',540,1070,48,{col:'#e8f4ff',a:al,w:800})}}
 else{S=sN;neve(t,1-ss(c,c+.8,t));big.visible=true;const sk=bk(ss(c,c+.6,t)),sh=mix(1,.28,ss(h,h+1,t));big.scale.setScalar(Math.max(.001,sk*sh));big.rotation.set(t*.5,t*.7,.2);
  big.position.set(mix(0,.2,ss(h,h+1,t)),mix(.9,.75,ss(h,h+1,t)),mix(1,1.3,ss(h,h+1,t)));bigG.material.opacity=.5*ss(c,c+.6,t);
  const hk=ss(h,h+.8,t);hair.visible=hk>0;hair.position.y=mix(-3,-.25,hk);z=6.2;cy=.6;ly=.5;
  const a=ss(c+.3,c+.6,t)*(1-ss(h-.2,h+.2,t));txt('floco = cubo',540,1110,56,{col:'#a8ffcf',a});
  if(t>h){const al=ss(h+.6,h+1,t);txt('FIO DE CABELO',540,1250-180,46,{col:'#ffd0a0',a:al});txt('floco',700,700,40,{col:'#a8ffcf',a:al,w:800})}}}
if(n=='canion'){const q=at('Quase dez vezes'),m=at('Uns 4 mil km');
 if(t<q){S=sMa;mars.m.rotation.set(0,mix(.9,1.65,ss(0,q-t0,u))+0*t,0);mars.position.set(0,.65,0);blueRim.material.uniforms.c.value.set('#000');
  const zk=ss(t0+.5,m,t);z=mix(9.5,6.2,zk);cy=mix(0,.4,zk);ly=mix(0,.5,zk);
  if(t>m){const a=ss(m,m+.3,t),v=Math.round(4000*ss(m,m+1.4,t));box(760,'COMPRIMENTO',v.toLocaleString('pt-BR')+' km','#ff6f61',a)}
  const p7=at('até 7 de profundidade');if(t>p7){const a=ss(p7,p7+.3,t);txt('até 7 km de fundo',540,1080,52,{col:'#ffd9a0',a})}}
 else{S=sC;slab.rotation.set(0,mix(-.08,.08,ss(q,t1,t)),0);const g1=bk(ss(q,q+.8,t)),g2=bk(ss(q+.9,q+1.5,t));
  cMars.scale.x=Math.max(.001,3.2*g1);cGC.scale.x=Math.max(.001,.32*g2);cGC.position.x=-1.6+.16;cMars.position.x=0;
  z=7.2;cy=7.2;ly=-.35;cx=0;
  const P1=new X.Vector3();cMars.getWorldPosition(P1);P1.z+=.45;const [x1,y1]=scr(P1,cx,cy,z,ly);txt('MARTE',540,y1+20,56,{col:'#ff6f61',a:ss(q,q+.5,t)});
  const P2=new X.Vector3();cGC.getWorldPosition(P2);P2.z-=.45;const [x2,y2]=scr(P2,cx,cy,z,ly);txt('GRAND CANYON',Math.max(x2+40,300),y2-20,40,{col:'#ffd9a0',a:ss(q+.9,q+1.3,t)});
  const a=ss(q+.4,q+.8,t);pill(390,1395,300,100,'#ff6f61',a);txt('10×',540,1446,72,{st:0,col:'#0a0a12',a})}}
if(n=='vulcao'){S=sV;const m=at('O Monte Olimpo'),e=at('Duas vezes e');
 const hk=ss(m-.4,m+1.8,t);oly.scale.set(1,Math.max(.001,mix(.05,1,hk)),1);oly.rotation.y=t*.05;
 const ek=bk(ss(e,e+.6,t));ev.visible=ek>0;ev.scale.setScalar(Math.max(.001,ek*.55));ev.rotation.y=t*.3;
 z=mix(6.4,5.4,ss(0,d,u));cy=mix(.9,.4,ss(0,d,u));ly=mix(-.15,-.45,ss(e,e+.9,t));cx=mix(-.2,.2,ss(0,d,u));
 const k=at('tem uns 22 km');if(t>k){const a=ss(k,k+.3,t),v=Math.round(22*ss(k,k+1.4,t));box(700,'ALTURA',v+' km','#ffc145',a*(1-ss(e,e+.4,t)))}
 if(t>e){const a=ss(e+.3,e+.7,t),P=new X.Vector3(-.1,-.48,2.6),[x,y]=scr(P,cx,cy,z,ly);txt('EVEREST',x+210,y+60,40,{col:'#e6e8f0',a});txt('8,8 km',x+210,y+105,34,{col:'#e6e8f0',a,w:800});txt('2,5×',540,470,110,{col:'#ffc145',a})}}
if(n=='fobos'){S=sF;fM.m.rotation.y=t*.15;const pu=at('Marte está puxando'),cm=at('Ela chega 2 metros'),an=at('Em 30 a 50 milhões'),dp=at('Marte vai despedaçar'),rg=at('virar um anel');
 const R=mix(2.35,1.75,ss(pu,an,t));fring.scale.setScalar(R);fring.material.opacity=.55*(1-ss(dp,dp+.6,t));
 const pa=t*.9;phob.position.set(Math.cos(pa)*R,0,-Math.sin(pa)*R);phob.rotation.set(t*.3,t*.5,0);
 const br=ss(dp+.3,dp+1.3,t);phob.visible=br<.05;
 const O2=new X.Object3D(),spread=ss(dp+.3,rg+1.2,t);FP.forEach((p,j)=>{const a=mix(pa+p.o*.3,p.a+t*.35,spread),r=mix(R,1.9,spread)+p.dr*mix(.3,1,spread);O2.position.set(Math.cos(a)*r,p.dy,-Math.sin(a)*r);O2.rotation.set(p.r+t,p.r,0);O2.scale.setScalar(br>0?p.s*br:.0001);O2.updateMatrix();frag.setMatrixAt(j,O2.matrix)});frag.instanceMatrix.needsUpdate=true;frag.visible=br>0;
 z=mix(9.5,8.6,ss(0,d,u));cx=.1*Math.sin(t*.3);
 const nm=at('Fobos');if(t>nm&&t<cm){const P=new X.Vector3();phob.getWorldPosition(P);const [x,y]=scr(P,cx,cy,z,ly),a=ss(nm,nm+.3,t)*(1-ss(cm-.3,cm,t));txt('FOBOS',x,y-70,46,{col:'#ff8ac8',a})}
 if(t>cm&&t<an){const a=ss(cm,cm+.3,t)*(1-ss(an-.3,an,t));box(700,'A CADA SÉCULO','2 m','#ff8ac8',a)}
 if(t>an&&t<dp+1){const a=ss(an,an+.3,t)*(1-ss(dp+.6,dp+1,t));pill(170,1395,740,100,'rgba(10,8,14,.8)',a);txt('30 a 50 milhões de anos',540,1446,46,{st:0,col:'#ffd0e8',a})}
 if(t>rg){const a=ss(rg,rg+.4,t);txt('UM ANEL?',540,1100,72,{col:'#ff4fb0',a})}}
if(n=='fim'){S=sMa;mars.position.set(0,-.1,-1);mars.m.rotation.set(.2,t*.25,0);blueRim.material.uniforms.c.value.set('#000');z=10;
 ['5','4','3','2','1'].forEach((s,j)=>{const k=bk((u-j*.1)/.35);if(u<j*.1)return;const y=380+j*150;c2.save();c2.translate(150,y);c2.scale(k,k);pill(-60,-58,800,116,'rgba(10,8,14,.84)');c2.fillStyle=AC[j];c2.beginPath();c2.arc(0,0,52,0,7);c2.fill();txt(s,0,3,62,{st:0,col:'#0a0a12'});txt(NOMES[j],85,3,44,{al:'left',st:0,w:800});c2.restore()})}
return {S,z,cx,cy,ly};}
