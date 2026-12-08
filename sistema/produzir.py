"""Agente produtor: transforma cada pasta nova de videos/ em MP4 e guarda num release do GitHub."""
import json, os, pathlib, shutil, subprocess, sys
from validar import validar
RAIZ = pathlib.Path(__file__).resolve().parent.parent; EST = RAIZ / 'estado'; EST.mkdir(exist_ok=True)
CFG = json.loads((RAIZ / 'config.json').read_text('utf-8')); SCR = RAIZ / 'motor' / 'scripts'

def rodar(*a, env=None): subprocess.run([str(x) for x in a], check=True, env=env)
SEM_CHAVE = {k: v for k, v in os.environ.items() if k not in ('GEMINI_API_KEY', 'GH_TOKEN')}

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
    tag = 'video-' + p.name
    subprocess.run(['gh', 'release', 'delete', tag, '--yes', '--cleanup-tag'], capture_output=True)
    rodar('gh', 'release', 'create', tag, mp4, '--title', r['titulo'], '--notes', f'{dur:.0f} s, voz {voz}', '--latest=false')
    (EST / f'{p.name}.json').write_text(json.dumps({'tag': tag, 'duracao': dur, 'voz': voz, 'redes': {}}, indent=2), 'utf-8')
    shutil.rmtree(p / 'trechos', ignore_errors=True)

novos = [p for p in sorted((RAIZ / 'videos').iterdir()) if p.is_dir() and not (EST / f'{p.name}.json').exists()]
falhas = 0
for p in novos[:CFG['videos_por_execucao']]:
    print('==', p.name, flush=True)
    try: produzir(p)
    except Exception as e: falhas += 1; print(f'::error::{p.name}: {e}')
sys.exit(bool(falhas))
