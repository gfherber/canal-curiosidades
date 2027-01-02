"""Agente publicador: manda os videos prontos pro Buffer. Cada rede recebe cada video uma vez so."""
import base64, datetime as dt, json, os, pathlib, subprocess, sys, time, urllib.error, urllib.request, zoneinfo
RAIZ = pathlib.Path(__file__).resolve().parent.parent; EST = RAIZ / 'estado'
CFG = json.loads((RAIZ / 'config.json').read_text('utf-8')); CHAVE = os.environ.get('BUFFER_API_KEY', '').strip()
TZ = zoneinfo.ZoneInfo(CFG['fuso']); RASCUNHO = CFG['modo'] != 'automatico'

def http(url, dados, cab):
    r = urllib.request.Request(url, dados, {'Authorization': 'Bearer ' + CHAVE, 'User-Agent': 'canal-curiosidades/1.0', **cab})
    try: return json.load(urllib.request.urlopen(r, timeout=300))
    except urllib.error.HTTPError as e: raise RuntimeError(f'Buffer respondeu {e.code}: {e.read().decode("utf-8", "replace")[:400]}')

def gql(q, **v):
    r = http('https://api.buffer.com', json.dumps({'query': q, 'variables': v}).encode(), {'Content-Type': 'application/json'})
    if r.get('errors'): raise RuntimeError('Buffer: ' + json.dumps(r['errors'])[:500])
    return r['data']

def canais():
    out = {}
    for org in gql('{account{organizations{id}}}')['account']['organizations']:
        for c in gql('query($o:OrganizationId!){channels(input:{organizationId:$o}){id service isDisconnected isLocked}}', o=org['id'])['channels']:
            if c['service'] in CFG['redes'] and not c['isDisconnected'] and not c['isLocked']: out.setdefault(c['service'], (c['id'], org['id']))
    return out

def enviar(mp4, org):
    b = lambda s: base64.b64encode(s.encode()).decode(); d = mp4.read_bytes()
    a = http('https://uploads.buffer.com/uploads', d, {'Tus-Resumable': '1.0.0', 'Content-Type': 'application/offset+octet-stream', 'Upload-Length': str(len(d)),
        'Upload-Metadata': f'filename {b(mp4.name)},organizationId {b(org)}'})
    st, espera = a['status'], 5
    while st == 'processing':
        if espera > 600: raise RuntimeError('Buffer demorou demais pra processar o video')
        time.sleep(min(espera, 60)); espera *= 2
        n = gql('query($i:AssetsInput!){assets(input:$i){edges{node{id status}}}}', i={'organizationId': org, 'ids': [a['id']]})['assets']['edges']
        if n: st = n[0]['node']['status']
    if st != 'ready': raise RuntimeError(f'Buffer nao aceitou o video ({st})')
    return a['id']

def proximo(rede, estados):
    usados = {e['redes'][rede]['quando'] for e in estados.values() if rede in e['redes']}; agora = dt.datetime.now(TZ) + dt.timedelta(minutes=20)
    for k in range(60):
        for h in sorted(CFG['horarios']):
            q = dt.datetime.combine(agora.date() + dt.timedelta(days=k), dt.time.fromisoformat(h), TZ)
            iso = q.astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
            if q > agora and iso not in usados: return iso

META = {
    'youtube': lambda p: {'title': p['titulo'], 'categoryId': '28', 'privacy': 'public', 'madeForKids': False, 'isAiGenerated': True},
    'tiktok': lambda p: {'isAiGenerated': True},
    'instagram': lambda p: {'type': 'reel', 'shouldShareToFeed': True, 'isAiGenerated': True}}
CRIAR = 'mutation($i:CreatePostInput!){createPost(input:$i){__typename ... on PostActionSuccess{post{id}} ... on MutationError{message}}}'

def texto(t, rede, n):
    """chamadas do fim da legenda: o site (com o numero do video) e o ebook. No YouTube so entra o que tem link."""
    st, b = CFG.get('site', {}), CFG.get('ebook', {})
    if st.get('ativo'): t += f'\n\n🪐 O que não coube no vídeo: {st["link"]}/#{n}' if rede == 'youtube' else '\n\n' + st['chamada'].format(n=n)
    if not b.get('ativo'): return t
    if rede == 'youtube': return f'{t}\n\n📖 Dossiê do Universo, o ebook da Órbita: {b["link"]}' if b.get('link') else t
    return f'{t}\n\n{b["chamada_com_link" if b.get("link") else "chamada_sem_link"]}'

def criar_story(canal, org, img, quando=None):
    """story de imagem no Instagram: agendado (quando) ou na hora. Devolve o id do post."""
    i = {'channelId': canal, 'schedulingType': 'automatic', 'assets': [{'image': {'id': enviar(pathlib.Path(img), org)}}], 'aiAssisted': True,
         'metadata': {'instagram': {'type': 'story', 'shouldShareToFeed': False, 'isAiGenerated': True}},
         **({'mode': 'customScheduled', 'dueAt': quando} if quando else {'mode': 'shareNow'})}
    r = gql(CRIAR, i=i)['createPost']
    if 'post' not in r: raise RuntimeError(r.get('message', str(r)))
    return r['post']['id']

def main():
    if not CHAVE or CHAVE.startswith(('AIza', 'AQ.')) or CHAVE == os.environ.get('GEMINI_API_KEY', '').strip():
        print('::warning::BUFFER_API_KEY vazia ou com a chave do Google. O video ficou pronto, mas nao foi pro Buffer.'); return 0
    cs = canais(); print('Redes ligadas:', ', '.join(cs) or 'nenhuma'); falhas = 0
    if not cs: print('::warning::Nenhuma rede ligada no Buffer.'); return 0
    estados = {f.stem: json.loads(f.read_text('utf-8')) for f in sorted(EST.glob('*.json'))}
    for nome, e in estados.items():
        faltam = [r for r in cs if r not in e['redes']]
        if not faltam: continue
        post = json.loads((RAIZ / 'videos' / nome / 'post.json').read_text('utf-8')); ids = {}
        for rede in faltam:
            canal, org = cs[rede]
            try:
                arq = nome + ('-curto' if rede == 'instagram' and e.get('curto') else '') + '.mp4'   # Instagram recebe a versao curta
                if (arq, org) not in ids:
                    subprocess.run(['gh', 'release', 'download', e['tag'], '-p', arq, '-D', '/tmp', '--clobber'], check=True)
                    ids[arq, org] = enviar(pathlib.Path('/tmp') / arq, org)
                quando = proximo(rede, estados)
                i = {'channelId': canal, 'text': texto(post[rede]['texto'], rede, int(nome[:3])), 'schedulingType': 'automatic', 'mode': 'addToQueue' if RASCUNHO else 'customScheduled',
                     'assets': [{'video': {'id': ids[arq, org]}}], 'metadata': {rede: META[rede](post[rede])}, 'aiAssisted': True}
                i.update({'saveToDraft': True} if RASCUNHO else {'dueAt': quando})
                r = gql(CRIAR, i=i)['createPost']
                if 'post' not in r: raise RuntimeError(r.get('message', str(r)))
                e['redes'][rede] = {'id': r['post']['id'], 'modo': 'rascunho' if RASCUNHO else 'agendado', 'quando': '' if RASCUNHO else quando}
                (EST / f'{nome}.json').write_text(json.dumps(e, indent=2), 'utf-8'); print(nome, '->', rede, e['redes'][rede]['modo'], e['redes'][rede]['quando'])
                if rede == 'instagram' and not RASCUNHO and CFG.get('story_diario'):
                    try:   # aviso no story, 15 minutos depois do Reel; se falhar, o Reel segue normal
                        h = (dt.datetime.fromisoformat(quando.replace('Z', '+00:00')) + dt.timedelta(minutes=15)).strftime('%Y-%m-%dT%H:%M:%SZ')
                        e['redes'][rede]['story'] = {'id': criar_story(canal, org, RAIZ / CFG['story_diario'], h), 'quando': h}
                        (EST / f'{nome}.json').write_text(json.dumps(e, indent=2), 'utf-8'); print(nome, '-> story', h)
                    except Exception as x: print(f'::warning::{nome}: o story do dia nao foi agendado: {x}')
            except Exception as x: falhas += 1; print(f'::error::{nome} no {rede}: {x}')
    return bool(falhas)

if __name__ == '__main__': sys.exit(main())
