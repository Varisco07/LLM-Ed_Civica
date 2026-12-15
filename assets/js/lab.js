function setupLab(section){
 const box=section.querySelector('.lab');
 const output=document.createElement('output');
 const controls=document.createElement('div');
 controls.style.display='contents';
 box.replaceChildren(controls,output);
 function button(label,action){
  const el=document.createElement('button');
  el.textContent=label;
  el.onclick=action;
  controls.append(el);
  return el;
 }
 function choices(labels,explain,start=0){
  const buttons=labels.map((label,i)=>button(label,()=>choose(i)));
  function choose(i){
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
   output.textContent=explain(i);
  }
  choose(start);
 }
 function drawLayers(active){
  const graph=document.createElementNS('http://www.w3.org/2000/svg','svg');
  graph.setAttribute('viewBox','0 0 420 125');
  graph.setAttribute('aria-hidden','true');
  for(let i=0;i<7;i++){
   const x=30+i*60;
   const group=document.createElementNS(graph.namespaceURI,'g');
   group.setAttribute('transform','translate('+x+' 62)');
   group.setAttribute('color',active===i?'#234bff':'#58678d');
   group.onclick=()=>controls.querySelectorAll('button')[i].click();
   function stroke(d){
    const path=document.createElementNS(graph.namespaceURI,'path');
    path.setAttribute('d',d);path.setAttribute('fill','none');
    path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width',active===i?2:1);
    group.append(path);
   }
   if(i<6)stroke('M21 0h18');
   if(i===0||i===6){
    for(let n=0;n<5;n++)stroke('M-18 '+(n*10-20)+'h'+(n===4?20:36));
   }else if(i===1){
    for(let n=-1;n<=1;n++)stroke('M-17 '+(n*25-8)+'h34v16h-34Z');
   }else if(i===2||i===5){
    for(let n=-2;n<=2;n++)stroke('M-18 '+n*14+'h'+(i===2?18+14*Math.sin(n*2):35/(n*n+1)));
   }else if(i===3){
    for(let n=-2;n<=2;n++)stroke('M-22 '+(n*15)+'l22 -10 22 10 -22 10Z');
   }else{
    for(let n=-2;n<=2;n++)for(let m=-1;m<=1;m++)stroke('M-17 '+n*16+'L17 '+m*30);
   }
   graph.append(group);
  }
  box.querySelector('svg')?.remove();
  box.prepend(graph);
 }
 switch(section.id){
 case 'esplora':
 choices(['01 Input','02 Token','03 Embedding','04 Modello','05 Attention','06 Previsione','07 Risposta'],i=>{drawLayers(i);return [
 '«Il cielo è» entra come testo insieme alle istruzioni disponibili.',
 'Il tokenizer converte i frammenti in identificatori numerici.',
 'Ogni identificatore richiama un vettore. Il modello incorpora anche informazioni sulla posizione.',
 'Una serie di blocchi trasforma i vettori. Dentro ogni blocco operano attenzione e reti feed-forward.',
 'Alla posizione di «è» una testa potrebbe dare peso a «cielo» per aggiornare la rappresentazione.',
 'Dai punteggi si ottengono probabilità. «Blu» è una possibile continuazione.',
 'Con «Il cielo è blu» il modello ripete il calcolo per generare il token successivo.'
 ][i]}); break;
 // LABS
 case 'token': {
  const input=document.createElement('input');
  input.maxLength=120;
  input.setAttribute('aria-label','Frase da dividere, massimo 120 caratteri');
  controls.append(input);
  const fragments=document.createElement('div');
  function split(){
   fragments.replaceChildren();
   const tokens=input.value.match(/[\p{L}\p{M}]{1,4}|./gu)||[];
   let offset=0;
   tokens.forEach((token,i)=>{
    const start=offset;
    offset+=token.length;
    const piece=document.createElement('button');
    piece.textContent=token.replace(/ /g,'·');
    piece.style.background=['#ccdcff','#bfeee2','#ffdeb9'][i%3];
    piece.onclick=()=>{input.focus();input.setSelectionRange(start,start+token.length)};
    fragments.append(piece);
   });
   output.textContent=tokens.length?tokens.length+' token simulati · Gli spazi contano. Un tokenizer reale può dare confini diversi.':'Inserisci una frase.';
  }
  input.oninput=split;
  for(const sample of ['Incredibile!','L’IA scrive.'])button(sample,()=>{input.value=sample;split()});
  controls.append(fragments);
  input.value='Incredibile!';
  split();
  break;
 }
 case 'vettori':
 case 'attenzione': {
  const map=section.id==='vettori';
  const labels=map?['gatto','cane','tigre','bus','treno','tram']:['Ada','legge','perché','lei','ama','i','libri'];
  const positions=map?[[65,48],[115,90],[40,124],[249,106],[218,60],[281,40]]:labels.map((_,i)=>[22+i*46,132]);
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('aria-hidden','true');
  controls.append(svg);
  let zoom=1,selected=0;
  function paint(i){
   selected=i;
   const [x,y]=positions[i];
   svg.setAttribute('viewBox',[(1-1/zoom)*x,(1-1/zoom)*y,320/zoom,160/zoom].join(' '));
   const weights=[[1],[.8,.2],[.2,.6,.2],[.75,.1,.05,.1],[.25,.1,.05,.5,.1],[.05,.05,.05,.1,.65,.1],[.1,.3,.05,.05,.3,.15,.05]];
   const neighbors=[];
   svg.replaceChildren();
   function shape(tag,attrs,label=''){
    const el=document.createElementNS(svg.namespaceURI,tag);
    Object.entries(attrs).forEach(([key,value])=>el.setAttribute(key,value));
    el.textContent=label;
    svg.append(el);
    return el;
   }
   positions.forEach(([a,b],j)=>{
    if(i===j)return;
    const weight=map? (Math.hypot(x-a,y-b)<100?.6:0):weights[i][j];
    if(!weight)return;
    neighbors.push(labels[j]);
    shape('path',{d:map?'M'+x+' '+y+' L'+a+' '+b:'M'+x+' '+y+' Q'+(a+x)/2+' '+(105-34*(i-j))+' '+a+' '+b,fill:'none',stroke:'currentColor',opacity:.25+weight,'stroke-width':1+weight*5});
   });
   positions.forEach(([a,b],j)=>{
    const color=i===j?'var(--blue)':'currentColor';
    shape('circle',{cx:a,cy:b,r:i===j?7:4,fill:color}).onclick=()=>buttons[j].click();
    shape('text',{x:a,y:b+19,fill:color,'text-anchor':'middle','font-size':12},labels[j]).onclick=()=>buttons[j].click();
   });
   return map?labels[i]+' · Vicini nella mappa 2D illustrativa: '+neighbors.join(', ')+'.':[
    'Ada apre la frase. Nessun token precedente.',
    'Chi legge? Il soggetto Ada ha il peso maggiore.',
    'La congiunzione introduce una causa per «legge».',
    'Il legame più forte indica Ada, possibile referente di «lei».',
    'Il verbo si lega al soggetto «lei».',
    'L’articolo segue il verbo «ama».',
    '«Libri» richiama sia «legge» sia «ama».'
   ][i]+' Pesi illustrativi, non misurati.';
  }
  let buttons=[];
  choices(labels,paint,map?0:3);
  buttons=[...controls.querySelectorAll('button')];
  if(map)button('Zoom ×2 / ×1',()=>{zoom=3-zoom;paint(selected)});
  break;
 }
 case 'previsione': {
  let phrase='Il cielo',step=0;
  const options=[['è','sembra','diventa'],['blu','grigio','rosso'],['oggi','al tramonto','a dicembre'],['.','!','?']];
  const label=document.createElement('label');
  label.textContent='Temperatura ';
  const slider=document.createElement('input');
  slider.type='range';slider.min=.2;slider.max=2;slider.step=.1;slider.value=1;
  label.append(slider);box.prepend(label);
  function update(){
   label.firstChild.data='Temperatura '+slider.value;
   const logits=step===2&&phrase.endsWith('rosso')?[1.5,2.7,.5]:[2.6,1.7,.8];
   const scores=logits.map(n=>Math.exp(n/slider.value));
   const sum=scores.reduce((a,b)=>a+b);
   controls.replaceChildren();
   output.textContent=phrase+(step===4?'　Fine della frase.':' …');
   options[step]?.forEach((word,i)=>{
    const percent=(100*scores[i]/sum).toFixed(1)+'%';
    const choice=button(word+'　'+percent,()=>{
     phrase+=(step<3?' ':'')+word;step++;update();
     (controls.firstChild||section.querySelector('.reset')).focus();
    });
    choice.className='bar';choice.style.setProperty('--amount',percent);
   });
  }
  slider.oninput=update;update();break;
 }
 case 'contesto': {
  const queue=['Destinazione Roma','Partenza lunedì'];
  const messages=['Due persone','In treno','Rientro venerdì','Visita al museo','Pranzo al parco','Arrivo alle 10'];
  let n=0;
  const meter=document.createElement('progress');meter.max=4;meter.setAttribute('aria-label','Spazio occupato');
  controls.append(meter);
  function refresh(){
   const lost=queue.length>4?queue.shift():'';
   meter.value=queue.length;
   output.textContent=queue.length+'/4 · '+queue.join(' → ')+(lost?' · Fuori contesto: '+lost:'');
  }
  button('+ Messaggio',()=>{queue.push(messages[n++%messages.length]);refresh()});refresh();break;
 }
 case 'training': {
  let w=0;
  const meter=document.createElement('progress');meter.max=4;meter.setAttribute('aria-label','Errore di addestramento');
  controls.append(meter);
  function evaluateWeight(){
   meter.value=(w-2)**2;
   output.textContent='Peso e previsione per x = 1: '+w.toFixed(3)+' su 2. Errore quadratico: '+meter.value.toFixed(5)+'. Prova su x = 3: '+(3*w).toFixed(3)+' su 6.';
  }
  button('Aggiorna il peso',()=>{w-=.5*(w-2);evaluateWeight()});evaluateWeight();break;
 }
 case 'verifica': {
  const link=document.createElement('a');
  link.href='https://arxiv.org/abs/1706.03762';link.textContent='Consulta il documento originale ↗';link.target='_blank';link.rel='noopener';
  box.append(link);
  const statements=['Il lavoro è del 2017','Lo ha scritto Vaswani','Ha vinto il Nobel per il Transformer nel 2018'];
  const answers=['Corretto. La prima versione su arXiv risale a giugno 2017.','Incompleto. Ashish Vaswani è il primo di otto autori.','Inventato. Nessun Nobel del 2018 è stato assegnato per il Transformer.'];
  output.textContent='Controlla anno, elenco degli autori e premi.';
  statements.forEach((text,i)=>button(text,()=>output.textContent=answers[i]));
  const nobel=link.cloneNode();nobel.href='https://www.nobelprize.org/all-nobel-prizes-2018/';nobel.textContent='Premi del 2018 ↗';box.append(nobel);break;
 }
 case 'persone':
 choices(['Lavoro','Creatività','Scuola','Società'],i=>[
 'Un sistema smista le richieste. Può sostituire la classificazione manuale. Agli operatori servono competenze per riconoscere e correggere gli errori.',
 'Una grafica confronta bozze generate. Prima di pubblicare controlla licenze, diritti sulle immagini e attribuzioni.',
 'Una classe confronta due soluzioni. Il docente valuta il ragionamento e protegge i dati degli studenti evitando di caricare elaborati identificabili.',
 'Un comune usa riassunti per esaminare domande di contributo. Il funzionario verifica gli originali e spiega come chiedere un riesame.'
 ][i]);break;
 case 'futuro':
 choices(['Accesso condiviso','Due velocità','Uso selettivo'],i=>[
 'La scuola offre strumenti accessibili e laboratori guidati. Il consiglio di istituto verifica se migliorano autonomia e inclusione.',
 'Solo chi può pagare ha accesso alle funzioni avanzate. Valutare il prodotto finale rischia di premiare il reddito familiare.',
 'La classe usa il modello per confrontare ipotesi e sostiene una prova autonoma. Il docente misura anche errori, costi e consumo di risorse.'
 ][i]);break;
 }
 section.querySelector('.reset').onclick=()=>{setupLab(section);section.querySelector('.lab button')?.focus()};
}
