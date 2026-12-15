// Generato da strumenti/indice.py
const atlante = {
  "capitoli": [
    {
      "numero": 2,
      "titolo": "Come impara l’IA?",
      "sintesi": "L’intelligenza artificiale può imparare a riconoscere schemi negli esempi. Un filtro antispam, per esempio, usa le mail già classificate per capire quali nuovi messaggi potrebbero essere indesiderati.",
      "pagina": "pages/fondamenti.html",
      "immagine": "assets/images/neural.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Come impara una macchina? Come separiamo le mail che ci interessano dalla pubblicità indesiderata, cioè lo spam? Una prima idea è dare al computer una regola precisa. Gli diciamo di bloccare ogni mail che contiene la parola “gratis”. Poi la scuola ci invita a un corso gratis e il filtro blocca anche quella mail. La regola è troppo rigida. Fonti Deep learning · 2015 Reinforcement Learning: An Introduction · 2018"
        ],
        [
          "lettura-2",
          "Le reti neurali Una rete neurale è un sistema che impara dagli esempi. Le mostriamo tante mail e per ognuna le diciamo se è spam. All’inizio la rete sbaglia spesso. Confrontando le sue risposte con quelle giuste, impara quali indizi contano di più. Per esempio, “gratis” da solo dice poco. Se la stessa mail ci chiede anche di aprire un link e inserire la password, abbiamo un motivo in più per dubitare. Questo modo di imparare dagli esempi si chiama machine learning . Fonti Deep learning · 2015"
        ],
        [
          "lettura-3",
          "Come si verifica se ha imparato? Proviamo il filtro su mail nuove. Se riconosce bene solo quelle che ha già visto, forse ha imparato gli esempi a memoria. È come saper rifare un esercizio e bloccarsi appena il prof cambia i numeri. In informatica si chiama overfitting . Fonti Are Emergent Abilities of Large Language Models a Mirage? · 2023 Training Compute-Optimal Large Language Models · 2022"
        ],
        [
          "cronologia",
          "Cronologia Cronologia dell’IA All’inizio ci si chiedeva se un computer potesse sostenere una conversazione. Le tappe qui sotto mostrano come siamo arrivati ai chatbot che usiamo oggi. 1950 · Il gioco dell’imitazione Alan Turing propone una prova. Riusciamo a distinguere una persona da una macchina scambiando solo messaggi scritti? Fonti Computing Machinery and Intelligence · 1950 1956 · Dartmouth Al convegno di Dartmouth prende piede il termine “intelligenza artificiale”. Fonti A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence · 1955 2017 · Il Transformer I ricercatori presentano il Transformer, un modo per costruire modelli che tengono conto di come le parole sono legate tra loro. Molti chatbot lo usano. Fonti Attention Is All You Need · 2017 2022 · Come migliorare le risposte Le persone confrontano più risposte alla stessa domanda e indicano quelle più utili. I ricercatori usano queste scelte per migliorare il modello. Fonti Training language models to follow instructions with human feedback · 2022"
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
      "sintesi": "LLM significa Large Language Model, cioè modello linguistico di grandi dimensioni. È il sistema che permette a molti chatbot di costruire una risposta in base a quello che scriviamo.",
      "pagina": "pages/llm.html",
      "immagine": "assets/images/transformer.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come funziona un LLM? Quando scriviamo a un chatbot, il modello divide il messaggio in piccoli pezzi chiamati token. Un token può essere una parola intera o solo una parte. Il modello usa i pezzi che ha già letto per scegliere come iniziare la risposta. Fonti Attention Is All You Need · 2017"
        ],
        [
          "lettura-2",
          "Perché serve il contesto? Leggiamo “mangio una pesca” e “vado a pesca”. La parola “pesca” è la stessa, ma dal verbo capiamo se si parla di un frutto o di un’attività. Anche il modello tiene conto delle parole intorno. Il sistema che gli permette di dare più importanza ad alcune parole si chiama attenzione. Fonti Attention Is All You Need · 2017 Switch Transformers · 2022"
        ],
        [
          "lettura-3",
          "Come impara e perché sbaglia Per imparare, il modello si esercita su tanti testi. Immaginiamo di coprire l’ultima parola di una frase e provare a indovinarla. Il modello fa qualcosa di simile. Ogni volta confronta la sua previsione con il testo originale e usa gli errori per migliorare. Una frase può suonare bene anche se è falsa. Per esempio, un chatbot può inventarsi il titolo di un libro e il nome di chi lo ha scritto. Prima di citarlo in una ricerca, controlliamo se esiste davvero nel catalogo di una biblioteca. Fonti Training language models to follow instructions with human feedback · 2022 Attention Is All You Need · 2017"
        ],
        [
          "flusso",
          "Dal testo alla risposta Scriviamo “La capitale italiana è”. Il modello può continuare con “Roma”. A quel punto tiene conto anche di “Roma” per scegliere cosa scrivere dopo. Ripete questo passaggio fino alla fine della risposta. Domanda Divisione in token Quali parole contano? Risposta, un pezzo alla volta Prova nel laboratorio"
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
      "sintesi": "Un programma scritto da un chatbot può funzionare al primo tentativo e avere comunque un errore. Per scoprirlo, proviamo a cambiare i dati e decidiamo prima quale risultato ci aspettiamo.",
      "pagina": "pages/uomo-macchina.html",
      "immagine": "assets/images/mind.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Quando un test solo non basta Chiediamo a un chatbot di scrivere un programma che trovi il numero più grande di una lista. Il programma parte da zero e, ogni volta che incontra un numero più alto, lo tiene al posto del precedente. Con 2, 5 e 8 otteniamo 8. Sembra tutto a posto. Ora proviamo con −3, −5 e −8. Nessuno supera zero, quindi il programma risponde 0. Ma lo zero non è nemmeno nella lista! Per risolvere il problema, se la lista contiene almeno un numero, partiamo dal primo. Stavolta otteniamo −3. Fonti Computing Machinery and Intelligence · 1950 Consciousness in Artificial Intelligence · 2023 Levels of AGI: Operationalizing Progress on the Path to AGI · 2023"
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
      "sintesi": "Un programma specializzato può batterci a scacchi. Con AGI si immagina un’IA capace di imparare anche compiti molto diversi tra loro. Con ASI si immagina che riesca a superarci in quasi tutti.",
      "pagina": "pages/agi-asi.html",
      "immagine": "assets/images/robot.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Che cosa vuol dire AGI? AGI vuol dire intelligenza artificiale generale. L’idea è che un’IA sappia usare quello che ha imparato anche quando si trova davanti a un problema nuovo. Per esempio, un programma sa gestire i prestiti dei libri. Se gli chiediamo di organizzare quelli dei tablet, deve capire da solo cosa cambia. Per un tablet conta anche se è carico e se viene restituito con il caricatore. Questo è un piccolo esempio di come si può adattare una soluzione a un problema diverso. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Un’ipotesi per il futuro E la superintelligenza? ASI è la sigla inglese per superintelligenza artificiale. Immaginiamo un’IA che superi anche gli esperti in quasi tutti i campi. Per ora è un’ipotesi. Un computer può già battere un campione di scacchi. Per parlare di superintelligenza dovrebbe anche saper fare meglio dei migliori ingegneri, programmatori e ricercatori nei loro rispettivi lavori. Fonti Levels of AGI: Operationalizing Progress on the Path to AGI · 2023 World Models · 2018 International AI Safety Report 2026 · 2026 Energy and AI · 2025"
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
      "sintesi": "Quando usiamo un chatbot online, il telefono di solito invia il messaggio a un server. Quel computer fa i calcoli e ci rimanda la risposta. Anche una semplice chat richiede energia.",
      "pagina": "pages/infrastrutture.html",
      "immagine": "assets/images/datacenter.svg",
      "sezioni": [
        [
          "lettura-1",
          "I centri dati Un centro dati è un edificio pieno di computer collegati tra loro. Quelli che ricevono le nostre richieste e ci mandano le risposte si chiamano server. Consumano corrente e producono calore, un po’ come il nostro PC quando lavora molto. Serve energia anche per raffreddarli. Proviamo a togliere la connessione. Possiamo ancora scrivere nella casella, ma la domanda non arriva al server. Se invece il modello è installato sul dispositivo, può rispondere anche senza Internet. Fonti Energy and AI · 2025 AI Index Report 2026 · 2026"
        ],
        [
          "lettura-2",
          "Imparare e rispondere Ci sono due momenti diversi. Prima il modello impara dagli esempi. Questa fase si chiama addestramento. Poi usa quello che ha imparato per rispondere a una richiesta. Questa seconda fase si chiama inferenza. Pensiamo a un traduttore. Per imparare, il modello confronta tante frasi in inglese con le loro traduzioni in italiano. Quando gli mandiamo una frase nuova, usa quello che ha imparato per tradurla. Anche questo passaggio consuma corrente. Fonti Attention Is All You Need · 2017 Training Compute-Optimal Large Language Models · 2022 LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale · 2022 AI Index Report 2026 · 2026"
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
      "sintesi": "Un lavoro comprende tante attività. L’IA può aiutare un programmatore a scrivere il codice, ma qualcuno deve ancora capire cosa serve al cliente e controllare il risultato.",
      "pagina": "pages/lavoro.html",
      "immagine": "assets/images/work.svg",
      "sezioni": [
        [
          "lettura-1",
          "In pratica Un lavoro è fatto di tanti compiti La scuola ci chiede un sito per i prestiti dei libri. Prima di scrivere il codice dobbiamo capire chi può registrare un prestito e quando un libro torna disponibile. Fonti Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Chi controlla il codice? Chiediamo al chatbot un comando SQL, cioè un’istruzione per cercare dati nel nostro archivio. Vogliamo vedere solo i libri disponibili. Il comando parte senza errori, ma mostra anche quelli già in prestito. Come ce ne accorgiamo? Mettiamo nell’archivio solo due libri. Uno è sullo scaffale e l’altro è in prestito. Sappiamo già che dovrebbe comparire solo il primo. Se li vediamo entrambi, controlliamo dove il comando verifica se il libro è disponibile. Fonti Generative AI at Work · 2023 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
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
      "sintesi": "La produttività indica quanto riusciamo a produrre con le risorse che abbiamo. Se l’IA ci fa risparmiare tempo, l’azienda può usarlo per produrre di più oppure per ridurre le ore di lavoro.",
      "pagina": "pages/economia.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Produrre di più basta? Immaginiamo che in un laboratorio l’IA ci aiuti a leggere i risultati dei test sui PC. Passiamo meno tempo a cercare i guasti e possiamo dedicarne di più al montaggio. Prima, in una giornata, montavamo 10 PC. Adesso ne montiamo 20 con lo stesso numero di persone e di ore. Abbiamo fatto il doppio del lavoro nello stesso tempo. È questo che intendiamo quando diciamo che la produttività è raddoppiata. Fonti Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019"
        ],
        [
          "lettura-2",
          "Chi decide come usare i soldi risparmiati? Se produrre ogni PC costa meno, l’azienda può abbassare il prezzo. In quel caso risparmiano i clienti. Se invece aumenta gli stipendi, ci guadagna chi monta i computer. Può anche tenere per sé quello che ha risparmiato. Se i clienti continuano a ordinare solo 10 PC al giorno, montarne altri 10 significa riempire il magazzino. Si potrebbe invece usare il tempo rimasto per fare riparazioni o finire il turno prima. Fonti The employment effects of a guaranteed income · 2024 Automation and New Tasks: How Technology Displaces and Reinstates Labor · 2019 Energy and AI · 2025"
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
      "sintesi": "Quando un programma decide quali curriculum far leggere a un’azienda, può escludere persone preparate. Per questo conta sapere quali criteri usa e chi può correggere un errore.",
      "pagina": "pages/societa.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Possiamo cambiare registro elettronico? La scuola vuole cambiare registro elettronico. Se solo il vecchio fornitore sa leggere il file dei voti, come facciamo a portarli sul nuovo registro? Prima di scegliere un registro, la scuola può chiedere una prova. Riesce a scaricare i voti e ad aprirli con un altro programma? Se ci riesce, potrà cambiare registro senza ricopiare tutti i voti a mano. Fonti AI Index Report 2026 · 2026 Recommendation on the Ethics of Artificial Intelligence · 2021 AI Risk Management Framework · 2023"
        ],
        [
          "etica",
          "Etica dell’IA e privacy Un registro elettronico contiene voti, assenze e informazioni personali. Se la scuola vuole usare un’IA per capire chi ha bisogno di aiuto, deve prima chiedersi quali dati servono e chi potrà leggerli. Che succede se qualcuno pubblica una chat privata? E cosa sappiamo davvero dell’IA che usano i governi? Vai al capitolo Etica →"
        ],
        [
          "diritti",
          "AI Act e Costituzione italiana Due persone si candidano per lo stesso lavoro. Una si è fermata per due anni per aiutare un familiare. Il programma legge quella pausa nel curriculum e la scarta prima del colloquio. Il programma sa quanto è durata la pausa, ma non sa se quella persona è ancora brava nel suo lavoro. Per scoprirlo, chi assume potrebbe far fare a entrambe la stessa prova pratica. Come si valuta il rischio in Europa? L’AI Act è la legge europea che stabilisce come si può usare l’IA. Le regole cambiano in base al rischio per le persone. Per esempio, a scuola in genere è vietato usare l’IA per capire dal volto di uno studente come si sente. Ci sono eccezioni per motivi medici o di sicurezza. Usare l’IA per scegliere chi chiamare a un colloquio è di solito considerato ad alto rischio. Un errore può costare a qualcuno un’occasione di lavoro. Per questo la legge prevede che si controllino i dati e che una persona possa intervenire. Tre domande dalla Costituzione Articolo 3 · La scelta è giusta? L’articolo 3 parla di uguaglianza. Possiamo fare una prova con due curriculum inventati, identici tranne che per la pausa. Se cambia il risultato, chiediamoci perché. Articoli 4 e 35 · Chi può lavorare e formarsi? La Costituzione riconosce il diritto al lavoro e tutela la formazione dei lavoratori. Se in azienda arriva un nuovo software, chi insegna a usarlo a chi lavora già lì? Articolo 41 · Quali limiti ha l’impresa? Un’azienda è libera di organizzare il lavoro, ma deve rispettare la sicurezza, la libertà e la dignità delle persone. Se un programma ci scarta per errore, a chi possiamo chiedere di rileggere il nostro curriculum? In classe proviamo a metterci prima nei panni di chi cerca lavoro e poi di chi assume. Come organizzeremmo un secondo controllo? AI Act · EUR-Lex Costituzione · Senato"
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
      "sintesi": "Usare l’IA in modo responsabile significa anche pensare alle conseguenze per gli altri. Se copiamo una chat privata in un servizio online, condividiamo anche i dati di chi ci ha scritto.",
      "pagina": "pages/etica.html",
      "immagine": "assets/images/shield.svg",
      "sezioni": [
        [
          "etica",
          "Etica dell’IA e privacy Quando i dati personali diventano un’arma Un compagno ti racconta un problema in chat. Se qualcuno usa uno screenshot per ricattarlo, un messaggio privato diventa un’arma. Anche se vuoi solo chiedere consiglio a un chatbot, evita di incollare la chat. Puoi fare una domanda generica senza raccontare i fatti suoi. Che cosa cambia con l’IA? Facciamo una ricerca sull’ansia prima della maturità per un compito di gruppo. Poco dopo vediamo pubblicità di corsi contro l’ansia. Il sito potrebbe aver usato le nostre ricerche per indovinare cosa ci interessa. Si chiama profilazione. In questo caso ha scambiato il tema del compito per un problema nostro."
        ],
        [
          "governi",
          "I governi hanno un’IA più potente di quelle che usiamo noi? Non lo sappiamo. Un governo potrebbe usare programmi che noi non possiamo provare. Tenerli segreti non dimostra che siano più potenti. Un programma che riceve dati dalle strade può prevedere le code meglio di un chatbot che non li ha. Per confrontarli dovremmo dare a entrambi gli stessi dati."
        ],
        [
          "sorveglianza",
          "Chi controlla chi ci osserva? Andresti a una manifestazione se sapessi che una telecamera può riconoscerti e mettere il tuo nome in un elenco? L’articolo 17 della Costituzione ci dà il diritto di riunirci pacificamente e senza armi. Per esempio, possiamo partecipare a una manifestazione. In generale, l’AI Act vieta alla polizia di usare l’IA per riconoscere a distanza, in tempo reale, i volti delle persone nei luoghi aperti al pubblico. La legge ammette alcune eccezioni precise, come la ricerca di una persona scomparsa. Informazione e propaganda Un video falso può attribuire a un candidato parole mai dette. Prima di condividerlo, cerca la registrazione completa e confrontala con fonti indipendenti. Fonti AI Act · art. 5 Costituzione · art. 17 AI Act e Costituzione italiana"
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
      "sintesi": "Un assistente che può inviare messaggi o modificare file può anche fare danni per errore. Per usarlo in sicurezza possiamo limitare quello che gli è permesso fare e chiedere conferma prima di agire.",
      "pagina": "pages/ai-safety.html",
      "immagine": "assets/images/shield.svg",
      "sezioni": [
        [
          "lettura-1",
          "In pratica Due persone con lo stesso nome Chiediamo all’assistente di mandare a Marco un file con i voti del gruppo. In rubrica ci sono Marco Rossi e Marco Bianchi. Noi sappiamo a chi va il file, ma nella richiesta abbiamo scritto solo “Marco”. Una bozza sbagliata si può correggere. Una volta spedito il file, invece, l’altro Marco potrebbe averlo già letto. Per questo è importante decidere dove l’assistente deve fermarsi. Fonti AI Risk Management Framework · 2023 Goal Misgeneralization in Deep Reinforcement Learning · 2022"
        ],
        [
          "lettura-2",
          "Come si riducono i rischi? Facciamo una prova con due indirizzi finti. Quando scriviamo “Manda il file a Marco”, l’assistente dovrebbe farci scegliere tra i due indirizzi. Prima di inviare la mail dovrebbe mostrarci il nome, l’indirizzo e il file allegato. Proviamo anche a premere “Annulla” e controlliamo che la posta inviata sia vuota. Se il file parte lo stesso, il pulsante di conferma non ci protegge davvero. Fonti AI Risk Management Framework · 2023 International AI Safety Report 2026 · 2026 Regolamento (UE) 2024/1689 · 2024"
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
      "sintesi": "Essere coscienti significa, tra le altre cose, provare qualcosa in prima persona. Un chatbot può descrivere la paura in modo convincente. Leggere quella frase non basta per sapere se la prova davvero.",
      "pagina": "pages/coscienza.html",
      "immagine": "assets/images/mind.svg",
      "sezioni": [
        [
          "lettura-1",
          "Una domanda ancora aperta Cosa capiamo da una chat? Prima di un’interrogazione ci si può chiudere lo stomaco. Un chatbot può descrivere benissimo quella sensazione. Come facciamo a sapere se la prova? Nel test di Turing una persona scambia messaggi senza vedere chi le risponde. Deve capire se sta scrivendo a una persona o a una macchina. Anche se la macchina riesce a sembrare umana, il test non ci dice se prova qualcosa. Fonti Computing Machinery and Intelligence · 1950 Minds, brains, and programs · 1980 Consciousness in Artificial Intelligence · 2023"
        ],
        [
          "esperimenti",
          "Due programmi, stessa risposta Un programma copia “ho paura” da un elenco. Un altro costruisce la frase sul momento. Se leggiamo solo la risposta, come li distinguiamo? Proviamo a chiedere “Di cosa hai paura?”. Se uno dei programmi sa continuare il discorso, abbiamo scoperto che sa rispondere anche alla seconda domanda. Ci resta però lo stesso dubbio. Sta descrivendo una sensazione o la sta vivendo? Se giudichi il comportamento, entrambi superano la stessa prova descritta. Se conta l’organizzazione causale, chiediti quali osservazioni potrebbero rivelare una differenza. Quali indizi considereresti pertinenti per valutare l’esperienza soggettiva?"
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
      "sintesi": "Anche quando l’IA svolge un esercizio al posto nostro, vale la pena provarci. È facendo tentativi e correggendo gli errori che impariamo a cavarcela da soli quando cambia la consegna.",
      "pagina": "pages/umanita.html",
      "immagine": "assets/images/human.svg",
      "sezioni": [
        [
          "lettura-1",
          "Interpretazione Perché ci teniamo a farlo noi? Possiamo far scrivere una canzone all’IA in pochi secondi. Ma se ci piace suonare con gli amici, il bello è anche passare il pomeriggio a provarla insieme. Anche in laboratorio, una delle soddisfazioni più grandi è trovare insieme l’errore che ci ha bloccati per un’ora. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
        ],
        [
          "lettura-2",
          "Prospettive Quale parte del lavoro è nostra? Due studenti consegnano lo stesso programma. Il prof chiede di aggiungere un pulsante. È lì che si vede chi ha capito il codice. Per esempio, il chatbot ci propone di ricaricare la pagina quando premiamo il pulsante. Noi ci accorgiamo che così perdiamo il testo già scritto. Se spieghiamo come abbiamo risolto il problema, il prof può capire quali scelte abbiamo fatto noi. Fonti Recommendation on the Ethics of Artificial Intelligence · 2021"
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
      "sintesi": "Lo stesso strumento può aiutare alcuni e lasciare indietro altri. Un tutor digitale, per esempio, può dare esercizi personalizzati, ma se costa troppo molti studenti non potranno usarlo.",
      "pagina": "pages/futuro.html",
      "immagine": "assets/images/city.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come leggere gli scenari Uno scenario è una storia su quello che potrebbe succedere. Abbiamo scelto il 2030, il 2035 e il 2040 per immaginare la vita tra qualche anno. Le date ci aiutano a raccontare gli esempi. Nessuno sa se o quando succederanno davvero. Fonti Energy and AI · 2025 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 International AI Safety Report 2026 · 2026"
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
      "sintesi": "A un colloquio è utile saper raccontare un progetto. Possiamo partire da un errore che abbiamo trovato, spiegare come lo abbiamo corretto e mostrare la prova che ci ha convinto.",
      "pagina": "pages/competenze.html",
      "immagine": "assets/images/robot.svg",
      "sezioni": [
        [
          "lettura-1",
          "Essenziale Come raccontare un progetto Immaginiamo di aver creato un filtro antispam. All’inizio bloccava tutte le mail con la parola “gratis”, compresa quella della scuola. Al colloquio possiamo mostrare come abbiamo aggiunto altri controlli e riprovato il filtro su nuove mail. Per scegliere cosa fare dopo la quinta, guardiamo quali progetti si fanno in laboratorio e dove si può fare uno stage. Fonti Computer Science Curricula 2023 · 2024 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Risk Management Framework · 2023"
        ],
        [
          "percorsi",
          "A confronto Confronta quattro percorsi Immaginiamo un robot che deve fermarsi davanti a un muro. Chi lavora con i sensori misura la distanza. Chi programma decide a che distanza farlo fermare. Chi studia i dati controlla quante volte il robot si è fermato in tempo. Chi si occupa di sicurezza controlla chi può dargli comandi. Percorso Da cosa si parte Cosa impari Possibili lavori Dove aiuta l’IA Informatica Algoritmi e linguaggi Trovare errori nel codice Programmatore Scrivere test Sicurezza informatica Reti e sistemi Proteggere i dati Tecnico della sicurezza informatica Ordinare le segnalazioni Analisi dei dati Statistica e dati Leggere i risultati Analista di dati Preparare grafici Robotica Sensori e motori Programmare i movimenti Tecnico di robotica Simulare un percorso"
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
      "sintesi": "Per controllare un dato cerchiamo il documento originale, la data e cosa è stato misurato. Qui abbiamo raccolto le fonti del progetto e un glossario per le parole più tecniche.",
      "pagina": "pages/fonti.html",
      "immagine": "assets/images/transformer.svg",
      "sezioni": [
        [
          "lettura-1",
          "Come leggere i dati Come valutiamo le fonti Leggiamo “un lavoro su quattro è esposto all’IA”. Significa che un lavoratore su quattro perderà il posto? Per capirlo apriamo lo studio e controlliamo cosa hanno contato i ricercatori. Hanno contato i lavori in cui l’IA può svolgere almeno un compito, anche solo in parte. Non hanno contato i licenziamenti. Fonti AI Risk Management Framework · 2023 Generative AI and Jobs: A Refined Global Index of Occupational Exposure · 2025 AI Index Report 2026 · 2026"
        ],
        [
          "bibliografia",
          "Fonti originali Bibliografia Ogni titolo apre la fonte originale. Per ritrovare i numeri sul lavoro cerca lo studio dell’ILO del 2025. Per le regole sull’IA parti dal testo europeo dell’AI Act. Articolo Computing Machinery and Intelligence Alan Turing · Mind · 1950 Accesso automatico non confermato Documento storico A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence John McCarthy, Marvin Minsky, Nathaniel Rochester, Claude Shannon · Stanford archive · 1955 Accesso verificato il 9 dicembre 2026 Review Deep learning Yann LeCun, Yoshua Bengio, Geoffrey Hinton · Nature · 2015 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Attention Is All You Need Ashish Vaswani et al. · NeurIPS · 2017 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Training language models to follow instructions with human feedback Long Ouyang et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Articolo Switch Transformers William Fedus, Barret Zoph, Noam Shazeer · JMLR · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Are Emergent Abilities of Large Language Models a Mirage? Rylan Schaeffer, Brando Miranda, Sanmi Koyejo · NeurIPS · 2023 Accesso verificato il 9 dicembre 2026 Rapporto istituzionale Energy and AI International Energy Agency · IEA · 2025 Accesso verificato il 9 dicembre 2026 Rapporto AI Index Report 2026 AI Index Steering Committee · Stanford HAI · 2026 Accesso verificato il 9 dicembre 2026 Working paper Generative AI and Jobs: A Refined Global Index of Occupational Exposure Paweł Gmyrek et al. · ILO · 2025 Accesso verificato il 9 dicembre 2026 Working paper Generative AI at Work Erik Brynjolfsson, Danielle Li, Lindsey Raymond · NBER · 2023 Accesso automatico non confermato Articolo Automation and New Tasks: How Technology Displaces and Reinstates Labor Daron Acemoglu, Pascual Restrepo · Journal of Economic Perspectives · 2019 Accesso verificato il 9 dicembre 2026 Working paper The employment effects of a guaranteed income Eva Vivalt et al. · NBER · 2024 Accesso automatico non confermato Framework AI Risk Management Framework NIST · NIST · 2023 Accesso verificato il 9 dicembre 2026 Rapporto internazionale International AI Safety Report 2026 International AI Safety Report · International AI Safety Report · 2026 Accesso verificato il 9 dicembre 2026 Fonte normativa Regolamento (UE) 2024/1689 Parlamento europeo e Consiglio · EUR-Lex · 2024 Accesso automatico non confermato Contributo a conferenza Goal Misgeneralization in Deep Reinforcement Learning Langosco et al. · ICML · 2022 Accesso verificato il 9 dicembre 2026 Preprint Consciousness in Artificial Intelligence Patrick Butlin et al. · Gruppo interdisciplinare · 2023 Accesso verificato il 9 dicembre 2026 Articolo Minds, brains, and programs John Searle · Behavioral and Brain Sciences · 1980 Accesso verificato il 9 dicembre 2026 Regolamento europeo Regolamento generale sulla protezione dei dati (UE) 2016/679 Parlamento europeo e Consiglio · 2016 · Testo disponibile sul sito del Garante per la protezione dei dati personali Raccomandazione Recommendation on the Ethics of Artificial Intelligence UNESCO · UNESCO · 2021 Accesso verificato il 9 dicembre 2026 Preprint Levels of AGI: Operationalizing Progress on the Path to AGI Meredith Ringel Morris et al. · Google DeepMind · 2023 Accesso verificato il 9 dicembre 2026 Contributo a conferenza World Models David Ha, Jürgen Schmidhuber · NeurIPS · 2018 Accesso verificato il 9 dicembre 2026 Manuale Reinforcement Learning: An Introduction Richard Sutton, Andrew Barto · MIT Press · 2018 Accesso verificato il 9 dicembre 2026 Contributo a conferenza LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale Tim Dettmers et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Contributo a conferenza Training Compute-Optimal Large Language Models Jordan Hoffmann et al. · NeurIPS · 2022 Accesso verificato il 9 dicembre 2026 Linee guida curriculari Computer Science Curricula 2023 ACM, IEEE Computer Society, AAAI · ACM · 2024 Accesso verificato il 9 dicembre 2026"
        ],
        [
          "glossario",
          "Parole utili Glossario Tocca una parola per tornare al capitolo in cui viene usata. AGI IA capace di affrontare molti compiti diversi. Non esiste un unico test per stabilire quando si raggiunge questo livello. Bias Un errore che si ripete e può dare un vantaggio o uno svantaggio allo stesso gruppo di persone. Deepfake Audio, foto o video modificato o creato con l’IA per far sembrare vero qualcosa che non è successo. Esposizione occupazionale Quanto le attività di un lavoro potrebbero cambiare grazie all’IA. Inferenza Fase in cui il modello usa quello che ha imparato per dare una risposta. Overfitting Il modello ha imparato gli esempi a memoria e sbaglia quando ne vede di nuovi. Profilazione Un programma usa dati come le tue ricerche per provare a capire cosa fai o cosa ti interessa. Token Un pezzo di testo che il modello elabora, come una parola o parte di una parola."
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
      "sintesi": "Per noi l’IA è utile quando ci aiuta a capire un errore. Se ci dà sempre il lavoro già fatto, rischiamo di perdere la voglia di provarci. La prova è riuscire a rifare l’esercizio da soli.",
      "pagina": "pages/conclusioni.html",
      "immagine": "assets/images/human.svg",
      "sezioni": [
        [
          "punto-di-vista",
          "L’IA a scuola Il nostro punto di vista Per noi l’IA è un ottimo strumento, ma va usata con criterio. Se abbiamo sempre la soluzione pronta, rischiamo di diventare più svogliati. Se il programma si blocca con una lista vuota, preferiamo chiedere “perché succede?” e provare a correggerlo noi. Poi il prof cambia la consegna. Riusciamo ancora a farlo?"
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
    "Bias": "Un errore che si ripete e può dare un vantaggio o uno svantaggio allo stesso gruppo di persone.",
    "Deepfake": "Audio, foto o video modificato o creato con l’IA per far sembrare vero qualcosa che non è successo.",
    "Esposizione occupazionale": "Quanto le attività di un lavoro potrebbero cambiare grazie all’IA.",
    "Inferenza": "Fase in cui il modello usa quello che ha imparato per dare una risposta.",
    "Overfitting": "Il modello ha imparato gli esempi a memoria e sbaglia quando ne vede di nuovi.",
    "Profilazione": "Un programma usa dati come le tue ricerche per provare a capire cosa fai o cosa ti interessa.",
    "Token": "Un pezzo di testo che il modello elabora, come una parola o parte di una parola."
  }
};
