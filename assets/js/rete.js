// La trama è calcolata una volta. Solo gli impulsi usano il secondo canvas.
(() => {
  const fondo = document.querySelector('#rete').getContext('2d');
  const luci = document.querySelector('#segnali').getContext('2d');
  const comando = document.querySelector('#pausa');
  const {sin,cos,PI} = Math;
  const giro = 2*PI;
  let seme = 71;
  function casuale() {
    seme = (seme * 16807) % 2147483647;
    return seme / 2147483647;
  }
  fondo.scale(2,2);
  fondo.translate(480,300);
  luci.translate(480,300);
  fondo.globalCompositeOperation = 'lighter';
  function alone(ctx,x,y,r,colore) {
    const grad = ctx.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,colore);
    grad.addColorStop(1,'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  function stella(ctx,x,y,r) {
    alone(ctx,x,y,r*10,x+y*.45>35?'#ae55ff90':'#308affad');
    alone(ctx,x,y,r*3,'#a8defeee');
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(x,y,r,0,giro);
    ctx.fill();
  }
  function spettro() {
    const g = fondo.createLinearGradient(-192,-95,201,110);
    ['#56dfff','#288aff','#4457ff','#9460ff','#ed90ff'].forEach((c,i)=>g.addColorStop(i/4,c));
    return g;
  }
  const colore = spettro();
  alone(fondo,-117,-54,236,'#0636966b');
  alone(fondo,123,48,243,'#5925aa71');
  for (let i=0;i<3200;i++) {
    const x = casuale()*960-480, y = casuale()*580-290;
    fondo.globalAlpha = casuale()**3*.9*(1-(y/290)**4);
    if(i%45===0) stella(fondo,x,y,casuale()+.3);
    else {
      fondo.fillStyle = i%2 ? colore:'#c8daff';
      const r = casuale()**3*1.6+.45;
      fondo.fillRect(x,y,r,r);
    }
  }

  // Meridiani inclinati formano nastri di punti sulla sfera.
  function superficie(u,v,rumore=0) {
    const onda = sin(4*u+v*5)*cos(v)**2;
    const r = 199 + 12*onda + 9*sin(6*v+2*u)*cos(v) + rumore;
    const a = u+.62*sin(v*3+u*.8);
    const x = r*cos(v)*cos(a), y = r*sin(v), z = r*cos(v)*sin(a);
    return [x*.9+y*.436,y*.9-x*.436,z];
  }
  fondo.fillStyle = colore;
  for(let j=0;j<225;j++) {
    const v = (j/224-.5)*PI;
    for(let i=0;i<445;i++) {
      const u = i/445*giro;
      const [x,y,z] = superficie(u,v,casuale()**6*24);
      const r = .55+casuale()**3*1.25;
      fondo.globalAlpha = (.12+.58*(.5+.5*cos(v*19+3*sin(u*3)))**2)*(z<0?.45:1);
      fondo.fillRect(x,y,r,r);
    }
  }
  // Connessioni locali e nodi su più livelli di profondità.
  const nodi = [];
  fondo.strokeStyle = colore;
  for(let i=0;i<640;i++) {
    const [x,y,z] = superficie(casuale()*giro,Math.asin(casuale()*2-1),casuale()*80-51);
    for(const [a,b,c] of nodi) {
      const d = (x-a)**2+(y-b)**2+(z-c)**2;
      if(d>4700) continue;
      fondo.globalAlpha = (.12+.55*(1-d/4700))*(z<0?.34:1);
      fondo.lineWidth = .65;
      fondo.beginPath();
      fondo.moveTo(x,y);
      fondo.lineTo(a,b);
      fondo.stroke();
    }
    nodi.push([x,y,z]);
  }
  // Filamenti di dati che attraversano la rete.
  function flusso(x,k) {
    return -x*.23 + (47+k*21)*sin(x*.012+k*.54) + k*38*cos(x*.008+1) + 35;
  }
  fondo.lineWidth = .6;
  for(let j=0;j<155;j++) {
    const k = casuale()*4-2;
    fondo.globalAlpha = .035+casuale()**4*.28;
    fondo.strokeStyle = colore;
    fondo.beginPath();
    for(let x=-480;x<=480;x+=2) fondo.lineTo(x,flusso(x,k));
    fondo.stroke();
    fondo.fillStyle = colore;
    for(let i=0;i<135;i++) {
      const x = casuale()*960-480;
      const r = casuale()**4*1.85+.5;
      fondo.fillRect(x,flusso(x,k)+(casuale()-.5)*casuale()**4*116,r,r);
    }
  }
  for(const [x,y,z] of nodi) {
    fondo.globalAlpha = z<0?.34:.95;
    stella(fondo,x,y,.55+casuale()**5*2.35);
  }

  const moto = matchMedia('(prefers-reduced-motion: reduce)');
  let pausa = moto.matches, visibile = true, tempo = 0, ultimo = 0, frame;
  function anima(ora) {
    frame = requestAnimationFrame(anima);
    if (ora-ultimo<32) return;
    tempo += Math.min(60,ora-ultimo);
    ultimo = ora;
    luci.clearRect(-480,-300,960,600);
    for(let i=0;i<48;i++) {
      const x = ((tempo*(.035+i%6*.013)+i*119)%960)-480;
      const k = sin(i*72)*1.95;
      stella(luci,x,flusso(x,k),i%4===0?1.7:.8);
    }
    for(let i=0;i<nodi.length;i+=9) {
      const [x,y] = nodi[i];
      stella(luci,x,y,1.3+sin(tempo*.002+i)*1.15);
    }
  }
  function aggiorna() {
    cancelAnimationFrame(frame);
    if(visibile && !pausa) frame = requestAnimationFrame(anima);
    comando.setAttribute('aria-label',pausa?'Avvia animazione della rete':'Ferma animazione della rete');
    comando.querySelector('path').setAttribute('d',pausa?'M6 4l13 8-13 8z':'M9 6v12m6-12v12');
  }
  comando.hidden = false;
  comando.onclick = () => { pausa = !pausa; aggiorna(); };
  moto.addEventListener('change',()=> { pausa = moto.matches; aggiorna(); });
  new IntersectionObserver(([voce]) => {
    visibile = voce.isIntersecting;
    aggiorna();
  }).observe(fondo.canvas);
  aggiorna();
})();
