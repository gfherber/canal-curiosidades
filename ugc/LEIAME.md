# Vídeos UGC de produto

Cada pasta em `ugc/videos/` é um vídeo da fila. Não há agenda: só produz (e gasta) quando alguém roda "Video UGC" na aba Actions. O resultado fica em Releases.

- `config.json`: `modo` (`so_video`, `rascunho`, `automatico`), `limite_usd_mes` e a pessoa fictícia
- Secrets: `GEMINI_UGC_KEY` (Google com faturamento). `BUFFER_UGC_KEY` só pra publicar, sempre de uma conta diferente da do Órbita Curiosa
- Testar sem gastar: `python ugc/produzir.py --ensaio`

Roteiro: só o que o anúncio confirma. A pessoa é fictícia, então nunca dê depoimento ("comprei", "uso há meses"). Este repositório é público: não coloque foto de pessoa real.
