# LLM ed Educazione Civica

**[Apri il sito](https://varisco07.github.io/LLM-Ed_Civica/) · [Prova il laboratorio](https://varisco07.github.io/LLM-Ed_Civica/pages/laboratorio.html) · [Scarica le slide](https://varisco07.github.io/LLM-Ed_Civica/assets/presentazione.pdf)**

Come fa una rete neurale a imparare dai dati? Perché una risposta convincente può essere falsa? Chi risponde delle decisioni prese con l’IA? Il progetto della classe **5Bi** collega il funzionamento dei modelli linguistici alle conseguenze del loro uso a scuola, sul lavoro e nella società.

## Percorsi di lettura

| Percorso | Capitoli |
| --- | --- |
| Le basi | [Apprendimento](pages/fondamenti.html) · [Verifica degli errori](pages/uomo-macchina.html) · [Coscienza](pages/coscienza.html) · [Ruolo umano](pages/umanita.html) |
| I chatbot | [Modelli linguistici](pages/llm.html) · [AGI e ASI](pages/agi-asi.html) · [Infrastrutture](pages/infrastrutture.html) · [Sicurezza](pages/ai-safety.html) |
| Etica e società | [Etica e privacy](pages/etica.html) · [Diritti e AI Act](pages/societa.html) · [Lavoro](pages/lavoro.html) · [Economia](pages/economia.html) |
| Futuro e risorse | [Scenari](pages/futuro.html) · [Competenze](pages/competenze.html) · [Conclusioni e dibattito](pages/conclusioni.html) · [Fonti e glossario](pages/fonti.html) |

## Un esperimento da fare in classe

Nel [laboratorio](https://varisco07.github.io/LLM-Ed_Civica/pages/laboratorio.html) passa da **Il gatto** a **Il cuoco**. Quale verbo diventa più probabile? Nascondi il soggetto e ripeti la prova. Ora il simulatore dispone dello stesso contesto in entrambi i casi. Modifica la temperatura e genera tre token per vedere come cambia la frase.

La simulazione usa un vocabolario piccolo e pesi scelti a mano. Il browser calcola le probabilità ed estrae i token localmente. Nessuna richiesta viene inviata a un modello esterno.

## Uso offline

Scarica il repository come ZIP, estrailo e apri `index.html`. Mantieni insieme le cartelle `pages` e `assets`. Il sito usa HTML, CSS, JavaScript e font locali. Per consultare le fonti esterne serve una connessione.

- **Cerca** trova termini nei 16 capitoli e porta alla sezione pertinente.
- **Presentazione** apre le slide dal capitolo corrente. Usa le frecce per navigare ed Esc per uscire.
- **Tema e ripresa della lettura** salvano le preferenze nel browser quando la memoria locale è disponibile.

## Sviluppo e pubblicazione

La [guida al codice](GUIDA-CODICE.md) contiene l’albero del repository, il flusso dei dati e la spiegazione delle funzioni più complesse.

Per una modifica crea un ramo `feature/` da `main`. Dopo aver modificato i capitoli, esegui dalla radice con Python 3 e Node.js.

```sh
python3 strumenti/indice.py
for file in assets/js/*.js; do node --check "$file" || exit 1; done
git diff --check
```

Includi nel commit anche `assets/js/indice.js`. Il PDF è un file separato e va aggiornato a parte se cambiano le slide. Apri una pull request verso `main`. [GitHub Actions](https://github.com/Varisco07/LLM-Ed_Civica/actions) verifica pagine, percorsi, ancore e indice. Su `main` pubblica il sito su GitHub Pages dopo i controlli.

## Autori e materiali

Nicolò Varisco e Manuel Greco, classe 5Bi. [Crediti e licenze](CREDITS.md) · [Come abbiamo usato l’IA](pages/conclusioni.html)
