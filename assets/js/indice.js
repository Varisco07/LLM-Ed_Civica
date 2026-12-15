// Generato da strumenti/indice.py
const atlante = {
  "capitoli": [
    {
      "numero": 2,
      "titolo": "Fondamenti dell’intelligenza artificiale",
      "sintesi": "Come fa un filtro antispam a riconoscere un messaggio sospetto che non ha mai visto?",
      "pagina": "pages/fondamenti.html",
      "immagine": "assets/images/neural.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Come impara una macchina? Un filtro può bloccare tutte le mail che contengono la parola “gratis”. Così, però, rischia di scartare anche l’invito a un corso gratuito. Con il machine learning possiamo partire da esempi di messaggi già classificati. Scegliamo un modello e un criterio per misurare gli errori. Durante l’addestramento, un algoritmo regola i parametri del modello, che può così imparare a combinare indizi come il mittente, le parole e i link. Fonti Deep learning · 2015 Reinforcement Learning: An Introduction · 2018"
        ],
        [
          "lettura-2",
          "Le reti neurali Una rete neurale è formata da più strati di unità che elaborano numeri. Durante l’addestramento la rete confronta le proprie risposte con quelle attese e modifica i pesi, cioè i valori che regolano quanto conta ogni collegamento. Fonti Deep learning · 2015"
        ],
        [
          "lettura-3",
          "Come si verifica se ha imparato? Si prova il filtro su email che non ha mai visto. Se riconosce lo spam solo negli esempi già studiati, ha imparato troppo a memoria. Questo problema si chiama overfitting . Fonti Are Emergent Abilities of Large Language Models a Mirage? · 2023 Training Compute-Optimal Large Language Models · 2022"
        ],
        [
          "cronologia",
          "Cronologia Cronologia dell’IA 1950 · Il gioco dell’imitazione Alan Turing rende operativa una domanda sul comportamento intelligente. Fonti Computing Machinery and Intelligence · 1950 1956 · Dartmouth Un progetto estivo a Dartmouth contribuisce a consolidare il nome «intelligenza artificiale». Fonti A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence · 1955 2017 · Il Transformer L’attenzione diventa il meccanismo centrale di un’architettura per sequenze. Fonti Attention Is All You Need · 2017 2022 · Istruzioni e feedback L’addestramento con preferenze umane migliora la capacità di seguire istruzioni nelle valutazioni degli autori. Fonti Training language models to follow instructions with human feedback · 2022"
        ],
        [
          "domanda",
          "Domanda aperta Come metteresti alla prova il filtro con messaggi diversi da quelli usati per addestrarlo? Concetti correlati Dentro gli LLM Intelligenza umana e artificiale"
        ]
      ]
    },
    {
      "numero": 3,
      "titolo": "Dentro gli LLM",
      "sintesi": "Cosa succede tra il momento in cui premiamo Invio e la prima parola che compare sullo schermo?",
      "pagina": "pages/llm.html",
      "immagine": "assets/images/transformer.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come funziona un LLM? Un LLM è un modello linguistico di grandi dimensioni. Divide il testo in token , che possono essere parole o parti di una parola. Per scrivere una risposta, calcola quali token potrebbero venire dopo, ne sceglie uno e ripete il procedimento. Fonti Attention Is All You Need · 2017"
        ],
        [
          "lettura-2",
          "Perché serve il contesto? “Ho mangiato una pesca” e “Sono andato a pesca” usano la stessa parola con due significati diversi. Il meccanismo di attenzione del Transformer permette al modello di dare un peso diverso alle parole del contesto. Fonti Attention Is All You Need · 2017 Switch Transformers · 2022"
        ],
        [
          "lettura-3",
          "Come impara e perché sbaglia Durante l’addestramento il modello impara a prevedere il token successivo su grandi quantità di testo. Quando lo usiamo, può generare una frase convincente anche se contiene un errore. Per esempio, può inventare il titolo di un libro. Per questo conviene verificare le fonti che cita. Fonti Training language models to follow instructions with human feedback · 2022 Attention Is All You Need · 2017"
        ],
        [
          "flusso",
          "Dal testo alla risposta Domanda Divisione in token Analisi del contesto Generazione della risposta"
        ],
        [
          "domanda",
          "Domanda aperta Il chatbot cita un articolo che non conosci. Come controlli che esista e che dica davvero quello che sostiene il chatbot? Concetti correlati Fondamenti dell’intelligenza artificiale L’infrastruttura invisibile AI Safety"
        ]
      ]
    },
    {
      "numero": 4,
      "titolo": "Intelligenza umana e artificiale",
      "sintesi": "Se una persona e un chatbot danno la stessa risposta, come possiamo capire il ragionamento che c’è dietro?",
      "pagina": "pages/uomo-macchina.html",
      "immagine": "assets/images/mind.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Che cosa stiamo confrontando? Immagina di cambiare una sola condizione in un problema di matematica. Chi aveva imparato a memoria i passaggi potrebbe continuare a usare la formula di prima. Anche un modello può risolvere velocemente il problema originale e sbagliare la variante. Per confrontare i risultati dobbiamo specificare quali esempi, strumenti e tempi ha avuto a disposizione ciascuno. La distinzione operativa è fra comportamento osservabile, comprensione attribuita e coscienza. Una prova osservabile può verificare il trasferimento di una regola. Stabilire se un sistema possieda esperienza soggettiva richiede criteri ulteriori e rimane controverso. Fonti Computing Machinery and Intelligence · 1950 Consciousness in Artificial Intelligence · 2023 Levels of AGI: Operationalizing Progress on the Path to AGI · 2023"
        ],
        [
          "confronto",
          "Matrice qualitativa Confronto per capacità Ogni riga indica che cosa osservare e come circoscrivere il confronto. Capacità Persone Sistemi artificiali Confronto possibile Memoria Ricostruzione sensibile a contesto e significato. Pesi, contesto e memoria esterna hanno ruoli diversi. Separare richiamo, fedeltà e aggiornamento. Ragionamento Integra esperienza e obiettivi con euristiche. Può risolvere problemi formali con prestazioni variabili. Confrontare problemi nuovi e variazioni di formulazione. Apprendimento Continua tramite pratica, istruzione e feedback. Training, adattamento e apprendimento nel contesto operano diversamente. Misurare costo dei dati e persistenza. Creatività Dipende anche da esperienza, cultura e giudizio. Ricomposizione e generazione possono produrre esiti nuovi. Valutare originalità, utilità e provenienza. Velocità Dipende da pratica, attenzione e complessità. Calcolo parallelo veloce con vincoli di latenza e hardware. Separare latenza, throughput e correttezza."
        ],
        [
          "domanda",
          "Domanda aperta Come verificheresti se un compagno sa spiegare la soluzione di un esercizio? Faresti la stessa domanda a un chatbot? Concetti correlati Una macchina può essere cosciente? Prepararsi al futuro"
        ]
      ]
    },
    {
      "numero": 5,
      "titolo": "Oltre gli LLM: AGI e ASI",
      "sintesi": "Un programma può battere un campione di scacchi e trovarsi in difficoltà con un compito quotidiano. Quanto è generale la sua intelligenza?",
      "pagina": "pages/agi-asi.html",
      "immagine": "assets/images/robot.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Ampiezza, prestazioni e autonomia Un programma che gioca a scacchi è un esempio di IA specializzata (ANI). Per parlare di intelligenza artificiale generale (AGI) dovremmo stabilire quanti compiti diversi un sistema dovrebbe saper svolgere e a quale livello. Su questa soglia non c’è accordo. Con ASI si indica l’ipotesi di una superintelligenza capace di superare le persone in molti ambiti. In tutti e tre i casi resta una scelta umana decidere quali azioni autorizzare. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Scenario ipotetico L’IA può aiutare la ricerca? Un’IA può aiutare i ricercatori a progettare un esperimento. Se i risultati permettono di migliorare l’IA, questa potrebbe a sua volta accelerare le ricerche successive. È un’ipotesi che dipende dalla verifica dei risultati. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026 Energy and AI · 2025"
        ],
        [
          "domanda",
          "Domanda aperta Se un’IA sapesse progettare un esperimento, le affideresti anche la decisione di avviarlo? Concetti correlati AI Safety Scenari futuri"
        ]
      ]
    },
    {
      "numero": 6,
      "titolo": "L’infrastruttura invisibile",
      "sintesi": "Per rispondere a una domanda servono chip, reti ed energia. Anche il raffreddamento dei server ha un costo.",
      "pagina": "pages/infrastrutture.html",
      "immagine": "assets/images/datacenter.svg",
      "sezioni": [
        [
          "lettura-1",
          "I centri dati Le richieste inviate a un chatbot online arrivano a un centro dati, dove lavorano molti computer. Le GPU sono processori capaci di svolgere tanti calcoli in parallelo. I server consumano energia e producono calore. Alcuni sistemi di raffreddamento usano anche acqua. Fonti Energy and AI · 2025 AI Index Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Addestramento e inferenza Durante l’addestramento il modello impara dagli esempi. Quando usa ciò che ha imparato per rispondere a una richiesta, si parla di inferenza. Anche questa fase consuma energia, soprattutto se le richieste sono milioni. Fonti Attention Is All You Need · 2017 Training Compute-Optimal Large Language Models · 2022 LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale · 2022 AI Index Report 2026 · 2026"
        ],
        [
          "domanda",
          "Domanda aperta Due servizi costano uguale. Quali dati chiederesti per confrontare il loro impatto ambientale? Concetti correlati Dentro gli LLM Potere e società"
        ]
      ]
    },
    {
      "numero": 7,
      "titolo": "Il futuro del lavoro",
      "sintesi": "Se un programma scrive una prima bozza di codice, cosa resta da fare a chi sviluppa il software?",
      "pagina": "pages/lavoro.html",
      "immagine": "assets/images/work.svg",
      "sezioni": [
        [
          "lettura-1",
          "Evidenza scientifica Esposizione, adozione, occupazione Scrivere una funzione, capire cosa vuole un cliente e verificare che un aggiornamento non introduca errori fanno parte dello stesso lavoro. L’IA può aiutare in misura diversa in ciascuna attività. Per questo l’Organizzazione internazionale del lavoro (ILO) stima l’esposizione all’IA partendo dai singoli compiti. Spetta poi alle aziende decidere quali strumenti adottare, chi controllerà i risultati e come usare il tempo risparmiato. Fonti Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Chi controlla il codice? Un assistente può scrivere una funzione in pochi secondi. Lo sviluppatore deve ancora controllare che risolva il problema, provarla con dati diversi e correggere eventuali errori. Fonti Generative AI at Work · 2023 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "professioni",
          "Sei professioni a confronto Apri una scheda per leggere come potrebbe cambiare il lavoro quotidiano. Gli effetti sull’occupazione dipendono da investimenti, domanda e organizzazione del lavoro. Sviluppatore software · Tecnologia Attività delegabili Bozze di test, documentazione, migrazioni ripetitive Attività difficili da delegare Definizione di requisiti, debugging distribuito, revisione di rilasci Competenze da sviluppare Test di sistema, architettura, valutazione del codice Possibili conseguenze Meno attività ripetitive, maggiore domanda possibile se il software costa meno Medico · Salute Attività delegabili Bozze di note, riordino della letteratura, supporto allo screening Attività difficili da delegare Visita, consenso, giudizio su casi atipici Competenze da sviluppare Valutazione clinica e comunicazione del rischio Possibili conseguenze Possibile riallocazione di tempo a visite e follow-up Insegnante · Servizi Attività delegabili Bozze di esercizi e adattamento di materiali Attività difficili da delegare Gestione della classe, relazione e valutazione contestuale Competenze da sviluppare Didattica, verifica del processo e alfabetizzazione all’IA Possibili conseguenze Possibile spostamento verso accompagnamento e feedback Traduttore · Servizi Attività delegabili Prima stesura e glossari ripetitivi Attività difficili da delegare Registri culturali, testi specialistici e negoziazione del significato Competenze da sviluppare Revisione, terminologia e localizzazione Possibili conseguenze Possibile pressione sui prezzi dei lavori standard Giornalista · Media Attività delegabili Trascrizione, riordino appunti, statistiche preliminari Attività difficili da delegare Verifica sul campo, protezione delle fonti, responsabilità editoriale Competenze da sviluppare Provenienza, verifica, interviste e analisi dati Possibili conseguenze Possibile pressione sulla produzione standard Operatore di fabbrica · Industria Attività delegabili Ispezione visiva e movimenti in ambienti strutturati Attività difficili da delegare Gestione eccezioni, cambio linea e riparazioni Competenze da sviluppare Controllo di processo e manutenzione Possibili conseguenze Riallocazione possibile da routine a manutenzione"
        ],
        [
          "grafici",
          "Quanto lavoro è esposto all’IA generativa? Le stime dell’Organizzazione internazionale del lavoro (ILO, 2025) misurano la quota di occupazione in professioni in cui l’IA può svolgere parte dei compiti. Una professione esposta può cambiare anche senza perdere posti di lavoro. Nei Paesi a basso reddito l’esposizione riguarda l’11% dell’occupazione, contro il 34% in quelli ad alto reddito. Nel mondo la fascia di massima esposizione comprende il 4,7% dell’occupazione femminile e il 2,4% di quella maschile. Fonte e metodologia · ILO, 2025"
        ],
        [
          "domanda",
          "Domanda aperta Se l’IA svolge i compiti più semplici, come farà chi è alle prime armi a fare esperienza? Concetti correlati Un’economia senza lavoro? Prepararsi al futuro"
        ]
      ]
    },
    {
      "numero": 8,
      "titolo": "Un’economia senza lavoro?",
      "sintesi": "Se le imprese producono di più ma le famiglie guadagnano di meno, chi comprerà quei prodotti?",
      "pagina": "pages/economia.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Produzione, reddito e domanda Immaginiamo una fabbrica che con le stesse ore di lavoro riesca a produrre il doppio. Potrebbe abbassare i prezzi, aumentare i salari o tenere per sé una quota maggiore dei ricavi. Le conseguenze cambiano a seconda di chi riceve quei soldi e di quanto ne spende. Se i guadagni vanno soprattutto a chi risparmia di più, la domanda può crescere meno dell’offerta, a parità di investimenti, spesa pubblica e scambi con l’estero. Fonti Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Come distribuire i vantaggi? Se una fabbrica produce lo stesso numero di pezzi in meno tempo, può ridurre l’orario di lavoro a parità di stipendio oppure aumentare la produzione. La scelta dipende anche dalla domanda dei clienti e dagli accordi con i lavoratori. Fonti The employment effects of a guaranteed income · 2024 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019 Energy and AI · 2025"
        ],
        [
          "domanda",
          "Domanda aperta Se il lavoro retribuito diminuisse, come si potrebbero coprire spese come l’affitto e la spesa alimentare? Concetti correlati Il futuro del lavoro Il significato dell’essere umano"
        ]
      ]
    },
    {
      "numero": 9,
      "titolo": "Potere e società",
      "sintesi": "Se un algoritmo scarta il nostro curriculum, a chi possiamo chiedere spiegazioni?",
      "pagina": "pages/societa.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Interdipendenza e concentrazione Se una scuola volesse cambiare piattaforma, riuscirebbe a trasferire i materiali delle classi? Chi saprebbe controllare come il nuovo servizio usa i dati? Sono due aspetti della sovranità tecnologica. Per poter scegliere davvero servono competenze, standard compatibili e fornitori alternativi. Quando poche imprese controllano i chip o i servizi cloud, cambiare fornitore può diventare molto costoso. Fonti AI Index Report 2026 · 2026 Recommendation on the Ethics of Artificial Intelligence · 2021 AI Risk Management Framework · 2023"
        ],
        [
          "etica",
          "Etica dell’IA e privacy Quali rischi corriamo quando una conversazione privata diventa pubblica? E cosa sappiamo dei sistemi usati dai governi? Vai al capitolo Etica →"
        ],
        [
          "diritti",
          "AI Act e Costituzione italiana Due candidati hanno le stesse competenze. Un programma scarta il primo perché nel suo curriculum c’è una pausa di due anni per motivi familiari. Chi può accorgersi dell’errore e correggerlo? Come si valuta il rischio in Europa? L’AI Act è il regolamento europeo sull’intelligenza artificiale. Vieta alcuni usi, come dedurre le emozioni a scuola tramite dati biometrici, salvo motivi medici o di sicurezza. Per i chatbot prevede che gli utenti siano informati quando non è evidente che stanno parlando con un’IA. I sistemi che decidono quali candidati scartare sono normalmente ad alto rischio. Il regolamento prevede controlli sulla qualità dei dati e una supervisione umana che permetta di correggere la decisione. Tre domande dalla Costituzione Articolo 3 · Il criterio è equo? L’uguaglianza e la pari dignità sociale invitano a chiedersi se penalizzare le pause di carriera crei uno svantaggio per chi si occupa dei familiari. Prova a confrontare due curriculum che differiscono solo per quella pausa. Articoli 4 e 35 · Chi può lavorare e formarsi? La Repubblica riconosce il diritto al lavoro e cura la formazione dei lavoratori. Se cambiano le mansioni, quali opportunità di aggiornamento offre l’azienda a chi rischia di restare escluso? Articolo 41 · Quali limiti ha l’impresa? La libertà di iniziativa economica incontra limiti nella tutela della dignità, della libertà e della sicurezza. Risparmiare tempo nella selezione giustifica uno scarto automatico senza riesame? In classe · Dividetevi fra candidati e selezionatori. Concordate una procedura per chiedere il riesame e decidete quali dati servono per controllare se funziona. AI Act · EUR-Lex Costituzione · Senato"
        ],
        [
          "domanda",
          "Domanda aperta Se un programma ti escludesse da un colloquio, quali informazioni ti servirebbero per contestare la decisione? Concetti correlati AI Safety L’infrastruttura invisibile"
        ]
      ]
    },
    {
      "numero": 10,
      "titolo": "Etica",
      "sintesi": "Chi può usare i nostri dati? Dalla privacy in classe ai sistemi riservati dei governi, il problema è capire chi decide e chi controlla.",
      "pagina": "pages/etica.html",
      "immagine": "assets/images/shield.svg",
      "sezioni": [
        [
          "etica",
          "Etica dell’IA e privacy Quando i dati personali diventano un’arma Immagina che un compagno ti scriva in privato per chiederti aiuto. Il giorno dopo nella chat di classe compare un riassunto della conversazione, generato con l’IA. Il nome è sparito, ma tutti riconoscono il compagno da un dettaglio. Chi aveva il diritto di decidere a chi far leggere quella storia? La privacy riguarda anche il contesto in cui condividiamo qualcosa. Confidarsi con una persona è diverso dal parlare davanti a tutta la classe. Basta la minaccia di diffondere uno screenshot per mettere qualcuno sotto pressione, costringerlo a tacere o isolarlo dal gruppo. Il danno può cominciare prima ancora che il messaggio venga pubblicato. Che cosa cambia con l’IA? Con la profilazione, un sistema usa i dati per fare ipotesi su di noi. Se cerchi informazioni sull’ansia per una tesina, una piattaforma potrebbe pensare che tu ne soffra e mostrarti pubblicità mirate."
        ],
        [
          "governi",
          "I governi hanno un’IA più potente di quelle che usiamo noi? Per i programmi che restano segreti, la risposta più onesta è che non lo sappiamo. Un governo potrebbe avere a disposizione modelli specializzati che il pubblico non può provare. La riservatezza, da sola, non dimostra che siano più avanzati in ogni campo. Un sistema collegato ai sensori stradali può prevedere il traffico meglio di un chatbot che non riceve quei dati. Per confrontarli davvero dovremmo dare a entrambi gli stessi dati e lo stesso compito."
        ],
        [
          "sorveglianza",
          "Chi controlla chi ci osserva? Immagina che il comune proponga di riconoscere automaticamente i volti delle persone in piazza per cercare una persona scomparsa. Che cosa cambierebbe se conservasse anche l’elenco di tutti i presenti a una manifestazione? Qualcuno potrebbe rinunciare a partecipare per paura di essere identificato. L’articolo 17 della Costituzione tutela il diritto di riunirsi pacificamente e senza armi. L’AI Act, all’articolo 5, vieta in generale alla polizia di identificare a distanza le persone in tempo reale con dati biometrici negli spazi pubblicamente accessibili. Sono previste eccezioni rigorose, come la ricerca mirata di persone scomparse. Informazione e propaganda Un video falso può attribuire a un candidato parole mai dette. Prima di condividerlo, cerca la registrazione completa e confrontala con fonti indipendenti. Fonti AI Act · art. 5 Costituzione · art. 17 AI Act e Costituzione italiana"
        ],
        [
          "casi",
          "Tre casi da discutere in classe Prima di aprire ogni scheda, decidi come ti comporteresti. Poi confronta la tua scelta con quella di un compagno. Deepfake · Un vocale sembra autentico. Lo inoltri? In un audio un compagno sembra insultare un docente. Un deepfake può imitare la sua voce e attribuirgli parole che non ha mai detto. Anche inoltrare il file per chiedere «Secondo voi è vero?» può danneggiare la sua reputazione. Una scelta possibile. Ferma la diffusione e verifica in privato con la persona coinvolta. Se ci sono minacce, conserva i riferimenti al messaggio, chiedi aiuto a un adulto di fiducia e segnala il contenuto alla piattaforma. Discriminazione · Pochi accessi significano poco impegno? Una scuola ipotetica usa gli accessi alla piattaforma per individuare chi ha bisogno di aiuto. Una studentessa scarica tutto il lunedì e studia offline perché a casa la connessione è instabile. Il sistema la segnala come poco motivata. Chi risponde della scelta? Chi ha progettato il sistema deve spiegare cosa misura. La scuola decide come usare la segnalazione. Il docente può chiedere alla studentessa come studia e guardare i lavori svolti prima di formulare un giudizio. Sorveglianza · Rinunceresti a fare una domanda? Immagina che ogni domanda fatta a un tutor digitale resti visibile ai docenti per cinque anni. Chiederesti ancora aiuto su un argomento che ti mette in imbarazzo? Sentirsi osservati può cambiare il modo in cui si studia. Un’alternativa. Se alla classe serve sapere quali argomenti ripassare, al docente potrebbe bastare un riepilogo per argomento, senza nomi né frasi che rendano riconoscibili i singoli studenti."
        ],
        [
          "gdpr",
          "Prima di caricare un file in un chatbot Per correggere una formula in un foglio di calcolo servono davvero i nomi e i voti di tutta la classe? Prova a riprodurre l’errore con due righe di dati inventati. È un modo pratico per applicare il principio di minimizzazione dei dati . Il GDPR è il regolamento europeo che protegge i dati personali. Chi li raccoglie deve avere una base giuridica, spiegare a cosa servono e limitarsi a quelli necessari. Puoi chiedere di vedere i tuoi dati e di correggere gli errori. Fonti GDPR · Garante Privacy Etica dell’IA · UNESCO"
        ],
        [
          "domanda",
          "Domanda aperta Se un governo usa un’IA riservata per prendere decisioni sui cittadini, chi dovrebbe poterla controllare?"
        ]
      ]
    },
    {
      "numero": 11,
      "titolo": "AI Safety",
      "sintesi": "Un sistema funziona durante le prove. Come facciamo a capire se possiamo fidarci anche quando qualcosa va storto?",
      "pagina": "pages/ai-safety.html",
      "immagine": "assets/images/shield.svg",
      "sezioni": [
        [
          "lettura-1",
          "Evidenza scientifica Affidabilità e supervisione Un assistente legge una mail e propone una risposta. Se basta un refuso per fargli fraintendere il messaggio, abbiamo un problema di robustezza. Se vogliamo capire quali parole hanno pesato sulla risposta, ci occupiamo di interpretabilità. La controllabilità entra in gioco quando decidiamo se l’assistente possa inviare la mail da solo e come bloccare un invio sbagliato. Fonti AI Risk Management Framework · 2023 Goal Misgeneralization in Deep Reinforcement Learning · 2022"
        ],
        [
          "lettura-2",
          "Come si riducono i rischi? Prima di usare un assistente si provano anche situazioni in cui potrebbe sbagliare. Per esempio, se due contatti hanno lo stesso nome, l’assistente dovrebbe chiedere conferma del destinatario prima di inviare la mail. Fonti AI Risk Management Framework · 2023 International AI Safety Report 2026 · 2026 Regolamento (UE) 2024/1689 · 2024"
        ],
        [
          "domanda",
          "Domanda aperta Come verificheresti che chi controlla il sistema abbia il tempo di fermarlo prima che faccia danni? Concetti correlati Oltre gli LLM: AGI e ASI Potere e società"
        ]
      ]
    },
    {
      "numero": 12,
      "titolo": "Una macchina può essere cosciente?",
      "sintesi": "Un chatbot scrive “ho paura”. Che cosa possiamo dedurre da quelle due parole?",
      "pagina": "pages/coscienza.html",
      "immagine": "assets/images/mind.svg",
      "sezioni": [
        [
          "lettura-1",
          "Questione irrisolta Esperienza, intenzione, identità Possiamo leggere la frase “ho paura” e osservare come cambia la conversazione. Stabilire se chi la pronuncia provi davvero paura è più difficile. I filosofi chiamano coscienza fenomenica l’aspetto soggettivo di un’esperienza, cioè ciò che si prova a viverla. L’intenzionalità riguarda invece il fatto che un pensiero o un’emozione si riferisca a qualcosa, per esempio alla verifica di domani. Il test di Turing valuta se una macchina riesce a conversare in modo convincente. Superarlo non dimostra che la macchina provi emozioni. Fonti Computing Machinery and Intelligence · 1950 Minds, brains, and programs · 1980 Consciousness in Artificial Intelligence · 2023"
        ],
        [
          "esperimenti",
          "Un esperimento mentale Immagina due sistemi indistinguibili in una conversazione. Il primo recupera tutte le sue risposte da una tabella. Il secondo le calcola a partire dai propri stati interni. Se giudichi il comportamento, entrambi superano la stessa prova descritta. Se conta l’organizzazione causale, chiediti quali osservazioni potrebbero rivelare una differenza. Quali indizi considereresti pertinenti per valutare l’esperienza soggettiva?"
        ],
        [
          "domanda",
          "Domanda aperta Quale osservazione ti farebbe cambiare idea sulla possibilità che una macchina provi qualcosa? Concetti correlati Intelligenza umana e artificiale Il significato dell’essere umano"
        ]
      ]
    },
    {
      "numero": 13,
      "titolo": "Il significato dell’essere umano",
      "sintesi": "Quando ci presentiamo diciamo spesso cosa studiamo o che lavoro facciamo. Cos’altro ci definisce?",
      "pagina": "pages/umanita.html",
      "immagine": "assets/images/human.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Valore, relazioni e possibilità Si può suonare la chitarra per il piacere di imparare un pezzo, anche se online esistono già esecuzioni migliori. Lo stesso vale per tante attività a cui diamo valore. Il lavoro, oltre allo stipendio, può darci amicizie, abitudini e un ruolo nella comunità. Se le ore di lavoro diminuissero, chi avrebbe davvero il tempo e le risorse per dedicarsi ad altro? La dignità della persona è un principio etico indipendente dalla produttività. L’autonomia richiede possibilità effettive di comprendere, scegliere, contestare e cambiare direzione. La disponibilità di strumenti può ampliare queste possibilità oppure ridurle attraverso dipendenza e obblighi impliciti. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
        ],
        [
          "lettura-2",
          "Prospettive Creatività e merito Se due studenti consegnano lo stesso programma, il docente può chiedere a ciascuno di spiegare una scelta e modificare una funzione. Così può valutare anche quanto hanno capito. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
        ],
        [
          "domanda",
          "Domanda aperta Se una macchina sapesse fare meglio di te qualcosa che ami, continueresti a farlo? Concetti correlati Un’economia senza lavoro? Conclusioni e dibattito"
        ]
      ]
    },
    {
      "numero": 14,
      "titolo": "Scenari futuri",
      "sintesi": "Sei scenari per discutere cosa potrebbe cambiare e quali segnali osservare già oggi.",
      "pagina": "pages/futuro.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come leggere gli scenari Questi esempi sono ipotesi. Le date servono a immaginare come potrebbero cambiare scuola, lavoro e società se prendessimo decisioni diverse. Fonti Energy and AI · 2025 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 International AI Safety Report 2026 · 2026"
        ],
        [
          "scenari",
          "Sei scenari futuri 2030 · Scuola Scenario A Un tutor digitale propone esercizi diversi in base agli errori di ogni studente. Il docente controlla i progressi. Scenario B Solo alcune famiglie possono permettersi il tutor. Chi ha già più risorse riceve anche più aiuto. 2035 · Lavoro Scenario A Le imprese usano il tempo risparmiato con l’IA per formare i dipendenti e ridurre gli straordinari. Scenario B Le aziende affidano all’IA molti compiti iniziali. I giovani hanno meno occasioni per fare esperienza. 2040 · Servizi pubblici Scenario A Un assistente aiuta i cittadini a compilare i moduli e un operatore resta disponibile per i casi difficili. Scenario B Gli sportelli chiudono. Chi non ha una connessione o non sa usare il servizio fatica a ottenere aiuto."
        ],
        [
          "domanda",
          "Domanda aperta Quale fatto ti farebbe scartare lo scenario che oggi ti sembra più probabile? Concetti correlati Oltre gli LLM: AGI e ASI Un’economia senza lavoro? Prepararsi al futuro"
        ]
      ]
    },
    {
      "numero": 15,
      "titolo": "Prepararsi al futuro",
      "sintesi": "Un programma funziona sul tuo computer. Come dimostri a un’altra persona che risolve davvero il problema?",
      "pagina": "pages/competenze.html",
      "immagine": "assets/images/robot.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Fondamenti trasferibili Per capire se un filtro antispam basato sull’IA vale lo sforzo, confrontalo con una semplice lista di parole sospette. Provali sugli stessi messaggi, tenuti fuori dall’addestramento. Conta sia lo spam che passa sia le mail utili che finiscono nel cestino. Per spiegare il risultato servirà saper programmare, interpretare i dati e raccontare con chiarezza dove il filtro ha sbagliato. Quando scegli un corso, guarda soprattutto quali progetti potrai realizzare e quali competenze richiedono. Fonti Computer Science Curricula 2023 · 2024 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "percorsi",
          "Matrice qualitativa Confronta quattro percorsi Percorso Fondamenti Competenze trasferibili Sbocchi Compiti esposti Informatica Algoritmi, linguaggi, teoria e sistemi Debugging e formalizzazione Sviluppo, dati, ricerca Bozze e codice ripetitivo Cybersecurity Reti, sicurezza di sistema e gestione incidenti Analisi difensiva e gestione del rischio SOC, governance e sicurezza applicativa Triage e classificazione di eventi Data Science Statistica, inferenza e qualità dei dati Interpretazione e comunicazione Analisi e sperimentazione Report e trasformazioni ricorrenti Robotica Controlli, percezione e meccanica Integrazione e verifica fisica Automazione e robot mobili Simulazione e supporto alla progettazione"
        ],
        [
          "domanda",
          "Domanda aperta Quale caso di prova useresti per mostrare un limite del tuo progetto? Concetti correlati Il futuro del lavoro Fondamenti dell’intelligenza artificiale"
        ]
      ]
    },
    {
      "numero": 16,
      "titolo": "Biblioteca",
      "sintesi": "Qui trovi gli studi citati nei capitoli e un glossario per orientarti fra i termini tecnici.",
      "pagina": "pages/fonti.html",
      "immagine": "assets/images/transformer.svg",
      "sezioni": [
        [
          "lettura-1",
          "Metodologia Come valutiamo le fonti Quando incontri una percentuale, cerca nel documento originale l’anno, le persone coinvolte e la domanda a cui risponde lo studio. Per esempio, nel rapporto ILO la percentuale di occupazione esposta all’IA misura quanto possono cambiare i compiti. Usarla per prevedere quanti posti di lavoro spariranno sarebbe un errore. Controlla anche se stai leggendo un articolo già valutato da altri ricercatori o una versione preliminare. Fonti AI Risk Management Framework · 2023 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Index Report 2026 · 2026"
        ],
        [
          "bibliografia",
          "Fonti originali Bibliografia Articolo Computing Machinery and Intelligence Alan Turing · Mind · 1950 Accesso automatico non confermato Documento storico A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence John McCarthy, Marvin Minsky, Nathaniel Rochester, Claude Shannon · Stanford archive · 1955 Accesso verificato il 9 dicembre 2026 Review Deep learning Yann LeCun, Yoshua Bengio, Geoffrey Hinton · Nature · 2015 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Attention Is All You Need Ashish Vaswani et al. · NeurIPS · 2017 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Training language models to follow instructions with human feedback Long Ouyang et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Articolo Switch Transformers William Fedus, Barret Zoph, Noam Shazeer · JMLR · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Are Emergent Abilities of Large Language Models a Mirage? Rylan Schaeffer, Brando Miranda, Sanmi Koyejo · NeurIPS · 2023 Accesso verificato il 9 dicembre 2026 Rapporto istituzionale Energy and AI International Energy Agency · IEA · 2025 Accesso verificato il 9 dicembre 2026 Rapporto AI Index Report 2026 AI Index Steering Committee · Stanford HAI · 2026 Accesso verificato il 9 dicembre 2026 Working paper Generative AI and Jobs: A Refined Global Index of Occupational Exposure Paweł Gmyrek et al. · ILO · 2025 Accesso verificato il 9 dicembre 2026 Working paper Generative AI at Work Erik Brynjolfsson, Danielle Li, Lindsey Raymond · NBER · 2023 Accesso automatico non confermato Articolo Automation and New Tasks: How Technology Displaces and Reinstates Labor Daron Acemoglu, Pascual Restrepo · Journal of Economic Perspectives · 2019 Accesso verificato il 9 dicembre 2026 Working paper The employment effects of a guaranteed income Eva Vivalt et al. · NBER · 2024 Accesso automatico non confermato Framework AI Risk Management Framework NIST · NIST · 2023 Accesso verificato il 9 dicembre 2026 Rapporto internazionale International AI Safety Report 2026 International AI Safety Report · International AI Safety Report · 2026 Accesso verificato il 9 dicembre 2026 Fonte normativa Regolamento (UE) 2024/1689 Parlamento europeo e Consiglio · EUR-Lex · 2024 Accesso automatico non confermato Contributo a conferenza Goal Misgeneralization in Deep Reinforcement Learning Langosco et al. · ICML · 2022 Accesso verificato il 9 dicembre 2026 Preprint Consciousness in Artificial Intelligence Patrick Butlin et al. · Gruppo interdisciplinare · 2023 Accesso verificato il 9 dicembre 2026 Articolo Minds, brains, and programs John Searle · Behavioral and Brain Sciences · 1980 Accesso verificato il 9 dicembre 2026 Regolamento europeo Regolamento generale sulla protezione dei dati (UE) 2016/679 Parlamento europeo e Consiglio · 2016 · Testo disponibile sul sito del Garante per la protezione dei dati personali Raccomandazione Recommendation on the Ethics of Artificial Intelligence UNESCO · UNESCO · 2021 Accesso verificato il 9 dicembre 2026 Preprint Levels of AGI: Operationalizing Progress on the Path to AGI Meredith Ringel Morris et al. · Google DeepMind · 2023 Accesso verificato il 9 dicembre 2026 Contributo a conferenza World Models David Ha, Jürgen Schmidhuber · NeurIPS · 2018 Accesso verificato il 9 dicembre 2026 Manuale Reinforcement Learning: An Introduction Richard Sutton, Andrew Barto · MIT Press · 2018 Accesso verificato il 9 dicembre 2026 Contributo a conferenza LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale Tim Dettmers et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Training Compute-Optimal Large Language Models Jordan Hoffmann et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Linee guida curriculari Computer Science Curricula 2023 ACM, IEEE Computer Society, AAAI · ACM · 2024 Accesso verificato il 9 dicembre 2026"
        ],
        [
          "glossario",
          "Lessico Glossario AGI Sistema generale definito secondo copertura e prestazioni su più compiti; non esiste una soglia condivisa. Bias Parametro additivo di un’unità; nelle valutazioni il termine può indicare distorsione sistematica. Deepfake Audio, immagine o video creato o modificato con l’IA per far apparire autentica una scena o una dichiarazione che non lo è. Esposizione occupazionale Compatibilità potenziale fra capacità tecnologiche e compiti di una professione. Inferenza Esecuzione di un modello per produrre una previsione o una risposta. Overfitting Adattamento eccessivo ai dati di training a scapito del trasferimento. Profilazione Trattamento automatizzato di dati personali per valutare aspetti di una persona, per esempio interessi, abitudini o comportamento. Token Unità discreta con cui un tokenizer rappresenta una parte dell’input."
        ],
        [
          "domanda",
          "Domanda aperta Uno studio condotto in un solo Paese vale anche per l’Italia? Quali differenze controlleresti? Concetti correlati Fondamenti dell’intelligenza artificiale AI Safety"
        ]
      ]
    },
    {
      "numero": 17,
      "titolo": "Conclusioni e dibattito",
      "sintesi": "Per noi l’IA è un ottimo strumento. A scuola, però, avere sempre la soluzione pronta rischia di farci perdere la voglia di provare da soli.",
      "pagina": "pages/conclusioni.html",
      "immagine": "assets/images/human.svg",
      "sezioni": [
        [
          "punto-di-vista",
          "L’IA a scuola Il nostro punto di vista Secondo noi l’IA è un ottimo strumento, ma va usata con criterio. Quando hai già tutto pronto, la tentazione di saltare la parte più faticosa è forte. Se diventa un’abitudine, rischi di perdere la voglia di provare anche quando potresti arrivarci da solo. Prendiamo un esercizio di informatica. Il programma funziona con dieci numeri, ma si blocca se la lista è vuota. Possiamo chiedere all’IA di riscriverci tutto il programma oppure farci spiegare perché la prima istruzione dà errore. Nel secondo caso tocca ancora a noi trovare la correzione e provarla. Per noi la differenza si vede all’esercizio successivo, quando cambia la consegna e dobbiamo capire da dove partire."
        ],
        [
          "sviluppo",
          "Le difficoltà dello sviluppo Il sito funzionava sul computer, ma online dava errore 404 I controlli erano riusciti, ma GitHub Pages restituiva un errore 404. Il nostro piano richiedeva un repository pubblico. Dopo averlo reso pubblico e scelto GitHub Actions come sorgente, abbiamo verificato che il sito fosse accessibile senza account. La modalità chiara lasciava le immagini al buio Lo sfondo scuro faceva parte delle immagini. Per il tema chiaro abbiamo usato una seconda versione della sfera e cambiato i colori dei diagrammi SVG."
        ],
        [
          "uso-ia",
          "Come abbiamo usato l’IA Questo sito è anche un esempio di ciò di cui parliamo. Abbiamo scelto quali funzioni aggiungere, segnalato il problema delle immagini nel tema chiaro e spiegato come la pensiamo sull’uso dell’IA a scuola. Abbiamo usato ChatGPT e Codex per scrivere e rivedere i testi, sviluppare le funzioni interattive, eseguire prove nel browser e configurare la pubblicazione. ImageGen ha generato le due versioni della sfera in homepage. Anche il paragrafo con la nostra opinione è stato rielaborato con l’IA a partire dalle nostre parole. Chi vuole controllare i dati può partire dalla bibliografia . Per vedere come è cambiato il sito, si può consultare la cronologia delle modifiche ."
        ],
        [
          "dibattito",
          "Domande per il dibattito Quale risultato ti convincerebbe che un sistema si adatta a compiti nuovi? Come andrebbero distribuiti i vantaggi e i costi della transizione?"
        ],
        [
          "quiz",
          "Quiz finale Sei domande, un punto per ogni risposta corretta. Dopo ogni scelta scoprirai il perché. Il punteggio resta in questa pagina. Attiva JavaScript per iniziare il quiz."
        ],
        [
          "domanda",
          "Domanda aperta Se domani dovessi rifare lo stesso esercizio senza IA, da dove cominceresti? Concetti correlati Scenari futuri Biblioteca"
        ]
      ]
    }
  ],
  "termini": {
    "AGI": "Sistema generale definito secondo copertura e prestazioni su più compiti; non esiste una soglia condivisa.",
    "Bias": "Parametro additivo di un’unità; nelle valutazioni il termine può indicare distorsione sistematica.",
    "Deepfake": "Audio, immagine o video creato o modificato con l’IA per far apparire autentica una scena o una dichiarazione che non lo è.",
    "Esposizione occupazionale": "Compatibilità potenziale fra capacità tecnologiche e compiti di una professione.",
    "Inferenza": "Esecuzione di un modello per produrre una previsione o una risposta.",
    "Overfitting": "Adattamento eccessivo ai dati di training a scapito del trasferimento.",
    "Profilazione": "Trattamento automatizzato di dati personali per valutare aspetti di una persona, per esempio interessi, abitudini o comportamento.",
    "Token": "Unità discreta con cui un tokenizer rappresenta una parte dell’input."
  }
};
