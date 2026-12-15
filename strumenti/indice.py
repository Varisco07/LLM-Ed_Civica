"""Rigenera l'indice locale dopo ogni modifica ai capitoli."""
import json
import re
from html import unescape
from pathlib import Path


def testo(frammento):
    return ' '.join(unescape(re.sub('<[^>]+>', ' ', frammento)).split())


capitoli = []
termini = {}
for pagina in Path('pages').glob('*.html'):
    if pagina.stem == 'laboratorio':  # Simulazione indipendente dai capitoli e dalle slide.
        continue
    codice = pagina.read_text(encoding='utf8')
    numero = int(re.search(r'Capitolo (\d+)', codice)[1])
    titolo = testo(re.search('<h1>(.*?)</h1>', codice)[1])
    sintesi = testo(re.search(r'</h1>\s*<p>(.*?)</p>', codice, re.S)[1])
    immagine = re.search('class="chapter-art" src="../([^"]+)"', codice)[1]
    sezioni = []
    # Conserva l'ancora di ogni sezione per collegare direttamente i risultati.
    for ancora, corpo in re.findall(r'<section [^>]*id="([^"]+)"[^>]*>(.*?)</section>', codice, re.S):
        sezioni.append([ancora, testo(corpo)])
    capitoli.append(dict(numero=numero, titolo=titolo, sintesi=sintesi,
                         pagina=str(pagina), immagine=immagine, sezioni=sezioni))
    if pagina.stem != "fonti":
        continue
    for nome, definizione in re.findall(r'<dt>(.*?)</dt>\s*<dd>(.*?)</dd>', codice, re.S):
        termini[testo(nome)] = testo(definizione)

capitoli.sort(key=lambda voce: voce['numero'])
dati = dict(capitoli=capitoli, termini=termini)
Path('assets/js/indice.js').write_text('// Generato da strumenti/indice.py\nconst atlante = '
    + json.dumps(dati, ensure_ascii=False, indent=2) + ';\n', encoding='utf8')
print(len(capitoli), len(termini))
