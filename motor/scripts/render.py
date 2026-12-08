"""python render.py <projeto> --quadros 2,10,25   -> quadros/*.jpg + quadros/folha.jpg
   python render.py <projeto> --final [--rapido] [--processos 2]   -> <arquivo>.mp4 (retoma se for interrompido)
   --rapido: 540x960, pra testar o ritmo. CHROME=/caminho usa outro navegador."""
import argparse, functools, hashlib, http.server, json, os, pathlib, subprocess, sys, threading, time
import imageio_ffmpeg
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8')
MOTOR=pathlib.Path(__file__).resolve().parent.parent/'assets'/'motor'; FF=imageio_ffmpeg.get_ffmpeg_exe(); FPS=30; BLOCO=150
ap=argparse.ArgumentParser(); ap.add_argument('projeto'); ap.add_argument('--quadros'); ap.add_argument('--final',action='store_true'); ap.add_argument('--rapido',action='store_true'); ap.add_argument('--processos',type=int,default=max(1,min(3,(os.cpu_count() or 2)//2))); ap.add_argument('--trecho',help=argparse.SUPPRESS)
o=ap.parse_args(); P=pathlib.Path(o.projeto).resolve()

class H(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.js':'text/javascript','.json':'application/json','.html':'text/html'}
    def log_message(self,*a): pass
    def translate_path(self,path):
        n=pathlib.PurePosixPath(path.split('?')[0]).name
        return str(P/n if (P/n).is_file() else MOTOR/n)
class S(http.server.ThreadingHTTPServer):
    def handle_error(self,*a): pass
def pagina(fn):
    srv=S(('127.0.0.1',0),H); threading.Thread(target=srv.serve_forever,daemon=True).start(); erros=[]
    with sync_playwright() as p:
        kw={'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']+(['--no-sandbox'] if os.name!='nt' and os.geteuid()==0 else []),**kw)
        pg=b.new_page(viewport={'width':1080,'height':1920}); pg.on('pageerror',lambda e:erros.append(str(e))); pg.on('console',lambda m:m.type=='error' and erros.append(m.text))
        pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html')
        try: pg.wait_for_function('window.ok',timeout=180000 if not erros else 1000)
        except Exception: sys.exit('ERRO na pagina:\n'+('\n'.join(erros) or 'demorou demais pra carregar'))
        fn(pg); b.close()

def quadros():
    d=P/'quadros'; d.mkdir(exist_ok=True); ts=[float(x) for x in o.quadros.split(',')]; fs=[]
    def f(pg):
        for t in ts: pg.evaluate(f'draw({t})'); q=d/f't{t:06.2f}.jpg'; pg.screenshot(path=str(q),type='jpeg',quality=90); fs.append(q)
    pagina(f); n=len(fs); cols=min(5,n); lins=-(-n//cols)
    a=[]; [a.extend(['-i',str(q)]) for q in fs]
    fc=''.join(f'[{i}]scale=360:640[s{i}];' for i in range(n))+''.join(f'[s{i}]' for i in range(n))+(f'concat=n={n}:v=1:a=0,' if n>1 else 'null,')+f'tile={cols}x{lins}'
    subprocess.run([FF,'-v','error','-y',*a,'-filter_complex',fc,'-frames:v','1','-update','1',str(d/'folha.jpg')],check=True); print('ok',d/'folha.jpg')

def trecho():
    a,b,out=o.trecho.split(',',2); out=pathlib.Path(out); tmp=out.with_name('tmp_'+out.name)
    def f(pg):
        vf='scale=540:960:' if o.rapido else 'scale='
        ff=subprocess.Popen([FF,'-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-vf',vf+'in_range=pc:out_range=tv','-c:v','libx264','-crf','19','-preset','veryfast','-threads','1','-pix_fmt','yuv420p',str(tmp)],stdin=subprocess.PIPE)
        for k in range(int(a),int(b)): pg.evaluate(f'draw({k/FPS})'); ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
        ff.stdin.close()
        if ff.wait(): sys.exit('ffmpeg falhou')
        os.replace(tmp,out)
    pagina(f)

def final():
    T=json.loads((P/'tempo.json').read_text(encoding='utf-8')); R=json.loads((P/'roteiro.json').read_text(encoding='utf-8')); N=int(T['dur']*FPS)
    h=hashlib.sha1(b''.join((x).read_bytes() for x in [P/'cenas.js',P/'tempo.json',P/'roteiro.json',MOTOR/'motor.js',MOTOR/'lib.js'])+str(o.rapido).encode()).hexdigest()[:10]
    d=P/'trechos'/h; d.mkdir(parents=True,exist_ok=True); fila=[(a,min(N,a+BLOCO),d/f'p{a:05d}.mp4') for a in range(0,N,BLOCO)]; todos=[x[2] for x in fila]; fila=[x for x in fila if not x[2].exists()]; tot=len(todos); rod=[]; t0=time.time()
    while fila or rod:
        while fila and len(rod)<o.processos:
            a,b,q=fila.pop(0); rod.append(subprocess.Popen([sys.executable,__file__,str(P),'--trecho',f'{a},{b},{q}']+(['--rapido'] if o.rapido else [])))
        time.sleep(.5)
        for r in rod[:]:
            if r.poll() is not None:
                rod.remove(r)
                if r.returncode:
                    for x in rod: x.terminate()
                    sys.exit('Um trecho falhou. Rode de novo pra retomar.')
                print(f'{sum(q.exists() for q in todos)}/{tot} trechos, {time.time()-t0:.0f} s',flush=True)
    l=d/'lista.txt'; l.write_text(''.join(f"file '{q.name}'\n" for q in todos),encoding='utf-8'); out=P/(R.get('arquivo','video')+('-rapido' if o.rapido else '')+'.mp4')
    subprocess.run([FF,'-v','error','-y','-f','concat','-safe','0','-i',str(l),'-i',str(P/'mix.wav'),'-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',str(out)],check=True); print('PRONTO:',out)
if o.trecho: trecho()
elif o.quadros: quadros()
elif o.final: final()
else: ap.error('use --quadros ou --final')
