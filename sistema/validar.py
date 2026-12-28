"""Confere os textos de um video: python sistema/validar.py videos/<pasta>"""
import json, pathlib, sys

def validar(p):
    p = pathlib.Path(p); e = []
    for n in ('roteiro.json', 'cenas.js', 'post.json'):
        if not (p / n).is_file(): e.append(f'falta {n}')
    if e: return e
    r = json.loads((p / 'roteiro.json').read_text('utf-8')); o = json.loads((p / 'post.json').read_text('utf-8'))
    n = sum(len(f.split()) for c in r['cenas'] for f in c['falas'])
    if not 145 <= n <= 200: e.append(f'roteiro com {n} palavras (o certo e de 145 a 200)')
    ids = [c['id'] for c in r['cenas']]
    if len(ids) != len(set(ids)): e.append('cenas com id repetido')
    if not o.get('tema'): e.append('post.json sem tema')
    fim = ' '.join(r['cenas'][-1]['falas']).lower()
    if not any(k in fim for k in ('segue', 'perfil')): e.append('a ultima cena precisa convidar pra seguir ou pro perfil')
    eb = json.loads((pathlib.Path(__file__).resolve().parent.parent / 'config.json').read_text('utf-8')).get('ebook', {})
    if eb.get('ativo') and eb['nome'].lower() not in fim: e.append(f'a ultima cena precisa citar o ebook: {eb["nome"]}')
    if 'comenta o número' in fim: e.append('troque o "comenta o número" por um convite pra mandar pra alguem')
    curto = r.get('curto')
    if not curto: e.append('falta "curto" no roteiro.json (cenas da versao do Instagram)')
    else:
        if [i for i in ids if i in curto] != curto: e.append('"curto" tem cena que nao existe, repetida ou fora de ordem')
        if curto[0] != ids[0] or curto[-1] != ids[-1]: e.append('"curto" precisa comecar no gancho e terminar na ultima cena')
        m = sum(len(f.split()) for c in r['cenas'] if c['id'] in curto for f in c['falas'])
        if not 85 <= m <= 130: e.append(f'"curto" com {m} palavras (o certo e de 85 a 130)')
    if not any(k in o.get('instagram', {}).get('texto', '').lower() for k in ('segue', 'perfil')): e.append('instagram: a legenda precisa convidar pra seguir ou pro perfil')
    for rede, mx in (('youtube', 4500), ('tiktok', 2000), ('instagram', 2000)):
        t = o.get(rede, {}).get('texto', '')
        if not t or len(t) > mx: e.append(f'{rede}: texto vazio ou com mais de {mx} letras')
    t = o.get('youtube', {}).get('titulo', '')
    if not t or len(t) > 95: e.append('youtube: titulo vazio ou com mais de 95 letras')
    return e

if __name__ == '__main__':
    e = validar(sys.argv[1]); print('\n'.join(e) or 'ok'); sys.exit(bool(e))
