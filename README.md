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

| Branch | Uso |
| --- | --- |
| `main` | Versione pronta per la consegna |
| `develop` | Integrazione delle modifiche |
| `feature/identita-del-sito` | Titolo, grafica e crediti |
| `feature/guida-al-codice` | Spiegazione del codice |
| `feature/pipeline-github` | Workflow e verifiche |

Per sviluppare, crea un branch da `develop` e apri una pull request verso `develop`. Quando la modifica è pronta, integra `develop` in `main`. Il workflow `check.yml` controlla file e percorsi locali sulle pull request e sui push a `develop` e ai branch `feature/**`. Su `main`, `pages.yml` richiama gli stessi controlli.

## Pubblicazione su GitHub Pages

Il repository è destinato a rimanere privato. I controlli Actions funzionano con il repository privato. La pubblicazione è disattivata finché `PUBLISH_PAGES` non vale `true` nelle variabili del repository.

Se il tuo piano consente un **sito Pages ad accesso privato**, in **Settings → Pages** seleziona **GitHub Actions** come sorgente e verifica l’accesso privato del sito. Poi crea la variabile `PUBLISH_PAGES` in **Settings → Secrets and variables → Actions → Variables**, impostala su `true` e avvia il workflow **Verifica e pubblica su GitHub Pages** dal branch `main`. L’indirizzo risultante compare in **Settings → Pages**.

Per una consegna privata senza Pages, puoi condividere lo ZIP tramite i canali della scuola o usare il repository privato con gli accessi già autorizzati.

Per la struttura delle pagine e gli esempi di codice, leggi la [guida al codice](GUIDA-CODICE.md).

## Rispetto alla versione completa

JavaScript gestiva simulazioni, ricerca interna, filtri, questionario, preferenze, segnalibri e avanzamento della lettura. La navigazione ora usa normali collegamenti e sezioni HTML espandibili. La ricerca di testo si può fare con **Ctrl+F** o **⌘F** nella pagina aperta.

Il file Python serviva per aggiungere indirizzi canonici, metadati di condivisione e sitemap dopo aver ottenuto l’URL pubblico. Il comando Python citato nelle vecchie istruzioni avviava inoltre un server di prova locale. Per leggere o pubblicare questa versione basta aprire i file o caricarli su GitHub Pages.
