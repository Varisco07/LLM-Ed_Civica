// Generato da strumenti/indice.py
const atlante = {
  "capitoli": [
    {
      "numero": 2,
      "titolo": "Fondamenti dell’intelligenza artificiale",
      "sintesi": "Come fa la posta elettronica a capire che una mail è spam?",
      "pagina": "pages/fondamenti.html",
      "immagine": "assets/images/neural.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Come impara una macchina? Potremmo scrivere un if che blocca tutte le mail con la parola “gratis”. Funzionerebbe anche troppo bene. Finirebbe nello spam pure l’invito della scuola a un corso gratis. Fonti Deep learning · 2015 Reinforcement Learning: An Introduction · 2018"
        ],
        [
          "lettura-2",
          "Le reti neurali Con il machine learning partiamo da esempi di mail già divise tra spam e posta normale. Una rete neurale elabora i dati in più strati. Durante l’addestramento, in base agli errori, cambiano i pesi che regolano quanto contano i collegamenti tra le varie unità. Fonti Deep learning · 2015"
        ],
        [
          "lettura-3",
          "Come si verifica se ha imparato? La proviamo su altre mail. Se va benissimo sugli esempi usati per allenarla e male su quelli nuovi, potrebbe esserci overfitting . Un po’ come imparare a memoria gli esercizi e bloccarsi appena il prof cambia i dati. Fonti Are Emergent Abilities of Large Language Models a Mirage? · 2023 Training Compute-Optimal Large Language Models · 2022"
        ],
        [
          "cronologia",
          "Cronologia Cronologia dell’IA 1950 · Il gioco dell’imitazione Alan Turing propone una prova. Riusciamo a distinguere una persona da una macchina scambiando solo messaggi scritti? Fonti Computing Machinery and Intelligence · 1950 1956 · Dartmouth Al convegno di Dartmouth prende piede il termine “intelligenza artificiale”. Fonti A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence · 1955 2017 · Il Transformer Viene presentato il Transformer, l’architettura alla base di molti chatbot di oggi. Fonti Attention Is All You Need · 2017 2022 · Istruzioni e feedback I ricercatori usano le valutazioni delle persone per insegnare ai modelli a seguire meglio le istruzioni. Fonti Training language models to follow instructions with human feedback · 2022"
        ],
        [
          "domanda",
          "Domanda aperta Come proveresti il filtro su mail che non ha mai visto? Concetti correlati Dentro gli LLM Intelligenza umana e artificiale"
        ]
      ]
    },
    {
      "numero": 3,
      "titolo": "Dentro gli LLM",
      "sintesi": "Scriviamo una domanda e premiamo Invio. Come fa il chatbot a costruire la risposta?",
      "pagina": "pages/llm.html",
      "immagine": "assets/images/transformer.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come funziona un LLM? LLM sta per Large Language Model , cioè modello linguistico di grandi dimensioni. Il testo viene diviso in piccoli pezzi chiamati token. Un token può essere una parola o anche solo una parte. Il modello stima quanto è probabile ciascun token successivo. Ne viene scelto uno e il procedimento si ripete. Fonti Attention Is All You Need · 2017"
        ],
        [
          "lettura-2",
          "Perché serve il contesto? In “ho mangiato una pesca” e “sono andato a pesca” la parola pesca è identica. A cambiare il significato sono le altre parole. Nei modelli basati sul Transformer, un meccanismo chiamato attenzione aiuta a capire quali parti della frase contano di più. Fonti Attention Is All You Need · 2017 Switch Transformers · 2022"
        ],
        [
          "lettura-3",
          "Come impara e perché sbaglia Durante l’addestramento il modello fa pratica su grandi quantità di testo. Impara così bene a scrivere risposte plausibili che può inventarsi persino un libro con tanto di autore ed editore. Se dobbiamo citarlo in una ricerca, meglio controllare il catalogo della biblioteca. Fonti Training language models to follow instructions with human feedback · 2022 Attention Is All You Need · 2017"
        ],
        [
          "flusso",
          "Dal testo alla risposta Domanda Divisione in token Analisi del contesto Generazione della risposta"
        ],
        [
          "domanda",
          "Domanda aperta Un chatbot ti consiglia un libro per la tesina. Come controlli che esista davvero? Concetti correlati Fondamenti dell’intelligenza artificiale L’infrastruttura invisibile AI Safety"
        ]
      ]
    },
    {
      "numero": 4,
      "titolo": "Intelligenza umana e artificiale",
      "sintesi": "Un compagno e un chatbot danno la stessa risposta. Come facciamo a capire se sanno anche spiegarla?",
      "pagina": "pages/uomo-macchina.html",
      "immagine": "assets/images/mind.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Quando un test solo non basta Prendiamo un classico esercizio di informatica. Dobbiamo trovare il numero più grande in un array. Se partiamo da un massimo uguale a zero, con i numeri 3, 5 e 8 otteniamo 8. Sembra tutto a posto. Ora proviamo con −3, −5 e −8. Il programma restituisce zero, che nell’array non c’è nemmeno. Se l’array contiene almeno un elemento, possiamo partire dal primo valore. Sia a un compagno sia a un chatbot chiederemmo di spiegare perché questa modifica funziona. Fonti Computing Machinery and Intelligence · 1950 Consciousness in Artificial Intelligence · 2023 Levels of AGI: Operationalizing Progress on the Path to AGI · 2023"
        ],
        [
          "confronto",
          "A confronto Confronto per capacità Ecco qualche altra prova che possiamo fare in classe. Capacità Persone IA Prova in classe Memoria Ricordiamo anche grazie alle esperienze. Usa il contesto disponibile e, in alcuni casi, dati salvati. Riprendere un dettaglio dopo una lunga chat. Ragionamento Possiamo spiegare perché scegliamo una soluzione. Può proporre più soluzioni, anche sbagliate. Cambiare un dato del problema. Apprendimento Facciamo pratica e correggiamo gli errori. Può usare gli esempi dati nella chat. Provare un esercizio diverso. Creatività Partiamo anche dai nostri gusti e ricordi. Genera varianti a partire dalla richiesta. Inventare due finali per una storia. Velocità Con la pratica diventiamo più veloci. Il tempo dipende anche dai server. Cronometrare il lavoro, correzioni comprese."
        ],
        [
          "domanda",
          "Domanda aperta Cosa cambieresti nella consegna per capire se la soluzione funziona anche in un caso nuovo? Concetti correlati Una macchina può essere cosciente? Prepararsi al futuro"
        ]
      ]
    },
    {
      "numero": 5,
      "titolo": "Oltre gli LLM: AGI e ASI",
      "sintesi": "Un programma può battere un campione di scacchi. Saprebbe anche progettare il database della biblioteca?",
      "pagina": "pages/agi-asi.html",
      "immagine": "assets/images/robot.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Che cosa vuol dire AGI? Un programma per gli scacchi è un esempio di IA specializzata. Con AGI si intende un’IA generale, capace di cavarsela bene in tanti compiti diversi. Non c’è un test su cui tutti siano d’accordo per dire quando ci siamo arrivati. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Scenario ipotetico E la superintelligenza? Con ASI si immagina un’IA che superi le persone in molti campi. È un’ipotesi. Già oggi un modello può suggerire esperimenti per migliorare il software, ma poi bisogna eseguirli e controllare i risultati. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026 Energy and AI · 2025"
        ],
        [
          "domanda",
          "Domanda aperta Se un’IA propone un esperimento, chi dovrebbe decidere se farlo partire? Concetti correlati AI Safety Scenari futuri"
        ]
      ]
    },
    {
      "numero": 6,
      "titolo": "L’infrastruttura invisibile",
      "sintesi": "Il chatbot si apre sul telefono, ma dove vengono fatti i calcoli?",
      "pagina": "pages/infrastrutture.html",
      "immagine": "assets/images/datacenter.svg",
      "sezioni": [
        [
          "lettura-1",
          "I centri dati Quando usiamo un chatbot online, la richiesta di solito arriva a un data center, un edificio pieno di server. Per fare tanti calcoli insieme si usano spesso le GPU, i processori che troviamo anche nelle schede video. Fonti Energy and AI · 2025 AI Index Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Addestramento e inferenza L’addestramento è la fase in cui il modello impara dagli esempi. Quando risponde alle nostre domande siamo nella fase di inferenza. In entrambi i casi i server consumano corrente e si scaldano. Per raffreddarli alcuni impianti usano anche acqua. Fonti Attention Is All You Need · 2017 Training Compute-Optimal Large Language Models · 2022 LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale · 2022 AI Index Report 2026 · 2026"
        ],
        [
          "domanda",
          "Domanda aperta Se il chatbot gira su un server, perché ci interessa quanta energia consuma? Concetti correlati Dentro gli LLM Potere e società"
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
          "In pratica Un lavoro è fatto di tanti compiti Pensiamo al sito della biblioteca. Prima di scrivere il codice dobbiamo capire chi può registrare un prestito, poi progettare le tabelle e infine fare le prove. L’IA può darci una mano in tutte queste fasi, ma non allo stesso modo. Fonti Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Chi controlla il codice? Un chatbot può scrivere una query SQL corretta che restituisce i libri sbagliati. Se chiediamo solo quelli disponibili e nell’elenco ne compare uno già in prestito, la query gira, ma il sito ha un problema. Fonti Generative AI at Work · 2023 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "professioni",
          "Sei professioni a confronto Apri una scheda per vedere quali compiti potrebbero cambiare. Sviluppatore software · Tecnologia Dove può aiutare l’IA Preparare test e commenti Dove serve una persona Capire cosa chiede il cliente Competenze da sviluppare Provare e correggere il codice Cosa potrebbe cambiare Più tempo per controllare i casi difficili Medico · Salute Dove può aiutare l’IA Riordinare gli appunti Dove serve una persona Visitare il paziente Competenze da sviluppare Spiegare una diagnosi Cosa potrebbe cambiare Più tempo per le visite Insegnante · Servizi Dove può aiutare l’IA Preparare esercizi Dove serve una persona Capire perché uno studente è in difficoltà Competenze da sviluppare Adattare una spiegazione alla classe Cosa potrebbe cambiare Più tempo per seguire i singoli studenti Traduttore · Servizi Dove può aiutare l’IA Preparare una prima traduzione Dove serve una persona Cogliere una battuta o un doppio senso Competenze da sviluppare Riconoscere il tono giusto Cosa potrebbe cambiare Più lavoro di revisione Giornalista · Media Dove può aiutare l’IA Trascrivere un’intervista Dove serve una persona Verificare una notizia con le fonti Competenze da sviluppare Controllare dati e citazioni Cosa potrebbe cambiare Più tempo per le interviste Operatore di fabbrica · Industria Dove può aiutare l’IA Segnalare difetti visibili Dove serve una persona Decidere come affrontare un guasto imprevisto Competenze da sviluppare Leggere i dati dei sensori Cosa potrebbe cambiare Meno controlli ripetitivi"
        ],
        [
          "grafici",
          "Quanto lavoro è esposto all’IA generativa? L’Organizzazione internazionale del lavoro (ILO) ha stimato nel 2025 quanti lavoratori svolgono mansioni su cui può intervenire l’IA generativa. È questo il senso di “esposizione”. Se cambia una parte del lavoro, non significa che sparirà l’intera professione. Nei Paesi a basso reddito l’esposizione riguarda l’11% dell’occupazione, contro il 34% in quelli ad alto reddito. Nel mondo la fascia di massima esposizione comprende il 4,7% dell’occupazione femminile e il 2,4% di quella maschile. Fonte e metodologia · ILO, 2025"
        ],
        [
          "domanda",
          "Domanda aperta Se l’IA fa gli esercizi più semplici, come fa un programmatore alle prime armi a fare esperienza? Concetti correlati Un’economia senza lavoro? Prepararsi al futuro"
        ]
      ]
    },
    {
      "numero": 8,
      "titolo": "Un’economia senza lavoro?",
      "sintesi": "Se un’azienda produce il doppio nello stesso tempo, chi ci guadagna?",
      "pagina": "pages/economia.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Produrre di più basta? Un laboratorio assembla dieci PC al giorno. Con nuovi strumenti riesce ad assemblarne venti nelle stesse ore. È aumentata la produttività. Per venderli tutti, però, servono anche venti clienti disposti a comprarli. Fonti Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Come distribuire i vantaggi? L’azienda potrebbe abbassare il prezzo dei PC, aumentare gli stipendi o tenere per sé il guadagno. Se gli ordini restano dieci, potrebbe anche concordare con i dipendenti un orario più corto. La tecnologia da sola non decide come dividere i vantaggi. Fonti The employment effects of a guaranteed income · 2024 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019 Energy and AI · 2025"
        ],
        [
          "domanda",
          "Domanda aperta Tu preferiresti uno stipendio più alto o uscire prima dal lavoro a parità di paga? Concetti correlati Il futuro del lavoro Il significato dell’essere umano"
        ]
      ]
    },
    {
      "numero": 9,
      "titolo": "Potere e società",
      "sintesi": "Mandiamo un curriculum per il primo lavoro. Un software ci scarta prima del colloquio. A chi chiediamo spiegazioni?",
      "pagina": "pages/societa.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Quanto dipendiamo da un fornitore? Se domani la scuola cambiasse registro elettronico, riuscirebbe a trasferire tutti i voti e le assenze? Dipende da come si possono esportare i dati e da chi sa gestirli. Se soltanto il fornitore riesce a leggerli, cambiare piattaforma diventa complicato. Fonti AI Index Report 2026 · 2026 Recommendation on the Ethics of Artificial Intelligence · 2021 AI Risk Management Framework · 2023"
        ],
        [
          "etica",
          "Etica dell’IA e privacy Che succede se qualcuno pubblica una chat privata? E cosa sappiamo davvero dell’IA che usano i governi? Vai al capitolo Etica →"
        ],
        [
          "diritti",
          "AI Act e Costituzione italiana Due persone hanno le stesse competenze. Il software ne scarta una perché per due anni ha smesso di lavorare per assistere un familiare. È un criterio giusto? Come si valuta il rischio in Europa? L’AI Act è il regolamento europeo sull’IA. Per esempio, a scuola vieta di usare l’IA per dedurre le emozioni dai dati biometrici, salvo motivi medici o di sicurezza. I sistemi che decidono quali candidati scartare rientrano di solito tra quelli ad alto rischio. Le regole europee prevedono controlli sui dati e una persona in grado di intervenire e correggere la decisione. Tre domande dalla Costituzione Articolo 3 · Il criterio è equo? L’articolo 3 parla di uguaglianza. Possiamo fare una prova con due curriculum inventati, identici tranne che per la pausa. Se cambia il risultato, chiediamoci perché. Articoli 4 e 35 · Chi può lavorare e formarsi? La Costituzione riconosce il diritto al lavoro e tutela la formazione dei lavoratori. Se in azienda arriva un nuovo software, chi insegna a usarlo a chi lavora già lì? Articolo 41 · Quali limiti ha l’impresa? Un’impresa è libera di organizzarsi, ma deve rispettare anche la dignità, la libertà e la sicurezza delle persone. Quanto conta il tempo risparmiato se nessuno può contestare uno scarto ingiusto? In classe proviamo a metterci prima nei panni di chi cerca lavoro e poi di chi assume. Come organizzeremmo un secondo controllo? AI Act · EUR-Lex Costituzione · Senato"
        ],
        [
          "domanda",
          "Domanda aperta Cosa vorresti sapere se un programma scartasse il tuo curriculum? Concetti correlati AI Safety L’infrastruttura invisibile"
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
          "Etica dell’IA e privacy Quando i dati personali diventano un’arma Un compagno ti scrive in privato per chiederti una mano. Il giorno dopo nella chat di classe gira un riassunto fatto con l’IA. Il nome non c’è, ma da un dettaglio si capisce subito chi è. Magari a te quella cosa l’avrebbe raccontata volentieri. A tutta la classe, no. Anche solo minacciare di pubblicare uno screenshot può diventare un modo per ricattare qualcuno. Che cosa cambia con l’IA? Stai facendo una ricerca sull’ansia prima della maturità. Una piattaforma potrebbe dedurre che sei in ansia e mostrarti pubblicità di corsi per superarla. Si chiama profilazione. In questo caso il sistema avrebbe preso un abbaglio."
        ],
        [
          "governi",
          "I governi hanno un’IA più potente di quelle che usiamo noi? Non lo sappiamo. Un governo potrebbe avere sistemi specializzati che noi non possiamo provare. Il fatto che siano segreti, però, non dimostra che siano più potenti dei modelli pubblici. Prendiamo il traffico. Un programma collegato ai sensori stradali può prevedere le code meglio di un chatbot che non riceve quei dati. Per fare un confronto serio dovremmo dare a entrambi gli stessi dati e lo stesso compito."
        ],
        [
          "sorveglianza",
          "Chi controlla chi ci osserva? Un conto è cercare una persona scomparsa. Un altro è registrare i nomi di tutti quelli che partecipano a una manifestazione. Se sapessi di finire in quell’elenco, andresti lo stesso in piazza? L’articolo 17 della Costituzione tutela il diritto di riunirsi pacificamente e senza armi. L’AI Act, all’articolo 5, vieta in generale alla polizia di identificare a distanza le persone in tempo reale con dati biometrici negli spazi pubblicamente accessibili. Sono previste eccezioni rigorose, come la ricerca mirata di persone scomparse. Informazione e propaganda Un video falso può attribuire a un candidato parole mai dette. Prima di condividerlo, cerca la registrazione completa e confrontala con fonti indipendenti. Fonti AI Act · art. 5 Costituzione · art. 17 AI Act e Costituzione italiana"
        ],
        [
          "casi",
          "Tre casi da discutere in classe Prima di aprire la scheda, proviamo a dire cosa faremmo noi. Deepfake · Un vocale sembra autentico. Lo inoltri? In un audio un compagno sembra insultare un docente. Un deepfake può imitare la sua voce e attribuirgli parole che non ha mai detto. Anche inoltrare il file per chiedere «Secondo voi è vero?» può danneggiare la sua reputazione. Una scelta possibile. Ferma la diffusione e verifica in privato con la persona coinvolta. Se ci sono minacce, conserva i riferimenti al messaggio, chiedi aiuto a un adulto di fiducia e segnala il contenuto alla piattaforma. Discriminazione · Pochi accessi significano poco impegno? Una ragazza scarica il materiale il lunedì e studia offline perché a casa la connessione va male. Per il programma della scuola si collega troppo poco. Da questo possiamo davvero dire che non studia? Chi deve controllare? La scuola decide come usare la segnalazione. Prima di giudicare, il docente può parlare con la ragazza e guardare gli esercizi che ha fatto. Sorveglianza · Rinunceresti a fare una domanda? Immagina che ogni domanda fatta a un tutor digitale resti visibile ai docenti per cinque anni. Chiederesti ancora aiuto su un argomento che ti mette in imbarazzo? Sentirsi osservati può cambiare il modo in cui si studia. Un’alternativa. Se alla classe serve sapere quali argomenti ripassare, al docente potrebbe bastare un riepilogo per argomento, senza nomi né frasi che rendano riconoscibili i singoli studenti."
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
      "titolo": "AI Safety",
      "sintesi": "Un assistente può scrivere una mail al posto nostro. Gli lasceremmo anche premere “Invia”?",
      "pagina": "pages/ai-safety.html",
      "immagine": "assets/images/shield.svg",
      "sezioni": [
        [
          "lettura-1",
          "In pratica Due persone con lo stesso nome Chiediamo a un assistente di mandare un file a Marco. In rubrica ci sono due Marco. Se il programma sceglie da solo e sbaglia, il file finisce alla persona sbagliata. Fonti AI Risk Management Framework · 2023 Goal Misgeneralization in Deep Reinforcement Learning · 2022"
        ],
        [
          "lettura-2",
          "Come si riducono i rischi? In laboratorio potremmo provare con due contatti finti. Il programma dovrebbe fermarsi, mostrarci i due indirizzi e aspettare la conferma. Questo è un esempio di supervisione umana. Fonti AI Risk Management Framework · 2023 International AI Safety Report 2026 · 2026 Regolamento (UE) 2024/1689 · 2024"
        ],
        [
          "domanda",
          "Domanda aperta Quale controllo metteresti prima del pulsante “Invia”? Concetti correlati Oltre gli LLM: AGI e ASI Potere e società"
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
          "Questione irrisolta Cosa capiamo da una chat? Prima di un’interrogazione possiamo dire che siamo agitati e sentire lo stomaco chiuso. Un chatbot può descrivere benissimo quella sensazione. Dal testo, però, non possiamo sapere se la prova davvero. Il test di Turing valuta se una macchina riesce a conversare in modo convincente. Superarlo non dimostra che la macchina provi emozioni. Fonti Computing Machinery and Intelligence · 1950 Minds, brains, and programs · 1980 Consciousness in Artificial Intelligence · 2023"
        ],
        [
          "esperimenti",
          "Due programmi, stessa risposta Immagina due programmi che rispondono allo stesso modo. Il primo cerca frasi già pronte in una tabella, il secondo genera la risposta parola per parola. Sapere come funzionano cambia il tuo giudizio? Se giudichi il comportamento, entrambi superano la stessa prova descritta. Se conta l’organizzazione causale, chiediti quali osservazioni potrebbero rivelare una differenza. Quali indizi considereresti pertinenti per valutare l’esperienza soggettiva?"
        ],
        [
          "domanda",
          "Domanda aperta Che prova ti convincerebbe che una macchina può provare emozioni? Concetti correlati Intelligenza umana e artificiale Il significato dell’essere umano"
        ]
      ]
    },
    {
      "numero": 13,
      "titolo": "Il significato dell’essere umano",
      "sintesi": "Se l’IA sa già fare una cosa, ha ancora senso impararla?",
      "pagina": "pages/umanita.html",
      "immagine": "assets/images/human.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Perché ci teniamo a farlo noi? Un software può generare una canzone in pochi secondi. Eppure c’è chi passa un pomeriggio a imparare quattro accordi per suonare con gli amici. Parte del divertimento sta proprio nel riuscirci. Vale anche per il lavoro. Oltre allo stipendio ci sono i colleghi, le responsabilità e la soddisfazione di risolvere un problema. La dignità di una persona non dipende da quanto produce. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
        ],
        [
          "lettura-2",
          "Prospettive Creatività e merito Se due studenti consegnano lo stesso programma, il prof può chiedere a entrambi di modificarlo al momento. È lì che si vede chi sa dove mettere le mani. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
        ],
        [
          "domanda",
          "Domanda aperta Che cosa continueresti a fare anche se l’IA riuscisse a farlo meglio? Concetti correlati Un’economia senza lavoro? Conclusioni e dibattito"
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
          "Come leggere gli scenari Per ogni anno abbiamo immaginato due situazioni possibili. Le date servono solo a dare un’idea dei tempi. Fonti Energy and AI · 2025 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 International AI Safety Report 2026 · 2026"
        ],
        [
          "scenari",
          "Sei scenari futuri 2030 · Scuola Scenario A Un tutor digitale ci propone esercizi diversi in base agli errori che facciamo. Il prof vede dove ci blocchiamo e riprende l’argomento in classe. Scenario B Il tutor è a pagamento. Chi può permetterselo fa pratica anche a casa, gli altri restano senza questo aiuto. 2035 · Lavoro Scenario A Le imprese usano il tempo risparmiato con l’IA per formare i dipendenti e ridurre gli straordinari. Scenario B Le aziende affidano all’IA i compiti che prima davano ai nuovi assunti. Per chi ha appena finito la scuola diventa più difficile fare esperienza. 2040 · Servizi pubblici Scenario A Un assistente ci guida nella compilazione di un modulo online. Se abbiamo un problema, possiamo parlare con un operatore. Scenario B Gli sportelli chiudono. Chi non ha una connessione o non sa usare il servizio fatica a ottenere aiuto."
        ],
        [
          "domanda",
          "Domanda aperta Quale di questi cambiamenti ti sembra più probabile, e perché? Concetti correlati Oltre gli LLM: AGI e ASI Un’economia senza lavoro? Prepararsi al futuro"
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
          "Essenziale Come raccontare un progetto Se a un colloquio portassimo il filtro antispam, potremmo far vedere due versioni. Una usa una lista di parole, l’altra impara dagli esempi. Per confrontarle useremmo le stesse mail e conteremmo gli errori, comprese le mail importanti finite nel cestino. Per scegliere cosa studiare dopo la quinta, può essere utile guardare i progetti di laboratorio oltre ai nomi dei corsi. Fonti Computer Science Curricula 2023 · 2024 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "percorsi",
          "A confronto Confronta quattro percorsi Percorso Fondamenti Cosa impari Sbocchi Dove aiuta l’IA Informatica Algoritmi e linguaggi Trovare errori nel codice Sviluppo software Scrivere test Cybersecurity Reti e sistemi Proteggere i dati Sicurezza informatica Ordinare le segnalazioni Data Science Statistica e dati Leggere i risultati Analisi dei dati Preparare grafici Robotica Sensori e motori Programmare i movimenti Automazione industriale Simulare un percorso"
        ],
        [
          "domanda",
          "Domanda aperta Quale progetto porteresti al tuo primo colloquio? Come lo presenteresti? Concetti correlati Il futuro del lavoro Fondamenti dell’intelligenza artificiale"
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
          "Domanda aperta Un dato sul lavoro negli Stati Uniti vale anche per l’Italia? Cosa controlleresti? Concetti correlati Fondamenti dell’intelligenza artificiale AI Safety"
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
          "L’IA a scuola Il nostro punto di vista Secondo noi l’IA è un ottimo strumento, ma va usata con un po’ di testa. Se appena ci blocchiamo ci facciamo dare la soluzione, alla lunga rischiamo di diventare più svogliati. Tanto abbiamo già tutto pronto. Prendiamo un programma che si blocca quando la lista è vuota. Possiamo farci riscrivere tutto il codice oppure chiedere perché va in errore proprio in quel caso. Se scegliamo la seconda strada, dobbiamo ancora pensarci noi, correggerlo e riprovarlo. Per noi la prova arriva quando il prof cambia la consegna. A quel punto si vede se abbiamo capito il passaggio che ci mancava."
        ],
        [
          "sviluppo",
          "Le difficoltà dello sviluppo Il sito funzionava sul computer, ma online dava errore 404 Sul PC il sito si apriva, ma su GitHub la pubblicazione si fermava con un errore 404. Il problema era nelle impostazioni. Con il nostro piano GitHub Pages funzionava solo con un repository pubblico. Una volta cambiata la visibilità e selezionato GitHub Actions, il sito è andato online. La modalità chiara lasciava le immagini al buio Quando passavamo al tema chiaro, le immagini restavano scure. Lo sfondo era dentro i file. Per la sfera abbiamo usato un’altra versione su bianco, mentre per i diagrammi SVG abbiamo cambiato i colori nel codice."
        ],
        [
          "uso-ia",
          "Come abbiamo usato l’IA Anche per questo sito ci siamo fatti aiutare dall’IA. Noi abbiamo scelto le funzioni da aggiungere, fatto notare il problema delle immagini e spiegato cosa pensiamo dell’IA a scuola. ChatGPT e Codex ci hanno aiutato a scrivere i testi e il codice, fare le prove nel browser e pubblicare il sito. ImageGen ha creato le due versioni della sfera. Anche il testo della nostra opinione è stato rielaborato con l’IA partendo da quello che abbiamo detto. Chi vuole controllare i dati può partire dalla bibliografia . Per vedere come è cambiato il sito, si può consultare la cronologia delle modifiche ."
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
