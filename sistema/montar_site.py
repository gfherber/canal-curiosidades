"""Monta site/dados.json: produtos, ebook e um item por video ja agendado. Roda no Actions depois do publicador.
Os videos 001 a 026 estao em site/base.json ("antigos"); do 027 em diante, vem do bloco "site" do post.json."""
import json, pathlib
RAIZ = pathlib.Path(__file__).resolve().parent.parent; ler = lambda p: json.loads(p.read_text('utf-8'))

def main():
    base, cfg, videos = ler(RAIZ / 'site' / 'base.json'), ler(RAIZ / 'config.json'), []
    for f in sorted((RAIZ / 'estado').glob('*.json')):
        n = int(f.stem[:3]); redes = ler(f)['redes'].values(); horas = [r['quando'] for r in redes if r.get('quando')]
        if not horas and not any(r.get('modo') == 'rascunho' for r in redes): continue   # ainda nao foi pra nenhuma rede
        v = base['antigos'].get(str(n))
        if not v:
            o = ler(RAIZ / 'videos' / f.stem / 'post.json'); s = o.get('site')
            if not s: print(f'::warning::{f.stem}: sem o bloco "site" no post.json, ficou fora do site'); continue
            v = {'titulo': o['youtube']['titulo'], 'cor': s['cor'], 'bonus': s['bonus'], 'produtos': s['produtos'], 'busca': o['tema'].split('(')[0].strip()}
        videos.append({'id': n, 'sai': min(horas, default=''), **v})   # o site so mostra depois do horario em "sai"
    d = {'ebook': {'link': cfg.get('ebook', {}).get('link', '')}, 'produtos': base['produtos'], 'videos': videos}
    (RAIZ / 'site' / 'dados.json').write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', 'utf-8'); print(len(videos), 'videos no site')

if __name__ == '__main__': main()
