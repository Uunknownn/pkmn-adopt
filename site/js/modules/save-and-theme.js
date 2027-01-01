// @part Estado global S, migração do save, XP do treinador, save(), tema

const RN=["Comum","Incomum","Raro","Épico","Lendário","Mega","Starter"],RC=["var(--r0)","var(--r1)","var(--r2)","var(--r3)","var(--r4)","var(--r5)","var(--r6)"],NEED=[12,32,48,64,128,128,64];
let S;try{S=JSON.parse(localStorage.getItem("pkchoc-beta"))}catch(e){try{const raw=localStorage.getItem("pkchoc-beta");if(raw)localStorage.setItem("pkchoc-beta-unreadable-backup",raw)}catch(_){}}
const IS_NEW_SAVE=(!S||!Array.isArray(S.party));
if(IS_NEW_SAVE)S={party:[],box:[],lab:[],lt:0,co:500,starterPending:1,
  ci:{gift_start:["Presente",0,"gift",1,1,1]},gifts:{gift_start:{co:5000,items:[{id:"ba1",qty:500},{id:"bs9",qty:5}]}},inv:{gift_start:1}};
/* Atualiza o presente padrão apenas quando ele ainda está intacto/não aberto. */
if(!IS_NEW_SAVE&&S.inv&&S.inv.gift_start>0&&S.gifts&&S.gifts.gift_start&&Array.isArray(S.gifts.gift_start.items)){
  const starterBerry=S.gifts.gift_start.items.find(x=>x&&x.id==="ba1");
  if(starterBerry&&Number(starterBerry.qty)===100)starterBerry.qty=500;
  if(starterBerry&&!S.gifts.gift_start.items.some(x=>x&&x.id==="bs9"))S.gifts.gift_start.items.push({id:"bs9",qty:5});
  S.gifts.gift_start.co=Math.max(Number(S.gifts.gift_start.co)||0,5000);// v2.62: +5000 moedas no Presente inicial intacto
}
(function migrateLegacyAshCap(){
  const seen=new Set();
  const visit=v=>{if(!v||typeof v!=="object"||seen.has(v))return;seen.add(v);
    if(v.d===25&&(v.specialForm==="ash-cap-pikachu"||v.ashCapPikachu)){v.d=SPECIAL_PIKACHU_ID;delete v.specialForm;delete v.ashCapPikachu;if(typeof v.r==="number")v.r=R(v.d);if(v.t==="egg")v.need=NEED[v.r]||v.need}
    Object.values(v).forEach(visit);
  };
  visit(S);
})();
S.party=S.party.filter(c=>c&&typeof c==="object"&&(c.t==="egg"||c.t==="mon"));
S.co=(typeof S.co==="number"&&!isNaN(S.co))?S.co:(IS_NEW_SAVE?500:0);S.ex=S.ex||[];S.inv=S.inv||{};S.garden=S.garden&&typeof S.garden==="object"?S.garden:{jarCount:1,jars:[],lastTick:Date.now()};S.xs=S.xs||[];S.eq=S.eq||[0];
S.eq.splice(1).forEach(id=>{if(id)S.inv[id]=(S.inv[id]||0)+1});
S.st=Object.assign({w:0,sp:0,dn:0,dm:0,egAdopted:0,trades:0},S.st||{});
S.tr=S.tr||[];S.thm=S.thm||{skin:"auto",ac:"",bg:"",card:""};S.thm.layout=S.thm.layout==="minimal"?"minimal":"default";S.thm.radius=S.thm.radius==="square"?"square":"rounded";
// Remoção dos equipamentos de troca exclusivos de dungeon (dg_w1–dg_w6): limpa inventário e Pokémon que os usavam
(function(){const rm=k=>typeof k==="string"&&/^dg_w[1-6]$/.test(k);
  Object.keys(S.inv).forEach(k=>{if(rm(k))delete S.inv[k]});
  S.eq=S.eq.map(k=>rm(k)?0:k);
  const fix=c=>{if(!c)return;if(rm(c.it))c.it=0;if(c.t==="mon"&&isMega(c.d))c.r=4};
  S.party.forEach(fix);(S.box||[]).forEach(fix);S.ex.forEach(e=>(e.ms||[]).forEach(fix));
  (S.tr||[]).forEach(t=>fix(t&&t.mon));
  if(S.br&&S.br.slot&&typeof S.br.slot==="object"){fix(S.br.slot.mon);fix(S.br.slot.partner)}
})();
(function(){let f=0;const all=[...S.party,...(S.box||[])];
  all.forEach(c=>{if(c&&c.st){c.mn=1;delete c.st}});
  all.forEach(c=>{if(c&&c.mn){if(f)delete c.mn;else f=1}});
})();
["e1","e2","dg_e1","dg_e2"].forEach(k=>{delete S.inv[k]});S.xs=[];
S.cc=Math.max(0,Math.floor(S.cc||0));
S.duelCollection=Array.isArray(S.duelCollection)?S.duelCollection:[];S.duelDeck=Array.isArray(S.duelDeck)?S.duelDeck:[];S.duelWins=S.duelWins||{};S.duelBadges=S.duelBadges||{};S.triadCoins=Math.max(0,Math.floor(Number(S.triadCoins)||0));S.duelNextId=Math.max(0,Math.floor(Number(S.duelNextId)||0));S.duelView=["opponents","deck","shop"].includes(S.duelView)?S.duelView:"opponents";S.duelRegion=S.duelRegion||"kanto";if(S.duelPredictions===undefined)S.duelPredictions=true;
let RARITY_MIGRATED=false;
(function(){
  if(!S.rarityV2){
    const convert=c=>{if(!c||!Number.isFinite(Number(c.r)))return;const old=Number(c.r);if(isMega(c.d))c.r=5;else if(isSpecial(c.d))c.r=R(c.d);else if(LGf(baseDex(c.d)))c.r=4;else if(c.d===132)c.r=3;else if(old===0)c.r=R(c.d);else c.r=Math.min(4,old+1)};
    [...(S.lab||[]),...S.party,...(S.box||[]),...((S.br&&S.br.eggs)||[])].forEach(convert);
    (S.ex||[]).forEach(e=>(e.ms||[]).forEach(convert));
    (S.tr||[]).forEach(t=>convert(t&&t.mon));
    if(S.br&&S.br.slot){convert(S.br.slot.mon);convert(S.br.slot.partner)}
    S.rarityV2=1;RARITY_MIGRATED=true;
  }
  if(!S.rarityV3){
    const starters=new Set([1,4,7,25,152,155,158,172,175,179,252,255,258,280,387,390,393,403,495,498,501,607,650,653,656,679,SPECIAL_PIKACHU_ID]);
    const fixRarity=c=>{if(!c)return;const base=rarityBase(c.d);
      if(isMega(c.d))c.r=5;else if(isSpecial(c.d))c.r=R(c.d);else if(LGf(base))c.r=4;else if(c.d===132)c.r=3;else if(FORCE_COMMON_BASES.has(base))c.r=0;else if(FORCE_RARE_BASES.has(base))c.r=2;else if(c.mn&&starters.has(c.d))c.r=6;// v2.62: ovos starter mantem raridade Starter
      if(c.t==="egg"&&NEED[c.r]!=null)c.need=NEED[c.r];
    };
    [...(S.lab||[]),...S.party,...(S.box||[]),...((S.br&&S.br.eggs)||[])].forEach(fixRarity);
    (S.ex||[]).forEach(e=>(e.ms||[]).forEach(fixRarity));(S.tr||[]).forEach(t=>fixRarity(t&&t.mon));
    if(S.br&&S.br.slot){fixRarity(S.br.slot.mon);fixRarity(S.br.slot.partner)}
    S.rarityV3=1;RARITY_MIGRATED=true;
  }
  const fixEgg=e=>{if(e&&e.t==="egg"){const base=baseDex(e.d);if(!isMega(e.d)&&LGf(base))e.r=4;if(base===132)e.r=3;if(NEED[e.r]!=null)e.need=NEED[e.r]}};
  [...(S.lab||[]),...S.party,...(S.box||[]),...((S.br&&S.br.eggs)||[])].forEach(fixEgg);
})();
(function(){
  const epicDitto=c=>{if(c&&c.d===132){c.r=3;if(c.t==="egg")c.need=NEED[3]}};
  [...(S.lab||[]),...(S.party||[]),...(S.box||[]),...((S.br&&S.br.eggs)||[])].forEach(epicDitto);
  (S.ex||[]).forEach(e=>(e.ms||[]).forEach(epicDitto));
  (S.tr||[]).forEach(t=>epicDitto(t&&t.mon));
  if(S.br&&S.br.slot){epicDitto(S.br.slot.mon);epicDitto(S.br.slot.partner)}
})();
S.labCap=Math.min(6,Math.max(3,S.labCap||3));
S.enMaxBonus=S.enMaxBonus||0;S.enMaxExp=S.enMaxExp||0;
if(S.enMaxExp<=Date.now()){S.enMaxBonus=0;S.enMaxExp=0}
function maxEnergy(){
  if(S.enMaxExp&&S.enMaxExp<=Date.now()){S.enMaxBonus=0;S.enMaxExp=0}
  return 100+(S.enMaxBonus||0);
}
S.box=Array.isArray(S.box)?S.box:[];
S.boxCap=Math.max(100,Math.floor(Number(S.boxCap)||100),S.box.length);
if(typeof S.en!=="number"||isNaN(S.en))S.en=maxEnergy();
S.en=Math.max(0,Math.min(maxEnergy(),Math.floor(S.en)));
S.inn=S.inn&&typeof S.inn==="object"?S.inn:{};
S.inn.windowStart=Math.max(0,Math.floor(Number(S.inn.windowStart)||0));
S.inn.uses=Math.max(0,Math.floor(Number(S.inn.uses)||0));
if(S.inn.challenge){
  const q=S.inn.challenge;
  if(typeof q.sequence!=="string"||! /^[A-Z]{10}$/.test(q.sequence)){
    const legacy=Array.isArray(q.codes)&&q.codes.length===5&&q.codes.every(x=>/^\d{7}$/.test(String(x)));
    if(legacy)S.inn.challenge={sequence:Array.from({length:10},()=>String.fromCharCode(65+Math.floor(Math.random()*26))).join(""),typed:"",startedAt:Date.now(),deadline:Date.now()+15000,paid:Math.max(0,Number(q.paid)||0)};
    else S.inn.challenge=null;
  }else{
    q.typed=typeof q.typed==="string"&&/^[A-Z]{0,10}$/.test(q.typed)?q.typed:"";
    q.startedAt=Number(q.startedAt)||Date.now();q.paid=Math.max(0,Number(q.paid)||0);
    q.deadline=Math.max(Number(q.deadline)||Date.now()+15000,q.startedAt+15000);
  }
}
if(S.inn.challenge&&!Array.isArray(S.inn.challenge.targets)){S.inn.challenge=null}
let VARIANT_MIGRATED=false;
(function normalizeShinyGalaxy(){
  const seen=new WeakSet();
  const visit=v=>{if(!v||typeof v!=="object"||seen.has(v))return;seen.add(v);if(v.t==="mon"&&v.fey&&v.s){v.s=0;VARIANT_MIGRATED=true}Object.values(v).forEach(visit)};
  visit(S);
})();


// --- NÍVEL DO TREINADOR (Curva acentuada: +1 XP/interação a cada 10 níveis) ---
S.tlv=Math.max(1,Math.floor(S.tlv||1));
S.txp=Math.max(0,Math.floor(S.txp||0));
S.inn=S.inn||{};
const STARTER_DEX=new Set([1,4,7,25,152,155,158,172,175,179,252,255,258,280,387,390,393,403,495,498,501,607,650,653,656,679,SPECIAL_PIKACHU_ID]);
(function(){
 const fix=e=>{if(e&&e.t==="egg"&&e.mn&&STARTER_DEX.has(e.d)){e.r=R(e.d);e.need=NEED[e.r]}};
 [...(S.lab||[]),...(S.party||[]),...(S.box||[]),...((S.br&&S.br.eggs)||[])].forEach(fix);
 [...(S.party||[]),...(S.box||[])].forEach(c=>{if(c&&c.t==="mon"&&c.mn&&STARTER_DEX.has(c.d))c.r=R(c.d)});
})();
const trainerXn=lv=>Math.floor(140+Math.pow(lv,3)*7+Math.pow(lv,2)*28+lv*1);
const trainerLevelBonus=()=>Math.max(1,S.tlv||1);
function trainerXpBoostActive(){
  return !!(S.txpBoostExp && S.txpBoostExp > Date.now());
}
function gainTrainerXp(amt){
  if(!amt||amt<=0)return;
  if(trainerXpBoostActive())amt=amt*2;
  S.tlv=S.tlv||1;S.txp=(S.txp||0)+amt;
  let leveled=false;
  while(S.txp>=trainerXn(S.tlv)){S.txp-=trainerXn(S.tlv);S.tlv++;leveled=true}
  if(leveled){
    toast(`🏅 Treinador subiu para o Nv ${S.tlv}! (XP base por treino: ${trainerLevelBonus()})`);
  }
}



// Save assíncrono com debounce para zero travamentos em ações rápidas
// v1.90: o rodapé reflete o estado REAL do save: só mostra "salvo" depois de gravar e conferir no localStorage;
// falhas (espaço cheio/armazenamento bloqueado) e conflito entre abas/janelas agora são avisados em vez de silenciados.
const SAVE_KEY="pkchoc-beta",SAVE_TOKEN_KEY="pkchoc-beta-writer",SAVE_TAB_ID=Math.random().toString(36).slice(2)+Date.now().toString(36);
let _saveT=0,_dirty=0;
let RESETTING=false,_saveBytes=0;
let _saveN=0,_saveState="ok",_saveErr="",_lastOk=(S&&Number(S.ls))||0,_knownLs=(S&&Number(S.ls))||0;
const fmtBRT=ts=>{const d=new Date(ts-3*3600000),p=n=>String(n).padStart(2,"0");return`${p(d.getUTCDate())}/${p(d.getUTCMonth()+1)}/${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())}`};
function saveReadToken(){try{return JSON.parse(localStorage.getItem(SAVE_TOKEN_KEY))}catch(e){return null}}
// outra aba/janela gravou o save depois do último ponto que ESTA aba conhece?
function saveForeignWrite(){const k=saveReadToken();return !!k&&k.tab!==SAVE_TAB_ID&&Number(k.ls)>_knownLs}
function saveErrorText(e){
  const name=e&&e.name||"",msg=e&&e.message||"";
  if(name==="QuotaExceededError"||name==="NS_ERROR_DOM_QUOTA_REACHED"||(e&&(e.code===22||e.code===1014)))return"espaço de armazenamento do navegador cheio";
  if(name==="SecurityError")return"o navegador bloqueou o armazenamento (modo privado ou cookies/dados do site desativados)";
  if(msg==="verificacao")return"o navegador não confirmou a gravação";
  return msg||"erro desconhecido";
}
function updateSaveInfo(str){
  const el=document.getElementById("SAVE_INFO");if(!el)return;
  el.style.whiteSpace="pre-line";
  if(str)try{_saveBytes=new TextEncoder().encode(str).length}catch(e){_saveBytes=str.length}
  const ago=_lastOk?Math.max(0,Math.floor((Date.now()-_lastOk)/1000)):null,
    when=_lastOk?`${fmtBRT(_lastOk)} (${ago} ${ago===1?"segundo":"segundos"} atrás)`:"nenhum ainda",
    size=_saveBytes?`\n~${(_saveBytes/1024).toFixed(1).replace(".",",")} KB`:"";
  if(_saveState==="conflict"){
    el.style.color="#dc2626";
    el.innerHTML=`⚠ Conflito de save: outra aba/janela salvou depois desta, então esta aba parou de salvar para não apagar progresso. Último salvamento desta aba: ${when}. <a href="#" onclick="saveReloadFromOther();return false" style="color:inherit;text-decoration:underline">Recarregar com o save mais recente</a> · <a href="#" onclick="saveForceOverwrite();return false" style="color:inherit;text-decoration:underline">Salvar esta aba mesmo assim</a>`;
    return;
  }
  if(_saveState==="error"){
    el.style.color="#dc2626";
    el.textContent=`⚠ NÃO SALVO: falha ao gravar (${_saveErr}). Último salvamento confirmado: ${when}. O progresso feito depois disso pode ser perdido ao reiniciar.`;
    return;
  }
  const stale=ago!==null&&ago>15;
  el.style.color=stale?"#d97706":"var(--mut)";
  el.textContent=`${_saveT?"⏳ Salvando…":stale?"⚠ Sem salvar há "+ago+"s":"✅ Salvo"} · Último salvamento confirmado: ${when}${size}`;
}
function saveWriteStorage(str,verify){
  try{localStorage.setItem(SAVE_KEY,str)}
  catch(e){
    // libera o cache regenerável da PokéAPI e tenta de novo
    try{localStorage.removeItem("pkchoc-beta-pokeapi-v1");localStorage.removeItem("pkchoc-beta-sprcolors")}catch(_){}
    localStorage.setItem(SAVE_KEY,str);
  }
  if(!verify)return;
  const back=localStorage.getItem(SAVE_KEY);
  if(!back||back.length!==str.length)throw new Error("verificacao");
}
function writeSave(){
  if(RESETTING)return;
  if(_saveState==="conflict")return;
  if(saveForeignWrite()){_saveState="conflict";updateSaveInfo();return}
  const prevLs=S.ls;
  try{
    S.ls=Date.now();const str=JSON.stringify(S);
    const full=_saveState!=="ok"||(_saveN++%10===0);saveWriteStorage(str,full);
    _knownLs=_lastOk=S.ls;_saveState="ok";_saveErr="";_dirty=0;
    try{localStorage.setItem(SAVE_TOKEN_KEY,JSON.stringify({tab:SAVE_TAB_ID,ls:S.ls}))}catch(_){}
    updateSaveInfo(full?str:undefined);
  }catch(e){
    S.ls=prevLs;_saveState="error";_saveErr=saveErrorText(e);updateSaveInfo();
  }
}
function saveReloadFromOther(){RESETTING=true;if(_saveT){clearTimeout(_saveT);_saveT=0}location.reload()}
function saveForceOverwrite(){const k=saveReadToken();_knownLs=Math.max(_knownLs,k?Number(k.ls)||0:0);_saveState="ok";saveNow()}
window.addEventListener("storage",e=>{if(e.key===SAVE_TOKEN_KEY&&_saveState!=="conflict"&&saveForeignWrite()){_saveState="conflict";updateSaveInfo()}});
function save(){if(RESETTING)return;_dirty=1;if(_saveT)return;_saveT=setTimeout(()=>{_saveT=0;writeSave()},300)}
setInterval(()=>updateSaveInfo(),1000);
function saveNow(){if(RESETTING)return;if(_saveT){clearTimeout(_saveT);_saveT=0}writeSave()}
if(RARITY_MIGRATED||VARIANT_MIGRATED)saveNow();
setInterval(()=>{if(S&&Array.isArray(S.party))saveNow()},3000);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")saveNow();else updateSaveInfo()});
window.addEventListener("pagehide",saveNow);document.addEventListener("freeze",saveNow);// Page Lifecycle: disparado quando o SO suspende/descarta a aba (mobile)
setInterval(()=>{if(_dirty&&_saveT)saveNow()},1000);// v2.28: flush de seguranca a cada 1s - limita a perda maxima a ~1s mesmo se o app for fechado sem disparar eventos
window.addEventListener("beforeunload",()=>{if(RESETTING)return;if(_saveT){clearTimeout(_saveT);_saveT=0}writeSave()});

function applyTheme(){
  const r=document.documentElement,t=S.thm||{};
  r.setAttribute("data-layout",t.layout==="minimal"?"minimal":"default");
  r.setAttribute("data-radius",t.radius==="square"?"square":"rounded");
  if(t.skin&&t.skin!=="auto"&&t.skin!=="custom"){r.setAttribute("data-skin",t.skin);r.removeAttribute("data-theme")}
  else{r.removeAttribute("data-skin");if(t.skin==="light"||t.skin==="dark")r.setAttribute("data-theme",t.skin);else r.removeAttribute("data-theme")}
  ["ac","bg","card"].forEach(k=>{if(t.skin==="custom"&&t[k])r.style.setProperty("--"+k,t[k]);else r.style.removeProperty("--"+k)});
  if(t.skin==="custom"&&t.bg){
    const hex=t.bg.replace("#","");
    if(hex.length===6){
      const lum=(parseInt(hex.slice(0,2),16)*299+parseInt(hex.slice(2,4),16)*587+parseInt(hex.slice(4,6),16)*114)/1000;
      r.style.setProperty("--tx",lum<128?"#f1f5f9":"#1e293b");
      r.style.setProperty("--mut",lum<128?"#94a3b8":"#64748b");
      r.style.setProperty("--bd",lum<128?"#334155":"#cbd5e1");
    }
  }else{r.style.removeProperty("--tx");r.style.removeProperty("--mut");r.style.removeProperty("--bd")}
}
applyTheme();

const $=id=>document.getElementById(id);

const SPR_COLOR_CACHE={};
// v2.04: as cores calculadas dos sprites ficam salvas entre sessões (evita refazer canvas/getImageData para cada espécie ao abrir a Box)
const SPR_COLOR_STORE="pkchoc-beta-sprcolors";let SPR_RGB={},_sprSaveT=0,_sprCanvas=null;
try{SPR_RGB=JSON.parse(localStorage.getItem(SPR_COLOR_STORE))||{}}catch(e){SPR_RGB={}}
const sprGradient=(r,g,b)=>`radial-gradient(circle at 35% 30%, rgba(${Math.min(255,r+55)},${Math.min(255,g+55)},${Math.min(255,b+55)},0.92), rgba(${r},${g},${b},0.88) 72%, rgba(${Math.max(0,r-45)},${Math.max(0,g-45)},${Math.max(0,b-45)},0.95))`;
function sprSaveRgb(){if(_sprSaveT)return;_sprSaveT=setTimeout(()=>{_sprSaveT=0;try{localStorage.setItem(SPR_COLOR_STORE,JSON.stringify(SPR_RGB))}catch(e){}},2000)}
function applySpriteBgColor(imgEl,d,s){
  if(!imgEl)return;
  const wrap=imgEl.closest(".dot-in");
  if(!wrap)return;
  const key=d+"_"+(s?1:0);
  if(!SPR_COLOR_CACHE[key]&&Array.isArray(SPR_RGB[key]))SPR_COLOR_CACHE[key]=sprGradient(...SPR_RGB[key]);
  if(SPR_COLOR_CACHE[key]){
    if(wrap.dataset.spKey!==key){
      wrap.style.background=SPR_COLOR_CACHE[key];
      wrap.dataset.spKey=key;
    }
    return;
  }
  try{
    const cv=_sprCanvas||(_sprCanvas=document.createElement("canvas"));
    cv.width=32;cv.height=32;
    const ctx=cv.getContext("2d",{willReadFrequently:true});
    ctx.clearRect(0,0,32,32);
    ctx.drawImage(imgEl,0,0,32,32);
    const data=ctx.getImageData(0,0,32,32).data;
    let rSum=0,gSum=0,bSum=0,wSum=0;
    for(let i=0;i<data.length;i+=4){
      const a=data[i+3];
      if(a<180)continue;
      const r=data[i],g=data[i+1],b=data[i+2];
      const max=Math.max(r,g,b),min=Math.min(r,g,b);
      if(max<35||(min>230&&max-min<15))continue;
      const sat=(max-min)/(max||1);
      const w=1+sat*3;
      rSum+=r*w;gSum+=g*w;bSum+=b*w;wSum+=w;
    }
    if(wSum>0){
      const r=Math.round(rSum/wSum),g=Math.round(gSum/wSum),b=Math.round(bSum/wSum);
      const grad=sprGradient(r,g,b);
      SPR_COLOR_CACHE[key]=grad;SPR_RGB[key]=[r,g,b];sprSaveRgb();
      wrap.style.background=grad;
    }
  }catch(e){}
}

const sprUrl=(d,s)=>`assets/sprites/${s&&!isSpecial(d)?"shiny/":""}${isSpecial(d)?SPECIAL_API[d]:isMega(d)?MEGA_API[d]:d}.png`;
const creatureSpriteUrl=c=>sprUrl(c?.d,c?.s);
function fallbackCreatureSprite(img,d,s){if(!img)return;const fallback=sprUrl(d,s);if(img.dataset.spriteFallback==="1"){if(img.id==="MSPR"){img.style.display="none";return}img.remove();return}img.dataset.spriteFallback="1";img.src=fallback}
const rollGalaxy=(isShiny=false)=>!isShiny&&Math.random()<0.01?1:0;
const monNameHtml=c=>{const n=N[c.d-1]||"Pokémon",isGalaxy=!!c.fey,isShiny=!isGalaxy&&!!c.s,shown=isGalaxy?`Galaxy ${n}`:isShiny?`Shiny ${n}`:n,cls=isGalaxy?(isShiny?"fey-shiny-name":"fey-name"):isShiny?"shiny-name":"",icons=(isShiny?"✨ ":"");return`${icons}${cls?`<span class="${cls}"${isShiny?` title="Shiny"`:""}>${shown}</span>`:shown}`};
