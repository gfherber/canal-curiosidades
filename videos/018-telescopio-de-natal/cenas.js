// 018 - Uma historia so: o telescopio lancado no Natal de 2021 que se desdobrou sozinho no espaco. Paleta ouro, violeta, magenta, menta e azul-gelo; fundos indigo, ameixa, verde-petroleo e azul-noite.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,planet,mk,std,M,c2,txt,pill} from './lib.js';
const GOLD='#ffc94a',VIO='#9b6bff',MAG='#ff4fa3',MINT='#4dffc3',ICE='#8fd8ff',RED='#ff6a3d',PI=Math.PI,S3=Math.sqrt(3);
// ---------- texturas ----------
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[10,80,140].map((v,i)=>v+(l-.35)*[40,170,190][i]);if(Math.abs(y)>.88)c=[240,248,255];const k=ss(.52,.7,fb(x*3+9,y*5,z*3,5))*.8;return c.map(v=>mix(v,255,k))});
const rM=ramp([[90,90,95],[150,150,155],[200,200,205]]);const tM=tex(512,(x,y,z)=>rM(fb(x*5,y*5,z*5,5)));
// ---------- pecas ----------
const light=(S,c,i,x,y,z)=>{const p=new X.PointLight(c,i,0,1);p.position.set(x,y,z);S.add(p);return p};
const goldM=()=>std(GOLD,{metalness:.55,roughness:.3,emissive:'#6a4200'});
// espelho de 18 hexagonos (anel de 6 + anel de 12), com duas asas de 3 que dobram pra tras
function mirror(r){const G=new X.Group(),body=new X.Group();G.add(body);const pos=[];
 for(let q=-2;q<=2;q++)for(let s=-2;s<=2;s++){const d=Math.max(Math.abs(q),Math.abs(s),Math.abs(q+s));if(d<1||d>2)continue;pos.push([r*S3*(q+s/2),r*1.5*s])}
 pos.sort((a,b)=>a[0]-b[0]);const L=pos.slice(0,3),R=pos.slice(-3),C=pos.slice(3,-3);
 const hx=(x,y,par)=>{const m=M(new X.CylinderGeometry(r*.95,r*.95,r*.18,6),goldM(),x,y,0);m.rotation.x=PI/2;par.add(m);return m};
 C.forEach(([x,y])=>hx(x,y,body));
 const px=r*S3*1.25;const WL=new X.Group(),WR=new X.Group();WL.position.x=-px;WR.position.x=px;body.add(WL,WR);
 L.forEach(([x,y])=>hx(x+px,y,WL));R.forEach(([x,y])=>hx(x-px,y,WR));
 const back=M(new X.CylinderGeometry(r*2.2,r*2.2,r*.2,6),std('#2a2440',{roughness:.8}),0,0,-r*.25);back.rotation.x=PI/2;body.add(back);
 const sec=M(new X.SphereGeometry(r*.28,20,14),std('#d8d8e0',{metalness:.4,roughness:.3}),0,0,r*3.2);body.add(sec);
 [0,1,2].forEach(i=>{const a=i/3*PI*2+PI/2,bx=Math.cos(a)*r*3.3,by=Math.sin(a)*r*3.3;const len=Math.hypot(bx,by,r*3.2);const st=M(new X.CylinderGeometry(r*.03,r*.03,len,6),std('#bfc4d4'),bx/2,by/2,r*1.6);st.lookAt(0,0,r*3.2);st.rotateX(PI/2);body.add(st)});
 G.fold=f=>{WL.rotation.y=-f*PI*.62;WR.rotation.y=f*PI*.62};G.WL=WL;G.WR=WR;G.body=body;return G}
const rocket=()=>{const G=new X.Group();G.add(M(new X.CylinderGeometry(.32,.32,1.9,32),std('#f2f0f7',{roughness:.35}),0,0,0));const n=M(new X.ConeGeometry(.32,.6,32),std(MAG,{emissive:'#4a0a2a'}),0,1.25,0);G.add(n);
 [-1,1].forEach(s=>{const b=M(new X.CylinderGeometry(.13,.13,1.3,20),std('#e8e4f0'),s*.44,-.25,0);G.add(b);const c=M(new X.ConeGeometry(.13,.3,20),std('#e8e4f0'),s*.44,.55,0);G.add(c)});
 const f1=glow(GOLD,1.3,1),f2=glow('#ffffff',.6,1);f1.position.y=-1.25;f2.position.y=-1.1;G.add(f1,f2);G.f=f1;return G};
const gift=(c1,c2c)=>{const G=new X.Group(),bx=M(new X.BoxGeometry(1.6,1.2,1.6),std(c1,{roughness:.45}));G.add(bx);
 const rb=std(c2c,{metalness:.4,roughness:.3,emissive:'#3a2600'});G.add(M(new X.BoxGeometry(.22,1.22,1.62),rb),M(new X.BoxGeometry(1.62,1.22,.22),rb));
 const lid=new X.Group();lid.position.y=.75;lid.add(M(new X.BoxGeometry(1.78,.3,1.78),std(c1,{roughness:.45})),M(new X.BoxGeometry(.24,.32,1.8),rb),M(new X.BoxGeometry(1.8,.32,.24),rb));
 [-1,1].forEach(s=>{const t=M(new X.TorusGeometry(.22,.07,12,30),rb,s*.22,.32,0);t.rotation.y=s*.5;lid.add(t)});G.add(lid);G.lid=lid;return G};
// ---------- hook ----------
const S0=mk('rgba(60,30,130,.6)','rgba(150,20,90,.45)');const rk=rocket();S0.add(rk);const tr0=[...Array(16)].map((_,i)=>{const k=glow(i%3?GOLD:'#ffe2a0',.9-i*.04,.55);S0.add(k);return k});
const g0=gift(VIO,GOLD);S0.add(g0);const m0=mirror(.2);S0.add(m0);light(S0,'#ffffff',4,1.5,3,4);
const sn0=[...Array(30)].map(()=>{const k=glow('#ffffff',.08+rnd()*.08,.8);k.x0=(rnd()-.5)*4.4;k.y0=rnd()*7;k.v=.2+rnd()*.3;S0.add(k);return k});
// ---------- espelho ----------
const S1=mk('rgba(20,40,120,.6)','rgba(110,30,120,.5)');const m1=mirror(.36);S1.add(m1);light(S1,'#fff4dd',5,-2,3,5);light(S1,VIO,3,2,-1,3);
const fair=[-1,1].map(s=>{const b=M(new X.BoxGeometry(.06,2.4,.06),new X.MeshBasicMaterial({color:MAG,transparent:true,toneMapped:false}),s*.95,1.05,1.2);S1.add(b);return b});
const ball=M(new X.SphereGeometry(.42,48,32),goldM());S1.add(ball);const bg1=glow(GOLD,2,.5);S1.add(bg1);
const sizeBar=M(new X.BoxGeometry(1,.05,.05),new X.MeshBasicMaterial({color:'#ffffff',toneMapped:false}));S1.add(sizeBar);
// ---------- guardasol ----------
const S2=mk('rgba(10,70,90,.6)','rgba(90,20,110,.55)');const sh=new X.Group();S2.add(sh);
const kite=new X.Shape();kite.moveTo(-2,0);kite.lineTo(-1.1,.85);kite.lineTo(1.1,.85);kite.lineTo(2,0);kite.lineTo(1.1,-.85);kite.lineTo(-1.1,-.85);kite.closePath();
const lay=[...Array(5)].map((_,i)=>{const m=M(new X.ShapeGeometry(kite),std(i%2?'#d9c8ff':'#b8a6f0',{metalness:.5,roughness:.3,emissive:'#2a1a50',side:X.DoubleSide}),0,i*.09,0);m.rotation.x=-PI/2;m.scale.setScalar(1-i*.04);sh.add(m);return m});
const court=new X.Group();sh.add(court);const cl1=new X.MeshBasicMaterial({color:'#ffffff',transparent:true,toneMapped:false});
[[2.4,.03,0,.55],[2.4,.03,0,-.55],[.03,1.1,-1.2,0],[.03,1.1,1.2,0],[.03,1.1,0,0],[1.4,.03,0,0]].forEach(([w,h,x,y])=>{const b=M(new X.PlaneGeometry(w,h),cl1,x,y,0);court.add(b)});court.rotation.x=-PI/2;court.position.y=.4;
const m2=mirror(.2);S2.add(m2);const sun2=glow(RED,4,.9),sun2b=glow('#ffe0a0',1.6,1);S2.add(sun2,sun2b);const cold2=glow(ICE,3.5,.0);S2.add(cold2);
light(S2,'#ffffff',4,0,4,4);const hotL=light(S2,RED,0,0,-2,1);
const tube=new X.Group();S2.add(tube);tube.add(M(new X.CapsuleGeometry(.16,1.8,8,20),new X.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.35,roughness:.1})));
const merc=M(new X.CylinderGeometry(.08,.08,1,16),new X.MeshBasicMaterial({color:ICE,toneMapped:false}));tube.add(merc);const bulb=M(new X.SphereGeometry(.24,24,16),new X.MeshBasicMaterial({color:ICE,toneMapped:false}),0,-1.05,0);tube.add(bulb);
// ---------- tensao ----------
const S3s=mk('rgba(110,10,60,.6)','rgba(30,20,90,.6)');const dots=[];for(let i=0;i<344;i++){const c=i%20,r=Math.floor(i/20);const k=glow(MAG,.2,.95);k.p=[-1.62+c*.17,2.25-r*.17];k.o=rnd();S3s.add(k);dots.push(k)}
const m3=mirror(.34);S3s.add(m3);light(S3s,'#fff4dd',5,-2,3,5);light(S3s,MINT,2,2,0,3);
const chk=new X.Group();S3s.add(chk);const cm=new X.MeshBasicMaterial({color:MINT,toneMapped:false});chk.add(M(new X.BoxGeometry(.7,.22,.1),cm,-.32,-.12,0),M(new X.BoxGeometry(1.4,.22,.1),cm,.38,.2,0));chk.children[0].rotation.z=-PI/4;chk.children[1].rotation.z=PI/4.2;
const conf=[...Array(40)].map((_,i)=>{const k=glow([MINT,GOLD,VIO,ICE][i%4],.25,.9);k.a=rnd()*6.283;k.v=1+rnd()*2;S3s.add(k);return k});
const fl3=glow('#ffffff',1,1);S3s.add(fl3);
// ---------- destino ----------
const S4=mk('rgba(10,30,90,.6)','rgba(20,90,80,.5)');const e4=planet(tE,.42,'#58d8ff');S4.add(e4);e4.scale.setScalar(.75);const mo4=planet(tM,.12);S4.add(mo4);light(S4,'#fff4e0',5,-3,1,4);
const m4=mirror(.07);S4.add(m4);const wg4=glow(GOLD,.9,.8);S4.add(wg4);
const path4=[...Array(28)].map(()=>{const k=glow('#ffffff',.08,.7);S4.add(k);return k});const trav=glow(MINT,.4,1);S4.add(trav);
const gauge=new X.Group();S4.add(gauge);gauge.add(M(new X.BoxGeometry(3.3,.5,.1),std('#1c2240',{roughness:.6}),0,0,-.05));
const fill=M(new X.BoxGeometry(1,.36,.12),new X.MeshBasicMaterial({color:MINT,toneMapped:false}));gauge.add(fill);
const tick=M(new X.BoxGeometry(.05,.8,.14),new X.MeshBasicMaterial({color:GOLD,toneMapped:false}),.35,0,.02);gauge.add(tick);
// ---------- presente ----------
const S5=mk('rgba(70,10,80,.6)','rgba(10,40,100,.6)');const gal=[...Array(70)].map((_,i)=>{const G=new X.Group();const c=[ICE,VIO,GOLD,MAG,'#ffffff'][i%5];const a=glow(c,.5+rnd()*.5,.8),b=glow('#ffffff',.12,.9);G.add(a,b);a.scale.y*=.35+rnd()*.5;G.rotation.z=rnd()*PI;G.position.set((rnd()-.5)*5,(rnd()-.5)*7+.8,-1-rnd()*4);S5.add(G);return G});
const old=new X.Group();const og=glow(RED,1.2,1),oc=glow('#ffd0a0',.4,1);old.add(og,oc);old.position.set(.2,1.3,0);S5.add(old);
const m5=mirror(.14);S5.add(m5);light(S5,'#fff4dd',4,0,2,5);
const tl=new X.Group();S5.add(tl);tl.add(M(new X.BoxGeometry(3,.08,.05),new X.MeshBasicMaterial({color:'#ffffff',toneMapped:false})));
const tlA=M(new X.SphereGeometry(.1,20,14),new X.MeshBasicMaterial({color:RED,toneMapped:false}),-1.5+3*280/13800,0,.05);tl.add(tlA);tlA.add(glow(RED,.7,.9));
const tlB=M(new X.SphereGeometry(.1,20,14),new X.MeshBasicMaterial({color:MINT,toneMapped:false}),1.5,0,.05);tl.add(tlB);tlB.add(glow(MINT,.7,.9));
const bb=glow('#ffffff',.7,1);bb.position.set(-1.5,0,.05);tl.add(bb);
// ---------- fim ----------
const S6=mk('rgba(90,20,110,.6)','rgba(10,80,90,.55)');const gifts=[[VIO,GOLD],[MAG,ICE],[MINT,VIO]].map(([a,b],i)=>{const g=gift(a,b);g.scale.setScalar(.42);g.position.set(-1.05+i*1.05,1.25,0);S6.add(g);return g});light(S6,'#ffffff',4,0,3,4);
// ---------- 2D ----------
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(130,1395,820,140,'rgba(10,8,22,.86)',a);txt(lab,175,1466,34,{al:'left',st:0,w:800,col:'#eee8ff',a});c2.save();c2.font='900 70px Montserrat';const w=c2.measureText(val).width;c2.font='800 34px Montserrat';const lw=c2.measureText(lab).width;c2.restore();const room=Math.max(250,730-lw-40);txt(val,905,1468,Math.min(70,70*room/w),{al:'right',st:0,col,a})};
const chip=(s,col,a=1,y=230,fc='#140a20')=>{if(a<=0)return;c2.save();c2.font='900 64px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(64,64*760/tw),w=tw*fz/64+90;pill(540-w/2,y-52,w,104,col,a);txt(s,540,y+2,fz,{st:0,col:fc,a})};

export default function quadro({n,t,t0,t1,u,d,at,ini}){let S=S0,z=10,cx=0,cy=.8,ly=.8;
if(n=='hook'){const qu=at('Um telescópio'),qa=at('se abrir sozinho');const ph2=t>qu-.3;
 const up=ss(.2,qu-.3,t);rk.visible=!ph2;rk.position.set(0,mix(.9,4.8,up*up),0);rk.rotation.z=.06*Math.sin(t*2);rk.f.scale.setScalar(1.1+.25*Math.sin(t*25));
 tr0.forEach((k,i)=>{k.visible=!ph2;k.position.set(.04*Math.sin(t*9+i),rk.position.y-1.4-i*.22,-.1);k.material.opacity=.6*(1-i/16)});
 g0.visible=ph2;const gi=bk((t-qu+.3)/.5);g0.scale.setScalar(.001+gi*.9);g0.position.set(0,.2,0);g0.rotation.set(.35,t*.5,0);
 const op=ss(qa-.3,qa+.4,t);g0.lid.position.y=.75+op*1.4;g0.lid.rotation.z=op*.6;
 m0.visible=ph2&&op>0;m0.position.set(0,mix(.4,1.7,op),.3);m0.scale.setScalar(.001+op);m0.rotation.set(-.2,.4*Math.sin(t),0);m0.fold(1);
 sn0.forEach(k=>{k.position.set(k.x0,4.4-((k.y0+t*k.v)%7),-.5)});
 z=ph2?8.4:9.6;
 if(!ph2){chip('NATAL DE 2021',GOLD,ss(.1,.5,u));panel('PRESENTE','mais arriscado',MAG,ss(1.3,1.7,u))}
 else{chip('PRESENTE DOBRADO',VIO,ss(qu-.3,qu+.1,t),230,'#fff');panel('TELESCÓPIO','se abre sozinho',GOLD,ss(qu+.6,qu+1,t))}}
if(n=='espelho'){S=S1;const qg=at('grande demais'),qp=at('Por isso'),qo=at('Todos têm');
 const p3=t>qo-.2;m1.position.set(0,p3?mix(.9,1.5,ss(qo-.2,qo+.5,t)):.9,0);m1.scale.setScalar(p3?mix(1,.62,ss(qo-.2,qo+.5,t)):1);
 m1.rotation.set(-.15,(t<qp-.2?.12*Math.sin(t*.8):.45+.1*Math.sin(t)),0);
 const fd=t<qp-.2?0:(t<qo-.2?.5-.5*Math.cos(cl((t-qp)/(qo-qp-.4))*PI*2):0);m1.fold(fd);
 fair.forEach(b=>{b.visible=t>qg-.2&&t<qp-.2;b.material.opacity=ss(qg-.2,qg+.2,t)});
 sizeBar.visible=t<qp-.2;sizeBar.position.set(0,2.25,.5);sizeBar.scale.x=.01+2.9*ss(t0+.3,t0+1.2,t);
 ball.visible=bg1.visible=p3;ball.position.set(0,.4,.5);ball.scale.setScalar(.001+bk((t-qo-.3)/.5)*.8);ball.rotation.y=t;bg1.position.copy(ball.position);
 z=9.4;
 if(t<qp-.2){chip('O ESPELHO',GOLD,ss(.1,.5,u));panel(t<qg-.2?'TAMANHO':'O FOGUETE É',t<qg-.2?'6,5 metros':'estreito demais',t<qg-.2?GOLD:MAG,ss(.6,1,u))}
 else if(!p3){chip('DOBRA FEITO ORIGAMI',VIO,ss(qp-.2,qp+.2,t),230,'#fff');panel('ESPELHOS','18 hexágonos',GOLD,ss(qp+.5,qp+.9,t))}
 else{chip('COBERTOS DE OURO',GOLD,ss(qo-.2,qo+.2,t));panel('OURO NO TOTAL','só 48 gramas',GOLD,ss(qo+.8,qo+1.2,t))}}
if(n=='guardasol'){S=S2;const qg=at('Por isso abriu'),qs=at('Do lado do'),qo=at('Do outro');const ph1=t<qg-.2;
 tube.visible=ph1;tube.position.set(1.15,.8,.3);tube.rotation.z=.1;const dr=ss(t0+.6,qg-.4,t);merc.scale.y=mix(1.6,.25,dr);merc.position.y=-1.05+merc.scale.y/2;
 const cc=new X.Color(RED).lerp(new X.Color(ICE),dr);merc.material.color.copy(cc);bulb.material.color.copy(cc);
 m2.position.set(ph1?-.45:0,ph1?1.0:1.65,ph1?0:.1);m2.scale.setScalar(ph1?1.6:1.1);m2.rotation.set(ph1?-.15:-.35,ph1?.3*Math.sin(t*.6):.2,0);m2.fold(0);
 sh.visible=!ph1;sh.position.set(0,.5,0);sh.scale.setScalar(.78);sh.rotation.set(.42,.25*Math.sin(t*.4),0);
 lay.forEach((m,i)=>{const k=ss(qg-.2+i*.18,qg+.5+i*.18,t);m.scale.set((1-i*.04)*(.05+.95*k),(1-i*.04),1)});
 court.visible=t>qg+1.2&&t<qs-.2;cl1.opacity=ss(qg+1.2,qg+1.6,t);
 const hot=ss(qs-.2,qs+.4,t),cold=ss(qo-.2,qo+.4,t);sun2.position.set(-.4,-.6,-.6);sun2.material.opacity=ph1?.0:.25+.65*hot;sun2b.position.copy(sun2.position);sun2b.material.opacity=ph1?0:.3+.6*hot;
 hotL.intensity=6*hot;cold2.position.set(.3,2.1,-.8);cold2.material.opacity=.7*cold;
 z=ph1?9.4:9.0;
 if(ph1){chip('PRECISA FICAR GELADO',ICE,ss(.1,.5,u));panel('ENXERGA','infravermelho',ICE,ss(1,1.4,u))}
 else if(t<qs-.2){chip('GUARDA-SOL GIGANTE',VIO,ss(qg-.2,qg+.2,t),230,'#fff');panel('TAMANHO DE UMA','quadra de tênis',MINT,ss(qg+1.2,qg+1.6,t))}
 else if(t<qo-.2){chip('LADO DO SOL',RED,ss(qs-.2,qs+.2,t),230,'#fff');panel('TEMPERATURA','85 °C',RED,ss(qs+.4,qs+.8,t))}
 else{chip('LADO DO ESPELHO',ICE,ss(qo-.2,qo+.2,t));panel('TEMPERATURA','-233 °C',ICE,ss(qo+.4,qo+.8,t))}}
if(n=='tensao'){S=S3s;const qd=at('depois a última asa')-.9,qc=at('E deu tudo');const p1=t<qd-.2,p3=t>qc-.2;
 const pr=ss(t0+1.6,qd-.5,t);dots.forEach((k,i)=>{k.visible=p1;k.position.set(k.p[0],k.p[1],0);const ok=i<343&&k.o<pr;k.material.color.set(ok?MINT:MAG);k.material.opacity=ok?.85:.55+.4*Math.sin(t*8+i)});
 m3.visible=!p1;m3.position.set(0,p3?1.5:.9,0);m3.scale.setScalar(p3?.8:1);m3.rotation.set(-.2,.5+.08*Math.sin(t),0);
 const un=bk((t-qd-.4)/1.4);m3.WL.rotation.y=0;m3.WR.rotation.y=PI*.62*(1-un);
 chk.visible=p3;chk.position.set(0,.3,1);chk.scale.setScalar(.001+bk((t-qc+.1)/.4)*.6);
 const ft=t-qc+.1;fl3.position.set(0,.9,1);fl3.scale.setScalar(ft>0?1+ft*10:.01);fl3.material.opacity=ft>0?cl(1-ft/.6):0;
 conf.forEach(k=>{k.visible=p3;const r=Math.max(0,ft)*k.v;k.position.set(Math.cos(k.a)*r,.9+Math.sin(k.a)*r-ft*ft*.3,.8)});
 z=p1?9.6:9.2;
 if(p1){chip('PONTOS DE FALHA',MAG,ss(.1,.5,u),230,'#fff');panel('SE UMA FALHASSE...','344 peças',MAG,ss(1,1.4,u))}
 else if(!p3){chip('A ÚLTIMA ASA',GOLD,ss(qd-.2,qd+.2,t));panel('DEPOIS DE','2 semanas',GOLD,ss(qd+.5,qd+.9,t))}
 else{chip('DEU TUDO CERTO!',MINT,ss(qc-.2,qc+.1,t))}}
if(n=='destino'){S=S4;const qo=at('O lançamento');const p2=t>qo-.2;
 const yE=.3,yM=yE+.62,yL=yE+2.5;e4.visible=mo4.visible=!p2;e4.position.set(0,yE,0);e4.m.rotation.y=t*.4;mo4.position.set(.08,yM,0);mo4.m.rotation.y=t*.2;
 m4.position.set(0,p2?1.95:yL,0);m4.scale.setScalar(p2?2.2:1);m4.rotation.set(-.3,t*.5,0);m4.fold(0);wg4.position.copy(m4.position);wg4.scale.setScalar(p2?1.5:.9);
 path4.forEach((k,i)=>{k.visible=!p2;k.position.set(0,mix(yE+.5,yL-.15,i/27),-.1)});
 const go=((t-t0)*.35)%1;trav.visible=!p2;trav.position.set(0,mix(yE+.5,yL-.15,go),0);
 gauge.visible=p2;gauge.position.set(0,.55,.3);gauge.scale.setScalar(.001+bk((t-qo+.2)/.5));const fk=ss(qo+.3,qo+2.6,t);fill.scale.x=.01+3.1*fk;fill.position.x=-1.55+fill.scale.x/2;
 z=9.6;
 if(!p2){chip('A NOVA CASA DELE',MINT,ss(.1,.5,u));const qm=at('distância da Lua')-.9;panel(t<qm-.2?'DA TERRA':'ISSO É',t<qm-.2?'1,5 milhão de km':'4× a Lua',t<qm-.2?MINT:ICE,ss(.8,1.2,u))}
 else{chip('LANÇAMENTO CERTEIRO',GOLD,ss(qo-.2,qo+.2,t));panel('COMBUSTÍVEL PRA','mais de 10 anos',MINT,ss(qo+1.2,qo+1.6,t))}}
if(n=='presente'){S=S5;const qh=at('Hoje ele');const p2=t>qh-.2;
 gal.forEach((G,i)=>{G.visible=!p2||G.position.z<-2.5;G.children[0].material.opacity=.5+.3*Math.sin(t*2+i)});
 old.visible=!p2;const zi=ss(t0+.5,qh-.5,t);old.scale.setScalar(mix(.4,1.2,zi)*(1+.1*Math.sin(t*4)));
 m5.visible=!p2;m5.position.set(-.9,1.0,.8);m5.rotation.set(-.5,.6,0);m5.fold(0);
 tl.visible=p2;tl.position.set(0,.8,0);tl.scale.setScalar(.001+bk((t-qh+.2)/.5));tlB.scale.setScalar(1+.15*Math.sin(t*6));
 z=p2?10:mix(9.8,8.2,zi);
 if(!p2){chip('O PRESENTE DE VERDADE',GOLD,ss(.1,.5,u));panel('UNIVERSO COM','280 mi de anos',RED,ss(2.2,2.6,u))}
 else{const a=ss(qh-.2,qh+.3,t);chip('LINHA DO TEMPO',VIO,a,230,'#fff');txt('BIG BANG',150,870,40,{al:'left',col:'#ffffff',a});txt('HOJE',935,870,40,{al:'right',col:MINT,a});txt('ESSA LUZ',190,1060,36,{al:'left',col:RED,a});panel('IDADE HOJE','quase 14 bilhões',MINT,ss(qh+.5,qh+.9,t))}}
if(n=='fim'){S=S6;gifts.forEach((g,i)=>{g.rotation.set(.35,t*.6+i,0);g.position.y=1.25+.08*Math.sin(t*2+i*2);g.lid.position.y=.75+.15*Math.max(0,Math.sin(t*3+i*2))});z=8.8;
 const k=bk(u/.5);c2.save();c2.translate(540,320);c2.scale(k,k);pill(-440,-120,880,240,'rgba(10,8,22,.86)');txt('QUANTOS PRESENTES',0,-45,66,{col:'#fff',st:0});txt('NESSE NATAL?',0,50,86,{col:GOLD,st:0});c2.restore();
 ['0','1','2','3+'].forEach((s,j)=>{const a=bk((u-.4-j*.12)/.35);if(u<.4+j*.12)return;c2.save();c2.translate(240+j*200,1470);c2.scale(a,a);c2.fillStyle=[GOLD,VIO,MAG,MINT][j];c2.beginPath();c2.arc(0,0,72,0,7);c2.fill();txt(s,0,3,64,{st:0,col:'#140a20'});c2.restore()})}
return {S,z,cx,cy,ly};}
