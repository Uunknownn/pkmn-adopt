// @part Missões Diárias e de Hora: progresso, recompensas em moedas/tickets e reivindicação
// v2.59: metas diárias reduzidas (Treinar 500→200, Aquecer Ovos 250→100, Explorar 100→50); recompensas mantidas
// v1.67: Metas e recompensas diárias ×10 (Missão Especial: 10 Tickets) + novas Missões de Hora (metas/recompensas reduzidas, +1 Ticket ao concluir todas)
const QUEST_DEFS=[
  {id:"train",icon:"💪",label:"Treinar Pokémon",target:200,reward:5000,desc:"Treine Pokémon na Party 200 vezes."},
  {id:"egg",icon:"🔥",label:"Aquecer Ovos",target:100,reward:10000,desc:"Aqueça ovos na Party 100 vezes."},
  {id:"water",icon:"💧",label:"Irrigar o Jardim",target:100,reward:4000,desc:"Irrigue jarros no Jardim 100 vezes."},
  {id:"explore",icon:"🧭",label:"Explorar Áreas",target:50,reward:5000,desc:"Inicie encontros na aba Explorar 50 vezes."},
  {id:"casino",icon:"🎰",label:"Testar a Sorte",target:50,reward:2000,desc:"Jogue qualquer mini-game da aba Games 50 vezes."},
  {id:"special",icon:"🏆",label:"Missão Especial",special:true,desc:"Conclua todas as missões diárias de hoje."}
];
const QUEST_SPECIAL_REWARD_TICKETS=10;
// Missões de Hora: metas e recompensas reduzidas; reset a cada hora
const QUEST_HOURLY_DEFS=[
  {id:"train",icon:"💪",label:"Treinar Pokémon",target:100,reward:500,desc:"Treine Pokémon na Party 100 vezes."},
  {id:"egg",icon:"🔥",label:"Aquecer Ovos",target:50,reward:1000,desc:"Aqueça ovos na Party 50 vezes."},
  {id:"water",icon:"💧",label:"Irrigar o Jardim",target:20,reward:400,desc:"Irrigue jarros no Jardim 20 vezes."},
  {id:"explore",icon:"🧭",label:"Explorar Áreas",target:20,reward:500,desc:"Inicie encontros na aba Explorar 20 vezes."},
  {id:"casino",icon:"🎰",label:"Testar a Sorte",target:10,reward:200,desc:"Jogue qualquer mini-game da aba Games 10 vezes."},
  {id:"special",icon:"⏳",label:"Missão de Hora",special:true,desc:"Conclua todas as missões desta hora."}
];
const QUEST_HOURLY_SPECIAL_REWARD_TICKETS=1;
function questDayKey(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function questHourKey(){const d=new Date();return `${questDayKey()}-${String(d.getHours()).padStart(2,"0")}`}
function questsEnsureState(){
  if(!S.quests||typeof S.quests!=="object"||Array.isArray(S.quests)||S.quests.date!==questDayKey())S.quests={date:questDayKey(),p:{},claimed:{}};
  if(!S.quests.p||typeof S.quests.p!=="object"||Array.isArray(S.quests.p))S.quests.p={};
  if(!S.quests.claimed||typeof S.quests.claimed!=="object"||Array.isArray(S.quests.claimed))S.quests.claimed={};
  return S.quests;
}
function questsHourEnsureState(){
  if(!S.questsH||typeof S.questsH!=="object"||Array.isArray(S.questsH)||S.questsH.date!==questHourKey())S.questsH={date:questHourKey(),p:{},claimed:{}};
  if(!S.questsH.p||typeof S.questsH.p!=="object"||Array.isArray(S.questsH.p))S.questsH.p={};
  if(!S.questsH.claimed||typeof S.questsH.claimed!=="object"||Array.isArray(S.questsH.claimed))S.questsH.claimed={};
  return S.questsH;
}
function questRegularDefs(){return QUEST_DEFS.filter(d=>!d.special)}
function questRegularsDone(){return questRegularDefs().filter(d=>questDone(d.id)).length}
function questHourRegularDefs(){return QUEST_HOURLY_DEFS.filter(d=>!d.special)}
function questHourRegularsDone(){return questHourRegularDefs().filter(d=>questHourDone(d.id)).length}
function questProgress(id){
  const def=QUEST_DEFS.find(x=>x.id===id);if(!def)return 0;
  if(def.special)return Math.min(questRegularDefs().length,questRegularsDone());
  return Math.min(def.target,Math.floor(Number(questsEnsureState().p[id])||0));
}
function questHourProgress(id){
  const def=QUEST_HOURLY_DEFS.find(x=>x.id===id);if(!def)return 0;
  if(def.special)return Math.min(questHourRegularDefs().length,questHourRegularsDone());
  return Math.min(def.target,Math.floor(Number(questsHourEnsureState().p[id])||0));
}
function questDone(id){
  const def=QUEST_DEFS.find(x=>x.id===id);if(!def)return false;
  if(def.special)return questRegularsDone()>=questRegularDefs().length;
  return questProgress(id)>=def.target;
}
function questHourDone(id){
  const def=QUEST_HOURLY_DEFS.find(x=>x.id===id);if(!def)return false;
  if(def.special)return questHourRegularsDone()>=questHourRegularDefs().length;
  return questHourProgress(id)>=def.target;
}
function questClaimableCount(){return QUEST_DEFS.filter(d=>questDone(d.id)&&!questsEnsureState().claimed[d.id]).length+QUEST_HOURLY_DEFS.filter(d=>questHourDone(d.id)&&!questsHourEnsureState().claimed[d.id]).length}
function questEvent(id,amount=1){
  const def=QUEST_DEFS.find(x=>x.id===id);if(!def||def.special)return;
  const q=questsEnsureState();
  if(!q.claimed[id]){
    const before=questProgress(id);
    if(before<def.target)q.p[id]=before+Math.max(1,Math.floor(amount));
  }
  const hdef=QUEST_HOURLY_DEFS.find(x=>x.id===id);
  if(hdef){
    const h=questsHourEnsureState();
    if(!h.claimed[id]){
      const hBefore=questHourProgress(id);
      if(hBefore<hdef.target)h.p[id]=hBefore+Math.max(1,Math.floor(amount));
    }
  }
  const badge=document.getElementById("QU_BADGE");
  if(badge)badge.textContent=questClaimableCount()?" ✅":"";
  saveNow();
}
function questClaim(id){
  const def=QUEST_DEFS.find(x=>x.id===id);if(!def)return;
  const q=questsEnsureState();
  if(q.claimed[id])return toast("Essa missão já foi reivindicada hoje.");
  if(!questDone(id))return toast(def.special?"Conclua todas as missões diárias primeiro!":"Missão ainda não concluída!");
  q.claimed[id]=1;
  if(def.special){
    S.tk=(Number(S.tk)||0)+QUEST_SPECIAL_REWARD_TICKETS;
    toast(`🏆 Missão Especial concluída! +🎟️ ${QUEST_SPECIAL_REWARD_TICKETS} Tickets`);
  }else{
    S.co=(Number(S.co)||0)+def.reward;
    toast(`🎉 Missão concluída! +🪙 ${def.reward}`);
  }
  saveNow();render();
}
function questHourClaim(id){
  const def=QUEST_HOURLY_DEFS.find(x=>x.id===id);if(!def)return;
  const h=questsHourEnsureState();
  if(h.claimed[id])return toast("Essa missão já foi reivindicada nesta hora.");
  if(!questHourDone(id))return toast(def.special?"Conclua todas as missões de hora primeiro!":"Missão ainda não concluída!");
  h.claimed[id]=1;
  if(def.special){
    S.tk=(Number(S.tk)||0)+QUEST_HOURLY_SPECIAL_REWARD_TICKETS;
    toast(`⏳ Missão de Hora concluída! +🎟️ ${QUEST_HOURLY_SPECIAL_REWARD_TICKETS} Ticket`);
  }else{
    S.co=(Number(S.co)||0)+def.reward;
    toast(`🎉 Missão concluída! +🪙 ${def.reward}`);
  }
  saveNow();render();
}
// Hooks: contam progresso após a ação original executar (módulos carregam antes deste)
(function(){
  const orig=window.hit;
  if(typeof orig!=="function")return;
  window.hit=function(...args){
    const c=S&&S.party?S.party[cur]:null,wasEgg=!!(c&&c.t==="egg");
    const result=orig.apply(this,args);
    try{questEvent(wasEgg?"egg":"train")}catch(_){}
    return result;
  };
})();
function questWrap(name,questId){
  const orig=window[name];
  if(typeof orig!=="function")return;
  window[name]=function(...args){const result=orig.apply(this,args);try{questEvent(questId)}catch(_){}return result};
}
questWrap("gardenWater","water");
questWrap("exploreAreaClick","explore");
// v2.52: "Testar a Sorte" conta qualquer mini-game da aba Games (caça-níquel, cara ou coroa e Sequencer); cada partida só conta quando realmente começa (veja questGamePlayed em casino.js/mini-games.js)
const questGamePlayed=()=>{try{questEvent("casino")}catch(_){}};
function questsEscape(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function questCardHtml(def,prog,target,claimed,done,btn){
  const pct=Math.min(100,Math.round(prog/target*100));
  return `<article class="quest-card${def.special?" quest-card-special":""}" style="border:1px solid ${def.special?"var(--r4,var(--bd))":"var(--bd)"};border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;background:var(--bg2,transparent)">
      <div style="display:flex;align-items:center;gap:8px;font-weight:800"><span style="font-size:20px">${def.icon}</span> ${questsEscape(def.label)}</div>
      <small class="mut">${questsEscape(def.desc)}</small>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <small class="mut">${def.special?`${prog}/${target} missões`:`${prog}/${target}`}</small>${btn}
      </div>
    </article>`;
}
function renderQuests(){
  const sec=$("QU");if(!sec)return;
  questsEnsureState();questsHourEnsureState();
  const claimable=questClaimableCount(),badge=$("QU_BADGE");if(badge)badge.textContent=claimable?" ✅":"";
  const dailyCards=QUEST_DEFS.map(def=>{
    const claimed=!!questsEnsureState().claimed[def.id];
    let prog,target,btn;
    if(def.special){
      target=questRegularDefs().length;prog=questRegularsDone();
      btn=claimed
        ?`<button class="b sec-b" disabled>✅ Reivindicado</button>`
        :questDone(def.id)
          ?`<button class="b ok-b" onclick="questClaim('${def.id}')">🎁 Reivindicar 🎟️ ${QUEST_SPECIAL_REWARD_TICKETS}</button>`
          :`<button class="b sec-b" disabled>🎟️ ${QUEST_SPECIAL_REWARD_TICKETS}</button>`;
    }else{
      target=def.target;prog=questProgress(def.id);
      btn=claimed
        ?`<button class="b sec-b" disabled>✅ Reivindicado</button>`
        :questDone(def.id)
          ?`<button class="b ok-b" onclick="questClaim('${def.id}')">🎁 Reivindicar 🪙 ${def.reward}</button>`
          :`<button class="b sec-b" disabled>🪙 ${def.reward}</button>`;
    }
    return questCardHtml(def,prog,target,claimed,questDone(def.id),btn);
  }).join("");
  const hourCards=QUEST_HOURLY_DEFS.map(def=>{
    const claimed=!!questsHourEnsureState().claimed[def.id];
    let prog,target,btn;
    if(def.special){
      target=questHourRegularDefs().length;prog=questHourRegularsDone();
      btn=claimed
        ?`<button class="b sec-b" disabled>✅ Reivindicado</button>`
        :questHourDone(def.id)
          ?`<button class="b ok-b" onclick="questHourClaim('${def.id}')">🎁 Reivindicar 🎟️ ${QUEST_HOURLY_SPECIAL_REWARD_TICKETS}</button>`
          :`<button class="b sec-b" disabled>🎟️ ${QUEST_HOURLY_SPECIAL_REWARD_TICKETS}</button>`;
    }else{
      target=def.target;prog=questHourProgress(def.id);
      btn=claimed
        ?`<button class="b sec-b" disabled>✅ Reivindicado</button>`
        :questHourDone(def.id)
          ?`<button class="b ok-b" onclick="questHourClaim('${def.id}')">🎁 Reivindicar 🪙 ${def.reward}</button>`
          :`<button class="b sec-b" disabled>🪙 ${def.reward}</button>`;
    }
    return questCardHtml(def,prog,target,claimed,questHourDone(def.id),btn);
  }).join("");
  sec.innerHTML=`<header style="margin-bottom:10px">
      <h2 style="margin:0 0 4px">📋 Missões Diárias</h2>
      <p class="hint">Complete as missões do dia e reivindique recompensas. O progresso reseta à meia-noite (hora local). Conclua todas para liberar a <b>🏆 Missão Especial</b> (+🎟️ ${QUEST_SPECIAL_REWARD_TICKETS} Tickets).${claimable?` <b>✅ ${claimable} recompensa${claimable>1?"s":""} pronta${claimable>1?"s":""}!</b>`:""}</p>
    </header>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${dailyCards}</div>
    <header style="margin:18px 0 10px">
      <h2 style="margin:0 0 4px">⏳ Missões de Hora</h2>
      <p class="hint">Metas e recompensas reduzidas que resetam no início de cada hora (hora local). Conclua todas para liberar a <b>⏳ Missão de Hora</b> (+🎟️ ${QUEST_HOURLY_SPECIAL_REWARD_TICKETS} Ticket).</p>
    </header>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${hourCards}</div>`;
}
// Verificação periódica de virada de dia/hora (reseta os quadros à meia-noite e a cada hora mesmo com a aba aberta)
setInterval(()=>{if(!$("QU"))return;const q=S.quests,h=S.questsH;
  const dayChanged=q&&q.date!==questDayKey(),hourChanged=h&&h.date!==questHourKey();
  if(dayChanged)questsEnsureState();
  if(hourChanged)questsHourEnsureState();
  if((dayChanged||hourChanged)&&$("QU").classList.contains("on"))renderQuests()},30000);
