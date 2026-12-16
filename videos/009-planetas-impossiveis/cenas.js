// 009: 5 planetas que parecem impossiveis. Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill} from './lib.js';

// ---------- texturas ----------
const rK=ramp([[70,78,92],[120,128,140],[168,160,150],[205,196,180]]);
const tK=tex(512,(x,y,z)=>rK(cl(.5+.35*Math.sin(y*9+fb(x*2,y*6,z*2,3)*2)+.2*(fb(x*3,y*3,z*3,4)-.5))));
const rB=ramp([[6,5,7],[14,9,10],[26,12,11],[40,16,12]]);
const tB=tex(512,(x,y,z)=>rB(cl((fb(x*2,y*7,z*2,4)-.25)*1.6)));
const rH=ramp([[10,30,110],[20,70,190],[50,120,235],[150,200,255]]);
const tH=tex(1024,(x,y,z)=>{const w=fb(x*2,y*5,z*2,3);return rH(cl(.45+.35*Math.sin(y*11+w*3)+.25*(fb(x*4+w,y*9,z*4,4)-.5)))});
const rW=ramp([[60,30,20],[120,60,30],[180,100,50],[230,160,90]]);
const tW=tex(512,(x,y,z)=>rW(cl(.5+.3*Math.sin(y*8+fb(x*2,y*5,z*2,3)*2.5)+.25*(fb(x*4,y*4,z*4,4)-.5))));
const rP=ramp([[50,45,60],[95,88,105],[140,130,150]]);
const tP=tex(512,(x,y,z)=>rP(cl((fb(x*4,y*4,z*4,5)-.2)*1.5)));
const rR=ramp([[30,18,22],[60,36,34],[92,58,48]]);
const tR=tex(1024,(x,y,z)=>rR(cl((fb(x*30,y*30,z*30,5)-.2)*1.5)));
const tE=tex(512,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[16,70,150];if(Math.abs(y)>.88)c=[240,248,255];const k=ss(.52,.7,fb(x*3+9,y*5,z*3,5))*.8;return c.map(v=>mix(v,255,k))});
const bodyStar=(c,r,g)=>{const G=new X.Group();G.add(M(new X.SphereGeometry(r,40,30),new X.MeshBasicMaterial({color:c,toneMapped:false})),glow(g,r*7,.9));return G};

// ---------- 5: dois sois (orbita) ----------
const sD=mk('rgba(160,100,20,.45)','rgba(20,90,110,.55)',0);sD.add(new X.AmbientLight('#6070a0',.35));
const dl=new X.PointLight('#fff0d0',10,0,1.2);sD.add(dl);
const sys=new X.Group();sys.position.y=.75;sys.rotation.x=.5;sD.add(sys);
const sA=bodyStar('#fff1b0',.42,'#ffd060'),sB=bodyStar('#ff9a6a',.26,'#ff6a3a');sys.add(sA,sB);
const kp=planet(tK,.24,'#9fb4d0');sys.add(kp);
const kr=M(new X.TorusGeometry(1.35,.012,8,200),new X.MeshBasicMaterial({color:'#7fd3c8'}));kr.rotation.x=Math.PI/2;sys.add(kr);
// ---------- 5: dois sois (por do sol) ----------
const sD2=mk('rgba(255,120,40,.75)','rgba(120,30,90,.7)',0);sD2.st.material.opacity=.5;
const grd=M(new X.SphereGeometry(30,96,64),new X.MeshStandardMaterial({map:tR,roughness:1}),0,-31.1,0);sD2.add(grd);
const ss1=bodyStar('#fff0b8',.42,'#ffc050'),ss2=bodyStar('#ffb08a',.27,'#ff6030');sD2.add(ss1,ss2);
const dl2=new X.DirectionalLight('#ffb070',2.2);dl2.position.set(0,1,-3);sD2.add(dl2,new X.AmbientLight('#7a4060',.5));
const haze=glow('#ff7a30',9,.55);haze.position.set(0,-1,-4);sD2.add(haze);

// ---------- 4: mais preto que carvao ----------
const sE=mk('rgba(70,10,40,.45)','rgba(10,40,60,.5)',0);
const el=new X.DirectionalLight('#fff4e0',3);el.position.set(-4,3,3);sE.add(el,new X.AmbientLight('#404860',.25));
const bp=planet(tB,1.2,null);bp.position.set(-.35,.75,0);sE.add(bp);bp.m.material.emissive=new X.Color('#ff2a0a');bp.m.material.emissiveIntensity=0;bp.m.material.roughness=1;
const bpa=atm('#ff3a1a',1.38,2.2);bp.add(bpa);const bpg=glow('#ff3010',5.5,0);bpg.position.z=-1;bp.add(bpg);
const coal=new X.Group();{const ge=new X.IcosahedronGeometry(.42,1),p=ge.attributes.position;for(let i=0;i<p.count;i++){const v=new X.Vector3().fromBufferAttribute(p,i);v.multiplyScalar(.8+.35*fb(v.x*3+1,v.y*3,v.z*3,2));p.setXYZ(i,v.x,v.y,v.z)}ge.computeVertexNormals();coal.add(new X.Mesh(ge,new X.MeshStandardMaterial({color:'#3a3a3c',roughness:.55,metalness:.2,flatShading:true})))}
coal.position.set(.82,-.45,1.5);sE.add(coal);
const NR=26,rays=[...Array(NR)].map(()=>{const g=glow('#ffe9a0',.28,.9);g.ph=rnd();g.ox=(rnd()-.5)*1.6;sE.add(g);return g});

// ---------- 3: chuva de vidro ----------
const sV=mk('rgba(20,40,140,.6)','rgba(0,110,140,.5)');
const hp=planet(tH,1.5,'#5ab0ff');hp.position.set(0,.5,0);sV.add(hp);
const ep=planet(tE,.38,'#58a8ff');ep.position.set(-1.25,-.55,2);sV.add(ep);
const sV2=mk('rgba(30,90,200,.8)','rgba(10,30,90,.85)',0);sV2.st.visible=false;
const vl=new X.DirectionalLight('#ffffff',2.5);vl.position.set(2,3,5);sV2.add(vl,new X.AmbientLight('#80a0ff',.9));
const NG=90,gm=new X.InstancedMesh(new X.OctahedronGeometry(.1,0).scale(3.2,.35,.6),new X.MeshPhongMaterial({color:'#d8f4ff',specular:'#ffffff',shininess:120,transparent:true,opacity:.85,emissive:'#2a6aa0'}),NG);gm.frustumCulled=false;sV2.add(gm);
const G3=[...Array(NG)].map(()=>({x:rnd()*12,y:(rnd()-.5)*7,z:-3+rnd()*5,s:.5+rnd()*1.1,v:7+rnd()*6,r:rnd()*6}));
const NL=40,wl=new X.InstancedMesh(new X.BoxGeometry(1.6,.012,.012),new X.MeshBasicMaterial({color:'#9ec8ff',transparent:true,opacity:.45}),NL);wl.frustumCulled=false;sV2.add(wl);
const WL=[...Array(NL)].map(()=>({x:rnd()*14,y:(rnd()-.5)*7,z:-4+rnd()*4,v:10+rnd()*8}));

// ---------- 2: chuva de ferro (tambem no gancho) ----------
const sF=mk('rgba(140,50,10,.55)','rgba(30,20,70,.6)',0);sF.add(new X.AmbientLight('#303850',.25));
const fl=new X.DirectionalLight('#ffd0a0',3.2);fl.position.set(5,1.2,1.5);sF.add(fl);
const star=bodyStar('#fff0d8',.9,'#ff8a30');star.position.set(3.4,1.4,-3);sF.add(star);
const wp=planet(tW,1.3,'#ff8a3a');wp.position.set(0,.45,0);sF.add(wp);
const hot=glow('#ff7a20',3.2,0);hot.position.set(1.0,.55,.6);sF.add(hot);
const NV=40,vap=[...Array(NV)].map(()=>{const g=glow('#ffb050',.32,0);g.ph=rnd();g.dz=(rnd()-.5)*.5;g.dr=rnd()*.25;sF.add(g);return g});
const ND=70,dr=new X.InstancedMesh(new X.CapsuleGeometry(.035,.16,4,8),new X.MeshStandardMaterial({color:'#c9ccd4',metalness:.9,roughness:.25,emissive:'#3a2010'}),ND);dr.frustumCulled=false;sF.add(dr);
const DF=[...Array(ND)].map(()=>({x:-2+rnd()*2.1,z:-.5+rnd()*2.2,y:rnd()*8,v:2.2+rnd()*1.8,s:.7+rnd()*.6}));

// ---------- 1: pulsar ----------
const sP=mk('rgba(70,20,130,.6)','rgba(10,60,90,.55)',0);sP.add(new X.AmbientLight('#7060a0',.5));
const pll=new X.PointLight('#d8d0ff',9,0,1.1);sP.add(pll);
const pul=new X.Group();pul.position.y=.75;sP.add(pul);
pul.add(M(new X.SphereGeometry(.16,32,24),new X.MeshBasicMaterial({color:'#f4f0ff',toneMapped:false})),glow('#9a7aff',2.6,.9),glow('#5ad0ff',1.2,.7));
const beam=()=>new X.Mesh(new X.ConeGeometry(.42,4.2,40,1,true),new X.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:X.AdditiveBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){float a=pow(u.y,1.8)*.6;gl_FragColor=vec4(vec3(.75,.6,1.)*a,a);}'}));
const bx=new X.Group();pul.add(bx);const b1=beam();b1.position.y=2.1;b1.rotation.x=Math.PI;const b2=beam();b2.position.y=-2.1;bx.add(b1,b2);
const orbs=[[.75,.09,0],[1.25,.16,2],[1.75,.15,4.2]].map(([r,s,a0])=>{const g=new X.Group();pul.add(g);const ring=M(new X.TorusGeometry(r,.008,8,160),new X.MeshBasicMaterial({color:'#8a7ac0',transparent:true,opacity:.6}));ring.rotation.x=Math.PI/2;g.add(ring);const p=planet(tP,s,'#b8a0ff');g.add(p);return {g,p,r,a0}});
const tilt=new X.Euler(.55,0,.12);orbs.forEach(o=>o.g.rotation.copy(tilt));

const AC=['#ffcf5c','#ff5a4a','#3fa9ff','#ff8a2a','#b08cff'];
const NOMES=['Dois sóis no céu','Mais preto que carvão','Chuva de vidro','Chuva de ferro','Planetas de estrela morta'];

function chuvaFerro(t,g){const O=new X.Object3D();DF.forEach((p,j)=>{const y=((p.y-t*p.v)%8+8)%8-3.2;O.position.set(p.x,y,p.z);O.rotation.set(0,0,.15);O.scale.setScalar(p.s*g+.0001);O.updateMatrix();dr.setMatrixAt(j,O.matrix)});dr.instanceMatrix.needsUpdate=true;dr.visible=g>0}

export default function quadro({n,t,t0,t1,u,d,at,ini}){let S;const O=new X.Object3D();
let z=10,cx=0,cy=0,ly=0;
if(n=='hook'){S=sF;wp.m.rotation.y=t*.15;wp.position.set(0,-.6,0);hot.material.opacity=0;fl.intensity=3.2;vap.forEach(v=>v.material.opacity=0);
 chuvaFerro(t,ss(.3,1.4,t));z=mix(9,10,ss(0,d,u));ly=-.2;cy=-.2;
 const k=bk(.7+u/.8);c2.save();c2.translate(540,400);c2.scale(k,k);txt('5 PLANETAS',0,-70,132,{col:'#ff9a3a'});txt('QUE PARECEM',0,45,96);pill(-290,110,580,88,'#7a3cff');txt('impossíveis',0,155,56,{st:0,w:800});c2.restore();
 const q=at('chove ferro');if(t>q){const a=ss(q,q+.3,t);pill(300,1395,480,80,'rgba(8,10,20,.78)',a);txt('CHUVA DE FERRO',540,1436,44,{st:0,col:'#d8dce6',a})}}
if(n=='doissois'){const q=at('Lá o fim de tarde');
 if(t<q){S=sD;const a=t*.9;sA.position.set(Math.cos(a)*.32,0,Math.sin(a)*.32);sB.position.set(-Math.cos(a)*.55,0,-Math.sin(a)*.55);dl.position.set(0,.75,0);
  const b=t*.35;kp.position.set(Math.cos(b)*1.35,0,-Math.sin(b)*1.35);kp.m.rotation.y=t*.8;sys.rotation.x=.5;z=mix(9.4,8.6,ss(0,q-t0,u));
  const r=at('duas estrelas');if(t>r){const al=ss(r,r+.3,t);pill(250,1395,580,80,'rgba(8,10,20,.78)',al);txt('1 PLANETA · 2 ESTRELAS',540,1436,40,{st:0,col:'#ffe9b0',a:al})}}
 else{S=sD2;const e=cl((t-q)/(t1-q));ss1.position.set(-.55,mix(1.6,-.4,e),-2);ss2.position.set(.8,mix(1.1,-.85,e),-2.2);haze.material.opacity=mix(.6,.35,e);dl2.intensity=mix(2.4,1.2,e);z=8;cy=.2;ly=.3;cx=mix(-.15,.15,e)}}
if(n=='escuro'){S=sE;bp.m.rotation.y=t*.12;const q=at('carvão'),r=at('Reflete'),h=at('É tão quente');
 const ck=ss(q,q+.5,t);coal.visible=ck>0;coal.scale.setScalar(Math.max(.001,bk(ck)));coal.rotation.set(t*.4,t*.6,0);
 const hk=ss(h,h+1.2,t);bp.m.material.emissiveIntensity=hk*.09;bpg.material.opacity=hk*.3;bpa.material.uniforms.c.value.set('#ff3a1a').multiplyScalar(.45+hk*.6);
 rays.forEach(g=>{const f=(g.ph+t*.45)%1;g.position.set(mix(-2.6,-.4,f)+g.ox*.3,mix(3.2,.9,f)+g.ox,1.4);g.material.opacity=(t>r-.5&&t<h+.5)?.9*ss(0,.15,f)*(1-ss(.85,1,f)):0});
 z=mix(10,9.2,ss(0,d,u));cx=.15*Math.sin(t*.4);
 if(t>q){const al=ss(q,q+.4,t);txt("carvão",800,975,40,{col:'#cfcfd4',a:al,w:800})}
 if(t>r&&t<h+.2){const al=ss(r,r+.3,t)*(1-ss(h-.2,h+.2,t));pill(150,1395,780,64,'rgba(8,10,20,.78)',al);pill(150,1395,64,64,'#ffe08a',al);txt('LUZ DEVOLVIDA: menos de 1%',540,1428,34,{st:0,w:800,a:al})}
 if(t>h){const al=ss(h+.3,h+.8,t);pill(300,1395,480,80,'rgba(8,10,20,.78)',al);txt('BRILHA COMO BRASA',540,1436,40,{st:0,col:'#ff7a5a',a:al})}}
if(n=='vidro'){const q=at('Os cientistas');
 if(t<q){S=sV;hp.m.rotation.y=t*.2;const a=at('igual à Terra'),b=at('Só que');const ek=ss(a,a+.4,t)*(1-ss(b,b+.4,t));ep.visible=ek>0;ep.scale.setScalar(Math.max(.001,bk(ek)));ep.m.rotation.y=t*.5;
  const zk=ss(b,q,t);z=mix(10,6.2,zk);cy=mix(0,.5,zk);ly=mix(0,.5,zk);
  if(t>b){const al=ss(b+.2,b+.5,t);txt('não é oceano',540,1150,46,{col:'#bfe4ff',a:al,w:800})}}
 else{S=sV2;const e=t-q;gm.visible=true;G3.forEach((p,j)=>{const x=((p.x+e*p.v)%12)-6;O.position.set(x,p.y-x*.12,p.z);O.rotation.set(p.r+e*2,0,-.12);O.scale.setScalar(p.s*ss(0,.4,e));O.updateMatrix();gm.setMatrixAt(j,O.matrix)});gm.instanceMatrix.needsUpdate=true;
  WL.forEach((p,j)=>{const x=((p.x+e*p.v)%14)-7;O.position.set(x,p.y-x*.12,p.z);O.rotation.set(0,0,-.12);O.scale.setScalar(1);O.updateMatrix();wl.setMatrixAt(j,O.matrix)});wl.instanceMatrix.needsUpdate=true;
  txt('VIDRO',540,560,120,{col:'#e8f6ff',a:ss(q,q+.4,t)});txt('chovendo de lado',540,680,52,{col:'#bfe4ff',a:ss(q+.2,q+.6,t),w:800});
  const r=at('com ventos');if(t>r){const al=ss(r,r+.3,t),v=Math.round(7000*ss(r,r+1.6,t));pill(170,1395,740,120,'rgba(8,10,20,.8)',al);txt('VENTO',215,1455,40,{al:'left',st:0,w:800,col:'#cfd6ea',a:al});txt(v.toLocaleString('pt-BR')+' km/h',870,1457,72,{al:'right',st:0,col:'#7fd0ff',a:al})}}}
if(n=='ferro'){S=sF;wp.m.rotation.y=.4;wp.position.set(0,.45,0);const q=at('O lado de dia'),r=at('O ferro vira vapor'),c=at('cai como chuva');
 const hk=ss(q,q+.8,t);hot.material.opacity=.25+hk*.75;hot.scale.setScalar(3+hk*.6+.1*Math.sin(t*4));fl.intensity=3.2+hk;
 vap.forEach(v=>{const f=(v.ph+t*.35)%1,a=mix(.35,2.75,f),R=1.45+v.dr;v.position.set(Math.cos(a)*R,.45+Math.sin(a)*R*.55,.9+v.dz);v.material.opacity=ss(r,r+.6,t)*Math.sin(f*Math.PI)*.95});
 chuvaFerro(t,ss(c-.6,c+.4,t));z=mix(10,9.3,ss(0,d,u));cx=.1*Math.sin(t*.5);
 if(t>q){const al=ss(q,q+.3,t),v=Math.round(2400*ss(q,q+1.4,t));pill(190,1395,700,110,'rgba(8,10,20,.8)',al);txt('LADO DE DIA',230,1450,38,{al:'left',st:0,w:800,col:'#cfd6ea',a:al});txt(v.toLocaleString('pt-BR')+' °C',850,1452,66,{al:'right',st:0,col:'#ff8a3a',a:al})}
 if(t>r){txt('DIA',790,430,48,{col:'#ffb070',a:ss(r,r+.4,t)});txt('NOITE',250,430,48,{col:'#a8b4d0',a:ss(r,r+.4,t)})}}
if(n=='pulsar'||n=='fim'){S=sP;const q=n=='pulsar'?at('Ela dá mais de 160'):0,m=n=='pulsar'?at('O primeiro mundo'):0;
 const ang=n=='pulsar'?1.2*t+7.8*cl(t-q-.75,0,99):t*3;bx.rotation.set(.5,0,ang);pll.position.copy(pul.position);
 orbs.forEach((o,j)=>{const a=o.a0+t*(.9/(j+1));o.p.position.set(Math.cos(a)*o.r,0,-Math.sin(a)*o.r);o.p.m.rotation.y=t});
 if(n=='pulsar'){const zk=ss(m,m+2.2,t),P=new X.Vector3();orbs[2].p.getWorldPosition(P);z=mix(10,5.2,zk);cx=mix(0,P.x*.8,zk);cy=mix(0,P.y-.4,zk);ly=mix(0,P.y-.2,zk);
  const y9=at('em 1992');if(t>y9&&t<q){const al=ss(y9,y9+.3,t)*(1-ss(q-.3,q,t));pill(330,1395,420,100,'#b08cff',al);txt('1992',540,1446,72,{st:0,col:'#0a0a14',a:al})}
  if(t>q&&t<m){const al=ss(q,q+.3,t)*(1-ss(m-.3,m,t)),v=Math.round(160*ss(q,q+1.5,t));pill(170,1395,740,110,'rgba(8,10,20,.8)',al);txt('VOLTAS POR SEGUNDO',210,1450,34,{al:'left',st:0,w:800,col:'#cfd6ea',a:al});txt(String(v),870,1452,72,{al:'right',st:0,col:'#c8b0ff',a:al})}
  const mo=at('morta');if(t>mo){const al=ss(mo,mo+.3,t);pill(260,1395,560,90,'rgba(8,10,20,.8)',al);txt('ESTRELA MORTA',540,1441,52,{st:0,col:'#ff6a8a',a:al})}}
 else{z=10;['5','4','3','2','1'].forEach((s,j)=>{const k=bk((u-j*.1)/.35);if(u<j*.1)return;const y=330+j*150;c2.save();c2.translate(150,y);c2.scale(k,k);pill(-60,-58,810,116,'rgba(8,10,22,.82)');c2.fillStyle=AC[j];c2.beginPath();c2.arc(0,0,52,0,7);c2.fill();txt(s,0,3,62,{st:0,col:'#0a0a12'});txt(NOMES[j],85,3,44,{al:'left',st:0,w:800});c2.restore()})}}
return {S,z,cx,cy,ly};}
