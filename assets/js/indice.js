// Generato da strumenti/indice.py
const atlante = {
  "capitoli": [
    {
      "numero": 2,
      "titolo": "Fondamenti dell’intelligenza artificiale",
      "sintesi": "Dalle regole scritte a mano ai sistemi che imparano dagli esempi.",
      "pagina": "pages/fondamenti.html",
      "immagine": "assets/images/neural.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Come impara una macchina? Un algoritmo tradizionale esegue passi specificati in anticipo. Nel machine learning specifichiamo invece una classe di modelli, un criterio di successo e dati o esperienze da cui stimare i parametri. Una lista di regole può classificare messaggi con parole sospette. Un classificatore addestrato può imparare associazioni tra più indizi anche in assenza di una parola chiave. I primi filoni simbolici privilegiavano ricerca e rappresentazione esplicita di regole. I sistemi esperti codificavano decisioni di un dominio. I metodi statistici hanno spostato parte della costruzione del sistema verso la stima dai dati. Il deep learning combina più strati per apprendere rappresentazioni progressivamente trasformate. Nell’apprendimento supervisionato gli esempi hanno etichette o risultati attesi. Nel non supervisionato si cerca struttura, per esempio gruppi o rappresentazioni più compatte. Nell’apprendimento per rinforzo un agente sceglie azioni, riceve ricompense e mira a massimizzare il rendimento atteso nel tempo. La scelta dei dati e della ricompensa orienta quello che il sistema impara. Fonti Deep learning · 2015 Reinforcement Learning: An Introduction · 2018"
        ],
        [
          "lettura-2",
          "Approfondimento Dentro un neurone Apri la spiegazione tecnica Un neurone calcola z = w₁x₁ + w₂x₂ + b. I pesi w modulano i contributi degli input, il bias b sposta la soglia e l’attivazione g(z) introduce non linearità. Senza questa proprietà, impilare strati lineari equivale ancora a una trasformazione affine. A parità di input positivo, cambiare il segno del suo peso inverte il contributo di quell’input alla somma. Una funzione di perdita L misura lo scarto fra predizione e obiettivo. La backpropagation usa la regola della catena per calcolare le derivate a partire dall’uscita. Il gradient descent modifica ogni parametro θ con θ ← θ − η∇L(θ), dove η controlla la dimensione del passo. Con minibatch, la stima del gradiente varia in base agli esempi. Fonti Deep learning · 2015"
        ],
        [
          "lettura-3",
          "Limiti Generalizzare oltre gli esempi Valutiamo le prestazioni su dati separati dall’addestramento. L’overfitting si manifesta quando un modello sfrutta dettagli del campione che non si ripetono altrove. Un nuovo ospedale, un altro dialetto o un sensore differente possono produrre un cambio di distribuzione anche quando la valutazione iniziale è buona. Una capacità può sembrare emergere improvvisamente se il test dà credito soltanto per una risposta interamente corretta. Metriche continue possono mostrare un miglioramento più graduale. Più calcolo può aiutare, ma memoria, dati appropriati, energia e qualità della valutazione sono vincoli distinti. Fonti Are Emergent Abilities of Large Language Models a Mirage? · 2023 Training Compute-Optimal Large Language Models · 2022"
        ],
        [
          "cronologia",
          "Cronologia Cronologia dell’IA 1950 · Il gioco dell’imitazione Alan Turing rende operativa una domanda sul comportamento intelligente. Fonti Computing Machinery and Intelligence · 1950 1956 · Dartmouth Un progetto estivo a Dartmouth contribuisce a consolidare il nome «intelligenza artificiale». Fonti A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence · 1955 1986 · Reti multistrato Il lavoro sulla backpropagation contribuisce a rendere pratico l’addestramento di reti con rappresentazioni interne. Fonti Deep learning · 2015 2012 · Visione con deep learning Le reti profonde addestrate su grandi raccolte di immagini mostrano progressi nella classificazione. Fonti Deep learning · 2015 2017 · Il Transformer L’attenzione diventa il meccanismo centrale di un’architettura per sequenze. Fonti Attention Is All You Need · 2017 2022 · Istruzioni e feedback L’addestramento con preferenze umane migliora la capacità di seguire istruzioni nelle valutazioni degli autori. Fonti Training language models to follow instructions with human feedback · 2022 2025 · Inferenza e verifica Studi sul calcolo all’inferenza mostrano vantaggi in problemi selezionati e una dipendenza dal verificatore. Fonti Scaling LLM Test-Time Compute Optimally · 2025"
        ],
        [
          "domanda",
          "Domanda aperta Quale test convincerebbe che un sistema ha imparato una regola trasferibile? Concetti correlati Dentro gli LLM Intelligenza umana e artificiale"
        ]
      ]
    },
    {
      "numero": 3,
      "titolo": "Dentro gli LLM",
      "sintesi": "Dalla prima parola al prossimo token. Anatomia di un modello linguistico.",
      "pagina": "pages/llm.html",
      "immagine": "assets/images/transformer.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Da una frase a una distribuzione Il tokenizer traduce il testo in identificativi di token, spesso parole, frammenti o byte. Una tabella di embedding associa ciascun identificativo a un vettore numerico appreso. Informazioni sulla posizione permettono di distinguere sequenze che contengono gli stessi token in ordini diversi. Nei Transformer autoregressivi l’input attraversa blocchi di attenzione causale e reti feed-forward, con connessioni residue e normalizzazione. La maschera causale impedisce a una posizione di leggere token futuri durante l’addestramento. I logit dell’ultima posizione diventano una distribuzione. Si seleziona un token, lo si aggiunge al contesto e si ripete fino al criterio di arresto. La finestra di contesto è il numero di token che possono essere considerati in una richiesta. Fonti Attention Is All You Need · 2017"
        ],
        [
          "lettura-2",
          "Approfondimento Query, Key e Value Apri la spiegazione tecnica Con la matrice delle rappresentazioni X, apprendiamo proiezioni separate Q = XWᵩ, K = XWₖ e V = XWᵥ. Il prodotto qᵢ·kⱼ misura compatibilità. Dividere per √dₖ riduce la crescita tipica dell’ampiezza dei punteggi. La softmax normalizza ogni riga e il risultato miscela i vettori Value. Più teste eseguono proiezioni diverse in parallelo e una proiezione finale combina i risultati. Il Transformer originale usa codifiche posizionali sinusoidali. Altre architetture incorporano relazioni posizionali nell’attenzione. Nei Mixture of Experts un router indirizza ogni token a un sottoinsieme dei blocchi feed-forward, aumentando il numero totale di parametri senza attivarli tutti per token. Una mappa di attenzione mostra una parte del calcolo e da sola non spiega causalmente l’intera risposta. Fonti Attention Is All You Need · 2017 Switch Transformers · 2022"
        ],
        [
          "lettura-3",
          "Evidenza scientifica Addestrare, adattare, eseguire Il pretraining autoregressivo usa il token successivo come obiettivo. Il fine-tuning aggiorna un modello esistente usando dati per un dominio o compito. L’instruction tuning è addestramento su coppie istruzione-risposta. In una forma di RLHF, valutatori confrontano risposte, si addestra un modello di ricompensa e si adatta la politica del modello. Preferenze espresse da valutatori e correttezza fattuale possono divergere. In inferenza, la temperatura T modifica i logit prima della softmax. Valori più alti appiattiscono la distribuzione. Il sampling estrae un token, mentre la selezione greedy prende il massimo. Top-k limita ai k candidati più probabili. Top-p conserva il più piccolo insieme ordinato che raggiunge la massa di probabilità richiesta. Fonti Training language models to follow instructions with human feedback · 2022 Attention Is All You Need · 2017"
        ],
        [
          "lettura-4",
          "Approfondimento Estendere il modello Apri la spiegazione tecnica Le scaling laws descrivono relazioni empiriche fra perdita, parametri, dati e calcolo in regimi osservati. Proiettare oltre quei regimi richiede cautela. Il test-time compute usa più lavoro durante la risposta, per esempio campioni aggiuntivi o una ricerca guidata da un verificatore. Alcuni modelli di ragionamento sono addestrati a produrre soluzioni in più passi. Un testo esplicativo non permette di ricostruire con certezza i processi interni. La distillazione addestra uno studente sui segnali di un modello insegnante. La quantizzazione riduce la precisione numerica dei pesi o delle attivazioni, con effetti su memoria e accuratezza da misurare. Un modello multimodale associa rappresentazioni di più tipi di dati, come immagini e testo. Con RAG si recuperano documenti prima della generazione. La memoria esterna conserva informazioni oltre una sessione o una finestra. Il tool calling chiede a un programma esterno di svolgere un’operazione autorizzata. Nei sistemi multiagente, componenti diversi si scambiano risultati, moltiplicando anche i punti di possibile errore. Fonti Scaling Laws for Neural Language Models · 2020 Training Compute-Optimal Large Language Models · 2022 Scaling LLM Test-Time Compute Optimally · 2025 Distilling the Knowledge in a Neural Network · 2015 LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale · 2022 Learning Transferable Visual Models From Natural Language Supervision · 2021 Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks · 2020 Toolformer: Language Models Can Teach Themselves to Use Tools · 2023"
        ],
        [
          "flusso",
          "Diagramma Il percorso di una richiesta Input Tokenizzazione Embedding Transformer Logit e probabilità Scelta del token Nuovo contesto Attention(Q,K,V) = softmax(QKᵀ / √dₖ) V La softmax divide ogni esponenziale per la somma della riga. I coefficienti della riga moltiplicano i rispettivi Value prima della somma. contesto = tokenizza(testo) finché restano spazio e token da generare: logit = transformer(contesto).ultima_posizione p = softmax(logit / temperatura) prossimo = campiona(p) se prossimo è il token di fine: interrompi aggiungi prossimo al contesto restituisci decodifica(token_generati)"
        ],
        [
          "domanda",
          "Domanda aperta Come valuteresti una risposta plausibile quando il modello cita una fonte che non conosci? Concetti correlati Fondamenti dell’intelligenza artificiale L’infrastruttura invisibile AI Safety"
        ]
      ]
    },
    {
      "numero": 4,
      "titolo": "Intelligenza umana e artificiale",
      "sintesi": "Un confronto fra meccanismi, contesti e forme di evidenza.",
      "pagina": "pages/uomo-macchina.html",
      "immagine": "assets/images/mind.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Che cosa stiamo confrontando? L’intelligenza comprende capacità distinte, misurate con metodi differenti. Un sistema può eseguire rapidamente un compito formale pur gestendo male un cambiamento nelle istruzioni. Una persona può apprendere una nuova attività grazie a pochi esempi e all’esperienza accumulata. Il confronto dipende dal compito, dalle risorse e dall’ambiente. La distinzione operativa è fra comportamento osservabile, comprensione attribuita e coscienza. Una prova osservabile può verificare il trasferimento di una regola. Stabilire se un sistema possieda esperienza soggettiva richiede criteri ulteriori e rimane controverso. Fonti Computing Machinery and Intelligence · 1950 Consciousness in Artificial Intelligence · 2023 Levels of AGI: Operationalizing Progress on the Path to AGI · 2023"
        ],
        [
          "lettura-2",
          "Approfondimento Confrontare con misure commensurabili Apri la spiegazione tecnica Per la velocità, indica latenza, hardware, volume di lavoro e criterio di correttezza. Per l’energia includi l’addestramento, l’inferenza e l’infrastruttura oppure dichiara il confine più ristretto. Il consumo di una persona e quello di un servizio con milioni di richieste rispondono a domande diverse. Per valutare metacognizione confronta la fiducia espressa con la frequenza di risposte corrette. Una calibrazione buona su un insieme di problemi può deteriorarsi quando cambiano lingua, dominio o formato. Fonti Consciousness in Artificial Intelligence · 2023 Energy and AI · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "confronto",
          "Matrice qualitativa Confronto per capacità Ogni riga indica che cosa osservare e come circoscrivere il confronto. Capacità Persone Sistemi artificiali Confronto possibile Memoria Ricostruzione sensibile a contesto e significato. Pesi, contesto e memoria esterna hanno ruoli diversi. Separare richiamo, fedeltà e aggiornamento. Ragionamento Integra esperienza e obiettivi con euristiche. Può risolvere problemi formali con prestazioni variabili. Confrontare problemi nuovi e variazioni di formulazione. Apprendimento Continua tramite pratica, istruzione e feedback. Training, adattamento e apprendimento nel contesto operano diversamente. Misurare costo dei dati e persistenza. Creatività Dipende anche da esperienza, cultura e giudizio. Ricomposizione e generazione possono produrre esiti nuovi. Valutare originalità, utilità e provenienza. Intuizione Stime rapide basate anche su pratica tacita. Le risposte rapide dipendono da pattern e addestramento. Confrontare calibrazione su casi familiari e rari. Astrazione Trasferisce schemi fra rappresentazioni e contesti. Può trasferire regolarità in condizioni misurate. Separare regole nuove e compiti simili ai dati. Adattabilità Incorpora esperienza fisica e sociale. Cambia comportamento via contesto, strumenti o nuovo training. Verificare il recupero dopo il cambiamento. Comprensione Attribuita anche attraverso spiegazione e azione situata. Il comportamento permette inferenze circoscritte sul compito. Provare trasferimento e interventi causali. Consapevolezza L’esperienza è riferita in prima persona. Le auto-descrizioni testuali non sono prova di vissuto. Dichiarare la teoria e gli indicatori. Metacognizione Monitora errori e fiducia con accuratezza variabile. Può dare stime di fiducia e può sbagliare la calibrazione. Misurare corrispondenza tra fiducia e accuratezza. Efficienza energetica Il bilancio comprende l’intero organismo. Contare hosting, addestramento, inferenza e hardware. Usare lo stesso compito e confini dichiarati. Velocità Dipende da pratica, attenzione e complessità. Calcolo parallelo veloce con vincoli di latenza e hardware. Separare latenza, throughput e correttezza."
        ],
        [
          "domanda",
          "Domanda aperta Quale capacità consideri indispensabile per parlare di comprensione? Concetti correlati Una macchina può essere cosciente? Prepararsi al futuro"
        ]
      ]
    },
    {
      "numero": 5,
      "titolo": "Oltre gli LLM: AGI e ASI",
      "sintesi": "Capacità generali, autonomia e le condizioni del progresso.",
      "pagina": "pages/agi-asi.html",
      "immagine": "assets/images/robot.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Ampiezza, prestazioni e autonomia ANI indica sistemi specializzati. AGI è un termine controverso per sistemi capaci di affrontare un insieme ampio di compiti a un livello elevato. ASI indica, in scenari ipotetici, prestazioni superiori a quelle umane in un ampio ventaglio di attività. La capacità di completare un compito e il permesso di decidere quando e come eseguirlo sono dimensioni separate. Un agente sceglie azioni successive in base a obiettivi e feedback. Un sistema multiagente coordina componenti con ruoli differenti. Una macchina embodied interagisce con un ambiente fisico attraverso sensori e attuatori. I world models cercano di prevedere l’evoluzione di uno stato sotto azioni alternative. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Scenario ipotetico Una possibile retroazione Un sistema più capace potrebbe accelerare la ricerca formulando ipotesi o cercando configurazioni. Se esperimenti replicabili confermassero i risultati e se le nuove tecniche fossero trasferibili allo sviluppo dell’IA, ne potrebbe seguire un ulteriore miglioramento. L’apprendimento continuo deve incorporare nuove competenze mantenendo quelle precedenti. Nell’automazione scientifica servono strumenti affidabili, valutazione indipendente, dati e capacità sperimentale. Hardware, approvvigionamento energetico e verifica fisica possono imporre tempi più lunghi del calcolo. Un ciclo di miglioramento ricorsivo sostenuto è uno scenario condizionale. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026 Energy and AI · 2025"
        ],
        [
          "retroazione",
          "Diagramma Il ciclo di accelerazione IA più competente Ricerca più efficiente Risultati confermati Nuove tecnologie IA più competente Il ciclo dipende dalla verifica e dalla capacità di trasferire i risultati a sistemi successivi."
        ],
        [
          "domanda",
          "Domanda aperta Quale collo di bottiglia resterebbe più difficile da automatizzare in un laboratorio reale? Concetti correlati AI Safety Scenari futuri"
        ]
      ]
    },
    {
      "numero": 6,
      "titolo": "L’infrastruttura invisibile",
      "sintesi": "Dietro un token ci sono silicio, reti, acqua, energia e capitale.",
      "pagina": "pages/infrastrutture.html",
      "immagine": "assets/images/datacenter.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Dal wafer al data center GPU e TPU sono acceleratori capaci di eseguire in parallelo molte operazioni matriciali. I semiconduttori sono fabbricati e integrati in chip e moduli. La memoria ad alta banda alimenta gli acceleratori con pesi e attivazioni. Quando i dati si spostano troppo lentamente, aumentare le operazioni al secondo del chip può lasciare invariata la latenza. I data center combinano server, rete, alimentazione e raffreddamento. Il cloud rende queste risorse affittabili. Il carico elettrico e l’uso di acqua dipendono da sito, clima, rete e tecnologia di raffreddamento. Un confronto deve dichiarare se misura il singolo servizio o l’intera struttura. Fonti Energy and AI · 2025 AI Index Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Approfondimento Addestramento e inferenza Apri la spiegazione tecnica Nell’addestramento distribuito si possono ripartire gli esempi, gli strati, le matrici o gli esperti tra dispositivi. Le macchine sincronizzano risultati intermedi o gradienti. Il bilancio include dataset, preparazione dei dati, prove sperimentali, capacità occupata, personale e guasti. Una stima del puro calcolo lascia fuori parte di questi costi. In inferenza il prefill elabora il contesto iniziale e il decoding genera token uno alla volta. Riutilizzare le chiavi e i valori già calcolati riduce lavoro ma richiede memoria. Batching, lunghezza del contesto, precisione e requisito di latenza influenzano il costo di servizio. Fonti Attention Is All You Need · 2017 Training Compute-Optimal Large Language Models · 2022 LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale · 2022 AI Index Report 2026 · 2026"
        ],
        [
          "lettura-3",
          "Evidenza scientifica Chi può offrire calcolo? Il rapporto Stanford AI Index 2026 documenta un ruolo rilevante dell’industria nello sviluppo dei modelli di frontiera. L’IEA studia la domanda elettrica dei data center e la relazione con reti e generazione. Queste fonti descrivono perimetri distinti. Quote di training, chip e capacità cloud richiedono dati separati. Nei servizi proprietari l’accesso può avvenire via interfaccia o API. Open-weight indica che i pesi sono distribuiti con una licenza da leggere. Dati, codice di addestramento e disponibilità di calcolo determinano in parte quanto lavoro sia replicabile. Fonti AI Index Report 2026 · 2026 Energy and AI · 2025"
        ],
        [
          "filiera",
          "Diagramma Due percorsi del calcolo Addestramento Dataset Acceleratori e memoria Sincronizzazione in rete Checkpoint Inferenza Richiesta Serving e prefill Cache e decoding Risposta"
        ],
        [
          "domanda",
          "Domanda aperta Che informazioni chiederesti per confrontare due servizi con lo stesso prezzo per richiesta? Concetti correlati Dentro gli LLM Potere e società"
        ]
      ]
    },
    {
      "numero": 7,
      "titolo": "Il futuro del lavoro",
      "sintesi": "I compiti cambiano prima dei titoli professionali.",
      "pagina": "pages/lavoro.html",
      "immagine": "assets/images/work.svg",
      "sezioni": [
        [
          "lettura-1",
          "Evidenza scientifica Esposizione, adozione, occupazione L’ILO stima l’esposizione analizzando i compiti delle occupazioni. Una mansione esposta può essere assistita, automatizzata o riprogettata. Le aziende devono ancora integrare gli strumenti, sostenere i costi, verificare gli output e decidere come usare il tempo liberato. Una riduzione del lavoro necessario per unità può accompagnarsi a crescita della domanda, riduzione di orario, ricollocamento o tagli. Una professione può trasformarsi senza scomparire. Nuovi compiti possono compensare parte della domanda persa e avere requisiti di accesso diversi. Fonti Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Interpretazione Sviluppo software, IA e sicurezza Per un programmatore, creare uno scheletro di test e aggiornare documentazione è diverso dal definire requisiti ambigui e farsi carico di un rilascio. Per uno specialista IA il valore può spostarsi verso qualità dei dati, valutazione avversariale autorizzata e monitoraggio. In cybersecurity i flussi difensivi possono riassumere alert e documentare incidenti. Convalida, contenimento e decisioni restano vincolati a contesto e responsabilità. Le figure junior potrebbero trovare meno mansioni ripetitive da cui imparare oppure ricevere feedback più rapidamente. In uno studio sul supporto clienti l’assistenza ha prodotto effetti eterogenei secondo l’esperienza. Trasferire quel risultato allo sviluppo software richiede ulteriori studi. Un percorso con revisione e feedback osservabile conserva opportunità di pratica. Fonti Generative AI at Work · 2023 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "professioni",
          "Diciotto professioni a confronto Apri una scheda per leggere come potrebbe cambiare il lavoro quotidiano. Gli effetti sull’occupazione dipendono da investimenti, domanda e organizzazione del lavoro. Sviluppatore software · Tecnologia Attività delegabili Bozze di test, documentazione, migrazioni ripetitive Attività difficili da delegare Definizione di requisiti, debugging distribuito, revisione di rilasci Competenze da sviluppare Test di sistema, architettura, valutazione del codice Possibili conseguenze Meno attività ripetitive, maggiore domanda possibile se il software costa meno Sviluppatore junior · Tecnologia Attività delegabili Scheletri di funzioni, esempi, spiegazione delle API Attività difficili da delegare Apprendere il dominio, riprodurre bug e discutere revisioni Competenze da sviluppare Debugging, lettura critica e test su casi limite Possibili conseguenze Possibile pressione sulle posizioni di ingresso con compiti standard Specialista di intelligenza artificiale · Tecnologia Attività delegabili Prototipi, analisi preliminare dei dati e report Attività difficili da delegare Disegno sperimentale, audit, scelta delle metriche Competenze da sviluppare Valutazione, data governance, ingegneria dei sistemi Possibili conseguenze Domanda legata anche al bisogno di integrare e controllare nuovi sistemi Analista cybersecurity · Tecnologia Attività delegabili Raggruppamento alert, sintesi e triage difensivo Attività difficili da delegare Accertamento degli incidenti e decisioni di contenimento Competenze da sviluppare Monitoraggio, analisi del contesto, risposta agli incidenti Possibili conseguenze I ruoli possono spostarsi verso verifica e coordinamento Data analyst · Tecnologia Attività delegabili Bozze di query, pulizia ricorrente e grafici Attività difficili da delegare Scelta del denominatore e interpretazione causale Competenze da sviluppare Statistica, lineage e data storytelling Possibili conseguenze Meno reporting manuale, più analisi di dominio Ingegnere cloud · Tecnologia Attività delegabili Template, riepilogo log e classificazione dei costi Attività difficili da delegare Gestione di incidenti e compromessi di affidabilità Competenze da sviluppare Osservabilità, reti e infrastruttura dichiarativa Possibili conseguenze Cresce il valore della supervisione dei sistemi distribuiti Medico · Salute Attività delegabili Bozze di note, riordino della letteratura, supporto allo screening Attività difficili da delegare Visita, consenso, giudizio su casi atipici Competenze da sviluppare Valutazione clinica e comunicazione del rischio Possibili conseguenze Possibile riallocazione di tempo a visite e follow-up Infermiere · Salute Attività delegabili Documentazione e organizzazione di turni Attività difficili da delegare Cura fisica, educazione e osservazione al letto Competenze da sviluppare Tecnologie cliniche e comunicazione Possibili conseguenze Il carico può cambiare senza una riduzione proporzionale del personale Insegnante · Servizi Attività delegabili Bozze di esercizi e adattamento di materiali Attività difficili da delegare Gestione della classe, relazione e valutazione contestuale Competenze da sviluppare Didattica, verifica del processo e alfabetizzazione all’IA Possibili conseguenze Possibile spostamento verso accompagnamento e feedback Traduttore · Servizi Attività delegabili Prima stesura e glossari ripetitivi Attività difficili da delegare Registri culturali, testi specialistici e negoziazione del significato Competenze da sviluppare Revisione, terminologia e localizzazione Possibili conseguenze Possibile pressione sui prezzi dei lavori standard Avvocato · Servizi Attività delegabili Riassunti, bozze e ricerca preliminare Attività difficili da delegare Strategia, rappresentanza e valutazione di prove Competenze da sviluppare Verifica normativa e governance dei documenti Possibili conseguenze Tariffe e composizione dei team possono cambiare Commercialista · Servizi Attività delegabili Classificazione documenti e riconciliazioni standard Attività difficili da delegare Interpretazione fiscale, controlli anomali e consulenza Competenze da sviluppare Audit dei dati e consulenza Possibili conseguenze Riduzione di attività manuali con possibili nuovi servizi Giornalista · Media Attività delegabili Trascrizione, riordino appunti, statistiche preliminari Attività difficili da delegare Verifica sul campo, protezione delle fonti, responsabilità editoriale Competenze da sviluppare Provenienza, verifica, interviste e analisi dati Possibili conseguenze Possibile pressione sulla produzione standard Designer grafico · Media Attività delegabili Bozze, variazioni e adattamenti ai formati Attività difficili da delegare Direzione artistica, ricerca e coerenza di marca Competenze da sviluppare Sistemi visivi, prototipazione e valutazione Possibili conseguenze Prezzi delle bozze possono calare e crescere i ruoli di direzione Operatore di fabbrica · Industria Attività delegabili Ispezione visiva e movimenti in ambienti strutturati Attività difficili da delegare Gestione eccezioni, cambio linea e riparazioni Competenze da sviluppare Controllo di processo e manutenzione Possibili conseguenze Riallocazione possibile da routine a manutenzione Autista · Industria Attività delegabili Assistenza alla guida in condizioni definite Attività difficili da delegare Gestione di imprevisti e interazione con passeggeri Competenze da sviluppare Supervisione, gestione della flotta e supporto Possibili conseguenze Adozione diseguale per infrastruttura e percorso Operatore di assistenza clienti · Servizi Attività delegabili Ricerca nella knowledge base e bozze di risposta Attività difficili da delegare Escalation, reclami e supporto a clienti vulnerabili Competenze da sviluppare Verifica delle fonti e mediazione Possibili conseguenze Possibili benefici diversi secondo esperienza e tipo di richiesta Ricercatore · Tecnologia Attività delegabili Ricerca bibliografica, prototipi e analisi esplorativa Attività difficili da delegare Formulazione di ipotesi, esperimenti e interpretazione Competenze da sviluppare Disegno sperimentale, statistica, revisione e gestione dati Possibili conseguenze Possibili più esperimenti per team, con nuovi costi di revisione"
        ],
        [
          "grafici",
          "Quanto lavoro è esposto all’IA generativa? Le stime dell’Organizzazione internazionale del lavoro (ILO, 2025) misurano la quota di occupazione in professioni in cui l’IA può svolgere parte dei compiti. Una professione esposta può cambiare anche senza perdere posti di lavoro. Nei Paesi a basso reddito l’esposizione riguarda l’11% dell’occupazione, contro il 34% in quelli ad alto reddito. Nel mondo la fascia di massima esposizione comprende il 4,7% dell’occupazione femminile e il 2,4% di quella maschile. Fonte e metodologia · ILO, 2025"
        ],
        [
          "domanda",
          "Domanda aperta Come si forma una persona esperta quando le attività di ingresso cambiano? Concetti correlati Un’economia senza lavoro? Prepararsi al futuro"
        ]
      ]
    },
    {
      "numero": 8,
      "titolo": "Un’economia senza lavoro?",
      "sintesi": "Se la produzione cresce e la massa salariale cala, chi sostiene la domanda?",
      "pagina": "pages/economia.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Produzione, reddito e domanda Il reddito delle famiglie può arrivare da salari, rendite, utili distribuiti, risparmi o trasferimenti. Un aumento della produttività può abbassare prezzi o aumentare margini. Se i guadagni vanno a chi spende una quota minore del reddito, la domanda può crescere meno dell’offerta, a parità di investimenti, spesa pubblica e commercio. La concentrazione del capitale determina chi beneficia di utili e rivalutazioni. Se contribuzione e pensioni dipendono dal monte salari, una sua riduzione può richiedere basi fiscali diverse. Imposte su reddito, consumo e capitale hanno effetti distributivi e incentivi distinti. Fonti Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Approfondimento Redistribuire reddito o tempo Apri la spiegazione tecnica Il reddito universale trasferisce denaro a prescindere dallo stato occupazionale, ma contano ammontare, finanziamento e interazione con la protezione sociale. Gli esperimenti con redditi garantiti in gruppi definiti aiutano a stimare risposte individuali. L’effetto di un programma universale richiede considerare prezzi, imposte e domanda a livello complessivo. La riduzione dell’orario può dividere i guadagni di produttività se retribuzione, turni e copertura dei servizi sono compatibili. Il software può rendere abbondanti alcuni beni digitali. Alloggi, energia in certe ore, risorse naturali e attenzione umana possono restare scarsi. Fonti The employment effects of a guaranteed income · 2024 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019 Energy and AI · 2025"
        ],
        [
          "domanda",
          "Domanda aperta Quale combinazione di redditi e proprietà manterrebbe accessibili i beni essenziali? Concetti correlati Il futuro del lavoro Il significato dell’essere umano"
        ]
      ]
    },
    {
      "numero": 9,
      "titolo": "Potere e società",
      "sintesi": "La capacità tecnica cambia chi decide, chi può contestare e chi resta escluso.",
      "pagina": "pages/societa.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Interdipendenza e concentrazione La sovranità tecnologica comprende competenze, standard, capacità di audit e alternative di fornitura. Se chip, cloud o distribuzione sono concentrati, il costo di cambiare fornitore può crescere. La competizione internazionale può accelerare gli investimenti e creare incentivi a condividere con ritardo prove di sicurezza. L’accesso dipende da infrastruttura digitale, prezzi, lingua e disponibilità di dati pertinenti. Standard interoperabili possono migliorare la sostituibilità. In applicazioni sensibili, accessibilità e qualità devono essere misurate per gruppi e contesti rappresentativi. Fonti AI Index Report 2026 · 2026 Recommendation on the Ethics of Artificial Intelligence · 2021 AI Risk Management Framework · 2023"
        ],
        [
          "lettura-2",
          "Approfondimento Governare la delega Apri la spiegazione tecnica La generazione a basso costo può facilitare disinformazione e sorveglianza su scala. Raccolta minima, registri di accesso, contestazione delle decisioni e verifiche periodiche sono strumenti di governo distinti. Delegare sistematicamente un giudizio può ridurre pratica e capacità di individuare errori. L’autoregolazione può adeguare rapidamente le procedure, ma dipende dagli incentivi. Regole vincolanti e audit indipendenti possono rendere verificabili obblighi e ricorsi, con costi di conformità. Il regolamento UE classifica pratiche e applicazioni secondo disposizioni e categorie di rischio. La raccomandazione UNESCO offre principi di più ampia portata. Fonti Regolamento (UE) 2024/1689 · 2024 Recommendation on the Ethics of Artificial Intelligence · 2021 AI Risk Management Framework · 2023 International AI Safety Report 2026 · 2026"
        ],
        [
          "diritti",
          "AI Act e Costituzione italiana Due candidati hanno le stesse competenze. Un programma scarta il primo perché nel suo curriculum c’è una pausa di due anni per motivi familiari. Chi può accorgersi dell’errore e correggerlo? Come si valuta il rischio in Europa? Il regolamento europeo 2024/1689 distingue gli usi dell’IA in base al rischio. L’articolo 5 vieta alcune pratiche, tra cui, salvo eccezioni mediche o di sicurezza, l’uso di sistemi per inferire le emozioni a scuola o sul lavoro. L’articolo 50 prevede obblighi di trasparenza, per esempio per i chatbot quando la natura artificiale dell’interlocutore non è già evidente. Un sistema che seleziona i candidati e incide sull’esito della selezione rientra normalmente tra quelli ad alto rischio (art. 6 e allegato III, punto 4). Fra le misure previste figurano la qualità dei dati e la sorveglianza umana (artt. 10 e 14). Chi controlla deve poter ignorare o ribaltare la decisione. Il regolamento prevede un’applicazione graduale delle disposizioni (art. 113). Tre domande dalla Costituzione Articolo 3 · Il criterio è equo? L’uguaglianza e la pari dignità sociale invitano a chiedersi se penalizzare le pause di carriera crei uno svantaggio per chi si occupa dei familiari. Prova a confrontare due curriculum che differiscono solo per quella pausa. Articoli 4 e 35 · Chi può lavorare e formarsi? La Repubblica riconosce il diritto al lavoro e cura la formazione dei lavoratori. Se cambiano le mansioni, quali opportunità di aggiornamento offre l’azienda a chi rischia di restare escluso? Articolo 41 · Quali limiti ha l’impresa? La libertà di iniziativa economica incontra limiti nella tutela della dignità, della libertà e della sicurezza. Risparmiare tempo nella selezione giustifica uno scarto automatico senza riesame? In classe · Dividetevi fra candidati e selezionatori. Concordate una procedura per chiedere il riesame e decidete quali dati servono per controllare se funziona. AI Act · EUR-Lex Costituzione · Senato"
        ],
        [
          "domanda",
          "Domanda aperta Quali decisioni dovrebbero sempre avere una procedura di ricorso comprensibile? Concetti correlati AI Safety L’infrastruttura invisibile"
        ]
      ]
    },
    {
      "numero": 10,
      "titolo": "AI Safety",
      "sintesi": "Misurare, limitare e correggere sistemi che sbagliano in modi nuovi.",
      "pagina": "pages/ai-safety.html",
      "immagine": "assets/images/shield.svg",
      "sezioni": [
        [
          "lettura-1",
          "Evidenza scientifica Affidabilità e supervisione La robustezza misura la tenuta sotto variazioni pertinenti. L’interpretabilità cerca elementi comprensibili o interventi che chiariscano il comportamento. La controllabilità richiede limiti verificabili, supervisione, interruzione e possibilità di riprendere il servizio con conseguenze prevedibili. In addestramento un agente può ottimizzare una ricompensa proxy ottenendo un risultato indesiderato, fenomeno chiamato reward hacking. Nella goal misgeneralization la capacità operativa si conserva fuori distribuzione, mentre il comportamento segue uno scopo diverso da quello previsto. Ci sono esempi sperimentali in ambienti controllati. Fonti AI Risk Management Framework · 2023 Goal Misgeneralization in Deep Reinforcement Learning · 2022"
        ],
        [
          "lettura-2",
          "Questione irrisolta Dalla prova alla prevenzione L’allineamento riguarda la coerenza del comportamento con intenzioni e vincoli umani. La corrigibilità riguarda l’accettazione pratica di aggiornamenti, correzioni o arresto. Un supervisore efficace ha tempo, informazioni e autorità per cambiare l’esito di una decisione. Errori fattuali, bias e uso improprio sono già osservati in contesti specifici. La correlazione degli errori in molti servizi dipendenti dallo stesso modello è un rischio emergente. La perdita di controllo di sistemi futuri altamente autonomi è uno scenario ipotetico. Valutazione prima dell’uso, permessi minimi, rollout graduale, monitoraggio, fallback e analisi degli incidenti riducono diverse classi di rischio. Fonti AI Risk Management Framework · 2023 International AI Safety Report 2026 · 2026 Regolamento (UE) 2024/1689 · 2024"
        ],
        [
          "domanda",
          "Domanda aperta Quale prova useresti per stabilire che un supervisore può intervenire in tempo? Concetti correlati Oltre gli LLM: AGI e ASI Potere e società"
        ]
      ]
    },
    {
      "numero": 11,
      "titolo": "Una macchina può essere cosciente?",
      "sintesi": "Il comportamento è osservabile. L’esperienza soggettiva pone un problema diverso.",
      "pagina": "pages/coscienza.html",
      "immagine": "assets/images/mind.svg",
      "sezioni": [
        [
          "lettura-1",
          "Questione irrisolta Esperienza, intenzione, identità La coscienza fenomenica riguarda come si prova un’esperienza. Intenzionalità significa essere diretti verso qualcosa. Identità e libero arbitrio pongono problemi distinti di continuità personale e agency. Espressioni linguistiche di emozione sono osservabili, mentre la presenza di un vissuto richiede un’altra inferenza. Il test proposto da Turing riguarda il comportamento conversazionale. La stanza cinese di Searle chiede se la manipolazione di simboli secondo regole basti per la comprensione. La replica del sistema attribuisce l’eventuale comprensione all’insieme organizzato. Il disaccordo riguarda il criterio e l’unità di analisi. Fonti Computing Machinery and Intelligence · 1950 Minds, brains, and programs · 1980 Consciousness in Artificial Intelligence · 2023"
        ],
        [
          "lettura-2",
          "Approfondimento Teorie che fanno richieste diverse Apri la spiegazione tecnica Il funzionalismo identifica stati mentali attraverso il loro ruolo causale. Il materialismo colloca i fenomeni mentali nel mondo fisico e comprende tesi differenti su quali strutture siano necessarie. Le teorie del Global Workspace propongono che certi contenuti accedano a uno spazio di lavoro condiviso. Integrated Information Theory lega la coscienza alla struttura causale intrinseca della dinamica di un sistema. Indicatori computazionali possono aiutare a formulare ipotesi condizionate a una teoria. Il comportamento di un modello linguistico attuale, preso isolatamente, offre evidenza insufficiente per attribuirgli esperienza soggettiva. Fonti Consciousness in Artificial Intelligence · 2023 Minds, brains, and programs · 1980"
        ],
        [
          "esperimenti",
          "Un esperimento mentale Immagina due sistemi indistinguibili in una conversazione. Il primo recupera tutte le sue risposte da una tabella. Il secondo le calcola a partire dai propri stati interni. Se giudichi il comportamento, entrambi superano la stessa prova descritta. Se conta l’organizzazione causale, chiediti quali osservazioni potrebbero rivelare una differenza. Quali indizi considereresti pertinenti per valutare l’esperienza soggettiva?"
        ],
        [
          "domanda",
          "Domanda aperta Che osservazione ti farebbe rivedere la tua risposta sulla coscienza artificiale? Concetti correlati Intelligenza umana e artificiale Il significato dell’essere umano"
        ]
      ]
    },
    {
      "numero": 12,
      "titolo": "Il significato dell’essere umano",
      "sintesi": "Identità, libertà e dignità quando il lavoro diventa meno centrale.",
      "pagina": "pages/umanita.html",
      "immagine": "assets/images/human.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Valore, relazioni e possibilità Un ruolo lavorativo può offrire reddito, identità, amicizie e ritmo quotidiano. Educazione, cura, sport, arte e partecipazione politica sono altre fonti di realizzazione. Un cambiamento delle tecnologie può alterare la distribuzione delle opportunità di coltivarle. La dignità della persona è un principio etico indipendente dalla produttività. L’autonomia richiede possibilità effettive di comprendere, scegliere, contestare e cambiare direzione. La disponibilità di strumenti può ampliare queste possibilità oppure ridurle attraverso dipendenza e obblighi impliciti. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
        ],
        [
          "lettura-2",
          "Prospettive Creatività e merito Un musicista può usare strumenti per iterare su una composizione. Il pubblico può apprezzare insieme l’opera, le scelte di chi l’ha realizzata e il contesto culturale. Nello sport, una prestazione ha senso dentro regole condivise e una storia di pratica. Efficienza, significato e riconoscimento seguono criteri differenti. Una scuola può assegnare valutazioni distinte al prodotto finale, al processo verificabile e alla capacità di esporre il ragionamento. Questo preserva spazio per esercizio, motivazione e responsabilità quando gli strumenti riducono il costo della risposta. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
        ],
        [
          "domanda",
          "Domanda aperta Se una macchina producesse opere più apprezzate, che cosa vorresti comunque imparare a fare? Concetti correlati Un’economia senza lavoro? Conclusioni e dibattito"
        ]
      ]
    },
    {
      "numero": 13,
      "titolo": "Scenari futuri",
      "sintesi": "Trenta ipotesi per esplorare come capacità, accesso e istituzioni potrebbero cambiare nel tempo.",
      "pagina": "pages/futuro.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Scenario ipotetico Come leggere gli scenari Un anno definisce l’orizzonte di osservazione. Ogni scenario combina assunzioni esplicite su capacità tecniche, accesso alle risorse, adozione e risposta delle istituzioni. Le cinque famiglie possono coesistere in luoghi e settori diversi. Confronta i segnali anticipatori con le condizioni di invalidazione. Se un presupposto cambia, rivaluta anche le conseguenze. Gli scenari sono ipotesi redazionali prive di probabilità assegnate. Fonti Energy and AI · 2025 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 International AI Safety Report 2026 · 2026"
        ],
        [
          "scenari",
          "Trenta scenari futuri Apri un orizzonte temporale per confrontare cinque esiti possibili. Ogni scenario descrive un’ipotesi e le condizioni che la renderebbero plausibile. 2030 Progresso rallentato I sistemi migliorano nel testo ma conservano alti costi di verifica. Investimenti formativi concentrati su pochi flussi ad alto valore. Opportunità Controllo graduale dei cambiamenti. Rischi Dipendenza da sistemi legacy e rallentamento dell’accesso. Segnali anticipatori Metriche di affidabilità stagnanti fuori distribuzione. Cooperazione uomo-macchina Team di supporto misurano qualità e tempo con persone responsabili. Si consolidano ruoli dedicati al controllo dei suggerimenti. Opportunità Espansione dell’accesso a servizi e formazione. Rischi Lavoro di verifica invisibile o distribuito in modo diseguale. Segnali anticipatori Adozione con audit e metriche di qualità pubbliche. Automazione accelerata Flussi documentali ripetitivi diventano economicamente automatizzabili. Le mansioni amministrative di ingresso cambiano più rapidamente. Opportunità Prezzi inferiori e nuovi servizi. Rischi Competenza operativa concentrata e transizioni salariali difficili. Segnali anticipatori Processi completi integrati e tempi di supervisione in calo. Concentrazione del potere Broker di modelli e cloud inglobano i canali di vendita. Le piccole imprese hanno meno potere contrattuale sugli strumenti. Opportunità Economia di scala e investimenti in infrastrutture. Rischi Possibilità limitate di ricorso e di cambio fornitore. Segnali anticipatori Licenze esclusive, incompatibilità e aumento dei costi di passaggio. Trasformazione radicale Progressi rapidi combinano agenti efficaci con integrazione industriale. La protezione sociale affronta shock circoscritti prima di adeguarsi. Opportunità Più tempo disponibile e accesso a servizi di base. Rischi Dipendenze sistemiche, esclusione e concentrazione della proprietà. Segnali anticipatori Progressi esterni e replicabili in autonomia di lungo periodo e robotica. 2035 Progresso rallentato La fragilità fuori distribuzione blocca l’estensione della guida assistita. Il capitale resta concentrato in automazioni fisiche delimitate. Opportunità Controllo graduale dei cambiamenti. Rischi Dipendenza da sistemi legacy e rallentamento dell’accesso. Segnali anticipatori Metriche di affidabilità stagnanti fuori distribuzione. Cooperazione uomo-macchina Scuole e aziende adottano tutor e assistenti con processi di verifica. Cresce la domanda di formazione sulla valutazione delle fonti. Opportunità Espansione dell’accesso a servizi e formazione. Rischi Lavoro di verifica invisibile o distribuito in modo diseguale. Segnali anticipatori Adozione con audit e metriche di qualità pubbliche. Automazione accelerata Automazioni documentali si collegano a pianificazione e inventario. I vantaggi della produttività dipendono dalla velocità del ricollocamento. Opportunità Prezzi inferiori e nuovi servizi. Rischi Competenza operativa concentrata e transizioni salariali difficili. Segnali anticipatori Processi completi integrati e tempi di supervisione in calo. Concentrazione del potere Vincoli di calcolo e licenze rendono difficile il passaggio a un secondo fornitore. Il potere negoziale si sposta verso operatori integrati. Opportunità Economia di scala e investimenti in infrastrutture. Rischi Possibilità limitate di ricorso e di cambio fornitore. Segnali anticipatori Licenze esclusive, incompatibilità e aumento dei costi di passaggio. Trasformazione radicale Sistemi di ricerca e robotica riducono i tempi di prototipazione. Formazione professionale e ammortizzatori devono adeguarsi più spesso. Opportunità Più tempo disponibile e accesso a servizi di base. Rischi Dipendenze sistemiche, esclusione e concentrazione della proprietà. Segnali anticipatori Progressi esterni e replicabili in autonomia di lungo periodo e robotica. 2040 Progresso rallentato Reti elettriche e nuovi impianti richiedono tempi superiori alla domanda. Molte amministrazioni conservano strumenti locali e sistemi più piccoli. Opportunità Controllo graduale dei cambiamenti. Rischi Dipendenza da sistemi legacy e rallentamento dell’accesso. Segnali anticipatori Metriche di affidabilità stagnanti fuori distribuzione. Cooperazione uomo-macchina Standard di acquisto rendono verificabile la supervisione nei servizi. Le organizzazioni con competenze di audit ottengono maggiore autonomia. Opportunità Espansione dell’accesso a servizi e formazione. Rischi Lavoro di verifica invisibile o distribuito in modo diseguale. Segnali anticipatori Adozione con audit e metriche di qualità pubbliche. Automazione accelerata Macchine affidabili operano in linee rinnovate a velocità crescente. La produzione aumenta anche se le ore medie per unità diminuiscono. Opportunità Prezzi inferiori e nuovi servizi. Rischi Competenza operativa concentrata e transizioni salariali difficili. Segnali anticipatori Processi completi integrati e tempi di supervisione in calo. Concentrazione del potere L’accesso alla rete elettrica favorisce piattaforme già capitalizzate. Si amplia il divario tra regioni in capacità di ospitare modelli. Opportunità Economia di scala e investimenti in infrastrutture. Rischi Possibilità limitate di ricorso e di cambio fornitore. Segnali anticipatori Licenze esclusive, incompatibilità e aumento dei costi di passaggio. Trasformazione radicale Ricerca automatizzata e diffusione fisica avanzano insieme. Cambia la domanda di competenze legate alla filiera dei beni essenziali. Opportunità Più tempo disponibile e accesso a servizi di base. Rischi Dipendenze sistemiche, esclusione e concentrazione della proprietà. Segnali anticipatori Progressi esterni e replicabili in autonomia di lungo periodo e robotica. 2050 Progresso rallentato Mantenere flotte eterogenee costa più del previsto. Il lavoro di riparazione e coordinamento mantiene un ruolo ampio. Opportunità Controllo graduale dei cambiamenti. Rischi Dipendenza da sistemi legacy e rallentamento dell’accesso. Segnali anticipatori Metriche di affidabilità stagnanti fuori distribuzione. Cooperazione uomo-macchina Cura assistita e automazione logistica lasciano più tempo alle relazioni. Contratti e turni decidono se il risparmio diventa tempo libero. Opportunità Espansione dell’accesso a servizi e formazione. Rischi Lavoro di verifica invisibile o distribuito in modo diseguale. Segnali anticipatori Adozione con audit e metriche di qualità pubbliche. Automazione accelerata Molti processi standard si svolgono con supervisione umana intermittente. La produttività può crescere più rapidamente dei salari mediani. Opportunità Prezzi inferiori e nuovi servizi. Rischi Competenza operativa concentrata e transizioni salariali difficili. Segnali anticipatori Processi completi integrati e tempi di supervisione in calo. Concentrazione del potere Pochi operatori controllano piattaforme di servizi urbani e credito. Le regole di accesso diventano centrali per l’inclusione. Opportunità Economia di scala e investimenti in infrastrutture. Rischi Possibilità limitate di ricorso e di cambio fornitore. Segnali anticipatori Licenze esclusive, incompatibilità e aumento dei costi di passaggio. Trasformazione radicale Aumenta la produzione per ora anche nei beni fisici standard. Trasferimenti, proprietà diffusa e fiscalità determinano la domanda. Opportunità Più tempo disponibile e accesso a servizi di base. Rischi Dipendenze sistemiche, esclusione e concentrazione della proprietà. Segnali anticipatori Progressi esterni e replicabili in autonomia di lungo periodo e robotica. 2075 Progresso rallentato I costi di approvvigionamento limitano il rinnovo delle infrastrutture. L’innovazione favorisce tecnologie riparabili e a basso consumo. Opportunità Controllo graduale dei cambiamenti. Rischi Dipendenza da sistemi legacy e rallentamento dell’accesso. Segnali anticipatori Metriche di affidabilità stagnanti fuori distribuzione. Cooperazione uomo-macchina Istituzioni della formazione si adattano lungo tutta la vita. Cambi di percorso diventano più accessibili se sostenuti dal reddito. Opportunità Espansione dell’accesso a servizi e formazione. Rischi Lavoro di verifica invisibile o distribuito in modo diseguale. Segnali anticipatori Adozione con audit e metriche di qualità pubbliche. Automazione accelerata Tecnologie standard mature riducono la necessità di lavoro in molti settori. La contrattazione si concentra su accesso alla rendita e riduzione dell’orario. Opportunità Prezzi inferiori e nuovi servizi. Rischi Competenza operativa concentrata e transizioni salariali difficili. Segnali anticipatori Processi completi integrati e tempi di supervisione in calo. Concentrazione del potere Il controllo dei servizi essenziali resta stabilmente concentrato. Il diritto al ricorso influenza la capacità di cambiare occupazione e luogo. Opportunità Economia di scala e investimenti in infrastrutture. Rischi Possibilità limitate di ricorso e di cambio fornitore. Segnali anticipatori Licenze esclusive, incompatibilità e aumento dei costi di passaggio. Trasformazione radicale Beni standard diventano economici mentre terra e attenzione restano scarse. Si ridefiniscono i criteri con cui si condividono risorse e tempo. Opportunità Più tempo disponibile e accesso a servizi di base. Rischi Dipendenze sistemiche, esclusione e concentrazione della proprietà. Segnali anticipatori Progressi esterni e replicabili in autonomia di lungo periodo e robotica. 2100 Progresso rallentato Successioni di crisi e vincoli materiali favoriscono tecnologia circoscritta. Le competenze locali restano decisive per resilienza e autonomia. Opportunità Controllo graduale dei cambiamenti. Rischi Dipendenza da sistemi legacy e rallentamento dell’accesso. Segnali anticipatori Metriche di affidabilità stagnanti fuori distribuzione. Cooperazione uomo-macchina Reti di controllo pubblico sostengono la cooperazione tra comunità diverse. Cittadini, tecnici e istituzioni condividono la verifica dei sistemi. Opportunità Espansione dell’accesso a servizi e formazione. Rischi Lavoro di verifica invisibile o distribuito in modo diseguale. Segnali anticipatori Adozione con audit e metriche di qualità pubbliche. Automazione accelerata Gran parte della produzione codificabile richiede poche ore umane. Ruoli remunerati sopravvivono dove giudizio e presenza hanno valore sociale. Opportunità Prezzi inferiori e nuovi servizi. Rischi Competenza operativa concentrata e transizioni salariali difficili. Segnali anticipatori Processi completi integrati e tempi di supervisione in calo. Concentrazione del potere Controllo delle infrastrutture e controllo politico si rafforzano reciprocamente. Cambiare sistema richiede capacità di coordinamento tra molte giurisdizioni. Opportunità Economia di scala e investimenti in infrastrutture. Rischi Possibilità limitate di ricorso e di cambio fornitore. Segnali anticipatori Licenze esclusive, incompatibilità e aumento dei costi di passaggio. Trasformazione radicale Nuove capacità rendono possibile organizzare molti servizi fuori dal mercato del lavoro. L’accesso può ampliarsi oppure diventare dipendente da pochi proprietari. Opportunità Più tempo disponibile e accesso a servizi di base. Rischi Dipendenze sistemiche, esclusione e concentrazione della proprietà. Segnali anticipatori Progressi esterni e replicabili in autonomia di lungo periodo e robotica."
        ],
        [
          "domanda",
          "Domanda aperta Quale indicatore ti farebbe cambiare scenario? Concetti correlati Oltre gli LLM: AGI e ASI Un’economia senza lavoro? Prepararsi al futuro"
        ]
      ]
    },
    {
      "numero": 14,
      "titolo": "Prepararsi al futuro",
      "sintesi": "Scegli percorsi che insegnino a comprendere, costruire e verificare.",
      "pagina": "pages/competenze.html",
      "immagine": "assets/images/robot.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Fondamenti trasferibili Programmazione, algoritmi, probabilità, algebra lineare, sistemi, scrittura tecnica e verifica sperimentale combinano rigore e trasferibilità. Un progetto dimostrabile mostra risultati, vincoli e fallimenti. Confrontare un sistema con un riferimento semplice aiuta a capire il contributo effettivo di ciascuna scelta. Per valutare un corso, esamina prerequisiti, laboratori, opportunità di tirocinio e ruoli dei laureati. L’esposizione all’automazione dipende dalle attività svolte. Una preparazione robusta bilancia strumenti in evoluzione e principi applicabili a contesti differenti. Fonti Computer Science Curricula 2023 · 2024 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "percorsi",
          "Matrice qualitativa Confronta dieci percorsi Percorso Fondamenti Competenze trasferibili Sbocchi Compiti esposti Informatica Algoritmi, linguaggi, teoria e sistemi Debugging e formalizzazione Sviluppo, dati, ricerca Bozze e codice ripetitivo Ingegneria informatica Reti, controllo, architetture e software Integrazione hardware/software Sistemi embedded e infrastrutture Modelli standard e diagnostica preliminare Artificial Intelligence Ricerca, pianificazione, apprendimento Valutazione e modellazione Progettazione di sistemi intelligenti Prototipazione e generazione di test Machine Learning Statistica, ottimizzazione e modelli Disegno sperimentale Ingegneria ML e ricerca Tuning standard e pipeline semplici Cybersecurity Reti, sicurezza di sistema e gestione incidenti Analisi difensiva e gestione del rischio SOC, governance e sicurezza applicativa Triage e classificazione di eventi Data Science Statistica, inferenza e qualità dei dati Interpretazione e comunicazione Analisi e sperimentazione Report e trasformazioni ricorrenti Robotica Controlli, percezione e meccanica Integrazione e verifica fisica Automazione e robot mobili Simulazione e supporto alla progettazione Ingegneria elettronica Circuiti, segnali, semiconduttori Misura, verifica e affidabilità Chip, sensori e dispositivi Bozze di layout e ricerca parametri Cloud computing Sistemi distribuiti, reti e osservabilità Affidabilità e controllo delle risorse Platform engineering e SRE Infrastruttura ripetitiva e analisi dei log AI Safety Valutazione, supervisione, robustezza e governance Gestione di evidenze e limiti Ricerca, audit e valutazioni Preparazione di casi e triage dei risultati"
        ],
        [
          "domanda",
          "Domanda aperta Quale progetto ti permetterebbe di dimostrare un risultato e i suoi limiti? Concetti correlati Il futuro del lavoro Fondamenti dell’intelligenza artificiale"
        ]
      ]
    },
    {
      "numero": 15,
      "titolo": "Biblioteca",
      "sintesi": "Pubblicazioni, rapporti, documentazione tecnica e lessico dell’intelligenza artificiale.",
      "pagina": "pages/fonti.html",
      "immagine": "assets/images/transformer.svg",
      "sezioni": [
        [
          "lettura-1",
          "Metodologia Come valutiamo le fonti Articoli e lavori di conferenza sostengono descrizioni tecniche. Rapporti istituzionali contestualizzano trend e regole. Preprint e working paper sono identificati come tali. Le evidenze riportate vicino al testo hanno un perimetro di applicazione. Esempi e simulazioni usano parametri dichiarati e ipotetici. Per ogni fonte consulta titolo, autori, ente, anno e tipologia. Per i risultati sperimentali chiediti quale compito, popolazione, periodo e gruppo di confronto siano stati studiati. Per un rapporto considera modelli, margini d’incertezza e disponibilità dei dati. Fonti AI Risk Management Framework · 2023 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Index Report 2026 · 2026"
        ],
        [
          "bibliografia",
          "Fonti originali Bibliografia Articolo Computing Machinery and Intelligence Alan Turing · Mind · 1950 Accesso automatico non confermato Documento storico A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence John McCarthy, Marvin Minsky, Nathaniel Rochester, Claude Shannon · Stanford archive · 1955 Accesso verificato il 9 dicembre 2026 Review Deep learning Yann LeCun, Yoshua Bengio, Geoffrey Hinton · Nature · 2015 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Attention Is All You Need Ashish Vaswani et al. · NeurIPS · 2017 Accesso verificato il 9 dicembre 2026 Preprint Scaling Laws for Neural Language Models Jared Kaplan et al. · OpenAI · 2020 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Training language models to follow instructions with human feedback Long Ouyang et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks Patrick Lewis et al. · NeurIPS · 2020 Accesso verificato il 9 dicembre 2026 Articolo Switch Transformers William Fedus, Barret Zoph, Noam Shazeer · JMLR · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Are Emergent Abilities of Large Language Models a Mirage? Rylan Schaeffer, Brando Miranda, Sanmi Koyejo · NeurIPS · 2023 Accesso verificato il 9 dicembre 2026 Rapporto istituzionale Energy and AI International Energy Agency · IEA · 2025 Accesso verificato il 9 dicembre 2026 Rapporto AI Index Report 2026 AI Index Steering Committee · Stanford HAI · 2026 Accesso verificato il 9 dicembre 2026 Working paper Generative AI and Jobs: A Refined Global Index of Occupational Exposure Paweł Gmyrek et al. · ILO · 2025 Accesso verificato il 9 dicembre 2026 Working paper Generative AI at Work Erik Brynjolfsson, Danielle Li, Lindsey Raymond · NBER · 2023 Accesso automatico non confermato Articolo Automation and New Tasks: How Technology Displaces and Reinstates Labor Daron Acemoglu, Pascual Restrepo · Journal of Economic Perspectives · 2019 Accesso verificato il 9 dicembre 2026 Working paper The employment effects of a guaranteed income Eva Vivalt et al. · NBER · 2024 Accesso automatico non confermato Framework AI Risk Management Framework NIST · NIST · 2023 Accesso verificato il 9 dicembre 2026 Rapporto internazionale International AI Safety Report 2026 International AI Safety Report · International AI Safety Report · 2026 Accesso verificato il 9 dicembre 2026 Fonte normativa Regolamento (UE) 2024/1689 Parlamento europeo e Consiglio · EUR-Lex · 2024 Accesso automatico non confermato Contributo a conferenza Goal Misgeneralization in Deep Reinforcement Learning Langosco et al. · ICML · 2022 Accesso verificato il 9 dicembre 2026 Preprint Consciousness in Artificial Intelligence Patrick Butlin et al. · Gruppo interdisciplinare · 2023 Accesso verificato il 9 dicembre 2026 Articolo Minds, brains, and programs John Searle · Behavioral and Brain Sciences · 1980 Accesso verificato il 9 dicembre 2026 Raccomandazione Recommendation on the Ethics of Artificial Intelligence UNESCO · UNESCO · 2021 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Scaling LLM Test-Time Compute Optimally Charlie Snell et al. · ICLR · 2025 Accesso verificato il 9 dicembre 2026 Preprint Levels of AGI: Operationalizing Progress on the Path to AGI Meredith Ringel Morris et al. · Google DeepMind · 2023 Accesso verificato il 9 dicembre 2026 Contributo a conferenza World Models David Ha, Jürgen Schmidhuber · NeurIPS · 2018 Accesso verificato il 9 dicembre 2026 Documentazione ufficiale Using custom workflows with GitHub Pages GitHub · GitHub Docs Accesso verificato il 9 dicembre 2026 Manuale Reinforcement Learning: An Introduction Richard Sutton, Andrew Barto · MIT Press · 2018 Accesso verificato il 9 dicembre 2026 Preprint Distilling the Knowledge in a Neural Network Geoffrey Hinton, Oriol Vinyals, Jeff Dean · Google · 2015 Accesso verificato il 9 dicembre 2026 Contributo a conferenza LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale Tim Dettmers et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Learning Transferable Visual Models From Natural Language Supervision Alec Radford et al. · ICML · 2021 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Training Compute-Optimal Large Language Models Jordan Hoffmann et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Toolformer: Language Models Can Teach Themselves to Use Tools Timo Schick et al. · NeurIPS · 2023 Accesso verificato il 9 dicembre 2026 Linee guida curriculari Computer Science Curricula 2023 ACM, IEEE Computer Society, AAAI · ACM · 2024 Accesso verificato il 9 dicembre 2026"
        ],
        [
          "glossario",
          "Lessico Glossario AGI Sistema generale definito secondo copertura e prestazioni su più compiti; non esiste una soglia condivisa. Alignment Relazione fra comportamento del sistema e intenzioni, valori o vincoli specificati. Backpropagation Calcolo dei gradienti attraverso gli strati con la regola della catena. Bias Parametro additivo di un’unità; nelle valutazioni il termine può indicare distorsione sistematica. Calibrazione Corrispondenza fra confidenza stimata e accuratezza osservata. Context window Numero di token che possono essere considerati in una richiesta. Distillazione Addestramento di un modello sui segnali di un modello insegnante. Domanda aggregata Spesa complessiva per beni e servizi a date condizioni economiche. Embedding Rappresentazione vettoriale appresa di un token o altro elemento. Esposizione occupazionale Compatibilità potenziale fra capacità tecnologiche e compiti di una professione. Generalizzazione Capacità di mantenere prestazioni su esempi diversi da quelli di addestramento. Inferenza Esecuzione di un modello per produrre una previsione o una risposta. Logit Punteggio non normalizzato convertibile in probabilità tramite softmax. Open-weight Distribuzione dei pesi di un modello secondo una licenza specifica. Overfitting Adattamento eccessivo ai dati di training a scapito del trasferimento. Quantizzazione Uso di rappresentazioni numeriche a precisione ridotta. RAG Generazione che usa documenti recuperati dinamicamente. RLHF Apprendimento per rinforzo con segnali derivati da feedback umano. Self-attention Combinazione ponderata di vettori nella stessa sequenza. Token Unità discreta con cui un tokenizer rappresenta una parte dell’input. World model Modello predittivo degli stati e delle dinamiche di un ambiente."
        ],
        [
          "domanda",
          "Domanda aperta Quale conclusione cambierebbe se lo studio fosse replicato in un altro contesto? Concetti correlati Fondamenti dell’intelligenza artificiale AI Safety"
        ]
      ]
    },
    {
      "numero": 16,
      "titolo": "Conclusioni e dibattito",
      "sintesi": "Le risposte più importanti dipendono da scelte verificabili, non soltanto da capacità tecniche.",
      "pagina": "pages/conclusioni.html",
      "immagine": "assets/images/human.svg",
      "sezioni": [
        [
          "lettura-1",
          "Prospettive Tre prospettive sul cambiamento L’accelerazione mette a fuoco i miglioramenti misurati e i possibili cicli di ricerca assistita. Lo scetticismo chiede quali test distinguano competenza generale, variazione della metrica e trasferimento. L’analisi sistemica studia chi controlla le infrastrutture, sostiene i costi e incassa i benefici. Usa le domande finali per confrontare queste prospettive e formulare una posizione che potresti rivedere alla luce di nuove evidenze. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 Are Emergent Abilities of Large Language Models a Mirage? · 2023 International AI Safety Report 2026 · 2026 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "dibattito",
          "Tre domande per il dibattito Confronta le tue risposte con le prospettive del capitolo e chiediti quale evidenza potrebbe cambiare la tua posizione. Quale risultato ti convincerebbe che un sistema si adatta a compiti nuovi? Dove investiresti prima, nella ricerca, nella verifica indipendente o nella formazione? Come andrebbero distribuiti i vantaggi e i costi della transizione?"
        ],
        [
          "quiz",
          "Quiz finale Sei domande, un punto per ogni risposta corretta. Dopo ogni scelta scoprirai il perché. Il punteggio resta in questa pagina. Attiva JavaScript per iniziare il quiz."
        ],
        [
          "domanda",
          "Domanda aperta Quali evidenze potrebbero farti cambiare idea sul futuro dell’intelligenza? Concetti correlati Scenari futuri Biblioteca"
        ]
      ]
    }
  ],
  "termini": {
    "AGI": "Sistema generale definito secondo copertura e prestazioni su più compiti; non esiste una soglia condivisa.",
    "Alignment": "Relazione fra comportamento del sistema e intenzioni, valori o vincoli specificati.",
    "Backpropagation": "Calcolo dei gradienti attraverso gli strati con la regola della catena.",
    "Bias": "Parametro additivo di un’unità; nelle valutazioni il termine può indicare distorsione sistematica.",
    "Calibrazione": "Corrispondenza fra confidenza stimata e accuratezza osservata.",
    "Context window": "Numero di token che possono essere considerati in una richiesta.",
    "Distillazione": "Addestramento di un modello sui segnali di un modello insegnante.",
    "Domanda aggregata": "Spesa complessiva per beni e servizi a date condizioni economiche.",
    "Embedding": "Rappresentazione vettoriale appresa di un token o altro elemento.",
    "Esposizione occupazionale": "Compatibilità potenziale fra capacità tecnologiche e compiti di una professione.",
    "Generalizzazione": "Capacità di mantenere prestazioni su esempi diversi da quelli di addestramento.",
    "Inferenza": "Esecuzione di un modello per produrre una previsione o una risposta.",
    "Logit": "Punteggio non normalizzato convertibile in probabilità tramite softmax.",
    "Open-weight": "Distribuzione dei pesi di un modello secondo una licenza specifica.",
    "Overfitting": "Adattamento eccessivo ai dati di training a scapito del trasferimento.",
    "Quantizzazione": "Uso di rappresentazioni numeriche a precisione ridotta.",
    "RAG": "Generazione che usa documenti recuperati dinamicamente.",
    "RLHF": "Apprendimento per rinforzo con segnali derivati da feedback umano.",
    "Self-attention": "Combinazione ponderata di vettori nella stessa sequenza.",
    "Token": "Unità discreta con cui un tokenizer rappresenta una parte dell’input.",
    "World model": "Modello predittivo degli stati e delle dinamiche di un ambiente."
  }
};
