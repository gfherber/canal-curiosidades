"""Narracao + tempos da legenda.
python voz.py <projeto> --motor gemini|kokoro|arquivo [--audio fala.wav] [--sem-whisper]
gemini : le a chave da variavel de ambiente GEMINI_API_KEY (uma chamada por cena; fica em cache)
kokoro : voz gratis offline (baixa ~350 MB na primeira vez)
arquivo: usa um WAV/MP3 ja pronto (ex.: baixado do Google AI Studio). Precisa do faster-whisper."""
import argparse, base64, difflib, hashlib, io, json, os, pathlib, re, subprocess, sys, time, urllib.error, urllib.request
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
sys.stdout.reconfigure(encoding='utf-8')
SR=24000
norm=lambda s: re.sub(r'[^\w]','',s.lower())

def trim(a):
    e=np.where(np.abs(a)>.012)[0]
    if not len(e): raise SystemExit('Audio veio em silencio.')
    return a[max(0,e[0]-400):e[-1]+1400]
def ler(b):
    a,sr=sf.read(b,dtype='float64')
    if a.ndim>1: a=a.mean(1)
    g=np.gcd(sr,SR); return resample_poly(a,SR//g,sr//g) if sr!=SR else a

def achar_audio(o):
    """maior string base64 num campo 'data' da resposta"""
    best=None
    if isinstance(o,dict):
        for k,v in o.items():
            c=v if k=='data' and isinstance(v,str) else achar_audio(v)
            if c and (best is None or len(c)>len(best)): best=c
    elif isinstance(o,list):
        for v in o:
            c=achar_audio(v)
            if c and (best is None or len(c)>len(best)): best=c
    return best

def gemini(texto,voz,estilo,modelo,cache):
    key=os.environ.get('GEMINI_API_KEY')
    f=cache/(hashlib.sha1(f'{modelo}|{voz}|{estilo}|{texto}'.encode()).hexdigest()[:16]+'.wav')
    if not f.exists():
        if not key: raise SystemExit('Falta a variavel de ambiente GEMINI_API_KEY (crie a chave em aistudio.google.com).')
        corpo={'model':modelo,'input':[{'type':'user_input','content':[{'type':'text','text':texto,'annotations':[{'type':'speech_metadata','style':estilo}]}]}],
               'response_format':{'type':'audio'},'generation_config':{'speech_config':[{'voice':voz}]}}
        for n in range(4):
            r=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions',json.dumps(corpo).encode(),{'x-goog-api-key':key,'Content-Type':'application/json'})
            try:
                resp=json.load(urllib.request.urlopen(r,timeout=180)); break
            except urllib.error.HTTPError as e:
                msg=e.read().decode('utf-8','replace')[:600]
                if e.code in (429,500,503) and n<3: print(f'  Gemini respondeu {e.code}; nova tentativa em {20*(n+1)} s'); time.sleep(20*(n+1)); continue
                raise SystemExit(f'Gemini erro {e.code}: {msg}')
        d=achar_audio(resp)
        if not d: raise SystemExit('Resposta do Gemini sem audio. Campos: '+', '.join(resp))
        b=base64.b64decode(d)
        a=ler(io.BytesIO(b)) if b[:4]==b'RIFF' else np.frombuffer(b[:len(b)//2*2],'<i2')/32768
        cache.mkdir(parents=True,exist_ok=True); sf.write(f,a,SR)
    return ler(f)

_k=None
def kokoro(texto,voz):
    global _k
    if _k is None:
        from kokoro_onnx import Kokoro
        d=pathlib.Path(os.environ.get('KOKORO_DIR',pathlib.Path.home()/'.cache'/'kokoro')); d.mkdir(parents=True,exist_ok=True)
        for n in ('kokoro-v1.0.onnx','voices-v1.0.bin'):
            if not (d/n).exists():
                print('Baixando',n,'...'); urllib.request.urlretrieve('https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'+n,d/(n+'.tmp')); (d/(n+'.tmp')).rename(d/n)
        _k=Kokoro(str(d/'kokoro-v1.0.onnx'),str(d/'voices-v1.0.bin'))
    return _k.create(texto,voice=voz,speed=1.1,lang='pt-br')[0].astype('float64')

_w=None
def whisper_tempos(a,palavras):
    """tempo real de cada palavra do roteiro; None se o whisper nao estiver disponivel"""
    global _w
    try:
        if _w is None:
            from faster_whisper import WhisperModel
            _w=WhisperModel('small',device='cpu',compute_type='int8')
        seg,_=_w.transcribe(resample_poly(a,2,3).astype('float32'),language='pt',word_timestamps=True)
        W=[(norm(x.word),x.start,x.end) for s in seg for x in s.words]
    except Exception as e:
        print('  aviso: whisper indisponivel (',type(e).__name__,str(e)[:120],')'); _w=False; return None
    if not W: return None
    m={}
    for b in difflib.SequenceMatcher(a=[norm(p) for p in palavras],b=[x[0] for x in W],autojunk=False).get_matching_blocks():
        for k in range(b.size): m[b.a+k]=W[b.b+k]
    if len(m)<.5*len(palavras): print('  aviso: audio diferente do roteiro, so',len(m),'de',len(palavras),'palavras bateram'); return None
    ix=sorted(m); n=len(palavras)
    return [float(x) for x in np.interp(range(n+1),[-.5 if ix[0]>0 else 0]+ [i for i in ix if i>0 or ix[0]>0]+[n],[W[0][1] if ix[0]>0 else m[0][1]]+[m[i][1] for i in ix if i>0 or ix[0]>0]+[W[-1][2]])]
def estimar(a,palavras):
    w=np.array([len(norm(x))+1.6+(5 if x[-1] in '.?!' else 3 if x[-1] in ',:' else 0) for x in palavras]); w[-1]-=3 if palavras[-1][-1] in '.?!' else 0
    return list(np.r_[0,np.cumsum(w)]/w.sum()*(len(a)/SR-.06))

def main():
    ap=argparse.ArgumentParser(); ap.add_argument('projeto'); ap.add_argument('--motor',choices=['gemini','kokoro','arquivo','ensaio'],default='gemini'); ap.add_argument('--audio'); ap.add_argument('--modelo',default='gemini-3.8-flash-tts'); ap.add_argument('--sem-whisper',action='store_true')
    o=ap.parse_args(); P=pathlib.Path(o.projeto); R=json.loads((P/'roteiro.json').read_text(encoding='utf-8')); V=R.get('voz',{})
    C=R['cenas']; blocos=[]   # (lista de (cena,palavras), audio, pausa depois)
    if o.motor=='arquivo':
        if not o.audio: raise SystemExit('Use --audio caminho/do/audio')
        src=pathlib.Path(o.audio)
        if not src.exists(): raise SystemExit(f'Nao achei {src}')
        import imageio_ffmpeg; tmp=P/'_fala.wav'; subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-y','-i',str(src),'-ac','1','-ar',str(SR),str(tmp)],check=True)
        blocos.append(([(c['id'],' '.join(c['falas']).split()) for c in C],trim(ler(tmp)),.2))
    else:
        for c in C:
            if o.motor=='ensaio':   # sem voz: so estima os tempos, pra conferir as imagens
                t=' '.join(c['falas']); blocos.append(([(c['id'],t.split())],np.zeros(int(.38*len(t.split())*SR)),.45)); o.sem_whisper=True
            elif o.motor=='gemini':
                print('Gemini:',c['id']); t=' '.join(c['falas']); blocos.append(([(c['id'],t.split())],trim(gemini(t,V.get('gemini','Puck'),V.get('estilo',''),o.modelo,P/'cache_voz')),.45))
            else:
                for i,f in enumerate(c['falas']): blocos.append(([(c['id'],f.split())],trim(kokoro(f,V.get('kokoro','pm_alex'))),.45 if i==len(c['falas'])-1 else .2))
    t=.15; out=[np.zeros(int(t*SR))]; cenas=[]; caps=[]; D=R.get('legenda',{})
    for partes,a,pausa in blocos:
        pl=[w for _,ws in partes for w in ws]
        tm=None if (o.sem_whisper or _w is False) else whisper_tempos(a,pl)
        if tm is None:
            if o.motor=='arquivo': raise SystemExit('Com audio pronto preciso do faster-whisper pra sincronizar: pip install faster-whisper')
            tm=estimar(a,pl)
        k=0
        for cid,w in partes:
            ed=[t+x for x in tm[k:k+len(w)+1]]; k+=len(w)
            if not cenas or cenas[-1][0]!=cid: cenas.append([cid,round(max(0,ed[0]-.05),3) if cenas else 0])
            it=[]; i=0
            while i<len(w):
                c,tx=1,w[i]
                for p,r in D.items():
                    q=[norm(x) for x in p.split()]
                    if [norm(x) for x in w[i:i+len(q)]]==q: c,tx=len(q),r
                it.append((tx,ed[i],ed[i+c],w[i+c-1][-1] in '.,:?!')); i+=c
            g=[]
            def fecha():
                caps.append([[[x[0].strip('.:,'),round(x[1],3)] for x in g],round(g[0][1],3),round(g[-1][2],3)]); g.clear()
            for x in it:
                g.append(x)
                if x[3] or len(' '.join(y[0] for y in g))>=13 or len(g)==3: fecha()
            if g: fecha()
        out+=[a,np.zeros(int(pausa*SR))]; t+=len(a)/SR+pausa
    out.append(np.zeros(int(.9*SR))); t+=.9
    sf.write(P/'voz.wav',np.concatenate(out),SR)
    (P/'tempo.json').write_text(json.dumps({'scenes':cenas,'caps':caps,'dur':round(t,3)},ensure_ascii=False),encoding='utf-8')
    print(f'Duracao: {t:.1f} s'); [print(f'  {c[0]}: {c[1]:.1f} s') for c in cenas]
main()
