// @part Minijogo Caldeirão — 18 gemas, 35 segundos a partir da primeira gema correta.
const CAULDRON_GEMS=[
  ["bug-gem","Inseto"],["dark-gem","Sombrio"],["dragon-gem","Dragão"],["electric-gem","Elétrico"],["fairy-gem","Fada"],
  ["fighting-gem","Lutador"],["fire-gem","Fogo"],["flying-gem","Voador"],["ghost-gem","Fantasma"],["grass-gem","Planta"],
  ["ground-gem","Terrestre"],["ice-gem","Gelo"],["normal-gem","Normal"],["poison-gem","Veneno"],["psychic-gem","Psíquico"],
  ["rock-gem","Pedra"],["steel-gem","Aço"],["water-gem","Água"]
];
const CAULDRON_POSITIONS=[[10,9],[26,9],[42,9],[58,9],[74,9],[90,9],[10,91],[26,91],[42,91],[58,91],[74,91],[90,91],[10,32],[10,50],[10,68],[90,32],[90,50],[90,68]];
const CAULDRON_SPRITE=id=>`assets/cauldron-gems/${id}.png`;
const CAULDRON_TOTAL=18,CAULDRON_TIME_MS=35*1000,CAULDRON_FAIL_MS=10*60*1000,CAULDRON_WIN_MS=5*60*1000;
if(!S.cauldron||typeof S.cauldron!=="object")S.cauldron={nextAt:0,attempt:null,last:null};
S.cauldron.nextAt=Math.max(0,Number(S.cauldron.nextAt)||0);
if(S.cauldron.attempt){
  const a=S.cauldron.attempt;
  const valid=Array.isArray(a.seq)&&a.seq.length===CAULDRON_TOTAL&&a.seq.every(id=>CAULDRON_GEMS.some(g=>g[0]===id))&&new Set(a.seq).size===CAULDRON_TOTAL;
  if(!valid){
    S.cauldron.attempt=null;
    S.cauldron.nextAt=Math.max(S.cauldron.nextAt,Date.now()+CAULDRON_FAIL_MS);
    S.cauldron.last={ok:false,text:"A tentativa anterior foi encerrada pela atualização das regras. Aguarde 10 minutos para tentar novamente."};
  }else{
    a.step=Math.max(0,Math.min(CAULDRON_TOTAL-1,Math.floor(Number(a.step)||0)));
    a.selected="";
    let needsSave=false;
    if(a.step===0&&a.started!==true){
      needsSave=a.started!==false||Number(a.deadline)!==0||Number(a.durationMs)!==CAULDRON_TIME_MS;
      a.started=false;a.deadline=0;a.durationMs=CAULDRON_TIME_MS;
    }else{
      const wasStarted=a.started===true,oldDuration=Number(a.durationMs)||20*1000,oldDeadline=Number(a.deadline);
      const validDeadline=Number.isFinite(oldDeadline)&&oldDeadline>0;
      a.started=true;a.deadline=validDeadline?oldDeadline:Date.now()+oldDuration;
      if(oldDuration<CAULDRON_TIME_MS)a.deadline+=CAULDRON_TIME_MS-oldDuration;
      a.durationMs=CAULDRON_TIME_MS;
      needsSave=!wasStarted||!validDeadline||oldDuration!==CAULDRON_TIME_MS;
    }
    if(needsSave)saveNow();
  }
}
const cauldronGem=id=>CAULDRON_GEMS.find(g=>g[0]===id);
const cauldronTime=ms=>`${Math.max(0,Math.ceil(ms/1000))}s`;
const cauldronCooldownTime=ms=>{const total=Math.max(0,Math.ceil(ms/1000));return`${String(Math.floor(total/60)).padStart(2,"0")}:${String(total%60).padStart(2,"0")}`};
function cauldronBuildSequence(){
  const seq=CAULDRON_GEMS.map(g=>g[0]);
  for(let i=seq.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[seq[i],seq[j]]=[seq[j],seq[i]]}
  return seq;
}
function cauldronStart(){
  const now=Date.now();
  if(now<S.cauldron.nextAt)return toast(`⏳ Aguarde ${cauldronCooldownTime(S.cauldron.nextAt-now)} para tentar novamente.`);
  if(S.cauldron.attempt)return toast("Continue a sequência de gemas já iniciada.");
  S.cauldron.last=null;S.cauldron.attempt={seq:cauldronBuildSequence(),layout:cauldronBuildSequence(),step:0,selected:"",started:false,deadline:0,durationMs:CAULDRON_TIME_MS};
  saveNow();renderCauldron();
}
function cauldronRush(){
  if(S.cauldron.attempt)return toast("Continue a sequência de gemas já iniciada.");
  if(Date.now()>=S.cauldron.nextAt)return toast("O Caldeirão já está disponível para uma nova tentativa.");
  if(Number(S.co||0)<1000)return toast("Você precisa de 1.000 🪙 para tentar imediatamente.");
  S.co=Number(S.co||0)-1000;S.cauldron.nextAt=0;saveNow();renderHeader();cauldronStart();
}
function cauldronFail(reason){
  const a=S.cauldron.attempt;if(!a)return;
  S.cauldron.attempt=null;
  const failureAt=reason==="time"?Number(a.deadline)||Date.now():Date.now();
  S.cauldron.nextAt=failureAt+CAULDRON_FAIL_MS;
  const text=reason==="time"?"O tempo acabou antes de misturar todas as gemas. Você falhou e poderá tentar novamente em 10 minutos.":"Você selecionou uma gema incorreta. Você falhou e poderá tentar novamente em 10 minutos.";
  S.cauldron.last={ok:false,text};saveNow();toast(reason==="time"?"⏱ Tempo esgotado! O caldeirão ficará fechado por 10 minutos.":"🧪 Gema incorreta! O caldeirão ficará fechado por 10 minutos.","err");renderCauldron();
}
function cauldronTimeExpired(){
  const a=S.cauldron.attempt;
  if(a&&a.started&&Number(a.deadline)>0&&Date.now()>=a.deadline){cauldronFail("time");return true}
  return false;
}
function cauldronSelect(id){
  const a=S.cauldron.attempt;if(!a||!cauldronGem(id))return;
  if(cauldronTimeExpired())return;
  if(id!==a.seq[a.step])return cauldronFail("gem");
  if(!a.started){a.started=true;a.deadline=Date.now()+CAULDRON_TIME_MS;a.durationMs=CAULDRON_TIME_MS}
  a.selected=id;cauldronTryGem(id);
}
function cauldronUseSelected(){
  const a=S.cauldron.attempt;if(!a)return;
  if(cauldronTimeExpired())return;
  if(!a.selected)return toast("Clique em uma gema ao redor do caldeirão para enviá-la.");
  cauldronTryGem(a.selected);
}
function cauldronAward(){
  const r=Math.random();
  if(r<.02){S.inv.mg1=(S.inv.mg1||0)+2;return"💎 2× Mega Stone"}
  if(r<.15){S.inv.mg1=(S.inv.mg1||0)+1;return"💎 Mega Stone"}
  const type=Math.floor(Math.random()*4);
  if(type===0){const n=200+Math.floor(Math.random()*801);S.co=(S.co||0)+n;return`🪙 ${n.toLocaleString("pt-BR")} moedas`}
  if(type===1){const n=50+Math.floor(Math.random()*71);S.cc=(S.cc||0)+n;return`🎟️ ${n} Cassino Coins`}
  if(type===2){const n=50+Math.floor(Math.random()*71);S.triadCoins=(S.triadCoins||0)+n;return`🪙 ${n} Triad Coins`}
  const latestBerries=["bd4","bd5","bd6"],rareBerry=Math.random()<.01;
  const berries=rareBerry?latestBerries:["ba1","ba2","ba3","ba4","ba5","ba6","bd1","bd2","bd3"];
  const id=berries[Math.floor(Math.random()*berries.length)],n=rareBerry?1+Math.floor(Math.random()*3):50+Math.floor(Math.random()*71);
  S.inv[id]=(S.inv[id]||0)+n;return`🍓 ${n} ${IT[id][0]}`
}
function cauldronTryGem(id){
  const a=S.cauldron.attempt;if(!a)return;
  if(cauldronTimeExpired())return;
  if(!cauldronGem(id)||id!==a.seq[a.step])return cauldronFail("gem");
  if(a.selected!==id)return toast("A gema do centro ainda não foi selecionada.");
  a.step++;a.selected="";
  if(a.step>=CAULDRON_TOTAL){
    const reward=cauldronAward();S.cauldron.attempt=null;S.cauldron.nextAt=Date.now()+CAULDRON_WIN_MS;
    S.cauldron.last={ok:true,text:reward};
    saveNow();renderHeader();toast(`✨ Caldeirão concluído! ${reward}.`);renderCauldron();return;
  }
  saveNow();renderCauldron();
}
function renderCauldron(){
  const root=$("CLD");if(!root)return;
  if(cauldronTimeExpired())return;
  const state=S.cauldron,attempt=state.attempt,remaining=Math.max(0,state.nextAt-Date.now());
  const target=attempt?cauldronGem(attempt.seq[attempt.step]):null;
  const defaultLayout=CAULDRON_GEMS.map(g=>g[0]),layout=attempt&&Array.isArray(attempt.layout)&&attempt.layout.length===CAULDRON_TOTAL&&new Set(attempt.layout).size===CAULDRON_TOTAL&&attempt.layout.every(id=>cauldronGem(id))?attempt.layout:defaultLayout;
  const gems=layout.map((gid,i)=>{const [id,name]=cauldronGem(gid);return`<button class="cauldron-gem${attempt&&attempt.selected===id?" selected":""}" style="--gem-x:${CAULDRON_POSITIONS[i][0]}%;--gem-y:${CAULDRON_POSITIONS[i][1]}%" type="button" aria-label="${name} Gem" title="${name} Gem" onclick="cauldronSelect('${id}')"><img src="${CAULDRON_SPRITE(id)}" alt="${name} Gem"></button>`}).join("");
  const stage=attempt?`<div class="cauldron-timer" role="timer" aria-live="polite"><span>⏱ TEMPO RESTANTE</span><b id="CAULDRON_TIMER">${attempt.started?cauldronTime(attempt.deadline-Date.now()):"—"}</b></div><div class="cauldron-stage" aria-label="Tabuleiro com as 18 gemas ao redor do caldeirão">${gems}<button class="cauldron-drop-zone" type="button" aria-label="Caldeirão" onclick="cauldronUseSelected()"><img class="cauldron-pot" src="assets/witch-cauldron-512.png" alt="Caldeirão de bruxa"><span class="cauldron-target"><img src="${CAULDRON_SPRITE(target[0])}" alt="Gema solicitada: ${target[1]}"></span><span class="cauldron-center-progress" aria-live="polite"><b>${attempt.step}/${CAULDRON_TOTAL}</b><small>Combinadas · restam ${CAULDRON_TOTAL-attempt.step}</small></span></button></div>`:remaining>0?`<div class="cauldron-cooldown-actions"><button class="b ok-b cauldron-start" id="CAULDRON_START" onclick="cauldronStart()" disabled>⏳ Tentar em <span id="CAULDRON_COUNTDOWN">${cauldronCooldownTime(remaining)}</span></button><button class="b sec-b cauldron-rush" id="CAULDRON_RUSH" onclick="cauldronRush()">Tentar imediatamente por 1000 🪙</button></div>`:`<button class="b ok-b cauldron-start" id="CAULDRON_START" onclick="cauldronStart()">🧙 Iniciar sequência</button>`;
  const last=state.last?`<div class="cauldron-result ${state.last.ok?"ok":"fail"}" role="status">${state.last.text}</div>`:"";
  root.innerHTML=`<div class="cauldron-panel"><header class="cauldron-heading"><h1>🧙 Caldeirão</h1><p>Combine todas as gemas na ordem correta, dentro do tempo limite, para obter grandes recompensas! Mega Stone: 15% de chance; 2% de chance de receber 2.</p></header>${last}${stage}</div>`;
}
setInterval(()=>{
  const root=$("CLD");if(!root||!root.classList.contains("on"))return;
  const attempt=S.cauldron.attempt;
  if(attempt){
    if(!attempt.started)return;
    if(cauldronTimeExpired())return;
    const timer=$("CAULDRON_TIMER");if(timer){timer.textContent=cauldronTime(attempt.deadline-Date.now());timer.classList.toggle("urgent",attempt.deadline-Date.now()<=5000)}
    return;
  }
  const left=Math.max(0,S.cauldron.nextAt-Date.now()),timer=$("CAULDRON_COUNTDOWN"),button=$("CAULDRON_START"),rush=$("CAULDRON_RUSH");
  if(timer)timer.textContent=cauldronCooldownTime(left);
  if(rush)rush.style.display=left<=0?"none":"";
  if(button&&left===0){button.disabled=false;button.textContent="🧙 Iniciar sequência"}
},100);
