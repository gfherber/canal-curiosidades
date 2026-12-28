"""Stories do Instagram pelo Buffer.
python sistema/story.py --investigar        -> so leitura: mostra os campos que a API aceita
python sistema/story.py --agora a.jpg b.jpg -> publica na hora as artes da pasta stories/, na ordem"""
import json, sys, time
from publicar import gql, canais, criar_story, CHAVE, RAIZ

def investigar():
    q = 'query($n:String!){__type(name:$n){name kind inputFields{name type{name kind ofType{name kind ofType{name kind ofType{name kind}}}}} enumValues{name}}}'
    fila, vistos = ['CreatePostInput', 'PostType', 'AssetInput', 'PostAssetInput', 'CreatePostAssetInput', 'ImageAssetInput', 'VideoAssetInput', 'ImageAsset'], set()
    while fila:
        n = fila.pop(0)
        if n in vistos: continue
        vistos.add(n); t = gql(q, n=n)['__type']
        if not t or n in ('String', 'Boolean', 'Int', 'DateTime'): continue
        campos = []
        for f in t.get('inputFields') or []:
            x, s = f['type'], ''
            while x: s = (x['name'] or x['kind']) + (' ' + s if s else ''); u = x; x = x.get('ofType')
            campos.append(f"{f['name']}: {s}")
            if u['kind'] in ('INPUT_OBJECT', 'ENUM') and any(k in u['name'].lower() for k in ('asset', 'image', 'photo', 'instagram', 'metadata', 'mode', 'schedul')) and not any(k in u['name'].lower() for k in ('tiktok', 'youtube', 'facebook', 'linkedin', 'pinterest', 'google', 'twitter', 'threads', 'bluesky', 'mastodon', 'startpage')): fila.append(u['name'])
        print(n, '|', ', '.join(campos or [v['name'] for v in t.get('enumValues') or []]))
    print('Canais:', list(canais()))

def agora(nomes):
    artes = [RAIZ / 'stories' / n for n in nomes]
    if not artes or not all(a.is_file() for a in artes): sys.exit(f'Artes nao encontradas em stories/: {nomes}')
    canal, org = canais()['instagram']
    for k, a in enumerate(artes):   # para no primeiro erro e nunca tenta de novo, pra nao postar repetido
        if k: time.sleep(60)
        print(a.name, '-> story enviado, post', criar_story(canal, org, a), flush=True)

def situacao(ids):
    for i in ids:
        try: print('SITUACAO', json.dumps(gql('query($i:PostInput!){post(input:$i){id status sentAt externalLink error{message}}}', i={'id': i}), ensure_ascii=False))
        except Exception as x: print('SITUACAO', i, x)
    t = gql('query($n:String!){__type(name:$n){fields{name}}}', n='Post')['__type']; print('Campos de Post:', [f['name'] for f in t['fields']])

if __name__ == '__main__':
    if not CHAVE: sys.exit('Falta BUFFER_API_KEY')
    if sys.argv[1:] == ['--investigar']: investigar()
    elif sys.argv[1:2] == ['--agora']: agora(sys.argv[2:])
    elif sys.argv[1:2] == ['--situacao']: situacao(sys.argv[2:])
    else: sys.exit(__doc__)
