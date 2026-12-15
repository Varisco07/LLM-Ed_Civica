// Generato da strumenti/indice.py
const atlante = {
  "capitoli": [
    {
      "numero": 2,
      "titolo": "Come impara l’IA?",
      "sintesi": "Come fa la posta elettronica a capire che una mail è spam?",
      "pagina": "pages/fondamenti.html",
      "immagine": "assets/images/neural.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Come impara una macchina? Blocchiamo tutte le mail con la parola “gratis”. Sembra una buona idea, finché nello spam finisce anche l’invito della scuola a un corso gratis. Fonti Deep learning · 2015 Reinforcement Learning: An Introduction · 2018"
        ],
        [
          "lettura-2",
          "Le reti neurali Mostriamo a una rete neurale tante mail già divise tra spam e posta normale. La rete impara a dare più peso ad alcuni indizi e meno ad altri. Questo modo di imparare dagli esempi si chiama machine learning. Fonti Deep learning · 2015"
        ],
        [
          "lettura-3",
          "Come si verifica se ha imparato? Poi gli diamo mail che non ha mai visto. Se riconosce solo quelle di prima, è come se avesse imparato gli esercizi a memoria. Si chiama overfitting . Fonti Are Emergent Abilities of Large Language Models a Mirage? · 2023 Training Compute-Optimal Large Language Models · 2022"
        ],
        [
          "cronologia",
          "Cronologia Cronologia dell’IA 1950 · Il gioco dell’imitazione Alan Turing propone una prova. Riusciamo a distinguere una persona da una macchina scambiando solo messaggi scritti? Fonti Computing Machinery and Intelligence · 1950 1956 · Dartmouth Al convegno di Dartmouth prende piede il termine “intelligenza artificiale”. Fonti A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence · 1955 2017 · Il Transformer Viene presentato il Transformer, l’architettura alla base di molti chatbot di oggi. Fonti Attention Is All You Need · 2017 2022 · Istruzioni e feedback I ricercatori usano le valutazioni delle persone per insegnare ai modelli a seguire meglio le istruzioni. Fonti Training language models to follow instructions with human feedback · 2022"
        ],
        [
          "domanda",
          "Domanda aperta Come proveresti il filtro su mail che non ha mai visto? Concetti correlati Come scrive un chatbot? Chi trova l’errore?"
        ]
      ]
    },
    {
      "numero": 3,
      "titolo": "Come scrive un chatbot?",
      "sintesi": "Scriviamo una domanda e premiamo Invio. Come fa il chatbot a costruire la risposta?",
      "pagina": "pages/llm.html",
      "immagine": "assets/images/transformer.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come funziona un LLM? Dietro molti chatbot c’è un LLM, un programma che impara da grandi quantità di testo. Scrive la risposta un pezzo alla volta. Ogni pezzo si chiama token e può essere anche solo una parte di una parola. Fonti Attention Is All You Need · 2017"
        ],
        [
          "lettura-2",
          "Perché serve il contesto? “Mangio una pesca” e “vado a pesca”. Come capiamo cosa vuol dire “pesca”? Guardiamo il verbo. Anche il modello dà più peso ad alcune parole della frase. Questo meccanismo si chiama attenzione. Fonti Attention Is All You Need · 2017 Switch Transformers · 2022"
        ],
        [
          "lettura-3",
          "Come impara e perché sbaglia Il modello prova a scegliere un seguito che abbia senso. Può perfino inventare il titolo di un libro e il suo autore. Prima di citarlo, cerchiamolo nel catalogo di una biblioteca. Fonti Training language models to follow instructions with human feedback · 2022 Attention Is All You Need · 2017"
        ],
        [
          "flusso",
          "Dal testo alla risposta Domanda Divisione in token Analisi del contesto Generazione della risposta"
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
      "sintesi": "Un compagno e un chatbot danno la stessa risposta. Come facciamo a capire se sanno anche spiegarla?",
      "pagina": "pages/uomo-macchina.html",
      "immagine": "assets/images/mind.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Quando un test solo non basta Chiediamo a un chatbot di trovare il numero più grande di una lista. Il codice parte da zero e lo cambia solo se trova un numero più alto. Con 2, 5 e 8 funziona. Con −3, −5 e −8 restituisce zero. Ma il più grande è −3. Se la lista ha almeno un numero, possiamo partire dal primo invece che da zero. Fonti Computing Machinery and Intelligence · 1950 Consciousness in Artificial Intelligence · 2023 Levels of AGI: Operationalizing Progress on the Path to AGI · 2023"
        ],
        [
          "confronto",
          "A confronto Altre prove in classe Ecco qualche altra prova che possiamo fare in classe. Capacità Persone IA Prova in classe Memoria Ricordiamo anche grazie alle esperienze. Usa il contesto disponibile e, in alcuni casi, dati salvati. Riprendere un dettaglio dopo una lunga chat. Ragionamento Possiamo spiegare perché scegliamo una soluzione. Può proporre più soluzioni, anche sbagliate. Cambiare un dato del problema. Apprendimento Facciamo pratica e correggiamo gli errori. Può usare gli esempi dati nella chat. Provare un esercizio diverso. Creatività Partiamo anche dai nostri gusti e ricordi. Genera varianti a partire dalla richiesta. Inventare due finali per una storia. Velocità Con la pratica diventiamo più veloci. Il tempo dipende anche dai server. Cronometrare il lavoro, correzioni comprese."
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
      "sintesi": "Un programma può battere un campione di scacchi. Saprebbe anche progettare il database della biblioteca?",
      "pagina": "pages/agi-asi.html",
      "immagine": "assets/images/robot.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Che cosa vuol dire AGI? Un programma può batterci a scacchi e non saper fare altro. Con la sigla AGI si indica l’idea di un’IA capace di imparare a fare tanti lavori diversi come una persona. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Scenario ipotetico E la superintelligenza? Con ASI si immagina un’IA più brava di noi in quasi tutti i campi. Per ora è un’ipotesi. Vincere a scacchi da solo non basta. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026 Energy and AI · 2025"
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
      "sintesi": "Il chatbot si apre sul telefono, ma dove vengono fatti i calcoli?",
      "pagina": "pages/infrastrutture.html",
      "immagine": "assets/images/datacenter.svg",
      "sezioni": [
        [
          "lettura-1",
          "I centri dati Di solito la domanda arriva a un computer chiamato server. Tanti server insieme formano un centro dati. Serve corrente sia per farli funzionare sia per tenerli freschi. Fonti Energy and AI · 2025 AI Index Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Imparare e rispondere Quando il modello impara dagli esempi parliamo di addestramento. Quando usa quello che ha imparato per risponderci parliamo di inferenza. Entrambe le fasi consumano energia. Fonti Attention Is All You Need · 2017 Training Compute-Optimal Large Language Models · 2022 LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale · 2022 AI Index Report 2026 · 2026"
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
      "sintesi": "Se l’IA scrive già il codice, cosa dovrà saper fare chi esce da un ITIS?",
      "pagina": "pages/lavoro.html",
      "immagine": "assets/images/work.svg",
      "sezioni": [
        [
          "lettura-1",
          "In pratica Un lavoro è fatto di tanti compiti La scuola ci chiede un sito per i prestiti dei libri. Prima di scrivere il codice dobbiamo capire chi può registrare un prestito e quando un libro torna disponibile. Fonti Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Chi controlla il codice? Il chatbot ci scrive il comando SQL per cercare i libri disponibili. Funziona, ma tra i risultati c’è un libro già in prestito. Chi conosce la biblioteca può accorgersi dell’errore. Fonti Generative AI at Work · 2023 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "professioni",
          "Sei professioni a confronto Scegli un mestiere per vedere cosa cambia. Sviluppatore software · Tecnologia Dove può aiutare l’IA Preparare test e commenti Dove serve una persona Capire cosa chiede il cliente Competenze da sviluppare Provare e correggere il codice Cosa potrebbe cambiare Più tempo per controllare i casi difficili Medico · Salute Dove può aiutare l’IA Riordinare gli appunti Dove serve una persona Visitare il paziente Competenze da sviluppare Spiegare una diagnosi Cosa potrebbe cambiare Più tempo per le visite Insegnante · Servizi Dove può aiutare l’IA Preparare esercizi Dove serve una persona Capire perché uno studente è in difficoltà Competenze da sviluppare Adattare una spiegazione alla classe Cosa potrebbe cambiare Più tempo per seguire i singoli studenti Traduttore · Servizi Dove può aiutare l’IA Preparare una prima traduzione Dove serve una persona Cogliere una battuta o un doppio senso Competenze da sviluppare Riconoscere il tono giusto Cosa potrebbe cambiare Più lavoro di revisione Giornalista · Media Dove può aiutare l’IA Trascrivere un’intervista Dove serve una persona Verificare una notizia con le fonti Competenze da sviluppare Controllare dati e citazioni Cosa potrebbe cambiare Più tempo per le interviste Operatore di fabbrica · Industria Dove può aiutare l’IA Segnalare difetti visibili Dove serve una persona Decidere come affrontare un guasto imprevisto Competenze da sviluppare Leggere i dati dei sensori Cosa potrebbe cambiare Meno controlli ripetitivi"
        ],
        [
          "grafici",
          "Quali lavori possono cambiare? Nel 2025 l’Organizzazione internazionale del lavoro (ILO) ha stimato quante persone fanno attività che l’IA potrebbe svolgere almeno in parte. È questo che il grafico chiama “esposizione”. Non vuol dire che quelle persone perderanno il lavoro. Nei Paesi a basso reddito l’esposizione riguarda l’11% dell’occupazione, contro il 34% in quelli ad alto reddito. Nel mondo la fascia di massima esposizione comprende il 4,7% dell’occupazione femminile e il 2,4% di quella maschile. Fonte e metodologia · ILO, 2025"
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
      "sintesi": "Se un’azienda produce il doppio nello stesso tempo, chi ci guadagna?",
      "pagina": "pages/economia.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Produrre di più basta? Prima montavamo 10 PC al giorno. Con i nuovi strumenti arriviamo a 20 nelle stesse ore. La nostra produttività è raddoppiata. Fonti Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Come distribuire i vantaggi? Chi ci guadagna? Dipende. L’azienda può vendere i PC a meno, pagarci di più o tenere il guadagno. Fonti The employment effects of a guaranteed income · 2024 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019 Energy and AI · 2025"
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
      "sintesi": "Mandiamo un curriculum per il primo lavoro. Un software ci scarta prima del colloquio. A chi chiediamo spiegazioni?",
      "pagina": "pages/societa.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Quanto dipendiamo da un fornitore? La scuola vuole cambiare registro elettronico. Se solo il vecchio fornitore sa leggere il file dei voti, come facciamo a portarli sul nuovo registro? Fonti AI Index Report 2026 · 2026 Recommendation on the Ethics of Artificial Intelligence · 2021 AI Risk Management Framework · 2023"
        ],
        [
          "etica",
          "Etica dell’IA e privacy Che succede se qualcuno pubblica una chat privata? E cosa sappiamo davvero dell’IA che usano i governi? Vai al capitolo Etica →"
        ],
        [
          "diritti",
          "AI Act e Costituzione italiana Il programma scarta una candidata perché per due anni ha assistito un familiare. Cosa ci dice quella pausa sulla sua capacità di fare il lavoro? Come si valuta il rischio in Europa? L’AI Act è la legge europea sull’IA. A scuola, per esempio, vieta di usare l’IA per capire dal volto come ci sentiamo, salvo motivi medici o di sicurezza. L’IA che seleziona i candidati per un lavoro è di solito considerata ad alto rischio. L’AI Act prevede controlli sui dati e una persona che possa intervenire. Tre domande dalla Costituzione Articolo 3 · Il criterio è equo? L’articolo 3 parla di uguaglianza. Possiamo fare una prova con due curriculum inventati, identici tranne che per la pausa. Se cambia il risultato, chiediamoci perché. Articoli 4 e 35 · Chi può lavorare e formarsi? La Costituzione riconosce il diritto al lavoro e tutela la formazione dei lavoratori. Se in azienda arriva un nuovo software, chi insegna a usarlo a chi lavora già lì? Articolo 41 · Quali limiti ha l’impresa? Un’impresa è libera di organizzarsi, ma deve rispettare anche la dignità, la libertà e la sicurezza delle persone. Quanto conta il tempo risparmiato se nessuno può contestare uno scarto ingiusto? In classe proviamo a metterci prima nei panni di chi cerca lavoro e poi di chi assume. Come organizzeremmo un secondo controllo? AI Act · EUR-Lex Costituzione · Senato"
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
      "sintesi": "Una chat privata, un vocale falso, i sistemi riservati dei governi. Chi decide come vengono usati i nostri dati?",
      "pagina": "pages/etica.html",
      "immagine": "assets/images/shield.svg",
      "sezioni": [
        [
          "etica",
          "Etica dell’IA e privacy Quando i dati personali diventano un’arma Un compagno ti racconta un problema in chat. Se qualcuno usa uno screenshot per ricattarlo, un messaggio privato diventa un’arma. Anche se vuoi solo chiedere consiglio a un chatbot, evita di incollare la chat. Puoi fare una domanda generica senza raccontare i fatti suoi. Che cosa cambia con l’IA? Cerchi “ansia da maturità” per una ricerca di gruppo. Poco dopo vedi pubblicità di corsi contro l’ansia. Il sito potrebbe aver usato la ricerca per farsi un’idea di te. Si chiama profilazione. E può sbagliare."
        ],
        [
          "governi",
          "I governi hanno un’IA più potente di quelle che usiamo noi? Non lo sappiamo. Un governo potrebbe usare programmi che noi non possiamo provare. Tenerli segreti non dimostra che siano più potenti. Un programma che riceve dati dalle strade può prevedere le code meglio di un chatbot che non li ha. Per confrontarli dovremmo dare a entrambi gli stessi dati."
        ],
        [
          "sorveglianza",
          "Chi controlla chi ci osserva? Andresti a una manifestazione se sapessi che una telecamera può riconoscerti e mettere il tuo nome in un elenco? L’articolo 17 della Costituzione ci dà il diritto di riunirci pacificamente e senza armi. In generale, l’AI Act vieta alla polizia di usare l’IA per riconoscere in tempo reale i volti in luoghi aperti al pubblico. Ci sono eccezioni precise, come la ricerca di una persona scomparsa. Informazione e propaganda Un video falso può attribuire a un candidato parole mai dette. Prima di condividerlo, cerca la registrazione completa e confrontala con fonti indipendenti. Fonti AI Act · art. 5 Costituzione · art. 17 AI Act e Costituzione italiana"
        ],
        [
          "casi",
          "Tre casi da discutere in classe Prima di aprire la scheda, proviamo a dire cosa faremmo noi. Deepfake · Un vocale sembra autentico. Lo inoltri? In un audio sembra che un compagno insulti un prof. Potrebbe essere un deepfake, cioè una voce imitata con l’IA. Se lo giri in classe, rischi di metterlo nei guai. Non inoltrarlo. Parlane in privato con lui. Se ci sono minacce, conserva il messaggio, chiedi aiuto a un adulto di fiducia e segnalalo alla piattaforma. Discriminazione · Pochi accessi significano poco impegno? Una ragazza scarica il materiale il lunedì e studia offline perché a casa la connessione va male. Per il programma della scuola si collega troppo poco. Da questo possiamo davvero dire che non studia? Chi deve controllare? La scuola decide come usare la segnalazione. Prima di giudicare, il docente può parlare con la ragazza e guardare gli esercizi che ha fatto. Sorveglianza · Rinunceresti a fare una domanda? Immagina che ogni domanda fatta a un tutor digitale resti visibile ai docenti per cinque anni. Chiederesti ancora aiuto su un argomento che ti mette in imbarazzo? Sentirsi osservati può cambiare il modo in cui si studia. Un’alternativa. Se alla classe serve sapere quali argomenti ripassare, al docente potrebbe bastare un riepilogo per argomento, senza nomi né frasi che rendano riconoscibili i singoli studenti."
        ],
        [
          "gdpr",
          "Prima di caricare un file in un chatbot Se ci serve aiuto con una formula di un foglio di calcolo, perché inviare i voti di tutta la classe? Possiamo riprodurre lo stesso errore con due righe inventate. Usare solo i dati che servono si chiama minimizzazione. Il GDPR è il regolamento europeo che protegge i dati personali. Chi li raccoglie deve avere una base giuridica, spiegare a cosa servono e limitarsi a quelli necessari. Puoi chiedere di vedere i tuoi dati e di correggere gli errori. Fonti GDPR · Garante Privacy Etica dell’IA · UNESCO"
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
      "sintesi": "Un assistente può scrivere una mail al posto nostro. Gli lasceremmo anche premere “Invia”?",
      "pagina": "pages/ai-safety.html",
      "immagine": "assets/images/shield.svg",
      "sezioni": [
        [
          "lettura-1",
          "In pratica Due persone con lo stesso nome “Manda il file a Marco”. In rubrica ci sono due Marco. Se l’assistente sceglie da solo, i nostri dati potrebbero finire alla persona sbagliata. Fonti AI Risk Management Framework · 2023 Goal Misgeneralization in Deep Reinforcement Learning · 2022"
        ],
        [
          "lettura-2",
          "Come si riducono i rischi? Per provarlo usiamo due contatti finti. L’assistente dovrebbe mostrarci entrambi gli indirizzi e aspettare la nostra conferma. Evitare errori come questo fa parte della sicurezza dell’IA. Fonti AI Risk Management Framework · 2023 International AI Safety Report 2026 · 2026 Regolamento (UE) 2024/1689 · 2024"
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
      "sintesi": "Se un chatbot ci scrive “ho paura”, sta davvero provando qualcosa?",
      "pagina": "pages/coscienza.html",
      "immagine": "assets/images/mind.svg",
      "sezioni": [
        [
          "lettura-1",
          "Questione irrisolta Cosa capiamo da una chat? Prima di un’interrogazione ci si può chiudere lo stomaco. Un chatbot può descrivere benissimo quella sensazione. Come facciamo a sapere se la prova? Nel test di Turing si cerca di capire, scrivendo messaggi, se dall’altra parte c’è una macchina o una persona. Il test non ci dice se la macchina prova emozioni. Fonti Computing Machinery and Intelligence · 1950 Minds, brains, and programs · 1980 Consciousness in Artificial Intelligence · 2023"
        ],
        [
          "esperimenti",
          "Due programmi, stessa risposta Un programma copia “ho paura” da un elenco. Un altro costruisce la frase sul momento. Se leggiamo solo la risposta, come li distinguiamo? Se giudichi il comportamento, entrambi superano la stessa prova descritta. Se conta l’organizzazione causale, chiediti quali osservazioni potrebbero rivelare una differenza. Quali indizi considereresti pertinenti per valutare l’esperienza soggettiva?"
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
      "sintesi": "Se l’IA sa già fare una cosa, ha ancora senso impararla?",
      "pagina": "pages/umanita.html",
      "immagine": "assets/images/human.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Perché ci teniamo a farlo noi? Possiamo far scrivere una canzone all’IA in pochi secondi. Ma se ci piace suonare con gli amici, il bello è anche passare il pomeriggio a provarla insieme. Anche in laboratorio, una delle soddisfazioni più grandi è trovare insieme l’errore che ci ha bloccati per un’ora. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
        ],
        [
          "lettura-2",
          "Prospettive Creatività e merito Due studenti consegnano lo stesso programma. Il prof chiede di aggiungere un pulsante. È lì che si vede chi ha capito il codice. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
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
      "sintesi": "Come potrebbero cambiare la scuola, il lavoro e i servizi che usiamo ogni giorno?",
      "pagina": "pages/futuro.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come leggere gli scenari Per ogni anno abbiamo immaginato due possibilità. Quale ti sembra più probabile? Fonti Energy and AI · 2025 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 International AI Safety Report 2026 · 2026"
        ],
        [
          "scenari",
          "Sei scenari futuri 2030 · Scuola Scenario A Un tutor digitale ci propone esercizi diversi in base agli errori che facciamo. Il prof vede dove ci blocchiamo e riprende l’argomento in classe. Scenario B Il tutor è a pagamento. Chi può permetterselo fa pratica anche a casa, gli altri restano senza questo aiuto. 2035 · Lavoro Scenario A Le imprese usano il tempo risparmiato con l’IA per formare i dipendenti e ridurre gli straordinari. Scenario B Le aziende affidano all’IA i compiti che prima davano ai nuovi assunti. Per chi ha appena finito la scuola diventa più difficile fare esperienza. 2040 · Servizi pubblici Scenario A Un assistente ci guida nella compilazione di un modulo online. Se abbiamo un problema, possiamo parlare con un operatore. Scenario B Gli sportelli chiudono. Chi non ha una connessione o non sa usare il servizio fatica a ottenere aiuto."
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
      "sintesi": "Dopo il diploma, come facciamo a dimostrare cosa sappiamo fare?",
      "pagina": "pages/competenze.html",
      "immagine": "assets/images/robot.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Come raccontare un progetto A un colloquio possiamo mostrare la mail del corso gratis che il nostro filtro aveva bloccato. Poi spieghiamo come abbiamo corretto il problema. Per scegliere cosa fare dopo la quinta, guardiamo quali progetti si fanno in laboratorio e dove si può fare uno stage. Fonti Computer Science Curricula 2023 · 2024 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "percorsi",
          "A confronto Confronta quattro percorsi Percorso Fondamenti Cosa impari Sbocchi Dove aiuta l’IA Informatica Algoritmi e linguaggi Trovare errori nel codice Sviluppo software Scrivere test Cybersecurity Reti e sistemi Proteggere i dati Sicurezza informatica Ordinare le segnalazioni Data Science Statistica e dati Leggere i risultati Analisi dei dati Preparare grafici Robotica Sensori e motori Programmare i movimenti Automazione industriale Simulare un percorso"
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
      "sintesi": "Qui abbiamo raccolto le fonti e spiegato i termini che usiamo più spesso.",
      "pagina": "pages/fonti.html",
      "immagine": "assets/images/transformer.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come leggere i dati Come valutiamo le fonti Se leggiamo che un lavoro su quattro è esposto all’IA, è facile pensare che un posto su quattro sparirà. Ma il rapporto dell’ILO misura quanti lavori comprendono attività che l’IA potrebbe svolgere almeno in parte. Ecco perché conviene leggere come è stato calcolato un dato prima di usarlo. Fonti AI Risk Management Framework · 2023 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Index Report 2026 · 2026"
        ],
        [
          "bibliografia",
          "Fonti originali Bibliografia Articolo Computing Machinery and Intelligence Alan Turing · Mind · 1950 Accesso automatico non confermato Documento storico A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence John McCarthy, Marvin Minsky, Nathaniel Rochester, Claude Shannon · Stanford archive · 1955 Accesso verificato il 9 dicembre 2026 Review Deep learning Yann LeCun, Yoshua Bengio, Geoffrey Hinton · Nature · 2015 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Attention Is All You Need Ashish Vaswani et al. · NeurIPS · 2017 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Training language models to follow instructions with human feedback Long Ouyang et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Articolo Switch Transformers William Fedus, Barret Zoph, Noam Shazeer · JMLR · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Are Emergent Abilities of Large Language Models a Mirage? Rylan Schaeffer, Brando Miranda, Sanmi Koyejo · NeurIPS · 2023 Accesso verificato il 9 dicembre 2026 Rapporto istituzionale Energy and AI International Energy Agency · IEA · 2025 Accesso verificato il 9 dicembre 2026 Rapporto AI Index Report 2026 AI Index Steering Committee · Stanford HAI · 2026 Accesso verificato il 9 dicembre 2026 Working paper Generative AI and Jobs: A Refined Global Index of Occupational Exposure Paweł Gmyrek et al. · ILO · 2025 Accesso verificato il 9 dicembre 2026 Working paper Generative AI at Work Erik Brynjolfsson, Danielle Li, Lindsey Raymond · NBER · 2023 Accesso automatico non confermato Articolo Automation and New Tasks: How Technology Displaces and Reinstates Labor Daron Acemoglu, Pascual Restrepo · Journal of Economic Perspectives · 2019 Accesso verificato il 9 dicembre 2026 Working paper The employment effects of a guaranteed income Eva Vivalt et al. · NBER · 2024 Accesso automatico non confermato Framework AI Risk Management Framework NIST · NIST · 2023 Accesso verificato il 9 dicembre 2026 Rapporto internazionale International AI Safety Report 2026 International AI Safety Report · International AI Safety Report · 2026 Accesso verificato il 9 dicembre 2026 Fonte normativa Regolamento (UE) 2024/1689 Parlamento europeo e Consiglio · EUR-Lex · 2024 Accesso automatico non confermato Contributo a conferenza Goal Misgeneralization in Deep Reinforcement Learning Langosco et al. · ICML · 2022 Accesso verificato il 9 dicembre 2026 Preprint Consciousness in Artificial Intelligence Patrick Butlin et al. · Gruppo interdisciplinare · 2023 Accesso verificato il 9 dicembre 2026 Articolo Minds, brains, and programs John Searle · Behavioral and Brain Sciences · 1980 Accesso verificato il 9 dicembre 2026 Regolamento europeo Regolamento generale sulla protezione dei dati (UE) 2016/679 Parlamento europeo e Consiglio · 2016 · Testo disponibile sul sito del Garante per la protezione dei dati personali Raccomandazione Recommendation on the Ethics of Artificial Intelligence UNESCO · UNESCO · 2021 Accesso verificato il 9 dicembre 2026 Preprint Levels of AGI: Operationalizing Progress on the Path to AGI Meredith Ringel Morris et al. · Google DeepMind · 2023 Accesso verificato il 9 dicembre 2026 Contributo a conferenza World Models David Ha, Jürgen Schmidhuber · NeurIPS · 2018 Accesso verificato il 9 dicembre 2026 Manuale Reinforcement Learning: An Introduction Richard Sutton, Andrew Barto · MIT Press · 2018 Accesso verificato il 9 dicembre 2026 Contributo a conferenza LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale Tim Dettmers et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Training Compute-Optimal Large Language Models Jordan Hoffmann et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Linee guida curriculari Computer Science Curricula 2023 ACM, IEEE Computer Society, AAAI · ACM · 2024 Accesso verificato il 9 dicembre 2026"
        ],
        [
          "glossario",
          "Parole utili Glossario AGI IA capace di affrontare molti compiti diversi. Non esiste un unico test per stabilire quando si raggiunge questo livello. Bias Errore sistematico che può favorire o penalizzare un gruppo di persone. Deepfake Audio, foto o video modificato o creato con l’IA per far sembrare vero qualcosa che non è successo. Esposizione occupazionale Quanto le attività di un lavoro potrebbero cambiare grazie all’IA. Inferenza Fase in cui il modello usa quello che ha imparato per dare una risposta. Overfitting Il modello riesce bene sugli esempi di addestramento e fatica con quelli nuovi. Profilazione Uso automatico dei dati per fare ipotesi su abitudini o interessi di una persona. Token Un pezzo di testo che il modello elabora, come una parola o parte di una parola."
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
      "sintesi": "Per noi l’IA è un ottimo strumento. Il rischio a scuola è abituarsi ad avere tutto pronto e perdere la voglia di provarci.",
      "pagina": "pages/conclusioni.html",
      "immagine": "assets/images/human.svg",
      "sezioni": [
        [
          "punto-di-vista",
          "L’IA a scuola Il nostro punto di vista Per noi l’IA è un ottimo strumento, ma va usata con criterio. Se abbiamo sempre la soluzione pronta, rischiamo di diventare più svogliati. Se il programma si blocca con una lista vuota, preferiamo chiedere “perché succede?” e provare a correggerlo noi. Poi il prof cambia la consegna. Riusciamo ancora a farlo?"
        ],
        [
          "sviluppo",
          "Le difficoltà dello sviluppo Il sito funzionava sul computer, ma online dava errore 404 Sul PC il sito andava, ma su GitHub Pages usciva un errore 404. Con il nostro piano abbiamo dovuto rendere pubblico il progetto per pubblicare il sito. La modalità chiara lasciava le immagini al buio Con il tema chiaro le immagini restavano scure. Lo sfondo faceva parte delle immagini. Per questo abbiamo preparato due versioni della sfera e cambiato i colori dei disegni."
        ],
        [
          "uso-ia",
          "Come abbiamo usato l’IA Noi abbiamo scelto le funzioni del sito, segnalato i problemi con le immagini e raccontato cosa pensiamo dell’IA a scuola. ChatGPT e Codex ci hanno aiutato a scrivere i testi e il codice, fare le prove nel browser e pubblicare il sito. ImageGen ha creato le due versioni della sfera. Anche il testo della nostra opinione è stato rielaborato con l’IA partendo da quello che abbiamo detto. Chi vuole controllare i dati può partire dalla bibliografia . Per vedere come è cambiato il sito, si può consultare la cronologia delle modifiche ."
        ],
        [
          "dibattito",
          "Domande per il dibattito Quando chiedi aiuto a un chatbot, preferisci un indizio o la soluzione completa? Perché? Se un programma fa risparmiare due ore di lavoro al giorno, chi decide come usarle?"
        ],
        [
          "quiz",
          "Quiz finale Ci sono sei domande. Ogni risposta giusta vale un punto. Dopo ogni scelta trovi una breve spiegazione. Attiva JavaScript per iniziare il quiz."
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
    "Bias": "Errore sistematico che può favorire o penalizzare un gruppo di persone.",
    "Deepfake": "Audio, foto o video modificato o creato con l’IA per far sembrare vero qualcosa che non è successo.",
    "Esposizione occupazionale": "Quanto le attività di un lavoro potrebbero cambiare grazie all’IA.",
    "Inferenza": "Fase in cui il modello usa quello che ha imparato per dare una risposta.",
    "Overfitting": "Il modello riesce bene sugli esempi di addestramento e fatica con quelli nuovi.",
    "Profilazione": "Uso automatico dei dati per fare ipotesi su abitudini o interessi di una persona.",
    "Token": "Un pezzo di testo che il modello elabora, come una parola o parte di una parola."
  }
};
