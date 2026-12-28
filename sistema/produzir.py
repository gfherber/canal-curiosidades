"""Agente produtor: transforma cada pasta nova de videos/ em MP4 e guarda num release do GitHub."""
import json, os, pathlib, shutil, subprocess, sys, tempfile
from validar import validar
RAIZ = pathlib.Path(__file__).resolve().parent.parent; EST = RAIZ / 'estado'; EST.mkdir(exist_ok=True)
CFG = json.loads((RAIZ / 'config.json').read_text('utf-8')); SCR = RAIZ / 'motor' / 'scripts'

def rodar(*a, env=None): subprocess.run([str(x) for x in a], check=True, env=env)
SEM_CHAVE = {k: v for k, v in os.environ.items() if k not in ('GEMINI_API_KEY', 'GH_TOKEN')}

def versao_curta(p, voz):
    """versao do Instagram: so as cenas de "curto". Reaproveita a narracao em cache. Se falhar, o Instagram recebe a versao longa."""
    r = json.loads((p / 'roteiro.json').read_text('utf-8')); ids = r.get('curto')
    if not ids: return None
    q = pathlib.Path(tempfile.mkdtemp()) / p.name
    try:
        shutil.copytree(p, q, ignore=shutil.ignore_patterns('*.mp4', 'trechos', 'quadros'))
        r['cenas'] = [c for c in r['cenas'] if c['id'] in ids]; r['arquivo'] = 'curto'
        (q / 'roteiro.json').write_text(json.dumps(r, ensure_ascii=False), 'utf-8')
        rodar(sys.executable, SCR / 'voz.py', q, '--motor', voz, env={**SEM_CHAVE, 'GEMINI_API_KEY': os.environ.get('GEMINI_API_KEY', '')})
        rodar(sys.executable, SCR / 'som.py', q, env=SEM_CHAVE)
        rodar(sys.executable, SCR / 'render.py', q, '--final', '--processos', os.cpu_count() or 2, env=SEM_CHAVE)
        mp4 = p / (p.name + '-curto.mp4'); shutil.move(q / 'curto.mp4', mp4); return mp4
    except Exception as x:
        print(f'::warning::{p.name}: versao curta falhou ({x}); o Instagram vai receber a longa'); return None
    finally: shutil.rmtree(q.parent, ignore_errors=True)

def produzir(p):
    erros = validar(p)
    if erros: raise RuntimeError('; '.join(erros))
    voz = 'gemini'
    try: rodar(sys.executable, SCR / 'voz.py', p, '--motor', 'gemini', env={**SEM_CHAVE, 'GEMINI_API_KEY': os.environ.get('GEMINI_API_KEY', '')})
    except subprocess.CalledProcessError:
        print('::warning::Gemini falhou; usando a voz Kokoro'); voz = 'kokoro'
        rodar(sys.executable, SCR / 'voz.py', p, '--motor', 'kokoro', env=SEM_CHAVE)
    dur = json.loads((p / 'tempo.json').read_text('utf-8'))['dur']
    if not 61 <= dur <= 100: print(f'::warning::{p.name} tem {dur:.0f} s; o TikTok so paga acima de 1 minuto')
    rodar(sys.executable, SCR / 'som.py', p, env=SEM_CHAVE)
    rodar(sys.executable, SCR / 'render.py', p, '--final', '--processos', os.cpu_count() or 2, env=SEM_CHAVE)
    r = json.loads((p / 'roteiro.json').read_text('utf-8')); mp4 = p / (p.name + '.mp4'); os.replace(p / (r.get('arquivo', 'video') + '.mp4'), mp4)
    curto = versao_curta(p, voz)
    tag = 'video-' + p.name
    subprocess.run(['gh', 'release', 'delete', tag, '--yes', '--cleanup-tag'], capture_output=True)
    rodar('gh', 'release', 'create', tag, mp4, *([curto] if curto else []), '--title', r['titulo'], '--notes', f'{dur:.0f} s, voz {voz}', '--latest=false')
    (EST / f'{p.name}.json').write_text(json.dumps({'tag': tag, 'duracao': dur, 'voz': voz, 'curto': bool(curto), 'redes': {}}, indent=2), 'utf-8')
    shutil.rmtree(p / 'trechos', ignore_errors=True)

novos = [p for p in sorted((RAIZ / 'videos').iterdir()) if p.is_dir() and not (EST / f'{p.name}.json').exists()]
falhas = 0
for p in novos[:CFG['videos_por_execucao']]:
    print('==', p.name, flush=True)
    try: produzir(p)
    except Exception as e: falhas += 1; print(f'::error::{p.name}: {e}')
sys.exit(bool(falhas))
