# Guida al codice

**LLM ed Educazione Civica** è un sito statico. Il browser legge direttamente i file HTML, CSS e JavaScript. Le pagine sono navigabili con i collegamenti, mentre le schede si aprono con un elemento HTML nativo.

## Dove si trova il codice

| File o cartella | A cosa serve |
| --- | --- |
| `index.html` | Presentazione del progetto, introduzione e indice dei percorsi |
| `pages/llm.html` | Capitolo sui modelli linguistici, dai token alla risposta |
| `pages/lavoro.html` e `pages/futuro.html` | Schede sulle professioni e scenari futuri |
| `pages/fonti.html` | Bibliografia, glossario e collegamenti alle fonti |
| `assets/css/site.css` | Colori, spaziatura, impaginazione e adattamento agli schermi piccoli |
| `assets/css/fonts.css` | Caricamento dei font locali |
| `assets/images/` | Illustrazioni e icona del sito |
| `assets/css/strumenti.css` | Tema chiaro, finestre, grafici e animazioni |
| `assets/css/atlante.css` | Navigazione, copertina, capitoli e laboratorio |
| `assets/js/rete.js` | Disegno su canvas e animazione della rete in copertina |
| `pages/laboratorio.html` e `assets/js/laboratorio.js` | Simulazione locale con pesi di esempio, separata dai capitoli indicizzati e dalle slide |
| `assets/js/strumenti.js` | Navigazione interattiva, ricerca, presentazione, grafici e quiz |
| `strumenti/indice.py` | Estrae i testi e il glossario dai capitoli per generare `assets/js/indice.js` |
| `404.html` | Pagina mostrata se un indirizzo è errato |
| `.github/workflows/` | Controlli automatici e pubblicazione con GitHub Actions |

## Come si collegano le pagine

In `index.html`, questo collegamento porta al capitolo dedicato agli LLM.

```html
<a href="pages/llm.html">Dentro gli LLM</a>
```

Dall’interno del capitolo, `../` sale di una cartella. Il simbolo `#` indica una sezione all’interno del file di destinazione.

```html
<a href="../index.html#esplora">Indice</a>
```

I percorsi relativi funzionano anche quando GitHub Pages pubblica il sito sotto un indirizzo che contiene il nome del repository.

## Come funzionano le schede

In `pages/futuro.html`, ogni anno è racchiuso in un elemento `details`. Il browser mostra il testo di `summary` e apre la scheda quando lo si seleziona. Dalla tastiera si raggiunge il titolo con **Tab** e si apre con **Invio**.

```html
<details class="deep">
  <summary>2030 · Scuola</summary>
  <h3>Scenario A</h3>
  <p>Un tutor digitale propone esercizi diversi in base agli errori di ogni studente. Il docente controlla i progressi.</p>
</details>
```

## Come funziona lo stile

Le variabili CSS definite in `:root` raccolgono i valori condivisi. Per esempio, `var(--altezza-intestazione)` permette di calcolare lo spazio da lasciare sopra i titoli quando si segue un link interno.

Le classi CSS permettono di riutilizzare uno stile su più pagine. Per esempio, `.footer-credit` rende riconoscibile la riga dei crediti. I nomi sono nel footer dei file HTML e lo stile è in `assets/css/site.css`.

```html
<span class="footer-credit">Varisco Nicolò e Greco Manuel 5Bi</span>
```

Le regole `@media` cambiano l’impaginazione in base alla larghezza dello schermo. Su uno schermo stretto, le schede della homepage passano a una colonna.

```css
@media (max-width: 540px) {
  .universe-grid { grid-template-columns: 1fr; }
}
```

Le illustrazioni informative hanno un testo alternativo. Gli elementi `nav`, `main` e `footer` rendono riconoscibili le parti della pagina, anche con un lettore di schermo.

## Per fare una modifica

1. Crea un branch `feature/` partendo da `main`.
2. Modifica il capitolo in `pages/` oppure `index.html` se riguarda la homepage.
3. Esegui `python3 strumenti/indice.py` e aggiungi al commit anche l’indice aggiornato. Controlla che testi e collegamenti siano leggibili anche da smartphone.
4. Fai il commit e apri una pull request verso `main`.
5. Quando la versione è pronta, unisci la pull request dopo aver verificato i controlli.

GitHub Actions controlla la struttura e i collegamenti locali. Su `main` può pubblicare la versione che supera i controlli quando GitHub Pages è attivo. Consulta il [README](README.md) per i dettagli.
