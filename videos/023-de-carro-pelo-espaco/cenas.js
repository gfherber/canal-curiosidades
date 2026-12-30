// 023 - Comparacao em hodometro: quanto tempo levaria pra ir de carro, a 100 km/h e sem parar, ate cada destino do espaco.
// Composicao nova: estrada em perspectiva ate o horizonte, carro visto de tras, destino nascendo no ceu e hodometro (distancia + tempo ao volante) no alto.
// Paleta: coral, ambar, ceu-azul, lilas, rosa e menta; fundos de entardecer (roxo, petroleo, vinho). Objetos criados uma vez no topo; quadro() so posiciona a partir de t.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill} from './lib.js';
const CO={co:'#ff7a59',am:'#ffc94d',sk:'#5ad1ff',li:'#c48bff',pk:'#ff4f8b',mi:'#7dffb2',wh:'#fff6e8'};
const PI=Math.PI,GY=-.15,DZ=-8;
const P2=(p)=>{const k=10/(10-p.z);return [540+p.x*263.7*k,960-(p.y-.5)*263.7*k]};
// ---------- texturas ----------
const rL=ramp([[70,70,78],[120,120,128],[170,170,176],[210,210,214]]);
const tL=tex(1024,(x,y,z)=>{let v=fb(x*2.2+5,y*2.2,z*2.2,6);const c=fb(x*9,y*9,z*9,3);v-=.25*ss(.62,.7,c)*(1-ss(.7,.76,c));v=v*.9+.05*ss(.55,.6,fb(x*1.2,y*1.2+3,z*1.2,3));return rL(cl((v-.2)*1.6))});
const rMa=ramp([[90,30,15],[160,65,30],[205,110,60],[230,160,110]]);
const tMa=tex(1024,(x,y,z)=>{const v=fb(x*2.5+1,y*2.5,z*2.5+4,6);let c=rMa(cl((v-.2)*1.6));if(Math.abs(y)>.92)c=c.map(q=>mix(q,250,.8));return c});
const rU=ramp([[170,40,0],[245,110,10],[255,185,50],[255,240,170]]);
const tU=tex(1024,(x,y,z)=>rU(cl((fb(x*8,y*8,z*8,5)-.2)*1.7)));
// ---------- estrada + carro (um conjunto por cena) ----------
function carro(cor){const G=new X.Group(),b=std(cor,{roughness:.35,metalness:.3}),gl=std('#1b2440',{roughness:.15,metalness:.6,emissive:'#3a4a90',emissiveIntensity:.35}),pn=std('#15121c',{roughness:.7});
 G.add(M(new X.BoxGeometry(.64,.15,1.0),b,0,.15,0),M(new X.BoxGeometry(.48,.15,.52),gl,0,.3,.06),M(new X.BoxGeometry(.5,.02,.54),b,0,.385,.06));
 [[-.31,-.33],[.31,-.33],[-.31,.33],[.31,.33]].forEach(([x,z])=>G.add(M(new X.CylinderGeometry(.095,.095,.08,20).rotateZ(PI/2),pn,x,.095,z)));
 const tl=new X.MeshBasicMaterial({color:'#ff2d55'});G.add(M(new X.BoxGeometry(.14,.045,.01),tl,-.22,.18,.505),M(new X.BoxGeometry(.14,.045,.01),tl,.22,.18,.505));
 const g1=glow('#ff2d55',.32,.85),g2=glow('#ff2d55',.32,.85);g1.position.set(-.22,.18,.52);g2.position.set(.22,.18,.52);G.add(g1,g2);
 G.add(M(new X.BoxGeometry(.3,.05,.01),std('#e8e4dc',{roughness:.5}),0,.11,.505));
 const h1=glow('#fff1c0',1.1,.35),h2=glow('#fff1c0',1.1,.35);h1.position.set(-.2,.12,-1.1);h2.position.set(.2,.12,-1.1);G.add(h1,h2);return G}
function estrada(a,b,{chao='#120e1d',borda=CO.co,cor=CO.co,luz='#ffe2c8'}={}){const S=mk(a,b,0);S.add(new X.AmbientLight('#9a8cff',.6));const dl=new X.DirectionalLight(luz,1.7);dl.position.set(2.5,4,7);S.add(dl);
 const gr=M(new X.PlaneGeometry(90,110),std(chao,{roughness:1}),0,GY-.01,-44);gr.rotation.x=-PI/2;S.add(gr);
 const rd=M(new X.PlaneGeometry(1.8,110),std('#3a3150',{roughness:.85,emissive:'#2a2045',emissiveIntensity:1}),0,GY,-44);rd.rotation.x=-PI/2;S.add(rd);
 const em=new X.MeshBasicMaterial({color:borda});S.add(M(new X.BoxGeometry(.05,.012,110),em,-.88,GY+.005,-44),M(new X.BoxGeometry(.05,.012,110),em,.88,GY+.005,-44));
 const hz=glow(borda,14,.28);hz.scale.set(30,1.6,1);hz.position.set(0,GY+.2,-80);S.add(hz);
 const dm=new X.MeshBasicMaterial({color:'#fff3d0'});S.ds=[...Array(28)].map((_,i)=>{const k=M(new X.BoxGeometry(.06,.012,.5),dm,0,GY+.006,0);k.z0=i*3.2;S.add(k);return k});
 S.car=carro(cor);S.car.scale.setScalar(1.25);S.car.position.set(0,GY,1.3);S.add(S.car);return S}
const anda=(S,t,v=7)=>{S.ds.forEach(k=>{k.position.z=10-((k.z0+t*v)%89.6)});S.car.position.y=GY+.012*Math.abs(Math.sin(t*9));S.car.rotation.z=.012*Math.sin(t*1.7)};
// ---------- cenas ----------
// gancho: Lua pequena no fim da estrada
const sH=estrada('rgba(110,50,140,.6)','rgba(20,90,110,.5)',{borda:CO.am,cor:CO.co});
const mH=planet(tL,.7,'#c8d0ff');mH.position.set(0,2.75,DZ);sH.add(mH);const mHg=glow('#c8d0ff',2.6,.35);mHg.position.set(0,2.75,DZ-.5);sH.add(mHg);
// espaco: ceu azul que some, linha dos 100 km
const sE=estrada('rgba(40,70,140,.6)','rgba(90,40,120,.5)',{borda:CO.sk,cor:CO.am});
const linE=M(new X.BoxGeometry(14,.03,.03),new X.MeshBasicMaterial({color:CO.sk,transparent:true}),0,0,DZ);sE.add(linE);const linG=glow(CO.sk,1,.6);linG.scale.set(16,.5,1);sE.add(linG);
// Lua crescendo
const sLu=estrada('rgba(30,40,110,.6)','rgba(80,40,130,.5)',{borda:CO.li,cor:CO.co,luz:'#e8ecff'});
const mL=planet(tL,1.2,'#c8d0ff');mL.position.set(0,2.85,DZ);sLu.add(mL);const lLu=new X.DirectionalLight('#ffffff',1.6);lLu.position.set(-4,4,3);lLu.target=mL;sLu.add(lLu);
// Marte
const sMa=estrada('rgba(140,50,30,.6)','rgba(60,20,80,.5)',{borda:CO.co,cor:CO.sk,chao:'#1a0d10'});
const pMa=planet(tMa,1.2,'#ffb08a');pMa.position.set(0,2.85,DZ);sMa.add(pMa);const lMa=new X.DirectionalLight('#fff0e0',1.6);lMa.position.set(-4,3,4);lMa.target=pMa;sMa.add(lMa);
// Sol
const sSo=estrada('rgba(170,70,10,.65)','rgba(140,20,60,.5)',{borda:CO.am,cor:CO.li,chao:'#1c0d08',luz:'#ffd9a0'});
const sun=new X.Group();sun.m=M(new X.SphereGeometry(1.15,64,40),new X.MeshBasicMaterial({map:tU,toneMapped:false}));sun.add(glow('#ff9a30',5,.85),sun.m);sun.position.set(0,2.85,DZ);sSo.add(sun);
const coS=[...Array(20)].map((_,i)=>{const k=glow(i%2?'#ffd08a':'#fff4d0',.6+rnd()*.5,.4);k.a=i/20*6.283;k.ph=rnd()*6;sSo.add(k);return k});
// Proxima Centauri: estrela anã vermelha bem longe
const sPr=estrada('rgba(60,20,90,.6)','rgba(10,60,70,.5)',{borda:CO.pk,cor:CO.mi,chao:'#0d0b16'});
const pr1=glow('#ff5a3c',1.6,.95),pr2=glow('#ffb39a',.5,1),pr3=glow('#ff3b2f',4,.3);[pr1,pr2,pr3].forEach(k=>{k.position.set(0,2.85,DZ);sPr.add(k)});
const flare=[...Array(6)].map((_,i)=>{const k=glow('#ff8a6a',.25,0);k.a=i/6*6.283;sPr.add(k);return k});
// Andromeda: galaxia espiral inclinada
const sAn=estrada('rgba(70,30,120,.6)','rgba(20,60,110,.5)',{borda:CO.li,cor:CO.pk,chao:'#0c0a18'});
const gal=new X.Group();gal.position.set(0,2.75,DZ);gal.rotation.set(-1.15,0,.5);sAn.add(gal);const gd=new X.Group();gal.add(gd);
const GR=ramp([[255,240,200],[255,170,210],[196,139,255],[90,209,255]]);
for(let i=0;i<520;i++){const arm=i%2,f=Math.pow(rnd(),.65),r=.1+f*2.3,a=arm*PI+r*2.1+(rnd()-.5)*(.35+.4*f);const c=GR(f+(rnd()-.5)*.2);
 const k=glow(new X.Color(c[0]/255,c[1]/255,c[2]/255),.08+rnd()*.24,.35+.45*rnd());k.position.set(r*Math.cos(a),r*Math.sin(a),(rnd()-.5)*.1*(1-f));gd.add(k)}
gd.add(glow('#fff0c8',1.3,.95),glow('#ffb0e0',3.2,.35));
// fim: estrada seguindo, todos os destinos na lista
const sF=estrada('rgba(110,40,120,.55)','rgba(20,90,90,.5)',{borda:CO.mi,cor:CO.co});
const mF=planet(tL,.35,'#c8d0ff');mF.position.set(-1.6,1.9,DZ);sF.add(mF);
// ---------- 2D: hodometro, chip e painel ----------
const dots=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const dec=v=>v<10?v.toFixed(1).replace('.',',').replace(',0',''):dots(v);
const fK=v=>v<1e6?dots(v)+' km':v<1e9?dec(v/1e6)+' MILHÕES km':v<1e12?dec(v/1e9)+' BILHÕES km':v<1e15?dec(v/1e12)+' TRILHÕES km':v<1e18?dec(v/1e15)+' QUATRILHÕES km':dec(v/1e18)+' QUINTILHÕES km';
const fT=h=>{if(h<1.5)return h<.05?'0 h':'1 HORA';if(h<48)return Math.round(h)+' HORAS';const d=h/24;if(d<730)return Math.round(d)+' DIAS';const y=h/8766;
 return y<1e6?dots(y)+' ANOS':y<1e9?dec(y/1e6)+' MILHÕES DE ANOS':y<1e12?dec(y/1e9)+' BILHÕES DE ANOS':dec(y/1e12)+' TRILHÕES DE ANOS'};
const lg=(a,b,f)=>Math.pow(10,mix(Math.log10(a),Math.log10(b),f));
// hodometro: km rola na fala da distancia; o tempo so rola quando o narrador diz a resposta
function odo(km,tm,a=1,col=CO.am){if(a<=0)return;pill(170,236,740,168,'rgba(8,6,18,.86)',a);c2.save();c2.globalAlpha=a;c2.strokeStyle=col;c2.lineWidth=4;c2.beginPath();c2.roundRect(170,236,740,168,40);c2.stroke();c2.restore();
 txt('DISTÂNCIA',215,284,26,{al:'left',st:0,w:800,col:'#cfc6e6',a});txt('AO VOLANTE',215,360,26,{al:'left',st:0,w:800,col:'#cfc6e6',a});
 const fit=(s,mx,w)=>{c2.save();c2.font=`900 ${mx}px Montserrat`;const tw=c2.measureText(s).width;c2.restore();return Math.min(mx,mx*w/tw)};
 const s1=fK(km),s2=tm==null?'...':fT(tm);txt(s1,870,286,fit(s1,50,440),{al:'right',st:0,col:'#ffffff',a});txt(s2,870,362,fit(s2,50,440),{al:'right',st:0,col,a})}
const chip=(s,col,a=1,y=150)=>{if(a<=0)return;c2.save();c2.font='900 50px Montserrat';const tw=c2.measureText(s).width;c2.restore();const fz=Math.min(50,50*740/tw),w=tw*fz/50+80;pill(540-w/2,y-42,w,84,col,a);txt(s,540,y+2,fz,{st:0,col:'#0a0a12',a})};
const panel=(lab,val,col,a=1)=>{if(a<=0)return;pill(150,1395,780,140,'rgba(8,6,18,.88)',a);c2.save();c2.font='800 30px Montserrat';const lw=c2.measureText(lab).width;c2.font='900 58px Montserrat';const vw=c2.measureText(val).width;c2.restore();const fz=Math.min(58,58*(885-195-lw-40)/vw);txt(lab,195,1466,30,{al:'left',st:0,w:800,col:'#e2dcf2',a});txt(val,885,1468,fz,{al:'right',st:0,col,a})};
const tag=(s,y,col,a)=>{if(a<=0)return;c2.save();c2.font='900 32px Montserrat';const w=c2.measureText(s).width+44;c2.restore();pill(540-w/2,y-28,w,56,'rgba(8,6,18,.82)',a);txt(s,540,y+1,32,{col,st:0,a})};
// rola a distancia de 1 km ate D a partir de q; o tempo de q2 em diante
const viagem=(D,q,t,q2,col,a=1,du=1.8)=>{const f=ss(q,q+du,t),km=f<=0?0:lg(1,D,f),g=q2==null?0:ss(q2,q2+.9,t);odo(km,g<=0?null:lg(.01,D/100,g),a,col);return f};
const LIST=[['ESPAÇO','1 HORA',CO.sk],['LUA','5 MESES',CO.li],['MARTE','64 ANOS',CO.co],['SOL','171 ANOS',CO.am],['PRÓXIMA CENTAURI','46 MILHÕES DE ANOS',CO.mi],['ANDRÔMEDA','27 TRILHÕES DE ANOS',CO.pk]];
export default function quadro({n,t,u,d,at}){let S,z=10,cx=0,cy=.6,ly=.5;
if(n=='hook'){S=sH;anda(S,t,5);const q=at('Quanto tempo'),q2=at('Liga o hodômetro');mH.m.rotation.y=t*.08;mH.position.y=2.75+.05*Math.sin(t);z=mix(11.5,10,ss(0,q2,t));
 chip('ATÉ A LUA DE CARRO?',CO.am,ss(.05,.35,u));tag('LUA',P2(new X.Vector3(0,2.75-.95,DZ))[1],'#dfe4ff',ss(.4,.8,u)*(1-ss(q2-.2,q2,t)));
 odo(0,0,ss(q2,q2+.35,t),CO.am);
 if(t<q-.05)panel('SEM PARAR, A','100 km/h',CO.am,ss(1.6,2,u));else panel('ATÉ A LUA','QUANTO TEMPO?',CO.co,ss(q,q+.35,t))}
if(n=='espaco'){S=sE;anda(S,t,7);const q=at('O espaço começa'),q1=at('100 km'),q2=at('uma hora');
 // ceu azul por cima do horizonte que escurece conforme sobe
 const sky=.85*(1-ss(q1-.3,q1+1.5,t));if(sky>0){const g=c2.createLinearGradient(0,0,0,960);g.addColorStop(0,`rgba(70,150,235,${sky*.9})`);g.addColorStop(1,`rgba(150,205,255,${sky})`);c2.fillStyle=g;c2.fillRect(0,0,1080,958)}
 viagem(100,q1-.3,t,q2,CO.sk,1,1.6);
 const ly2=mix(5.2,2.4,ss(q,q2,t));linE.position.y=ly2;linG.position.set(0,ly2,DZ-.1);linE.material.opacity=ss(q-.3,q,t);linG.material.opacity=.6*ss(q-.3,q,t);
 const yy=P2(new X.Vector3(0,ly2,DZ))[1];tag('100 km · AQUI COMEÇA O ESPAÇO',yy+52,CO.sk,ss(q,q+.4,t));
 chip('DESTINO: O ESPAÇO',CO.sk,ss(0,.3,u),150);
 if(t>=q2-.05)panel('DE CARRO','1 HORA',CO.sk,ss(q2+.3,q2+.7,t));else panel('LINHA DE KÁRMÁN','100 km',CO.sk,ss(q1,q1+.4,t))}
if(n=='lua'){S=sLu;anda(S,t,7);const q=at('384 mil km'),q2=at('5 meses');mL.m.rotation.y=t*.06;
 const f=viagem(384400,q-.2,t,q2,CO.li);mL.scale.setScalar(mix(.45,1,ss(q-.2,q2+1,t)));z=mix(10.3,9.8,ss(0,d,u));
 chip('DESTINO: A LUA',CO.li,ss(0,.3,u));
 if(t>=q2-.05)panel('DIA E NOITE, SEM PARAR','+5 MESES',CO.li,ss(q2+.4,q2+.8,t));else panel('DISTÂNCIA MÉDIA','384.400 km',CO.li,ss(q+.5,q+.9,t))}
if(n=='marte'){S=sMa;anda(S,t,7);const q0=at('Em 2003'),q=at('56 milhões de km'),q2=at('uns 64 anos'),q3=at('Uma vida inteira');pMa.m.rotation.y=t*.1;
 viagem(55.8e6,q-.2,t,q2,CO.co);pMa.scale.setScalar(mix(.35,1,ss(q-.2,q2+1,t)));z=mix(10.3,9.8,ss(0,d,u));
 chip('DESTINO: MARTE',CO.co,ss(0,.3,u));
 if(t>=q3-.05)panel('UMA VIDA INTEIRA','~64 ANOS',CO.co,ss(q3,q3+.4,t));else panel('MAIS PERTO EM 2003','55,8 MILHÕES km',CO.co,ss(q0+.2,q0+.6,t))}
if(n=='sol'){S=sSo;anda(S,t,7);const q=at('150 milhões de km'),q2=at('Quem saísse hoje'),q3=at('ano 2197');sun.m.rotation.y=t*.08;
 coS.forEach(k=>{const l=1.35+.16*Math.sin(t*2+k.ph);k.position.set(l*Math.cos(k.a+t*.05),2.85+l*Math.sin(k.a+t*.05),DZ-.2)});
 const sc=mix(.35,1,ss(q-.2,q3+1,t));sun.scale.setScalar(sc);coS.forEach(k=>{k.position.x*=sc;k.position.y=2.85+(k.position.y-2.85)*sc});
 viagem(150e6,q-.2,t,q2,CO.am);chip('DESTINO: O SOL',CO.am,ss(0,.3,u));
 if(t>=q3-.05)panel('SAINDO EM 2026, CHEGA EM','2197',CO.am,ss(q3,q3+.4,t));else panel('DISTÂNCIA','150 MILHÕES km',CO.am,ss(q+.5,q+.9,t))}
if(n=='estrela'){S=sPr;anda(S,t,8);const q=at('Próxima Centauri'),q2=at('Uns 46 milhões de anos');
 const pu=1+.12*Math.sin(t*3.1)+.06*Math.sin(t*7.3);pr1.scale.setScalar(1.6*pu);pr3.scale.setScalar(4*pu);
 flare.forEach((k,i)=>{const w=(t*.6+i/6)%1;k.material.opacity=.7*Math.sin(PI*w)*ss(q-.4,q,t);const r=.6+w*.9;k.position.set(r*Math.cos(k.a+t*.2),2.85+r*Math.sin(k.a+t*.2),DZ+.1)});
 viagem(4.25*9.461e12,q-.6,t,q2,CO.mi);chip('DESTINO: A ESTRELA MAIS PERTO',CO.mi,ss(0,.3,u));tag('PRÓXIMA CENTAURI',P2(new X.Vector3(0,2.85-1.1,DZ))[1],'#ffb39a',ss(q-.3,q+.2,t));
 if(t>=q2-.05)panel('DIRIGINDO','46 MILHÕES DE ANOS',CO.mi,ss(q2+.6,q2+1,t));else panel('DISTÂNCIA','4,25 ANOS-LUZ',CO.mi,ss(q+.3,q+.7,t))}
if(n=='andromeda'){S=sAn;anda(S,t,9);const q=at('2,5 milhões de anos-luz'),q2=at('uns 27 trilhões de anos'),q3=at('Quase 2 mil vezes');gd.rotation.z=t*.12;
 gal.scale.setScalar(mix(.55,1,ss(0,q3,t)));viagem(2.5e6*9.461e12,q-.2,t,q2,CO.pk);chip('DESTINO: A GALÁXIA VIZINHA',CO.pk,ss(0,.3,u));
 tag('ANDRÔMEDA',P2(new X.Vector3(0,2.75-1.25,DZ))[1],'#ffd0ea',ss(.5,.9,u)*(1-ss(q3-.3,q3,t)));
 // a idade do universo enchendo varias vezes
 if(t>=q3-.05){const a=ss(q3,q3+.3,t),k=Math.max(1,Math.round(1955*ss(q3,q3+1.6,t)));tag(`${dots(k)} × A IDADE DO UNIVERSO`,P2(new X.Vector3(0,2.75-1.25,DZ))[1],CO.am,a);panel('IDADE DO UNIVERSO','QUASE 2 MIL ×',CO.am,a)}
 else if(t>=q2-.05)panel('DE CARRO','27 TRILHÕES DE ANOS',CO.pk,ss(q2+.6,q2+1,t));else panel('DISTÂNCIA','2,5 MILHÕES ANOS-LUZ',CO.pk,ss(q+.3,q+.7,t))}
if(n=='fim'){S=sF;anda(S,t,7);const q=at('Tem mais distâncias');mF.m.rotation.y=t*.1;mF.position.x=-1.6+.2*Math.sin(t*.4);
 const k0=bk(u/.5);c2.save();c2.translate(540,150);c2.scale(k0,k0);pill(-370,-56,740,112,'rgba(8,6,18,.88)');txt('TOPA SER O COPILOTO?',0,2,48,{col:'#fff',st:0});c2.restore();
 LIST.forEach(([nm,vl,col],i)=>{const a=ss(.2+i*.12,.5+i*.12,u),y=290+i*74;pill(140,y-32,800,64,'rgba(8,6,18,.82)',a);txt(nm,180,y+2,30,{al:'left',col:'#fff',st:0,a});c2.save();c2.font='900 30px Montserrat';const w=c2.measureText(vl).width;c2.restore();txt(vl,915,y+2,Math.min(30,30*380/w),{al:'right',col,st:0,a})});
 if(t>=q-.05)panel('DOSSIÊ DO UNIVERSO','NO PERFIL',CO.mi,ss(q,q+.4,t));else panel('A 100 km/h','SEM PARAR',CO.co,ss(.3,.7,u))}
return {S,z,cx,cy,ly};}
