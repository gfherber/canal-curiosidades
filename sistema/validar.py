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
    for rede, mx in (('youtube', 4500), ('tiktok', 2000), ('instagram', 2000)):
        t = o.get(rede, {}).get('texto', '')
        if not t or len(t) > mx: e.append(f'{rede}: texto vazio ou com mais de {mx} letras')
    t = o.get('youtube', {}).get('titulo', '')
    if not t or len(t) > 95: e.append('youtube: titulo vazio ou com mais de 95 letras')
    return e

if __name__ == '__main__':
    e = validar(sys.argv[1]); print('\n'.join(e) or 'ok'); sys.exit(bool(e))
