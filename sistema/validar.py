"""Confere os textos de um video: python sistema/validar.py videos/<pasta>"""
import json, pathlib, re, sys, unicodedata
RAIZ = pathlib.Path(__file__).resolve().parent.parent
U = 'zero um dois três quatro cinco seis sete oito nove dez onze doze treze quatorze quinze dezesseis dezessete dezoito dezenove'.split()
D = ' - vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split(' ')[1:]; D.insert(0, '')
C = '- cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos'.split()
def extenso(n):
    """numero do video falado, de 1 a 999"""
    if n < 20: return U[n]
    if n < 100: return D[n // 10] + (f' e {U[n % 10]}' if n % 10 else '')
    return 'cem' if n == 100 else C[n // 100] + (f' e {extenso(n % 100)}' if n % 100 else '')
sem_acento = lambda t: unicodedata.normalize('NFD', t.lower()).encode('ascii', 'ignore').decode()

def conferir_site(p, o, fim):
    """bloco "site" do post.json e a chamada do site na ultima cena"""
    e = []; s = o.get('site') or {}; n = int(p.name[:3])
    loja = json.loads((RAIZ / 'site' / 'base.json').read_text('utf-8'))['produtos']
    b = s.get('bonus') or []
    if not 1 <= len(b) <= 3 or any(not isinstance(x, str) or not 30 <= len(x) <= 220 for x in b): e.append('post.json: "site.bonus" precisa de 1 a 3 curiosidades extras, de 30 a 220 letras cada')
    pr = s.get('produtos') or []
    if not 2 <= len(pr) <= 3 or len(set(pr)) != len(pr) or any(x not in loja for x in pr): e.append('post.json: "site.produtos" precisa de 2 ou 3 destes: ' + ', '.join(loja))
    if not re.fullmatch(r'#[0-9a-fA-F]{6}', s.get('cor', '')): e.append('post.json: "site.cor" precisa ser uma cor clara, tipo #4fc3f7')
    f = sem_acento(fim)
    if 'perfil' not in f or not re.search(rf'\bnumero {sem_acento(extenso(n))}\b(?! e )', f): e.append(f'a ultima cena precisa chamar pro link do perfil e falar "número {extenso(n)}"')
    return e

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
    cfg = json.loads((RAIZ / 'config.json').read_text('utf-8')); eb = cfg.get('ebook', {})
    if cfg.get('site', {}).get('ativo'): e += conferir_site(p, o, fim)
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
