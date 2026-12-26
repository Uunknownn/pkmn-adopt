// @part Progresso offline, loop principal (setInterval) e boot

// Loop único unificado de 500ms (reduz overhead de múltiplos timers e DOM queries)
let wasVis=false,gardenUiTick=0;
if(!S.lastEnergyTick||typeof S.lastEnergyTick!=="number")S.lastEnergyTick=Date.now();
else{
  const offlineTicks=Math.min(604800,Math.floor((Date.now()-S.lastEnergyTick)/2000));
  if(offlineTicks>0){
    S.lastEnergyTick+=offlineTicks*2000;
    recoverEnergySeconds(offlineTicks);
  }
}
if(!S.lastXmTick||typeof S.lastXmTick!=="number")S.lastXmTick=Date.now();
else{
  const offlineXmSecs=Math.min(604800,Math.floor((Date.now()-S.lastXmTick)/1000));
  if(offlineXmSecs>0){
    S.lastXmTick+=offlineXmSecs*1000;
    processPartyXmSeconds(offlineXmSecs);
  }
}
if(!S.lastEggTick||typeof S.lastEggTick!=="number")S.lastEggTick=Date.now();
else{
  const offlineEggTicks=Math.min(302400,Math.floor((Date.now()-S.lastEggTick)/2000));
  if(offlineEggTicks>0){
    S.lastEggTick+=offlineEggTicks*2000;
    processPartyEggTicks(offlineEggTicks,true);
  }
}
if(!S.lastAutoTick||typeof S.lastAutoTick!=="number")S.lastAutoTick=Date.now();
else{
  const offlineTicks=Math.min(10080,Math.floor((Date.now()-S.lastAutoTick)/60000));
  if(offlineTicks>0){
    S.lastAutoTick+=offlineTicks*60000;
    processPartyMinutes(offlineTicks,true);
  }
}
// v2.39: bloco de timers dos buffs ativos no topo
function renderBuffTimers(){
  const el=$("BUFF_TIMERS");if(!el)return;
  const now=Date.now(),items=[];
  if(Number(S.bu)>now)items.push(["✨","Boost de Raridade",S.bu]);
  if(Number(S.gardenDoubleExp)>now)items.push(["🌾","Colheita Mágica",S.gardenDoubleExp]);
  if(Number(S.eggExploderExp)>now)items.push(["💥","Egg Exploder",S.eggExploderExp]);
  if(Number(S.enMaxExp)>now)items.push(["⚡",`Energia Máx. +${S.enMaxBonus||0}`,S.enMaxExp]);
  if(Number(S.cpExp)>now)items.push(["🥤","Coke Pop",S.cpExp]);
  if(Number(S.txpBoostExp)>now)items.push(["📈","XP Treinador 2×",S.txpBoostExp]);
  if(!items.length){el.hidden=true;el.innerHTML="";return}
  el.hidden=false;el.innerHTML=items.map(([ic,name,exp])=>`<span class="buff-chip">${ic} <b>${name}</b> <small>${fmt(exp-now)}</small></span>`).join("");
}
renderBuffTimers();
setInterval(()=>{
  const now=Date.now();
  renderBuffTimers();
  if(S.eggExploderExp&&now>=S.eggExploderExp){S.eggExploderExp=0;toast("\ud83d\udca5 O efeito do Egg Exploder terminou.");save()}
  if(S.gardenDoubleExp&&now>=S.gardenDoubleExp){S.gardenDoubleExp=0;toast("🌾 A Colheita Mágica terminou.");save()}
  else if(S.eggExploderExp>now){
    let hx=0;
    (S.party||[]).forEach((c,i)=>{if(c&&c.t==="egg"){S.party[i]=born(c);hx++}});
    if(hx){toast(`\ud83d\udca5 Egg Exploder: ${hx} ovo${hx>1?"s":""} chocaram imediatamente!`);renderHeader();if($("P")?.classList.contains("on"))preserveUiState(renderParty);save()}
  }
  const gardenChanged=typeof gardenProcess==="function"?gardenProcess(now):false;
  if(gardenChanged)save();
  if($("GARDEN")?.classList.contains("on")&&now-gardenUiTick>=1000){gardenUiTick=now;renderGarden()}
  // Barra de ovos do laboratório
  const tLab=S.lt-now;
  if(tLab<=0)newLab();
  else if($("L").classList.contains("on")){
    $("TB").style.width=Math.max(0,tLab/300)+"%";
    $("TT").textContent=Math.ceil(Math.max(tLab,0)/1000)+"s";
    $("BU").textContent=S.bu>now?"✨ Boost de raridade: "+fmt(S.bu-now):"";
    const rstCost=getResetLabCost(),rstBtn=$("RST_BTN");
    if(rstBtn){
      const rem=S.labRstExp&&S.labRstExp>now?` · ${fmt(S.labRstExp-now)}`:"";
      rstBtn.textContent=`🔄 Renovar (🪙 ${rstCost}${rem})`;
      rstBtn.disabled=S.co<rstCost;
    }
  }
  const isVis=(S.va||0)>now;
  if(wasVis!==isVis&&$("L").classList.contains("on"))preserveUiState(renderLab);
  wasVis=isVis;

  if($("TBU"))$("TBU").textContent=S.tb>now?"⚡ Turbo: "+fmt(S.tb-now):"";
  if($("EXU"))$("EXU").textContent=S.eggExploderExp>now?"💥 Egg Exploder: "+fmt(S.eggExploderExp-now):"";

  // Dungeons
  let dgDone=0,dgLootChanged=0;
  S.ex.forEach(e=>{if(processDungeonLoot(e,now))dgLootChanged=1;if(!e.f&&now>=e.end){e.f=1;dgDone=1;toast("🗺️ Expedição concluída: "+DGS[e.k][0])}});
  if(dgLootChanged){save();renderHeader()}
  if(dgDone&&$("DG").classList.contains("on")&&$("PK_PICKER_M")?.hidden)preserveUiState(dgui);
  if(S.exUp&&!S.exUp.x&&now>=S.exUp.end){S.exUp.x=1;toast("⏫ O upgrade de expedições expirou.");if($("DG").classList.contains("on")&&$("PK_PICKER_M")?.hidden)preserveUiState(dgui)}
  if($("DG").classList.contains("on")){
    document.querySelectorAll("[data-end]").forEach(el=>el.textContent=fmt(el.dataset.end-now));
  }

  // Trade Station
  let trChanged=0;
  (S.tr||[]).forEach(slot=>{if(!slot.notified&&now>=slot.end){slot.notified=1;trChanged=1;toast(`🔔 Oferta de troca para ${N[slot.mon.d-1]}!`)}});
  if(trChanged){save();renderHeader();if($("TSN").classList.contains("on")&&$("PK_PICKER_M")?.hidden)preserveUiState(tradeui)}

  // Breeding (contínuo e acumulativo)
  if(S.br&&S.br.slot){
    if(processBreedingProgress(now)){
      save();
      if($("BR").classList.contains("on"))preserveUiState(breedingUi);
    }else if($("BR").classList.contains("on")){
      document.querySelectorAll("[data-br-end]").forEach(el=>el.textContent=fmt(el.dataset.brEnd-now));
    }
  }

  // Expiração do Trainer Boost XP (2x)
  if(S.txpBoostExp&&now>=S.txpBoostExp){
    S.txpBoostExp=0;
    toast("⏳ O efeito do Trainer Boost XP (2×) terminou.");
    renderHeader();
    if($("TR").classList.contains("on"))preserveUiState(trainer);
  }

  // Expiração do bônus temporário de energia máxima
  if(S.enMaxExp&&now>=S.enMaxExp){
    S.enMaxExp=0;S.enMaxBonus=0;
    if(S.en>maxEnergy())S.en=maxEnergy();
    toast("⏳ O efeito de aumento da energia máxima acabou.");
    renderHeader();
    if(cur>=0&&S.party[cur])upd();
  }else if(S.enMaxExp&&$("ENT")){
    $("ENT").textContent=`(+${S.enMaxBonus} · ${fmt(S.enMaxExp-now)})`;
  }

  // Recuperação de energia (1 a cada 2s)
  if(now-S.lastEnergyTick>=2000){
    const ticks=Math.min(604800,Math.floor((now-S.lastEnergyTick)/2000));
    S.lastEnergyTick+=ticks*2000;
    const prevEn=S.en;
    recoverEnergySeconds(ticks);
    if(S.en!==prevEn){
      renderHeader();
      if(cur>=0&&S.party[cur])upd();
      save();
    }
  }

  // XP passivo por segundo na Party (itens xm)
  if(now-S.lastXmTick>=1000){
    const xmSecs=Math.min(604800,Math.floor((now-S.lastXmTick)/1000));
    S.lastXmTick+=xmSecs*1000;
    if(processPartyXmSeconds(xmSecs)){
      if($("P").classList.contains("on")&&!REORDER_MODE)updatePartyXpOnly();
      else if($("P").classList.contains("on"))renderParty();
      if(cur>=0&&S.party[cur])upd();
      save();
    }
  }

  // Clique automático nos ovos da Party (1 a cada 2s)
  if(now-S.lastEggTick>=2000){
    const eggTicks=Math.min(302400,Math.floor((now-S.lastEggTick)/2000));
    S.lastEggTick+=eggTicks*2000;
    if(S.party&&S.party.some(c=>c&&c.t=="egg")){
      const hatchedNow=processPartyEggTicks(eggTicks);
      if($("P").classList.contains("on")&&!REORDER_MODE)preserveUiState(renderParty);
      if(hatchedNow)renderHeader();
      if(cur>=0&&S.party[cur])upd();
      save();
    }
  }

  // Interação automática por minuto na Party
  if(now-S.lastAutoTick>=60000){
    const ticks=Math.min(10080,Math.floor((now-S.lastAutoTick)/60000));
    S.lastAutoTick+=ticks*60000;
    if(S.party&&S.party.length){
      processPartyMinutes(ticks,ticks>5);
      render();
      if(cur>=0&&S.party[cur])upd();
    }else{
      renderHeader();
      save();
    }
  }
},500);

$("CTy").innerHTML=TYO;$("ITy").innerHTML=TYO;
if(!S.name)$("NM").hidden=false;
ensureBreedState();
maybeStarterPicker();
try{updateSaveInfo(JSON.stringify(S))}catch(e){}
if(!S.lab.length||S.lt<Date.now()||S.lab.some(e=>!e.a&&!e.d))newLab();else render();
