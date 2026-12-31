/* World Explorer Academy — 21 atividades interativas */
(()=>{
"use strict";
const $=s=>document.querySelector(s);
const base=[
{name:"Brasil",flag:"🇧🇷",continent:"América do Sul",capital:"Brasília",region:"América",culture:"O samba, o frevo e o Carnaval fazem parte de muitas tradições brasileiras.",fact:"É o maior país da América do Sul."},
{name:"Japão",flag:"🇯🇵",continent:"Ásia",capital:"Tóquio",region:"Ásia Oriental",culture:"No Japão, o hanami é a tradição de apreciar as flores de cerejeira.",fact:"É um arquipélago formado por muitas ilhas."},
{name:"França",flag:"🇫🇷",continent:"Europa",capital:"Paris",region:"Europa Ocidental",culture:"A França é conhecida por sua arte, moda, culinária e museus.",fact:"A Torre Eiffel fica em Paris."},
{name:"África do Sul",flag:"🇿🇦",continent:"África",capital:"Pretória",region:"África Austral",culture:"O país tem muitas línguas e tradições culturais.",fact:"Sua bandeira reúne seis cores."},
{name:"Canadá",flag:"🇨🇦",continent:"América do Norte",capital:"Ottawa",region:"América do Norte",culture:"O hóquei no gelo é um esporte muito popular no Canadá.",fact:"A folha de bordo aparece em sua bandeira."},
{name:"Austrália",flag:"🇦🇺",continent:"Oceania",capital:"Camberra",region:"Oceania",culture:"A cultura australiana inclui tradições dos povos aborígenes e das ilhas do Estreito de Torres.",fact:"Cangurus vivem naturalmente na Austrália."},
{name:"Egito",flag:"🇪🇬",continent:"África",capital:"Cairo",region:"Norte da África",culture:"O Egito tem uma história antiga ligada ao rio Nilo.",fact:"As pirâmides de Gizé ficam no Egito."},
{name:"Itália",flag:"🇮🇹",continent:"Europa",capital:"Roma",region:"Europa Meridional",culture:"A culinária italiana é conhecida por pratos como pizza e massas.",fact:"Roma é conhecida por seu Coliseu."},
{name:"Índia",flag:"🇮🇳",continent:"Ásia",capital:"Nova Délhi",region:"Sul da Ásia",culture:"O festival das luzes, Diwali, é celebrado por muitas pessoas na Índia.",fact:"O Taj Mahal fica na Índia."},
{name:"México",flag:"🇲🇽",continent:"América do Norte",capital:"Cidade do México",region:"América do Norte",culture:"O Día de Muertos é uma celebração cultural importante no México.",fact:"Sua bandeira tem um emblema de águia."},
{name:"Quênia",flag:"🇰🇪",continent:"África",capital:"Nairóbi",region:"África Oriental",culture:"O Quênia tem muitas comunidades e tradições, incluindo a cultura Maasai.",fact:"É conhecido por suas savanas e vida selvagem."},
{name:"Argentina",flag:"🇦🇷",continent:"América do Sul",capital:"Buenos Aires",region:"América",culture:"O tango é uma expressão cultural famosa da Argentina.",fact:"Sua bandeira tem um sol dourado."}
];
const games=[
["world-challenge","World Explorer Challenge","🌎","Desafio misto com países, bandeiras e capitais.","mixed"],
["flag-master","Flag Master","🚩","Reconheça bandeiras e escolha o país correto.","flag"],
["capital-challenge","Capital Challenge","🏙️","Descubra a capital de cada país.","capital"],
["map-explorer","Map Explorer","🗺️","Associe países aos seus continentes.","continent"],
["family-battle","Family Battle","👨‍👩‍👧‍👦","Duas equipes se revezam para somar pontos.","family"],
["mystery-country","Mystery Country","🕵️","Use pistas para revelar o país misterioso.","clue"],
["geography-master","Geography Master","🧠","Perguntas variadas em nível avançado.","advanced"],
["continent-adventure","Continent Adventure","🧭","Explore os continentes em uma jornada de perguntas.","continent-run"],
["world-memory","World Memory","🧩","Encontre pares de bandeira e nome do país.","memory"],
["advanced-flags","Advanced Flag Identification","🏅","Identifique bandeiras com opções mais parecidas.","advanced-flag"],
["find-country","Find the Country","🔎","Encontre o país a partir de uma característica.","find"],
["true-false","True or False Challenge","⚖️","Decida se as curiosidades são verdadeiras ou falsas.","truefalse"],
["timed-rounds","Timed Quiz Rounds","⏱️","Responda o máximo que conseguir antes do tempo acabar.","timed"],
["country-continent","Country Exploration by Continent","🌐","Escolha um continente e explore seus países.","continent-pick"],
["cultural-discoveries","Cultural Discoveries","🎭","Descubra tradições e curiosidades culturais.","culture"],
["geography-missions","Geography Missions","🚀","Complete uma sequência de pequenas missões.","missions"],
["flag-memory","Flag Memory Games","🎴","Memorize bandeiras e encontre os pares iguais.","flag-memory"],
["world-capitals","World Capitals Challenge","🏛️","Uma rodada especial dedicada às capitais.","capital-timed"],
["parent-child","Parent vs. Child Challenge","👪","Adulto e criança disputam perguntas alternadas.","duel"],
["regional-journey","Regional Exploration Journey","🧳","Viaje por regiões do planeta e descubra seus países.","region"],
["daily-discovery","Daily Discovery","☀️","Uma descoberta diária com pergunta e curiosidade.","daily"]
];
const oldModes={ "world-challenge":"quiz","flag-master":"quiz","map-explorer":"continents","mystery-country":"missing-country","world-memory":"memory","continent-adventure":"continents","find-country":"missing-country","flag-memory":"memory" };
function install(){
 const panel=$(".learning-panel");
 if(!panel||$("#all-21-games"))return;
 const section=document.createElement("section");section.id="all-21-games";section.className="games21-section";
 section.innerHTML='<div class="games21-heading"><div><div class="eyebrow">🎮 CENTRAL DE JOGOS</div><h2>21 aventuras para explorar em família!</h2><p>Escolha uma missão, jogue junto e ganhe estrelinhas.</p></div><span class="games21-count">21 JOGOS</span></div><div class="games21-grid">'+games.map((g,i)=>'<article class="game21-card"><div class="game21-icon">'+g[2]+'</div><div class="game21-num">JOGO '+String(i+1).padStart(2,"0")+'</div><h3>'+g[1]+'</h3><p>'+g[3]+'</p><button type="button" data-game21="'+g[0]+'">Jogar agora <span>→</span></button></article>').join("")+'</div>';
 panel.parentNode.insertBefore(section,panel);
 section.addEventListener("click",e=>{const b=e.target.closest("[data-game21]");if(b)launch(b.dataset.game21)});
}
let score=0,round=0,items=[],kind="",team=0,timer=null,seconds=30,used=new Set();
function sound(type="success"){try{if(window.playSound){window.playSound(type);return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=new C(),o=c.createOscillator(),g=c.createGain();o.frequency.value=type==="oops"?220:880;g.gain.value=.06;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.13)}catch(e){}}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function award(n=1){try{const k="wea-progress-v3",p=JSON.parse(localStorage.getItem(k)||"{}");p.stars=(p.stars||0)+n;localStorage.setItem(k,JSON.stringify(p));const el=$("#stars-count");if(el)el.textContent=p.stars+" ⭐"}catch(e){}}
function show(html){const target=$("#activity-content");if(target){target.innerHTML=html;target.scrollIntoView({behavior:"smooth",block:"nearest"})}}
function launch(id){
 clearInterval(timer);if(window.scrollGame)window.scrollGame();
 if(oldModes[id]&&typeof window.setTab==="function"){window.setTab(oldModes[id]);return}
 const game=games.find(g=>g[0]===id);if(!game)return;
 kind=game[4];score=0;round=0;team=0;used.clear();
 if(kind==="memory"||kind==="flag-memory"){memory(kind);return}
 if(kind==="family"||kind==="duel"){family(kind);return}
 if(kind==="timed"||kind==="capital-timed"){timed(kind);return}
 if(kind==="continent-pick"){continentPick();return}
 if(kind==="missions"){missions();return}
 nextQuestion();
}
function questionFor(c){
 const wrong=shuffle(base.filter(x=>x.name!==c.name));
 let prompt="",correct="",opts=[],extra="";
 switch(kind){
 case "flag":case "advanced-flag": prompt=kind==="flag"?"Qual país tem esta bandeira?":"Observe os detalhes: qual país usa esta bandeira?";extra='<div class="g21-bigflag">'+c.flag+'</div>';correct=c.name;opts=[c.name,...wrong.slice(0,kind==="flag"?3:4).map(x=>x.name)];break;
 case "capital":case "capital-timed":prompt="Qual é a capital de "+c.name+"?";extra='<div class="g21-bigflag">'+c.flag+'</div>';correct=c.capital;opts=[c.capital,...wrong.slice(0,3).map(x=>x.capital)];break;
 case "continent":case "continent-run":prompt="Em qual continente fica "+c.name+"?";extra='<div class="g21-bigflag">'+c.flag+'</div>';correct=c.continent;opts=[...new Set([c.continent,...shuffle(base.map(x=>x.continent)).filter(x=>x!==c.continent)])].slice(0,4);break;
 case "clue":case "find":prompt=kind==="find"?"Que país combina com esta descoberta?":"Qual é o país misterioso?";extra='<div class="g21-clue">💡 '+c.fact+'</div>';correct=c.name;opts=[c.name,...wrong.slice(0,3).map(x=>x.name)];break;
 case "truefalse":{const truth=Math.random()>.35;prompt=truth?c.name+" fica em "+c.continent+".":c.name+" fica em "+wrong[0].continent+".";correct=truth?"Verdadeiro":"Falso";opts=["Verdadeiro","Falso"];extra='<div class="g21-bigflag">'+c.flag+'</div>';break}
 case "culture":prompt="Qual país está ligado a esta tradição?";extra='<div class="g21-clue">🎭 '+c.culture+'</div>';correct=c.name;opts=[c.name,...wrong.slice(0,3).map(x=>x.name)];break;
 case "region":prompt="Em qual região está "+c.name+"?";extra='<div class="g21-bigflag">'+c.flag+'</div>';correct=c.region;opts=[...new Set([c.region,...shuffle(base.map(x=>x.region)).filter(x=>x!==c.region)])].slice(0,4);break;
 case "daily":prompt="Descoberta do dia: qual país é este?";extra='<div class="g21-bigflag">'+c.flag+'</div><div class="g21-clue">'+c.fact+'</div>';correct=c.name;opts=[c.name,...wrong.slice(0,3).map(x=>x.name)];break;
 case "advanced":{const fields=["capital","continent","region"];const f=fields[round%fields.length];prompt=f==="capital"?"Qual é a capital de "+c.name+"?":f==="continent"?"Em qual continente fica "+c.name+"?":"Em qual região fica "+c.name+"?";extra='<div class="g21-bigflag">'+c.flag+'</div>';correct=c[f];opts=[correct,...shuffle(base.filter(x=>x.name!==c.name).map(x=>x[f])).filter((v,i,a)=>a.indexOf(v)===i)].slice(0,3);break}
 default:prompt="Qual país corresponde a esta bandeira?";extra='<div class="g21-bigflag">'+c.flag+'</div>';correct=c.name;opts=[c.name,...wrong.slice(0,3).map(x=>x.name)];
 }
 return {c,prompt,correct,opts:shuffle(opts),extra};
}
function nextQuestion(){
 if(round>=5){finish();return}
 let c=base[Math.floor(Math.random()*base.length)];let tries=0;while(used.has(c.name)&&tries++<20)c=base[Math.floor(Math.random()*base.length)];used.add(c.name);
 const q=questionFor(c);renderQuestion(q);
}
function renderQuestion(q){
 const isDaily=kind==="daily";
 show('<div class="g21-game"><div class="g21-top"><b>🌟 MISSÃO '+(round+1)+' / 5</b><span>Pontos: '+score+'</span></div><div class="g21-progress"><i style="width:'+round/5*100+'%"></i></div>'+q.extra+'<h3>'+q.prompt+'</h3><div class="g21-options">'+q.opts.map(o=>'<button class="g21-option" data-g21-answer="'+encodeURIComponent(o)+'">'+o+'</button>').join("")+'</div><div id="g21-feedback"></div></div>');
 document.querySelectorAll("[data-g21-answer]").forEach(b=>b.onclick=()=>answer(b,q));
}
function answer(btn,q){
 document.querySelectorAll("[data-g21-answer]").forEach(b=>b.disabled=true);
 const value=decodeURIComponent(btn.dataset.g21Answer),ok=value===q.correct;
 if(ok){score++;award(kind==="advanced"||kind==="advanced-flag"?2:1);sound("success");btn.classList.add("right")}else{sound("oops");btn.classList.add("wrong");document.querySelectorAll("[data-g21-answer]").forEach(b=>{if(decodeURIComponent(b.dataset.g21Answer)===q.correct)b.classList.add("right")})}
 $("#g21-feedback").innerHTML='<div class="g21-feedback '+(ok?"good":"try")+'">'+(ok?"🎉 Muito bem!":"💡 Boa tentativa!")+' <b>'+q.correct+'</b><br>'+q.c.fact+'</div><button class="primary-btn g21-next" id="g21-next">'+(round===4?"Ver resultado":"Próxima missão →")+'</button>';
 $("#g21-next").onclick=()=>{round++;nextQuestion()};
}
function finish(){clearInterval(timer);show('<div class="g21-result"><div>🏆✨🌎</div><h2>Missão concluída!</h2><p>Você fez <b>'+score+' de 5 pontos</b>!</p><p>'+(score>=4?"Explorador incrível!":"Continue praticando: cada rodada ensina algo novo.")+'</p><button class="primary-btn" id="g21-retry">Jogar novamente ↻</button></div>');$("#g21-retry").onclick=()=>launch(games.find(g=>g[4]===kind)?.[0]||"world-challenge")}
function memory(type){
 const chosen=shuffle(base).slice(0,4),cards=shuffle(chosen.flatMap(c=>[{c,face:type==="flag-memory"?c.flag:c.flag},{c,face:type==="flag-memory"?c.name:c.name}]));let open=[],matched=0,tries=0,lock=false;
 show('<div class="g21-game"><div class="g21-top"><b>🧠 MEMÓRIA DO MUNDO</b><span id="g21-tries">0 tentativas</span></div><p>Encontre os pares de bandeira e país!</p><div class="g21-memory">'+cards.map((x,i)=>'<button class="g21-memory-card" data-memory="'+i+'">❔</button>').join("")+'</div><div id="g21-feedback" class="g21-feedback good">Toque em duas cartas para revelar!</div></div>');
 document.querySelectorAll("[data-memory]").forEach(b=>b.onclick=()=>{const i=+b.dataset.memory;if(lock||b.classList.contains("matched")||open.some(x=>x.i===i))return;b.textContent=cards[i].face;b.classList.add("flipped");open.push({i,b,c:cards[i].c});if(open.length===2){tries++;$("#g21-tries").textContent=tries+" tentativas";if(open[0].c.name===open[1].c.name){open.forEach(x=>x.b.classList.add("matched"));matched++;award(2);sound("success");open=[];if(matched===4){sound("win");$("#g21-feedback").innerHTML="🏆 Você encontrou todos os pares! <button class='text-btn' id='g21-retry'>Jogar de novo</button>";$("#g21-retry").onclick=()=>memory(type)}}else{sound("oops");lock=true;setTimeout(()=>{open.forEach(x=>{x.b.textContent="❔";x.b.classList.remove("flipped")});open=[];lock=false},850)}}});
}
function family(mode){
 const names=mode==="duel"?["Adulto","Criança"]:["Equipe Sol","Equipe Lua"];let scores=[0,0],n=0;
 function draw(){if(n>=10){const winner=scores[0]===scores[1]?"Empate!":names[scores[0]>scores[1]?0:1]+" venceu!";show('<div class="g21-result"><div>🏆👨‍👩‍👧‍👦</div><h2>'+winner+'</h2><p>'+names[0]+": "+scores[0]+" pontos · "+names[1]+": "+scores[1]+' pontos</p><button class="primary-btn" id="g21-family-again">Revanche!</button></div>');$("#g21-family-again").onclick=()=>family(mode);return}
 const c=base[Math.floor(Math.random()*base.length)],q=questionFor({...c});const active=n%2;show('<div class="g21-game"><div class="g21-top"><b>👪 VEZ DE: '+names[active]+'</b><span>'+names[0]+' '+scores[0]+' × '+scores[1]+' '+names[1]+'</span></div><div class="g21-bigflag">'+c.flag+'</div><h3>Qual é o país desta bandeira?</h3><div class="g21-options">'+shuffle([c.name,...shuffle(base.filter(x=>x.name!==c.name)).slice(0,3).map(x=>x.name)]).map(x=>'<button class="g21-option" data-family="'+x+'">'+x+'</button>').join("")+'</div><div id="g21-feedback"></div></div>');
 document.querySelectorAll("[data-family]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-family]").forEach(x=>x.disabled=true);const ok=b.dataset.family===c.name;if(ok){scores[active]++;award(1);sound("success")}else sound("oops");$("#g21-feedback").innerHTML='<div class="g21-feedback '+(ok?"good":"try")+'">'+(ok?"Ponto para "+names[active]+"!":"A resposta era "+c.name+".")+'</div><button class="primary-btn" id="g21-family-next">Passar a vez →</button>';$("#g21-family-next").onclick=()=>{n++;draw()}})}
 draw();
}
function timed(type){
 seconds=type==="capital-timed"?45:30;score=0;let c=null,locked=false;
 function draw(){if(seconds<=0){clearInterval(timer);show('<div class="g21-result"><div>⏱️🏆</div><h2>Tempo encerrado!</h2><p>Você acertou '+score+' perguntas!</p><button class="primary-btn" id="g21-time-again">Tentar novamente</button></div>');$("#g21-time-again").onclick=()=>timed(type);return}
 c=base[Math.floor(Math.random()*base.length)];const q=questionFor({...c});show('<div class="g21-game"><div class="g21-top"><b>⚡ DESAFIO CONTRA O TEMPO</b><span>⏱️ <strong id="g21-clock">'+seconds+'</strong>s · ⭐ '+score+'</span></div><div class="g21-bigflag">'+c.flag+'</div><h3>'+(type==="capital-timed"?"Qual é a capital de "+c.name+"?":"Qual é o nome deste país?")+'</h3><div class="g21-options">'+(type==="capital-timed"?shuffle([c.capital,...shuffle(base.filter(x=>x.name!==c.name)).slice(0,3).map(x=>x.capital)]):shuffle([c.name,...shuffle(base.filter(x=>x.name!==c.name)).slice(0,3).map(x=>x.name)])).map(x=>'<button class="g21-option" data-timed="'+x+'">'+x+'</button>').join("")+'</div><div id="g21-feedback"></div></div>');document.querySelectorAll("[data-timed]").forEach(b=>b.onclick=()=>{if(locked)return;locked=true;const right=type==="capital-timed"?c.capital:c.name;if(b.dataset.timed===right){score++;award();sound("success")}else sound("oops");setTimeout(()=>{locked=false;draw()},350)})}
 draw();timer=setInterval(()=>{seconds--;const el=$("#g21-clock");if(el)el.textContent=seconds;if(seconds<=0){clearInterval(timer);draw()}},1000);
}
function continentPick(){
 const continents=[...new Set(base.map(c=>c.continent))];show('<div class="g21-game"><h3>Escolha um continente para explorar!</h3><div class="g21-options">'+continents.map(c=>'<button class="g21-option" data-contpick="'+c+'">'+c+'</button>').join("")+'</div></div>');
 document.querySelectorAll("[data-contpick]").forEach(b=>b.onclick=()=>{const c=b.dataset.contpick,found=base.filter(x=>x.continent===c);show('<div class="g21-game"><div class="g21-bigflag">🌍</div><h3>Explore '+c+'</h3><div class="g21-country-list">'+found.map(x=>'<div><span>'+x.flag+'</span><b>'+x.name+'</b><small>Capital: '+x.capital+'</small></div>').join("")+'</div><p>Escolha um país para descobrir uma curiosidade.</p><div class="g21-options">'+found.map(x=>'<button class="g21-option" data-countryfact="'+x.name+'">'+x.name+'</button>').join("")+'</div><div id="g21-feedback"></div></div>');document.querySelectorAll("[data-countryfact]").forEach(x=>x.onclick=()=>{const country=found.find(y=>y.name===x.dataset.countryfact);$("#g21-feedback").innerHTML='<div class="g21-feedback good">'+country.flag+' <b>'+country.name+'</b><br>'+country.fact+'<br>Capital: '+country.capital+'</div>'})});
}
function missions(){const tasks=["Encontre uma bandeira da África.","Descubra a capital de um país da Europa.","Identifique um país da América do Sul.","Encontre um país da Ásia.","Descubra um país da Oceania."];let i=0;function draw(){if(i===tasks.length){finish();return}const c=base.find(x=>["África","Europa","América do Sul","Ásia","Oceania"][i]===x.continent)||base[i];const correct=i===0?"África":i===1?"Roma":i===2?"Brasil":i===3?"Japão":"Austrália";let opts=i===0?["África","Europa","Ásia","Oceania"]:i===1?["Roma","Paris","Cairo","Tóquio"]:i===2?["Brasil","Canadá","Índia","Egito"]:i===3?["Japão","México","Itália","Quênia"]:["Austrália","França","Argentina","Índia"];show('<div class="g21-game"><div class="g21-top"><b>🚀 MISSÃO '+(i+1)+' / 5</b><span>⭐ '+score+'</span></div><h3>'+tasks[i]+'</h3><div class="g21-options">'+shuffle(opts).map(x=>'<button class="g21-option" data-mission="'+x+'">'+x+'</button>').join("")+'</div><div id="g21-feedback"></div></div>');document.querySelectorAll("[data-mission]").forEach(b=>b.onclick=()=>{const ok=b.dataset.mission===correct;if(ok){score++;award();sound("success")}else sound("oops");$("#g21-feedback").innerHTML='<div class="g21-feedback '+(ok?"good":"try")+'">'+(ok?"Missão cumprida!":"A resposta era "+correct+".")+'</div><button class="primary-btn" id="g21-mission-next">Próxima missão →</button>';$("#g21-mission-next").onclick=()=>{i++;draw()}})}draw()}
document.addEventListener("DOMContentLoaded",install);if(document.readyState!=="loading")install();
})();
