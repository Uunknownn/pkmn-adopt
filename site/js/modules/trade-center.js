// @part Trade Station e Eggchange

// --- TRADE STATION ---
function generateTradeOffer(c){
  const roll=Math.random();let r=c.r;
  if(roll<0.18&&r<2)r++;else if(roll>0.88&&r>0)r--;
  const pool=(ALL_NON_LEG[r]&&ALL_NON_LEG[r].length)?ALL_NON_LEG[r]:POOL[r];
  // v2.13: chance consideravelmente maior de a oferta ser uma especie que o jogador ainda nao possui
  const owned=ownedSpecies(),bandPool=b=>(ALL_NON_LEG[b]&&ALL_NON_LEG[b].length)?ALL_NON_LEG[b]:POOL[b];
  const unownedSame=pool.filter(x=>!owned.has(x)&&x!==c.d);
  const unownedNear=[r-1,r,r+1].filter(b=>b>=0&&b<=3).reduce((a,b)=>a.concat((bandPool(b)||[]).filter(x=>!owned.has(x))),[]);
  let d;
  if(unownedSame.length&&Math.random()<0.78)d=unownedSame[Math.random()*unownedSame.length|0];
  else if(unownedNear.length&&Math.random()<0.55){d=unownedNear[Math.random()*unownedNear.length|0];r=R(d)}
  else{
    d=pool[Math.random()*pool.length|0];
    if(pool.length>1&&d===c.d){const alt=pool.filter(x=>x!==c.d);d=alt[Math.random()*alt.length|0]}
  }
  const lv=Math.max(1,c.lv+(Math.floor(Math.random()*7)-2));
  const shiny=Math.random()*100<(1+tb("s"));
  return{t:"mon",src:"trade",d,r,lv,xp:0,it:0,s:shiny?1:0,fey:rollGalaxy(shiny),g:rollGender(d)};
}
function tradeWaitSec(c){
  const baseSec=240+Math.floor(Math.random()*2641);
  const red=c.it&&IT[c.it]&&IT[c.it][2]=="w"?Math.min(99.9,IT[c.it][3]):0;
  const boostMult=(S.tb>Date.now())?0.5:1;
  return{finalSec:Math.max(15,Math.round(baseSec*(1-red/100)*boostMult)),red,boostMult};
}
function buyTradeBoost(){
  if(S.co<200)return toast("Moedas insuficientes.");
  S.co-=200;S.st.sp+=200;
  const now=Date.now();
  S.tb=Math.max(now,S.tb||0)+60000;
  let n=0;
  (S.tr||[]).forEach(t=>{const rem=t.end-now;if(rem>0){t.end-=Math.min(60000,rem/2);n++}});
  toast(`⚡ Turbo GTS ativo por 1 min!${n?` ${n} troca${n>1?"s":""} em andamento acelerada${n>1?"s":""}.`:""}`);render();saveNow();
}
function putTrade(){
  if((S.tr||[]).length>=maxTradeSlots())return toast(`Trade Station cheia (${(S.tr||[]).length}/${maxTradeSlots()}).`);
  if(!TRADE_SEL)return toast("Escolha um Pokémon.");
  const src=TRADE_SEL[0]=="p"?S.party:S.box,idx=+TRADE_SEL.slice(2),c=src[idx];
  if(!c||c.t!="mon")return;
  if(c.r>=4)return toast("Lendários não podem ser trocados.");
  if(isMega(c.d))return toast("Pokémon Mega não podem ser trocados.");
  src.splice(idx,1);
  const{finalSec,red,boostMult}=tradeWaitSec(c);
  S.tr=S.tr||[];S.tr.push({mon:c,offer:generateTradeOffer(c),end:Date.now()+finalSec*1000,notified:0,red});
  TRADE_SEL="";toast(`🔄 ${N[c.d-1]} enviado para troca!`);render();
}
function resolveTrade(i,accept){
  const slot=S.tr[i];if(!slot||Date.now()<slot.end)return;
  if(accept){
    const chosen=slot.offer;slot.mon.it=0;S.st.trades=(S.st.trades||0)+1;
    toast(`✨ Troca concluída! Recebeu ${chosen.s?"✨ ":""}${N[chosen.d-1]} (Nv ${chosen.lv})!`);
    deliverToPartyOrBox(chosen);S.tr.splice(i,1);
  }else{
    const{finalSec,red}=tradeWaitSec(slot.mon);
    slot.offer=generateTradeOffer(slot.mon);slot.end=Date.now()+finalSec*1000;slot.notified=0;slot.red=red;
    toast(`🔄 Oferta recusada. Aguardando nova proposta...`);
  }
  render();
}
function cancelTrade(i){
  const slot=S.tr[i];if(!slot)return;
  const m=slot.mon;deliverToPartyOrBox(m);S.tr.splice(i,1);
  toast(`↩️ ${N[m.d-1]} retornou.`);render();
}
function ownedSpecies(excludeMon){
  const s=new Set();
  allMonObjs().forEach(c=>{if(c&&c.t=="mon"&&c!==excludeMon)s.add(isMega(c.d)?MEGA_BASE[c.d]:c.d)});
  return s;
}
// v2.36: bolinha vermelha apenas quando possui a espécie E todas as suas evoluções (incluindo Megas, se houver)
function speciesFamilyComplete(d){
  if(!d)return false;
  const own=ownedSpeciesSet(),seen=new Set(),stack=[(typeof isMega==="function"&&isMega(d))?MEGA_BASE[d]:d];
  while(stack.length){
    const x=stack.pop();
    if(seen.has(x))continue;seen.add(x);
    if(!own.has(x))return false;
    (evl(x)||[]).forEach(([t])=>stack.push(t));
    (MEGA_BY_BASE[x]||[]).forEach(m=>stack.push(m));
  }
  return true;
}
const ownDot=(has,sp)=>{const ok=has&&(!sp||speciesFamilyComplete(sp));return `<span class="own-dot ${ok?"yes":"no"}" title="${ok?"Família completa na Pokédex":has?"Registrado — evoluções incompletas":"Novo na Pokédex"}"></span>`};

function maxTradeSlots(){return 3+(S.trExtra||0)}
function nextTradeSlotCost(){
  const ex=S.trExtra||0;
  if(ex===0)return 5000;
  if(ex===1)return 7000;
  if(ex===2)return 10000;
  return null;
}
function buyTradeSlot(){
  const cost=nextTradeSlotCost();
  if(!cost)return toast("Limite máximo de slots de troca atingido.");
  if(S.co<cost)return toast("Moedas insuficientes.");
  S.co-=cost;S.st.sp+=cost;
  S.trExtra=(S.trExtra||0)+1;
  toast(`🔄 Novo slot de troca desbloqueado (${maxTradeSlots()} slots)!`);
  render();
}
function tradeui(){
  const now=Date.now(),owned=ownedSpecies(),turboActive=S.tb>now,mxSlots=maxTradeSlots(),nextCost=nextTradeSlotCost();
  $("TSN").innerHTML=`
    <h3>Trade Station (${(S.tr||[]).length}/${mxSlots})</h3>
    <p class="hint">Envie Pokémon (exceto Lendários) para receber ofertas compatíveis. Itens equipados acompanham o Pokémon.</p>
    <div class="ap" style="margin-bottom:8px">
      <button class="b" onclick="buyTradeBoost()"${S.co<200?" disabled":""}>⏩ Apressar (🪙 200)</button>
      ${nextCost?`<button class="b ok-b" onclick="buyTradeSlot()"${S.co<nextCost?" disabled":""}>➕ Slot de Troca (${(S.trExtra||0)+1}/3 · 🪙 ${nextCost})</button>`:`<span class="mut">✓ Máx. slots de troca</span>`}
      <span id="TBU" class="mut">${turboActive?"⚡ Turbo: "+fmt(S.tb-now):""}</span>
    </div>
    <div class="trade-choice-row ap">
      <select onchange="TRADE_SEL=this.value" style="flex:1;min-width:0">${mopts(TRADE_SEL,true,TRADE_DUP)}</select>
      <label class="dupe-filter"><input type="checkbox" ${TRADE_DUP?"checked":""} onchange="TRADE_DUP=this.checked;TRADE_SEL='';tradeui()"> Repetidos</label>
      <button class="b" onclick="putTrade()"${(S.tr||[]).length>=mxSlots?" disabled":""}>Enviar</button>
    </div>
    <div class="grid">${(S.tr||[]).map((slot,i)=>{
      const m=slot.mon,of=slot.offer,ready=now>=slot.end;
      if(!ready){
        return`<div class="card" style="cursor:default;border-color:${RC[m.r]}">
          <span class="dex-tag">${dexLabel(m)}</span>
          <div class="dot" style="background:${RC[m.r]}"><div class="dot-in${m.fey?" fey-sprite-wrap":""}" style="background:${TC[TYP[m.d-1][0]]}"><img crossorigin="anonymous" loading="lazy" src="${creatureSpriteUrl(m)}" alt="" onload="applySpriteBgColor(this,${m.d},${m.s?1:0})" onerror="fallbackCreatureSprite(this,${m.d},${m.s?1:0})"></div></div>
          <b>${monNameHtml(m)}</b>
          <small>${RN[m.r]} · Nv ${m.lv}</small>
          ${m.it&&IT[m.it]?`<small>🎒 ${IT[m.it][0]}</small>`:""}
          <small>⏳ Buscando oferta...</small>
          <button class="b sec-b" onclick="cancelTrade(${i})">Cancelar</button>
        </div>`;
      }
      const hasSpecies=owned.has(of.d);
      return`<div class="card ts-offer-card" style="cursor:default;border-color:var(--ok)">
        <b>🔔 Oferta Disponível</b>
        <div class="ts-compare">
          <div class="ts-mini">
            <small>Seu Pokémon</small>
            <div class="ts-sprite-stage${m.fey?" fey-sprite-wrap":""}"><img loading="lazy" src="${creatureSpriteUrl(m)}" alt="" onerror="fallbackCreatureSprite(this,${m.d},${m.s?1:0})"></div>
            <b>${monNameHtml(m)}</b>
            <small style="color:${RC[m.r]}">${RN[m.r]} · Nv ${m.lv}</small>
          </div>
          <div class="ts-mini" style="border-color:${RC[of.r]}">
            <small>Proposta</small>
            <div class="ts-sprite-stage${of.fey?" fey-sprite-wrap":""}"><img loading="lazy" src="${creatureSpriteUrl(of)}" alt="" onerror="fallbackCreatureSprite(this,${of.d},${of.s?1:0})"></div>
            <b>${monNameHtml(of)}${ownDot(hasSpecies)}</b>
            <div class="ty">${tyi(of.d)}</div>
            <small style="color:${RC[of.r]}">${RN[of.r]} · Nv ${of.lv}</small>
          </div>
        </div>
        <div class="sell-row" style="width:100%">
          <button class="b ok-b" onclick="resolveTrade(${i},true)">Aceitar</button>
          <button class="b sec-b" onclick="resolveTrade(${i},false)">Recusar</button>
          <button class="b dn-b" onclick="cancelTrade(${i})">Retirar</button>
        </div>
      </div>`;
    }).join("")||'<p class="mut">Nenhuma troca em andamento.</p>'}</div>`;
}


let LEG_TRADE_SEL="",LEG_TRADE_DUP=false;
const isLegGlow=c=>isLegendMon(c)||!!(c&&c.t==="mon"&&isMega(c.d)&&LGf(MEGA_BASE[c.d]));
function isLegendMon(c){return !!(c&&c.t=="mon"&&!isMega(c.d)&&(c.r===4||LGf(baseDex(c.d))))}
function legOpts(sel,onlyDup=false){
  const counts={};
  if(onlyDup)[...S.party,...S.box].forEach(c=>{if(c&&c.t=="mon")counts[c.d]=(counts[c.d]||0)+1});
  const a=[];
  S.party.forEach((c,i)=>isLegendMon(c)&&(!onlyDup||counts[c.d]>1)&&a.push(["p:"+i,c]));
  S.box.forEach((c,i)=>isLegendMon(c)&&(!onlyDup||counts[c.d]>1)&&a.push(["b:"+i,c]));
  a.sort(([,x],[,y])=>(x.d||9999)-(y.d||9999)||(y.lv||1)-(x.lv||1));
  return'<option value="">— Escolher Lendário —</option>'+a.map(([v,c])=>`<option value="${v}"${v==sel?" selected":""}>${dexLabel(c)} ${v[0]=="p"?"Party":"Box"} · ${c.fey?"Galaxy ":""}${c.s?"✨ ":""}${N[c.d-1]} Nv ${c.lv}${c.it&&IT[c.it]?` [${IT[c.it][0]}]`:""}</option>`).join("");
}
function rollEggFavoringMissing(){
  const owned=ownedSpecies();
  const rRoll=Math.random()*100;
  const r=rRoll<55?3:2;
  const pool=(POOL[r]&&POOL[r].length)?POOL[r]:POOL[2];
  const unowned=pool.filter(d=>!owned.has(d));
  const anyNonLegUnowned=(!unowned.length)?[...POOL[3],...POOL[2],...POOL[1]].filter(d=>!owned.has(d)):unowned;
  let d;
  if(unowned.length&&Math.random()<0.82){
    d=unowned[Math.random()*unowned.length|0];
  }else if(anyNonLegUnowned.length&&Math.random()<0.65){
    d=anyNonLegUnowned[Math.random()*anyNonLegUnowned.length|0];
  }else{
    d=pool[Math.random()*pool.length|0];
  }
  const actualR=R(d);
  return{t:"egg",src:"eggchange",d,r:actualR,need:NEED[actualR],p:0,h:Math.random()*360|0,f:Math.random()*SHP.length|0};
}
function doLegendTrade(){
  cleanParty();
  if(S.party.length>=6)return toast("Sua Party está cheia! Libere um espaço na Party para receber o ovo.");
  if(!LEG_TRADE_SEL)return toast("Selecione um Pokémon lendário.");
  const srcArr=LEG_TRADE_SEL[0]=="p"?S.party:S.box;
  const idx=+LEG_TRADE_SEL.slice(2);
  const c=srcArr[idx];
  if(!isLegendMon(c))return toast("Pokémon inválido para Eggchange.");
  if(c.it)S.inv[c.it]=(S.inv[c.it]||0)+1;
  srcArr.splice(idx,1);
  const newEgg=rollEggFavoringMissing();
  const hadBefore=ownedSpecies().has(newEgg.d);
  deliverToPartyOrBox(newEgg);
  S.st.trades=(S.st.trades||0)+1;
  LEG_TRADE_SEL="";
  toast(`🌟 Troca concluída! Recebeu Ovo ${RN[newEgg.r]}${!hadBefore?" (Novo na Pokédex!)":""}!`);
  render();
}
function legTradeUi(){
  const owned=ownedSpecies();
  cleanParty();
  const partyFull=S.party.length>=6;
  const legCount=[...S.party,...S.box].filter(isLegendMon).length;
  $("LGX").innerHTML=`
    <h3>Eggchange</h3>
    <p class="hint">Troque 1 Pokémon Lendário por um ovo Raro ou Épico aleatório (nunca Lendário, com forte preferência por espécies ainda não registradas). Exige espaço livre na Party (${S.party.length}/6). Itens equipados voltam para seu inventário.</p>
    ${partyFull?'<p class="mut" style="color:#ef4444"><b>⚠️ Party cheia (6/6): libere uma vaga na Party para usar a Eggchange.</b></p>':""}
    <div class="ap" style="margin-bottom:12px">
      <select onchange="LEG_TRADE_SEL=this.value" style="flex:1;min-width:0"${partyFull?" disabled":""}>${legOpts(LEG_TRADE_SEL,LEG_TRADE_DUP)}</select>
      <label class="dupe-filter"><input type="checkbox" ${LEG_TRADE_DUP?"checked":""} onchange="LEG_TRADE_DUP=this.checked;LEG_TRADE_SEL='';legTradeUi()"> Repetidos</label>
      <button class="b ok-b" onclick="doLegendTrade()"${(!legCount||partyFull)?" disabled":""}>🌟 Trocar por Ovo</button>
    </div>
    ${!legCount?'<p class="mut">Você não possui Pokémon Lendários disponíveis na Party ou Box no momento.</p>':`<p class="mut">Lendários disponíveis: <b>${legCount}</b> · Espécies registradas: <b>${owned.size}/${POKEDEX_TOTAL}</b></p>`}`;
}
