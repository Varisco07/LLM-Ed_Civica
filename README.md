# LLM ed Educazione Civica

Atlante in italiano dedicato all’intelligenza artificiale e ai suoi effetti su lavoro, economia e società. Comprende 18 pagine, cronologia, 6 schede professionali, 6 scenari futuri e 27 riferimenti bibliografici.

## Come aprire il sito

Estrai lo ZIP e apri `index.html` nel browser. Il sito è composto da pagine HTML, fogli di stile CSS, script JavaScript, immagini e font locali. Le sezioni espandibili usano il controllo HTML `details`.

## Come modificare i contenuti

- `index.html` contiene la homepage e l’indice generale.
- [Laboratorio](pages/laboratorio.html) simula la generazione di una frase con pesi didattici locali. Si può cambiare il soggetto, nasconderlo e regolare la temperatura.
- `pages/` contiene i capitoli. Fonti e glossario si trovano in `pages/fonti.html`.
- `assets/css/site.css` contiene gli stili condivisi.
- `assets/images/` e `assets/fonts/` contengono le risorse grafiche e tipografiche. Attribuzioni in `CREDITS.md`.

## Git e controlli automatici

Per sviluppare, crea un ramo `feature/` da `main` e apri una pull request verso `main`. Il workflow `check.yml` controlla i file e i collegamenti locali sulle pull request verso `main` e sui push ai rami `feature/**`. Su `main`, `pages.yml` richiama gli stessi controlli.

## Pubblicazione su GitHub Pages

Il repository è pubblico. Nelle impostazioni di GitHub Pages, la sorgente selezionata è **GitHub Actions**.

A ogni push su `main`, il workflow verifica i collegamenti e pubblica le pagine HTML, le risorse e i crediti dalla cartella temporanea `_site`. Per avviarlo manualmente, seleziona **Actions → Verifica e pubblica su GitHub Pages → Run workflow** sul ramo `main`. Il collegamento al sito compare al termine della pubblicazione.

Per la struttura delle pagine e gli esempi di codice, leggi la [guida al codice](GUIDA-CODICE.md).

## Strumenti di lettura

**Cerca** trova parole e frasi nei 16 capitoli. **Presentazione** parte dalla pagina corrente. Usa le frecce per cambiare diapositiva ed Esc per uscire. Il pulsante del tema alterna sfondo chiaro e scuro e salva la preferenza nel browser. La barra sotto il menu indica la posizione nella pagina. Tocca i termini sottolineati o raggiungili con Tab per leggere la definizione.

- [Grafici ILO sul lavoro](pages/lavoro.html#grafici)
- [Etica dell’IA e privacy](pages/etica.html)
- [AI Act e Costituzione](pages/societa.html#diritti)
- [Quiz finale](pages/conclusioni.html#quiz)

Dopo aver modificato i capitoli, esegui `python3 strumenti/indice.py` dalla radice del progetto e includi `assets/js/indice.js` nel commit. Python serve solo per rigenerare l’indice. La lettura e le interazioni funzionano anche senza un server.
