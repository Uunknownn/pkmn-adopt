// @part Dungeons: enviar, coletar, recompensas
// v2.60: drops de ITENS das Dungeons reduzidos em 60% (cada evento de item só é mantido com 40% de chance); ovos, XP e moedas não mudam.
// Expedições já iniciadas antes desta versão mantêm o comportamento antigo (e.dropMult só é gravado quando a expedição é inicializada).
const DUNGEON_ITEM_DROP_MULT=.4;
const DUNGEON_XP_MULT=1.2;// v2.01: XP por duracao: base (25+m*45) com fator exponencial 1.65^(m/2) — m = minutos da expedição

// --- DUNGEONS ---
const DG_MIN_LVS=[1,20,30,50,75,100,120,150,175,200,250];
let DGS=[
  ["Floresta Verde","🌲",1],
  ["Caverna Rochosa","⛰️",2],
  ["Ilha Vulcânica","🌋",3],
  ["Gruta Cristalina","💎",3,200,[[1,.35]]],
  ["Abismo Gelado","🧊",4,350,[[1,.45],[2,.12]]],
  ["Torre Sombria","🏯",5,500,[[2,.18],[1,.4]]],
  ["Templo Ancestral","🏛️",6,750,[[3,.12],[2,.22]]],
  ["Ruínas Submersas","🌊",7,1100,[[3,.18],[2,.28]]],
  ["Cume Celestial","⛅",8,1600,[[3,.24],[2,.35]]],
  ["Fenda Dimensional","🌀",9,2400,[[3,.32],[2,.45]]],
  ["Santuário Ômega","🌌",10,3500,[[3,.42],[2,.55]]]
];
const DUR=[30,120,300,600];
const DUR_LABELS=["Rápida","Média","Longa","Muito Longa"];
const durationText=d=>d<60?`Duração de ${d} segundos`:`Duração de ${d/60} ${d===60?"minuto":"minutos"}`;
function closeDurationModal(){const modal=document.getElementById("DG_DURATION_MODAL");if(modal)modal.remove()}
function chooseDuration(k,d){if(!DUR.includes(d))return;DU[k]=d;closeDurationModal();dgui();saveNow()}
function openDurationModal(k){
  closeDurationModal();
  const current=+(DU[k]||30),modal=document.createElement("div");
  modal.id="DG_DURATION_MODAL";modal.className="dg-duration-backdrop";modal.setAttribute("role","presentation");
  modal.onclick=e=>{if(e.target===modal)closeDurationModal()};
  modal.innerHTML=`<div class="dg-duration-modal" role="dialog" aria-modal="true" aria-labelledby="DG_DURATION_TITLE">
    <div class="dg-duration-modal-head"><b id="DG_DURATION_TITLE">Escolha a duração da expedição</b><button type="button" class="b sec-b dg-duration-close" aria-label="Fechar" onclick="closeDurationModal()">✕</button></div>
    <div class="dg-duration-choices">${DUR.map((d,i)=>`<button type="button" class="dg-duration-choice ${current===d?"selected":""}" onclick="chooseDuration(${k},${d})"><b>${DUR_LABELS[i]}</b><br><small>${durationText(d)}</small></button>`).join("")}</div>
  </div>`;
  document.body.appendChild(modal);
  const first=modal.querySelector(".dg-duration-choice");if(first)first.focus();
}

if(S.dgs)DGS=S.dgs;
const dgMinLv=k=>DG_MIN_LVS[k]??1;
const fmt=ms=>{const t=Math.max(0,Math.ceil(ms/1000));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
const dm=t=>{$("DM").textContent=t;toast(t)};

function rollValuable(df,du){
  const p=Math.random(),boost=(df-1)*0.012+(du>=600?0.02:du>=120?0.008:0);
  if(p<0.0015+boost*0.08)return"g5000";
  if(p<0.006+boost*0.15)return"g2500";
  if(p<0.018+boost*0.25)return"g1000";
  if(p<0.055+boost*0.45)return"g500";
  if(p<0.15+boost*0.7)return"g250";
  if(p<0.38+boost)return"g100";
  return"g50";
}

function suggestTeam(k){
  const reqLv=dgMinLv(k);
  const alreadyPicked=new Set();
  Object.keys(SEL).forEach(dk=>{
    if(+dk!==k)(SEL[dk]||[]).forEach(v=>{if(v)alreadyPicked.add(v)});
  });
  const candidates=[];
  S.party.forEach((c,i)=>{if(c&&c.t==="mon"&&!c.mn&&(c.lv||1)>=reqLv)candidates.push({v:"p:"+i,c})});
  S.box.forEach((c,i)=>{if(c&&c.t==="mon"&&!c.mn&&(c.lv||1)>=reqLv)candidates.push({v:"b:"+i,c})});
  candidates.sort((a,b)=>(b.c.lv||1)-(a.c.lv||1)||(b.c.xp||0)-(a.c.xp||0)||(a.c.d||9999)-(b.c.d||9999));
  let chosen=candidates.filter(x=>!alreadyPicked.has(x.v)).slice(0,6);
  if(chosen.length<6){
    const chosenSet=new Set(chosen.map(x=>x.v));
    for(const x of candidates){
      if(chosen.length>=6)break;
      if(!chosenSet.has(x.v)){chosen.push(x);chosenSet.add(x.v)}
    }
  }
  SEL[k]=chosen.map(x=>x.v);
  if(!SEL[k].length)return toast("Nenhum Pokémon disponível para sugerir.");
  toast(`⭐ Time sugerido: ${chosen.map(x=>`${N[x.c.d-1]} (Nv ${x.c.lv})`).join(", ")}`);
  dgui();
}

function dungeonLootConfig(e){
  const g=DGS[e.k]||DGS[0],df=Number(g[2])||1,m=Math.max(0,Number(e.du)||0)/60,dropBonus=Math.max(0,Number(tb("d"))||0),quantityMultiplier=1+dropBonus/100;
  const teamSize=Math.max(1,Math.min(6,Number(e.teamSize)||e.ms?.length||1)),teamFactor=.4+.6*teamSize/6,scarcity=1-teamSize/6;
  const n=Math.min(30,Math.round((1+Math.round(m*df/3))*teamFactor)),totalDrops=Math.max(n,Math.round((n*2.2+df)*teamFactor*quantityMultiplier));
  const extraBerryRolls=Math.max(1,Math.round((2+df*1.5+(m>=10?4:m>=2?2:1))*quantityMultiplier*teamFactor));
  return{g,df,m,dropBonus,quantityMultiplier,teamSize,teamFactor,scarcity,n,totalDrops,extraBerryRolls,totalEvents:totalDrops+extraBerryRolls+3};
}
function dungeonRunInit(e){
  if(!e||e.lootInitialized)return false;
  const duration=Math.max(1000,(Number(e.sec)||Number(e.du)||1)*1000);
  e.startedAt=Number(e.startedAt)||Math.max(0,(Number(e.end)||Date.now())-duration);
  e.loot=e.loot&&typeof e.loot==="object"?e.loot:{};e.eggLoot=Array.isArray(e.eggLoot)?e.eggLoot:[];
  e.lootCursor=Math.max(0,Number(e.lootCursor)||0);e.coinsCredited=Math.max(0,Number(e.coinsCredited)||0);
  // Existing runs predate per-expedition equipment snapshots; do not grant them retroactive bonuses.
  // O equipamento do treinador permanece no treinador e é consultado em tempo real.
  // Não congelar bônus nem prender o item ao registro da expedição.
  delete e.equipmentId;delete e.coinBonus;delete e.dropBonus;
  e.teamSize=Math.max(1,Math.min(6,Number(e.teamSize)||e.ms?.length||1));
  e.lootTotal=dungeonLootConfig(e).totalEvents;e.dropMult=DUNGEON_ITEM_DROP_MULT;e.lootInitialized=1;return true;
}
function dungeonAddItem(e,id,qty=1){
  if(!id||!IT[id]||qty<=0)return false;
  const n=Math.floor(qty);e.loot[id]=(Number(e.loot[id])||0)+n;return true;
}
function dungeonOwnsTrainerEquip(id){
  const types=new Set(["r","s","t","m","d","tx","hc"]);
  return !!id&&!!IT[id]&&types.has(IT[id][2])&&((S.inv[id]||0)>0||(S.eq||[]).includes(id));
}
function dungeonRollItemEvent(e,index,cfg){
  const {df,m,quantityMultiplier,totalDrops,extraBerryRolls,teamFactor,scarcity}=cfg;
  const keep=Math.min(1,Math.max(0,Number(e.dropMult)||1));
  if(index<totalDrops+extraBerryRolls&&Math.random()>=keep)return false;
  if(index<totalDrops){
    const durFactor=m>=10?1.35:m>=2?1.15:1;
    const maxRecipeTier=Math.max(1,Math.min(5,Math.ceil(df/2)));
    if(maxRecipeTier>=2&&Math.random()<.0005*durFactor*(1+scarcity*.3)){const tiers=[];for(let t=2;t<=maxRecipeTier;t++)tiers.push([t,1/Math.pow(3,t-2)]);let rr=Math.random()*tiers.reduce((a,x)=>a+x[1],0),recipeTier=tiers[0][0];for(const[t,w]of tiers){rr-=w;if(rr<=0){recipeTier=t;break}}return dungeonAddItem(e,(Math.random()<.5?"crare":"csup")+recipeTier,1)}
    if(Math.random()<Math.min(.10,.015*durFactor*(1+scarcity*.3))){return dungeonAddItem(e,(Math.random()<.5?"crare":"csup")+"1",1)}
    let id="l"+(1+Math.min(4,Math.floor(Math.pow(Math.random(),2)*(df+1))));
    const rareChance=Math.min(.95,(.24+df*.075)*durFactor*(1+scarcity*.5));
    if(Math.random()<rareChance){
      const lateHeatPool=df>=9?["hc60","hc120"]:[];
      const lateTx=df>=10?["dg_tx5","dg_tx6"]:df>=9?["dg_tx3","dg_tx4"]:df>=8?["dg_tx1","dg_tx2"]:df>=7?["tx5","tx6"]:[];
      const lateY=df>=10?["bd5","bd6"]:df>=9?["bd3","bd4"]:df>=8?["bd1","bd2"]:df>=7?["ba5","ba6"]:df>=5?["ba3","ba4"]:df>=3?["ba2","ba3"]:["ba1","ba2"];
      const rareTD=df>=9?["dg_t1","dg_t2","dg_t3","dg_d1","dg_d2","dg_d3"]:df>=7?["dg_t1","dg_t2","dg_d1","dg_d2"]:df>=5?["dg_t1","dg_d1"]:[];
      const rareEnergy=df>=8?["en3","en4","en5","em1","em2","em3","em4","dg_em1","dg_em2"]:df>=5?["en3","en4","em1","em2","em3"]:["en3","em1","em2"];
      const highX=df>=9?["dg_x6","dg_x7","dg_x8"]:df>=7?["dg_x4","dg_x5","dg_x6"]:df>=5?["dg_x2","dg_x3","dg_x4"]:["dg_x1","dg_x2"];
      const rareBattleXp=df>=9?["dg_bx3","dg_bx4"]:df>=7?["dg_bx2","dg_bx3"]:df>=5?["dg_bx1","dg_bx2"]:[];
      const rareShiny=df>=9?["dg_s1","dg_s2","dg_s3"]:df>=7?["dg_s1","dg_s2"]:df>=5?["dg_s1"]:[];
      const rareDx=df>=9?["dg_dx3","dg_dx4","dg_dx5","dg_dx6"]:df>=7?["dg_dx2","dg_dx3","dg_dx4"]:df>=5?["dg_dx1","dg_dx2"]:["dg_dx1"];
      const rareXm=df>=9?["dg_xm3","dg_xm4","dg_xm5"]:df>=7?["dg_xm1","dg_xm2","dg_xm3"]:df>=5?["dg_xm1","dg_xm2"]:["dg_xm1"];
      const ultraPool=[...lateHeatPool,...lateTx,...lateY,...rareTD,...rareEnergy,...highX,...rareBattleXp,...rareShiny,...rareDx,...rareXm].filter(x=>!dungeonOwnsTrainerEquip(x));
      const ultraChance=ultraPool.length?Math.min(.04,(df>=9?.008:.0025)*durFactor*(1+scarcity*.6)):0;
      if(ultraChance>0&&Math.random()<ultraChance)id=ultraPool[Math.floor(Math.random()*ultraPool.length)];
      else{
        const pools=[["dg_r1","dg_m1","dg_r1","dg_m1","dg_r1","dg_m1"],["dg_x1","dg_x1","dg_x2","dg_x2","dg_x3","dg_x4"],["dg_c1","dg_c2","dg_c3","dg_c4","dg_c5","dg_c6"],["v2","dg_b1","v2","dg_z1","dg_b2","dg_b2"],["en1","en2","en1","en2","en1","en2"]];
        const startCat=(index+Math.floor(Math.random()*pools.length))%pools.length,tierFloor=df>=9?3:df>=7?2:df>=4?1:0,maxTier=Math.min(5,Math.max(tierFloor,Math.floor((df+1)/2)+(m>=10?2:m>=2?1:0)+Math.round(scarcity))),exponent=Math.max(.35,(1.25-df*.08)/(durFactor*(1+scarcity*.5))),span=Math.max(1,maxTier-tierFloor+1),tier=Math.min(5,tierFloor+Math.floor(Math.pow(Math.random(),exponent)*span));
        let picked="";
        for(let attempt=0;attempt<pools.length;attempt++){
          const pool=pools[(startCat+attempt)%pools.length],cand=pool[tier];
          if(IT[cand]&&IT[cand][2]==="c"&&IT[cand][3]>300){if(Math.random()<Math.min(.14,(.015+df*.008)*durFactor)){picked=cand;break}continue}
          if(IT[cand]&&IT[cand][2]==="x"&&IT[cand][3]>=20){if(Math.random()<Math.min(.03,(.002+df*.0012)*durFactor)){picked=cand;break}continue}
          if(!dungeonOwnsTrainerEquip(cand)){picked=cand;break}
          const avail=pool.filter((x,i)=>i<=maxTier&&!dungeonOwnsTrainerEquip(x));if(avail.length){picked=avail[avail.length-1];break}
        }
        const fallback=df>=9?["dg_c4","dg_c5","dg_c6","c6"]:df>=7?["dg_c1","dg_c2","dg_c3","c5"]:df>=5?["l5","c5"]:[];
        if(!picked&&fallback.length&&Math.random()<.025*durFactor)picked=fallback[Math.floor(Math.random()*fallback.length)];
        if(picked)id=picked;
      }
    }
    {const ty=IT[id]?IT[id][2]:"";if((ty==="v"||ty==="b")&&Math.random()>=.3)return false} // v2.39: itens de revelação e de raridade de ovos do Laboratório caem bem menos
        if(IT[id]&&IT[id][2]==="c"&&Math.random()>=.10)return false;
    if(IT[id]&&IT[id][2]==="en"&&Math.random()<.20)return false;
    return dungeonAddItem(e,id,1);
  }
  if(index<totalDrops+extraBerryRolls){
    const pool=df>=10?["ba4","ba5","ba6","bd1","bd2","bd3"]:df>=8?["ba3","ba4","ba5","ba6","bd1","bd2"]:df>=6?["ba2","ba3","ba4","ba5","ba6"]:df>=4?["ba1","ba2","ba3","ba4"]:["ba1","ba2","ba3"];
    const id=pool[Math.floor(Math.pow(Math.random(),1.35/(1+scarcity*.35))*pool.length)],qty=Math.max(1,Math.round((1+Math.floor(Math.random()*(1+Math.ceil(df/3))))*teamFactor));const berryGot=dungeonAddItem(e,id,qty);
    // v1.19: Cubos de Açúcar (exclusivos de Dungeons e Explorar)
    const sugarGot=Math.random()<Math.min(.35,.10+df*.02)?dungeonAddItem(e,"sugar",Math.max(1,Math.round((1+Math.floor(Math.random()*2))*teamFactor))):false;
    return berryGot||sugarGot;
  }
  if(index===totalDrops+extraBerryRolls){// v2.32: Rubi/Safira/Esmeralda so caem em Dungeons Nv 150+ e sao bastante raros
if(dgMinLv(e.k)>=150){const gf=(m>=10?1.5:m>=2?1.25:1),gemChance=Math.min(.05,.012*gf*(1+scarcity*.4))*keep;if(Math.random()<gemChance){const gems=["rubi","safira","esmeralda"].filter(id=>IT[id]);if(gems.length)return dungeonAddItem(e,gems[Math.floor(Math.random()*gems.length)],1)}}const chance=Math.min(.02,.01+((Math.max(1,Math.min(10,df))-1)/9)*.01)*keep;return Math.random()<chance?dungeonAddItem(e,"mg1",1):false}
  if(index===totalDrops+extraBerryRolls+1){const chance=Math.min(.9,(.16+df*.07+(m>=10?.20:m>=2?.08:0))*(1+scarcity*.35))*keep;return Math.random()<chance?dungeonAddItem(e,rollValuable(df,e.du),1):false}
  const g=cfg.g;if(!g[4])return false;
  const factor=(e.du>=600?1.5:e.du>=120?1.2:1)*(1+scarcity*.2);
  for(const [r,p] of g[4])if(Math.random()<p*factor){const pool=POOL[r],owned=ownedSpecies(),unowned=pool.filter(x=>!owned.has(x));const egg={d:unowned.length&&Math.random()<.7?unowned[Math.random()*unowned.length|0]:pool[Math.random()*pool.length|0],r};e.eggLoot.push(egg);return true}
  return false;
}
function processDungeonLoot(e,now=Date.now()){
  dungeonRunInit(e);const cfg=dungeonLootConfig(e),duration=Math.max(1000,(Number(e.end)-Number(e.startedAt))||Number(e.sec)*1000||1000),elapsed=Math.max(0,Math.min(duration,now-Number(e.startedAt))),progress=Math.min(1,elapsed/duration);
  const target=progress>=1?cfg.totalEvents:Math.floor(cfg.totalEvents*progress);let changed=false;
  while(e.lootCursor<target){changed=dungeonRollItemEvent(e,e.lootCursor,cfg)||changed;e.lootCursor++}
  const coinTotal=Math.round((5+cfg.m*10)*cfg.df*(1+(Math.max(0,Number(tb("m"))||0))/100)*cfg.teamFactor),coinTarget=progress>=1?coinTotal:Math.floor(coinTotal*progress),coinDelta=Math.max(0,coinTarget-(Number(e.coinsCredited)||0));
  if(coinDelta){e.coinsCredited=coinTarget;changed=true}
  else e.coinsCredited=Math.max(0,Number(e.coinsCredited)||0);
  return changed;
}
function createDungeonRun(k,du,sec,ms,now=Date.now()){
  return{k,du,sec,end:now+sec*1000,startedAt:now,ms,teamSize:Math.max(1,ms.length),loot:{},eggLoot:[],lootCursor:0,coinsCredited:0,lootInitialized:1};
}

function send(k){
  const g=DGS[k],reqLv=dgMinLv(k),v=[...new Set(SEL[k]||[])].filter(Boolean).slice(0,6);
  if(!v.length)return dm("Selecione ao menos 1 Pokémon.");
  if(S.ex.length>=mx())return dm(`Limite de ${mx()} expedições ativas.`);
  const fee=g[3]||0;if(S.co<fee)return dm("Moedas insuficientes.");
  const pickedMons=v.map(x=>(x[0]=="p"?S.party:S.box)[+x.slice(2)]).filter(c=>c&&c.t=="mon");
  // v1.25: o Pokémon Main não pode ir para Dungeons
  const rawMons=pickedMons.filter(c=>!c.mn);
  if(pickedMons.length&&!rawMons.length)return dm("⭐ O Pokémon Main não pode ser enviado para Dungeons.");
  if(rawMons.length!==pickedMons.length)dm("⭐ O Pokémon Main não pode ir para Dungeons e foi ignorado.");
  const ms=rawMons.filter(c=>(c.lv||1)>=reqLv);
  if(!ms.length)return dm(`Exige Pokémon de Nível ${reqLv}+ para ${g[0]}.`);
  if(ms.length!==rawMons.length)dm(`Alguns Pokémon abaixo do Nv ${reqLv} foram ignorados.`);
  S.party=S.party.filter(c=>!ms.includes(c));S.box=S.box.filter(c=>!ms.includes(c));
  S.co-=fee;S.st.sp+=fee;
  const sec=(DU[k]||30)*(1-Math.min(.75,tb("t")/100));
  S.ex.push(createDungeonRun(k,DU[k]||30,sec,ms));
  SEL[k]=[];dm(`🗺️ Expedição enviada para ${g[0]}!`);render();dgui();saveNow();
}


// v2.37 / v2.36: card flutuante estruturado com as recompensas da expedição
// Modal de resultado ao coletar recompensas de dungeon (substitui o toast flutuante)
function closeDungeonRewardModal(){
  const m=document.getElementById("DG_REWARD_MODAL");
  if(m)m.remove();
}
// v2.45: ao coletar várias expedições de uma vez (Coletar Tudo / Coletar & Reenviar Todos), as recompensas de TODAS as dungeons
// são acumuladas aqui e exibidas em um único modal com rolagem, uma seção por dungeon.
let DG_REWARD_BATCH=null;
function dungeonRewardListHtml(rows){
  const items=(rows||[]).filter(r=>r&&r[1]);
  return items.length
    ?`<ul class="dg-reward-list">${items.map(([icon,label])=>`<li><span class="dg-reward-icon" aria-hidden="true">${icon}</span><span class="dg-reward-label">${label}</span></li>`).join("")}</ul>`
    :`<p class="dg-reward-empty">Nenhuma recompensa extra nesta expedição.</p>`;
}
function dungeonRewardToast(rows,title){
  if(DG_REWARD_BATCH){DG_REWARD_BATCH.push({rows,title});return}
  dungeonRewardModal([{rows,title}]);
}
function dungeonRewardModal(sections){
  closeDungeonRewardModal();
  sections=(sections||[]).filter(Boolean);if(!sections.length)return;
  const multi=sections.length>1;
  const list=multi
    ?`<div class="dg-reward-scroll">${sections.map(s=>`<section class="dg-reward-section"><h3>${s.title||"🗺️ Expedição concluída"}</h3>${dungeonRewardListHtml(s.rows)}</section>`).join("")}</div>`
    :dungeonRewardListHtml(sections[0].rows);
  const title=multi?`🗺️ ${sections.length} expedições concluídas`:(sections[0].title||"🗺️ Expedição concluída");
  const ov=document.createElement("div");
  ov.id="DG_REWARD_MODAL";
  ov.className="dg-reward-overlay";
  ov.setAttribute("role","presentation");
  ov.innerHTML=`<div class="dg-reward-modal${multi?" is-multi":""}" role="dialog" aria-modal="true" aria-labelledby="DG_REWARD_TITLE">
    <h2 id="DG_REWARD_TITLE">${title}</h2>
    <p class="dg-reward-sub">Recompensas coletadas</p>
    ${list}
    <button type="button" class="b ok-b dg-reward-close" id="DG_REWARD_OK">OK</button>
  </div>`;
  const close=()=>closeDungeonRewardModal();
  ov.addEventListener("click",e=>{if(e.target===ov)close()});
  document.body.appendChild(ov);
  const ok=document.getElementById("DG_REWARD_OK");
  if(ok){ok.onclick=close;ok.focus()}
}
// Fecha o modal de recompensas com Escape (junto de outros modais do jogo)
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDungeonRewardModal()});

function collect(i,keepUi=false,skipConfirm=false){
  const e=S.ex[i];if(!e||Date.now()<e.end)return;
  processDungeonLoot(e,e.end);
  // v2.00: o time volta sempre para a Box; apenas os ovos vão para a Party (e podem ser perdidos com a Party cheia, mediante confirmação)
  const eggCount=(e.eggLoot||[]).length,freeParty=Math.max(0,6-(S.party||[]).length),lostEggs=Math.max(0,eggCount-freeParty),freeBox=Math.max(0,(S.boxCap||100)-(S.box||[]).length);
  if((e.ms||[]).length>freeBox)return dm(`📦 Box sem espaço para o time: libere ${(e.ms||[]).length-freeBox} espaço(s) na Box antes de coletar as recompensas.`);
  if(lostEggs>0&&!skipConfirm&&!confirm(`⚠️ Party cheia! Ao confirmar a coleta com a Party cheia, ${lostEggs===1?"o ovo coletado será perdido":`${lostEggs} ovos coletados serão perdidos`}. Deseja coletar mesmo assim?`))return;
  const g=DGS[e.k]||DGS[0],df=g[2],m=e.du/60,teamSize=Math.max(1,Number(e.teamSize)||e.ms.length||1),xp=Math.round((25+m*45)*(1+df*.65)*(1+(1-teamSize/6)*.65)*DUNGEON_XP_MULT*Math.pow(1.65,m/2)),coins=Math.max(0,Math.floor(Number(e.coinsCredited)||0)),t=[],rw=[];
  S.co=(S.co||0)+coins;rw.push(["🪙",`${coins.toLocaleString("pt-BR")} moedas`]);
  Object.keys(e.loot||{}).forEach(id=>{if(IT[id]){const qty=Math.max(0,Math.floor(Number(e.loot[id])||0));if(!qty)return;S.inv[id]=(S.inv[id]||0)+qty;rw.push(["🎒",`${IT[id][0]} ×${qty}`])}});
  (e.eggLoot||[]).forEach((x,j)=>{rw.push(j<freeParty?["🥚",`Ovo ${RN[x.r]} · ${N[x.d-1]}`]:["❌",`Ovo ${RN[x.r]} · ${N[x.d-1]} (perdido — Party cheia)`])});
  rw.push(["⚡",`+${xp.toLocaleString("pt-BR")} XP para o time`]);
  (e.eggLoot||[]).forEach((x,j)=>{if(j<freeParty){S.party.push({t:"egg",src:"dungeon",d:x.d,r:x.r,need:NEED[x.r],p:0,h:Math.random()*360|0,f:Math.random()*SHP.length|0});grantDuelCard(S.party[S.party.length-1])}});
  e.ms.forEach(c=>{
    let monXp=xp;if(c.it&&IT[c.it]&&IT[c.it][2]==="dx"){monXp=Math.round(xp*(1+IT[c.it][3]/100));c.it=0}
    const x=gain(c,monXp);if(x)rw.push(["⬆️",x]);if(!addToBox(c))toast(`📦 Box cheia; ${N[c.d-1]} não retornou da expedição.`,"err");
  });
  gainTrainerXp(Math.round((15+m*25)*df));S.st.dn++;S.st.dm+=(e.sec??e.du)/60;S.ex.splice(i,1);
  // Só o card estruturado (sem toast texto genérico por cima)
  if($("DM"))$("DM").textContent=`Expedição concluída: ${g[0]}`;
  dungeonRewardToast(rw,`🗺️ ${g[0]} — concluída`);
  if(!keepUi){render();dgui()}
  saveNow();
}

function collectAll(){
  const done=[];S.ex.forEach((e,i)=>{if(e&&Date.now()>=e.end)done.push(i)});
  if(!done.length)return dm("Nenhuma expedição finalizada para coletar.");
  done.forEach(i=>processDungeonLoot(S.ex[i],S.ex[i].end));
  const eggs=done.reduce((a,i)=>a+((S.ex[i].eggLoot||[]).length),0),freeParty=Math.max(0,6-(S.party||[]).length);
  if(eggs>freeParty&&!confirm(`⚠️ Party cheia! Ao confirmar a coleta com a Party cheia, ${eggs-freeParty===1?"o ovo coletado será perdido":`${eggs-freeParty} ovos coletados serão perdidos`}. Deseja coletar mesmo assim?`))return;
  DG_REWARD_BATCH=[];
  try{done.sort((a,b)=>b-a).forEach(i=>collect(i,true,true))}
  finally{const batch=DG_REWARD_BATCH;DG_REWARD_BATCH=null;dungeonRewardModal(batch.reverse())}
  render();dgui();
}

function collectAndSendAll(){
  const done=[];S.ex.forEach((e,i)=>{if(e&&Date.now()>=e.end)done.push(e)});
  if(!done.length)return dm("Nenhuma expedição finalizada para coletar.");
  done.forEach(e=>processDungeonLoot(e,e.end));
  DG_REWARD_BATCH=[];
  try{done.forEach(e=>{const i=S.ex.indexOf(e);if(i>=0)collectAndSend(i)})}
  finally{const batch=DG_REWARD_BATCH;DG_REWARD_BATCH=null;dungeonRewardModal(batch)}
  render();dgui();
}

function collectAndSend(i){
  const e=S.ex[i];if(!e||Date.now()<e.end)return;
  const g=DGS[e.k],fee=g[3]||0,prevMons=e.ms.slice(),prevDu=e.du;
  collect(i,true,true);
  const refreshUi=()=>{render();dgui()};
  if(S.ex.includes(e)){refreshUi();return}
  if(S.ex.length>=mx()){dm(`Coletado! Limite de ${mx()} expedições.`);refreshUi();return}
  if(S.co<fee){dm("Coletado! Moedas insuficientes para reenviar.");refreshUi();return}
  const activeMons=prevMons.filter(m=>!m.mn&&(S.party.includes(m)||S.box.includes(m)));
  if(!activeMons.length){refreshUi();return}
  S.party=S.party.filter(c=>!activeMons.includes(c));S.box=S.box.filter(c=>!activeMons.includes(c));
  S.co-=fee;S.st.sp+=fee;
  const sec=prevDu*(1-Math.min(.75,tb("t")/100));
  S.ex.push(createDungeonRun(e.k,prevDu,sec,activeMons));
  dm(`🔄 Reenviado para ${g[0]}!`);render();dgui();saveNow();
}

function buyExUp(n){
  const cur=exUpLv();
  if(n!==cur+1)return dm(cur?`O próximo upgrade disponível é o Nv ${cur+1}.`:"Comece pelo Upgrade Nv 1.");
  const cost=EXUP_COST[n-1];
  if(S.co<cost)return dm("Moedas insuficientes.");
  S.co-=cost;S.st.sp+=cost;
  S.exUp={lv:n};
  dm(`⏫ Upgrade permanente Nv ${n}: limite aumentado para ${3+n} expedições simultâneas!`);
  render();dgui();saveNow();
}
let DG_PROGRESS_TIMER=0;
function closeDungeonProgress(){
  if(DG_PROGRESS_TIMER){clearInterval(DG_PROGRESS_TIMER);DG_PROGRESS_TIMER=0}
  const modal=document.getElementById("DG_PROGRESS_MODAL");
  if(modal&&modal._escHandler)document.removeEventListener("keydown",modal._escHandler);
  if(modal)modal.remove();
}
function openDungeonProgress(i){
  const e=S.ex[i];if(!e)return;
  closeDungeonProgress();
  const g=DGS[e.k]||DGS[0],modal=document.createElement("div");
  modal.id="DG_PROGRESS_MODAL";modal.className="dg-progress-backdrop";modal.setAttribute("role","presentation");
  modal.onclick=ev=>{if(ev.target===modal)closeDungeonProgress()};
  modal.innerHTML=`<section class="dg-progress-modal" role="dialog" aria-modal="true" aria-labelledby="DG_PROGRESS_TITLE">
    <header class="dg-progress-head"><div><small>Expedição em andamento</small><h2 id="DG_PROGRESS_TITLE">${g[1]} ${g[0]}</h2></div><button type="button" class="b sec-b" aria-label="Fechar progresso da dungeon" onclick="closeDungeonProgress()">✕</button></header>
    <div id="DG_PROGRESS_BODY"></div>
  </section>`;
  const onEsc=ev=>{if(ev.key==="Escape")closeDungeonProgress()};modal._escHandler=onEsc;document.addEventListener("keydown",onEsc);
  document.body.appendChild(modal);
  const update=()=>{
    const idx=S.ex.indexOf(e);if(idx<0){closeDungeonProgress();return}
    const now=Date.now(),lootChanged=processDungeonLoot(e,now);if(lootChanged){save();renderHeader()}const left=Math.max(0,e.end-now),totalSec=Math.max(1,Number(e.sec)||Number(e.du)||1),progress=Math.min(1,Math.max(0,(totalSec*1000-left)/(totalSec*1000))),pct=Math.round(progress*100),df=Number(g[2])||1,m=Math.max(0,Number(e.du)||0)/60;
    const teamSize=Math.max(1,Number(e.teamSize)||e.ms?.length||1),teamFactor=.4+.6*teamSize/6,liveCoinBonus=Math.max(0,Number(tb("m"))||0),liveDropBonus=Math.max(0,Number(tb("d"))||0),coinsTotal=Math.round((5+m*10)*df*(1+liveCoinBonus/100)*teamFactor),coinsNow=Number(e.coinsCredited)||0,xpTotal=Math.round((25+m*45)*(1+df*0.65)*(1+(1-teamSize/6)*.65)*DUNGEON_XP_MULT*Math.pow(1.65,m/2));
    const lootRows=Object.entries(e.loot||{}).filter(([id,n])=>IT[id]&&n>0).map(([id,n])=>`<div class="dg-progress-mon"><span class="${IT[id][2]==="y"?"berry-label":""}">${IT[id][2]==="y"?berrySpriteHtml(id):id==="mg1"?'<img src="assets/items/eelektrossite.png" alt="Mega Stone" class="mgs-icon" style="width:20px;height:20px">':"🎒"} ${esc(IT[id][0])}</span><b>×${n}</b></div>`).join("");
    const eggRows=(e.eggLoot||[]).map(x=>`<div class="dg-progress-mon"><span>🥚 Ovo ${esc(RN[x.r]||"")} · ${esc(N[x.d-1]||"Pokémon")}</span><b>Obtido</b></div>`).join("");
    const bonusParts=[];if(liveDropBonus)bonusParts.push(`+${liveDropBonus}% quantidade de itens`);if(liveCoinBonus)bonusParts.push(`+${liveCoinBonus}% moedas`);const heldItem=S.eq?.[0]&&IT[S.eq[0]]?IT[S.eq[0]][0]:"";
    const mons=(e.ms||[]).map(c=>{let total=xpTotal;if(c.it&&IT[c.it]&&IT[c.it][2]==="dx")total=Math.round(total*(1+IT[c.it][3]/100));return`<div class="dg-progress-mon"><span>🎮 ${esc(N[c.d-1]||"Pokémon")} · Nv ${c.lv||1}</span><b>+${Math.floor(total*progress)} / ${total} XP</b></div>`}).join("")||'<p class="mut">Nenhum Pokémon nesta expedição.</p>';
    const body=document.getElementById("DG_PROGRESS_BODY");if(!body)return;
    body.innerHTML=`<div class="dg-progress-bar"><span style="width:${pct}%"></span></div>
      <div class="dg-progress-stats"><div><small>Tempo restante</small><b>${left>0?fmt(left):"Pronta para coletar"}</b></div><div><small>Progresso</small><b>${pct}%</b></div><div><small>Moedas acumuladas</small><b>🪙 ${coinsNow.toLocaleString("pt-BR")} / ${coinsTotal.toLocaleString("pt-BR")}</b></div></div>
      <section class="dg-progress-section"><h3>Itens coletados (${Object.values(e.loot||{}).reduce((a,n)=>a+(Number(n)||0),0)+(e.eggLoot||[]).length})</h3><div class="dg-progress-mons">${lootRows||eggRows?lootRows+eggRows:'<p class="mut">Nenhum item encontrado até agora.</p>'}</div>${heldItem&&bonusParts.length?`<p class="dg-equipment-bonus-note">Bônus registrados no início: ${esc(bonusParts.join(" · "))} · ${esc(heldItem)}.</p>`:""}</section>
      <section class="dg-progress-section"><h3>XP estimado por Pokémon</h3><div class="dg-progress-mons">${mons}</div></section>
      <p class="dg-progress-note">Moedas, itens e ovos ficam acumulados na expedição e só entram nos dados do treinador ao clicar em “Coletar recompensas”. Os bônus do equipamento do treinador são consultados durante toda a geração e o equipamento continua livre para ser trocado.</p>
      ${left<=0?`<button class="b ok-b dg-progress-collect" onclick="closeDungeonProgress();collect(${idx})">Coletar recompensas</button>`:""}`;
  };
  update();DG_PROGRESS_TIMER=setInterval(update,1000);
}
function dgui(){
  const now=Date.now();
  $("DX").innerHTML=`
    <h3>Expedições Ativas (${S.ex.length}/${mx()})</h3>
    ${(()=>{const n=S.ex.filter(e=>e&&Date.now()>=e.end).length;return n?`<div style="display:flex;gap:8px;margin:0 0 10px"><button class="b" style="flex:1 1 0;min-width:0" onclick="collectAll()">📦 Coletar Tudo (${n})</button><button class="b ok-b" style="flex:1 1 0;min-width:0" onclick="collectAndSendAll()">🔄 Coletar & Reenviar Todos (${n})</button></div>`:""})()}
    <div class="grid">${S.ex.map((e,i)=>{
      const g=DGS[e.k];
      return`<div class="card dg-run-card" role="button" tabindex="0" aria-label="Ver progresso de ${g[0]}" onclick="openDungeonProgress(${i})" onkeydown="if(event.target===event.currentTarget&&(event.key==='Enter'||event.key===' ')){event.preventDefault();openDungeonProgress(${i})}">
        <div class="big">${g[1]}</div>
        <b>${g[0]}</b>
        <small>${e.ms.slice().sort((a,b)=>a.d-b.d).map(c=>`${dexLabel(c)} ${N[c.d-1]}`).join(", ")}</small>
        ${now>=e.end?`<div class="sell-row" style="width:100%"><button class="b" onclick="event.stopPropagation();collect(${i})">Coletar</button><button class="b ok-b" onclick="event.stopPropagation();collectAndSend(${i})">Coletar & Reenviar</button></div>`:`<small>⏳ <span data-end="${e.end}">${fmt(e.end-now)}</span></small>`}
      </div>`;
    }).join("")||'<p class="mut">Nenhuma expedição ativa.</p>'}</div>
    ${(()=>{const cur=exUpLv();return`<div class="card dungeon-upgrade-card" style="cursor:default;align-items:stretch;text-align:center;gap:8px">
      <b>⏫ Upgrade permanente do limite de expedições</b>
      <small>Limite atual: <b>${mx()}/6</b>${cur?" · upgrades permanentes ativos":" · nenhum upgrade comprado"}</small>
      <small>Os upgrades são permanentes e devem ser comprados em ordem (Nv 1 → 2 → 3).</small>
      ${EXUP_COST.map((c,j)=>{const n=j+1,on=cur>=n,nxt=n===cur+1;return`<button class="b ${on?"ok-b":(nxt?"":"sec-b")}" onclick="buyExUp(${n})"${on||!nxt||S.co<c?" disabled":""}>${on?"✓ ":""}Nv ${n} · até ${3+n} expedições · 🪙 ${c}</button>`}).join("")}
    </div>`})()}
    <h3>Locais Disponíveis</h3>
    <div class="grid">${DGS.map((g,k)=>`
      <div class="card" style="cursor:default;align-items:stretch">
        <div class="big" style="text-align:center">${g[1]}</div>
        <b style="text-align:center">${g[0]}</b>
        <small style="text-align:center">${"⭐".repeat(g[2])} · <b>Nv ${dgMinLv(k)}+</b>${g[3]?" · 🪙 "+g[3]:""}${g[4]?" · 🥚 Ovo":""}</small>
        <button type="button" class="b dg-duration-trigger" onclick="openDurationModal(${k})"><b>${DUR_LABELS[DUR.indexOf(+(DU[k]||30))]||DUR_LABELS[0]}</b><small>${durationText(+(DU[k]||30))}</small></button>
        <div style="display:flex;flex-direction:column;gap:6px">${[0,1,2,3,4,5].map(j=>`<select class="dg-pokemon-select" aria-label="Pokémon para expedição" style="min-width:0;width:100%" onchange="(SEL[${k}]=SEL[${k}]||[])[${j}]=this.value">${mopts((SEL[k]||[])[j],false,false,true,dgMinLv(k))}</select>`).join("")}</div>
        <button class="b" onclick="send(${k})">Explorar</button>
        <button class="b sec-b" onclick="suggestTeam(${k})">⭐ Sugerir Time</button>
      </div>`).join("")}</div>`;
}
