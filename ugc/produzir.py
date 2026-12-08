"""Produz UM video UGC da fila: pessoa ficticia com o produto, narracao, legenda e musica.
python ugc/produzir.py            producao (gasta creditos do Google; respeita limite_usd_mes)
python ugc/produzir.py --ensaio   nao chama o Google: usa a foto no lugar dos clipes e voz offline"""
import base64, datetime as dt, json, os, pathlib, subprocess, sys, urllib.error, urllib.request
import numpy as np, soundfile as sf
from scipy.signal import butter, resample_poly, sosfilt
UGC = pathlib.Path(__file__).resolve().parent; RAIZ = UGC.parent; EST = UGC / 'estado'; EST.mkdir(exist_ok=True)
CFG = json.loads((UGC / 'config.json').read_text('utf-8')); ENSAIO = '--ensaio' in sys.argv
CHAVE = os.environ.get('GEMINI_UGC_KEY', '').strip(); GASTOS = EST / 'gastos.json'; FONTES = RAIZ / 'motor/assets/motor'
MES = dt.date.today().isoformat()[:7]; V = 'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1'
ENC = ['-r', '30', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p']

def rodar(*a, **k): subprocess.run([str(x) for x in a], check=True, **k)
def ff(*a): rodar('ffmpeg', '-v', 'error', '-y', *a)
def gasto(): return (json.loads(GASTOS.read_text()) if GASTOS.exists() else {}).get(MES, 0)
def cobrar(v):
    """anota ANTES de chamar: se a chamada falhar no meio, o limite continua valendo"""
    g = json.loads(GASTOS.read_text()) if GASTOS.exists() else {}; novo = round(g.get(MES, 0) + v, 4)
    if novo > CFG['limite_usd_mes']: raise SystemExit(f'::warning::Limite do mes (US$ {CFG["limite_usd_mes"]}) atingido; nada foi gerado.')
    g[MES] = novo; GASTOS.write_text(json.dumps(g, indent=2))

def google(tipo, modelo, texto, imagens, formato, custo, extra=None):
    cobrar(custo)
    corpo = {'model': modelo, 'input': [{'type': 'image', 'mime_type': m, 'data': base64.b64encode(b).decode()} for m, b in imagens] + [{'type': 'text', 'text': texto}],
             'response_format': {'type': tipo, **formato}, **(extra or {})}
    r = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions', json.dumps(corpo).encode(), {'x-goog-api-key': CHAVE, 'Content-Type': 'application/json'})
    try: resp = json.load(urllib.request.urlopen(r, timeout=900))      # sem nova tentativa: cada chamada custa
    except urllib.error.HTTPError as e:
        if e.code in (400, 401, 403, 404, 429): cobrar(-custo)         # recusada antes de gerar
        raise RuntimeError(f'Google {e.code}: {e.read().decode("utf-8", "replace")[:500]}')
    # a resposta tambem repete as imagens enviadas; so serve o que veio do modelo
    for s in resp.get('steps', []):
        if s.get('type') != 'model_output': continue
        for b in ([s] + (s['content'] if isinstance(s.get('content'), list) else [])):
            if b.get('type') == tipo and b.get('data'): return base64.b64decode(b['data'])
            if tipo in b and isinstance(b[tipo], dict) and b[tipo].get('data'): return base64.b64decode(b[tipo]['data'])
        if s.get('data'): return base64.b64decode(s['data'])
    d = resp.get('output_' + tipo) or {}
    if d.get('data'): return base64.b64decode(d['data'])
    raise RuntimeError(f'Google nao devolveu {tipo}. status={resp.get("status")} campos={[s.get("type") for s in resp.get("steps", [])]}')

def mime(b): return 'image/png' if b[:4] == b'\x89PNG' else 'image/webp' if b[8:12] == b'WEBP' else 'image/jpeg'
IMG = {'aspect_ratio': '9:16', 'image_size': '1K'}
def pessoa():
    f = UGC / 'pessoa.img'
    if not f.exists(): f.write_bytes(google('image', CFG['modelo_imagem'], 'Retrato vertical realista, foto de celular, luz de janela, fundo de quarto comum. ' + CFG['pessoa'] + ' Sem texto, sem logos.', [], IMG, CFG['usd_imagem']))
    return f.read_bytes()

def clipe(c, i, foto, t):
    """t = pasta de trabalho; devolve o mp4 bruto"""
    out = t / f'bruto{i}.mp4'
    if ENSAIO: ff('-loop', '1', '-i', foto, '-t', c['segundos'], '-vf', V + f',hue=h={i*60}', *ENC, out); return out
    p, b = pessoa(), foto.read_bytes()
    q = google('image', CFG['modelo_imagem'], 'Foto vertical 9:16 ultrarrealista, gravada com celular, estilo UGC de TikTok. A pessoa da primeira imagem, com o mesmo rosto e roupa, com o produto da segunda imagem. '
        'O produto fica IDENTICO ao da segunda imagem: mesmo formato, cor, material e costuras, em tamanho real. ' + c['imagem'] + ' Maos naturais com cinco dedos. Sem texto, sem logos, sem marca d agua.',
        [(mime(p), p), (mime(b), b)], IMG, CFG['usd_imagem'])
    (t / f'quadro{i}.img').write_bytes(q)
    out.write_bytes(google('video', CFG['modelo_video'], 'Video realista de celular na mao, comecando exatamente nesta imagem. ' + c['movimento'] + ' O produto nao muda de forma, cor nem tamanho. A pessoa NAO fala e mantem a boca fechada ou sorrindo. Sem texto na tela, sem musica.',
        [(mime(q), q)], {'aspect_ratio': '9:16', 'resolution': '720p', 'duration': f'{c["segundos"]}s'}, CFG['usd_segundo'] * c['segundos'], {'generation_config': {'video_config': {'task': 'image_to_video'}}}))
    return out

def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)]))
def legenda(T, f):
    h = lambda s: f'{int(s//3600)}:{int(s//60%60):02d}:{s%60:05.2f}'
    L = ['[Script Info]\nPlayResX: 1080\nPlayResY: 1920\n\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV\n'
         'Style: L,Montserrat,108,&H00FFFFFF,&H000C0605,&H00000000,-1,1,8,0,2,90,150,590\nStyle: A,Montserrat,28,&H50FFFFFF,&H60000000,&H00000000,-1,1,2,0,7,40,40,130\n\n[Events]\nFormat: Layer,Start,End,Style,Text',
         f'Dialogue: 0,0:00:00.00,{h(T["dur"])},A,Vídeo criado com IA']
    for k, (ws, a, b) in enumerate(T['caps']):
        fim = min(b + .2, T['caps'][k+1][1]) if k + 1 < len(T['caps']) else b + .2
        for j, (_, ini) in enumerate(ws):
            f2 = ws[j+1][1] if j + 1 < len(ws) else fim; s = ' '.join((r'{\c&H3FD2FF&}' if j == m else r'{\c&HFFFFFF&}') + w.upper().replace('{', '').replace('\\', '') for m, (w, _) in enumerate(ws))
            L.append(f'Dialogue: 1,{h(ini)},{h(f2)},L,{s}')
    f.write_text('\n'.join(L) + '\n', 'utf-8')

def audio(t, T):
    SR = 48000; v, _ = sf.read(t / 'voz.wav'); v = resample_poly(v, 2, 1); N = int(T['dur'] * SR); v = np.pad(v, (0, max(0, N - len(v))))[:N]; m = np.zeros(N); g = np.random.default_rng(1)
    X = lambda d: np.arange(int(d * SR)) / SR
    def add(p, y):
        p = int(p * SR)
        if p < N: y = y[:N-p]; m[p:p+len(y)] += y
    bt = 60 / 112; ch = [(55, [220, 261.6, 329.6]), (43.65, [174.6, 220, 261.6]), (65.4, [261.6, 329.6, 392]), (49, [196, 246.9, 293.7])]
    for k in range(int(T['dur'] / bt) + 1):
        p = k * bt; r, c = ch[(k // 4) % 4]; x = X(.3); add(p, .45 * np.sin(6.283 * (46*x + 5*(1-np.exp(-x*30)))) * np.exp(-x*12))
        if k % 2: x = X(.15); add(p, .25 * sosfilt(butter(2, [1200, 6000], 'band', fs=SR, output='sos'), g.normal(size=len(x))) * np.exp(-x*25))
        x = X(.22); add(p + bt/2, .25 * np.tanh(2*np.sin(6.283*r*x)) * np.exp(-x*7))
        for j in (0, .5): x = X(.35); add(p + j*bt, sum(.05*np.sin(6.283*f*2*x) for f in c) * np.exp(-x*9))
    m *= 1 - .55 * np.clip(sosfilt(butter(1, 4, fs=SR, output='sos'), np.abs(v)) / .06, 0, 1)
    o = np.tanh(v / max(1e-6, np.abs(v).max()) * .85 + .38 * m) * np.clip((T['dur'] - np.arange(N)/SR) / .4, 0, 1); sf.write(t / 'mix.wav', np.stack([o, o], 1), SR)

def produzir(p):
    R = json.loads((p / 'roteiro.json').read_text('utf-8')); foto = UGC / 'produtos' / R['produto'] / 'foto.png'; t = RAIZ / 'ugc' / 'trabalho' / p.name; t.mkdir(parents=True, exist_ok=True)
    C = R['cenas']; custo = sum(CFG['usd_imagem'] + CFG['usd_segundo'] * c['segundos'] for c in C if 'imagem' in c) + CFG['usd_imagem']
    if not ENSAIO and gasto() + custo > CFG['limite_usd_mes']: raise SystemExit(f'::warning::Este video custa ate US$ {custo:.2f} e passaria do limite do mes. Nada foi gerado.')
    (t / 'roteiro.json').write_text(json.dumps(R, ensure_ascii=False), 'utf-8'); env = {k: v for k, v in os.environ.items() if k not in ('GEMINI_UGC_KEY', 'GH_TOKEN', 'BUFFER_UGC_KEY')}
    voz = [sys.executable, RAIZ / 'motor/scripts/voz.py', t, '--motor']
    if ENSAIO: rodar(*voz, 'kokoro', '--sem-whisper', env=env)
    else:                                   # voz primeiro: se ela falhar, nenhum clipe foi pago
        try: rodar(*voz, 'gemini', env=env)
        except subprocess.CalledProcessError: print('::warning::Voz do Gemini falhou; usando a Kokoro'); rodar(*voz, 'kokoro', env=env)
    T = json.loads((t / 'tempo.json').read_text('utf-8')); ini = [s[1] for s in T['scenes']] + [T['dur']]; partes = []
    for i, c in enumerate(C):
        n = round(ini[i+1] * 30) - round(ini[i] * 30); out = t / f'p{i}.mp4'
        if 'imagem' in c:
            b = clipe(c, i, foto, t); k = min(1.35, max(1, n / 30 / dur(b)))     # desacelera um pouco; se ainda faltar, segura o ultimo quadro
            ff('-i', b, '-an', '-vf', f'setpts={k:.4f}*PTS,fps=30,{V},tpad=stop_mode=clone:stop_duration=20', '-frames:v', n, *ENC, out)
        else:
            ff('-i', foto, '-vf', f"split[a][b];[a]{V},gblur=40,eq=brightness=-0.08[x];[b]scale=920:920:force_original_aspect_ratio=decrease,pad=iw+40:ih+40:20:20:white[y];[x][y]overlay=(W-w)/2:300,format=yuv420p,loop=-1:1:0,zoompan=z='min(1+0.0006*on,1.1)':x='iw/2-(iw/zoom/2)':y='ih*0.4-(ih/zoom*0.4)':d=1:s=1080x1920:fps=30", '-frames:v', n, *ENC, out)
        partes.append(out)
    (t / 'lista.txt').write_text(''.join(f"file '{x.name}'\n" for x in partes)); ff('-f', 'concat', '-safe', '0', '-i', t / 'lista.txt', '-c', 'copy', t / 'mudo.mp4')
    legenda(T, t / 'leg.ass'); audio(t, T); mp4 = t / f'ugc-{p.name}.mp4'
    ff('-i', t / 'mudo.mp4', '-i', t / 'mix.wav', '-vf', f"subtitles='{t}/leg.ass':fontsdir='{FONTES}'", *ENC, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4)
    print('PRONTO', mp4, f'{dur(mp4):.1f} s')
    if ENSAIO: return
    tag = 'ugc-' + p.name; nota = t / 'nota.md'; nota.write_text(R['post'] + f'\n\nGasto do mes ate aqui: US$ {gasto():.2f}', 'utf-8')
    subprocess.run(['gh', 'release', 'delete', tag, '--yes', '--cleanup-tag'], capture_output=True)
    rodar('gh', 'release', 'create', tag, mp4, '--title', R['titulo'], '--notes-file', nota, '--latest=false')
    (EST / f'{p.name}.json').write_text(json.dumps({'tag': tag, 'duracao': round(dur(mp4), 1), 'redes': {}}, indent=2), 'utf-8')
    publicar(p.name, R, mp4)

def publicar(nome, R, mp4):
    """so com modo rascunho/automatico E chave propria do Buffer, pra nunca cair nas contas do Orbita Curiosa"""
    chave = os.environ.get('BUFFER_UGC_KEY', '').strip()
    if CFG['modo'] not in ('rascunho', 'automatico') or not chave: print('Video guardado em Releases; nada foi pras redes.'); return
    sys.path.insert(0, str(RAIZ / 'sistema')); import publicar as B
    if chave == os.environ.get('BUFFER_API_KEY', '').strip(): raise SystemExit('BUFFER_UGC_KEY nao pode ser a mesma do Orbita Curiosa')
    B.CHAVE = chave; B.CFG['redes'] = ['tiktok', 'instagram']; B.CFG['horarios'] = ['12:15']; f = EST / f'{nome}.json'; ids = {}
    for rede, (canal, org) in B.canais().items():
        e = {x.stem: json.loads(x.read_text()) for x in EST.glob('*.json') if x.name != 'gastos.json'}; quando = B.proximo(rede, e); ras = CFG['modo'] == 'rascunho'
        if org not in ids: ids[org] = B.enviar(mp4, org)
        i = {'channelId': canal, 'text': R['post'], 'schedulingType': 'automatic', 'mode': 'addToQueue' if ras else 'customScheduled', 'assets': [{'video': {'id': ids[org]}}], 'metadata': {rede: B.META[rede]({})}, 'aiAssisted': True, **({'saveToDraft': True} if ras else {'dueAt': quando})}
        r = B.gql(B.CRIAR, i=i)['createPost']
        if 'post' not in r: raise RuntimeError(r.get('message', str(r)))
        d = json.loads(f.read_text()); d['redes'][rede] = {'id': r['post']['id'], 'modo': CFG['modo'], 'quando': '' if ras else quando}; f.write_text(json.dumps(d, indent=2), 'utf-8')

if __name__ == '__main__':
    if not ENSAIO and os.environ.get('GITHUB_EVENT_NAME') == 'schedule' and not CFG['ligado']:
        print('Desligado em ugc/config.json'); sys.exit(0)
    if not ENSAIO and not CHAVE: sys.exit('::error::Falta o secret GEMINI_UGC_KEY')
    fila = [p for p in sorted((UGC / 'videos').iterdir()) if (p / 'roteiro.json').is_file() and not (EST / f'{p.name}.json').exists()]
    if not fila: print('::notice::Fila vazia'); sys.exit(0)
    produzir(fila[0])
