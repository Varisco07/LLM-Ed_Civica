const $ = selector => document.querySelector(selector);
const scenes = [...document.querySelectorAll('section')];
const body = document.body;
const menu = $('dialog');
let current = 0, mode = 'explore', saved = 0;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = motion.matches;
const quality = $('#quality');
try {quality.value = localStorage.journeyQuality || 'Balanced'} catch {}
function drawKnot(){
 const canvas = $('canvas'), ctx = canvas.getContext('2d');
 if(!ctx) return;
 const width=canvas.clientWidth, height=canvas.clientHeight;
 if(!width || !height) return;
 const ratio=Math.min(devicePixelRatio*1.25,2,2100/width);
 canvas.width=width*ratio;
 canvas.height=height*ratio;
 ctx.scale(ratio,ratio);
 ctx.translate(width*.51,height*.5);
 const scale=Math.min(width/7.9,height/7.55);
 const {sin,cos,PI}=Math;
 let seed=21;
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 const points=[];
 const density=[1.4,1,.48][quality.selectedIndex] || 1;
 // A tube around a trefoil. Project its moving local frame onto the page.
 for(let i=0;i<680*density;i++){
  const t=2*PI*i/(680*density);
  const x=sin(t)+2*sin(2*t),y=cos(t)-2*cos(2*t),z=-sin(3*t);
  const angle=Math.atan2(-sin(t)+4*sin(2*t),cos(t)+4*cos(2*t));
  for(let j=0;j<135;j++){
   const a=j*2*PI/135+t*3;
   const dust=random()<.12;
   const r=.68+.13*sin(t*5+a*2)+(dust?random()**3*1.25:random()*.035);
   const u=x+r*cos(a)*sin(angle),v=y-r*cos(a)*cos(angle),w=z+r*sin(a);
   const X=.94*u-.34*v,Y=.34*u+.94*v;
   points.push([X*scale,(Y*.92-w*.39)*scale,w*.92+Y*.39,dust,cos(a+t)*.5+.5]);
  }
 }
 points.sort((a,b)=>a[2]-b[2]);
 for(const [x,y,z,dust,light] of points){
  const size=(dust?.3+random()*1.7:.84+random()*.91)*Math.max(.7,scale/83)/Math.sqrt(density);
  ctx.fillStyle=dust?'#234bff88':light<.32?'#061486':light<.68?'#1236eb':'#426aff';
  ctx.fillRect(x,y,size,size);
 }
 $('figure').classList.add('ready');
}
const bars=scenes.map((scene,i)=>{
 const link=document.createElement('a');
 link.href='#'+scene.id;
 link.title=scene.dataset.act;
 link.setAttribute('aria-label',scene.dataset.act);
 $('#scale').append(link);
 return link;
});
let panel,clock=0;
function updatePanel(){
 if(!panel||panel.closed)return;
 const doc=panel.document;
 doc.querySelector('h1').textContent=scenes[current].dataset.act;
 doc.querySelector('p').textContent=scenes[current].querySelector('details p')?.textContent||'Chiedi alla classe di completare una frase.';
 doc.querySelector('h2').textContent='Poi · '+(scenes[current+1]?.querySelector('h2').textContent||'Fine');
 doc.querySelector('select').selectedIndex=current;
}
function mark(i){
 scenes[current].classList.remove('current');
 current=i;
 scenes[i].classList.add('current');
 body.classList.toggle('home',!i&&!document.hidden);
 $('#status').textContent=String(i).padStart(2,'0')+' / '+scenes[i].dataset.act;
 $('#prev').disabled=!i;
 $('#next').disabled=i===scenes.length-1;
 bars.forEach((bar,j)=>bar.classList.toggle('past',j<=i));
 updatePanel();
}
function go(i,push=true){
 if(!scenes[i])return;
 mark(i);
 if(push&&location.hash!=='#'+scenes[i].id)history.pushState(null,'','#'+scenes[i].id);
 scenes[i].scrollIntoView();
 if(!i&&!$("canvas").clientWidth)return;
 if(!i&&!$('figure').classList.contains('ready'))drawKnot();
}
function fromLocation(){
 const i=scenes.findIndex(s=>'#'+s.id===location.hash);
 go(Math.max(i,0),false);
}
window.onpopstate=fromLocation;
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]');
 if(!link)return;
 event.preventDefault();
 if(menu.open)menu.close();
 const i=scenes.findIndex(scene=>scene.id===link.hash.slice(1));
 go(i);
 if(i>=0){scenes[i].tabIndex=-1;scenes[i].focus({preventScroll:true})}
});
$('#menu').onclick=()=>menu.showModal();
$('#next').onclick=()=>go(current+1);
$('#prev').onclick=()=>go(current-1);
function changeMode(next){
 const leaving=mode==='show'&&next!=='show';
 if(mode!=='show'&&next==='show')saved=current;
 mode=next;
 body.classList.toggle('present',mode==='show');
 body.classList.toggle('reading',mode==='read');
 body.classList.remove('black');
 for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',mode===b.id);
 document.querySelectorAll('details').forEach(el=>el.open=mode==='read');
 if(mode==='show')document.documentElement.requestFullscreen?.().catch(()=>{});
 else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 applyMotion();
 go(leaving?saved:current);
 if(mode==='show')document.activeElement.blur();
}
for(const button of document.querySelectorAll('nav button')){
 button.onclick=()=>changeMode(button.id===mode?'explore':button.id);
}
document.onfullscreenchange=()=>{
 if(!document.fullscreenElement&&mode==='show')changeMode('explore');
};
document.onkeydown=e=>{
 if(menu.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='Escape'){
  if(body.classList.contains('black'))body.classList.remove('black');
  else if(mode!=='explore')changeMode('explore');
  return;
 }
 if(mode!=='show'||e.target.closest('input,textarea,select,[contenteditable]'))return;
 if(e.key===' '&&e.target.closest('button,summary,a'))return;
 const delta={' ':1,ArrowRight:1,ArrowLeft:-1}[e.key];
 if(delta){e.preventDefault();go(current+delta)}
};
function applyMotion(){
 body.classList.toggle('still',paused||quality.value==='Lightweight'||mode==='read');
 $('#pause').textContent=paused?'▷':'II';
 $('#pause').setAttribute('aria-label',paused?'Riprendi animazioni':'Pausa animazioni');
}
$('#pause').onclick=()=>{paused=!paused;applyMotion()};
quality.onchange=()=>{
 try{localStorage.journeyQuality=quality.value}catch{}
 applyMotion();drawKnot();
};
let frame=0;
function track(){
 frame=0;
 if(mode==='show')return;
 const middle=innerHeight*.45;
 const bounds=scenes.map(scene=>scene.getBoundingClientRect());
 const i=bounds.findIndex(rect=>rect.top<=middle&&rect.bottom>middle);
 if(i>=0&&i!==current)mark(i);
 if(body.classList.contains('still'))return;
 scenes.forEach((scene,j)=>{
  const rect=bounds[j];
  if(rect.bottom<0||rect.top>innerHeight)return;
  scene.style.setProperty(j?'--distance':'--travel',(j?1:-1)*rect.top/innerHeight);
 });
}
addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(track)},{passive:true});
let resizing;
addEventListener('resize',()=>{clearTimeout(resizing);resizing=setTimeout(()=>{drawKnot();track()},180)});
document.onvisibilitychange=()=>body.classList.toggle('home',!current&&!document.hidden);
$('#director').onclick=()=>{
 menu.close();
 panel=window.open('','regia','popup,width=600,height=660');
 if(!panel)return;
 const doc=panel.document;
 doc.body.innerHTML='<h1></h1><p></p><h2></h2><select aria-label="Scena"></select><hr><time></time><br>';
 doc.body.style='font:20px/1.5 system-ui;margin:6%;background:#eef1ff';
 scenes.forEach(s=>doc.querySelector('select').add(new Option(s.dataset.act)));
 doc.querySelector('select').onchange=e=>go(e.target.selectedIndex);
 for(const [text,fn] of Object.entries({
  Indietro:()=>go(current-1),Avanti:()=>go(current+1),
  'Oscura / mostra':()=>body.classList.toggle('black'),
  'Pausa / riprendi':()=>$('#pause').click(),
  'Ripeti':()=>scenes[current].querySelector('.reset')?.click()
 })){
  const b=doc.createElement('button');b.textContent=text;b.style='padding:12px;font:inherit';b.onclick=fn;doc.body.append(b);
 }
 clearInterval(clock);
 const start=Date.now();
 clock=setInterval(()=>{
  if(panel.closed){clearInterval(clock);body.classList.remove('black');return}
  doc.querySelector('time').textContent=new Date(Date.now()-start).toISOString().slice(11,19);
 },500);
 updatePanel();
};
for(const section of scenes.slice(1)){
 try{setupLab(section)}catch{section.querySelector('aside').hidden=true;section.querySelector('details').open=true}
}
body.classList.add('live');
applyMotion();
fromLocation();
