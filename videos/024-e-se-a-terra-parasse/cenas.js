// 024 - E se a Terra parasse de girar? Experimento mental: giro no equador, freada, dia de um ano, oceanos nos polos e a freada real causada pela Lua.
// Composicao nova: a Terra grande e inclinada no centro, painel "giro / um dia dura" no alto que muda a cada cena, e efeitos (anel do equador, vento, luz do Sol girando, mar migrando).
// Paleta: turquesa, lima, azul-ceu, anil, dourado e gelo; fundos petroleo, anil e verde-noite. Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill} from './lib.js';
const CO={tq:'#2ee6c5',li:'#b8ff5a',sk:'#4fb4ff',an:'#8f8bff',go:'#ffd166',ic:'#e8fbff'};
const PI=Math.PI,EY=1.0,ER=1.3;
const P2=(x,y,z=0)=>{const k=10/(10-z);return [540+x*263.7*k,960-(y-.5)*263.7*k]};
// ---------- texturas ----------
const rO=ramp([[8,30,80],[14,60,130],[30,110,170]]),rT=ramp([[60,110,50],[110,140,60],[160,140,90],[200,180,140]]);
const tE=tex(1024,(x,y,z)=>{const v=fb(x*1.7+3,y*1.7,z*1.7+1,6);const ice=ss(.86,.95,Math.abs(y)+.04*fb(x*6,y*6,z*6,3));const c=v>.56?rT(cl((v-.56)*3.2)):rO(cl(v*1.7));return c.map(q=>mix(q,238,ice*.85))});
const tTerra=tex(1024,(x,y,z)=>{const v=fb(x*1.7+3,y*1.7,z*1.7+1,6);return rT(cl((v-.3)*1.6))});
const rL=ramp([[80,80,90],[130,130,138],[190,190,196]]);
const tL=tex(512,(x,y,z)=>rL(cl((fb(x*2.4+5,y*2.4,z*2.4,5)-.2)*1.6)));
// ---------- uma Terra por cena ----------
function terra(S,{r=ER,y=EY,mapa=tE,ac='#7fd8ff'}={}){const E=planet(mapa,r,ac);const T=new X.Group();T.position.set(0,y,0);T.rotation.set(.32,0,-.18);T.add(E);S.add(T);return {T,E}}
function cena(a,b,amb='#6a8cff'){const S=mk(a,b,0);S.add(new X.AmbientLight(amb,.28));const L=new X.DirectionalLight('#fff4e0',2.4);L.position.set(-5,3,5);S.add(L);S.L=L;return S}
// gancho
const sH=cena('rgba(20,110,120,.55)','rgba(60,40,140,.5)');const eH=terra(sH);
const pin=glow(CO.li,.45,1);pin.position.set(0,.25*ER,ER*.98);eH.E.m.add(pin);const pin2=glow('#ffffff',.14,1);pin2.position.copy(pin.position);eH.E.m.add(pin2);
// giro: anel do equador com pontinhos que giram junto
const sG=cena('rgba(10,90,110,.6)','rgba(40,60,150,.5)');const eG=terra(sG);
const ring=M(new X.TorusGeometry(ER*1.01,.014,8,160).rotateX(PI/2),new X.MeshBasicMaterial({color:CO.tq,transparent:true}));eG.T.add(ring);
const dotsG=[...Array(14)].map((_,i)=>{const a=i/14*2*PI,k=glow(i%2?CO.li:CO.tq,.22,1);k.position.set(ER*1.02*Math.cos(a),0,ER*1.02*Math.sin(a));eG.E.m.add(k);return k});
// freio: chao para, vento segue
const sF=cena('rgba(30,60,130,.6)','rgba(10,100,90,.5)');const eF=terra(sF);
const wind=[...Array(34)].map((_,i)=>{const k=glow(i%3?CO.ic:CO.tq,1,.0);k.x0=rnd()*7;k.yy=EY+(rnd()-.5)*2.5;k.v=2.4+rnd()*1.6;k.len=.7+rnd()*.9;sF.add(k);return k});
// dia: sem giro, a luz do Sol da a volta
const sD=cena('rgba(40,40,130,.6)','rgba(110,90,20,.35)');const eD=terra(sD);
const sol=new X.Group();sol.add(glow('#ffb347',2.2,.9),glow('#fff2c0',.7,1));sD.add(sol);
// mar: Terra seca + barriga de agua no equador que escorre pros polos
const sM=cena('rgba(10,80,120,.6)','rgba(70,120,40,.4)');const eM=terra(sM,{mapa:tTerra,ac:'#8fe0ff'});
const agua=std('#1f7fe0',{roughness:.25,metalness:.1,transparent:true,opacity:.88,emissive:'#0a3a80',emissiveIntensity:.4});
const bul=M(new X.TorusGeometry(ER*.97,.22,24,120).rotateX(PI/2),agua.clone());bul.scale.set(1,.7,1);eM.T.add(bul);
const capN=M(new X.SphereGeometry(ER*1.025,64,32,0,2*PI,0,1),agua);const capS=M(new X.SphereGeometry(ER*1.025,64,32,0,2*PI,0,1),agua);capS.rotation.x=PI;eM.T.add(capN,capS);
// lua: Terra menor, Lua em orbita e a mare puxada
const sLu=cena('rgba(60,50,140,.6)','rgba(20,80,110,.5)','#8090ff');const eL=terra(sLu,{r:1.0});
const mare=M(new X.SphereGeometry(1.0,48,32),std('#3fa0ff',{transparent:true,opacity:.28,roughness:.2,emissive:'#1050a0',emissiveIntensity:.5,depthWrite:false}));sLu.add(mare);
const lua=planet(tL,.32,'#c8d0ff');sLu.add(lua);
// fim
const sZ=cena('rgba(20,110,100,.55)','rgba(60,40,140,.5)');const eZ=terra(sZ,{r:.75,y:.4});
// ---------- 2D ----------
const dots=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const fit=(s,mx,w,wt=900)=>{c2.save();c2.font=`${wt} ${mx}px Montserrat`;const tw=c2.measureText(s).width;c2.restore();return Math.min(mx,mx*w/tw)};
// painel do alto: giro no equador e duracao do dia
function gauge(giro,dia,a=1,col=CO.tq){if(a<=0)return;pill(170,236,740,168,'rgba(4,14,24,.86)',a);c2.save();c2.globalAlpha=a;c2.strokeStyle=col;c2.lineWidth=4;c2.beginPath();c2.roundRect(170,236,740,168,40);c2.stroke();c2.restore();
 txt('GIRO NO EQUADOR',215,284,25,{al:'left',st:0,w:800,col:'#cfe6ea',a});txt('UM DIA DURA',215,360,25,{al:'left',st:0,w:800,col:'#cfe6ea',a});
 txt(giro,870,286,fit(giro,48,330),{al:'right',st:0,col:'#ffffff',a});txt(dia,870,362,fit(dia,48,330),{al:'right',st:0,col,a})}
const chip=(s,col,a=1,y=150)=>{if(a<=0)return;const fz=fit(s,50,740),w=fz/50*(fit(s,50,1e5)>0?0:0)+0;c2.save();c2.font=`900 ${fz}px Montserrat`;const tw=c2.measureText(s).width;c2.restore();pill(540-(tw+80)/2,y-42,tw+80,84,col,a);txt(s,540,y+2,fz,{st:0,col:'#06121a',a})};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(150,1395,780,140,'rgba(4,14,24,.88)',a);c2.save();c2.font='800 30px Montserrat';const lw=c2.measureText(lab).width;c2.restore();const fz=fit(val,58,885-195-lw-40);txt(lab,195,1466,30,{al:'left',st:0,w:800,col:'#dcecef',a});txt(val,885,1468,fz,{al:'right',st:0,col,a})};
const tag=(s,x,y,col,a)=>{if(a<=0)return;c2.save();c2.font='900 32px Montserrat';const w=c2.measureText(s).width+44;c2.restore();pill(x-w/2,y-28,w,56,'rgba(4,14,24,.82)',a);txt(s,x,y+1,32,{col,st:0,a})};
const fH=h=>h<48?Math.round(h)+' HORAS':Math.round(h/24)+' DIAS';
const LIST=[['GIRO NO EQUADOR','1.600 km/h',CO.tq],['SE FREASSE','VENTO DE 1.600 km/h',CO.sk],['UM DIA DURARIA','1 ANO',CO.go],['OS OCEANOS','NOS POLOS',CO.an],['HÁ 1,4 BILHÃO DE ANOS','DIA DE 18 h',CO.li]];
export default function quadro({n,t,u,d,at}){let S,z=10,cx=0,cy=.5,ly=.5;
if(n=='hook'){S=sH;const q=at('Agora mesmo'),q2=at('Mas a que velocidade');eH.E.rotation.y=t*.35;z=mix(11.5,10,ss(0,q2+1,t));
 const pu=1+.25*Math.sin(t*6);pin.scale.setScalar(.45*pu);
 chip('E SE A TERRA PARASSE?',CO.tq,ss(.05,.35,u));gauge('? km/h','24 HORAS',ss(q2,q2+.35,t));
 tag('VOCÊ ESTÁ AQUI, GIRANDO',540,300,CO.li,ss(q,q+.4,t)*(1-ss(q2-.2,q2,t)));
 panel('NO EQUADOR','QUANTOS km/h?',CO.go,ss(q2+.2,q2+.6,t))}
if(n=='giro'){S=sG;const q=at('No equador'),q1=at('1.600 km/h'),q2=at('A gente não sente');eG.E.rotation.y=t*.5;
 ring.material.opacity=ss(q,q+.5,t);dotsG.forEach(k=>{k.material.opacity=ss(q,q+.5,t)});
 const v=1670*ss(q1-.4,q1+1.2,t);gauge(dots(v)+' km/h','24 HORAS',1);chip('O CHÃO DO EQUADOR',CO.tq,ss(0,.3,u));
 if(t>=q2-.05)panel('TUDO GIRA JUNTO','VOCÊ, CASAS, AR',CO.li,ss(q2,q2+.4,t));else panel('VELOCIDADE','+1.600 km/h',CO.tq,ss(q1,q1+.4,t))}
if(n=='freio'){S=sF;const q=at('freasse de repente'),q2=at('o ar não pararia'),q3=at('um vento mais forte');
 const ts=q+.35,rot=t<ts?t*.5:ts*.5+.06*ss(ts,ts+.5,t);eF.E.rotation.y=rot;
 const sh=t>ts&&t<ts+.5?.04*Math.sin(t*60)*(1-ss(ts,ts+.5,t)):0;eF.T.position.x=sh;
 const wa=ss(q2-.2,q2+.3,t);wind.forEach(k=>{const x=((k.x0+t*k.v)%7)-3.5;k.position.set(x,k.yy,1.6);k.scale.set(k.len,.07,1);k.material.opacity=.75*wa*Math.sin(PI*cl((x+3.5)/7))});
 gauge(t<ts?'1.670 km/h':'0 km/h','24 HORAS',1,CO.sk);chip(t<ts?'FREADA DE REPENTE':'O CHÃO PAROU. O AR, NÃO',CO.sk,ss(0,.3,u));
 if(t>=q3-.05)panel('VENTO','MAIS QUE FURACÃO',CO.go,ss(q3,q3+.4,t));else panel('O AR SEGUE A','1.600 km/h',CO.sk,ss(q2,q2+.4,t))}
if(n=='dia'){S=sD;const q=at('Sem girar'),q1=at('um ano inteiro'),q2=at('Seis meses de sol'),q3=at('seis meses de noite');
 eD.E.rotation.y=.4*(1-ss(0,q,t))+t*.25*(1-ss(0,q,t));
 // a luz do Sol vai da frente (dia) para tras (noite)
 const a=mix(0,.95*PI,ss(q2-.3,q3+.6,t)),R=6;S.L.position.set(R*Math.sin(a)*-1,2.2,R*Math.cos(a));
 const [sx,sy]=[-3.6*Math.cos(a*.5),EY+2.7-.3*Math.sin(a)];sol.position.set(mix(-1.9,1.9,ss(q2-.3,q3+.6,t)),EY+1.6,-3);sol.children[0].material.opacity=.9*(1-.6*ss(q3-.2,q3+.4,t));
 const g=ss(q-.1,q1+.6,t),h=24*Math.pow(8766/24,g);gauge('0 km/h',fH(h),1,CO.go);chip('PARANDO BEM DEVAGAR',CO.go,ss(0,.3,u));
 if(t>=q3-.05)panel('DEPOIS','6 MESES DE NOITE',CO.an,ss(q3,q3+.4,t));else if(t>=q2-.05)panel('PRIMEIRO','6 MESES DE SOL',CO.go,ss(q2,q2+.4,t));else panel('UM DIA =','1 ANO',CO.go,ss(q1,q1+.4,t))}
if(n=='mar'){S=sM;const q=at('estufa o mar'),q2=at('escorreria pros polos'),q3=at('Sobraria um continente');eM.E.rotation.y=.3+t*.03;
 const b0=ss(q-.2,q+.6,t),f=ss(q2-.1,q2+1.8,t);bul.scale.set(1,.7*(1-f)*b0+.001,1);bul.material.opacity=.88*(1-ss(.6,1,f));bul.visible=f<.99;
 const th=.02+.9*f;capN.geometry.dispose();capS.geometry.dispose();capN.geometry=new X.SphereGeometry(ER*1.025,64,24,0,2*PI,0,th);capS.geometry=new X.SphereGeometry(ER*1.025,64,24,0,2*PI,0,th);capN.visible=capS.visible=f>0;
 // a barriga e exagerada no desenho
 gauge('0 km/h','365 DIAS',1,CO.an);chip('E OS OCEANOS?',CO.an,ss(0,.3,u));
 const [ex,ey]=P2(0,EY);const tq=ss(q3,q3+.4,t);
 tag('OCEANO',ex,P2(0,EY+ER*.78)[1],'#9fd4ff',tq);tag('OCEANO',ex,P2(0,EY-ER*.85)[1],'#9fd4ff',tq);tag('CONTINENTE GIGANTE',ex,ey,CO.li,tq);
 tag('DESENHO EXAGERADO',ex,445,'#dcecef',ss(q,q+.4,t)*(1-ss(q2,q2+.3,t)));
 if(t>=q3-.05)panel('UM OCEANO','EM CADA POLO',CO.an,tq);else if(t>=q2-.05)panel('A ÁGUA','ESCORRE PROS POLOS',CO.sk,ss(q2,q2+.4,t));else panel('BARRIGA DO MAR','~8 km',CO.tq,ss(q+.3,q+.7,t))}
if(n=='lua'){S=sLu;const q=at('Há 1,4 bilhão'),q2=at('Hoje, cada século');eL.E.rotation.y=t*.9;
 const rr=mix(1.3,1.55,ss(q2-.3,q2+.8,t)),a=t*.45;lua.position.set(rr*Math.sin(a),EY+.15*Math.cos(a),rr*Math.cos(a));lua.m.rotation.y=-a;
 // mare: a agua se estica na direcao da Lua
 mare.position.set(0,EY,0);mare.lookAt(lua.position);mare.scale.set(1.04,1.04,1.18);
 const g=ss(q+.6,q2+.6,t),h=t<q+.6?18:mix(18,24,g);gauge('1.670 km/h',t<q-.05?'24 HORAS':Math.round(h)+' HORAS',1,CO.li);
 chip('A TERRA ESTÁ FREANDO',CO.li,ss(0,.3,u));
 if(t>=q2-.05)panel('A CADA SÉCULO','+1,8 ms',CO.li,ss(q2+.3,q2+.7,t));else if(t>=q-.05)panel('HÁ 1,4 BILHÃO DE ANOS','DIA DE 18 h',CO.go,ss(q,q+.4,t));else panel('O FREIO','MARÉS DA LUA',CO.sk,ss(.4,.8,u))}
if(n=='fim'){S=sZ;const q=at('Tem mais mundos');eZ.E.rotation.y=t*.4;
 const k0=bk(u/.5);c2.save();c2.translate(540,150);c2.scale(k0,k0);pill(-380,-56,760,112,'rgba(4,14,24,.88)');txt('SE A TERRA PARASSE...',0,2,48,{col:'#fff',st:0});c2.restore();
 LIST.forEach(([nm,vl,col],i)=>{const a=ss(.2+i*.12,.5+i*.12,u),y=290+i*74;pill(140,y-32,800,64,'rgba(4,14,24,.82)',a);txt(nm,180,y+2,fit(nm,30,380,900),{al:'left',col:'#fff',st:0,a});txt(vl,915,y+2,fit(vl,30,360),{al:'right',col,st:0,a})});
 if(t>=q-.05)panel('DOSSIÊ DO UNIVERSO','NO PERFIL',CO.li,ss(q,q+.4,t));else panel('MANDA PRA QUEM','ACHA O DIA CURTO',CO.tq,ss(.3,.7,u))}
return {S,z,cx,cy,ly};}
