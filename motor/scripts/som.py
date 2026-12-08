"""Trilha + efeitos gerados por codigo: python som.py <projeto> -> mix.wav"""
import sys, json, pathlib, re, numpy as np, soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
P=pathlib.Path(sys.argv[1]); T=json.loads((P/'tempo.json').read_text(encoding='utf-8')); R=json.loads((P/'roteiro.json').read_text(encoding='utf-8'))
SR=48000; v,_=sf.read(P/'voz.wav'); v=resample_poly(v,2,1); N=int(T['dur']*SR)+SR//4; v=np.pad(v,(0,max(0,N-len(v))))[:N]
rng=np.random.default_rng(3); t=np.arange(N)/SR; m=np.zeros(N); L=4.0
ch=[[110,164.8,220,261.6],[87.3,130.8,174.6,220],[130.8,196,261.6,329.6],[98,146.8,196,246.9]]
for i in range(int(T['dur']/L)+1):
    a=int(i*L*SR); b=min(N,a+int((L+1.2)*SR))
    if a>=N: break
    x=np.arange(b-a)/SR; e=np.minimum(1,x)*np.minimum(1,np.maximum(0,(L+1.2-x)/1.2)); c=ch[i%4]
    for f in c:
        for d in (.997,1.003): m[a:b]+=e*.05*(np.sin(6.283*f*d*x)+.3*np.sin(6.283*2*f*d*x+1))
    m[a:b]+=e*.1*np.sin(6.283*c[0]/2*x)
    for k in range(16):
        p=a+int(k*L/16*SR); q=min(N,p+int(.5*SR))
        if p<N: y=np.arange(q-p)/SR; m[p:q]+=.035*np.sin(6.283*c[[0,2,3,1][k%4]]*2*y)*np.exp(-y*7)
    for k in range(4):
        p=a+int(k*SR); q=min(N,p+int(.35*SR))
        if p<N and i>0: y=np.arange(q-p)/SR; m[p:q]+=.16*np.sin(6.283*(48*y+6*(1-np.exp(-y*25))))*np.exp(-y*11)
m=sosfilt(butter(2,3800,fs=SR,output='sos'),m); env=sosfilt(butter(1,3,fs=SR,output='sos'),np.abs(v)); m*=1-.45*np.clip(env/.06,0,1)
fx=np.zeros(N)
def add(p,y):
    p=int(p*SR)
    if p<0: y=y[-p:]; p=0
    q=min(N,p+len(y))
    if q>p: fx[p:q]+=y[:q-p]
for n,s in T['scenes'][1:]:
    x=np.arange(int(.55*SR))/SR; add(s-.48,.28*sosfilt(butter(2,[500,4500],'band',fs=SR,output='sos'),rng.normal(size=len(x)))*(x/.5)**3*np.exp(-np.maximum(0,x-.45)*60))
    x=np.arange(int(.7*SR))/SR; add(s,.28*np.sin(6.283*(50*x+9*(1-np.exp(-x*18))))*np.exp(-x*6))
# "impacto" no roteiro: palavra em que a musica some e toca um grave; volta no comeco da ultima cena
if R.get('impacto'):
    nz=lambda s:re.sub(r'[^\w]','',s.lower()); h=[w[1] for c in T['caps'] for w in c[0] if nz(w[0])==nz(R['impacto'])]
    if h:
        h=h[-1]; m*=1-.85/(1+np.exp(-np.clip((t-h)*12,-50,50)))/(1+np.exp(np.clip((t-T['scenes'][-1][1]-.6)*8,-50,50)))
        x=np.arange(int(1.6*SR))/SR; add(h+.05,.45*np.sin(6.283*(34*x+30*(1-np.exp(-x*5))))*np.exp(-x*2.5))
o=v/np.abs(v).max()*.85+.42*m+fx*.6; o*=np.clip((T['dur']-t)/.5,0,1); o=np.tanh(o*1.05)
sf.write(P/'mix.wav',np.stack([o,o],1),SR); print('ok', P/'mix.wav')
