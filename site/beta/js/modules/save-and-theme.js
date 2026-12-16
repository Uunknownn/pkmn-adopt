// @part Estado global S, migração do save, XP do treinador, save(), tema

const RN=["Comum","Incomum","Raro","Épico","Lendário","Mega"],RC=["var(--r0)","var(--r1)","var(--r2)","var(--r3)","var(--r4)","var(--r5)"],NEED=[12,32,48,64,128,128];
let S;try{S=JSON.parse(localStorage.getItem("pkchoc-beta"))}catch(e){}
const IS_NEW_SAVE=(!S||!Array.isArray(S.party));
if(IS_NEW_SAVE)S={party:[],box:[],lab:[],lt:0,co:500,starterPending:1,
  ci:{gift_start:["Presente",0,"gift",1,1,1]},gifts:{gift_start:{co:0,items:[{id:"ba1",qty:500},{id:"bs9",qty:5}]}},inv:{gift_start:1}};
/* Atualiza o presente padrão apenas quando ele ainda está intacto/não aberto. */
if(!IS_NEW_SAVE&&S.inv&&S.inv.gift_start>0&&S.gifts&&S.gifts.gift_start&&Array.isArray(S.gifts.gift_start.items)){
  const starterBerry=S.gifts.gift_start.items.find(x=>x&&x.id==="ba1");
  if(starterBerry&&Number(starterBerry.qty)===100)starterBerry.qty=500;
  if(starterBerry&&!S.gifts.gift_start.items.some(x=>x&&x.id==="bs9"))S.gifts.gift_start.items.push({id:"bs9",qty:5});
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
      if(isMega(c.d))c.r=5;else if(isSpecial(c.d))c.r=R(c.d);else if(LGf(base))c.r=4;else if(c.d===132)c.r=3;else if(FORCE_COMMON_BASES.has(base))c.r=0;else if(FORCE_RARE_BASES.has(base))c.r=2;else if(c.mn&&starters.has(c.d))c.r=R(c.d);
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
(function normalizeShinyFey(){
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
let _saveT=0;
let RESETTING=false,_saveBytes=0;
const fmtBRT=ts=>{const d=new Date(ts-3*3600000),p=n=>String(n).padStart(2,"0");return`${p(d.getUTCDate())}/${p(d.getUTCMonth()+1)}/${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())}`};
function updateSaveInfo(str){
  const el=document.getElementById("SAVE_INFO");if(!el)return;
  if(str)try{_saveBytes=new TextEncoder().encode(str).length}catch(e){_saveBytes=str.length}
  const ago=S&&S.ls?Math.max(0,Math.floor((Date.now()-S.ls)/1000)):null;
  el.textContent=`💾 Save: ~${(_saveBytes/1024).toFixed(1).replace(".",",")} KB · Último salvamento: ${S&&S.ls?fmtBRT(S.ls):"—"}${ago===null?"":` (${ago} ${ago===1?"segundo":"segundos"} atrás)`}`;
}
function writeSave(){
  if(RESETTING)return;
  try{S.ls=Date.now();const str=JSON.stringify(S);localStorage.setItem("pkchoc-beta",str);updateSaveInfo(str)}catch(e){}
}
function save(){if(RESETTING||_saveT)return;_saveT=setTimeout(()=>{_saveT=0;writeSave()},120)}
setInterval(()=>{if(S&&S.ls)updateSaveInfo()},1000);
function saveNow(){if(RESETTING)return;if(_saveT){clearTimeout(_saveT);_saveT=0}writeSave()}
if(RARITY_MIGRATED||VARIANT_MIGRATED)saveNow();
setInterval(()=>{if(S&&Array.isArray(S.party))saveNow()},3000);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")saveNow()});
window.addEventListener("pagehide",saveNow);
window.addEventListener("beforeunload",()=>{if(RESETTING)return;if(_saveT){clearTimeout(_saveT);_saveT=0}writeSave()});

// v2 (layout novo): apenas dois temas, Claro e Escuro. Temas antigos são convertidos automaticamente.
const UI_LIGHT_SKINS=new Set(["light","sunset","sakura","lavender","mint","pokeball","pikachu","bulbasaur","charmander","squirtle"]);
function uiThemeMode(t){
  t=t||{};
  if(t.skin==="light"||t.skin==="dark")return t.skin;
  if(t.skin==="custom"&&t.bg){const hex=String(t.bg).replace("#","");if(hex.length===6){const lum=(parseInt(hex.slice(0,2),16)*299+parseInt(hex.slice(2,4),16)*587+parseInt(hex.slice(4,6),16)*114)/1000;return lum<128?"dark":"light"}}
  if(t.skin&&t.skin!=="auto"&&t.skin!=="custom")return UI_LIGHT_SKINS.has(t.skin)?"light":"dark";
  return window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
}
function applyTheme(){
  const r=document.documentElement;S.thm=S.thm||{};const t=S.thm;
  const mode=uiThemeMode(t);t.skin=mode;
  r.setAttribute("data-layout",t.layout==="minimal"?"minimal":"default");
  r.setAttribute("data-radius",t.radius==="square"?"square":"rounded");
  r.removeAttribute("data-skin");r.setAttribute("data-theme",mode);r.style.colorScheme=mode;
  ["ac","bg","card","tx","mut","bd"].forEach(k=>r.style.removeProperty("--"+k));
  const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",mode==="dark"?"#15171d":"#f5f2eb");
  document.querySelectorAll("[data-theme-toggle]").forEach(b=>{b.setAttribute("aria-label",mode==="dark"?"Mudar para o tema claro":"Mudar para o tema escuro");b.setAttribute("aria-pressed",mode==="dark"?"true":"false")});
}
function toggleUiTheme(){setTheme("skin",uiThemeMode(S.thm)==="dark"?"light":"dark")}
applyTheme();

const $=id=>document.getElementById(id);

const SPR_COLOR_CACHE={};
function applySpriteBgColor(imgEl,d,s){
  if(!imgEl)return;
  const wrap=imgEl.closest(".dot-in");
  if(!wrap)return;
  const key=d+"_"+(s?1:0);
  if(SPR_COLOR_CACHE[key]){
    if(wrap.dataset.spKey!==key){
      wrap.style.background=SPR_COLOR_CACHE[key];
      wrap.dataset.spKey=key;
    }
    return;
  }
  try{
    const cv=document.createElement("canvas");
    cv.width=32;cv.height=32;
    const ctx=cv.getContext("2d",{willReadFrequently:true});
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
      const grad=`radial-gradient(circle at 35% 30%, rgba(${Math.min(255,r+55)},${Math.min(255,g+55)},${Math.min(255,b+55)},0.92), rgba(${r},${g},${b},0.88) 72%, rgba(${Math.max(0,r-45)},${Math.max(0,g-45)},${Math.max(0,b-45)},0.95))`;
      SPR_COLOR_CACHE[key]=grad;
      wrap.style.background=grad;
    }
  }catch(e){}
}

const sprUrl=(d,s)=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${s&&!isSpecial(d)?"shiny/":""}${isSpecial(d)?SPECIAL_API[d]:isMega(d)?MEGA_API[d]:d}.png`;
const creatureSpriteUrl=c=>sprUrl(c?.d,c?.s);
function fallbackCreatureSprite(img,d,s){if(!img)return;const fallback=sprUrl(d,s);if(img.dataset.spriteFallback==="1"){if(img.id==="MSPR"){img.style.display="none";return}img.remove();return}img.dataset.spriteFallback="1";img.src=fallback}
const rollFey=(isShiny=false)=>!isShiny&&Math.random()<0.01?1:0;
const monNameHtml=c=>{const n=N[c.d-1]||"Pokémon",isFey=!!c.fey,isShiny=!isFey&&!!c.s,shown=isFey?`Fey ${n}`:isShiny?`Shiny ${n}`:n,cls=isFey?(isShiny?"fey-shiny-name":"fey-name"):isShiny?"shiny-name":"",icons=(isShiny?"✨ ":"");return`${icons}${cls?`<span class="${cls}"${isShiny?` title="Shiny"`:""}>${shown}</span>`:shown}`};
