# Origine · Il nodo di particelle si apre allo scorrimento.
Ogni atto accosta domanda e prova, in colonna su mobile. Lo scorrimento avvicina la prova e lascia spazio alla successiva. In proiezione si procede a comando. In lettura le spiegazioni sono espanse. Controlli nativi anche da tastiera.

### 01 esplora · Dentro il modello
Come nasce una risposta? Segui una frase attraverso un modello linguistico. A ogni passaggio cambia la forma dell’informazione. Seleziona una fase del percorso. Alternativa lineare — Durante l’inferenza il modello usa i parametri appresi per calcolare una continuazione. Ripete il calcolo includendo ogni nuovo token, fino a un criterio di arresto. Eventuali ricerche in archivi richiedono strumenti aggiuntivi.

### 02 token · Linguaggio
Le parole si dividono. Per leggere «incredibile», un modello potrebbe incontrare prima «in» e poi altri frammenti. Il vocabolario determina i confini. Scrivi una frase e scegli un frammento per ritrovarlo nel testo. Alternativa lineare — Un tokenizer associa ogni frammento a un identificatore. Spazi e accenti possono cambiare la sequenza. Qui dividiamo le parole in gruppi di massimo quattro caratteri e contiamo anche gli spazi, indicati con un punto centrale.

### 03 vettori · Significato
Quanto dista un gatto da un cane? Un embedding rappresenta un token con una lista di numeri. Contesti d’uso simili possono avvicinare due rappresentazioni. Scegli un punto e confronta i suoi vicini. Alternativa lineare — I vettori reali hanno molte dimensioni. Possiamo confrontarne la direzione con la similarità coseno. Nella mappa le posizioni sono disegnate a mano in due dimensioni. Cane e gatto condividono contesti domestici, treno e bus quelli di viaggio.

### 04 attenzione · Relazioni
A chi si riferisce «lei»? In «Ada legge perché lei ama i libri», il pronome richiama Ada. L’attention combina informazioni dei token disponibili con pesi diversi. Seleziona una parola per vedere i legami illustrativi. Alternativa lineare — In un Transformer causale ogni posizione può usare se stessa e le precedenti. Più teste, in più strati, confrontano query e chiavi per pesare i valori. I collegamenti disegnati sono esempi inventati e non spiegano da soli la decisione del modello.

### 05 previsione · Generazione
E dopo, quale parola? Il modello assegna un punteggio a ogni possibile continuazione. Una temperatura bassa concentra la probabilità sulle opzioni favorite. Varia la temperatura, poi componi la frase scegliendo una parola alla volta. Alternativa lineare — Applichiamo softmax ai punteggi sintetici divisi per la temperatura. Con valori più alti il divario si riduce. Scegliendo una parola aggiorni il contesto. Una sequenza probabile può essere falsa. L’accuratezza si misura confrontando le risposte con riferimenti verificati.

### 06 contesto · Memoria
Che cosa resta in vista? La finestra di contesto limita quanti token sono disponibili insieme. Una conversazione lunga può superare questo spazio. Aggiungi messaggi fino a superare i quattro posti. Alternativa lineare — Qui, dopo quattro messaggi, esce il più vecchio. Sistemi reali possono troncare, riassumere o rifiutare input. I parametri appresi rimangono separati dalla chat. Una memoria esterna può recuperare informazioni e reinserirle nel contesto.

### 07 training · Apprendimento
Che cosa cambia quando si impara? Durante l’addestramento, uno scarto tra previsione e obiettivo guida la modifica dei parametri. Generare una risposta di norma li lascia invariati. Aggiorna il peso e confronta l’errore sul dato di prova. Alternativa lineare — Usiamo due coppie pulite. Per x = 1 il valore atteso è 2. Il modello prevede w × x. L’errore quadratico è (w − 2)². Sottraiamo un quarto del gradiente 2(w − 2) a w. Verifichiamo poi su x = 3, con obiettivo 6. Un LLM usa molti parametri e tipicamente una perdita di entropia incrociata.

### 08 verifica · Affidabilità
Ti fidi di questa fonte? Una citazione può avere autori, titolo e data plausibili anche quando il documento non esiste. Come la controlleresti? Indaga queste risposte sul Transformer. Una è inventata per la prova. Alternativa lineare — Apri la pubblicazione, confronta titolo, autori e anno, poi cerca la frase che sostiene la tesi. Un riferimento autentico può essere usato fuori contesto. Se manca un riscontro, segnala il dubbio prima di condividere.

### 09 persone · Cittadinanza
Chi prende la decisione? Delegare una mansione cambia il lavoro di chi verifica il risultato. Una decisione che riguarda diritti richiede responsabilità e possibilità di contestazione. Scegli un ambito e individua chi deve intervenire. Alternativa lineare — Dati storici possono riprodurre discriminazioni. Prima di usare un sistema, confronta gli errori tra gruppi, limita i dati personali e identifica chi può correggere la decisione. L’AI Act europeo distingue gli obblighi in base all’uso e al rischio. Consulta il testo ufficiale nelle fonti per le scadenze.

### 10 futuro · Scelte
Che cosa saprai rifare da solo? Prima prova, poi confronta il tuo ragionamento con il suggerimento di un chatbot. Infine cambia problema e ricomincia senza aiuti. Esplora tre futuri possibili per una scuola. Alternativa lineare — Per la classe 5Bi il valore dell’IA si vede in ciò che sappiamo fare dopo averla usata. Chi decide l’accesso agli strumenti, il consumo di risorse e i criteri di valutazione? Di fronte a una consegna diversa, sapresti ancora motivare la tua scelta?
