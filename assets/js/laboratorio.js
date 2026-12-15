'use strict';
(() => {
  const campo = id => document.getElementById(id);
  const soggetti = [...document.querySelectorAll('.soggetti button')];
  const storia = [];
  let soggetto = 0;
  // Ogni riga corrisponde a gatto, cuoco, robot o soggetto nascosto.
  const verbi = ['insegue','prepara','cerca','osserva'];
  const pesiVerbi = [[60,4,22,14],[3,72,17,8],[9,12,43,36],[25,28,26,21]];
  const nomi = ['topo','piatto','segnale','pallone'];
  const pesiNomi = [[42,5,8,45],[8,74,10,8],[5,7,82,6],[25,25,25,25]];
  const perVerbo = {
    insegue:[6,1,1,5], prepara:[1,9,2,1], cerca:[3,2,4,2], osserva:[3,3,2,3]
  };

  function distribuzione() {
    const indice = campo('oscura').checked ? 3 : soggetto;
    const verbo = storia[0]?.testo;
    let testi = verbi, pesi = pesiVerbi[indice];
    if (storia.length === 1) {
      testi = ['un','il'];
      pesi = verbo === 'prepara' ? [80,20] : [44,56];
    } else if (storia.length === 2) {
      testi = nomi;
      pesi = pesiNomi[indice].map((p,i) => p * perVerbo[verbo][i]);
    }
    // Equivale alla softmax dei logaritmi dei pesi divisi per la temperatura.
    const valori = pesi.map(p => p ** (1 / Number(campo('temperatura').value)));
    const totale = valori.reduce((a,b) => a+b);
    return testi.map((testo,i) => ({testo,prob:valori[i]/totale})).sort((a,b)=>b.prob-a.prob);
  }

  function percentuale(p) {
    return p < .001 ? '< 0,1%' : (100*p).toLocaleString('it-IT',{maximumFractionDigits:1})+'%';
  }

  function mostraProbabilita() {
    const temperatura = Number(campo('temperatura').value);
    campo('valore').value = temperatura.toFixed(1).replace('.',',');
    campo('effetto').textContent = temperatura === 1 ? 'Sposta il cursore per cambiare le probabilità.'
      : temperatura < 1 ? 'I candidati più probabili hanno ancora più vantaggio.'
      : 'Anche le parole meno comuni hanno più possibilità.';
    campo('previsioni').replaceChildren();
    for (const {testo,prob} of distribuzione()) {
      const riga = document.createElement('div');
      const barra = document.createElement('span');
      const valore = document.createElement('b');
      barra.style.setProperty('--peso',prob*100+'%');
      valore.textContent = percentuale(prob);
      riga.append(testo,barra,valore);
      campo('previsioni').append(riga);
    }
  }

  function aggiorna() {
    const fine = storia.length === 3;
    const nascosto = campo('oscura').checked;
    const inizio = soggetti[soggetto].textContent;
    const parole = inizio.split(' ');
    if (nascosto) parole[1] = '•••';
    parole.push(...storia.map(token=>token.testo));
    campo('frase').replaceChildren();
    for(const testo of [...parole,fine ? '.' : '?']) {
      const token = document.createElement('span');
      token.textContent = testo;
      campo('frase').append(token,' ');
    }
    campo('annulla').disabled = !storia.length;
    campo('passo').textContent = fine ? 'Fine' : (storia.length+1)+' / 3';
    campo('regolatore').hidden = fine;
    campo('genera').firstChild.textContent = fine ? 'Nuova frase ' : 'Genera token ';
    const ultimo = storia.at(-1);
    campo('esito').textContent = ultimo ? 'Estratto “'+ultimo.testo+'” con probabilità '+percentuale(ultimo.prob)+'.' : '';
    if (fine) {
      campo('osservazione').textContent = 'La frase ha senso? Prova a generarla di nuovo senza cambiare la temperatura. Il risultato può essere diverso.';
      campo('previsioni').replaceChildren();
      const risultato = document.createElement('p');
      risultato.textContent = inizio+' '+storia.map(token=>token.testo).join(' ')+'.';
      const riepilogo = document.createElement('p');
      riepilogo.textContent = 'Probabilità al momento di ogni scelta';
      campo('previsioni').append(risultato,riepilogo);
      for(const token of storia) {
        const voce = document.createElement('p');
        voce.textContent = token.testo+' · '+percentuale(token.prob);
        campo('previsioni').append(voce);
      }
      return;
    }
    campo('osservazione').textContent = [
      nascosto ? 'Resta solo “Il”. Cambia soggetto e nota come le probabilità rimangono uguali.'
        : 'Ogni blocco è un token, un pezzo di testo. Prova a cambiare soggetto. Quale verbo sale al primo posto?',
      'Il verbo appena scelto entra nel contesto. Ora la scelta è tra due articoli.',
      'Ora contano sia il verbo sia il soggetto, se visibile. Prova a nasconderlo e confronta le barre.'
    ][storia.length];
    mostraProbabilita();
  }

  function riparti() {
    storia.length = 0;
    aggiorna();
  }
  soggetti.forEach((b,i) => b.onclick = () => {
    soggetto = i;
    soggetti.forEach(p => p.setAttribute('aria-pressed',p===b));
    riparti();
  });
  campo('temperatura').oninput = mostraProbabilita;
  campo('oscura').onchange = aggiorna;
  campo('annulla').onclick = () => { storia.pop(); aggiorna(); };
  campo('azzera').onclick = () => {
    campo('temperatura').value = 1;
    campo('oscura').checked = false;
    soggetti[0].click();
  };
  campo('genera').onclick = () => {
    if (storia.length === 3) return riparti();
    let punto = Math.random();
    const candidati = distribuzione();
    storia.push(candidati.find(c => (punto -= c.prob) < 0) ?? candidati.at(-1));
    aggiorna();
  };
  aggiorna();
  campo('banco').hidden = false;
})();
