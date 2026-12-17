// 010 - Uma historia so: o ouro nasceu numa batida de estrelas de neutrons. Paleta ouro, magenta, azul eletrico e platina; fundos indigo, vinho e verde-noite.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill,cam} from './lib.js';
const GLD='#ffc93c',MAG='#ff4fa0',BLU='#4cc9ff',PLT='#dfe6f2',RED='#ff6a3d',PI=Math.PI;
// ---------- texturas ----------
const rG=ramp([[120,20,10],[220,70,30],[255,130,60],[255,200,140]]);
const tGi=tex(512,(x,y,z)=>rG(cl((fb(x*4,y*4,z*4,5)-.2)*1.7)));
const rL=ramp([[60,10,0],[170,40,0],[255,110,10],[255,200,80]]);
const tLava=tex(512,(x,y,z)=>{const v=fb(x*3+5,y*3,z*3,5);return rL(cl(Math.abs(v-.5)<.05?1:(v-.25)*1.1))});
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[10,80,140].map((v,i)=>v+(l-.35)*[40,170,190][i]);if(Math.abs(y)>.88)c=[240,248,255];const k=ss(.52,.7,fb(x*3+9,y*5,z*3,5))*.8;return c.map(v=>mix(v,255,k))});
const rR=ramp([[50,40,40],[100,80,70],[140,115,95]]);
const tR=tex(256,(x,y,z)=>rR(cl((fb(x*5+2,y*5,z*5,4)-.25)*1.8)));
// ---------- pecas ----------
const goldM=()=>new X.MeshStandardMaterial({color:GLD,emissive:'#6a4200',roughness:.28,metalness:.55});
const ring=()=>{const G=new X.Group();const b=M(new X.TorusGeometry(.75,.17,40,120),goldM());G.add(b);
 const gem=M(new X.OctahedronGeometry(.2,0),new X.MeshStandardMaterial({color:'#ffffff',emissive:'#6a7a9a',roughness:.05,flatShading:true}),0,.93,0);G.add(gem);
 const sh=glow('#fff6d0',.5,.8);sh.position.set(-.45,.45,.3);G.add(sh);G.sh=sh;G.b=b;return G};
const nstar=(col)=>{const G=new X.Group();const b=M(new X.SphereGeometry(.2,40,28),new X.MeshBasicMaterial({color:'#f4fbff'}));G.add(b);const g=glow(col,1.6,.9);G.add(g);const g2=glow(col,.6,1);G.add(g2);G.b=b;G.g=g;return G};
const gem3=(col)=>M(new X.IcosahedronGeometry(.09,0),new X.MeshStandardMaterial({color:col,emissive:col==GLD?'#7a4a00':'#444a55',roughness:.25,metalness:.5,flatShading:true}));
const light=(S,c,i,x,y,z)=>{const p=new X.PointLight(c,i,0,1);p.position.set(x,y,z);S.add(p);return p};
// ---------- hook ----------
const S0=mk('rgba(110,40,140,.6)','rgba(140,90,10,.5)');const r0=ring();S0.add(r0);light(S0,'#ffe0a0',8,1.5,2,3);
const ns0=[nstar(BLU),nstar(MAG)];ns0.forEach(s=>{s.scale.setScalar(.7);S0.add(s)});
// ---------- estrela ----------
const S1=mk('rgba(120,20,60,.6)','rgba(20,40,120,.55)');
const giant=new X.Group();S1.add(giant);const gb=M(new X.SphereGeometry(1.2,64,48),new X.MeshBasicMaterial({map:tGi,toneMapped:false}));giant.add(gb);const gg=glow('#ff7040',5,.7);giant.add(gg);
const ns1=nstar(BLU);S1.add(ns1);const fl1=glow('#ffffff',1,1);S1.add(fl1);
const shell=[...Array(60)].map(()=>{const k=glow(rnd()<.5?RED:MAG,.4+rnd()*.5,.5);k.d=new X.Vector3(rnd()-.5,rnd()-.5,(rnd()-.5)*.5).normalize();k.v=.8+rnd()*1.4;S1.add(k);return k});
// cidade (predios) e cubo de acucar
const city=new X.Group();S1.add(city);[...Array(13)].forEach((_,i)=>{const h=.25+rnd()*.9;const b=M(new X.BoxGeometry(.22,h,.22),std(i%3?'#3a4a7a':'#5a6aa0',{emissive:'#101830'}),-1.45+i*.24,h/2,0);city.add(b);
 for(let k=0;k<Math.floor(h/.18);k++){const w=M(new X.PlaneGeometry(.06,.06),new X.MeshBasicMaterial({color:'#ffe9a0'}),-1.45+i*.24+(k%2?.05:-.05),.12+k*.17,.112);city.add(w)}});
const sun1=glow('#ffd070',1,.9);S1.add(sun1);
const cube=M(new X.BoxGeometry(.6,.6,.6),new X.MeshStandardMaterial({color:'#f6f4ee',emissive:'#2a2a30',roughness:.85}));S1.add(cube);const cg=glow(BLU,1.5,.5);S1.add(cg);
const slab=M(new X.BoxGeometry(3.2,.18,1.2),std('#6a5a70',{roughness:.8}));S1.add(slab);
// ---------- batida ----------
const S2=mk('rgba(30,20,120,.6)','rgba(120,20,90,.55)');const A2=nstar(BLU),B2=nstar(MAG);S2.add(A2,B2);
const trl=[...Array(2)].map((_,j)=>[...Array(18)].map((_,i)=>{const k=glow(j?MAG:BLU,.3-i*.012,.5);S2.add(k);return k}));
const fl2=glow('#ffffff',1,1);S2.add(fl2);
const ej=[...Array(150)].map(()=>{const k=glow([GLD,MAG,'#ffe9b0',PLT][Math.floor(rnd()*4)],.25+rnd()*.35,.8);const a=rnd()*6.283,e=(rnd()-.5)*1.2;k.d=new X.Vector3(Math.cos(a)*Math.cos(e),Math.sin(e)*.8,Math.sin(a)*Math.cos(e)*.6);k.v=.6+rnd()*1.6;S2.add(k);return k});
const nug=[...Array(14)].map((_,i)=>{const g=gem3(i%3?GLD:PLT);g.scale.setScalar(1.4+rnd());const a=i/14*6.283;g.a=a;g.r=.9+rnd()*.7;g.y=(rnd()-.5)*1.2;S2.add(g);return g});light(S2,'#fff0c0',6,0,1.5,3);
// ---------- prova ----------
const S3=mk('rgba(20,70,110,.6)','rgba(110,30,100,.5)');const kn=glow(BLU,2,1);S3.add(kn);const kn2=glow('#ffffff',.6,1);S3.add(kn2);
const waves=[...Array(5)].map(()=>{const r=M(new X.TorusGeometry(1,.012,6,120),new X.MeshBasicMaterial({color:'#bfe8ff',transparent:true,opacity:.6}));r.rotation.x=1.15;S3.add(r);return r});
const e3=planet(tE,.32,'#58d8ff');S3.add(e3);
const pile=[...Array(30)].map((_,i)=>{const s=M(new X.SphereGeometry(.14,24,16),i%4==3?new X.MeshStandardMaterial({color:PLT,emissive:'#3a404a',roughness:.3,metalness:.5}):goldM());s.i=i;S3.add(s);return s});light(S3,'#fff0d0',6,1,2,3);
// ---------- terra ----------
const S4=mk('rgba(120,50,10,.55)','rgba(70,20,110,.55)');
const dust=[...Array(140)].map(()=>{const k=glow(rnd()<.4?GLD:['#c08060','#ff9a60',PLT][Math.floor(rnd()*3)],.15+rnd()*.25,.8);k.r=.9+rnd()*2;k.a=rnd()*6.283;k.y=(rnd()-.5)*.8;k.s=.2+rnd()*.5;S4.add(k);return k});
const lava=new X.Group();S4.add(lava);const lv=M(new X.SphereGeometry(1.05,64,48),new X.MeshBasicMaterial({map:tLava,toneMapped:false,transparent:true,opacity:1,depthWrite:false}));lava.add(lv);const lg=glow('#ff7a20',3.4,.55);lava.add(lg);
const core=M(new X.SphereGeometry(.42,48,32),goldM());lava.add(core);const cglow=glow(GLD,1.6,.7);lava.add(cglow);
const sink=[...Array(40)].map(()=>{const k=gem3(GLD);k.scale.setScalar(.7);k.d=new X.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize();k.dl=rnd()*1.5;lava.add(k);return k});
const coat=M(new X.SphereGeometry(1.09,64,48),new X.MeshStandardMaterial({color:GLD,emissive:'#5a3a00',roughness:.3,metalness:.5,transparent:true,opacity:.0}));lava.add(coat);light(S4,'#fff0d0',5,2,2,3);
// ---------- chuva ----------
const S5=mk('rgba(10,60,110,.6)','rgba(110,20,80,.5)');const e5=planet(tE,1.05,'#58d8ff');S5.add(e5);
const mets=[...Array(9)].map((_,i)=>{const G=new X.Group();const r=M(new X.DodecahedronGeometry(.09+rnd()*.05,0),new X.MeshStandardMaterial({map:tR,emissive:'#3a1a00',roughness:.9}));G.add(r);
 const tl=[...Array(10)].map((_,j)=>{const k=glow(j<3?'#ffe0a0':RED,.28-j*.022,.7);k.position.set(j*.07,j*.1,0);G.add(k);return k});G.r=r;G.dl=i*.42;G.ax=-.6+rnd()*1.2;S5.add(G);
 const sp=glow(GLD,.1,1);S5.add(sp);G.sp=sp;return G});
const r5=ring();S5.add(r5);light(S5,'#ffe0a0',7,1.5,2,3);
// ---------- fim ----------
const S6=mk('rgba(140,90,10,.5)','rgba(110,30,130,.55)');const r6=ring();S6.add(r6);light(S6,'#ffe0a0',8,1.5,2,3);
const orb6=[...Array(16)].map((_,i)=>{const k=glow(i%2?GLD:MAG,.22,.8);k.a=i/16*6.283;S6.add(k);return k});
// ---------- 2D ----------
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(130,1395,820,140,'rgba(8,6,20,.86)',a);txt(lab,175,1466,34,{al:'left',st:0,w:800,col:'#f3e6ff',a});c2.save();c2.font='900 70px Montserrat';const w=c2.measureText(val).width;c2.restore();txt(val,905,1468,Math.min(70,70*430/w),{al:'right',st:0,col,a})};
const chip=(s,col,a=1,y=230,fc='#140a1e')=>{if(a<=0)return;c2.save();c2.font='900 64px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(64,64*760/tw),w=tw*fz/64+90;pill(540-w/2,y-52,w,104,col,a);txt(s,540,y+2,fz,{st:0,col:fc,a})};

export default function quadro({n,t,t0,t1,u,d,at,ini}){let S=S0,z=10,cx=0,cy=0,ly=0;
if(n=='hook'){const q=at('Olha essa');const zm=ss(q-.2,t1,t);
 r0.position.set(0,.8+.06*Math.sin(t*2),0);r0.rotation.set(.35+.1*Math.sin(t),t*.8,0);r0.scale.setScalar(mix(1,1.2,zm));r0.sh.material.opacity=.5+.5*Math.sin(t*4);
 const sh=ss(2.6,3.4,t);ns0.forEach((s,i)=>{const a=t*3+i*PI;s.position.set(Math.cos(a)*1.4,2.2+Math.sin(a)*.35,-1+Math.sin(a));s.scale.setScalar(.001+.7*sh*(1-zm))});
 z=mix(9,7,zm);cy=.8;ly=.8;
 const k=bk(u/.6);c2.save();c2.translate(540,250);c2.scale(k,k);txt('OURO FEITO',0,-60,104,{col:'#fff'});txt('NAS ESTRELAS?',0,55,104,{col:GLD});c2.restore()}
if(n=='estrela'){S=S1;const qn=at('pode sobrar'),qc=at('Do tamanho'),qm=at('mais massa'),qa=at('Um cubinho'),qb=at('1 bilhão');
 // fase 1: gigante morre e sobra a estrela de neutrons
 const die=ss(qn-.6,qn+.4,t),ph2=t>qc-.2,ph3=t>qa-.2;
 giant.visible=!ph2&&die<1;giant.position.set(0,.8,0);giant.scale.setScalar(.001+mix(1,.05,die)*(1+.04*Math.sin(t*5)));gb.rotation.y=t*.3;
 const fk=ss(qn+.2,qn+.5,t)*(1-ss(qn+.5,qn+1.4,t));fl1.position.set(0,.8,.5);fl1.scale.setScalar(.3+fk*7);fl1.material.opacity=fk;fl1.visible=!ph2;
 shell.forEach(k=>{const s=cl((t-qn-.3))*k.v*2.2;k.position.set(k.d.x*s,.8+k.d.y*s,k.d.z*s);k.material.opacity=.5*(t>qn+.3?1:0)*(1-ss(qn+.6,qn+2,t));k.visible=!ph2});
 const nsOn=ss(qn+.3,qn+.9,t);
 // fase 2: do tamanho de uma cidade, massa maior que o Sol
 city.visible=ph2&&!ph3;city.position.set(.1,.25,0);city.scale.setScalar(bk((t-qc+.1)/.5)+.001);
 sun1.visible=ph2&&!ph3;sun1.position.set(-1.2,2.1,-.5);sun1.scale.setScalar(ss(qm-.1,qm+.4,t)*1.4+.001);
 ns1.visible=!ph3;ns1.position.set(ph2?.95:0,ph2?mix(.8,1.65,ss(qc-.2,qc+.4,t)):.8,0);ns1.scale.setScalar(.001+nsOn*(ph2?1.3:1.6)*(1+.05*Math.sin(t*9)));ns1.g.material.opacity=.7+.3*Math.sin(t*12);
 // fase 3: cubo de acucar esmaga a laje
 cube.visible=cg.visible=slab.visible=ph3;const fall=ss(qa,qa+.7,t),push=ss(qb,qb+1.2,t);
 cube.position.set(0,mix(3.2,1,fall)-push*.35,0);cube.rotation.set(.3,t*.6,0);cg.position.copy(cube.position);cg.material.opacity=.4+.3*Math.sin(t*6);
 slab.position.set(0,.58-push*.35,0);slab.rotation.z=push*.12;
 z=ph3?8.5:mix(9.5,9,ss(0,d,u));cy=ph3?.9:.8;ly=cy;
 if(!ph2){chip('ESTRELA GIGANTE MORRE',RED,ss(.1,.5,u),230,'#fff');if(t>qn+.4)panel('O QUE SOBRA','estrela de nêutrons',BLU,ss(qn+.4,qn+.8,t))}
 else if(!ph3){chip('DO TAMANHO DE UMA CIDADE',BLU,ss(qc-.2,qc+.2,t));if(t>qm-.1)panel('MASSA','mais que o Sol',GLD,ss(qm-.1,qm+.3,t))}
 else{chip('UM CUBINHO DE AÇÚCAR',PLT,ss(qa-.2,qa+.2,t));if(t>qb-.1)panel('PESARIA','1 bilhão de t',GLD,ss(qb-.1,qb+.3,t))}}
if(n=='batida'){S=S2;const qb=at('até bater')+.35,qx=at('A explosão'),qo=at('vira ouro');
 const f=ss(t0,qb,t),r=mix(1.25,0,Math.pow(f,1.6)),ang=(t-t0)*mix(2.5,14,f*f)+f*f*20;const pre=t<qb;
 [A2,B2].forEach((s,i)=>{const a=ang+i*PI;s.visible=pre;s.position.set(Math.cos(a)*r,.9+Math.sin(a)*r*.35,Math.sin(a)*r*.6);s.scale.setScalar(1.1)});
 trl.forEach((L,j)=>L.forEach((k,i)=>{const a=ang+j*PI-i*.09*mix(1,.3,f),rr=mix(1.25,0,Math.pow(cl(f-i*.004),1.6));k.position.set(Math.cos(a)*rr,.9+Math.sin(a)*rr*.35,Math.sin(a)*rr*.6);k.material.opacity=.5*(1-i/18)*(pre?1:0)}));
 const fk=ss(qb-.1,qb+.15,t)*(1-ss(qb+.15,qb+1.3,t));fl2.position.set(0,.9,.4);fl2.scale.setScalar(.5+fk*9);fl2.material.opacity=fk;
 ej.forEach(k=>{const s=Math.max(0,t-qb)*k.v*.9;k.position.set(k.d.x*s,.9+k.d.y*s,k.d.z*s);k.visible=t>qb;k.material.opacity=.8*(1-ss(qb+1,qb+4,t)*.6)});
 const og=ss(qo-.2,qo+.6,t);nug.forEach((g,i)=>{g.visible=og>0;const a=g.a+t*.4;g.position.set(Math.cos(a)*g.r,.9+g.y,Math.sin(a)*g.r*.5);g.rotation.set(t*1.3+i,t,0);g.scale.setScalar(.001+bk((og*1.3-i*.02))*1.8)});
 z=mix(9.5,8.5,ss(t0,qb,t))+ss(qb,qb+1.5,t)*1.5;cy=.85;ly=.85;
 if(pre){chip('ESPIRAL DA MORTE',MAG,ss(.1,.5,u),230,'#fff');panel('DUAS','estrelas de nêutrons',BLU,ss(.6,1,u))}
 else if(t<qo-.2){chip('BUM!',GLD,ss(qb-.05,qb+.2,t));if(t>qx)panel('MATÉRIA','cheia de nêutrons',MAG,ss(qx,qx+.4,t))}
 else{chip('VIRA OURO E PLATINA',GLD,ss(qo-.2,qo+.2,t));panel('NASCE O','ouro',GLD,ss(qo+.3,qo+.7,t))}}
if(n=='prova'){S=S3;const qv=at('os cientistas viram'),qe=at('Pela estimativa'),qt=at('centenas de Terras');const ph2=t>qe-.2;
 kn.visible=kn2.visible=!ph2;kn.position.set(0,.9,0);kn2.position.set(0,.9,.1);const col=ss(t0,qe,t);kn.material.color.set(new X.Color(BLU).lerp(new X.Color(RED),col));kn.scale.setScalar(1.8+.3*Math.sin(t*3)+col*.8);
 waves.forEach((w,i)=>{const p=((t*.45+i/5)%1);w.visible=!ph2;w.position.set(0,.9,0);w.scale.setScalar(.3+p*3);w.material.opacity=.6*(1-p)});
 e3.visible=ph2;e3.position.set(-1.3,1.45,0);e3.m.rotation.y=t*.4;e3.scale.setScalar(bk((t-qe+.2)/.5)+.001);
 pile.forEach(s=>{const i=s.i,c=i%6,rw=Math.floor(i/6);const a=ss(qt-.3+i*.05,qt+i*.05,t);s.visible=ph2&&a>0;s.position.set(-.55+c*.36,2.1-rw*.33+.04*Math.sin(t*2+i),0);s.scale.setScalar(.001+bk(a))});
 z=ph2?9.2:mix(9.5,8.5,ss(0,d,u));cy=.8;ly=.8;
 if(!ph2){chip(t<qv?'2017':'VISTO PELA 1ª VEZ',BLU,ss(.1,.5,u));panel('ONDAS NO ESPAÇO','+ luz',BLU,ss(qv,qv+.4,t))}
 else{chip(t<qt?'ESTIMATIVA DA NASA':'CENTENAS DE TERRAS',GLD,ss(qe-.2,qe+.2,t));panel('EM OURO E','platina',GLD,ss(qt+.3,qt+.7,t))}}
if(n=='terra'){S=S4;const qs=at('Só que'),qf=at('o ferro afundou'),qn=at('No núcleo tem'),q4=at('4 metros');
 const form=ss(t0,qs,t);lava.position.set(0,1.05,0);lv.rotation.y=t*.25;
 lava.scale.setScalar(.001+mix(.25,.9,ss(t0+.3,qs,t)));
 dust.forEach(k=>{const a=k.a+t*k.s*(1+form*3),r=k.r*mix(1,.35,form);k.position.set(Math.cos(a)*r,1.05+k.y*(1-form)+Math.sin(a)*r*.35,Math.sin(a)*r*.5);k.material.opacity=.8*(1-ss(qs-1,qs+.3,t))});
 const cut=ss(qs,qs+.8,t);lv.material.opacity=mix(1,.38,cut);lg.material.opacity=mix(.55,.3,cut);
 const sk=ss(qf,qf+2.2,t);core.scale.setScalar(.001+mix(.05,1,sk)*cut);cglow.material.opacity=.7*sk;core.visible=cut>0;
 sink.forEach(k=>{const p=cl((t-qf-k.dl*.6)/1.4);k.visible=t>qs&&p<1;k.position.copy(k.d).multiplyScalar(mix(1,.2,p));k.rotation.set(t*2,t,0)});
 const ct=ss(q4-.3,q4+.6,t);coat.material.opacity=ct*.7;coat.visible=ct>0;
 z=mix(9.5,8.6,ss(0,d,u));cy=.85;ly=.85;
 if(t<qs-.1){chip('POEIRA DE ESTRELA',GLD,ss(.1,.5,u));panel('BOA PARTE','nasce assim',GLD,ss(.8,1.2,u))}
 else if(t<qn-.15){chip('TERRA DERRETIDA',RED,ss(qs-.1,qs+.3,t),230,'#fff');if(t>qf)panel('FERRO AFUNDA','leva o ouro',GLD,ss(qf,qf+.4,t))}
 else{chip('OURO NO NÚCLEO',GLD,ss(qn-.15,qn+.2,t));panel('DARIA PRA COBRIR','4 metros',GLD,ss(q4-.2,q4+.2,t))}}
if(n=='chuva'){S=S5;const qh=at('Uma hipótese'),qc=at('uma chuva de'),qj=at('Ou seja');const ph2=t>qj-.2;
 const sh5=ss(qj-.2,qj+.8,t);e5.position.set(0,mix(.95,.35,sh5),0);e5.m.rotation.y=t*.15;e5.scale.setScalar(mix(.85,.55,sh5));
 mets.forEach(G=>{const st=qc-.3+G.dl;const p=cl((t-st)/.9);G.visible=p>0&&p<1;const tx=G.ax,R5=1.05*e5.scale.x,ty=e5.position.y+Math.sqrt(Math.max(0,R5*R5-tx*tx))*.98;G.position.set(mix(tx+1.9,tx,p),mix(ty+2.7,ty,p),.6);G.r.rotation.set(t*3,t*2,0);
  const h=cl((t-st-.9)/.5);G.sp.visible=h>0&&h<1;G.sp.position.set(tx,ty,.75);G.sp.scale.setScalar(.2+h*1.2);G.sp.material.opacity=1-h});
 const ro=ss(qj-.1,qj+.7,t);r5.visible=ro>0;r5.position.set(0,mix(3.8,1.75,ro),1.2);r5.rotation.set(.35,t*.9,0);r5.scale.setScalar(.75);
 z=mix(9,8.4,ss(0,d,u));cy=.7;ly=.7;
 if(t<qh-.1){chip('E O OURO DAS MINAS?',GLD,ss(.1,.5,u))}
 else if(!ph2){chip('CHUVA DE METEORITOS',RED,ss(qh-.1,qh+.3,t),230,'#fff');panel('MAIS DE','200 milhões de anos',GLD,ss(qh+.2,qh+.6,t))}
 else{chip('CAIU DO CÉU',GLD,ss(qj-.2,qj+.2,t));panel('NASCEU NAS','estrelas',MAG,ss(qj+.6,qj+1,t))}}
if(n=='fim'){S=S6;r6.position.set(0,.95+.05*Math.sin(t*1.5),0);r6.rotation.set(.3,t*.7,0);r6.sh.material.opacity=.5+.5*Math.sin(t*4);
 orb6.forEach((k,i)=>{const a=k.a+t*.6;k.position.set(Math.cos(a)*1.5,.95+Math.sin(a)*.5,Math.sin(a)*.6)});z=8.4;cy=.6;ly=.6;
 const k=bk(u/.5);c2.save();c2.translate(540,320);c2.scale(k,k);pill(-440,-120,880,240,'rgba(8,6,20,.86)');txt('QUANTAS COISAS',0,-45,72,{col:'#fff',st:0});txt('DE OURO?',0,50,88,{col:GLD,st:0});c2.restore();
 ['0','1','2','3+'].forEach((s,j)=>{const a=bk((u-.4-j*.12)/.35);if(u<.4+j*.12)return;c2.save();c2.translate(240+j*200,1470);c2.scale(a,a);c2.fillStyle=[GLD,MAG,BLU,PLT][j];c2.beginPath();c2.arc(0,0,72,0,7);c2.fill();txt(s,0,3,64,{st:0,col:'#140a1e'});c2.restore()})}
return {S,z,cx,cy,ly};}
