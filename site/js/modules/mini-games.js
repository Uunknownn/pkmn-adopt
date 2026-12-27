// @part Aba Apostar (coinflip) e Shinizer


// --- ABA APOSTAR (MINI-GAMES) ---
let AP_SUB_TAB = "coinflip";
let CF_BET = 10;
let CF_SIDE = "cara";
let CF_LAST = null;
let CF_BUSY = false;
let SEQ_ACTIVE = false;
let SEQ_PHASE = "idle";
let SEQ_PATTERN = [];
let SEQ_INPUT = [];
let SEQ_LEVEL = 1;
let SEQ_PRIZE = 5;
let SEQ_COMPLETED = 0;
let SEQ_LIT = -1;
let SEQ_RUN_ID = 0;
let SEQ_TAP_TIMER = null;

function setApostarSubTab(sub){
  AP_SUB_TAB = sub;
  apostarUi();
}
function maxCoinflipBet(){
  return Math.floor((S.co || 0) * 0.5);
}
function setCoinflipBetPct(pct){
  const mx = maxCoinflipBet();
  CF_BET = Math.max(1, Math.floor(mx * pct));
  if(CF_BET > mx) CF_BET = mx;
  apostarUi();
}
function updateCoinflipInput(val){
  const mx = maxCoinflipBet();
  let n = Math.floor(Number(val) || 0);
  if(n < 0) n = 0;
  if(n > mx) n = mx;
  CF_BET = n;
  const inp = $("CF_INP");
  if(inp && Number(inp.value) !== n) inp.value = n > 0 ? n : "";
  const playBtn = $("CF_PLAY_BTN");
  if(playBtn) playBtn.disabled = CF_BUSY || mx < 1 || CF_BET < 1 || CF_BET > mx;
}
function playCoinflip(){
  if(CF_BUSY) return;
  const mx = maxCoinflipBet();
  const bet = Math.floor(Number(CF_BET) || 0);
  if(mx < 1) return toast("Você precisa de pelo menos 2 moedas para apostar (máx. 50%).");
  if(bet < 1 || bet > mx) return toast(`Aposta inválida! Limite máximo: 🪙 ${mx} (50% das suas moedas).`);
  if(S.co < bet) return toast("Moedas insuficientes.");

  CF_BUSY = true;
  apostarUi();

  setTimeout(()=>{
    const curMx = maxCoinflipBet();
    const validBet = Math.min(bet, curMx);
    if(validBet < 1 || S.co < validBet){
      CF_BUSY = false;
      apostarUi();
      return;
    }
    if(typeof questGamePlayed==="function")questGamePlayed();
    const resultSide = Math.random() < 0.5 ? "cara" : "coroa";
    const won = (resultSide === CF_SIDE);
    if(won){
      S.co += validBet;
      CF_LAST = {won:true, side:resultSide, pick:CF_SIDE, amt:validBet};
      toast(`🪙 Deu ${resultSide.toUpperCase()}! Você venceu e ganhou +🪙 ${validBet}!`);
    }else{
      S.co -= validBet;
      S.st.sp = (S.st.sp || 0) + validBet;
      CF_LAST = {won:false, side:resultSide, pick:CF_SIDE, amt:validBet};
      toast(`💸 Deu ${resultSide.toUpperCase()}! Você perdeu 🪙 ${validBet}.`);
    }
    const newMx = maxCoinflipBet();
    if(CF_BET > newMx) CF_BET = newMx;
    CF_BUSY = false;
    render();
  }, 420);
}
function startSequencer(){
  if(SEQ_ACTIVE)return;
  if((S.co||0)<100)return toast("Você precisa de 100 moedas para iniciar o Sequencer.");
  S.co-=100;
  if(typeof questGamePlayed==="function")questGamePlayed();
  SEQ_ACTIVE=true;SEQ_PHASE="show";SEQ_PATTERN=[Math.floor(Math.random()*9)];SEQ_INPUT=[];
  SEQ_LEVEL=1;SEQ_PRIZE=5;SEQ_COMPLETED=0;SEQ_LIT=-1;
  SEQ_RUN_ID++;
  render();
  sequencerShow(SEQ_RUN_ID);
}
function sequencerShow(runId){
  if(!SEQ_ACTIVE||runId!==SEQ_RUN_ID)return;
  SEQ_PHASE="show";SEQ_INPUT=[];SEQ_LIT=-1;apostarUi();
  let pos=0;
  const lightNext=()=>{
    if(!SEQ_ACTIVE||runId!==SEQ_RUN_ID)return;
    if(pos>=SEQ_PATTERN.length){
      SEQ_LIT=-1;SEQ_PHASE="input";apostarUi();return;
    }
    SEQ_LIT=SEQ_PATTERN[pos++];
    apostarUi();
    setTimeout(()=>{
      if(!SEQ_ACTIVE||runId!==SEQ_RUN_ID)return;
      SEQ_LIT=-1;apostarUi();
      setTimeout(lightNext,220);
    },520);
  };
  setTimeout(lightNext,350);
}
function sequencerTap(index){
  if(!SEQ_ACTIVE||SEQ_PHASE!=="input")return;
  if(SEQ_TAP_TIMER){clearTimeout(SEQ_TAP_TIMER);SEQ_TAP_TIMER=null}
  SEQ_LIT=index;
  SEQ_INPUT.push(index);
  if(SEQ_PATTERN[SEQ_INPUT.length-1]!==index){
    SEQ_ACTIVE=false;SEQ_PHASE="lost";SEQ_LIT=-1;SEQ_PRIZE=0;SEQ_RUN_ID++;
    toast("❌ Sequência errada! Você perdeu todo o prêmio.");
    render();return;
  }
  if(SEQ_INPUT.length===SEQ_PATTERN.length){
    SEQ_COMPLETED++;
    SEQ_PRIZE*=2;
    const milestoneBonus=SEQ_COMPLETED%5===0?10*SEQ_COMPLETED:0;
    if(milestoneBonus)S.cc=(S.cc||0)+milestoneBonus;
    SEQ_LEVEL++;
    SEQ_PATTERN.push(Math.floor(Math.random()*9));
    SEQ_PHASE="transition";
    toast(`✓ Nível ${SEQ_COMPLETED} concluído! Prêmio acumulado: 🪙 ${SEQ_PRIZE}.${milestoneBonus?` Bônus: +${milestoneBonus} Cassino Coins.`:""}`);
    apostarUi();
    const runId=SEQ_RUN_ID;
    SEQ_TAP_TIMER=setTimeout(()=>{SEQ_LIT=-1;apostarUi()},220);
    setTimeout(()=>sequencerShow(runId),750);
  }else{
    apostarUi();
    SEQ_TAP_TIMER=setTimeout(()=>{
      if(SEQ_ACTIVE&&SEQ_PHASE==="input"){SEQ_LIT=-1;apostarUi()}
    },220);
  }
}
function stopSequencer(){
  if(!SEQ_ACTIVE||SEQ_COMPLETED<1)return;
  const prize=SEQ_PRIZE;
  SEQ_ACTIVE=false;SEQ_PHASE="won";SEQ_LIT=-1;SEQ_RUN_ID++;
  S.co=(S.co||0)+prize;
  toast(`🎉 Você encerrou o Sequencer e recebeu 🪙 ${prize}!`);
  render();
}
