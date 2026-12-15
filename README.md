# LLM ed Educazione Civica

**[Apri il sito](https://varisco07.github.io/LLM-Ed_Civica/) · [Scarica le slide](https://varisco07.github.io/LLM-Ed_Civica/assets/presentazione.pdf)**

Come fa una rete neurale a imparare dai dati? Perché una risposta convincente può essere falsa? Chi risponde delle decisioni prese con l’IA? Il progetto della classe **5Bi** collega il funzionamento dei modelli linguistici alle conseguenze del loro uso a scuola, sul lavoro e nella società.

## Percorsi di lettura

| Percorso | Capitoli |
| --- | --- |
| Le basi | [Apprendimento](pages/fondamenti.html) · [Verifica degli errori](pages/uomo-macchina.html) · [Coscienza](pages/coscienza.html) · [Ruolo umano](pages/umanita.html) |
| I chatbot | [Modelli linguistici](pages/llm.html) · [AGI e ASI](pages/agi-asi.html) · [Infrastrutture](pages/infrastrutture.html) · [Sicurezza](pages/ai-safety.html) |
| Etica e società | [Etica e privacy](pages/etica.html) · [Diritti e AI Act](pages/societa.html) · [Lavoro](pages/lavoro.html) · [Economia](pages/economia.html) |
| Futuro e risorse | [Scenari](pages/futuro.html) · [Competenze](pages/competenze.html) · [Conclusioni e dibattito](pages/conclusioni.html) · [Fonti e glossario](pages/fonti.html) |

## Uso offline

Scarica il repository come ZIP, estrailo e apri `index.html`. Mantieni insieme le cartelle `pages` e `assets`. Il sito usa HTML, CSS, JavaScript e font locali. Per consultare le fonti esterne serve una connessione.

- **Presentazione** apre le slide dal capitolo corrente. Usa le frecce per navigare ed Esc per uscire.
- **Tema e ripresa della lettura** salvano le preferenze nel browser quando la memoria locale è disponibile.
- **Glossario**: i termini sottolineati nei capitoli mostrano la definizione al passaggio del mouse o al tocco.

## Sviluppo e pubblicazione

La [guida al codice](GUIDA-CODICE.md) contiene l’albero del repository, il flusso dei dati e la spiegazione delle funzioni più complesse.

Per una modifica crea un ramo `feature/` da `main`. Dopo aver modificato i capitoli, esegui dalla radice con Node.js.

```sh
for file in assets/js/*.js; do node --check "$file" || exit 1; done
git diff --check
```

`assets/js/indice.js` è un file di dati statico: contiene titoli, sintesi, domande aperte e definizioni usati da presentazione, glossario e ripresa della lettura. Se cambi il titolo, la sintesi o la domanda aperta di un capitolo, aggiorna a mano le voci corrispondenti. Il PDF è un file separato e va aggiornato a parte se cambiano le slide. Apri una pull request verso `main`. [GitHub Actions](https://github.com/Varisco07/LLM-Ed_Civica/actions) verifica pagine, percorsi, ancore e indice. Su `main` pubblica il sito su GitHub Pages dopo i controlli.

## Autori e materiali

Nicolò Varisco e Manuel Greco, classe 5Bi. [Crediti e licenze](CREDITS.md) · [Come abbiamo usato l’IA](pages/conclusioni.html)
