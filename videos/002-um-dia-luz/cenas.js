// 002 - Uma historia so: a sonda a um dia-luz da Terra. Paleta fria (petroleo, indigo, magenta) com dourado.
import {X,rnd,cl,ss,mix,bk,fb,tex,ramp,glow,atm,planet,mk,std,M,c2,txt,pill} from './lib.js';
const rU=ramp([[150,30,0],[240,90,5],[255,160,30],[255,225,120]]);
const tU=tex(512,(x,y,z)=>rU(cl((fb(x*7,y*7,z*7,5)-.22)*1.8)));
const tE=tex(1024,(x,y,z)=>{const l=fb(x*1.9+3.1,y*1.9+1,z*1.9+7,6);let c=l>.53?(l>.63?[150,125,80]:[58,128,58]):[16,70,150].map((v,i)=>v+(l-.35)*[60,160,200][i]);if(Math.abs(y)>.88)c=[240,248,255];const k=ss(.52,.7,fb(x*3+9,y*5,z*3,5))*.85;return c.map(v=>mix(v,255,k))});
const GOLD='#ffc94a',CY='#3fe6d4';
// sonda generica: corpo de 10 lados, prato, haste comprida e haste curta com cilindros
const probe=()=>{const G=new X.Group(),w=std('#e9edf5',{roughness:.35,metalness:.2}),gd=std('#d9a83a',{roughness:.35,metalness:.6,emissive:'#3a2600'}),dk=std('#555c6a',{roughness:.6});
 const pts=[];for(let i=0;i<=24;i++){const r=i/24*1.1;pts.push(new X.Vector2(r,r*r*.32))}const dish=M(new X.LatheGeometry(pts,64),new X.MeshStandardMaterial({color:'#f4f6fb',roughness:.4,side:2}),0,.22,0);G.add(dish);
 G.add(M(new X.CylinderGeometry(.03,.03,.5,8),dk,0,.45,0));G.add(M(new X.CylinderGeometry(.42,.42,.24,10),gd,0,0,0));
 const b1=M(new X.CylinderGeometry(.022,.022,2.4,8),dk,1.3,-.05,0);b1.rotation.z=Math.PI/2;G.add(b1);G.add(M(new X.BoxGeometry(.18,.12,.12),w,2.5,-.05,0));
 const b2=M(new X.CylinderGeometry(.03,.03,1,8),dk,-.85,-.05,0);b2.rotation.z=Math.PI/2;G.add(b2);for(let i=0;i<3;i++){const c=M(new X.CylinderGeometry(.09,.09,.22,16),dk,-.75-i*.24,-.05,0);c.rotation.z=Math.PI/2;G.add(c)}
 const a1=M(new X.CylinderGeometry(.01,.01,1.6,6),dk,-.2,-.8,.2);a1.rotation.z=.25;G.add(a1);
 const disc=M(new X.CylinderGeometry(.13,.13,.02,32),gd,.3,-.05,.42);disc.rotation.x=Math.PI/2;G.add(disc);return G};
// estrelas riscadas
const streaks=(S,n,col)=>{const ge=new X.BufferGeometry(),p=new Float32Array(n*6);ge.setAttribute('position',new X.BufferAttribute(p,3));const L=new X.LineSegments(ge,new X.LineBasicMaterial({color:col,transparent:true,opacity:.7,blending:X.AdditiveBlending,depthWrite:false}));L.frustumCulled=false;S.add(L);return {L,p,ge,d:[...Array(n)].map(()=>({x:(rnd()-.5)*9,y:rnd()*14,z:-2-rnd()*8}))}};
const runStreaks=(s,t,v,len)=>{s.d.forEach((q,j)=>{const y=((q.y-t*v)%14+14)%14-6;s.p.set([q.x,y,q.z,q.x,y+len,q.z],j*6)});s.ge.attributes.position.needsUpdate=true};

// cena 0: gancho - Terra embaixo, sonda la em cima, luz viajando
const s0=mk('rgba(10,90,110,.55)','rgba(70,20,110,.55)');const e0=planet(tE,.45,'#58a8ff');s0.add(e0);e0.position.set(-1,0,0);const p0=probe();p0.scale.setScalar(.22);p0.position.set(1.05,2.15,0);s0.add(p0);const p0g=glow(GOLD,.7,.6);p0g.position.copy(p0.position);s0.add(p0g);
const dots0=[...Array(40)].map((_,i)=>{const k=glow('#9fdcff',.1,.6);const f=i/39;k.position.set(mix(-1,1.05,f),mix(0,2.15,f),0);s0.add(k);return k});const ph0=glow('#fff6c8',.6,1);s0.add(ph0);
// cena 1: lancamento - sonda grande, estrelas riscando
const s1=mk('rgba(20,40,120,.6)','rgba(10,110,120,.5)');const p1=probe();p1.scale.setScalar(1.05);s1.add(p1);const st1=streaks(s1,140,'#bfe8ff');
// cena 2: bolha do Sol
const s2=mk('rgba(90,20,110,.55)','rgba(10,70,120,.55)',0);s2.add(new X.AmbientLight('#8090c0',.6));const sun2=M(new X.SphereGeometry(.28,48,32),new X.MeshBasicMaterial({map:tU,toneMapped:false}));sun2.position.set(0,.55,0);s2.add(sun2,glow('#ffb040',1.8,.9));s2.children[s2.children.length-1].position.copy(sun2.position);
const bub=atm(CY,1.75,2.2);bub.material.uniforms.l.value.set(0,0,1);bub.position.copy(sun2.position);s2.add(bub);const bub2=M(new X.SphereGeometry(1.74,48,32),new X.MeshBasicMaterial({color:CY,transparent:true,opacity:.06,depthWrite:false}));bub2.position.copy(sun2.position);s2.add(bub2);
const NW=90,wind=[...Array(NW)].map(()=>{const k=glow('#ffd890',.12,.8);k.a=rnd()*6.283;k.b=(rnd()-.5)*1.2;k.ph=rnd();s2.add(k);return k});
const pr2=glow(GOLD,.55,1);s2.add(pr2);const pr2c=M(new X.SphereGeometry(.05,16,12),new X.MeshBasicMaterial({color:'#fff'}));s2.add(pr2c);const trail2=[...Array(30)].map(()=>{const k=glow(GOLD,.12,.5);s2.add(k);return k});
const ring2=new X.Mesh(new X.TorusGeometry(.3,.015,8,80),new X.MeshBasicMaterial({color:'#ff5fa8',transparent:true}));s2.add(ring2);
// cena 3: um dia-luz - Terra embaixo, sonda em cima, pulso indo e voltando
const s3=mk('rgba(10,60,120,.6)','rgba(110,20,90,.45)');const e3=planet(tE,.55,'#58a8ff');s3.add(e3);e3.position.set(0,0,0);const p3=probe();p3.scale.setScalar(.26);p3.position.set(0,2.35,0);p3.rotation.x=Math.PI;s3.add(p3);const p3g=glow(GOLD,.8,.5);p3g.position.copy(p3.position);s3.add(p3g);
const dots3=[...Array(36)].map((_,i)=>{const k=glow('#9fdcff',.09,.5);k.position.set(0,mix(.6,2.15,i/35),0);s3.add(k);return k});const up3=glow('#7ff7ff',.7,1),dn3=glow('#ff7ad0',.7,1);s3.add(up3,dn3);
// cena 4: lampada de geladeira -> antena gigante
const s4=mk('rgba(70,30,110,.55)','rgba(10,80,90,.55)',2.2);const bulb=new X.Group();s4.add(bulb);const gl=M(new X.SphereGeometry(.62,48,32),new X.MeshStandardMaterial({color:'#fff4d0',emissive:'#ffd27a',emissiveIntensity:1.4,transparent:true,opacity:.92}),0,.25,0);const nk=M(new X.CylinderGeometry(.3,.42,.35,32),new X.MeshStandardMaterial({color:'#fff4d0',emissive:'#ffd27a',emissiveIntensity:1.2}),0,-.33,0);
const base=new X.Group();for(let i=0;i<5;i++)base.add(M(new X.TorusGeometry(.27,.035,8,40).rotateX(Math.PI/2),std('#b8bcc6',{metalness:.7,roughness:.3}),0,-.55-i*.08,0));base.add(M(new X.CylinderGeometry(.27,.12,.12,24),std('#333'),0,-.97,0));const bg4=glow('#ffd080',3.4,.7);bg4.position.y=.2;bulb.add(gl,nk,base,bg4);
const ant=new X.Group();s4.add(ant);{const pts=[];for(let i=0;i<=30;i++){const r=i/30*1.5;pts.push(new X.Vector2(r,r*r*.28))}const d=M(new X.LatheGeometry(pts,72),new X.MeshStandardMaterial({color:'#eef1f7',roughness:.45,side:2}));const dh=new X.Group();dh.add(d);dh.add(M(new X.CylinderGeometry(.03,.03,.9,8),std('#888'),0,.45,0),M(new X.SphereGeometry(.07,16,12),std('#ccc'),0,.92,0));dh.rotation.x=.55;dh.position.y=.5;ant.add(dh);ant.dh=dh;
 ant.add(M(new X.CylinderGeometry(.22,.4,1.2,6),std('#c9ced8'),0,-.35,0),M(new X.BoxGeometry(1.6,.2,1),std('#8a909c'),0,-1,0))}
const waves=[...Array(5)].map(()=>{const m=new X.Mesh(new X.TorusGeometry(1,.02,8,90),new X.MeshBasicMaterial({color:'#7ff7ff',transparent:true,blending:X.AdditiveBlending,depthWrite:false}));m.rotation.x=Math.PI/2.4;s4.add(m);return m});
// cena 5: disco dourado
const s5=mk('rgba(110,70,10,.5)','rgba(60,20,110,.55)',2.4);const dl5=new X.PointLight('#fff0c0',8,0,1);dl5.position.set(1.5,2,3);s5.add(dl5);
const tR=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const q=c.getContext('2d');q.fillStyle='#d6a23a';q.fillRect(0,0,512,512);for(let r=60;r<250;r+=3){q.strokeStyle=`rgba(${120+((r*37)%90)},${80+((r*17)%60)},20,.55)`;q.lineWidth=1.4;q.beginPath();q.arc(256,256,r,0,7);q.stroke()}q.fillStyle='#b8862a';q.beginPath();q.arc(256,256,55,0,7);q.fill();q.fillStyle='#3a2a10';q.beginPath();q.arc(256,256,8,0,7);q.fill();const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;return t})();
const rec=new X.Group();s5.add(rec);const rd=M(new X.CylinderGeometry(1.25,1.25,.05,96),[new X.MeshStandardMaterial({color:'#b8862a',metalness:.8,roughness:.3}),new X.MeshStandardMaterial({map:tR,metalness:.75,roughness:.28}),new X.MeshStandardMaterial({map:tR,metalness:.75,roughness:.28})]);rd.rotation.x=Math.PI/2;rec.add(rd);const rg5=glow('#ffcf6a',4.2,.35);rg5.position.z=-.3;rec.add(rg5);
const notes=[...Array(26)].map(()=>{const k=glow(['#ffe08a','#7ff7ff','#ff8ad8'][Math.floor(rnd()*3)],.22,.9);k.a=rnd()*6.283;k.ph=rnd();s5.add(k);return k});
const p5=probe();p5.scale.setScalar(.35);s5.add(p5);
// cena 6: fim - sonda sumindo
const s6=mk('rgba(30,20,90,.6)','rgba(10,90,110,.5)');const p6=probe();s6.add(p6);const p6g=glow(GOLD,.6,.6);s6.add(p6g);
const fmt=n=>Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const panel=(lab,val,col,a=1)=>{pill(130,1395,820,140,'rgba(6,10,24,.8)',a);c2.font='800 34px Montserrat';const lw=c2.measureText(lab).width;c2.font='900 80px Montserrat';const vw=c2.measureText(val).width,vs=Math.min(80,80*(905-175-lw-40)/vw);txt(lab,175,1466,34,{al:'left',st:0,w:800,col:'#cfe3ee',a});txt(val,905,1468,vs,{al:'right',st:0,col,a})};
const chip=(s,col,a=1,y=200)=>{c2.save();c2.font='900 64px Montserrat';const w=c2.measureText(s).width+90;c2.restore();pill(540-w/2,y-52,w,104,col,a);txt(s,540,y+2,64,{st:0,col:'#071018',a})};
export default function quadro({n,t,t0,t1,u,d,at,ini}){let S,z=10,cx=0,cy=0,ly=0;
if(n=='hook'){S=s0;e0.m.rotation.y=t*.3;p0.rotation.set(.3,t*.5,.2);const q=at('dia inteiro'),f=cl(t/(at('chegar nela')+.6));ph0.position.set(mix(-1,1.05,f),mix(0,2.15,f),.1);ph0.scale.setScalar(.5+.12*Math.sin(t*9));dots0.forEach((k,i)=>k.material.opacity=i/39<=f?.75:.15);
 const zm=ss(at('Olha essa'),t1,t);z=mix(9.6,6.5,zm);cx=mix(0,.9,zm);cy=mix(.45,1.6,zm);ly=mix(.45,2,zm);
 const k=bk(u/.6);c2.save();c2.translate(540,250);c2.scale(k,k);txt('A SONDA A',0,-60,96,{col:'#fff'});txt('1 DIA-LUZ',0,55,124,{col:GOLD});c2.restore();
 const h=f*24;panel('A LUZ JÁ VIAJOU',Math.floor(h)+' h',f>=1?GOLD:'#7ff7ff',ss(.3,.9,u)*(1-zm))}
if(n=='lancamento'){S=s1;const q=at('Ela saiu da'),q2=at('Voa a uns');const sp=mix(1.2,9,ss(q2,q2+1.5,t));runStreaks(st1,t*sp/3+u*.3,3,mix(.15,1.4,ss(q2,q2+1.5,t)));
 p1.position.set(mix(1.8,0,bk(u/1.6)),.7+.06*Math.sin(t*1.3),0);p1.rotation.set(.45+.1*Math.sin(t*.4),-.6+t*.12,.15);z=mix(8.8,9.8,ss(0,d,u));
 chip('VOYAGER 1','#7ff7ff',ss(.1,.5,u),230);
 if(t>q-.2&&t<q2-.1){const a=ss(q-.2,q+.3,t);panel('PARTIU EM','1977','#7ff7ff',a)}
 if(t>q2-.2){const a=ss(q2-.2,q2+.2,t),v=61000*ss(q2,q2+1.6,t);panel('VELOCIDADE',fmt(v)+' km/h',GOLD,a)}}
if(n=='fronteira'){S=s2;sun2.rotation.y=t*.3;const q=at('furou a bolha'),q2=at('Virou o primeiro');const pulse=1+.02*Math.sin(t*2);bub.scale.setScalar(pulse);bub2.scale.setScalar(pulse);
 wind.forEach(k=>{const f=(k.ph+t*.35)%1,r=.3+f*1.5;k.position.set(Math.cos(k.a)*r,.55+Math.sin(k.a)*r,k.b*.3);k.material.opacity=.8*(1-f)});
 const g=cl((t-t0-.3)/(q+.9-t0-.3)),ang=.9;const r=mix(.4,1.75,g)+Math.max(0,t-q-.9)*.12;const P=[Math.cos(ang)*r,.55+Math.sin(ang)*r,.2];pr2.position.set(...P);pr2c.position.set(...P);
 trail2.forEach((k,i)=>{const rr=Math.max(.35,r-i*.05);k.position.set(Math.cos(ang)*rr,.55+Math.sin(ang)*rr,.2);k.material.opacity=.45*(1-i/30)});
 const hit=ss(q+.6,q+1.6,t);ring2.visible=t>q+.6;ring2.position.set(Math.cos(ang)*1.75,.55+Math.sin(ang)*1.75,.2);ring2.scale.setScalar(.5+hit*2.2);ring2.material.opacity=1-hit;
 z=mix(8.6,8,ss(0,d,u));cx=mix(0,.4,ss(q2,t1,t));cy=mix(.3,.7,ss(q2,t1,t));ly=.6;
 panel('SAIU DA BOLHA DO SOL','2012','#ff7ad0',ss(.2,.7,u));if(t>q2-.1)chip('ESPAÇO ENTRE ESTRELAS','#ff9ad8',ss(q2-.1,q2+.3,t),230)}
if(n=='luzdia'){S=s3;e3.m.rotation.y=t*.25;p3.rotation.y=t*.4;const qa=at('um dia-luz'),qb=at('São quase'),qc=at('Um sinal daqui'),qd=at('Um oi mandado');
 const fd=ss(t0,qa+.4,t);z=mix(10.6,9.8,ss(0,d,u));ly=.35;cy=.35;
 // pulso subindo (24h) e depois ida e volta
 let fu=-1,fdn=-1;if(t>qc&&t<qd)fu=cl((t-qc)/(qd-qc-.4));if(t>=qd){const e=cl((t-qd)/(t1-qd-.5));fu=e<.5?e*2:-1;fdn=e>=.5?(e-.5)*2:-1}
 up3.visible=fu>=0;up3.position.set(0,mix(.6,2.15,fu),.1);dn3.visible=fdn>=0;dn3.position.set(0,mix(2.15,.6,fdn),.1);dots3.forEach(k=>k.material.opacity=.45+.25*Math.sin(t*3+k.position.y*4));
 if(t<qb-.1)panel('DISTÂNCIA',(25.9*fd).toFixed(1).replace('.',',')+' bi km',fd>=1?GOLD:'#7ff7ff',ss(.2,.6,u));
 else if(t<qc-.1){chip('≈ 26 BILHÕES DE KM',GOLD,ss(qb-.1,qb+.3,t),230);panel('DISTÂNCIA','1 dia-luz',GOLD,1)}
 else if(t<qd-.1)panel('SINAL INDO',Math.floor(24*cl(fu))+' h','#7ff7ff',1);
 else{const e=cl((t-qd)/(t1-qd-.5));panel(e<.5?'OI INDO...':'RESPOSTA VOLTANDO',Math.floor(48*e)+' h',e<.5?'#7ff7ff':'#ff7ad0',1);if(e<.5)chip('OI!','#7ff7ff',ss(qd,qd+.3,t),230);else chip('RESPOSTA','#ff9ad8',1,230)}
 if(t>qa-.1&&t<qb-.1)chip('1 DIA-LUZ',GOLD,ss(qa-.1,qa+.3,t),230)}
if(n=='sinal'){S=s4;const q=at('O sinal chega');const k=ss(q-.3,q+.7,t);bulb.visible=k<.99;bulb.scale.setScalar((1-k)*(1+.03*Math.sin(t*6))+.001);bulb.position.set(mix(0,-1.5,k),mix(.6,2.4,k),0);bulb.rotation.y=t*.4;gl.material.emissiveIntensity=1.2+.3*Math.sin(t*8);
 ant.visible=k>0;ant.position.set(0,mix(-4.5,.2,bk(k)),0);ant.dh.rotation.y=.25*Math.sin(t*.4);
 waves.forEach((w,i)=>{const f=((t*.45+i/5)%1);w.visible=k>.5;w.position.set(0,mix(3.6,1,f),0);w.scale.setScalar(mix(2.4,.5,f));w.material.opacity=.5*f*(1-f)*4*.6});
 z=mix(9.4,10,ss(0,d,u));ly=.5;cy=.2;
 if(t<q-.2)chip('LÂMPADA DE GELADEIRA','#ffd27a',ss(.2,.6,u),230);else chip('SINAL QUASE ZERO','#7ff7ff',ss(q,q+.4,t),230)}
if(n=='disco'){S=s5;const q=at('e saudações em'),q2=at('Um recado pra');const g=ss(q2-.2,q2+1.2,t);rec.position.set(0,mix(.7,.2,g),mix(0,-3,g));rec.rotation.set(mix(.15,.6,g)+.05*Math.sin(t),Math.sin(t*.5)*.35,t*.8);rec.scale.setScalar(mix(1,.35,g));
 p5.visible=g>0;p5.scale.setScalar(mix(.001,.5,g));p5.position.set(mix(1.5,.15,g),.5,-2);p5.rotation.set(.3,t*.4,.2);
 notes.forEach(k=>{const f=(k.ph+t*.25)%1,r=1.4+f*1.6;k.position.set(Math.cos(k.a+t*.2)*r,.7+Math.sin(k.a+t*.2)*r*1.1,.4);k.material.opacity=.9*Math.sin(f*Math.PI)*(1-g)});z=9.4;ly=.6;cy=.2;
 if(t<q-.1){pill(260,1400,560,120,'rgba(6,10,24,.8)',ss(.2,.6,u));for(let i=0;i<14;i++){const h=20+70*Math.abs(Math.sin(t*6+i*1.7))*Math.abs(Math.sin(t*2.3+i));pill(305+i*35,1460-h/2,20,h,i%2?'#7ff7ff':GOLD,ss(.2,.6,u))}}
 else if(t<q2-.2)panel('SAUDAÇÕES EM','55 línguas',GOLD,ss(q-.1,q+.3,t));
 else{const a=ss(q2-.2,q2+.3,t);chip('UM RECADO DA TERRA',GOLD,a,230)}}
if(n=='fim'){S=s6;const f=ss(0,d,u);p6.position.set(mix(.4,1.2,f),mix(.9,2.1,f),mix(0,-8,f));p6.scale.setScalar(.6);p6.rotation.set(.3,t*.3,.2);p6g.position.copy(p6.position);p6g.material.opacity=.5+.3*f;z=10;ly=.6;
 const k=bk(u/.5);c2.save();c2.translate(540,330);c2.scale(k,k);pill(-440,-120,880,240,'rgba(6,10,24,.82)');txt('QUANTAS LÍNGUAS',0,-45,74,{col:'#fff',st:0});txt('VOCÊ FALA?',0,50,84,{col:GOLD,st:0});c2.restore();
 ['1','2','3','4+'].forEach((s,j)=>{const a=bk((u-.4-j*.12)/.35);if(u<.4+j*.12)return;c2.save();c2.translate(240+j*200,1470);c2.scale(a,a);c2.fillStyle=['#7ff7ff',GOLD,'#ff9ad8','#a8ff8a'][j];c2.beginPath();c2.arc(0,0,72,0,7);c2.fill();txt(s,0,3,64,{st:0,col:'#071018'});c2.restore()})}
return {S,z,cx,cy,ly};}
