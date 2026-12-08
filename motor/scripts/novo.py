"""Cria um projeto: python novo.py <pasta>. Nunca sobrescreve uma pasta que ja existe."""
import sys, shutil, pathlib
d=pathlib.Path(sys.argv[1])
if d.exists(): sys.exit(f'A pasta {d} ja existe. Escolha outro nome.')
shutil.copytree(pathlib.Path(__file__).parent.parent/'assets'/'modelo', d)
print('Criado:', d.resolve())
