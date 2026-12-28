// Laco principal: chama a cena certa, desenha legenda, selo com numero, barra de progresso e corte.
import {X,cl,ss,bk,R,cam,c2,txt,pill} from './lib.js';
const T=await (await fetch('tempo.json')).json(),RT=await (await fetch('roteiro.json')).json(),CE={};RT.cenas.forEach(c=>CE[c.id]=c);
const quadro=(await import('./cenas.js')).default;
const nz=s=>s.toLowerCase().replace(/[.,:;!?]/g,'').trim(),W=T.caps.flatMap(c=>c[0]);
// at('frase'): segundo em que a frase comeca a ser falada (texto como aparece na legenda)
const at=s=>{const q=nz(s).split(/\s+/),w=W.flatMap(x=>nz(x[0]).split(/\s+/).map(y=>[y,x[1]]));for(let i=0;i<=w.length-q.length;i++)if(q.every((y,j)=>w[i+j][0]===y))return w[i][1];throw new Error('at(): frase nao encontrada no roteiro: '+s)};
const sc=T.scenes,ini=id=>sc.find(s=>s[0]===id)[1];
window.draw=t=>{let i=sc.length-1;while(i&&sc[i][1]>t)i--;const n=sc[i][0],t0=sc[i][1],t1=(sc[i+1]||[0,T.dur])[1],ad=i?0:.6,u=t-t0+ad,d=t1-t0+ad;/* ad: a primeira cena comeca adiantada, pro titulo ja estar no primeiro quadro */c2.clearRect(0,0,1080,1920);
let {S,z=10,cx=0,cy=0,ly=0}=quadro({n,t,t0,t1,u,d,at,ini,T,cena:CE[n]});
const pn=i?1-ss(0,.4,u):0;z*=1-.22*pn;if(S.st){S.st.rotation.z=t*.012;S.st.position.y=-(t%66)*.02}cam.position.set(cx,cy,z);cam.lookAt(0,ly,0);R.render(S,cam);
if(CE[n].numero){const k=bk(u/.4),c=CE[n].cor||'#ffd23f';c2.save();c2.translate(150,235);c2.scale(k,k);c2.fillStyle=c;c2.beginPath();c2.arc(0,0,82,0,7);c2.fill();c2.lineWidth=10;c2.strokeStyle='#05060c';c2.stroke();txt(String(CE[n].numero),0,4,108,{st:0,col:'#0a0a12'});c2.restore();const a=ss(.15,.4,u);txt(CE[n].nome,262,239,Math.min(72,960/CE[n].nome.length),{al:'left',a})}
const c=T.caps.filter(c=>c[1]-.04<=t).pop();if(c&&t<c[2]+.22){const ws=c[0].map(x=>x[0].toUpperCase());let sz=92;c2.font=`900 ${sz}px Montserrat`;let tot=c2.measureText(ws.join(' ')).width;if(tot>860){sz*=860/tot;c2.font=`900 ${sz}px Montserrat`}tot=c2.measureText(ws.join(' ')).width;const sp=c2.measureText(' ').width,k=.88+.12*bk((t-c[1]+.04)/.16);let x=-tot/2;let ac=0;c[0].forEach((w,j)=>{if(w[1]<=t+.03)ac=j});c2.save();c2.translate(510,1270);c2.scale(k,k);ws.forEach((w,j)=>{const W=(c2.font=`900 ${sz}px Montserrat`,c2.measureText(w).width);txt(w,x,0,sz,{al:'left',st:.24,col:j==ac?'#ffd23f':'#fff'});x+=W+sp});c2.restore()}
if(i&&u<.16){c2.fillStyle=`rgba(255,255,255,${.55*(1-u/.16)})`;c2.fillRect(0,0,1080,1920)}
c2.fillStyle='rgba(255,255,255,.18)';c2.fillRect(0,0,1080,8);c2.fillStyle='#ffd23f';c2.fillRect(0,0,1080*t/T.dur,8)};await document.fonts.ready;draw(0);window.ok=1;
