// Biblioteca de desenho. Importe daqui em cenas.js. Nao precisa editar.
import * as X from './three.module.js';
const R=new X.WebGLRenderer({canvas:g,antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);R.toneMapping=X.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
const cam=new X.PerspectiveCamera(40,1080/1920,.1,200);
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,bk=t=>{t=cl(t);const u=t-1;return 1+2.7*u*u*u+1.7*u*u};
const h3=(x,y,z)=>{let n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return n-Math.floor(n)};
function n3(x,y,z){const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let a=x-i,b=y-j,c=z-k;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);const L=(p,q,t)=>p+(q-p)*t;
return L(L(L(h3(i,j,k),h3(i+1,j,k),a),L(h3(i,j+1,k),h3(i+1,j+1,k),a),b),L(L(h3(i,j,k+1),h3(i+1,j,k+1),a),L(h3(i,j+1,k+1),h3(i+1,j+1,k+1),a),b),c)}
const fb=(x,y,z,o=5)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*n3(x,y,z);x*=2.03;y*=2.03;z*=2.03;a*=.5}return s/(1-Math.pow(.5,o))};
function tex(w,f){const c=document.createElement('canvas');c.width=w;c.height=w/2;const q=c.getContext('2d'),d=q.createImageData(w,w/2);
for(let j=0;j<w/2;j++)for(let i=0;i<w;i++){const th=j/(w/2)*Math.PI,ph=i/w*6.28318,s=Math.sin(th);const k=f(s*Math.cos(ph),Math.cos(th),s*Math.sin(ph)),p=(j*w+i)*4;d.data[p]=k[0];d.data[p+1]=k[1];d.data[p+2]=k[2];d.data[p+3]=255}
q.putImageData(d,0,0);const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;t.anisotropy=4;return t}
const ramp=(st)=>v=>{v=cl(v)*(st.length-1);const i=Math.min(st.length-2,Math.floor(v)),t=v-i;return st[i].map((a,k)=>mix(a,st[i+1][k],t))};
function spr(st){const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d'),r=q.createRadialGradient(128,128,0,128,128,128);st.forEach(s=>r.addColorStop(s[0],s[1]));q.fillStyle=r;q.fillRect(0,0,256,256);return new X.CanvasTexture(c)}
const tG=spr([[0,'#fff'],[.15,'rgba(255,255,255,.6)'],[.4,'rgba(255,255,255,.18)'],[1,'rgba(255,255,255,0)']]);
const glow=(c,s,o=1)=>{const m=new X.Sprite(new X.SpriteMaterial({map:tG,color:c,blending:X.AdditiveBlending,transparent:true,depthWrite:false,opacity:o}));m.scale.set(s,s,1);return m};
const atm=(c,r,p=3)=>{const m=new X.Mesh(new X.SphereGeometry(r,64,48),new X.ShaderMaterial({uniforms:{c:{value:new X.Color(c)},l:{value:new X.Vector3(-1,.6,.8).normalize()}},transparent:true,depthWrite:false,blending:X.AdditiveBlending,side:X.BackSide,vertexShader:'varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);w=normalize(cameraPosition-p.xyz);gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:`uniform vec3 c,l;varying vec3 n,w;void main(){float d=max(0.,-dot(n,w));float a=pow(d,${p.toFixed(1)})*3.;a*=.15+.85*smoothstep(-.5,.7,dot(n,l));gl_FragColor=vec4(c*a,a);}`}));return m};
const planet=(t,r,ac)=>{const G=new X.Group(),m=new X.Mesh(new X.SphereGeometry(r,96,64),new X.MeshStandardMaterial({map:t,roughness:.9}));G.add(m);if(ac)G.add(atm(ac,r*1.16));G.m=m;return G};
const bg=(a,b)=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d');q.fillStyle='#03040b';q.fillRect(0,0,270,480);[[70,110,220,a],[220,330,230,b],[130,220,150,a]].forEach(([x,y,r,k])=>{const d=q.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,k);d.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=d;q.fillRect(0,0,270,480)});const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;return t};
function mk(a,b,sun=2.8){const s=new X.Scene();s.background=bg(a,b);const n=900,p=new Float32Array(n*3),cc=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(rnd()-.5)*50;p[i*3+1]=(rnd()-.5)*70;p[i*3+2]=-8-rnd()*45;const v=.3+rnd()*.9;cc[i*3]=v;cc[i*3+1]=v*(.85+rnd()*.15);cc[i*3+2]=v}
const G=new X.BufferGeometry();G.setAttribute('position',new X.BufferAttribute(p,3));G.setAttribute('color',new X.BufferAttribute(cc,3));s.st=new X.Points(G,new X.PointsMaterial({map:tG,size:.42,vertexColors:true,transparent:true,depthWrite:false,blending:X.AdditiveBlending}));s.add(s.st);
if(sun){const d=new X.DirectionalLight('#fff3e0',sun);d.position.set(-5,3,4);s.add(d);s.add(new X.AmbientLight('#5068a0',.35));}return s}
const std=(c,o={})=>new X.MeshStandardMaterial({color:c,roughness:.5,...o}),M=(ge,m,x=0,y=0,z=0)=>{const k=new X.Mesh(ge,m);k.position.set(x,y,z);return k};
const c2=o.getContext('2d');
function txt(s,x,y,sz,{col='#fff',w=900,st=.16,al='center',a=1}={}){c2.globalAlpha=a;c2.font=`${w} ${sz}px Montserrat`;c2.textAlign=al;c2.textBaseline='middle';c2.lineJoin='round';if(st){c2.lineWidth=sz*st;c2.strokeStyle='#05060c';c2.strokeText(s,x,y)}c2.fillStyle=col;c2.fillText(s,x,y);c2.globalAlpha=1}
const pill=(x,y,w,h,col,a=1)=>{c2.globalAlpha=a;c2.fillStyle=col;c2.beginPath();c2.roundRect(x,y,w,h,h/2);c2.fill();c2.globalAlpha=1};
export {X,rnd,cl,ss,mix,bk,n3,fb,tex,ramp,spr,tG,glow,atm,planet,bg,mk,std,M,c2,txt,pill,R,cam};
