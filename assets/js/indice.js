// Generato da strumenti/indice.py
const atlante = {
  "capitoli": [
    {
      "numero": 2,
      "titolo": "Come impara l’IA?",
      "sintesi": "L’intelligenza artificiale comprende sistemi capaci di riconoscere schemi, fare previsioni o generare contenuti. Nell’apprendimento automatico il computer modifica un modello matematico usando i dati. Che cosa cambia, concretamente, quando impara?",
      "pagina": "pages/fondamenti.html",
      "immagine": "assets/images/neural.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Come impara una macchina? Un modello è una funzione che trasforma dati in una previsione. Per elaborare immagini, suoni o parole, il computer prima li rappresenta con numeri. Il modo in cui combina quei numeri dipende da altri valori, chiamati parametri . Sono questi i valori che cambiano durante l’addestramento. Nell’apprendimento supervisionato, per ogni dato di partenza conosciamo il risultato desiderato. Il modello fa una previsione e una funzione chiamata perdita misura quanto si discosta dal risultato atteso. L’obiettivo è ridurre la perdita media su molti dati. Da dove arriva il risultato atteso quando si addestra un chatbot? Nel testo di addestramento la parola successiva è già scritta. Il modello vede solo la parte precedente e prova a prevedere il pezzo successivo. Il testo stesso fornisce il segnale per imparare. Fonti Deep learning · 2015 Reinforcement Learning: An Introduction · 2018"
        ],
        [
          "lettura-2",
          "Come si aggiornano i pesi di una rete neurale? Una rete neurale è un modello organizzato in strati. In ogni strato, ciascuna unità moltiplica i valori in ingresso per dei parametri chiamati pesi , somma i prodotti e aggiunge un valore di base. Una funzione di attivazione trasforma il risultato prima di passarlo allo strato successivo. Le attivazioni non lineari permettono alla rete di rappresentare relazioni complesse. Come si correggono i pesi? Dopo aver calcolato la perdita, un algoritmo ripercorre la rete dall’uscita verso l’ingresso. Per ogni peso calcola quanto e in quale direzione cambierebbe la perdita se quel peso variasse di poco. Questo calcolo si chiama retropropagazione. Un secondo algoritmo, l’ottimizzatore, usa queste informazioni per aggiornare i pesi a piccoli passi. La rete ripete il ciclo su gruppi di dati. Quando poi la usiamo per ottenere una risposta, di norma i pesi rimangono fissi. Questa fase si chiama inferenza . Fonti Deep learning · 2015"
        ],
        [
          "lettura-3",
          "Come si verifica se ha imparato? L’obiettivo è la generalizzazione , cioè ottenere buoni risultati anche su dati nuovi. Per misurarla si tengono separati i dati di addestramento, quelli di validazione usati per scegliere la configurazione e quelli del test finale. Se l’errore sui dati di addestramento continua a scendere mentre quello di validazione aumenta, la rete potrebbe essersi adattata troppo alle particolarità dei dati già visti. Questo fenomeno si chiama overfitting . Anche un buon punteggio medio può nascondere errori sistematici. Se alcuni gruppi sono poco rappresentati nei dati, il modello può funzionare peggio per loro. Per individuare queste distorsioni, dette anche bias, bisogna confrontare i risultati nei diversi gruppi. Fonti Are Emergent Abilities of Large Language Models a Mirage? · 2023 Training Compute-Optimal Large Language Models · 2022"
        ],
        [
          "cronologia",
          "Cronologia Cronologia dell’IA All’inizio ci si chiedeva se un computer potesse sostenere una conversazione. Le tappe qui sotto mostrano come siamo arrivati ai chatbot che usiamo oggi. 1950 · Il gioco dell’imitazione Alan Turing propone una prova. Riusciamo a distinguere una persona da una macchina scambiando solo messaggi scritti? Fonti Computing Machinery and Intelligence · 1950 1956 · Dartmouth Al convegno di Dartmouth prende piede il termine “intelligenza artificiale”. Fonti A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence · 1955 2017 · Il Transformer I ricercatori presentano il Transformer, un modo per costruire modelli che tengono conto di come le parole sono legate tra loro. Molti chatbot lo usano. Fonti Attention Is All You Need · 2017 2022 · Come migliorare le risposte Le persone confrontano più risposte alla stessa domanda e indicano quelle più utili. I ricercatori usano queste scelte per migliorare il modello. Fonti Training language models to follow instructions with human feedback · 2022"
        ],
        [
          "domanda",
          "Domanda aperta Perché misurare gli errori sui dati di addestramento non basta per capire se una rete ha imparato? Concetti correlati Come scrive un chatbot? Chi trova l’errore?"
        ]
      ]
    },
    {
      "numero": 3,
      "titolo": "Come scrive un chatbot?",
      "sintesi": "Un grande modello linguistico (LLM) calcola quali pezzi di testo potrebbero seguire quelli già letti. A ogni passaggio usa la domanda e la parte di risposta già prodotta per stimare le probabilità del prossimo token.",
      "pagina": "pages/llm.html",
      "immagine": "assets/images/transformer.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come funziona un LLM? Il primo passaggio è la tokenizzazione . Un algoritmo divide il testo in unità del suo vocabolario, i token. Un token può comprendere una parola, una sua parte, uno spazio o un segno di punteggiatura. A ogni token corrisponde un numero identificativo. L’identificativo serve a recuperare una lista di valori appresi durante l’addestramento, chiamata vettore . Questa rappresentazione permette alla rete di confrontare e combinare informazioni. Il modello tiene conto anche della posizione dei token, perché cambiare l’ordine delle parole può cambiare il significato della frase. Fonti Attention Is All You Need · 2017"
        ],
        [
          "lettura-2",
          "Perché serve il contesto? La maggior parte dei chatbot moderni usa una rete chiamata Transformer . In ogni strato, un meccanismo chiamato attenzione stabilisce quanto ciascun token disponibile contribuisce alla rappresentazione della posizione che si sta elaborando. Come si stabiliscono questi contributi? Lo strato ricava da ogni vettore tre nuove rappresentazioni, dette richiesta, chiave e valore. Confronta la richiesta della posizione corrente con le chiavi delle posizioni accessibili. Trasforma i punteggi ottenuti in pesi che sommano a uno e li usa per combinare i valori. Per questo “pesca” può assumere rappresentazioni diverse dopo “mangio una” e dopo “vado a”. Più gruppi di attenzione lavorano in parallelo e una rete interna a ogni strato elabora il risultato. Ripetendo il processo, il modello integra informazioni anche da parole distanti. La finestra di contesto limita il numero di token che il modello può elaborare insieme. Se una parte della conversazione viene esclusa, il modello può usarla solo se il sistema gliela fornisce di nuovo, per intero o in forma riassunta. Fonti Attention Is All You Need · 2017 Switch Transformers · 2022"
        ],
        [
          "lettura-3",
          "Come impara e perché sbaglia Durante il preaddestramento, il modello stima la probabilità del token successivo in molte posizioni di un testo. Più bassa è la probabilità assegnata al token che compare davvero, maggiore è la penalità. La retropropagazione permette di correggere i parametri. Una fase successiva può usare istruzioni, risposte curate e preferenze umane per migliorare il modo in cui risponde alle richieste. Perché può inventare fatti? Il calcolo premia la capacità di prevedere il testo. Un’affermazione falsa può seguire perfettamente gli schemi linguistici appresi. La probabilità dei token misura quanto la frase sia attesa in quel contesto, non la probabilità che il fatto sia vero. Alcuni chatbot consultano documenti prima di rispondere. Il sistema inserisce i brani recuperati nel contesto. Per controllare una risposta bisogna comunque verificare che la fonte esista e sostenga proprio quella conclusione. Fonti Training language models to follow instructions with human feedback · 2022 Attention Is All You Need · 2017"
        ],
        [
          "flusso",
          "Dal testo alla risposta Dall’ultimo strato il modello ricava un punteggio per ogni token del vocabolario. Una funzione chiamata softmax trasforma questi punteggi in probabilità che, sommate, danno il 100%. Il programma può scegliere il token più probabile oppure estrarne uno in base alle probabilità. La temperatura regola quanto pesano le differenze tra i punteggi prima della conversione. Abbassandola si favoriscono i primi candidati, alzandola si rendono più probabili anche le alternative. Il token scelto diventa parte del contesto. Il modello ricalcola le probabilità per la posizione successiva. Questo ciclo, chiamato generazione autoregressiva, termina quando viene generato un segnale di fine o si raggiunge un limite impostato dal programma. Token e vettori Attenzione al contesto Probabilità dei token Scelta e nuovo contesto Prova nel laboratorio"
        ],
        [
          "domanda",
          "Domanda aperta Un chatbot ti consiglia un libro per la tesina. Come controlli che esista davvero? Concetti correlati Come impara l’IA? Dove gira un chatbot? Come evitiamo gli errori?"
        ]
      ]
    },
    {
      "numero": 4,
      "titolo": "Chi trova l’errore?",
      "sintesi": "Generare una soluzione e verificarla sono due operazioni diverse. Il modello propone una risposta in base al contesto. Per stabilire se è corretta serve un criterio indipendente, definito prima di vedere il risultato.",
      "pagina": "pages/uomo-macchina.html",
      "immagine": "assets/images/mind.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Quando un test solo non basta Verificare un programma significa confrontare il comportamento osservato con quello richiesto. Un test superato conferma che il programma ha funzionato per quei dati. Basta invece un solo risultato errato per smentire la pretesa che funzioni sempre. Per scegliere prove utili dividiamo i dati in gruppi che potrebbero attivare comportamenti diversi. Controlliamo anche i confini tra gruppi e gli ingressi per cui il problema potrebbe non avere soluzione. Una prova concreta. Se un programma cerca il massimo di una lista partendo da zero, supera un test con numeri positivi. Con soli numeri negativi restituisce zero, che non appartiene alla lista. Per una lista non vuota si può partire dal primo elemento. Per una lista vuota occorre decidere esplicitamente come segnalare l’assenza di un massimo. Fonti Computing Machinery and Intelligence · 1950 Consciousness in Artificial Intelligence · 2023 Levels of AGI: Operationalizing Progress on the Path to AGI · 2023"
        ],
        [
          "confronto",
          "A confronto Altre prove in classe Scegliamo una prova dalla tabella. Facciamola prima da soli e poi con il chatbot. Se arriviamo a due risposte diverse, confrontiamo i passaggi per trovare il punto in cui cambia il ragionamento. Capacità Persone IA Prova in classe Memoria Ricordiamo anche grazie alle esperienze. Usa i messaggi che può leggere e, a volte, le informazioni che ha salvato. Riprendere un dettaglio dopo una lunga chat. Ragionamento Possiamo spiegare perché scegliamo una soluzione. Può proporre più soluzioni, anche sbagliate. Cambiare un dato del problema. Apprendimento Facciamo pratica e correggiamo gli errori. Può usare gli esempi dati nella chat. Provare un esercizio diverso. Creatività Partiamo anche dai nostri gusti e ricordi. Può proporre più versioni della stessa idea. Inventare due finali per una storia. Velocità Con la pratica diventiamo più veloci. Il tempo dipende anche dai server. Cronometrare il lavoro, correzioni comprese."
        ],
        [
          "domanda",
          "Domanda aperta Cosa cambieresti nella consegna per capire se la soluzione funziona anche in un caso nuovo? Concetti correlati Una macchina può essere cosciente? Prepararsi al futuro"
        ]
      ]
    },
    {
      "numero": 5,
      "titolo": "L’IA saprà fare tutto?",
      "sintesi": "La generalità di un sistema dipende dalla sua capacità di trasferire conoscenze a problemi nuovi. La superintelligenza riguarda anche il livello delle prestazioni rispetto alle capacità umane. Le due ipotesi richiedono criteri di valutazione diversi.",
      "pagina": "pages/agi-asi.html",
      "immagine": "assets/images/robot.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Che cosa vuol dire AGI? AGI significa intelligenza artificiale generale. Con questo termine si indica un sistema ipotetico in grado di apprendere e affrontare un’ampia varietà di compiti cognitivi, adattandosi a situazioni che chi lo ha progettato non aveva previsto. La difficoltà è capire se il sistema ha imparato un metodo trasferibile o riconosce problemi già incontrati. Per distinguerli si possono cambiare le regole del compito e misurare quante informazioni nuove servono per adattarsi. Non esiste una soglia di AGI accettata da tutti. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Un’ipotesi per il futuro E la superintelligenza? Con ASI, superintelligenza artificiale, si indica l’ipotesi di un sistema che superi ampiamente le migliori capacità umane in molti ambiti cognitivi, compresi quelli che richiedono pianificazione e ricerca. Per sostenere una conclusione così ampia servirebbero risultati ripetibili in discipline diverse, prove indipendenti e confronti a parità di strumenti disponibili. Il primato in un singolo compito non permette di dedurre le prestazioni negli altri, né di prevedere quando una simile tecnologia potrebbe esistere. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026 Energy and AI · 2025"
        ],
        [
          "domanda",
          "Domanda aperta Se un’IA propone un esperimento, chi dovrebbe decidere se farlo partire? Concetti correlati Come evitiamo gli errori? Scenari futuri"
        ]
      ]
    },
    {
      "numero": 6,
      "titolo": "Dove gira un chatbot?",
      "sintesi": "Per generare testo servono memoria per conservare i parametri e processori per eseguire i calcoli. I modelli più grandi spesso distribuiscono il lavoro fra più computer. I più piccoli possono funzionare anche sul dispositivo di chi li usa.",
      "pagina": "pages/infrastrutture.html",
      "immagine": "assets/images/datacenter.svg",
      "sezioni": [
        [
          "lettura-1",
          "I centri dati Un centro dati ospita server collegati in rete. Quando inviamo un messaggio a un servizio online, il sistema assegna la richiesta a un server che ha accesso al modello. Il server elabora il testo e può inviare la risposta al nostro dispositivo mentre la genera. Le reti neurali eseguono molte moltiplicazioni e somme su grandi tabelle di numeri, le matrici. Le GPU sono processori capaci di eseguire molte di queste operazioni in parallelo. Se i parametri occupano più spazio della memoria di una GPU, il sistema può distribuirli tra più GPU che si scambiano risultati intermedi. Fonti Energy and AI · 2025 AI Index Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Imparare e rispondere Durante l’addestramento il sistema deve conservare anche i risultati intermedi necessari per correggere i parametri. Nell’inferenza usa invece i pesi già appresi. Per accelerare la generazione può conservare in memoria le chiavi e i valori dell’attenzione calcolati per i token precedenti. Un contesto più lungo richiede in genere più memoria. Una risposta lunga richiede più passaggi consecutivi. Il consumo complessivo dipende anche dal modello, dall’efficienza dei processori, dal numero di richieste e dall’energia necessaria per raffreddare gli impianti. Per questo non esiste un consumo fisso valido per ogni domanda. Fonti Attention Is All You Need · 2017 Training Compute-Optimal Large Language Models · 2022 LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale · 2022 AI Index Report 2026 · 2026"
        ],
        [
          "domanda",
          "Domanda aperta Se il chatbot gira su un server, perché ci interessa quanta energia consuma? Concetti correlati Come scrive un chatbot? Chi decide per noi?"
        ]
      ]
    },
    {
      "numero": 7,
      "titolo": "Il futuro del lavoro",
      "sintesi": "Per capire come cambia una professione bisogna distinguere i compiti che l’IA può svolgere, quelli in cui assiste una persona e quelli che richiedono ancora giudizio e responsabilità umana.",
      "pagina": "pages/lavoro.html",
      "immagine": "assets/images/work.svg",
      "sezioni": [
        [
          "lettura-1",
          "In pratica Un lavoro è fatto di tanti compiti L’automazione trasferisce al sistema l’esecuzione di un compito. Nell’assistenza, invece, il sistema propone una parte del lavoro e la persona la interpreta, la modifica e decide se usarla. La stessa tecnologia può avere entrambi i ruoli a seconda di come viene organizzato il lavoro. È più semplice automatizzare un compito se gli input sono disponibili in formato digitale, il risultato è definito con precisione e gli errori si possono rilevare a un costo accettabile. Quando la verifica è difficile, il lavoro può spostarsi dalla produzione al controllo. Fonti Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Chi controlla il codice? Il codice generato può rispettare le regole del linguaggio e produrre comunque risultati sbagliati. Chi lo integra deve definire il comportamento atteso, progettare test indipendenti e valutare le conseguenze di un errore sui dati reali. Una ricerca in un catalogo può essere eseguita senza errori ma includere libri già in prestito. Un test utile contiene sia libri che devono comparire sia libri che devono essere esclusi. In questo modo controlliamo la regola di selezione. Fonti Generative AI at Work · 2023 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "professioni",
          "Sei professioni a confronto Un insegnante può usare l’IA per preparare una serie di esercizi. Capire perché un alunno si blocca richiede anche di ascoltarlo e vedere come ragiona. Nelle schede abbiamo diviso i compiti di ogni mestiere in questo modo. Scegli un mestiere per vedere cosa cambia. Sviluppatore software · Tecnologia Dove può aiutare l’IA Preparare test e commenti Dove serve una persona Capire cosa chiede il cliente Cosa bisogna imparare Provare e correggere il codice Cosa potrebbe cambiare Più tempo per controllare i casi difficili Medico · Salute Dove può aiutare l’IA Riordinare gli appunti Dove serve una persona Visitare il paziente Cosa bisogna imparare Spiegare una diagnosi Cosa potrebbe cambiare Più tempo per le visite Insegnante · Servizi Dove può aiutare l’IA Preparare esercizi Dove serve una persona Capire perché uno studente è in difficoltà Cosa bisogna imparare Adattare una spiegazione alla classe Cosa potrebbe cambiare Più tempo per seguire i singoli studenti Traduttore · Servizi Dove può aiutare l’IA Preparare una prima traduzione Dove serve una persona Cogliere una battuta o un doppio senso Cosa bisogna imparare Riconoscere il tono giusto Cosa potrebbe cambiare Più tempo per rileggere e correggere Giornalista · Media Dove può aiutare l’IA Trascrivere un’intervista Dove serve una persona Verificare una notizia con le fonti Cosa bisogna imparare Controllare dati e citazioni Cosa potrebbe cambiare Più tempo per le interviste Operatore di fabbrica · Industria Dove può aiutare l’IA Segnalare difetti visibili Dove serve una persona Decidere come affrontare un guasto imprevisto Cosa bisogna imparare Leggere i dati dei sensori Cosa potrebbe cambiare Meno controlli ripetitivi"
        ],
        [
          "grafici",
          "Quali lavori possono cambiare? Nel 2025 l’Organizzazione internazionale del lavoro (ILO) ha studiato quanti lavoratori svolgono compiti che l’IA può fare almeno in parte. È questo il significato di “esposizione all’IA”. Per esempio, un insegnante può farsi preparare degli esercizi e continuare a seguire la classe. Nel primo grafico, 34% vuol dire che nei Paesi ad alto reddito circa 34 persone su 100 fanno un lavoro che l’IA potrebbe cambiare. Non vuol dire che 34 persone perderanno il posto. Gli altri due grafici contano solo i lavori che potrebbero cambiare di più. Nei Paesi a basso reddito l’esposizione riguarda l’11% dell’occupazione, contro il 34% in quelli ad alto reddito. Nel mondo la fascia di massima esposizione comprende il 4,7% dell’occupazione femminile e il 2,4% di quella maschile. Fonte e metodologia · ILO, 2025"
        ],
        [
          "domanda",
          "Domanda aperta Se l’IA fa gli esercizi più semplici, come fa un programmatore alle prime armi a fare esperienza? Concetti correlati Chi ci guadagna? Prepararsi al futuro"
        ]
      ]
    },
    {
      "numero": 8,
      "titolo": "Chi ci guadagna?",
      "sintesi": "La produttività del lavoro misura quanta produzione si ottiene per ora lavorata. Quando l’IA riduce il tempo necessario per un’attività, il beneficio economico dipende dai costi aggiuntivi e da come viene distribuito il risparmio.",
      "pagina": "pages/economia.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Produrre di più basta? Per misurare il guadagno bisogna confrontare risultati della stessa qualità e contare tutte le ore impiegate. Al tempo di generazione si aggiungono preparazione dei dati, verifica e correzione degli errori. Se queste fasi assorbono il tempo risparmiato, la produttività resta invariata. Conta anche il collegamento tra le fasi. Se la produzione aumenta ma il controllo finale è già al limite, il lavoro si accumula in attesa di verifica. Questa fase diventa il collo di bottiglia dell’intero processo. Fonti Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Chi decide come usare i soldi risparmiati? Per capire se il costo per unità scende, si includono anche licenze, infrastrutture e formazione. Se il costo scende e il prezzo resta stabile, cresce il margine per unità. Se la concorrenza spinge i prezzi verso il basso, una parte del vantaggio passa ai clienti. I lavoratori possono ricevere una parte dei benefici sotto forma di salari più alti o riduzione dell’orario, anche attraverso la contrattazione. L’effetto sull’occupazione dipende inoltre dalla domanda. Se aumentano gli ordini, la maggiore produzione può compensare il calo delle ore necessarie per singola unità. Fonti The employment effects of a guaranteed income · 2024 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019 Energy and AI · 2025"
        ],
        [
          "domanda",
          "Domanda aperta Tu preferiresti uno stipendio più alto o uscire prima dal lavoro a parità di paga? Concetti correlati Il futuro del lavoro Perché farlo noi?"
        ]
      ]
    },
    {
      "numero": 9,
      "titolo": "Chi decide per noi?",
      "sintesi": "Le decisioni automatizzate dipendono da chi sceglie i dati, l’obiettivo e la soglia per intervenire. Per valutarne l’equità occorre sapere come si arriva alla decisione e chi può correggerla.",
      "pagina": "pages/societa.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Chi controlla dati e strumenti? Un’organizzazione che adotta un sistema esterno può diventare dipendente dal fornitore. Succede quando trasferire dati, istruzioni e procedure a un altro servizio richiede di ricostruire gran parte del lavoro. Questo vincolo si chiama lock-in . Per mantenere la possibilità di cambiare servizio servono formati documentati, procedure di esportazione e prove di migrazione. Occorre controllare che il nuovo sistema interpreti correttamente i dati e che si possano ricostruire le decisioni già prese. Fonti AI Index Report 2026 · 2026 Recommendation on the Ethics of Artificial Intelligence · 2021 AI Risk Management Framework · 2023"
        ],
        [
          "etica",
          "Etica dell’IA e privacy Un modello può ricavare informazioni personali combinando dati raccolti per scopi diversi. Chi lo adotta deve chiarire per quale finalità tratta quei dati, su quale base giuridica e con quali limiti di accesso e conservazione. La tutela riguarda anche le conclusioni ricavate dai dati. Una previsione sbagliata può incidere sulle opportunità di una persona anche se i dati di partenza sono corretti. Vai al capitolo Etica →"
        ],
        [
          "diritti",
          "AI Act e Costituzione italiana Un sistema di selezione può assegnare un punteggio a ogni candidatura. L’organizzazione sceglie una soglia oltre la quale ammettere i candidati. Alzare quella soglia riduce il numero di colloqui ma rischia di escludere più persone qualificate. Se il sistema impara dalle assunzioni passate, può riprodurre le preferenze di chi ha selezionato i candidati in precedenza. Per valutarlo bisogna verificare se i criteri misurano competenze pertinenti e confrontare gli errori tra gruppi diversi. Come si valuta il rischio in Europa? L’AI Act è la legge europea che stabilisce come si può usare l’IA. Le regole cambiano in base al rischio per le persone. Per esempio, a scuola in genere è vietato usare l’IA per capire dal volto di uno studente come si sente. Ci sono eccezioni per motivi medici o di sicurezza. Usare l’IA per scegliere chi chiamare a un colloquio è di solito considerato ad alto rischio. Un errore può costare a qualcuno un’occasione di lavoro. Per questo la legge prevede che si controllino i dati e che una persona possa intervenire. Tre domande dalla Costituzione Articolo 3 · La scelta è giusta? L’articolo 3 parla di uguaglianza. Possiamo fare una prova con due curriculum inventati, identici tranne che per la pausa. Se cambia il risultato, chiediamoci perché. Articoli 4 e 35 · Chi può lavorare e formarsi? La Costituzione riconosce il diritto al lavoro e tutela la formazione dei lavoratori. Se in azienda arriva un nuovo software, chi insegna a usarlo a chi lavora già lì? Articolo 41 · Quali limiti ha l’impresa? Un’azienda è libera di organizzare il lavoro, ma deve rispettare la sicurezza, la libertà e la dignità delle persone. Se un programma ci scarta per errore, a chi possiamo chiedere di rileggere il nostro curriculum? In classe proviamo a metterci prima nei panni di chi cerca lavoro e poi di chi assume. Come organizzeremmo un secondo controllo? AI Act · EUR-Lex Costituzione · Senato"
        ],
        [
          "domanda",
          "Domanda aperta Cosa vorresti sapere se un programma scartasse il tuo curriculum? Concetti correlati Come evitiamo gli errori? Dove gira un chatbot?"
        ]
      ]
    },
    {
      "numero": 10,
      "titolo": "Etica",
      "sintesi": "L’etica dell’IA studia come le scelte di chi progetta e usa un sistema incidono sulle altre persone. Un primo problema è la distanza tra chi raccoglie i dati e chi subisce le conseguenze delle previsioni.",
      "pagina": "pages/etica.html",
      "immagine": "assets/images/shield.svg",
      "sezioni": [
        [
          "etica",
          "Etica dell’IA e privacy Come si costruisce un profilo personale La profilazione è il trattamento automatizzato di dati personali per valutare aspetti di una persona, come interessi o comportamenti. Il sistema può associare tra loro diverse tracce digitali e ricavare informazioni che la persona non ha mai dichiarato. Una previsione descrive una relazione statistica e può essere errata per il singolo individuo. Se viene usata per decidere quali opportunità mostrargli, può anche condizionarne il comportamento futuro. Che cosa cambia con l’IA? Si crea così un circuito di retroazione. Le scelte osservate dipendono dalle opzioni che il sistema ha mostrato. Se il modello usa quelle scelte per aggiornare il profilo, può rafforzare la valutazione iniziale anche quando era incompleta."
        ],
        [
          "governi",
          "I governi hanno un’IA più potente di quelle che usiamo noi? Le informazioni pubbliche sui sistemi riservati sono limitate. Per confrontare due sistemi occorre distinguere le capacità del modello, i dati a cui accede e gli strumenti che può utilizzare. Un sistema con accesso a dati aggiornati può fare previsioni migliori in un settore specifico anche usando lo stesso modello disponibile al pubblico. Per dimostrare una superiorità generale servirebbero prove comparabili su più compiti."
        ],
        [
          "sorveglianza",
          "Chi controlla chi ci osserva? La sorveglianza automatizzata permette di collegare osservazioni raccolte in luoghi e momenti diversi. La possibilità di essere identificati può dissuadere le persone dal partecipare ad attività legittime. Questo effetto sulla libertà di comportamento può manifestarsi anche in assenza di sanzioni. L’articolo 17 della Costituzione ci dà il diritto di riunirci pacificamente e senza armi. Per esempio, possiamo partecipare a una manifestazione. In generale, l’AI Act vieta alla polizia di usare l’IA per riconoscere a distanza, in tempo reale, i volti delle persone nei luoghi aperti al pubblico. La legge ammette alcune eccezioni precise, come la ricerca di una persona scomparsa. Informazione e propaganda Un video falso può attribuire a un candidato parole mai dette. Prima di condividerlo, cerca la registrazione completa e confrontala con fonti indipendenti. Fonti AI Act · art. 5 Costituzione · art. 17 AI Act e Costituzione italiana"
        ],
        [
          "casi",
          "Tre casi da discutere in classe Un audio può essere falso e un registro degli accessi può raccontare solo una parte della storia. Per ogni caso proviamo a capire quale informazione manca prima di giudicare un compagno. Deepfake · Un vocale sembra autentico. Lo inoltri? In un audio sembra che un compagno insulti un prof. Potrebbe essere un deepfake, cioè una voce imitata con l’IA. Se lo giri in classe, rischi di metterlo nei guai. Non inoltrarlo. Parlane in privato con lui. Se ci sono minacce, conserva il messaggio, chiedi aiuto a un adulto di fiducia e segnalalo alla piattaforma. Discriminazione · Pochi accessi significano poco impegno? Una ragazza scarica il materiale il lunedì e studia offline perché a casa la connessione va male. Per il programma della scuola si collega troppo poco. Da questo possiamo davvero dire che non studia? Chi deve controllare? La scuola decide come usare la segnalazione. Prima di giudicare, il docente può parlare con la ragazza e guardare gli esercizi che ha fatto. Sorveglianza · Rinunceresti a fare una domanda? Immagina che ogni domanda fatta a un tutor digitale resti visibile ai docenti per cinque anni. Chiederesti ancora aiuto su un argomento che ti mette in imbarazzo? Sentirsi osservati può cambiare il modo in cui si studia. Un’alternativa. Al prof potrebbe bastare sapere che dieci studenti hanno chiesto aiuto sui cicli in PHP. Può ripassare i cicli con tutta la classe senza leggere le domande di ciascuno."
        ],
        [
          "gdpr",
          "Prima di caricare un file in un chatbot Immagina che una formula per calcolare la media dei voti dia un errore. Per chiedere aiuto al chatbot basta copiare la formula e usare due voti inventati. Così eviti di mandare i nomi e i voti veri dei tuoi compagni. Il GDPR è il regolamento europeo che protegge i dati personali. Chi raccoglie i tuoi dati deve avere un motivo previsto dalla legge, spiegarti come li userà e prendere solo quelli che servono. Puoi chiedere di vedere i tuoi dati e di correggere gli errori. Fonti GDPR · Garante Privacy Etica dell’IA · UNESCO"
        ],
        [
          "domanda",
          "Domanda aperta Se un governo usa un’IA riservata per prendere decisioni su di noi, chi dovrebbe controllarla?"
        ]
      ]
    },
    {
      "numero": 11,
      "titolo": "Come evitiamo gli errori?",
      "sintesi": "La sicurezza di un sistema di IA dipende dai suoi possibili errori, dalle conseguenze e dalla possibilità di intervenire. Per valutarla bisogna capire quali azioni il sistema è autorizzato a compiere.",
      "pagina": "pages/ai-safety.html",
      "immagine": "assets/images/shield.svg",
      "sezioni": [
        [
          "lettura-1",
          "In pratica Dalla risposta all’azione Un modello linguistico genera testo. Per agire su un servizio esterno ha bisogno di un programma che interpreti la sua proposta, controlli i permessi e la esegua. Il punto critico è il passaggio dalla proposta all’esecuzione. Se un’istruzione è ambigua, il modello può completare i dettagli mancanti con una scelta plausibile ma diversa dall’intenzione dell’utente. Il rischio cresce quando l’azione è difficile da annullare o coinvolge dati di altre persone. Fonti AI Risk Management Framework · 2023 Goal Misgeneralization in Deep Reinforcement Learning · 2022"
        ],
        [
          "lettura-2",
          "Come si riducono i rischi? Il programma dovrebbe concedere solo i permessi necessari, verificare i dati richiesti e fermarsi se mancano informazioni essenziali. Prima di un’azione delicata, chi decide deve poterne leggere gli effetti e avere il tempo di rifiutare. La verifica deve includere richieste incomplete, comandi contraddittori e annullamenti. Si controlla lo stato finale del servizio, perché una conferma scritta dal modello da sola non dimostra che l’azione sia stata eseguita o bloccata. Fonti AI Risk Management Framework · 2023 International AI Safety Report 2026 · 2026 Regolamento (UE) 2024/1689 · 2024"
        ],
        [
          "domanda",
          "Domanda aperta Quale controllo metteresti prima del pulsante “Invia”? Concetti correlati L’IA saprà fare tutto? Chi decide per noi?"
        ]
      ]
    },
    {
      "numero": 12,
      "titolo": "Una macchina può essere cosciente?",
      "sintesi": "La coscienza, nel senso discusso qui, è l’esperienza soggettiva di percepire o provare qualcosa. Possiamo osservare il comportamento di un sistema e analizzarne i calcoli. Resta aperto il problema di come collegare queste osservazioni a un’esperienza interiore.",
      "pagina": "pages/coscienza.html",
      "immagine": "assets/images/mind.svg",
      "sezioni": [
        [
          "lettura-1",
          "Una domanda ancora aperta Cosa capiamo da una chat? Un modello linguistico ha appreso le relazioni tra situazioni, descrizioni di emozioni e frasi in prima persona. Può produrre un resoconto coerente del dolore perché ha appreso come viene descritto. Da questo risultato linguistico, da solo, non possiamo stabilire se provi dolore. Nel test di Turing una persona scambia messaggi senza vedere chi le risponde. Deve capire se sta scrivendo a una persona o a una macchina. Anche se la macchina riesce a sembrare umana, il test non ci dice se prova qualcosa. Fonti Computing Machinery and Intelligence · 1950 Minds, brains, and programs · 1980 Consciousness in Artificial Intelligence · 2023"
        ],
        [
          "esperimenti",
          "Che cosa possiamo misurare? La stessa risposta può derivare da processi interni molto diversi. Un sistema può recuperare una frase fissa, un altro può costruirla in base al contesto. Se osserviamo soltanto la frase finale perdiamo l’informazione sul processo che l’ha prodotta. Analizzare i meccanismi interni permette di studiare memoria, attenzione e capacità di integrare informazioni. Rimane controverso quali di queste proprietà siano necessarie o sufficienti per la coscienza. Non disponiamo di un test condiviso che risolva la questione per le macchine. Se giudichi il comportamento, entrambi superano la stessa prova descritta. Se conta l’organizzazione causale, chiediti quali osservazioni potrebbero rivelare una differenza. Quali indizi considereresti pertinenti per valutare l’esperienza soggettiva?"
        ],
        [
          "domanda",
          "Domanda aperta Che prova ti convincerebbe che una macchina può provare emozioni? Concetti correlati Chi trova l’errore? Perché farlo noi?"
        ]
      ]
    },
    {
      "numero": 13,
      "titolo": "Perché farlo noi?",
      "sintesi": "Quando deleghiamo un compito all’IA cambiano sia il risultato sia le occasioni che abbiamo per imparare. La scelta dipende dalla capacità che vogliamo sviluppare e dalle decisioni di cui vogliamo restare responsabili.",
      "pagina": "pages/umanita.html",
      "immagine": "assets/images/human.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Perché ci teniamo a farlo noi? Imparare richiede di recuperare conoscenze, scegliere un metodo e confrontare le conseguenze delle proprie scelte con il risultato atteso. Leggere una soluzione già pronta può dare una sensazione di chiarezza senza allenare questi passaggi. Un modo per capire se abbiamo imparato è affrontare una variante senza assistenza. Se sappiamo spiegare perché il metodo funziona e quando va cambiato, abbiamo una prova più solida della nostra comprensione. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
        ],
        [
          "lettura-2",
          "Prospettive Quale parte del lavoro è nostra? In un progetto assistito dall’IA distinguiamo chi definisce l’obiettivo, chi genera le proposte e chi sceglie il risultato finale. Questi contributi possono essere diversi anche quando due elaborati si somigliano. Per rendere visibile il proprio contributo è utile documentare quali parti sono state generate, quali alternative abbiamo scartato e quali verifiche abbiamo svolto. Chi presenta il lavoro deve poter giustificare le decisioni prese. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
        ],
        [
          "domanda",
          "Domanda aperta Che cosa continueresti a fare anche se l’IA riuscisse a farlo meglio? Concetti correlati Chi ci guadagna? Conclusioni e dibattito"
        ]
      ]
    },
    {
      "numero": 14,
      "titolo": "Scenari futuri",
      "sintesi": "Gli effetti futuri dell’IA dipendono dalle capacità tecniche, dai costi di accesso e dalle regole che ne governano l’uso. Confrontare scenari diversi permette di capire quali decisioni possono cambiare il risultato.",
      "pagina": "pages/futuro.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come leggere gli scenari Uno scenario descrive una catena di cause possibili. Si parte da una condizione iniziale, si dichiara che cosa si suppone cambierà e si esaminano le conseguenze per le persone coinvolte. Per valutarlo bisogna chiedersi quale passaggio è più incerto e quali dati potrebbero smentirlo. Le date del 2030, 2035 e 2040 servono a distinguere diversi orizzonti temporali. Non indicano scadenze previste per lo sviluppo dell’IA. Fonti Energy and AI · 2025 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 International AI Safety Report 2026 · 2026"
        ],
        [
          "scenari",
          "Sei scenari futuri Per ogni anno trovi due versioni della stessa storia. Nella prima guarda chi riceve un aiuto. Nella seconda prova a capire chi resta escluso e cosa si potrebbe cambiare. 2030 · Scuola Scenario A Un tutor digitale ci propone esercizi diversi in base agli errori che facciamo. Il prof vede dove ci blocchiamo e riprende l’argomento in classe. Scenario B Il tutor è a pagamento. Chi può permetterselo fa pratica anche a casa, gli altri restano senza questo aiuto. 2035 · Lavoro Scenario A L’IA fa risparmiare tempo su alcune attività. Le aziende usano quelle ore per insegnare ai dipendenti a usare nuovi strumenti. Così serve anche meno lavoro fuori orario. Scenario B Le aziende affidano all’IA i compiti che prima davano ai nuovi assunti. Per chi ha appena finito la scuola diventa più difficile fare esperienza. 2040 · Servizi pubblici Scenario A Un assistente ci guida nella compilazione di un modulo online. Se abbiamo un problema, possiamo parlare con un operatore. Scenario B Gli sportelli chiudono. Chi non ha una connessione o non sa usare il servizio fatica a ottenere aiuto."
        ],
        [
          "domanda",
          "Domanda aperta Quale di questi cambiamenti ti sembra più probabile, e perché? Concetti correlati L’IA saprà fare tutto? Chi ci guadagna? Prepararsi al futuro"
        ]
      ]
    },
    {
      "numero": 15,
      "titolo": "Prepararsi al futuro",
      "sintesi": "Lavorare con l’IA richiede conoscenze della materia, capacità di formulare un problema e strumenti per verificare la soluzione. Queste competenze permettono di riconoscere anche errori che il sistema presenta con sicurezza.",
      "pagina": "pages/competenze.html",
      "immagine": "assets/images/robot.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Come raccontare un progetto Un progetto rende visibile il metodo seguito. Conviene spiegare quale problema si voleva risolvere, quali vincoli hanno orientato le scelte e come si è misurato il risultato. Una prova convincente indica anche in quali condizioni la soluzione fallisce e che cosa resta da migliorare. Per confrontare i percorsi dopo il diploma, esaminiamo i programmi di studio, le ore di laboratorio, le possibilità di tirocinio e la preparazione richiesta in ingresso. Fonti Computer Science Curricula 2023 · 2024 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "percorsi",
          "A confronto Confronta quattro percorsi I percorsi differiscono per il livello del sistema su cui si interviene. L’elettronica riguarda i segnali e i componenti fisici, la programmazione definisce il comportamento del software, l’analisi dei dati misura le prestazioni e la sicurezza protegge accessi e informazioni. Percorso Da cosa si parte Cosa impari Possibili lavori Dove aiuta l’IA Informatica Algoritmi e linguaggi Trovare errori nel codice Programmatore Scrivere test Sicurezza informatica Reti e sistemi Proteggere i dati Tecnico della sicurezza informatica Ordinare le segnalazioni Analisi dei dati Statistica e dati Leggere i risultati Analista di dati Preparare grafici Robotica Sensori e motori Programmare i movimenti Tecnico di robotica Simulare un percorso"
        ],
        [
          "domanda",
          "Domanda aperta Quale progetto porteresti al tuo primo colloquio? Come lo presenteresti? Concetti correlati Il futuro del lavoro Come impara l’IA?"
        ]
      ]
    },
    {
      "numero": 16,
      "titolo": "Biblioteca",
      "sintesi": "Una fonte è utile quando permette di ricostruire come si è arrivati a un’affermazione. Per valutarla occorre distinguere i dati raccolti, il metodo usato per interpretarli e i limiti delle conclusioni.",
      "pagina": "pages/fonti.html",
      "immagine": "assets/images/transformer.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come leggere i dati Come valutiamo le fonti Per leggere una percentuale bisogna identificare il gruppo di riferimento, il periodo e la proprietà misurata. Una stima dell’esposizione all’IA riguarda i compiti che la tecnologia potrebbe svolgere. Per misurare i posti di lavoro persi servono invece dati sull’occupazione nel tempo e un metodo per distinguere l’effetto dell’IA da altre cause. Fonti AI Risk Management Framework · 2023 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Index Report 2026 · 2026"
        ],
        [
          "bibliografia",
          "Fonti originali Bibliografia Ogni titolo apre la fonte originale. Per ritrovare i numeri sul lavoro cerca lo studio dell’ILO del 2025. Per le regole sull’IA parti dal testo europeo dell’AI Act. Articolo Computing Machinery and Intelligence Alan Turing · Mind · 1950 Accesso automatico non confermato Documento storico A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence John McCarthy, Marvin Minsky, Nathaniel Rochester, Claude Shannon · Stanford archive · 1955 Accesso verificato il 9 dicembre 2026 Review Deep learning Yann LeCun, Yoshua Bengio, Geoffrey Hinton · Nature · 2015 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Attention Is All You Need Ashish Vaswani et al. · NeurIPS · 2017 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Training language models to follow instructions with human feedback Long Ouyang et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Articolo Switch Transformers William Fedus, Barret Zoph, Noam Shazeer · JMLR · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Are Emergent Abilities of Large Language Models a Mirage? Rylan Schaeffer, Brando Miranda, Sanmi Koyejo · NeurIPS · 2023 Accesso verificato il 9 dicembre 2026 Rapporto istituzionale Energy and AI International Energy Agency · IEA · 2025 Accesso verificato il 9 dicembre 2026 Rapporto AI Index Report 2026 AI Index Steering Committee · Stanford HAI · 2026 Accesso verificato il 9 dicembre 2026 Working paper Generative AI and Jobs: A Refined Global Index of Occupational Exposure Paweł Gmyrek et al. · ILO · 2025 Accesso verificato il 9 dicembre 2026 Working paper Generative AI at Work Erik Brynjolfsson, Danielle Li, Lindsey Raymond · NBER · 2023 Accesso automatico non confermato Articolo Automation and New Tasks: How Technology Displaces and Reinstates Labor Daron Acemoglu, Pascual Restrepo · Journal of Economic Perspectives · 2019 Accesso verificato il 9 dicembre 2026 Working paper The employment effects of a guaranteed income Eva Vivalt et al. · NBER · 2024 Accesso automatico non confermato Framework AI Risk Management Framework NIST · NIST · 2023 Accesso verificato il 9 dicembre 2026 Rapporto internazionale International AI Safety Report 2026 International AI Safety Report · International AI Safety Report · 2026 Accesso verificato il 9 dicembre 2026 Fonte normativa Regolamento (UE) 2024/1689 Parlamento europeo e Consiglio · EUR-Lex · 2024 Accesso automatico non confermato Contributo a conferenza Goal Misgeneralization in Deep Reinforcement Learning Langosco et al. · ICML · 2022 Accesso verificato il 9 dicembre 2026 Preprint Consciousness in Artificial Intelligence Patrick Butlin et al. · Gruppo interdisciplinare · 2023 Accesso verificato il 9 dicembre 2026 Articolo Minds, brains, and programs John Searle · Behavioral and Brain Sciences · 1980 Accesso verificato il 9 dicembre 2026 Regolamento europeo Regolamento generale sulla protezione dei dati (UE) 2016/679 Parlamento europeo e Consiglio · 2016 · Testo disponibile sul sito del Garante per la protezione dei dati personali Raccomandazione Recommendation on the Ethics of Artificial Intelligence UNESCO · UNESCO · 2021 Accesso verificato il 9 dicembre 2026 Preprint Levels of AGI: Operationalizing Progress on the Path to AGI Meredith Ringel Morris et al. · Google DeepMind · 2023 Accesso verificato il 9 dicembre 2026 Contributo a conferenza World Models David Ha, Jürgen Schmidhuber · NeurIPS · 2018 Accesso verificato il 9 dicembre 2026 Manuale Reinforcement Learning: An Introduction Richard Sutton, Andrew Barto · MIT Press · 2018 Accesso verificato il 9 dicembre 2026 Contributo a conferenza LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale Tim Dettmers et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Training Compute-Optimal Large Language Models Jordan Hoffmann et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Linee guida curriculari Computer Science Curricula 2023 ACM, IEEE Computer Society, AAAI · ACM · 2024 Accesso verificato il 9 dicembre 2026"
        ],
        [
          "glossario",
          "Parole utili Glossario Tocca una parola per tornare al capitolo in cui viene usata. AGI IA capace di affrontare molti compiti diversi. Non esiste un unico test per stabilire quando si raggiunge questo livello. Bias Un errore che si ripete e può dare un vantaggio o uno svantaggio allo stesso gruppo di persone. Deepfake Audio, foto o video modificato o creato con l’IA per far sembrare vero qualcosa che non è successo. Esposizione occupazionale Quanto le attività di un lavoro potrebbero cambiare grazie all’IA. Inferenza Fase in cui il modello usa quello che ha imparato per dare una risposta. Overfitting Adattamento eccessivo ai dati di addestramento che riduce la capacità di generalizzare a dati nuovi. Profilazione Un programma usa dati come le tue ricerche per provare a capire cosa fai o cosa ti interessa. Token Un pezzo di testo che il modello elabora, come una parola o parte di una parola. Attenzione Meccanismo che combina le informazioni dei token disponibili dando un peso diverso a ciascuno in base al contesto. Parametri Valori numerici che determinano come il modello trasforma gli ingressi in risultati. Vengono aggiornati durante l’addestramento. Perdita Numero che misura quanto la previsione si discosta dal risultato desiderato secondo il criterio scelto. Retropropagazione Calcolo che risale gli strati della rete per stabilire come la perdita varia al variare dei parametri. Temperatura Valore che regola quanto le differenze tra i punteggi dei token incidono sulle probabilità di estrazione. Vettore Sequenza ordinata di numeri che rappresenta informazioni usate nei calcoli della rete."
        ],
        [
          "domanda",
          "Domanda aperta Un dato sul lavoro negli Stati Uniti vale anche per l’Italia? Cosa controlleresti? Concetti correlati Come impara l’IA? Come evitiamo gli errori?"
        ]
      ]
    },
    {
      "numero": 17,
      "titolo": "Conclusioni e dibattito",
      "sintesi": "I modelli linguistici generano testo stimando le probabilità dei token. La qualità della risposta dipende dal contesto e dai dati di addestramento. Chi la usa deve stabilire quali verifiche servono in base alle conseguenze di un errore.",
      "pagina": "pages/conclusioni.html",
      "immagine": "assets/images/human.svg",
      "sezioni": [
        [
          "punto-di-vista",
          "L’IA a scuola Il nostro punto di vista Per noi il valore dell’IA a scuola dipende da ciò che sappiamo fare dopo averla usata. Una spiegazione è utile se ci permette di individuare un errore, ricostruire il ragionamento e applicarlo a un problema diverso. Per questo preferiamo distinguere il primo tentativo, il confronto con il suggerimento del chatbot e la verifica autonoma. Se saltiamo il primo passaggio, diventa difficile capire che cosa ci mancava. La domanda che ci poniamo alla fine è se riusciamo ancora a motivare le nostre scelte quando cambia la consegna."
        ],
        [
          "sviluppo",
          "Le difficoltà dello sviluppo Il sito funzionava sul computer, ma online dava errore 404 Sul nostro PC il sito si apriva. Su GitHub Pages usciva “404”, cioè “pagina non trovata”. Abbiamo controllato le impostazioni e scoperto che, con il nostro piano, dovevamo rendere pubblici i file del progetto. Dopo la modifica il sito si è aperto anche online. La modalità chiara lasciava le immagini al buio Con il tema chiaro le immagini restavano scure. Lo sfondo faceva parte delle immagini. Per questo abbiamo preparato due versioni della sfera e cambiato i colori dei disegni."
        ],
        [
          "uso-ia",
          "Come abbiamo usato l’IA Noi abbiamo scelto le funzioni del sito, segnalato i problemi con le immagini e raccontato cosa pensiamo dell’IA a scuola. ChatGPT e Codex ci hanno aiutato a scrivere testi e codice, provare il sito e pubblicarlo. Abbiamo spiegato come la pensiamo sull’IA a scuola e ci siamo fatti aiutare a mettere in ordine le nostre idee. Per le due immagini della sfera abbiamo usato ImageGen. Chi vuole controllare i dati può partire dalla bibliografia . Per vedere come è cambiato il sito, si può consultare la cronologia delle modifiche ."
        ],
        [
          "dibattito",
          "Domande per il dibattito Pensiamo all’ultimo esercizio in cui ci siamo fatti aiutare. Proviamo a raccontare alla classe dove ci siamo bloccati e quale passaggio adesso sapremmo rifare da soli. Quando chiedi aiuto a un chatbot, preferisci un indizio o la soluzione completa? Perché? Se un programma fa risparmiare due ore di lavoro al giorno, chi decide come usarle?"
        ],
        [
          "quiz",
          "Quiz finale Ci sono otto domande. Ogni risposta giusta vale un punto. Dopo ogni scelta trovi una breve spiegazione. Attiva JavaScript per iniziare il quiz."
        ],
        [
          "domanda",
          "Domanda aperta Se domani il prof ti chiedesse di rifare lo stesso esercizio senza IA, da dove partiresti? Concetti correlati Scenari futuri Biblioteca"
        ]
      ]
    }
  ],
  "termini": {
    "AGI": "IA capace di affrontare molti compiti diversi. Non esiste un unico test per stabilire quando si raggiunge questo livello.",
    "Bias": "Un errore che si ripete e può dare un vantaggio o uno svantaggio allo stesso gruppo di persone.",
    "Deepfake": "Audio, foto o video modificato o creato con l’IA per far sembrare vero qualcosa che non è successo.",
    "Esposizione occupazionale": "Quanto le attività di un lavoro potrebbero cambiare grazie all’IA.",
    "Inferenza": "Fase in cui il modello usa quello che ha imparato per dare una risposta.",
    "Overfitting": "Adattamento eccessivo ai dati di addestramento che riduce la capacità di generalizzare a dati nuovi.",
    "Profilazione": "Un programma usa dati come le tue ricerche per provare a capire cosa fai o cosa ti interessa.",
    "Token": "Un pezzo di testo che il modello elabora, come una parola o parte di una parola.",
    "Attenzione": "Meccanismo che combina le informazioni dei token disponibili dando un peso diverso a ciascuno in base al contesto.",
    "Parametri": "Valori numerici che determinano come il modello trasforma gli ingressi in risultati. Vengono aggiornati durante l’addestramento.",
    "Perdita": "Numero che misura quanto la previsione si discosta dal risultato desiderato secondo il criterio scelto.",
    "Retropropagazione": "Calcolo che risale gli strati della rete per stabilire come la perdita varia al variare dei parametri.",
    "Temperatura": "Valore che regola quanto le differenze tra i punteggi dei token incidono sulle probabilità di estrazione.",
    "Vettore": "Sequenza ordinata di numeri che rappresenta informazioni usate nei calcoli della rete."
  }
};
