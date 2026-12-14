# LLM ed Educazione Civica

Atlante in italiano dedicato all’intelligenza artificiale e ai suoi effetti su lavoro, economia e società. Comprende 16 pagine, cronologia, 18 schede professionali, 30 scenari futuri e 33 riferimenti bibliografici.

## Come aprire il sito

Estrai lo ZIP e apri `index.html` nel browser. Il sito è composto da pagine HTML, fogli di stile CSS, immagini e font locali. Le sezioni espandibili usano il controllo HTML `details`.

## Come modificare i contenuti

- `index.html` contiene la homepage e l’indice generale.
- `pages/` contiene i capitoli. Fonti e glossario si trovano in `pages/fonti.html`.
- `assets/css/site.css` contiene gli stili condivisi.
- `assets/images/` e `assets/fonts/` contengono le risorse grafiche e tipografiche. Attribuzioni in `CREDITS.md`.

## Git e controlli automatici

Per sviluppare, crea un ramo `feature/` da `main` e apri una pull request verso `main`. Il workflow `check.yml` controlla i file e i collegamenti locali sulle pull request verso `main` e sui push ai rami `feature/**`. Su `main`, `pages.yml` richiama gli stessi controlli.

## Pubblicazione su GitHub Pages

Il repository resta privato. Il sito su GitHub Pages può essere pubblico e mostra i nomi degli autori e la classe. Per attivarlo serve un piano che supporti Pages per repository privati. In **Settings → Pages → Build and deployment → Source** seleziona **GitHub Actions**.

A ogni push su `main`, il workflow verifica i collegamenti e pubblica le pagine HTML, le risorse e i crediti dalla cartella temporanea `_site`. Per avviarlo manualmente, seleziona **Actions → Verifica e pubblica su GitHub Pages → Run workflow** sul ramo `main`. Il collegamento al sito compare al termine della pubblicazione.

Per la struttura delle pagine e gli esempi di codice, leggi la [guida al codice](GUIDA-CODICE.md).

## Rispetto alla versione completa

JavaScript gestiva simulazioni, ricerca interna, filtri, questionario, preferenze, segnalibri e avanzamento della lettura. La navigazione ora usa normali collegamenti e sezioni HTML espandibili. La ricerca di testo si può fare con **Ctrl+F** o **⌘F** nella pagina aperta.

Il file Python serviva per aggiungere indirizzi canonici, metadati di condivisione e sitemap dopo aver ottenuto l’URL pubblico. Il comando Python citato nelle vecchie istruzioni avviava inoltre un server di prova locale. Per leggere o pubblicare questa versione basta aprire i file o caricarli su GitHub Pages.
