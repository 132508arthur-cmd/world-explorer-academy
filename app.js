const countries=[
{name:"Brazil",flag:"🇧🇷",continent:"South America",fact:"Brazil is the largest country in South America. Its flag has a green field, a yellow diamond and a blue globe."},
{name:"Japan",flag:"🇯🇵",continent:"Asia",fact:"Japan is an island country in East Asia. The red circle on its flag represents the sun."},
{name:"France",flag:"🇫🇷",continent:"Europe",fact:"France is in Europe. Its flag has three vertical stripes: blue, white and red."},
{name:"South Africa",flag:"🇿🇦",continent:"Africa",fact:"South Africa is at the southern tip of Africa. Its flag has six colors."},
{name:"Canada",flag:"🇨🇦",continent:"North America",fact:"Canada is in North America. Its flag features a red maple leaf."},
{name:"Australia",flag:"🇦🇺",continent:"Oceania",fact:"Australia is both a country and a continent-sized landmass. Its flag includes stars."},
{name:"Egypt",flag:"🇪🇬",continent:"Africa",fact:"Egypt is in northeastern Africa. The Nile River flows through the country."},
{name:"Italy",flag:"🇮🇹",continent:"Europe",fact:"Italy is in southern Europe. Its flag has green, white and red vertical stripes."},
{name:"India",flag:"🇮🇳",continent:"Asia",fact:"India is in South Asia. Its flag has saffron, white and green bands with a blue wheel."},
{name:"Mexico",flag:"🇲🇽",continent:"North America",fact:"Mexico is in North America. Its flag shows an eagle and a snake in the central emblem."},
{name:"Kenya",flag:"🇰🇪",continent:"Africa",fact:"Kenya is in East Africa. Its flag includes a traditional Maasai shield and spears."},
{name:"Argentina",flag:"🇦🇷",continent:"South America",fact:"Argentina is in South America. Its flag has light blue and white stripes with a golden sun."}
];

const KEY="wea-progress-v3";
let progress={learned:[],stars:0,streak:0,review:[]};
try{progress={...progress,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){}
const $=s=>document.querySelector(s);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(progress))}catch(e){};stats()};
const today=new Date().toLocaleDateString("en-CA");
if(progress.lastVisit!==today){const y=new Date(Date.now()-86400000).toLocaleDateString("en-CA");progress.streak=progress.lastVisit===y?(progress.streak||0)+1:1;progress.lastVisit=today}
function stats(){
 $("#learned-count").textContent=progress.learned.length;
 $("#stars-count").textContent=progress.stars+" ⭐";
 $("#streak").textContent=progress.streak;
 $("#progress-fill").style.width=Math.min(100,progress.learned.length/countries.length*100)+"%";
 $("#progress-label").textContent=progress.learned.length+" / "+countries.length+" countries";
}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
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
 locked=false;const c=quiz[qi],opts=shuffle([c,...shuffle(countries.filter(x=>x.name!==c.name)).slice(0,3)]);
 $("#activity-content").innerHTML='<div class="quiz"><div class="quiz-topline"><span>🎉 SUPER DESAFIO DAS BANDEIRAS</span><span>RODADA '+(qi+1)+' / '+quiz.length+'</span></div><div class="quiz-meter"><i style="width:'+qi/quiz.length*100+'%"></i></div><div class="quiz-flag">'+c.flag+'</div><h3>🤔 Você conhece esta bandeira?</h3><div class="answers">'+opts.map(o=>'<button class="answer" data-answer="'+o.name+'">'+o.name+'</button>').join("")+'</div><div id="feedback"></div></div>';
 document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>answer(b,c));
}
function answer(btn,c){
 if(locked)return;locked=true;const ok=btn.dataset.answer===c.name;
 document.querySelectorAll("[data-answer]").forEach(b=>{b.disabled=true;if(b.dataset.answer===c.name)b.classList.add("correct")});
 if(!ok)btn.classList.add("wrong");
 if(ok){qscore++;progress.stars++}else if(!progress.review.includes(c.name))progress.review.push(c.name);
 save();
 $("#feedback").innerHTML='<div class="feedback '+(ok?"good":"try")+'">'+(ok?"🎉 🎊 ACERTOU!":"💡 Quase lá!")+' <b>'+c.name+'</b> fica em '+c.continent+'. '+c.fact+'</div><button class="primary-btn next-btn" id="next">'+(qi===quiz.length-1?"Ver minhas estrelas":"Próxima!")+" →</button>";
 $("#next").onclick=()=>{qi++;renderQuiz()};
}
function memoryGame(){
 const chosen=shuffle(countries).slice(0,6),cards=shuffle(chosen.flatMap(c=>[{country:c,kind:"flag"},{country:c,kind:"name"}]));
 let first=null,matched=new Set(),moves=0,waiting=false;
 $("#activity-content").innerHTML='<div class="game-intro"><span class="game-emoji">🧩</span><div><h3>Memória divertida</h3><p>Vire duas cartinhas e encontre a bandeira e seu país!</p></div><span class="move-counter" id="moves">0 tentativas</span></div><div class="memory-grid">'+cards.map((c,i)=>'<button class="memory-card" data-index="'+i+'"><span class="card-back">?</span><span class="card-face">'+(c.kind==="flag"?c.country.flag:c.country.name)+'</span></button>').join("")+'</div><div id="memory-message" class="game-tip">👆 Toque em duas cartinhas para achar os pares!</div>';
 document.querySelectorAll(".memory-card").forEach(b=>b.onclick=()=>{
  const i=Number(b.dataset.index),c=cards[i];if(waiting||matched.has(i)||b.classList.contains("revealed"))return;
  b.classList.add("revealed");
  if(!first){first={i,c,b};return}
  moves++;$("#moves").textContent=moves+" tentativas";
  if(first.c.country.name===c.country.name&&first.c.kind!==c.kind){
   matched.add(first.i);matched.add(i);b.classList.add("matched");first.b.classList.add("matched");progress.stars++;save();first=null;
   if(matched.size===cards.length)$("#memory-message").innerHTML="🏅 🏆 PARABÉNS! Você encontrou todos os pares! <button class='text-btn' id='memory-again'>Jogar de novo</button>";
   if($("#memory-again"))$("#memory-again").onclick=memoryGame;
  }else{
   waiting=true;const prev=first.b;first=null;
   setTimeout(()=>{prev.classList.remove("revealed");b.classList.remove("revealed");waiting=false},850);
  }
 });
}
function continentGame(){
 const round=shuffle(countries).slice(0,8);let i=0,points=0;
 function draw(){
  if(i===round.length){$("#activity-content").innerHTML='<div class="result-screen"><div class="result-cup">🌍</div><h3>Aventura concluída!</h3><p>Você acertou '+points+' de '+round.length+' países.</p><button class="primary-btn" id="continent-again">Jogar de novo ↻</button></div>';$("#continent-again").onclick=continentGame;return}
  const c=round[i],opts=shuffle(["Africa","Asia","Europe","North America","South America","Oceania"]);
  $("#activity-content").innerHTML='<div class="quiz"><div class="quiz-topline"><span>🧭 🌍 VIAGEM PELO PLANETA</span><span>'+(i+1)+' / '+round.length+'</span></div><div class="quiz-flag">'+c.flag+'</div><h3>Onde fica o país '+c.name+'?</h3><div class="answers">'+opts.map(o=>'<button class="answer" data-continent="'+o+'">'+o+'</button>').join("")+'</div><div id="feedback"></div></div>';
  document.querySelectorAll("[data-continent]").forEach(b=>b.onclick=()=>{const ok=b.dataset.continent===c.continent;document.querySelectorAll("[data-continent]").forEach(x=>{x.disabled=true;if(x.dataset.continent===c.continent)x.classList.add("correct")});if(!ok)b.classList.add("wrong");if(ok){points++;progress.stars++;save()}$("#feedback").innerHTML='<div class="feedback '+(ok?"good":"try")+'">'+(ok?"🌟 Isso aí!":"💡 A resposta certa é")+' '+c.continent+'. '+c.fact+'</div><button class="primary-btn next-btn" id="continent-next">Próxima aventura →</button>';$("#continent-next").onclick=()=>{i++;draw()}});
 }
 draw();
}
function matchingGame(){
 const set=shuffle(countries).slice(0,4);let selected=null,done=new Set(),tries=0;
 function draw(){
  $("#activity-content").innerHTML='<div class="game-intro"><span class="game-emoji">🧷</span><div><h3>🧩 Quem é o dono desta bandeira?</h3><p>Toque na bandeira e depois escolha o país certo!</p></div><span class="move-counter">'+done.size+' / 4</span></div><div class="match-board"><div class="match-column">'+set.map(c=>'<button class="match-choice flag-choice" data-flag="'+c.name+'" '+(done.has(c.name)?"disabled":"")+'>'+c.flag+'</button>').join("")+'</div><div class="match-column">'+shuffle(set).map(c=>'<button class="match-choice name-choice" data-name="'+c.name+'" '+(done.has(c.name)?"disabled":"")+'>'+c.name+'</button>').join("")+'</div></div><div id="match-feedback" class="game-tip">👆 Escolha uma bandeira para começar!</div>';
  document.querySelectorAll(".flag-choice").forEach(b=>b.onclick=()=>{selected=b.dataset.flag;document.querySelectorAll(".flag-choice").forEach(x=>x.classList.toggle("selected",x===b));$("#match-feedback").textContent="Muito bem! Agora toque no nome do país!"});
  document.querySelectorAll(".name-choice").forEach(b=>b.onclick=()=>{if(!selected){$("#match-feedback").textContent="Escolha uma bandeira primeiro!";return}tries++;if(b.dataset.name===selected){done.add(selected);progress.stars++;save();selected=null;if(done.size===4){$("#activity-content").innerHTML='<div class="result-screen"><div class="result-cup">🏅</div><h3>🎉 Você ligou todos os pares!</h3><p>Você conseguiu em '+tries+' tentativas.</p><button class="primary-btn" id="matching-again">Jogar de novo</button></div>';$("#matching-again").onclick=matchingGame}else draw()}else{$("#match-feedback").textContent="Quase! Tente outro nome!";b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),350)}});
 }
 draw();
}
function missingGame(){
 const round=shuffle(countries).slice(0,6);let i=0,score=0;
 function draw(){
  if(i===round.length){$("#activity-content").innerHTML='<div class="result-screen"><div class="result-cup">🔎</div><h3>Olhos de explorador!</h3><p>Você encontrou '+score+' de '+round.length+' bandeiras.</p><button class="primary-btn" id="missing-again">🎮 Jogar de novo! ↻</button></div>';$("#missing-again").onclick=missingGame;return}
  const c=round[i],opts=shuffle([c,...shuffle(countries.filter(x=>x.name!==c.name)).slice(0,3)]);
  $("#activity-content").innerHTML='<div class="quiz"><div class="quiz-topline"><span>🔎 🕵️ DETETIVES DAS BANDEIRAS</span><span>'+(i+1)+' / '+round.length+'</span></div><div class="missing-row">'+shuffle(countries.filter(x=>x.name!==c.name)).slice(0,3).map(x=>'<span>'+x.flag+'</span>').join("")+'<span class="missing-hole">?</span></div><h3>Qual bandeira fugiu?</h3><div class="answers">'+opts.map(x=>'<button class="answer" data-missing="'+x.name+'">'+x.flag+'<small>'+x.name+'</small></button>').join("")+'</div><div id="feedback"></div></div>';
  document.querySelectorAll("[data-missing]").forEach(b=>b.onclick=()=>{const ok=b.dataset.missing===c.name;document.querySelectorAll("[data-missing]").forEach(x=>{x.disabled=true;if(x.dataset.missing===c.name)x.classList.add("correct")});if(!ok)b.classList.add("wrong");if(ok){score++;progress.stars++;save()}$("#feedback").innerHTML='<div class="feedback '+(ok?"good":"try")+'">'+(ok?"✨ Você encontrou!":"💡 A bandeira escondida era")+' <b>'+c.name+'</b>. '+c.fact+'</div><button class="primary-btn next-btn" id="missing-next">Próxima →</button>';$("#missing-next").onclick=()=>{i++;draw()}});
 }
 draw();
}
$("#start-learning").onclick=()=>{scrollGame();setTab("learn")};
$("#open-flags").onclick=()=>{scrollGame();setTab("learn")};
$("#begin-lesson").onclick=()=>setTab("learn");
document.querySelectorAll(".mode-tab").forEach(b=>b.onclick=()=>setTab(b.dataset.mode));
document.querySelectorAll("[data-launch]").forEach(b=>b.onclick=()=>{scrollGame();setTab(b.dataset.launch)});
stats();
