# Guida al codice

**LLM ed Educazione Civica** è un sito statico. Il browser legge direttamente i file HTML, CSS e JavaScript. Le pagine sono navigabili con i collegamenti, mentre le schede si aprono con un elemento HTML nativo.

## Albero del progetto

Le immagini e i font sono raggruppati per formato. I file dei capitoli sono elencati singolarmente per ritrovarli anche quando il titolo della pagina è diverso dal nome del file.

```text
LLM-Ed_Civica/
├── index.html                   Home e indice dei percorsi
├── 404.html                     Pagina per indirizzi inesistenti
├── README.md                    Avvio e panoramica
├── GUIDA-CODICE.md              Questo documento
├── CREDITS.md                   Attribuzioni
├── .nojekyll
├── .github/
│   └── workflows/
│       ├── check.yml            Controlli automatici
│       └── pages.yml            Preparazione e pubblicazione
├── pages/
│   ├── fondamenti.html
│   ├── llm.html
│   ├── uomo-macchina.html
│   ├── agi-asi.html
│   ├── infrastrutture.html
│   ├── lavoro.html
│   ├── economia.html
│   ├── societa.html
│   ├── etica.html
│   ├── ai-safety.html
│   ├── coscienza.html
│   ├── umanita.html
│   ├── futuro.html
│   ├── competenze.html
│   ├── fonti.html
│   ├── conclusioni.html
│   └── laboratorio.html         Simulazione indipendente
├── assets/
│   ├── css/
│   │   ├── fonts.css
│   │   ├── site.css
│   │   ├── strumenti.css
│   │   └── atlante.css
│   ├── js/
│   │   ├── indice.js            Generato da Python
│   │   ├── strumenti.js         Funzioni condivise
│   │   ├── laboratorio.js       Probabilità e generazione
│   │   └── rete.js              Animazione della home
│   ├── fonts/                   Font WOFF2 e licenze OFL
│   ├── images/                  Illustrazioni SVG e WebP
│   │   └── chiaro/              Varianti per il tema chiaro
│   └── presentazione.pdf
└── strumenti/
    └── indice.py                Estrazione dei contenuti
```

## Dal capitolo alla ricerca e alle slide

```text
pages/*.html → strumenti/indice.py → assets/js/indice.js
                                         │
                              assets/js/strumenti.js
                               ├── ricerca e ripresa
                               ├── glossario
                               └── presentazione nel browser
```

Il primo passaggio avviene sul computer di chi aggiorna il sito. Il browser riceve già i dati pronti. Per questo la ricerca funziona anche aprendo i file offline.

[Indice Python](strumenti/indice.py) legge il numero del capitolo, il titolo, il primo paragrafo dopo il titolo, l’immagine e le sezioni con un identificatore. Da `fonti.html` estrae anche le coppie termine e definizione. Salta il laboratorio, ordina i capitoli per numero e scrive l’oggetto JavaScript `atlante`.

Lo script usa espressioni regolari che dipendono dalla struttura dell’HTML. Se cambi il tag del titolo o sposti la sintesi, verifica anche le espressioni in Python. Un errore come `NoneType ... is not subscriptable` può indicare che una ricerca non ha trovato il markup previsto. Correggi la pagina o il modello di estrazione prima di rigenerare il file.

Il browser esegue gli script con `defer` dopo aver letto l’HTML e nell’ordine in cui compaiono. `indice.js` deve precedere [strumenti.js](assets/js/strumenti.js), che legge `atlante`. La presentazione usa le sintesi e le domande aperte. Il PDF è indipendente da questo processo.

### Perché “etica” trova anche “Etica”

```js
const normalizza = testo => testo.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
```

`NFD` separa le lettere dai segni diacritici. La sostituzione elimina i segni combinanti e `toLowerCase()` uniforma le maiuscole. La ricerca confronta le forme normalizzate e mostra il testo originale. Se il termine compare solo in una sezione, il risultato aggiunge al percorso il simbolo `#` seguito dall’identificatore della sezione.

## Laboratorio, dalla scelta del soggetto alla frase

Apri [laboratorio.js](assets/js/laboratorio.js) accanto a [laboratorio.html](pages/laboratorio.html). La funzione `distribuzione()` prepara i candidati, `mostraProbabilita()` disegna le barre e `aggiorna()` sincronizza frase, pulsanti e riepilogo.

### 1. Selezione dei pesi

```js
const indice = campo('oscura').checked ? 3 : soggetto;
```

Il punto interrogativo sceglie quale valore assegnare. Se la casella è attiva si usa la quarta riga della tabella, con indice 3 perché gli array iniziano da zero. Altrimenti si usa la riga del soggetto selezionato. Nascondere il soggetto cambia quindi il calcolo oltre al testo visibile.

L’array `storia` conserva i token estratti e la loro probabilità al momento della scelta. Quando è vuoto si sceglie un verbo. Dopo il verbo viene un articolo. Per il nome, il programma moltiplica i pesi del soggetto per quelli associati al verbo. Dopo tre scelte mostra il riepilogo. Il pulsante Indietro rimuove l’ultima voce con `pop()` e ricalcola le alternative.

### 2. Temperatura e probabilità

```js
const valori = pesi.map(p => p ** (1 / Number(campo('temperatura').value)));
const totale = valori.reduce((a,b) => a+b);
```

`map` trasforma ogni peso elevandolo a 1 diviso la temperatura. `reduce` somma i risultati. Dividendo ogni valore per il totale si ottengono probabilità che sommano a uno. La temperatura minima è positiva per evitare la divisione per zero.

Con due pesi ipotetici 4 e 1 si vede l’effetto del cursore.

| Temperatura | Valori trasformati | Probabilità del primo |
| --- | --- | --- |
| 0,5 | 16 e 1 | 16/17 ≈ 94% |
| 1 | 4 e 1 | 4/5 = 80% |
| 2 | 2 e 1 | 2/3 ≈ 67% |

La temperatura modifica la distanza tra le probabilità. L’ordine dei candidati resta lo stesso. In un modello linguistico reale i punteggi derivano dalla rete. Qui partiamo da pesi positivi prestabiliti.

### 3. Estrazione casuale

```js
let punto = Math.random();
storia.push(candidati.find(c => (punto -= c.prob) < 0) ?? candidati.at(-1));
```

`Math.random()` produce un numero da zero incluso a uno escluso. `find` visita i candidati in ordine e sottrae la probabilità di ciascuno. Si ferma appena il residuo diventa negativo.

Con un punto iniziale di 0,72 e probabilità 0,60, 0,22, 0,14 e 0,04, la prima sottrazione lascia 0,12. La seconda porta il residuo a −0,10. Vince il secondo candidato. Se gli arrotondamenti lasciano un piccolo residuo e `find` restituisce `undefined`, `??` seleziona l’ultimo elemento tramite `at(-1)`. Infine `push` registra il risultato.

## Come funziona la rete animata

[rete.js](assets/js/rete.js) sovrappone due elementi `canvas`. Il primo disegna una volta la sfera, i nodi e i filamenti. Il secondo cancella e ridisegna solo gli impulsi luminosi. In questo modo ogni fotogramma richiede molti meno calcoli.

La funzione `superficie(u,v)` usa due angoli per individuare un punto sulla sfera. Varia il raggio tramite seno e coseno per dare alla superficie un andamento ondulato. La coordinata `z` distingue i punti vicini da quelli lontani, che vengono disegnati con minore opacità. È un’illustrazione della rete, indipendente dai calcoli del laboratorio.

```js
if (ora-ultimo<32) return;
tempo += Math.min(60,ora-ultimo);
```

Il codice passa a `requestAnimationFrame` una funzione da eseguire prima del prossimo aggiornamento dello schermo. Se sono trascorsi meno di 32 millisecondi, la funzione salta il disegno. Il limite di 60 millisecondi impedisce agli impulsi di fare un salto molto grande quando si torna su una scheda inattiva.

`IntersectionObserver` segnala se il disegno è visibile. Quando esce dallo schermo, `aggiorna()` annulla il fotogramma programmato. Alla riapparizione verifica anche la pausa scelta dall’utente. La preferenza di sistema per il movimento ridotto imposta la pausa iniziale.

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
| `assets/js/strumenti.js` | Navigazione interattiva, ricerca, presentazione, grafici e glossario |
| `strumenti/indice.py` | Estrae i testi e il glossario dai capitoli per generare `assets/js/indice.js` |
| `404.html` | Pagina mostrata se un indirizzo è errato |
| `.github/workflows/` | Controlli automatici e pubblicazione con GitHub Actions |

## Come si collegano le pagine

In `index.html`, questo collegamento porta al capitolo dedicato agli LLM.

```html
<a href="pages/llm.html">Come scrive un chatbot?</a>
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
