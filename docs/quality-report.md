# Verifica locale · 15 dicembre 2026

Base Git 396727c, main pulito al clone. Nessun AGENTS.md nel checkout. Document 21.pdf è il brief disponibile. Mancano il PDF separato del docente e i tre video. Per il workflow ho seguito lo YAML trascritto. Per le immagini ho interpretato le descrizioni attraverso la scomposizione del modello, il nodo di particelle e la tipografia editoriale. I contenuti storici e le date di consultazione delle fonti provengono dalla repository originale. Non ho riconvalidato ogni fonte esterna o scadenza normativa.

| Requisito | Implementazione | File | Metodo | Risultato | Limiti |
|---|---|---|---|---|---|
| Conservazione | Atlante e 16 capitoli | atlante.html, pages, assets | confronto Git, mappa e controllo link | Verificato | Nei capitoli cambiano i rimandi all’indice |
| Dieci esperienze | diagramma, token, vettori, attenzione, softmax, contesto, training, verifica, persone, scenari | index.html, assets/js/lab.js | clic e reset in ciascuna, campo vuoto e limite 120, controllo di previsione, peso e coda | Verificato | esempi sintetici, nessuna inferenza reale |
| Navigazione | hash, indice, cronologia e modalità | assets/js/viaggio.js | Chromium via HTTP sotto /llm/, ricaricamento, indietro, tocco simulato | Verificato | singolo motore |
| Esposizione | fullscreen, spazio, Esc, protezione del campo, regia | viaggio.js | passaggio 2 → 3 → 2 e comando remoto 8 → 9 | Implementato ma non completamente verificato | due finestre, nessuna LIM fisica |
| Accessibilità | alternative HTML, pausa, focus, grafica leggera | index.html, assets/css/viaggio.css | prove con moto ridotto, storage negato, Canvas assente e JS disabilitato | Implementato ma non completamente verificato | manca audit con lettore di schermo |
| Responsive | layout fluido | viaggio.css | 320×640, 390×844, 768×1024, 844×390, 1366×768, 1920×1080, 2560×1440 | Verificato | nessuno scroll orizzontale del documento, particelle ritagliate ai margini della figura |
| Workflow | push main, artifact radice, versioni 4/3/4 | .github/workflows/pages.yml e check.yml | confronto col brief e controllo locale dei percorsi | Implementato ma non completamente verificato | nessun push o deploy |
| Video e PDF docente | indicazioni del brief | docs/storyboard.md | inventario degli allegati | Parzialmente implementato | originali separati assenti |

## Autovalutazione tecnica ed editoriale

Valori su dieci, giudizio del solo autore della revisione. Non sono risultati Lighthouse.

- Direzione artistica 8, originalità 8, impatto homepage 9. Il nodo è calcolato localmente e la sua densità è stata aumentata dopo la prima prova. La metafora rimane astratta.
- UI 8, UX 8, tipografia 8, composizione 8. Corrette le barre fisse e il simbolo di pausa. Sui display più stretti si scorre per raggiungere alcune prove.
- Storytelling 8, immersività 7, motion design 7. Il percorso arriva alla verifica autonoma. Lo scorrimento trasforma la figura e sposta le prove, con transizioni più semplici negli atti interni.
- Interattività 8, simulazioni 8, correttezza scientifica 8. Softmax e gradiente sono calcolati. Le coordinate e i pesi di attenzione sono esempi dichiarati.
- Educazione civica 8, completezza 8. Conservati dibattito, lavoro, fonti e diritti. Aggiunti casi con conseguenze concrete e alternative di lettura. I capitoli estesi mantengono lo stile precedente.
- Presentazione 8, responsive 8, accessibilità 7. A 1366×768 le undici scene iniziali occupano ciascuna 768 px in proiezione. Sono stati corretti i margini di focus. Mancano test con tecnologie assistive reali.
- Prestazioni 8, stabilità 8. Circa 15 KiB gzip aggregati di HTML, CSS e JS del viaggio e meno di 90 KiB di font locali. Canvas limitato e profilo leggero. Nessuna misura di FPS, Web Vitals o Lighthouse. Chromium ha bloccato file://. Safari, Firefox ed Edge non verificati.
- Codice 8, manutenibilità 7. Script distinti per laboratorio e navigazione. Le spiegazioni statiche vanno mantenute allineate agli esempi. Risolti i vecchi rimandi a index.html#esplora che avrebbero portato al laboratorio invece che ai capitoli.
- Rispetto del PDF disponibile 8, vincoli tecnologici 10, compatibilità Pages 8. Solo browser nativo e asset locali. Il workflow precedente pubblicava una selezione in _site, ora pubblica la radice come richiesto. Resta la verifica su GitHub.
- Qualità complessiva 8. Le verifiche successive più utili sono una prova su LIM, un audit con screen reader e una misurazione Lighthouse sull’URL pubblicato.

## File della revisione

- .github/workflows/check.yml
- .github/workflows/pages.yml
- README.md
- assets/css/viaggio.css
- assets/images/nodo.svg
- assets/js/lab.js
- assets/js/viaggio.js
- atlante.html
- docs/content-map.md
- docs/quality-report.md
- docs/storyboard.md
- index.html
- pages/agi-asi.html
- pages/ai-safety.html
- pages/competenze.html
- pages/conclusioni.html
- pages/coscienza.html
- pages/economia.html
- pages/etica.html
- pages/fondamenti.html
- pages/fonti.html
- pages/futuro.html
- pages/infrastrutture.html
- pages/lavoro.html
- pages/llm.html
- pages/societa.html
- pages/umanita.html
- pages/uomo-macchina.html
