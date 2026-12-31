const countries=[
{name:"Brasil",flag:"🇧🇷",continent:"América do Sul",fact:"O Brasil é o maior país da América do Sul. Sua bandeira tem verde, amarelo, azul e branco."},
{name:"Japão",flag:"🇯🇵",continent:"Ásia",fact:"O Japão é um país formado por ilhas. O círculo vermelho da bandeira representa o sol."},
{name:"França",flag:"🇫🇷",continent:"Europa",fact:"A bandeira da França tem três faixas: azul, branca e vermelha."},
{name:"África do Sul",flag:"🇿🇦",continent:"África",fact:"A África do Sul fica no sul do continente africano. Sua bandeira tem seis cores."},
{name:"Canadá",flag:"🇨🇦",continent:"América do Norte",fact:"O Canadá fica na América do Norte e sua bandeira tem uma folha de bordo."},
{name:"Austrália",flag:"🇦🇺",continent:"Oceania",fact:"A Austrália é um país da Oceania. Sua bandeira tem estrelas."},
{name:"Egito",flag:"🇪🇬",continent:"África",fact:"O Egito fica no nordeste da África. O famoso rio Nilo passa por lá."},
{name:"Itália",flag:"🇮🇹",continent:"Europa",fact:"A bandeira da Itália tem três faixas: verde, branca e vermelha."},
{name:"Índia",flag:"🇮🇳",continent:"Ásia",fact:"A bandeira da Índia tem faixas laranja, branca e verde, com uma roda azul."},
{name:"México",flag:"🇲🇽",continent:"América do Norte",fact:"O México fica na América do Norte. Sua bandeira mostra uma águia no centro."},
{name:"Quênia",flag:"🇰🇪",continent:"África",fact:"O Quênia fica no leste da África. Sua bandeira tem um escudo tradicional."},
{name:"Argentina",flag:"🇦🇷",continent:"América do Sul",fact:"A bandeira da Argentina tem faixas azul-claras e brancas e um sol dourado."}
];

const KEY="wea-progress-v3";
let progress={learned:[],stars:0,streak:0,review:[]};
try{progress={...progress,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){}
const $=s=>document.querySelector(s);

// Sons e efeitos do Explorador: melodias curtas geradas no navegador, sem arquivos externos.
let audioCtx=null, soundEnabled=true;
function visualBurst(target,kind="tap"){
 try{
  const host=target&&target.getBoundingClientRect?target:$("#activity-content");
  if(!host)return;
  const r=host.getBoundingClientRect(),x=target&&target.getBoundingClientRect? r.left+r.width/2 : r.left+r.width/2,y=target&&target.getBoundingClientRect?r.top+r.height/2:r.top+r.height/2;
  const symbols=kind==="success"||kind==="win"?["⭐","✨","🎉","💫","🌟"]:["✨","⭐","💖"];
  for(let i=0;i<(kind==="success"||kind==="win"?12:5);i++){
   const p=document.createElement("span");p.className="tap-spark";
   p.textContent=symbols[i%symbols.length];p.style.left=(x+(Math.random()-.5)*(kind==="tap"?34:100))+"px";p.style.top=(y+(Math.random()-.5)*(kind==="tap"?24:70))+"px";
   p.style.setProperty("--spark-x",((Math.random()-.5)*110)+"px");p.style.setProperty("--spark-y",(-25-Math.random()*85)+"px");
   document.body.appendChild(p);setTimeout(()=>p.remove(),850);
  }
  if(kind==="success"||kind==="win"){const panel=$("#activity-content");if(panel){panel.classList.remove("happy-flash");void panel.offsetWidth;panel.classList.add("happy-flash")}}
 }catch(e){}
}
function playSound(kind="tap",target=null){
 if(!soundEnabled)return;
 visualBurst(target||$("#activity-content"),kind);
 try{
  const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
  if(!audioCtx)audioCtx=new Ctx();if(audioCtx.state==="suspended")audioCtx.resume().catch(()=>{});
  const patterns={tap:[[740,.055,.10],[990,.075,.07]],success:[[660,.11,.13],[880,.12,.15],[1047,.16,.15],[1320,.22,.12]],oops:[[330,.11,.10],[247,.16,.09]],win:[[523,.13,.13],[659,.13,.14],[784,.16,.15],[1047,.2,.16],[1318,.32,.13]]};
  const now=audioCtx.currentTime,notes=patterns[kind]||patterns.tap;
  notes.forEach((p,i)=>{const [freq,dur,vol]=p,t=now+i*(kind==="tap"?.055:.105),osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
   osc.type=kind==="oops"?"triangle":"sine";osc.frequency.setValueAtTime(freq,t);if(kind==="success"||kind==="win")osc.frequency.exponentialRampToValueAtTime(freq*1.025,t+dur);
   gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(vol,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+dur);
   osc.connect(gain);gain.connect(audioCtx.destination);osc.start(t);osc.stop(t+dur+.025);
  });
 }catch(e){}
}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const special=b.matches("[data-answer],[data-continent],[data-flag],[data-country],[data-missing],.memory-card,[data-a],[data-color],[data-rank],[data-region],[data-grid],[data-buy],[data-pack]");if(special)visualBurst(b,"tap");else playSound("tap",b)});

const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(progress))}catch(e){};stats()};
const today=new Date().toLocaleDateString("en-CA");
if(progress.lastVisit!==today){const y=new Date(Date.now()-86400000).toLocaleDateString("en-CA");progress.streak=progress.lastVisit===y?(progress.streak||0)+1:1;progress.lastVisit=today}
function stats(){
 $("#learned-count").textContent=progress.learned.length;
 $("#stars-count").textContent=progress.stars+" ⭐";
 $("#streak").textContent=progress.streak;
 $("#progress-fill").style.width=Math.min(100,progress.learned.length/countries.length*100)+"%";
 $("#progress-label").textContent=progress.learned.length+" / "+countries.length+" países";
}
function shuffle(a){const out=[...a];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function scrollGame(){$("#activity").scrollIntoView({behavior:"smooth",block:"start"})}
function setTab(name){
 document.querySelectorAll(".mode-tab").forEach(b=>b.classList.toggle("active",b.dataset.mode===name));
 if(name==="learn")lesson();
 else if(name==="quiz")startQuiz();
 else if(name==="memory")memoryGame();
 else if(name==="continents")continentGame();
 else if(name==="matching")matchingGame();
 else if(name==="missing")missingGame();
}
function lesson(){
 const batch=shuffle(countries).slice(0,6);
 batch.forEach(c=>{if(!progress.learned.includes(c.name))progress.learned.push(c.name)});
 save();
 $("#activity-content").innerHTML='<div class="lesson-grid">'+batch.map(c=>'<article class="country-tile"><div class="country-flag">'+c.flag+'</div><b>'+c.name+'</b><small>'+c.continent+'</small><p>'+c.fact+'</p></article>').join("")+'</div><div class="game-tip">🌟 DICA: fale o nome do país em voz alta e procure onde ele fica no mapa!</div><div class="center"><button class="primary-btn" id="lesson-quiz">🚩 Quero jogar bandeiras!</button></div>';
 $("#lesson-quiz").onclick=()=>setTab("quiz");
}
let quiz=[],qi=0,qscore=0,locked=false;
function startQuiz(){quiz=shuffle(countries).slice(0,8);qi=0;qscore=0;renderQuiz()}
function renderQuiz(){
 if(qi>=quiz.length){$("#activity-content").innerHTML='<div class="result-screen"><div class="result-cup">🏆</div><h3>'+qscore+' / '+quiz.length+' respostas certas!</h3><p>'+(qscore>=6?"Uau! Você é um craque das bandeiras!":"Muito bem! Tente mais uma vez e ganhe estrelas!")+'</p><div class="result-stars">⭐ '+qscore+'</div><button class="primary-btn" id="again">🎮 Jogar de novo! ↻</button></div>';$("#again").onclick=startQuiz;return}
 locked=false;const c=quiz[qi],opts=shuffle([c,...shuffle(countries.filter(x=>x.name!==c.name)).slice(0,2)]);
 $("#activity-content").innerHTML='<div class="quiz"><div class="quiz-topline"><span>🎉 SUPER DESAFIO DAS BANDEIRAS</span><span>RODADA '+(qi+1)+' / '+quiz.length+'</span></div><div class="quiz-meter"><i style="width:'+qi/quiz.length*100+'%"></i></div><div class="quiz-flag">'+c.flag+'</div><h3>🤔 Você conhece esta bandeira?</h3><div class="answers">'+opts.map(o=>'<button class="answer" data-answer="'+o.name+'">'+o.name+'</button>').join("")+'</div><div id="feedback"></div></div>';
 document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>answer(b,c));
}
function answer(btn,c){
 if(locked)return;locked=true;const ok=btn.dataset.answer===c.name;
 document.querySelectorAll("[data-answer]").forEach(b=>{b.disabled=true;if(b.dataset.answer===c.name)b.classList.add("correct")});
 if(!ok)btn.classList.add("wrong");
 if(ok){playSound("success");qscore++;progress.stars++;btn.classList.add("win-pop")}else{playSound("oops");if(!progress.review.includes(c.name))progress.review.push(c.name);}
 save();
 $("#feedback").innerHTML='<div class="feedback '+(ok?"good":"try")+'">'+(ok?"🎉 🎊 ACERTOU!":"💡 Quase lá!")+' <b>'+c.name+'</b> fica em '+c.continent+'. '+c.fact+'</div><button class="primary-btn next-btn" id="next">'+(qi===quiz.length-1?"Ver minhas estrelas":"Próxima!")+" →</button>";
 $("#next").onclick=()=>{qi++;renderQuiz()};
}
function memoryGame(){
 const chosen=shuffle(countries).slice(0,3),cards=shuffle(chosen.flatMap(c=>[{country:c,kind:"flag"},{country:c,kind:"name"}]));
 let first=null,matched=new Set(),moves=0,waiting=false;
 $("#activity-content").innerHTML='<div class="game-intro"><span class="game-emoji">🧩</span><div><h3>Memória divertida</h3><p>Vire duas cartinhas e encontre a bandeira e seu país!</p></div><span class="move-counter" id="moves">0 tentativas</span></div><div class="memory-grid">'+cards.map((c,i)=>'<button class="memory-card" data-index="'+i+'"><span class="card-back">?</span><span class="card-face">'+(c.kind==="flag"?c.country.flag:c.country.name)+'</span></button>').join("")+'</div><div id="memory-message" class="game-tip">👆 Toque em duas cartinhas para achar os pares!</div>';
 document.querySelectorAll(".memory-card").forEach(b=>b.onclick=()=>{
  const i=Number(b.dataset.index),c=cards[i];if(waiting||matched.has(i)||b.classList.contains("revealed"))return;
  b.classList.add("revealed");
  if(!first){first={i,c,b};return}
  moves++;$("#moves").textContent=moves+" tentativas";
  if(first.c.country.name===c.country.name&&first.c.kind!==c.kind){
   playSound("success");matched.add(first.i);matched.add(i);b.classList.add("matched","win-pop");first.b.classList.add("matched","win-pop");progress.stars++;save();first=null;
   if(matched.size===cards.length){playSound("win");$("#memory-message").innerHTML="🏅 🏆 PARABÉNS! Você encontrou todos os pares! <button class='text-btn' id='memory-again'>Jogar de novo</button>";}
   if($("#memory-again"))$("#memory-again").onclick=memoryGame;
  }else{
   playSound("oops");waiting=true;const prev=first.b;first=null;
   setTimeout(()=>{prev.classList.remove("revealed");b.classList.remove("revealed");waiting=false},850);
  }
 });
}
function continentGame(){
 const round=shuffle(countries).slice(0,5);let i=0,points=0;
 function draw(){
  if(i===round.length){$("#activity-content").innerHTML='<div class="result-screen"><div class="result-cup">🌍</div><h3>Aventura concluída!</h3><p>Você acertou '+points+' de '+round.length+' países.</p><button class="primary-btn" id="continent-again">Jogar de novo ↻</button></div>';$("#continent-again").onclick=continentGame;return}
  const c=round[i],opts=shuffle(["África","Ásia","Europa","América do Norte","América do Sul","Oceania"]);
  $("#activity-content").innerHTML='<div class="quiz"><div class="quiz-topline"><span>🧭 🌍 VIAGEM PELO PLANETA</span><span>'+(i+1)+' / '+round.length+'</span></div><div class="quiz-flag">'+c.flag+'</div><h3>Onde fica o país '+c.name+'?</h3><div class="answers">'+opts.map(o=>'<button class="answer" data-continent="'+o+'">'+o+'</button>').join("")+'</div><div id="feedback"></div></div>';
  document.querySelectorAll("[data-continent]").forEach(b=>b.onclick=()=>{const ok=b.dataset.continent===c.continent;document.querySelectorAll("[data-continent]").forEach(x=>{x.disabled=true;if(x.dataset.continent===c.continent)x.classList.add("correct")});if(!ok)b.classList.add("wrong");if(ok){playSound("success");points++;progress.stars++;save();b.classList.add("win-pop")}else{playSound("oops")}$("#feedback").innerHTML='<div class="feedback '+(ok?"good":"try")+'">'+(ok?"🌟 Isso aí!":"💡 A resposta certa é")+' '+c.continent+'. '+c.fact+'</div><button class="primary-btn next-btn" id="continent-next">Próxima aventura →</button>';$("#continent-next").onclick=()=>{i++;draw()}});
 }
 draw();
}
function matchingGame(){
 const set=shuffle(countries).slice(0,4);let selected=null,done=new Set(),dragging=false;
 function celebrate(){
  $("#activity-content").innerHTML='<div class="celebration"><div class="party-burst">🎉✨🎊✨🎉</div><div class="celebrate-cup">🏆</div><h2>VOCÊ CONSEGUIU!</h2><p>Todos os países encontraram seus pares!</p><div class="big-stars">⭐ ⭐ ⭐</div><button class="primary-btn" id="matching-again">🚀 Jogar outra vez</button></div>';
  $("#matching-again").onclick=matchingGame;
 }
 function draw(){
  $("#activity-content").innerHTML='<div class="connect-intro"><div class="connect-mascot">🦊</div><div><h2>🌈 LIGA-LIGA DOS PAÍSES!</h2><p>Una cada bandeira ao país igualzinho. Toque na bandeira e depois no nome!</p></div></div><div class="connect-progress">⭐ PARES ENCONTRADOS: '+done.size+' / '+set.length+'</div><div class="connect-board"><div class="connect-side">'+set.map(c=>'<button class="connect-tile flag-tile '+(done.has(c.name)?'paired':'')+'" data-flag="'+c.name+'" '+(done.has(c.name)?'disabled':'')+'><span>'+c.flag+'</span><small>Quem sou eu?</small></button>').join('')+'</div><div class="connect-side">'+shuffle(set).map(c=>'<button class="connect-tile name-tile '+(done.has(c.name)?'paired':'')+'" data-country="'+c.name+'" '+(done.has(c.name)?'disabled':'')+'><span>'+c.name+'</span><small>É meu par!</small></button>').join('')+'</div></div><div class="connect-hint" id="connect-hint">👆 Escolha uma bandeira para começar!</div>';
  document.querySelectorAll("[data-flag]").forEach(b=>b.onclick=()=>{selected=b.dataset.flag;document.querySelectorAll("[data-flag]").forEach(x=>x.classList.toggle("chosen",x===b));$("#connect-hint").textContent="Muito bem! Agora encontre o nome "+selected+"!";});
  document.querySelectorAll("[data-country]").forEach(b=>b.onclick=()=>{if(!selected){$("#connect-hint").textContent="Primeiro escolha uma bandeira!";return}if(b.dataset.country===selected){playSound("success");done.add(selected);progress.stars+=2;save();selected=null;if(done.size===set.length){playSound("win");celebrate();return}draw();$("#connect-hint").textContent="🎉 Isso! Par encontrado!";}else{playSound("oops");$("#connect-hint").textContent="Quase! Olhe a bandeira e tente outro nome. 💪";b.classList.remove("nudge");void b.offsetWidth;b.classList.add("nudge");}});
 }
 draw();
}
function missingGame(){
 const round=shuffle(countries).slice(0,5);let i=0,score=0;
 const clues={"Brasil":"É o maior país da América do Sul e tem a Floresta Amazônica.","Japão":"É um arquipélago da Ásia conhecido como a terra do sol nascente.","França":"Fica na Europa e sua capital é Paris.","África do Sul":"Fica no extremo sul do continente africano e tem três capitais.","Canadá":"É um país da América do Norte famoso por seus lagos e por uma folha em sua bandeira.","Austrália":"É um país da Oceania onde vivem cangurus e coalas.","Egito":"Fica no nordeste da África e abriga as famosas pirâmides de Gizé.","Itália":"Fica no sul da Europa e tem formato parecido com uma bota.","Índia":"É um país do sul da Ásia conhecido pelo Taj Mahal.","México":"Fica na América do Norte e sua capital é Cidade do México.","Quênia":"Fica no leste da África e é conhecido por suas savanas.","Argentina":"Fica na América do Sul e sua capital é Buenos Aires."};
 function draw(){
  if(i===round.length){$("#activity-content").innerHTML='<div class="result-screen"><div class="result-cup">🧭</div><h3>Explorador incrível!</h3><p>Você descobriu '+score+' de '+round.length+' países pelas pistas!</p><button class="primary-btn" id="missing-again">🎮 Jogar de novo! ↻</button></div>';$("#missing-again").onclick=missingGame;return}
  const c=round[i],opts=shuffle([c,...shuffle(countries.filter(x=>x.name!==c.name)).slice(0,2)]);
  $("#activity-content").innerHTML='<div class="quiz clue-game"><div class="quiz-topline"><span>🕵️ DETETIVES DO MUNDO</span><span>PISTA '+(i+1)+' / '+round.length+'</span></div><div class="quiz-meter"><i style="width:'+i/round.length*100+'%"></i></div><div class="clue-emoji">🔍🌎</div><h3>Descubra o país misterioso!</h3><div class="country-clue">💡 '+clues[c.name]+'</div><div class="answers">'+opts.map(x=>'<button class="answer" data-missing="'+x.name+'">'+x.flag+' <span>'+x.name+'</span></button>').join('')+'</div><div id="feedback"></div></div>';
  document.querySelectorAll("[data-missing]").forEach(b=>b.onclick=()=>{const ok=b.dataset.missing===c.name;document.querySelectorAll("[data-missing]").forEach(x=>{x.disabled=true;if(x.dataset.missing===c.name)x.classList.add("correct")});if(!ok){playSound("oops");b.classList.add("wrong")}if(ok){playSound("success");score++;progress.stars++;save();b.classList.add("win-pop")}$("#feedback").innerHTML='<div class="feedback '+(ok?"good":"try")+'">'+(ok?"🎉 Pista descoberta!":"💡 O país era")+' <b>'+c.name+'</b>! Muito bem, explorador!</div><button class="primary-btn next-btn" id="missing-next">Próxima pista →</button>';$("#missing-next").onclick=()=>{i++;draw()}});
 }
 draw();
}
$("#start-learning").onclick=()=>{scrollGame();setTab("learn")};
$("#open-flags").onclick=()=>{scrollGame();setTab("matching")};
$("#begin-lesson").onclick=()=>setTab("learn");
document.querySelectorAll(".mode-tab").forEach(b=>b.onclick=()=>setTab(b.dataset.mode));
document.querySelectorAll("[data-launch]").forEach(b=>b.onclick=()=>{scrollGame();setTab(b.dataset.launch)});
stats();
