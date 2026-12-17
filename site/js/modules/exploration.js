// @part Explorar: encontros, combate, captura, movesets e Centro Pokémon
const EXP_AREAS=[
  {id:"praia",types:["w","n","y"]},{id:"mar",types:["w","e","i"]},{id:"fundo",types:["w","p","r"]},
  {id:"floresta",types:["g","b","p","z"]},{id:"pantano",types:["w","g","p","b"]},{id:"planicie",types:["n","d","f"]},
  {id:"montanha",types:["r","d","a","y"]},{id:"caverna",types:["r","d","h"]},{id:"vulcao",types:["f","r","d"]},
  {id:"urbano",types:["e","t","n"]},{id:"neve",types:["i","w","y"]},{id:"caverna-gelo",types:["i","w","h"]},{id:"mansion",types:["h","s","k"]}
];
const EXP_API="https://pokeapi.co/api/v2",EXP_VERSION_GROUP="scarlet-violet",EXP_RECOVERY_WINDOW=10*60*1000,EXP_CLICK_COST=5;
const EXP_ACTIONS=[
  {id:"standard",name:"Ataque Padrão",power:30,pp:30,kind:"attack",typeSlot:-1},
  {id:"retreat",name:"Recuar",power:0,pp:20,kind:"retreat",typeSlot:-1},
  {id:"medium",name:"Ataque Médio",power:50,pp:20,kind:"attack",typeSlot:1},
  {id:"powerful",name:"Ataque Poderoso",power:70,pp:10,kind:"attack",typeSlot:0}
];
const exploreBattleItemPrice=id=>{const item=IT[id],base=Math.max(0,Math.floor(Number(item?.[1])||0));return EXP_BATTLE_POTIONS[id]?Math.floor(base*EXP_HEAL_PRICE_FACTOR):base};
const EXP_TYPE_NAMES={n:"normal",f:"fire",w:"water",g:"grass",e:"electric",i:"ice",c:"fighting",p:"poison",d:"ground",y:"flying",s:"psychic",b:"bug",r:"rock",h:"ghost",a:"dragon",k:"dark",t:"steel",z:"fairy"};
const EXP_TYPE_CODES=Object.fromEntries(Object.entries(EXP_TYPE_NAMES).map(([k,v])=>[v,k]));
const EXP_DIFFICULTIES={easy:{label:"Fácil",min:.5,max:.8,reward:.5},normal:{label:"Normal",min:.8,max:1.2,reward:1},hard:{label:"Difícil",min:1.2,max:2,reward:1.5}};
const EXP_STAT_NAMES={hp:"HP",attack:"Atk",defense:"Def",spAttack:"SpA",spDefense:"SpD",speed:"Vel"};
const EXP_CACHE_KEY="pkchoc-beta-pokeapi-v1",EXP_CACHE_LIMIT=72;
let EXP_CACHE={pokemon:{},moves:{}},EXP_PENDING={},EXP_MOVE_PENDING={};
const EXP_MON_INIT=new Set(),EXP_WILD_PENDING=new WeakSet();
let EXP_COOLDOWN_TIMER=0;const EXP_EVENT_TIMERS=new Map(),EXP_REPLACE_PENDING=new WeakSet();
try{const parsed=JSON.parse(localStorage.getItem(EXP_CACHE_KEY)||"{}");if(parsed&&typeof parsed==="object")EXP_CACHE={pokemon:parsed.pokemon||{},moves:parsed.moves||{}}}catch(_){EXP_CACHE={pokemon:{},moves:{}}}
function exploreState(){
  if(!S.explore||typeof S.explore!=="object")S.explore={};
  const x=S.explore;if(!x.events||typeof x.events!=="object")x.events={};if(!Number.isFinite(+x.nextClickAt))x.nextClickAt=0;if(!EXP_DIFFICULTIES[x.difficulty])x.difficulty="normal";
  if(!x.recovery||typeof x.recovery!=="object")x.recovery={startedAt:0,count:0};
  if(typeof x.recovery.selected!=="string")x.recovery.selected="";
  if(typeof x.cooldownArea!=="string")x.cooldownArea="";
  if(x.encounter&&Array.isArray(x.encounter.wildActions))x.encounter.wildActions=exploreFixedActions(x.encounter.types||[...(TYP[exploreApiId(x.encounter.d)-1]||"n")],x.encounter.wildActions);
  return x;
}
function exploreScheduleEventExpiry(area,event){
  if(!event||!['empty','berry','coin','run'].includes(event.kind))return;
  const key=String(area),old=EXP_EVENT_TIMERS.get(key);if(old)clearTimeout(old);
  const wait=Math.max(0,4000-(Date.now()-(+event.at||Date.now())));
  EXP_EVENT_TIMERS.set(key,setTimeout(()=>{EXP_EVENT_TIMERS.delete(key);const s=exploreState(),current=s.events[key];if(current===event||current&&current.at===event.at){delete s.events[key];save();if($('EXP')?.classList.contains('on'))renderExplore()}},wait));
}
function exploreRandomInt(min,max){return Math.floor(Math.random()*(max-min+1))+min}
function exploreEscape(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function exploreDexId(d){return typeof isMega==="function"&&isMega(d)?(MEGA_BASE[d]||d):typeof isSpecial==="function"&&isSpecial(d)?(SPECIAL_BASE[d]||d):d}
function exploreApiId(d){return Math.max(1,Math.floor(exploreDexId(+d)||1))}
function exploreGetLocalStats(d){
  let v=null;if(typeof isMega==="function"&&isMega(d)&&DUEL_MEGA_STATS)v=DUEL_MEGA_STATS[d];
  if(!v)v=DUEL_BASE_STATS[exploreApiId(d)-1]||DUEL_BASE_STATS[d-1];
  return Array.isArray(v)?v.slice(0,6):[45,49,49,65,65,45];
}
function exploreCacheSave(){
  try{
    const keep=(obj,limit)=>Object.fromEntries(Object.entries(obj).slice(-limit));
    EXP_CACHE.pokemon=keep(EXP_CACHE.pokemon,EXP_CACHE_LIMIT);EXP_CACHE.moves=keep(EXP_CACHE.moves,180);
    localStorage.setItem(EXP_CACHE_KEY,JSON.stringify(EXP_CACHE));
  }catch(_){try{localStorage.removeItem(EXP_CACHE_KEY)}catch(__){}}
}
async function exploreFetchJson(url){
  const ctl=typeof AbortController!=="undefined"?new AbortController():null,timer=ctl?setTimeout(()=>ctl.abort(),12000):0;
  try{const res=await fetch(url,{headers:{Accept:"application/json"},signal:ctl?ctl.signal:undefined});if(!res.ok)throw new Error("PokeAPI HTTP "+res.status);return await res.json()}
  finally{if(timer)clearTimeout(timer)}
}
function exploreMoveIdFromUrl(url){const m=String(url||"").match(/\/move\/(\d+)\/?$/);return m?+m[1]:0}
function exploreNormalizeLearnset(data){
  const exact=[],all=[];
  (data.moves||[]).forEach(row=>{
    const id=exploreMoveIdFromUrl(row.move&&row.move.url);if(!id)return;
    (row.version_group_details||[]).forEach(v=>{
      if(v.move_learn_method?.name!=="level-up")return;
      const level=Math.max(1,+v.level_learned_at||1),item={id,name:row.move.name,level};all.push(item);
      if(v.version_group?.name===EXP_VERSION_GROUP)exact.push(item);
    });
  });
  const source=exact.length?exact:all,unique=new Map();
  source.forEach(m=>{const old=unique.get(m.id);if(!old||m.level<old.level)unique.set(m.id,m)});
  const list=[...unique.values()].sort((a,b)=>a.level-b.level||a.id-b.id);
  return list.length?list:[{id:33,name:"tackle",level:1}];
}
async function explorePokemonData(d){
  const id=exploreApiId(d),key=String(id);if(EXP_CACHE.pokemon[key])return EXP_CACHE.pokemon[key];if(EXP_PENDING[key])return EXP_PENDING[key];
  EXP_PENDING[key]=(async()=>{
    try{
      const p=await exploreFetchJson(`${EXP_API}/pokemon/${id}/`),stats={hp:45,attack:49,defense:49,spAttack:65,spDefense:65,speed:45};
      const statMap={"hp":"hp","attack":"attack","defense":"defense","special-attack":"spAttack","special-defense":"spDefense","speed":"speed"};
      (p.stats||[]).forEach(x=>{if(statMap[x.stat?.name])stats[statMap[x.stat.name]]=+x.base_stat||1});
      const types=(p.types||[]).sort((a,b)=>a.slot-b.slot).map(x=>EXP_TYPE_CODES[x.type?.name]).filter(Boolean);
      let captureRate=255;try{const sp=await exploreFetchJson(p.species?.url||`${EXP_API}/pokemon-species/${id}/`);captureRate=+sp.capture_rate||255}catch(_){}
      const data={id,stats,types:types.length?types:[...(TYP[exploreApiId(d)-1]||"n")],learnset:exploreNormalizeLearnset(p),captureRate,baseExp:+p.base_experience||50};
      EXP_CACHE.pokemon[key]=data;exploreCacheSave();return data;
    }catch(err){
      const base=exploreGetLocalStats(d),statNames=["hp","attack","defense","spAttack","spDefense","speed"],stats={};statNames.forEach((n,i)=>stats[n]=base[i]||45);
      return{id,stats,types:[...(TYP[exploreApiId(d)-1]||TYP[d-1]||"n")],learnset:[{id:33,name:"tackle",level:1}],captureRate:255,baseExp:50,offline:true};
    }finally{delete EXP_PENDING[key]}
  })();return EXP_PENDING[key];
}
function exploreLocalizedName(data){
  const pt=(data.names||[]).find(n=>n.language?.name==="pt");return pt?.name||String(data.name||"Golpe").replace(/-/g," ").replace(/\b\w/g,x=>x.toUpperCase());
}
async function exploreMoveData(id){
  const key=String(id);if(EXP_CACHE.moves[key])return EXP_CACHE.moves[key];if(EXP_MOVE_PENDING[key])return EXP_MOVE_PENDING[key];
  EXP_MOVE_PENDING[key]=(async()=>{
    try{
      const m=await exploreFetchJson(`${EXP_API}/move/${id}/`),data={id:+m.id,name:m.name,displayName:exploreLocalizedName(m),power:m.power==null?0:+m.power,accuracy:m.accuracy==null?100:+m.accuracy,pp:Math.max(1,+m.pp||1),priority:+m.priority||0,damageClass:m.damage_class?.name||"status",type:EXP_TYPE_CODES[m.type?.name]||"n",statChanges:(m.stat_changes||[]).map(x=>({stat:x.stat?.name,change:+x.change||0})),target:m.target?.name||"selected-pokemon",ailment:m.meta?.ailment?.name||"none",ailmentChance:+m.meta?.ailment_chance||0};
      EXP_CACHE.moves[key]=data;exploreCacheSave();return data;
    }catch(_){const name=key==="33"?"Tackle":"Golpe";return{id:+id,name:name.toLowerCase(),displayName:name,power:40,accuracy:100,pp:35,priority:0,damageClass:"physical",type:"n",statChanges:[],target:"selected-pokemon",ailment:"none",ailmentChance:0,offline:true}}
  })();return EXP_MOVE_PENDING[key];
}
function exploreCalcStats(base,level){
  const n=Math.max(1,+level||1),iv=31,ev=0;
  return{hp:Math.floor(((2*(base.hp||45)+iv+Math.floor(ev/4))*n)/100)+n+10,
    attack:Math.floor(((2*(base.attack||49)+iv+Math.floor(ev/4))*n)/100)+5,
    defense:Math.floor(((2*(base.defense||49)+iv+Math.floor(ev/4))*n)/100)+5,
    spAttack:Math.floor(((2*(base.spAttack||65)+iv+Math.floor(ev/4))*n)/100)+5,
    spDefense:Math.floor(((2*(base.spDefense||65)+iv+Math.floor(ev/4))*n)/100)+5,
    speed:Math.floor(((2*(base.speed||45)+iv+Math.floor(ev/4))*n)/100)+5};
}
function exploreMaxHp(c,data){return exploreCalcStats(data.stats,c.lv||1).hp}
function exploreEnsureUid(c){if(!c.exploreUid)c.exploreUid="xp"+Date.now().toString(36)+Math.random().toString(36).slice(2,8);return c.exploreUid}
function exploreNeedRecovery(c){return!!(c&&(c.battleFainted||(+c.battleHp<=0)||(c.battleActions||[]).some(a=>a&&+a.pp<=0)))}
function exploreFixedActions(types,oldActions){
  const t=Array.isArray(types)&&types.length?types:["n"],previous=new Map((oldActions||[]).map(a=>[a?.id,a]));
  return EXP_ACTIONS.map(def=>{
    const type=def.typeSlot<0?"n":t[Math.min(def.typeSlot,t.length-1)]||t[0]||"n",old=previous.get(def.id);
    return{id:def.id,name:def.name,power:def.power,pp:old?Math.max(0,Math.min(def.pp,+old.pp||0)):def.pp,maxPP:def.pp,type,kind:def.kind,damageClass:"physical",accuracy:100};
  });
}
async function exploreEnsurePokemon(c,data){
  if(!c||c.t!=="mon")return;
  const stats=exploreCalcStats(data.stats,c.lv||1),oldMax=+c.battleMaxHp||0;
  if(!oldMax){c.battleMaxHp=stats.hp;c.battleHp=stats.hp}
  else if(oldMax!==stats.hp){c.battleHp=Math.max(0,Math.min(stats.hp,(+c.battleHp||0)+stats.hp-oldMax));c.battleMaxHp=stats.hp}
  c.battleActions=exploreFixedActions(data.types||[...(TYP[exploreApiId(c.d)-1]||"n")],c.battleActions);
  delete c.battleMoves;
}
function explorePartyMons(){return(S.party||[]).filter(c=>c&&c.t==="mon")}
function exploreDifficulty(){return EXP_DIFFICULTIES[exploreState().difficulty]||EXP_DIFFICULTIES.normal}
function exploreSetDifficulty(value){const s=exploreState();if(!EXP_DIFFICULTIES[value]||s.encounter)return; s.difficulty=value;saveNow();renderExplore()}
function exploreGetPokemonByUid(uid){return explorePartyMons().find(c=>c.exploreUid===uid)||null}
function explorePickStrongestLevel(){return Math.max(1,...explorePartyMons().map(c=>Math.max(1,+c.lv||1)))}
function explorePickRarity(area){
  const chance=labEggChanceData().rarity,available=[0,1,2,3,4].map(r=>({r,weight:chance[r],pool:(POOL[r]||[]).filter(d=>(TYP[d-1]||"").split("").some(t=>area.types.includes(t)))})).filter(x=>x.pool.length&&x.weight>0);
  if(!available.length)return{r:0,d:1};let sum=available.reduce((a,x)=>a+x.weight,0),roll=Math.random()*sum;
  let chosen=available[available.length-1];for(const x of available){roll-=x.weight;if(roll<0){chosen=x;break}}
  return{r:chosen.r,d:chosen.pool[exploreRandomInt(0,chosen.pool.length-1)]};
}
function exploreCachePartyAsync(){
  explorePartyMons().forEach(c=>{
    const uid=exploreEnsureUid(c),key=uid+":"+(c.lv||1);if(EXP_MON_INIT.has(key))return;EXP_MON_INIT.add(key);
    explorePokemonData(c.d).then(data=>exploreEnsurePokemon(c,data)).then(()=>{
      if($("EXP").classList.contains("on")){save();renderExplore()}
    }).catch(()=>EXP_MON_INIT.delete(key));
  });
}
function exploreSetupMap(){
  const sec=$("EXP");if(!sec||sec.dataset.exploreReady)return;sec.dataset.exploreReady="1";
  const grid=sec.querySelector(".explore-grid");if(!grid)return;
  const party=document.createElement("section");party.id="EXP_PARTY";party.className="explore-party-panel";party.setAttribute("aria-label","Party e ações de batalha");grid.parentNode.insertBefore(party,grid);
  const center=grid.querySelector(".explore-pixelated-card");if(center){const img=center.querySelector("img");if(img){const wrap=document.createElement("div");wrap.className="explore-image-wrap explore-center-image-wrap";img.parentNode.insertBefore(wrap,img);wrap.appendChild(img)}const alert=center.querySelector(".explore-alert");if(alert){const rec=document.createElement("div");rec.id="EXP_RECOVERY";alert.appendChild(rec)}}
  const cards=[...grid.querySelectorAll(".explore-card:not(.explore-pixelated-card)")];
  cards.forEach((card,i)=>{
    const area=EXP_AREAS[i];if(!area)return;
    card.dataset.exploreArea=area.id;card.classList.add("explore-clickable");card.setAttribute("role","button");card.setAttribute("tabindex","0");
    const img=card.querySelector("img");if(img){const wrap=document.createElement("div");wrap.className="explore-image-wrap";img.parentNode.insertBefore(wrap,img);wrap.appendChild(img);const overlay=document.createElement("div");overlay.className="explore-event-overlay";overlay.id="EXP_EV_"+area.id;overlay.setAttribute("aria-live","polite");wrap.appendChild(overlay)}
    const alert=card.querySelector(".explore-alert");if(alert&&!alert.querySelector(".explore-energy")){const energy=document.createElement("small");energy.className="explore-energy";energy.id="EXP_ENERGY_"+area.id;energy.setAttribute("aria-live","polite");alert.appendChild(energy)}
    card.addEventListener("click",e=>{if(e.target.closest("button,a,select,input"))return;exploreAreaClick(area.id)});
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();if(card.classList.contains("explore-locked"))return;exploreAreaClick(area.id)}});
  });
  exploreStartCooldownTicker();
}
function exploreTypeLabel(c){return({n:"Normal",f:"Fogo",w:"Água",g:"Planta",e:"Elétrico",i:"Gelo",c:"Lutador",p:"Veneno",d:"Terra",y:"Voador",s:"Psíquico",b:"Inseto",r:"Pedra",h:"Fantasma",a:"Dragão",k:"Sombrio",t:"Aço",z:"Fada"}[c]||c)}
function exploreCurrentCost(){
  const r=exploreState().recovery;if(r.count>0&&r.startedAt&&Date.now()-r.startedAt>=EXP_RECOVERY_WINDOW){r.count=0;r.startedAt=0;save()}
  return r.count<=0?0:200*Math.pow(2,Math.min(20,r.count-1));
}
function exploreRenderRecovery(){
  const el=$("EXP_RECOVERY");if(!el)return;const injured=explorePartyMons().filter(c=>exploreNeedRecovery(c)||!!c.battleStatus||(+c.battleMaxHp>0&&(+c.battleHp||0)<+c.battleMaxHp));
  if(!injured.length){el.innerHTML='<div class="explore-recovery-empty">💚 Sua Party está saudável. Pokémon feridos ou exaustos podem ser recuperados aqui.</div>';return}
  const cost=exploreCurrentCost(),total=explorePartyMons().length;
  el.innerHTML=`<div class="explore-recovery"><b>🩺 Curar toda a Party</b><small>A cura restaura HP, PP e estados de todos os ${total} Pokémon da Party (${injured.length} precisam de recuperação).</small><small>${cost===0?"Próxima recuperação: grátis":`Próxima recuperação: 🪙 ${cost.toLocaleString("pt-BR")}`} · reinicia após 10 minutos</small><button id="EXP_RECOVER_PARTY" class="b ok-b" onclick="exploreRecoverParty()" ${S.co<cost?"disabled":""}>💚 Curar toda a Party${cost?` · 🪙 ${cost.toLocaleString("pt-BR")}`:" · grátis"}</button></div>`;
}
function exploreSetRecoveryTarget(uid){exploreState().recovery.selected=uid;save()}
async function exploreRecoverParty(){
  const s=exploreState(),r=s.recovery,mons=explorePartyMons();if(!mons.length)return toast("Sua Party não tem Pokémon para recuperar.");
  const cost=exploreCurrentCost(),button=$("EXP_RECOVER_PARTY");if(S.co<cost)return toast("Moedas insuficientes para recuperar a Party.");if(button)button.disabled=true;
  let recovered=[];
  try{recovered=await Promise.all(mons.map(async c=>{const uid=exploreEnsureUid(c);let data;try{data=await explorePokemonData(c.d)}catch(_){const v=exploreGetLocalStats(c.d);data={stats:{hp:v[0],attack:v[1],defense:v[2],spAttack:v[3],spDefense:v[4],speed:v[5]},types:[...(TYP[exploreApiId(c.d)-1]||"n")]}}await exploreEnsurePokemon(c,data);return c}))}
  catch(_){if(button)button.disabled=false;return toast("Não foi possível recuperar a Party agora. Tente novamente.")}
  const stillNeeds=recovered.some(c=>exploreNeedRecovery(c)||!!c.battleStatus||c.battleHp<c.battleMaxHp);if(!stillNeeds){renderExplore();return toast("Sua Party já está totalmente recuperada.")}
  if(S.co<cost){renderExplore();return toast("Moedas insuficientes para recuperar a Party.")}
  if(cost)S.co-=cost;if(!r.startedAt||Date.now()-r.startedAt>=EXP_RECOVERY_WINDOW)r.startedAt=Date.now();r.count++;
  recovered.forEach(c=>{c.battleHp=c.battleMaxHp;for(const a of c.battleActions||[])if(a)a.pp=a.maxPP||a.pp||1;delete c.battleFainted;delete c.battleExhausted;delete c.battleStatus;delete c.battleStatusTurns});
  saveNow();renderHeader();renderExplore();toast(`Toda a Party foi recuperada${cost?` por 🪙 ${cost.toLocaleString("pt-BR")}`:" gratuitamente"}.`);
}
function exploreHpColor(pct){return pct>66?"high":pct>33?"medium":"low"}
function explorePartyCard(c,i){
  const uid=exploreEnsureUid(c),data=EXP_CACHE.pokemon[String(exploreApiId(c.d))],stats=data?exploreCalcStats(data.stats,c.lv||1):exploreCalcStats(Object.fromEntries(["hp","attack","defense","spAttack","spDefense","speed"].map((k,n)=>[k,exploreGetLocalStats(c.d)[n]])),c.lv||1);
  const initKey=uid+":"+(c.lv||1);if(data&&(!c.battleMaxHp||!Array.isArray(c.battleActions))&&!EXP_MON_INIT.has(initKey)){EXP_MON_INIT.add(initKey);exploreEnsurePokemon(c,data).then(()=>{if($("EXP").classList.contains("on")){save();renderExplore()}}).catch(()=>EXP_MON_INIT.delete(initKey))}
  const hp=Number.isFinite(+c.battleHp)?Math.max(0,+c.battleHp):stats.hp,max=+c.battleMaxHp||stats.hp,pct=Math.max(0,Math.min(100,hp/max*100)),down=exploreNeedRecovery(c),types=data?.types||[...(TYP[exploreApiId(c.d)-1]||"n")],actions=Array.isArray(c.battleActions)?c.battleActions:exploreFixedActions(types,[]);
  const typePills=types.map(t=>`<span class="explore-type-pill type-${exploreEscape(t)}">${exploreTypeLabel(t)}</span>`).join("");
  const actionPills=actions.map((a,idx)=>`<span class="explore-action-status ${a.pp<=0?"empty":""}"><b>${exploreEscape(a.name)}</b><small>${a.kind==="retreat"?"Cura 20% · reduz dano · Normal":`${a.power} Power · ${exploreTypeLabel(a.type)}`} · PP ${a.pp}/${a.maxPP}</small></span>`).join("");
  const baseStats=data?.stats||Object.fromEntries(["hp","attack","defense","spAttack","spDefense","speed"].map((k,n)=>[k,exploreGetLocalStats(c.d)[n]])),statCells=[["HP",stats.hp,baseStats.hp],["ATK",stats.attack,baseStats.attack],["DEF",stats.defense,baseStats.defense],["SpA",stats.spAttack,baseStats.spAttack],["SpD",stats.spDefense,baseStats.spDefense],["VEL",stats.speed,baseStats.speed]].map(([label,value,base])=>`<span class="explore-stat-cell"><b>${value} <em>(${base})</em></b><small>${label}</small></span>`).join(""),statusPill=down?'<span class="explore-status-chip">⚠ Exausto</span>':c.battleStatus?`<span class="explore-status-chip">⚠ ${exploreEscape(c.battleStatus)}</span>`:"",xpEquipPill=c.it&&IT[c.it]&&IT[c.it][2]==="bx"?`<span class="explore-status-chip">🎒 ${exploreEscape(IT[c.it][0])} · +${+IT[c.it][3]||0}% XP de combate</span>`:"",partyName=(c.fey?"Fey ":"")+(c.s?"✨ ":"")+(N[c.d-1]||"Pokémon");
  return`<article class="explore-party-card${down?" exhausted":""}"><div class="explore-party-top"><img src="${creatureSpriteUrl(c)}" alt="" loading="lazy" onerror="fallbackCreatureSprite(this,${c.d},${c.s?1:0})"><div><b>${exploreEscape(partyName)}</b><small>Nv ${c.lv||1}${down?" · precisa de recuperação":""}</small></div></div><div class="explore-status-badges"><span class="explore-status-chip">❤️ ${hp}/${max} HP</span>${statusPill}${xpEquipPill}${typePills}</div><div class="explore-hp"><i class="${exploreHpColor(pct)}" style="width:${pct}%"></i></div><div class="explore-stat-grid">${statCells}</div><div class="explore-action-status-grid">${actionPills}</div></article>`;
}
function exploreRenderParty(){
  const el=$("EXP_PARTY");if(!el)return;const s=exploreState(),mons=explorePartyMons();mons.forEach(exploreEnsureUid);const eggs=(S.party||[]).filter(c=>c&&c.t==="egg").length;
  const difficulty=exploreDifficulty();
  el.innerHTML=`<button type="button" class="b explore-shop-button" onclick="exploreOpenShop()">🏪 Abrir Loja</button><div class="explore-difficulty-control"><label for="EXP_DIFFICULTY"><b>🎚️ Dificuldade dos selvagens</b><select id="EXP_DIFFICULTY" onchange="exploreSetDifficulty(this.value)" ${s.encounter?"disabled":""}>${Object.entries(EXP_DIFFICULTIES).map(([id,d])=>`<option value="${id}" ${s.difficulty===id?"selected":""}>${d.label}</option>`).join("")}</select><small>As recompensas aumentam conforme a dificuldade.</small></label></div><div class="explore-party-heading"><div><h3>🧭 Sua Party</h3><p>Cada Pokémon possui quatro ações fixas de batalha. Os tipos e atributos são obtidos da PokéAPI; as ações têm PP próprio e não dependem do moveset aprendido.</p></div><span>${mons.length}/6 Pokémon${eggs?` · ${eggs} ovo${eggs>1?"s":""}`:""}</span></div>${mons.length?`<div class="explore-party-grid">${mons.map(explorePartyCard).join("")}</div>`:'<p class="explore-no-party">Tenha ao menos um Pokémon na Party para explorar. Ovos não contam para encontros.</p>'}`;
  if(s.encounter?.phase==="choose"&&!exploreCanBattle(exploreGetPokemonByUid(s.activeUid))){const first=mons.find(exploreCanBattle);if(first)s.activeUid=first.exploreUid}
}
function exploreRenderEnergy(){const value=`⚡ Energia ${Math.max(0,+S.en||0)}/${maxEnergy()}`;EXP_AREAS.forEach(a=>{const el=$("EXP_ENERGY_"+a.id);if(el)el.textContent=value})}
function exploreCooldownRemaining(){return Math.max(0,exploreState().nextClickAt-Date.now())}
function exploreSetCooldownBadge(el,area){if(!el)return;const s=exploreState(),remaining=exploreCooldownRemaining();let badge=el.querySelector(".explore-cooldown-status");if(!s.encounter&&remaining>0&&s.cooldownArea===area&&el.querySelector(".explore-event-card")){if(!badge){badge=document.createElement("small");badge.className="explore-cooldown-status";el.querySelector(".explore-event-card").appendChild(badge)}badge.textContent=`⏳ Próxima exploração em ${(remaining/1000).toFixed(1)} s`}else if(badge)badge.remove()}
function exploreUpdateAreaLocks(){const s=exploreState(),remaining=exploreCooldownRemaining();EXP_AREAS.forEach(a=>{const card=document.querySelector(`.explore-card[data-explore-area="${a.id}"]`);if(!card)return;const locked=s.encounter?a.id!==s.encounter.area:remaining>0&&a.id!==s.cooldownArea;card.classList.toggle("explore-locked",locked);card.setAttribute("aria-disabled",locked?"true":"false");card.setAttribute("tabindex",locked?"-1":"0")})}
function exploreUpdateCooldown(){const s=exploreState(),remaining=exploreCooldownRemaining();document.querySelectorAll(".explore-image-wrap.explore-cooldown-blur").forEach(w=>w.classList.remove("explore-cooldown-blur"));if(remaining<=0){document.querySelectorAll(".explore-cooldown-status").forEach(b=>b.remove());s.cooldownArea="";if(EXP_COOLDOWN_TIMER){clearInterval(EXP_COOLDOWN_TIMER);EXP_COOLDOWN_TIMER=0}exploreUpdateAreaLocks();return}const card=document.querySelector(`.explore-card[data-explore-area="${s.cooldownArea}"]`),wrap=card?.querySelector(".explore-image-wrap"),overlay=$("EXP_EV_"+s.cooldownArea);wrap?.classList.add("explore-cooldown-blur");exploreSetCooldownBadge(overlay,s.cooldownArea);exploreUpdateAreaLocks()}
function exploreStartCooldownTicker(){if(!EXP_COOLDOWN_TIMER)EXP_COOLDOWN_TIMER=setInterval(exploreUpdateCooldown,100);exploreUpdateCooldown()}
function exploreSetOverlay(area,html,full=false){const el=$("EXP_EV_"+area);if(!el)return;const card=document.querySelector(`.explore-card[data-explore-area="${area}"]`),wrap=card?.querySelector(".explore-image-wrap");if(!card||!wrap)return;if(full){if(el.parentElement!==document.body)document.body.appendChild(el);el.classList.add("explore-screen-overlay");card.classList.add("explore-card-battle");document.body.classList.add("explore-battle-active")}else{if(el.parentElement!==wrap)wrap.appendChild(el);el.classList.remove("explore-screen-overlay");card.classList.remove("explore-card-battle");document.body.classList.remove("explore-battle-active")}el.innerHTML=html;exploreSetCooldownBadge(el,area)}
function exploreRichText(t){return exploreEscape(t||"").replace(/\n/g,"<br>").replace(/\[\[berry:(\w+)\]\]/g,(m,id)=>IT[id]?berrySpriteHtml(id,"explore-inline-berry"):"")}
function exploreFormatEvent(s){return`<div class="explore-event-card"><b>${exploreRichText(s.text)}</b>${s.detail?`<small>${exploreEscape(s.detail)}</small>`:""}</div>`}
function exploreRenderEncounter(){
  const s=exploreState(),e=s.encounter;EXP_AREAS.forEach(a=>{const last=s.events[a.id];if(last&&['empty','berry','coin','run'].includes(last.kind)){if(Date.now()-(+last.at||Date.now())>=4000){delete s.events[a.id]}else exploreScheduleEventExpiry(a.id,last)}exploreSetOverlay(a.id,s.events[a.id]?exploreFormatEvent(s.events[a.id]):"")});if(!e)return;
  const data=EXP_CACHE.pokemon[String(exploreApiId(e.d))],max=+e.maxHp||0,hp=+e.hp||0,pct=max?Math.max(0,Math.min(100,hp/max*100)):0;
  if(e.phase!=="battle"){
    let html=`<div class="explore-event-card"><b>🌿 Pokémon selvagem${e.phase==="loading"?" · buscando dados…":""}</b><img class="explore-wild-sprite" src="${creatureSpriteUrl({d:e.d,s:0})}" alt="${exploreEscape(N[e.d-1]||"Pokémon selvagem")}" loading="lazy" onerror="fallbackCreatureSprite(this,${e.d},0)">`;
    if(e.phase!=="loading"){const speciesKey=typeof isMega==="function"&&isMega(e.d)&&typeof MEGA_BASE!="undefined"?MEGA_BASE[e.d]:e.d,owned=typeof ownedSpecies==="function"?ownedSpecies().has(speciesKey):explorePartyMons().some(c=>c.d===speciesKey),difficulty=EXP_DIFFICULTIES[e.difficulty]||EXP_DIFFICULTIES.normal;html+=`<strong><span style="color:${RC[e.r]}">${RN[e.r]||"Comum"}</span> · ${exploreEscape(N[e.d-1]||"Pokémon")} ${typeof ownDot==="function"?ownDot(owned):`<span class="own-dot ${owned?"yes":"no"}"></span>`} · Nv ${e.lv}</strong><small class="explore-wild-difficulty">${difficulty.label} · recompensas ${difficulty.reward===1?"normais":difficulty.reward<1?"−50%":"+50%"}</small><div class="explore-wild-hp-label"><span>❤️ ${hp}/${max} HP</span><span>${pct.toFixed(0)}%</span></div><div class="explore-hp wild"><i class="${exploreHpColor(pct)}" style="width:${pct}%"></i></div>`}
    if(e.phase==="loading")html+=`<small>Aguarde um instante.</small>`;
    else if(e.phase==="wild")html+=`<div class="explore-event-actions"><button class="b ok-b" onclick="event.stopPropagation();exploreChooseFight()">⚔️ Lutar</button><button class="b sec-b" onclick="event.stopPropagation();exploreRunAway()">🏃 Correr</button></div>`;
    else if(e.phase==="choose")html+=`<small>Escolha no modal qual Pokémon vai lutar.</small><div class="explore-event-actions"><button class="b ok-b" onclick="event.stopPropagation();exploreOpenFighterModal()">⚔️ Escolher Pokémon</button><button class="b sec-b" onclick="event.stopPropagation();exploreRunAway()">🏃 Correr</button></div>`;
    html+="</div>";exploreSetOverlay(e.area,html);return;
  }
  const player=exploreGetPokemonByUid(e.playerUid);if(!player){exploreRunAway();return}if(!Array.isArray(e.wildActions))e.wildActions=exploreFixedActions(e.types||[...(TYP[exploreApiId(e.d)-1]||"n")],[]);const playerData=EXP_CACHE.pokemon[String(exploreApiId(player.d))],playerTypes=playerData?.types||[...(TYP[exploreApiId(player.d)-1]||"n")],wildTypes=data?.types||e.types||[...(TYP[exploreApiId(e.d)-1]||"n")],pHp=Math.max(0,+player.battleHp||0),pMax=Math.max(1,+player.battleMaxHp||1),pPct=Math.min(100,pHp/pMax*100),actions=player.battleActions||[],log=(e.log||[]).slice(-14).reverse();
  const badges=types=>types.map(t=>`<span class="explore-type-pill type-${exploreEscape(t)}">${exploreTypeLabel(t)}</span>`).join("");
  const playerName=(player.s?"✨ ":"")+(N[player.d-1]||"Pokémon"),wildName=(N[e.d-1]||"Pokémon");
  const stageMon=(who,cid,name,level,chp,cmax,bar,types,status,sprite)=>`<article class="explore-battle-mon ${who}"><img src="${sprite}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><b>${exploreEscape(name)}</b><small>Nv ${level}</small><div class="explore-battle-status">${badges(types)}${status?`<span class="explore-status-chip">⚠ ${exploreEscape(status)}</span>`:""}</div><div class="explore-battle-hp-label"><span>❤️ ${chp}/${cmax}</span></div><div class="explore-hp"><i class="${exploreHpColor(bar)}" style="width:${bar}%"></i></div></article>`;
  const html=`<div class="explore-battle-ui"><div class="explore-battle-stage">${stageMon("player","player",playerName,player.lv||1,pHp,pMax,pPct,playerTypes,player.battleStatus,creatureSpriteUrl(player))}<span class="explore-battle-vs">VS</span>${stageMon("wild","wild",wildName,e.lv,hp,max,pct,wildTypes,e.wildStatus,creatureSpriteUrl({d:e.d,s:0}))}</div><h4 class="explore-section-label">Ações do Pokémon</h4><div class="explore-battle-moves">${EXP_ACTIONS.map((def,i)=>{const a=actions[i],disabled=!a||a.pp<=0||exploreNeedRecovery(player),type=a?.type||"n",label=exploreTypeLabel(type);const detail=def.id==="retreat"?`+20% HP · metade do próximo dano`:`${def.power} Power`;return`<button class="b explore-action-button type-${exploreEscape(type)} ${def.id}" ${disabled?"disabled":""} onclick="event.stopPropagation();exploreUseMove(${i})"><b>${exploreEscape(def.name)}</b><small>${exploreEscape(detail)} <span class="explore-move-type-pill type-${exploreEscape(type)}">${exploreEscape(label)}</span></small><small>PP ${a?.pp||0}/${a?.maxPP||def.pp}</small></button>`}).join("")}</div><h4 class="explore-section-label">Ações do Mestre</h4><div class="explore-master-actions"><button class="b" onclick="event.stopPropagation();exploreOpenMasterModal('item')">🎒 Usar Item</button><button class="b" onclick="event.stopPropagation();exploreOpenMasterModal('ball')">🔴 Pokébola</button><button class="b" onclick="event.stopPropagation();exploreOpenMasterModal('switch')">🔁 Trocar Pokémon</button><button class="b sec-b" onclick="event.stopPropagation();exploreRunAway()">🏃 Correr</button></div><div class="explore-dialogue" role="log" aria-live="polite">${log.map(x=>{const playerLine=/^(Seu |Você usou|Você trocou)/.test(x),wildLine=!playerLine&&/( usou | tentou usar )/.test(x);return`<p class="${playerLine?"explore-log-player":wildLine?"explore-log-wild":"explore-log-neutral"}">${exploreRichText(x)}</p>`}).join("")||'<p class="explore-log-neutral">A batalha começou! O que você fará?</p>'}</div></div>`;
  exploreSetOverlay(e.area,html,true);
}
function renderExplore(){
  if(!$("EXP")||!$("EXP").classList.contains("on"))return;exploreSetupMap();const s=exploreState();
  if(s.encounter&&s.encounter.phase==="loading"){const e=s.encounter;explorePokemonData(e.d).then(data=>explorePrepareWild(e,data)).catch(()=>{})}
  exploreRenderParty();exploreRenderRecovery();exploreRenderEncounter();exploreRenderEnergy();exploreCachePartyAsync();exploreUpdateAreaLocks();if(s.encounter?.phase==="choose"&&s.encounter.replacing)exploreOpenReplacementModal(s.encounter);
}
// v1.25: vitória contra selvagens concede moedas, berries e Cubos de Açúcar em dobro (2× os achados normais do Explorar)
// v1.34: Battle Booster (equipamento do Treinador, Ticket Shop) multiplica o XP e as recompensas de vitória dos Pokémon: +50% (I) ou +100% (II)
function exploreBattleBoostMult(){const it=S.eq&&S.eq[0]&&IT[S.eq[0]];return it&&it[2]==="bb"?1+Math.max(0,Number(it[3])||0)/100:1}
function exploreVictoryLoot(){let coins=exploreRandomInt(1,100)*2*2,berry=["ba1","ba2","ba3","ba4"][exploreRandomInt(0,3)],berryQty=exploreRandomInt(1,10)*2*2,sugar=exploreRandomInt(1,3)*2,boostMult=exploreBattleBoostMult();coins=Math.round(coins*boostMult);berryQty=Math.round(berryQty*boostMult);sugar=Math.round(sugar*boostMult);S.co=(S.co||0)+coins;S.inv[berry]=(S.inv[berry]||0)+berryQty;S.inv.sugar=(S.inv.sugar||0)+sugar;return{coins,berry,berryQty,sugar}}
async function explorePrepareWild(e,data){
  if(!e||exploreState().encounter!==e||e.phase!=="loading"||EXP_WILD_PENDING.has(e))return;EXP_WILD_PENDING.add(e);
  const stats=exploreCalcStats(data.stats,e.lv);e.baseStats=data.stats;e.types=data.types;e.maxHp=stats.hp;if(!Number.isFinite(+e.hp)||+e.hp<=0)e.hp=e.maxHp;
  e.catchRate=data.captureRate;e.baseExp=data.baseExp;e.wildActions=exploreFixedActions(data.types,[]);e.phase="wild";
  exploreState().events[e.area]={text:`${N[e.d-1]||"Pokémon"} selvagem apareceu!`,detail:`Nv ${e.lv} · ${RN[e.r]||"Comum"}`,at:Date.now(),kind:"wild"};saveNow();renderExplore();
}
function exploreAreaClick(id){
  const s=exploreState(),area=EXP_AREAS.find(a=>a.id===id);if(!area)return;
  if(s.encounter&&id!==s.encounter.area)return;if(!s.encounter&&Date.now()<s.nextClickAt&&id!==s.cooldownArea)return;
  if(s.encounter){s.events[id]={text:"Resolva o encontro atual antes de explorar outro ambiente.",detail:"Esse clique não consumiu energia.",at:Date.now(),kind:"blocked"};save();renderExplore();toast("Resolva o encontro atual antes de explorar outro ambiente.");return}
  if(Date.now()<s.nextClickAt){s.cooldownArea=id;exploreStartCooldownTicker();const sec=(exploreCooldownRemaining()/1000).toFixed(1);s.events[id]={text:`Aguarde ${sec} s para explorar novamente.`,at:Date.now(),kind:"wait"};save();renderExplore();return}
  if(!explorePartyMons().length){s.events[id]={text:"É preciso ter ao menos um Pokémon na Party para explorar.",at:Date.now(),kind:"blocked"};save();renderExplore();return}
  if(S.en<EXP_CLICK_COST){s.events[id]={text:"Energia insuficiente para explorar.",detail:`São necessários ${EXP_CLICK_COST} ⚡.`,at:Date.now(),kind:"blocked"};save();renderExplore();toast(`⚡ São necessários ${EXP_CLICK_COST} de energia para explorar.`);return}
  S.en=Math.max(0,S.en-EXP_CLICK_COST);s.nextClickAt=Date.now()+1500;s.cooldownArea=id;exploreStartCooldownTicker();renderHeader();
  const roll=Math.random();
  if(roll<.32){s.events[id]={text:"Você não encontrou nada desta vez.",at:Date.now(),kind:"empty"}}
  else if(roll<.4){const qty=exploreRandomInt(1,3);S.inv.sugar=(S.inv.sugar||0)+qty;s.events[id]={text:`🧊 Encontrou ${qty} Cubo${qty>1?"s":""} de Açúcar!`,detail:"Use no Mixer para turbinar seus Sucos de Frutas.",at:Date.now(),kind:"sugar"}}
  else if(roll<.6){const berry=["ba1","ba2","ba3","ba4"][exploreRandomInt(0,3)],qty=exploreRandomInt(1,10)*2;S.inv[berry]=(S.inv[berry]||0)+qty;s.events[id]={text:`🍓 Encontrou ${qty} ${IT[berry][0]}!`,at:Date.now(),kind:"berry"}}
  else if(roll<.7){const coins=exploreRandomInt(1,100)*2;S.co+=coins;s.events[id]={text:`🪙 Encontrou ${coins} moeda${coins>1?"s":""}!`,at:Date.now(),kind:"coin"}}
  else{
    const chosen=explorePickRarity(area),strong=explorePickStrongestLevel(),difficulty=exploreDifficulty(),min=Math.max(1,Math.ceil(strong*difficulty.min)),max=Math.max(min,Math.floor(strong*difficulty.max)),lv=exploreRandomInt(min,max);
    s.encounter={area:id,d:chosen.d,r:chosen.r,lv,difficulty:s.difficulty,rewardMultiplier:difficulty.reward,hp:0,maxHp:0,phase:"loading",moves:[],log:[],createdAt:Date.now()};s.events[id]={text:"Um Pokémon selvagem se aproximou…",detail:`${difficulty.label} · Nv ${lv} · recompensas ${difficulty.reward===1?"normais":difficulty.reward<1?"−50%":"+50%"}.`,at:Date.now(),kind:"wild"};
  }
  saveNow();renderHeader();renderExplore();if(s.encounter?.phase==="loading"){const e=s.encounter;explorePokemonData(e.d).then(data=>explorePrepareWild(e,data)).catch(()=>{})}
}
function exploreSelectParty(uid){
  const c=exploreGetPokemonByUid(uid);if(!c)return;exploreState().activeUid=uid;save();renderExplore();
}
function exploreCanBattle(c){return!!(c&&c.t==="mon"&&!exploreNeedRecovery(c)&&Array.isArray(c.battleActions)&&c.battleActions.some(a=>a&&a.pp>0))}
async function exploreChooseFight(){
  const s=exploreState(),e=s.encounter;if(!e||e.phase!=="wild")return;e.phase="choose";saveNow();exploreOpenFighterModal(true);
  await Promise.all(explorePartyMons().map(async c=>{const data=await explorePokemonData(c.d);await exploreEnsurePokemon(c,data)}));
  if(s.encounter!==e||e.phase!=="choose")return;renderExplore();exploreOpenFighterModal();
}
function exploreFighterOption(c,mode="fight"){
  const uid=exploreEnsureUid(c),data=EXP_CACHE.pokemon[String(exploreApiId(c.d))],base=data?.stats||Object.fromEntries(["hp","attack","defense","spAttack","spDefense","speed"].map((k,i)=>[k,exploreGetLocalStats(c.d)[i]])),stats=exploreCalcStats(base,c.lv||1),hp=Number.isFinite(+c.battleHp)?Math.max(0,+c.battleHp):stats.hp,maxHp=+c.battleMaxHp||stats.hp,pct=Math.max(0,Math.min(100,hp/maxHp*100)),types=data?.types||[...(TYP[exploreApiId(c.d)-1]||"n")],actions=c.battleActions||exploreFixedActions(types,[]),disabled=!exploreCanBattle(c),name=(c.fey?"Fey ":"")+(c.s?"✨ ":"")+(N[c.d-1]||"Pokémon"),typeText=types.map(exploreTypeLabel).join(" / "),status=exploreNeedRecovery(c)?"⚠ Exausto":!actions.some(a=>a&&a.pp>0)?"⚠ Sem PP":c.battleStatus?"⚠ "+exploreEscape(c.battleStatus):"Pronto",statCells=[["HP",stats.hp,base.hp],["ATK",stats.attack,base.attack],["DEF",stats.defense,base.defense],["SpA",stats.spAttack,base.spAttack],["SpD",stats.spDefense,base.spDefense],["VEL",stats.speed,base.speed]].map(([label,value,baseValue])=>`<span class="explore-stat-cell"><b>${value} <em>(${baseValue})</em></b><small>${label}</small></span>`).join(""),actionHtml=actions.map(a=>`<small><b>${exploreEscape(a.name)}</b> · ${a.kind==="retreat"?"Cura 20% · reduz dano · Normal":`${a.power} Power · ${exploreTypeLabel(a.type)}`} · PP ${a.pp}/${a.maxPP}</small>`).join(""),onclick=mode==="switch"?`exploreSwitchPokemon('${exploreEscape(uid)}')`:`exploreStartBattleWith('${exploreEscape(uid)}')`;
  return`<button class="explore-modal-option explore-fighter-option" ${disabled?"disabled":""} onclick="event.stopPropagation();${onclick}"><img src="${creatureSpriteUrl(c)}" alt="" loading="lazy" onerror="fallbackCreatureSprite(this,${c.d},${c.s?1:0})"><span class="explore-fighter-content"><b>${exploreEscape(name)} · Nv ${c.lv||1}</b><small>${exploreEscape(typeText)} · ${exploreEscape(status)}</small><span class="explore-hp-label">❤️ ${hp}/${maxHp} HP</span><div class="explore-hp"><i class="${exploreHpColor(pct)}" style="width:${pct}%"></i></div><span class="explore-stat-grid">${statCells}</span><span class="explore-fighter-actions">${actionHtml}</span></span></button>`;
}
function exploreOpenReplacementModal(e){
  if(!e||EXP_REPLACE_PENDING.has(e))return;EXP_REPLACE_PENDING.add(e);exploreOpenFighterModal(true);
  Promise.all(explorePartyMons().map(async c=>{const data=await explorePokemonData(c.d);await exploreEnsurePokemon(c,data)})).then(()=>{
    if(exploreState().encounter!==e||e.phase!=="choose"||!e.replacing)return;renderExplore();exploreOpenFighterModal(false);
  }).catch(()=>{EXP_REPLACE_PENDING.delete(e);toast("Não foi possível carregar os dados da Party. Tente novamente.")});
}
function exploreOpenFighterModal(loading=false){
  const s=exploreState(),e=s.encounter;if(!e||e.phase!=="choose")return;exploreCloseModal();
  const overlay=document.createElement("div");overlay.id="EXP_MASTER_MODAL";overlay.className="explore-modal-backdrop";overlay.setAttribute("role","presentation");
  const mons=explorePartyMons(),options=mons.map(c=>exploreFighterOption(c,"fight")).join("");
  const body=loading?'<p class="explore-modal-empty">Carregando HP, status e ações da Party…</p>':options?`<div class="explore-modal-list">${options}</div>`:'<p class="explore-modal-empty">Não há Pokémon disponível para lutar. Recupere a Party no Centro Pokémon.</p>';
  overlay.innerHTML=`<section class="explore-modal" role="dialog" aria-modal="true" aria-labelledby="EXP_FIGHT_TITLE"><header><h3 id="EXP_FIGHT_TITLE">⚔️ Escolha seu Pokémon</h3>${e.replacing?"":"<button class=\"b sec-b\" aria-label=\"Fechar\" onclick=\"exploreCloseModal()\">✕</button>"}</header><p class="explore-modal-hint">${e.replacing?"Seu Pokémon foi derrotado. Escolha outro para continuar o mesmo combate.":"Toque em um Pokémon saudável para iniciar a luta."}</p>${body}${e.replacing?"":"<footer><button class=\"b sec-b\" onclick=\"exploreCloseModal()\">Voltar</button></footer>"}</section>`;
  overlay.addEventListener("click",ev=>{if(ev.target===overlay&&!e.replacing)exploreCloseModal()});document.body.appendChild(overlay);
}
async function exploreStartBattleWith(uid){
  const s=exploreState(),e=s.encounter,c=exploreGetPokemonByUid(uid);if(!e||e.phase!=="choose"||!c||!exploreCanBattle(c))return toast("Escolha um Pokémon saudável, com ações e PP disponíveis.");
  s.activeUid=c.exploreUid;exploreCloseModal();await exploreStartBattle();
}
async function exploreStartBattle(){
  const s=exploreState(),e=s.encounter,c=exploreGetPokemonByUid(s.activeUid);if(!e||e.phase!=="choose")return;
  if(!c||!exploreCanBattle(c))return toast("Escolha um Pokémon saudável, com ações e PP disponíveis.");
  const replacing=!!e.replacing,data=await explorePokemonData(c.d);await exploreEnsurePokemon(c,data);
  if(!exploreCanBattle(c))return toast("Este Pokémon precisa ser recuperado no Centro Pokémon.");
  e.phase="battle";delete e.replacing;e.playerUid=c.exploreUid;
  if(replacing){e.playerStages={atk:0,def:0,spa:0,spd:0,speed:0,accuracy:0,evasion:0};exploreAppendLog(e,`🔁 ${N[c.d-1]} entrou para continuar o combate contra ${N[e.d-1]}!`)}
  else{e.wildActions=exploreFixedActions(e.types||EXP_CACHE.pokemon[String(exploreApiId(e.d))]?.types||[...(TYP[exploreApiId(e.d)-1]||"n")],e.wildActions);e.log=[`⚔️ ${N[c.d-1]} entrou na batalha contra ${N[e.d-1]}!`];e.playerStages={atk:0,def:0,spa:0,spd:0,speed:0,accuracy:0,evasion:0};e.wildStages={atk:0,def:0,spa:0,spd:0,speed:0,accuracy:0,evasion:0}}
  saveNow();renderExplore();
}
function exploreRunAway(){
  const s=exploreState(),e=s.encounter;if(!e||!["wild","choose","battle"].includes(e.phase))return;
  if(Math.random()<.5){
    const berry=["ba1","ba2","ba3","ba4"][exploreRandomInt(0,3)],qty=exploreRandomInt(1,10)*2;S.inv[berry]=(S.inv[berry]||0)+qty;s.events[e.area]={text:`🏃 Você fugiu e encontrou ${qty} ${IT[berry][0]}!`,at:Date.now(),kind:"run"};
  }else{
    const coins=exploreRandomInt(1,100)*2;S.co+=coins;s.events[e.area]={text:`🏃 Você fugiu e encontrou 🪙 ${coins} moeda${coins>1?"s":""}!`,at:Date.now(),kind:"run"};
  }
  exploreScheduleEventExpiry(e.area,s.events[e.area]);
  s.encounter=null;saveNow();renderHeader();renderExplore();
}
function exploreTypeEffect(moveType,defTypes){
  if(!moveType||!DUEL_TYPE_REL[moveType])return 1;let m=1;for(const t of defTypes||[]){const r=DUEL_TYPE_REL[moveType];if(r.none.includes(t))return 0;if(r.double.includes(t))m*=2;else if(r.half.includes(t))m*=.5}return m;
}
function exploreStageMultiplier(stage){const s=Math.max(-6,Math.min(6,+stage||0));return s>=0?(2+s)/2:2/(2-s)}
function exploreAccuracyMultiplier(stage){const s=Math.max(-6,Math.min(6,+stage||0));return s>=0?(3+s)/3:3/(3-s)}
function exploreBattleSide(e,who){
  if(who==="player"){const c=exploreGetPokemonByUid(e.playerUid);return c?{mon:c,level:+c.lv||1,hp:+c.battleHp||0,maxHp:+c.battleMaxHp||1,baseStats:exploreGetLocalStats(c.d),types:EXP_CACHE.pokemon[String(exploreApiId(c.d))]?.types||[...(TYP[exploreApiId(c.d)-1]||"n")],stages:e.playerStages||{},key:"player"}:null}
  return{mon:null,level:+e.lv||1,hp:+e.hp||0,maxHp:+e.maxHp||1,baseStats:(e.baseStats?Object.values(e.baseStats):exploreGetLocalStats(e.d)),types:e.types||[...(TYP[e.d-1]||"n")],stages:e.wildStages||{},key:"wild"};
}
function exploreReadStat(baseStats,key){
  if(!Array.isArray(baseStats))return 45;const idx={hp:0,attack:1,defense:2,spAttack:3,spDefense:4,speed:5}[key];return+baseStats[idx]||45;
}
function exploreGetEffectiveStat(side,key){
  if(!side)return 1;const base=side.baseStats,lookup={hp:"hp",attack:"attack",defense:"defense",spAttack:"spAttack",spDefense:"spDefense",speed:"speed"}[key];
  let value;if(side.mon){const api=EXP_CACHE.pokemon[String(exploreApiId(side.mon.d))];const stats=exploreCalcStats(api?.stats||Object.fromEntries(["hp","attack","defense","spAttack","spDefense","speed"].map((k,i)=>[k,exploreReadStat(base,k)])),side.level);value=stats[lookup]}
  else value=exploreCalcStats(side.baseStats,side.level)[lookup];
  const stageKey={attack:"atk",defense:"def",spAttack:"spa",spDefense:"spd",speed:"speed"}[key];let mult=stageKey?exploreStageMultiplier(side.stages[stageKey]):1;
  if(key==="speed"&&side.mon?.battleStatus==="paralysis")mult*=.5;return Math.max(1,Math.floor(value*mult));
}
function exploreApplyStage(e,who,stat,change){
  const side=who==="player"?e.playerStages:e.wildStages;if(!side)return;
  const key={attack:"atk",defense:"def", "special-attack":"spa","special-defense":"spd",speed:"speed",accuracy:"accuracy",evasion:"evasion"}[stat];if(!key)return;
  side[key]=Math.max(-6,Math.min(6,(+side[key]||0)+change));
}
function exploreMoveTarget(move,actor){return["user","users-field","user-and-allies","allies"].includes(move.target)?actor:(actor==="player"?"wild":"player")}
function exploreDamage(attacker,defender,move){
  if(!move.power||move.damageClass==="status")return{damage:0,effect:exploreTypeEffect(move.type,defender.types),critical:false,random:1};
  const physical=move.damageClass==="physical",defKey=physical?"defense":"spDefense";
  const attackStat=exploreGetEffectiveStat(attacker,"attack"),specialAttackStat=exploreGetEffectiveStat(attacker,"spAttack");
  let atk=Math.max(attackStat,specialAttackStat),def=exploreGetEffectiveStat(defender,defKey);
  if(attacker.mon?.battleStatus==="burn"&&physical)atk=Math.max(1,Math.floor(atk*.5));
  const eff=exploreTypeEffect(move.type,defender.types);if(eff===0)return{damage:0,effect:0,critical:false,random:1};
  const critical=Math.random()<1/24,random=exploreRandomInt(85,100)/100,level=attacker.level;
  const levelTerm=Math.floor(2*level/5)+2,base=Math.floor(Math.floor(levelTerm*move.power*atk/Math.max(1,def))/50)+2;
  const stab=(attacker.types||[]).includes(move.type)?1.5:1,damage=Math.max(1,Math.floor(base*stab*eff*(critical?1.5:1)*random));return{damage,effect:eff,critical,random};
}
function exploreAppendLog(e,msg){if(!Array.isArray(e.log))e.log=[];e.log.push(msg);if(e.log.length>30)e.log=e.log.slice(-30)}
function exploreSetHp(e,who,value){if(who==="player"){const c=exploreGetPokemonByUid(e.playerUid);if(c){c.battleHp=Math.max(0,Math.min(c.battleMaxHp||1,value));if(c.battleHp<=0)c.battleFainted=1}}
  else e.hp=Math.max(0,Math.min(e.maxHp||1,value));}
function exploreApplyAilment(e,who,ailment){
  const c=who==="player"?exploreGetPokemonByUid(e.playerUid):null;
  if(who==="player"){if(c&&!c.battleStatus)c.battleStatus=ailment}
  else if(!e.wildStatus)e.wildStatus=ailment;
}
function exploreSideStatus(e,who){const c=who==="player"?exploreGetPokemonByUid(e.playerUid):null;return c?.battleStatus||(who==="wild"?e.wildStatus:"")||""}
function exploreApplyResidual(e){
  ["player","wild"].forEach(who=>{
    const status=exploreSideStatus(e,who);if(status!=="burn"&&status!=="poison"&&status!=="bad-poison")return;
    const side=exploreBattleSide(e,who),damage=Math.max(1,Math.floor(side.maxHp/(status==="burn"?16:8)));exploreSetHp(e,who,side.hp-damage);exploreAppendLog(e,`${who==="player"?"Seu ":"O "}${N[exploreActorMon(e,who).d-1]||"Pokémon"} sofreu ${damage} de dano por ${status==="burn"?"queimadura":"veneno"}.`);
  });
}
function exploreActionName(action){return action?.name||"Ação"}
function exploreActorMon(e,who){return who==="player"?exploreGetPokemonByUid(e.playerUid):{d:e.d,lv:e.lv,s:0}}
function exploreDoAttack(e,actor,action){
  const attacker=exploreBattleSide(e,actor),targetWho=actor==="player"?"wild":"player",defender=exploreBattleSide(e,targetWho);if(!attacker||!defender||attacker.hp<=0)return;
  const mon=exploreActorMon(e,actor),target=exploreActorMon(e,targetWho),types=attacker.types||["n"],type=action.type||"n",move={...action,damageClass:"physical",target:"selected-pokemon"};
  const actorName=N[mon.d-1]||"Pokémon",targetName=N[target.d-1]||"Pokémon",actionText=action.id==="standard"?"Ataque Padrão":action.id==="medium"?`Ataque Médio (${exploreTypeLabel(type)})`:action.id==="powerful"?`Ataque Poderoso (${exploreTypeLabel(type)})`:action.name;
  if(exploreSideStatus(e,actor)==="paralysis"&&Math.random()<.25){exploreAppendLog(e,`${actorName} tentou usar ${actionText}, mas a paralisia impediu a ação.`);return}
  const result=exploreDamage(attacker,defender,move);if(result.effect===0){exploreAppendLog(e,`${actorName} usou ${actionText}, mas não afetou ${targetName}.`);return}
  const guardKey=targetWho==="player"?"guardPlayer":"guardWild",guarded=!!e[guardKey];let damage=result.damage;if(guarded){damage=Math.max(1,Math.floor(damage*.5));delete e[guardKey]}
  const before=defender.hp;exploreSetHp(e,targetWho,before-damage);const dealt=Math.max(0,before-exploreBattleSide(e,targetWho).hp),effect=result.effect>1?"super efetivo":result.effect<1?"não muito efetivo":"efetivo";
  let line=`${actor==="player"?"Seu ":"O "}${actorName} usou ${actionText}; ${targetName} sofreu ${dealt} de dano (${effect})`;if(guarded)line+=" (dano reduzido em 50% por Recuar)";if(result.critical)line+=" — acerto crítico!";line+=".";exploreAppendLog(e,line);
}
function exploreUseRetreat(e,actor){
  const side=exploreBattleSide(e,actor);if(!side)return;const healed=Math.max(1,Math.floor(side.maxHp*.2)),name=N[exploreActorMon(e,actor).d-1]||"Pokémon";
  if(actor==="player"){const c=side.mon;c.battleHp=Math.min(side.maxHp,side.hp+healed);e.guardPlayer=true;exploreAppendLog(e,`Seu ${name} usou Recuar: recuperou ${c.battleHp-side.hp} HP e reduzirá em 50% o próximo dano recebido.`)}
  else{e.hp=Math.min(side.maxHp,side.hp+healed);e.guardWild=true;exploreAppendLog(e,`${name} usou Recuar e recuperou ${e.hp-side.hp} HP.`)}
}
function exploreResolveOutcome(e){
  const s=exploreState(),player=exploreGetPokemonByUid(e.playerUid);if(!player)return;
  if(e.hp<=0){const rewardMultiplier=Number(e.rewardMultiplier)||EXP_DIFFICULTIES[e.difficulty]?.reward||.5,currentXp=Math.max(1,Math.floor((+e.baseExp||50)*(+e.lv||1)/7)),previousAward=Math.max(1,Math.floor(currentXp*.25)),battleXp=Math.max(1,Math.floor(previousAward*25*rewardMultiplier*.6)),bonus=player.it&&IT[player.it]&&IT[player.it][2]==="bx"?Math.max(0,+IT[player.it][3]||0):0,xp=Math.max(1,Math.floor(battleXp*(1+bonus/100)*exploreBattleBoostMult())),gained=gain(player,xp);gainTrainerXp(Math.max(1,Math.floor(battleXp/8)));const loot=exploreVictoryLoot(),victoryText=`Vitória! ${N[player.d-1]} ganhou ${xp} XP!\n+${loot.coins} 🪙 Moedas\n+${loot.berryQty} [[berry:${loot.berry}]] ${IT[loot.berry][0]}\n+${loot.sugar} 🧊 Cubos de Açúcar`;exploreAppendLog(e,victoryText);s.events[e.area]={text:victoryText,at:Date.now(),kind:"win"};s.encounter=null;return}
  if(player.battleHp<=0){player.battleFainted=1;const reserves=explorePartyMons().filter(c=>c.exploreUid!==player.exploreUid&&exploreCanBattle(c));if(reserves.length){e.phase="choose";e.replacing=1;s.activeUid="";exploreAppendLog(e,`${N[player.d-1]} foi derrotado! Escolha outro Pokémon para continuar.`);return}const wild=N[e.d-1]||"O Pokémon selvagem";s.events[e.area]={text:"Você foi derrotado!",detail:`${wild} escapou e sumiu no horizonte!`,at:Date.now(),kind:"loss"};exploreAppendLog(e,`Você foi derrotado! ${wild} escapou e sumiu no horizonte!`);s.encounter=null;return}
  if(exploreNeedRecovery(player)){exploreAppendLog(e,`${N[player.d-1]} não pode continuar; o Pokémon selvagem fugiu.`);s.events[e.area]={text:`${N[player.d-1]} não pôde continuar. O selvagem fugiu.`,at:Date.now(),kind:"loss"};s.encounter=null;return}
}
function exploreWildTurn(e){
  if(!e||e.phase!=="battle"||e.hp<=0)return;const actions=e.wildActions||exploreFixedActions(e.types,[]),available=[0,2,3].map(i=>actions[i]).filter(a=>a&&a.pp>0);const action=available.length?available[exploreRandomInt(0,available.length-1)]:actions[1];if(!action)return;
  action.pp=Math.max(0,action.pp-1);if(action.kind==="retreat")exploreUseRetreat(e,"wild");else exploreDoAttack(e,"wild",action);exploreApplyResidual(e);exploreResolveOutcome(e);
}
async function exploreUseMove(slot){
  const s=exploreState(),e=s.encounter;if(!e||e.phase!=="battle")return;const player=exploreGetPokemonByUid(e.playerUid),action=player?.battleActions?.[slot];if(!player||!action||action.pp<=0||exploreNeedRecovery(player))return toast("Esta ação não tem PP disponível ou o Pokémon precisa ser recuperado.");
  action.pp=Math.max(0,action.pp-1);const wildActions=e.wildActions||exploreFixedActions(e.types,[]),available=[0,2,3].map(i=>wildActions[i]).filter(a=>a&&a.pp>0),wildAction=available.length?available[exploreRandomInt(0,available.length-1)]:wildActions[1];if(wildAction)wildAction.pp=Math.max(0,wildAction.pp-1);
  if(action.kind==="retreat")exploreUseRetreat(e,"player");
  const pSide=exploreBattleSide(e,"player"),wSide=exploreBattleSide(e,"wild"),pSpeed=exploreGetEffectiveStat(pSide,"speed"),wSpeed=exploreGetEffectiveStat(wSide,"speed"),order=pSpeed>wSpeed?["player","wild"]:pSpeed<wSpeed?["wild","player"]:(Math.random()<.5?["player","wild"]:["wild","player"]);
  for(const who of order){if(exploreBattleSide(e,"player").hp<=0||exploreBattleSide(e,"wild").hp<=0)break;if(who==="player"){if(action.kind!=="retreat")exploreDoAttack(e,"player",action)}else if(wildAction){if(wildAction.kind==="retreat")exploreUseRetreat(e,"wild");else exploreDoAttack(e,"wild",wildAction)}}
  exploreApplyResidual(e);exploreResolveOutcome(e);if(s.encounter)exploreAppendLog(e,"O que você fará agora?");saveNow();renderHeader();renderExplore();
}
function exploreCloseModal(){document.getElementById("EXP_MASTER_MODAL")?.remove()}
function exploreOpenShop(){
  exploreCloseModal();const items=itemTypeTierSort(Object.keys(IT).filter(id=>(IT[id]?.[2]==="potion"||IT[id]?.[2]==="ball")&&+IT[id]?.[1]>0));
  const overlay=document.createElement("div");overlay.id="EXP_MASTER_MODAL";overlay.className="explore-modal-backdrop";overlay.setAttribute("role","presentation");
  const rows=items.map(id=>{const item=IT[id],effect=EXP_BATTLE_POTIONS[id],detail=effect?`${effect.label} · 40% de desconto`:`Multiplicador de captura ×${item[3]}`,price=exploreBattleItemPrice(id),sprite=ITEM_SPRITE_BY_ID[id];return`<div class="explore-shop-option"><img class="explore-item-sprite" src="assets/items/${sprite}.png" alt="" loading="lazy"><div><b>${exploreEscape(item[0])}</b><small>${exploreEscape(detail)} · possui ${S.inv[id]||0}</small></div><button type="button" class="b ok-b" ${S.co<price?"disabled":""} onclick="event.stopPropagation();explorePurchaseBattleItem('${exploreEscape(id)}')">Comprar · 🪙 ${price.toLocaleString("pt-BR")}</button></div>`}).join("");
  overlay.innerHTML=`<section class="explore-modal explore-shop-modal" role="dialog" aria-modal="true" aria-labelledby="EXP_MODAL_TITLE"><header><h3 id="EXP_MODAL_TITLE">🏪 Loja de itens de combate</h3><button type="button" class="b sec-b" aria-label="Fechar" onclick="exploreCloseModal()">✕</button></header><p class="explore-modal-hint">Poções para recuperar HP e Pokébolas para capturar Pokémon selvagens.</p><div class="explore-shop-list">${rows||'<p class="explore-modal-empty">Nenhum item de combate está disponível para compra.</p>'}</div><footer><button type="button" class="b sec-b" onclick="exploreCloseModal()">Voltar</button></footer></section>`;
  overlay.addEventListener("click",ev=>{if(ev.target===overlay)exploreCloseModal()});document.body.appendChild(overlay);
}
function explorePurchaseBattleItem(id){
  const item=IT[id],price=exploreBattleItemPrice(id);if(!item||!( ["potion","ball"].includes(item[2]))||price<=0)return;
  if(S.co<price)return toast("Moedas insuficientes para comprar este item.");
  S.co-=price;S.st.sp=(S.st.sp||0)+price;S.inv[id]=(S.inv[id]||0)+1;toast(`Comprou ${item[0]} por 🪙 ${price}.`);render();exploreCloseModal();exploreOpenShop();
}
function exploreOpenMasterModal(kind){
  const s=exploreState(),e=s.encounter,c=e&&exploreGetPokemonByUid(e.playerUid);if(!e||e.phase!=="battle"||!c)return;
  exploreCloseModal();const overlay=document.createElement("div");overlay.id="EXP_MASTER_MODAL";overlay.className="explore-modal-backdrop";overlay.setAttribute("role","presentation");
  let title="",body="";
  if(kind==="item"){
    title="🧪 Poções de combate";const items=Object.keys(EXP_BATTLE_POTIONS).filter(id=>IT[id]&&(S.inv[id]||0)>0);
    body=items.length?`<div class="explore-modal-list">${items.map(id=>{const effect=EXP_BATTLE_POTIONS[id];return`<button class="explore-modal-option" onclick="event.stopPropagation();exploreUseBattleItem('${id}')"><b>${exploreEscape(IT[id][0])} ×${S.inv[id]}</b><small>${exploreEscape(effect.label)}</small></button>`}).join("")}</div>`:'<p class="explore-modal-empty">Você não tem Poções disponíveis no inventário.</p>';
  }else if(kind==="ball"){
    title="🔴 Escolher Pokébola";const balls=Object.keys(IT).filter(id=>IT[id]?.[2]==="ball"&&(S.inv[id]||0)>0);
    body=balls.length?`<div class="explore-modal-list">${balls.map(id=>`<button class="explore-modal-option" onclick="event.stopPropagation();exploreThrowBall('${id}')"><b>${exploreEscape(IT[id][0])} ×${S.inv[id]}</b><small>Multiplicador de captura ×${IT[id][3]} · chance estimada ${Math.round(exploreCatchChance(e,id)*100)}%</small></button>`).join("")}</div>`:'<p class="explore-modal-empty">Você não tem Pokébolas disponíveis.</p>';
  }else if(kind==="switch"){
    title="🔁 Trocar Pokémon";const mons=explorePartyMons().filter(m=>m.exploreUid!==c.exploreUid&&exploreCanBattle(m));
    body=mons.length?`<div class="explore-modal-list">${mons.map(m=>exploreFighterOption(m,"switch")).join("")}</div>`:'<p class="explore-modal-empty">Não há outro Pokémon saudável e disponível na Party.</p>';
  }else return;
  overlay.innerHTML=`<section class="explore-modal" role="dialog" aria-modal="true" aria-labelledby="EXP_MODAL_TITLE"><header><h3 id="EXP_MODAL_TITLE">${title}</h3><button class="b sec-b" aria-label="Fechar" onclick="exploreCloseModal()">✕</button></header>${body}<footer><button class="b sec-b" onclick="exploreCloseModal()">Voltar</button></footer></section>`;
  overlay.addEventListener("click",ev=>{if(ev.target===overlay)exploreCloseModal()});document.body.appendChild(overlay);
}
function exploreUseBattleItem(id){
  const s=exploreState(),e=s.encounter,c=e&&exploreGetPokemonByUid(e.playerUid),effect=EXP_BATTLE_POTIONS[id];
  if(!c||!effect||IT[id]?.[2]!=="potion"||!(S.inv[id]>0))return;
  if(exploreNeedRecovery(c))return toast("Este Pokémon precisa ser recuperado no Centro Pokémon antes de usar itens de combate.");
  if(c.battleHp>=c.battleMaxHp)return toast("O HP do Pokémon já está cheio.");
  const healed=effect.fullHeal?c.battleMaxHp-c.battleHp:Math.min(effect.healFlat,c.battleMaxHp-c.battleHp);
  c.battleHp+=healed;exploreAppendLog(e,`Você usou ${IT[id][0]}; seu ${N[c.d-1]} recuperou ${healed} HP.`);
  S.inv[id]--;exploreCloseModal();exploreWildTurn(e);if(s.encounter)exploreAppendLog(e,"O que você fará agora?");saveNow();renderHeader();renderExplore();
}
function exploreSwitchPokemon(uid){
  const s=exploreState(),e=s.encounter,old=e&&exploreGetPokemonByUid(e.playerUid),next=exploreGetPokemonByUid(uid);if(!e||e.phase!=="battle"||!old||!next||exploreNeedRecovery(next))return toast("Escolha outro Pokémon saudável.");
  e.playerUid=next.exploreUid;s.activeUid=next.exploreUid;e.playerStages={atk:0,def:0,spa:0,spd:0,speed:0,accuracy:0,evasion:0};exploreAppendLog(e,`Você trocou ${N[old.d-1]} por ${N[next.d-1]}.`);exploreCloseModal();exploreWildTurn(e);if(s.encounter)exploreAppendLog(e,"O que você fará agora?");saveNow();renderExplore();
}
function exploreCatchChance(e,ball){
  const max=Math.max(1,+e.maxHp||1),hp=Math.max(1,+e.hp||1),rate=Math.max(1,+e.catchRate||255),bonus=Math.max(.1,+IT[ball]?.[3]||1);
  const a=((3*max-2*hp)*rate*bonus)/(3*max);return Math.max(0,Math.min(1,a/255));
}
async function exploreThrowBall(ball){
  const s=exploreState(),e=s.encounter;if(!e||e.phase!=="battle")return;
  if(!ball||IT[ball]?.[2]!=="ball"||!(S.inv[ball]>0))return toast("Você não tem essa Pokébola disponível.");
  const c=exploreGetPokemonByUid(e.playerUid);if(!c)return;
  if(S.party.length>=6&&!boxHasRoom())return toast("Party e Box estão cheias; libere espaço antes de capturar.");
  S.inv[ball]--;const chance=exploreCatchChance(e,ball),success=Math.random()<chance;
  if(success){const mon={t:"mon",d:e.d,r:e.r,lv:e.lv,xp:0,it:0,s:0,fey:0,g:typeof rollGender==="function"?rollGender(e.d):0,battleHp:e.hp,battleMaxHp:e.maxHp,battleActions:(e.wildActions||exploreFixedActions(e.types,[])).map(a=>({...a}))};
    deliverToPartyOrBox(mon);s.events[e.area]={text:`🎉 Capturou ${N[e.d-1]} Nv ${e.lv}!`,detail:`${Math.round(chance*100)}% de chance estimada com ${IT[ball][0]}.`,at:Date.now(),kind:"catch"};s.encounter=null;toast(`${N[mon.d-1]} foi adicionado à ${S.party.length<=6?"Party ou Box":"Box"}!`)
  }else{exploreAppendLog(e,`A ${IT[ball][0]} escapou! Chance estimada: ${Math.round(chance*100)}%.`);s.events[e.area]={text:`${N[e.d-1]} escapou da ${IT[ball][0]}!`,detail:`Chance estimada: ${Math.round(chance*100)}%.`,at:Date.now(),kind:"catch-fail"};
    exploreWildTurn(e)
  }exploreCloseModal();
  saveNow();renderHeader();renderExplore();
}
exploreSetupMap();
