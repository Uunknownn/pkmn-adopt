// @part Missões Diárias: progresso diário, recompensas em moedas e reivindicação
// v1.59: Metas de treino/aquecimento ampliadas (100 cliques) + Missão Especial diária (5 Tickets ao concluir todas as missões)
const QUEST_DEFS=[
  {id:"train",icon:"💪",label:"Treinar Pokémon",target:100,reward:400,desc:"Treine Pokémon na Party 100 vezes."},
  {id:"egg",icon:"🔥",label:"Aquecer Ovos",target:100,reward:500,desc:"Aqueça ovos na Party 100 vezes."},
  {id:"water",icon:"💧",label:"Irrigar o Jardim",target:5,reward:300,desc:"Irrigue jarros no Jardim 5 vezes."},
  {id:"explore",icon:"🧭",label:"Explorar Áreas",target:15,reward:600,desc:"Inicie encontros na aba Explorar 15 vezes."},
  {id:"casino",icon:"🎰",label:"Testar a Sorte",target:3,reward:350,desc:"Gire o caça-níquel nos Games 3 vezes."},
  {id:"special",icon:"🏆",label:"Missão Especial",special:true,desc:"Conclua todas as missões diárias de hoje."}
];
const QUEST_SPECIAL_REWARD_TICKETS=5;
function questDayKey(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
function questsEnsureState(){
  if(!S.quests||typeof S.quests!=="object"||Array.isArray(S.quests)||S.quests.date!==questDayKey())S.quests={date:questDayKey(),p:{},claimed:{}};
  if(!S.quests.p||typeof S.quests.p!=="object"||Array.isArray(S.quests.p))S.quests.p={};
  if(!S.quests.claimed||typeof S.quests.claimed!=="object"||Array.isArray(S.quests.claimed))S.quests.claimed={};
  return S.quests;
}
function questRegularDefs(){return QUEST_DEFS.filter(d=>!d.special)}
function questRegularsDone(){return questRegularDefs().filter(d=>questDone(d.id)).length}
function questProgress(id){
  const def=QUEST_DEFS.find(x=>x.id===id);if(!def)return 0;
  if(def.special)return Math.min(questRegularDefs().length,questRegularsDone());
  return Math.min(def.target,Math.floor(Number(questsEnsureState().p[id])||0));
}
function questDone(id){
  const def=QUEST_DEFS.find(x=>x.id===id);if(!def)return false;
  if(def.special)return questRegularsDone()>=questRegularDefs().length;
  return questProgress(id)>=def.target;
}
function questClaimableCount(){return QUEST_DEFS.filter(d=>questDone(d.id)&&!questsEnsureState().claimed[d.id]).length}
function questEvent(id,amount=1){
  const def=QUEST_DEFS.find(x=>x.id===id);if(!def||def.special)return;
  const q=questsEnsureState();
  if(q.claimed[id])return;
  const before=questProgress(id);
  if(before>=def.target)return;
  q.p[id]=before+Math.max(1,Math.floor(amount));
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
questWrap("csSpin","casino");
function questsEscape(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderQuests(){
  const sec=$("QU");if(!sec)return;
  questsEnsureState();
  const claimable=questClaimableCount(),badge=$("QU_BADGE");if(badge)badge.textContent=claimable?" ✅":"";
  const cards=QUEST_DEFS.map(def=>{
    const claimed=!!questsEnsureState().claimed[def.id];
    let prog,target,pct,action;
    if(def.special){
      target=questRegularDefs().length;prog=questRegularsDone();pct=Math.min(100,Math.round(prog/target*100));
      action=claimed
        ?`<button class="b sec-b" disabled>✅ Reivindicado</button>`
        :questDone(def.id)
          ?`<button class="b ok-b" onclick="questClaim('${def.id}')">🎁 Reivindicar 🎟️ ${QUEST_SPECIAL_REWARD_TICKETS}</button>`
          :`<button class="b sec-b" disabled>🎟️ ${QUEST_SPECIAL_REWARD_TICKETS}</button>`;
    }else{
      target=def.target;prog=questProgress(def.id);pct=Math.min(100,Math.round(prog/target*100));
      action=claimed
        ?`<button class="b sec-b" disabled>✅ Reivindicado</button>`
        :questDone(def.id)
          ?`<button class="b ok-b" onclick="questClaim('${def.id}')">🎁 Reivindicar 🪙 ${def.reward}</button>`
          :`<button class="b sec-b" disabled>🪙 ${def.reward}</button>`;
    }
    return `<article class="quest-card${def.special?" quest-card-special":""}" style="border:1px solid ${def.special?"var(--r4,var(--bd))":"var(--bd)"};border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;background:var(--bg2,transparent)">
      <div style="display:flex;align-items:center;gap:8px;font-weight:800"><span style="font-size:20px">${def.icon}</span> ${questsEscape(def.label)}</div>
      <small class="mut">${questsEscape(def.desc)}</small>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <small class="mut">${def.special?`${prog}/${target} missões`:`${prog}/${target}`}</small>${action}
      </div>
    </article>`;
  }).join("");
  sec.innerHTML=`<header style="margin-bottom:10px">
      <h2 style="margin:0 0 4px">📋 Missões Diárias</h2>
      <p class="hint">Complete as missões do dia e reivindique recompensas. O progresso reseta à meia-noite (hora local). Conclua todas para liberar a <b>🏆 Missão Especial</b> (+🎟️ ${QUEST_SPECIAL_REWARD_TICKETS} Tickets).${claimable?` <b>✅ ${claimable} recompensa${claimable>1?"s":""} pronta${claimable>1?"s":""}!</b>`:""}</p>
    </header>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${cards}</div>`;
}
// Verificação periódica de virada de dia (reseta o quadro à meia-noite mesmo com a aba aberta)
setInterval(()=>{if(!$("QU"))return;const q=S.quests;if(q&&q.date!==questDayKey()){questsEnsureState();if($("QU").classList.contains("on"))renderQuests()}},30000);
