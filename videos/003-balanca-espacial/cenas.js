// 003 - Comparacao: a mesma balanca em Plutao, Lua, Marte, Jupiter e Sol. Paleta verde-menta, coral e lilas.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill} from './lib.js';
const MINT='#5ff2b0',CORAL='#ff7a59',LIL='#b9a2ff',SUN='#ffc04a';
// texturas
const rU=ramp([[150,30,0],[240,90,5],[255,160,30],[255,225,120]]);
const tU=tex(512,(x,y,z)=>rU(cl((fb(x*7,y*7,z*7,5)-.22)*1.8)));
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[16,70,150].map((v,i)=>v+(l-.35)*[60,160,200][i]);if(Math.abs(y)>.88)c=[240,248,255];const k=ss(.52,.7,fb(x*3+9,y*5,z*3,5))*.85;return c.map(v=>mix(v,255,k))});
const rP=ramp([[120,90,70],[190,160,130],[230,215,195],[250,245,235]]);
const tP=tex(512,(x,y,z)=>rP(cl((fb(x*3+2,y*3,z*3,5)-.25)*1.7)));
const rL=ramp([[70,70,75],[120,120,125],[170,170,172],[210,210,212]]);
const tL=tex(1024,(x,y,z)=>{let v=fb(x*4,y*4,z*4,5);const cr=fb(x*14+5,y*14,z*14,3);v-=ss(.62,.7,cr)*.25;return rL(cl((v-.2)*1.7))});
const rM=ramp([[90,30,15],[160,60,30],[205,100,55],[230,150,100]]);
const tM=tex(1024,(x,y,z)=>{const v=fb(x*3,y*3,z*3,6);let c=rM(cl((v-.2)*1.7));if(Math.abs(y)>.9)c=[240,235,230];return c});
const rJ=ramp([[150,100,70],[220,190,150],[245,230,205],[190,120,80],[235,215,185],[170,110,80]]);
const tJ=tex(1024,(x,y,z)=>rJ(cl(.5+.42*Math.sin(y*14+fb(x*3,y*10,z*3,4)*2.2)+.15*(fb(x*5,y*20,z*5,3)-.5))));
// balanca: base clara, plataforma escura, visor
const mkScale=()=>{const G=new X.Group();G.add(M(new X.BoxGeometry(1.5,.16,1.15),std('#eef1f4',{roughness:.35})));
 G.add(M(new X.BoxGeometry(1.36,.04,1.0),std('#2a3340',{roughness:.6}),0,.1,0));const sc=M(new X.BoxGeometry(.42,.02,.16),new X.MeshBasicMaterial({color:MINT}),0,.13,.42);G.add(sc);G.scr=sc;return G};
// bloco de 60 kg (massa nao muda)
const tB=(()=>{const c=document.createElement('canvas');c.width=256;c.height=200;const q=c.getContext('2d');q.fillStyle='#7c6cf0';q.fillRect(0,0,256,200);q.fillStyle='#fff';q.font='900 78px Montserrat';q.textAlign='center';q.textBaseline='middle';q.fillText('60 kg',128,104);const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;return t})();
const mkBlock=()=>{const s=std('#7c6cf0',{roughness:.45}),f=new X.MeshStandardMaterial({map:tB,roughness:.45});return M(new X.BoxGeometry(.78,.6,.6),[s,s,s,s,f,s])};
// um mundo: planeta grande como chao + balanca + bloco
const world=(t,col,a,b,basic=false)=>{const S=mk(a,b,basic?0:2.6);if(basic)S.add(new X.AmbientLight('#ffffff',1.2),(()=>{const d=new X.DirectionalLight('#fff0d0',2);d.position.set(-3,4,5);return d})());
 const pl=basic?M(new X.SphereGeometry(3.3,96,64),new X.MeshBasicMaterial({map:t,toneMapped:false})):planet(t,3.3,col);if(basic){pl.m=pl}pl.position.set(0,-3.55,0);S.add(pl);
 const sc=mkScale();sc.position.set(0,-.17,0);sc.rotation.x=.38;S.add(sc);const bl=mkBlock();S.add(bl);return {S,pl,sc,bl}};
const W={pl:world(tP,'#e8d8c0','rgba(30,90,80,.55)','rgba(70,40,110,.5)'),lu:world(tL,null,'rgba(40,60,90,.55)','rgba(20,90,80,.5)'),
 ma:world(tM,'#ff9a70','rgba(110,40,30,.5)','rgba(30,80,90,.5)'),ju:world(tJ,'#ffd8a8','rgba(110,70,30,.5)','rgba(60,30,100,.55)'),
 su:world(tU,null,'rgba(140,50,10,.65)','rgba(110,20,40,.55)',true),te:world(tE,'#58a8ff','rgba(20,80,110,.55)','rgba(30,90,70,.5)')};
const sg=glow('#ff9a30',9,.75);sg.position.set(0,-3.55,-.5);W.su.S.add(sg);
// nuvens de Jupiter
const cloud=[...Array(34)].map(()=>{const k=glow(['#fff0dc','#ffd8b0','#f0c8a0'][Math.floor(rnd()*3)],.9+rnd()*.9,.55);k.x0=(rnd()-.5)*9;k.y0=-.5+rnd()*.7;k.z0=-1+rnd()*2.2;k.v=.15+rnd()*.25;W.ju.S.add(k);return k});
// setas de gravidade (Terra)
const arrow=c=>{const G=new X.Group(),m=new X.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.5});G.add(M(new X.CylinderGeometry(.05,.05,.5,12),m,0,.25,0),M(new X.ConeGeometry(.14,.26,20),m,0,-.1,0));G.children[1].rotation.x=Math.PI;return G};
const arT=[-1.2,1.2].map(x=>{const a=arrow(CORAL);a.position.set(x,.9,0);W.te.S.add(a);return a});
const arJ=[-1.3,1.3].map(x=>{const a=arrow(CORAL);a.position.set(x,1.4,0);a.scale.setScalar(1.5);W.ju.S.add(a);return a});
// faixa de planetas (gancho)
const sL=mk('rgba(20,90,80,.55)','rgba(80,40,120,.5)');const row=[[tP,.18,'#e8d8c0'],[tL,.24,null],[tM,.3,'#ff9a70'],[tJ,.62,'#ffd8a8']].map(([t,r,c],i)=>{const p=planet(t,r,c);sL.add(p);return p});
const sunL=M(new X.SphereGeometry(.9,64,48),new X.MeshBasicMaterial({map:tU,toneMapped:false}));sL.add(sunL);const sunLg=glow('#ff9a30',3.6,.8);sL.add(sunLg);
const RP=[[-1.15,-.55],[-.3,-.05],[.6,.45],[-.6,1.25],[.85,2.35]];row.forEach((p,i)=>p.position.set(RP[i][0],RP[i][1],0));sunL.position.set(...RP[4],0);sunLg.position.copy(sunL.position);
const minis=mkScale();minis.scale.setScalar(.3);sL.add(minis);const trailL=[...Array(40)].map(()=>{const k=glow(MINT,.09,.7);sL.add(k);return k});
const pathL=f=>{f=cl(f)*4;const i=Math.min(3,Math.floor(f)),e=f-i;return [mix(RP[i][0],RP[i+1][0],e),mix(RP[i][1],RP[i+1][1],e)+.35*Math.sin(e*Math.PI)]};
// 2D
const fmt=(v,dec)=>{let s=v.toFixed(dec).replace('.',',');const [a,b]=s.split(',');return a.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(b?','+b:'')};
const readout=(v,dec,col,a=1,lab='A BALANÇA MARCA')=>{if(a<=0)return;pill(215,505,650,200,'rgba(4,14,16,.86)',a);txt(lab,540,548,32,{st:0,w:800,col:'#bfe9dc',a});txt(fmt(v,dec)+' kg',540,628,104,{st:0,col,a})};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(130,1395,820,140,'rgba(4,14,16,.82)',a);txt(lab,175,1466,34,{al:'left',st:0,w:800,col:'#cfeee2',a});txt(val,905,1468,78,{al:'right',st:0,col,a})};
const chip=(s,col,a=1,y=230)=>{if(a<=0)return;c2.save();c2.font='900 64px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(64,64*780/tw),w=tw*fz/64+90;pill(540-w/2,y-52,w,104,col,a);txt(s,540,y+2,fz,{st:0,col:'#061412',a})};
// bloco quicando: h altura, p periodo
const hop=(bl,t,h,p,sq=1)=>{const f=((t%p)+p)%p/p,y=h*4*f*(1-f);bl.position.set(0,.33+y,.05);bl.rotation.set(.38,.25*Math.sin(t*.7),0);bl.scale.set(1,sq,1)};
const base=(w,t,spin=.06)=>{w.pl.m.rotation.y=t*spin;w.sc.position.y=-.17};
export default function quadro({n,t,t0,t1,u,d,at,ini}){let S,z=10,cx=0,cy=.9,ly=.35;
if(n=='hook'){const q=at('Bora levar');if(t<q-.05){const w=W.su;S=w.S;base(w,t,.04);w.sc.children[0].material.emissiveIntensity=0;w.bl.material[0].emissiveIntensity=0;w.bl.position.set(0,mix(3.5,.33,bk(cl(u/.9))),.05);w.bl.rotation.set(.38,0,0);w.bl.scale.set(1,mix(1,.9,ss(.7,1,u)),1);
  const sh=ss(.9,1.4,u)*.03;cx=sh*Math.sin(t*41);cy=.9+sh*Math.cos(t*37);z=mix(9.4,10.2,ss(0,q,t));
  const v=1680*ss(.85,2.6,u);readout(v,0,v>=1679?CORAL:SUN,ss(.5,.9,u));chip('NO SOL',SUN,ss(.1,.4,u));panel('PESSOA DE','60 kg',MINT,ss(1,1.5,u))}
 else{S=sL;const f=ss(q,t1-.3,t);row.forEach((p,i)=>p.m.rotation.y=t*.3);sunL.rotation.y=t*.2;const P=pathL(f);minis.position.set(P[0],P[1]+.22,.3);minis.rotation.set(.4,t*1.2,0);
  trailL.forEach((k,i)=>{const g=f-i*.012;k.visible=g>0;const Q=pathL(g);k.position.set(Q[0],Q[1]+.22,.3);k.material.opacity=.7*(1-i/40)});z=mix(8.8,9.4,f);cy=.75;ly=.75;
  ['PLUTÃO','LUA','MARTE','JÚPITER','SOL'].forEach((s,i)=>{const a=ss(q+.2+i*.25,q+.5+i*.25,t);const X0=[300,430,690,320,700][i],Y0=[1080,930,790,560,180][i];txt(s,X0,Y0,40,{a,col:'#fff'})})}}
if(n=='regra'){const w=W.te;S=w.S;base(w,t);hop(w.bl,0,0,1);const q=at('Seu corpo'),q2=at('O que muda');
 readout(60*ss(.1,.8,u),1,MINT,ss(0,.4,u));chip('NA TERRA',MINT,ss(.05,.35,u)*(t<q-.1?1:0));
 if(t>=q-.1&&t<q2-.1)chip('MESMA MASSA',LIL,ss(q-.1,q+.25,t));
 const a=ss(q2-.1,q2+.4,t);arT.forEach((r,i)=>{r.visible=a>0;r.scale.setScalar(a*.9);r.position.y=.95-.12*Math.abs(Math.sin(t*3+i))});if(t>=q2-.1)chip('O PUXÃO MUDA',CORAL,a);
 panel('GRAVIDADE','1× Terra',MINT,ss(.3,.8,u));z=mix(9.6,10,ss(0,d,u))}
if(n=='plutao'){const w=W.pl;S=w.S;base(w,t);hop(w.bl,u-.2,.6,3.4);chip('PLUTÃO','#f0e0c8',ss(0,.3,u));readout(3.8*ss(.2,1,u),1,MINT,ss(0,.4,u));panel('GRAVIDADE','0,06× Terra','#f0e0c8',ss(.4,.9,u));z=mix(10.2,9.4,ss(0,d,u))}
if(n=='lua'){const w=W.lu;S=w.S;base(w,t);hop(w.bl,u-.2,.5,1.1);chip('LUA','#dfe3ea',ss(0,.3,u));readout(9.9*ss(.2,1,u),1,MINT,ss(0,.4,u));panel('GRAVIDADE','0,17× Terra','#dfe3ea',ss(.4,.9,u));cx=mix(-.3,.3,ss(0,d,u))}
if(n=='marte'){const w=W.ma;S=w.S;base(w,t);hop(w.bl,u-.2,.35,.9);const q=at('Daria pra');chip('MARTE',CORAL,ss(0,.3,u));
 readout(22.7*ss(.2,1,u),1,MINT,ss(0,.4,u)*(t<q-.1?1:0));if(t>=q-.1){const a=ss(q-.1,q+.3,t);pill(215,505,650,200,'rgba(4,14,16,.86)',a);txt('CARREGA',540,548,32,{st:0,w:800,col:'#bfe9dc',a});txt('2,6× MAIS',540,628,96,{st:0,col:MINT,a})}
 panel('GRAVIDADE','0,38× Terra',CORAL,ss(.4,.9,u));z=mix(9.4,10,ss(0,d,u))}
if(n=='jupiter'){const w=W.ju;S=w.S;base(w,t,.1);const q=at('Ele nem tem'),q2=at('A balança pularia'),q3=at('Levantar da cama');
 const sink=ss(q,q+1.2,t);w.sc.position.y=-.17;w.pl.position.y=mix(-3.55,-4.3,sink);cloud.forEach(k=>{k.position.set(((k.x0+t*k.v+4.5)%9+9)%9-4.5,k.y0-.25,k.z0);k.material.opacity=.55*sink});
 const sq=t>q3?mix(1,.8,ss(q3,q3+.5,t)):1;w.bl.position.set(0,.33-.3*(1-sq),.05);w.bl.rotation.set(.38,.1*Math.sin(t*.5),0);w.bl.scale.set(1+.1*(1-sq),sq,1);
 const a=ss(q3,q3+.4,t);arJ.forEach((r,i)=>{r.visible=a>0;r.scale.setScalar(1.05*a);r.position.y=1.0-.12*Math.abs(Math.sin(t*3+i))});
 chip(t<q-.1?'JÚPITER':'SEM CHÃO: NAS NUVENS','#ffd8a8',1);
 if(t>=q2-.1)readout(141*ss(q2,q2+1,t),0,CORAL,ss(q2-.1,q2+.3,t));else readout(0,0,'#ffd8a8',ss(0,.4,u),'PESANDO...');
 panel('GRAVIDADE','2,4× Terra','#ffd8a8',ss(.4,.9,u));z=mix(10,9.2,ss(0,d,u))}
if(n=='sol'){const w=W.su;S=w.S;base(w,t,.05);const q=at('Mais de uma'),q2=at('Claro que');hop(w.bl,0,0,1,.88);w.bl.position.y=.29;
 const hot=ss(q2,q2+1.5,t);w.sc.children[0].material.emissive.set('#ff3a10');w.sc.children[0].material.emissiveIntensity=hot*.8;w.bl.material[0].emissive.set('#ff3a10');w.bl.material[0].emissiveIntensity=hot*.6;sg.scale.setScalar(9+1.2*Math.sin(t*3));
 const sh=ss(q,q+.4,t)*.035;cx=sh*Math.sin(t*43);cy=.9+sh*Math.cos(t*39);chip('SOL',SUN,ss(0,.3,u));
 if(t<q-.1)panel('GRAVIDADE','28× Terra',SUN,ss(.3,.8,u));else panel('EM TONELADAS','1,68 t',CORAL,1);
 readout(t<q?1680*ss(.3,q-t0,u)*.5:1680*mix(.5,1,ss(q,q+.8,t)),0,t>q+.8?CORAL:SUN,ss(0,.3,u))}
if(n=='fim'){const w=W.ma;S=w.S;base(w,t);hop(w.bl,u,.35,.9);z=10;
 const k=bk(u/.5);c2.save();c2.translate(540,280);c2.scale(k,k);pill(-450,-120,900,240,'rgba(4,14,16,.85)');txt('QUANTO VOCÊ',0,-45,74,{col:'#fff',st:0});txt('PESA EM MARTE?',0,50,80,{col:CORAL,st:0});c2.restore();
 const q=at('Multiplica seu');readout(0,0,MINT,0);if(t>=q-.1){const a=ss(q-.1,q+.3,t);pill(215,505,650,200,'rgba(4,14,16,.86)',a);txt('A CONTA',540,548,32,{st:0,w:800,col:'#bfe9dc',a});txt('PESO × 0,38',540,628,92,{st:0,col:MINT,a})}
 panel('COMENTA','O NÚMERO',MINT,ss(q,q+.5,t))}
return {S,z,cx,cy,ly};}
