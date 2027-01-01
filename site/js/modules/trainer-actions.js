// @part Painel de palavras, evolução, hit(), processamento por minuto

// --- INTERAÇÃO & EVOLUÇÃO ---
const adm=()=>((S?.name||"").trim().toLowerCase().startsWith("adm__"));
const evl=d=>[...(EV[d]?[EV[d]]:[]),...(EX[d]||[]),...(SPECIAL_EVOLUTIONS[d]||[])];
const hasEverstone=c=>!!(c&&c.it==="ev1");
// v1.37: usa a lista central (inclui Breeding)
const ownsPokemonSpecies=(species,exclude)=>allMonObjs().some(m=>m&&m.t==="mon"&&m!==exclude&&m.d===species);
const MGS_ICON='<img src="assets/items/eelektrossite.png" alt="Mega Stone" class="mgs-icon" style="width:16px;height:16px">';
// v2.32: Primal Groudon usa Rubi, Primal Kyogre usa Safira e Mega Rayquaza usa Esmeralda (em vez de Mega Stone)
const MEGA_ITEM_BY_BASE={382:"safira",383:"rubi",384:"esmeralda"};
const megaRequiredItem=id=>MEGA_ITEM_BY_BASE[MEGA_BASE[id]]||"mg1";
const megaItemIcon=id=>id==="mg1"?MGS_ICON:`<img src="assets/items/${id}.png" alt="" class="mgs-icon" style="width:16px;height:16px">`;
const megaItemReqLabel=id=>`Requer ${megaItemIcon(id)} ${IT[id]?IT[id][0]:"item"}`;

// v2.15: botão único "Evoluir" que abre um modal com toda a linha evolutiva (evoluções + Megas)
// v2.31: Mega Evolução só é permitida para formas finais (sem evolução seguinte). Exceção: Floette (#670) — sua Mega (Flor Eterna) não depende de evoluir para Florges.
const MEGA_FROM_NON_FINAL=new Set([670]);
const megaBlockedByEvolution=c=>evl(c.d).length>0&&!MEGA_FROM_NON_FINAL.has(c.d);
const evb=(c,w,i)=>{
  if(!c||c.t!=="mon"||hasEverstone(c))return"";
  const hasEv=evl(c.d).length>0,hasMega=(MEGA_BY_BASE[c.d]||[]).length>0;
  if(!hasEv&&!hasMega)return"";
  // v2.19: verde quando há alguma evolução/Mega da linha que o jogador ainda não possui; vermelho quando já possui todas
  const hasNew=evolveTargetsNotOwned(c);
  return`<button class="b ${hasNew?"ok-b":"dn-b"}" style="font-size:12.5px;width:100%;flex:0 0 auto;box-sizing:border-box" onclick="event.stopPropagation();openEvolveModal('${w}',${i})">✨ Evoluir</button>`;
};
// espécies que o jogador já possui, calculadas uma vez por renderização (evita varrer a Box inteira a cada card)
let _ownedSpeciesSet=null;
function ownedSpeciesSet(){
  if(!_ownedSpeciesSet){_ownedSpeciesSet=new Set();for(const m of allMonObjs())if(m&&m.t==="mon")_ownedSpeciesSet.add(m.d);queueMicrotask(()=>{_ownedSpeciesSet=null})}
  return _ownedSpeciesSet;
}
const evolveTargetsNotOwned=c=>{const own=ownedSpeciesSet();return evolveLineRows(c).some(r=>!own.has(r.t))};
// v2.18: toda a linha evolutiva do Pokémon, etapa por etapa (depth 1 = próxima forma; 2+ só liberam depois de evoluir em ordem)
function evolveLineRows(c){
  // v2.27: pre-ordem recursiva - cada evolucao (e a Mega dela) entra na lista logo abaixo da forma de quem descende
  const rows=[],seen=new Set([c.d]);
  const walk=(d,depth)=>{
    for(const[t,l]of evl(d)){
      if(seen.has(t))continue;seen.add(t);
      rows.push({t,l,mega:false,depth:depth+1,from:d});
      walk(t,depth+1);
    }
    for(const t of(MEGA_BY_BASE[d]||[])){
      if(seen.has(t))continue;seen.add(t);
      rows.push({t,l:0,mega:true,depth:depth+1,from:d});
    }
  };
  walk(c.d,0);
  return rows;
}
function openEvolveModal(w,i){
  const c=(w=="party"?S.party:S.box)[i];
  if(!c||c.t!=="mon")return;
  const haveMgs=(S.inv.mg1||0)>0;
  const rows=evolveLineRows(c);
  if(!rows.length)return toast("Este Pokémon não possui evoluções disponíveis.");
  const items=rows.map(r=>{
    const owned=ownsPokemonSpecies(r.t,c),cls=owned?"dn-b":"ok-b";
    let dis,label;
    if(r.mega){
      const notFinal=megaBlockedByEvolution(c),req=megaRequiredItem(r.t),hasReq=(S.inv[req]||0)>0,stoneName=IT[req]?IT[req][0]:"Mega Stone";
      dis=notFinal||!hasReq;
      label=!notFinal&&hasReq?`Evoluir (${megaItemIcon(req)} ${stoneName})`:`Requer ${megaItemIcon(req)} ${stoneName}`; // v2.47: sem "Requer forma final": mostra o item necessário (ícone à esquerda do nome)
    }else{
      // Só a próxima etapa (direta a partir da forma atual) pode ser evoluíida.
      // Etapas seguintes ficam bloqueadas até evoluir a anterior (ex.: Charmander → Charmeleon antes de Charizard).
      const isNextStep=r.from===c.d;
      if(!isNextStep){
        dis=true;
        label=r.l>0?"Requer nível "+r.l:"Requer evolução anterior"; // v2.46: mostra o nível exigido em vez do nome da forma anterior
      }else if(c.lv<r.l){
        dis=true;
        label="Requer nível "+r.l;
      }else{
        dis=false;
        label="✨ Evoluir";
      }
    }
    return`<div class="ev-modal-item" style="margin-left:${(r.depth-1)*14}px;border-color:${owned?"#dc2626":"#16a34a"}">
      <img class="ev-modal-sprite" loading="lazy" src="${creatureSpriteUrl({d:r.t,s:c.s||0,fey:c.fey||0})}" alt="" onerror="fallbackCreatureSprite(this,${r.t},${c.s?1:0})">
      <div class="ev-modal-info"><b>${N[r.t-1]}</b>${r.depth>1?`<small class="mut">de ${N[r.from-1]}</small>`:""}</div>
      <button class="b ${cls}" style="font-size:12.5px;white-space:nowrap"${dis?" disabled":""} onclick="event.stopPropagation();closeEvolveModal();${r.mega?`megaEvolve('${w}',${i},${r.t})`:`evolve('${w}',${i},${r.t})`}">${label}</button>
    </div>`;
  }).join("");
  const ov=document.createElement("div");ov.id="EV_MODAL";ov.className="ev-modal-overlay";ov.setAttribute("role","presentation");
  ov.innerHTML=`<div class="ev-modal-box" role="dialog" aria-modal="true" aria-labelledby="EV_MODAL_TITLE">
    <h2 id="EV_MODAL_TITLE" style="margin:0 0 4px">Linha Evolutiva</h2>
    <div class="ev-modal-grid">${items}</div>
    <button class="b sec-b" style="width:100%" onclick="closeEvolveModal()">Fechar</button>
  </div>`;
  ov.addEventListener("click",e=>{if(e.target===ov)closeEvolveModal()});
  document.body.appendChild(ov);
}
function closeEvolveModal(){const m=document.getElementById("EV_MODAL");if(m)m.remove()}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeEvolveModal()});
function evolve(w,i,to){
  const c=(w=="party"?S.party:S.box)[i];
  if(!c||c.t!="mon"||hasEverstone(c))return;
  const e=evl(c.d).find(x=>x[0]==to);
  // Só permite a evolução direta da forma atual (bloqueia pular etapas da linha)
  if(!e)return toast(`✨ Evolua para a forma intermediária antes de chegar em ${N[to-1]}.`);
  if(c.lv<e[1])return toast(`Requer nível ${e[1]}.`);
  const o=c.d;c.d=to;grantDuelCard(c);delete c.nh;toast(`✨ ${N[o-1]} evoluiu para ${N[to-1]}!`);render();
}
function megaEvolve(w,i,to){
  const c=(w=="party"?S.party:S.box)[i];
  if(!c||c.t!="mon"||hasEverstone(c)||megaBlockedByEvolution(c)||!(MEGA_BY_BASE[c.d]||[]).includes(to))return;
  const req=megaRequiredItem(to),reqName=IT[req]?IT[req][0]:"Mega Stone";
  if((S.inv[req]||0)<=0)return toast(`Você precisa de ${reqName} no inventário.`);
  if(!pkConfirm(`Usar 1 ${reqName} para transformar ${N[c.d-1]} em ${N[to-1]}?\nO item será consumido.`))return;
  const o=c.d;S.inv[req]--;c.d=to;c.r=5;grantDuelCard(c);delete c.nh;
  toast(`💎 ${N[o-1]} evoluiu para ${N[to-1]}!`);render();
}
function lvl(w,i,n){if(!adm())return;const c=(w=="party"?S.party:S.box)[i];if(!c)return;c.lv=Math.max(1,c.lv+n);c.xp=0;render();if(cur>=0)upd()}
function hatch(i){if(!adm())return;const c=S.party[i];if(!c||c.t!="egg")return;S.party[i]=born(c);render();if(cur==i){$("MS").textContent="🎉 Nasceu "+N[c.d-1]+"!";upd()}}
function addm(w){if(!adm())return;if(w=="party"&&S.party.length>=6)return;if(w!="party"&&!boxHasRoom())return toast("Box cheia; aumente a capacidade antes de adicionar.");const d=+$("AS").value,l=Math.max(1,Math.floor(+$("AL").value||1));const shiny=$("ASH").checked,fey=!shiny&&$("AFY").checked,mon={t:"mon",d,r:isMega(d)?5:R(root(d)),lv:l,xp:0,it:0,s:shiny?1:0,fey:fey?1:0,g:rollGender(d),src:"admin"};(w=="party"?S.party:S.box).push(mon);grantDuelCard(mon);render()}
$("AS").innerHTML=N.map((n,i)=>`<option value="${i+1}">#${dexNum(i+1)} ${n}</option>`).join("");

let cur=-1,RL=-1;
function rel(){const c=S.party[cur];if(!c||c.t!="mon"||$("REL_CONFIRM"))return;const idx=cur,mon=c,name=(c.fey?"Galaxy ":"")+(c.s?"Shiny ":"")+(N[c.d-1]||"Pokémon"),ov=document.createElement("div");ov.id="REL_CONFIRM";ov.className="release-confirm-overlay";ov.setAttribute("role","presentation");ov.innerHTML=`<section class="release-confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="REL_TITLE"><h2 id="REL_TITLE">⚠️ Confirmar soltura</h2><p>Você está prestes a soltar <b>${name}</b>. Esta é uma ação <b>sem volta</b>: o Pokémon será removido permanentemente da sua Party e não poderá ser recuperado.</p><label class="release-confirm-check"><input id="REL_ACK" type="checkbox"><span>Entendi que esta ação é irreversível e quero prosseguir.</span></label><div class="release-confirm-actions"><button id="REL_YES" class="b dn-b" disabled>Soltar Pokémon</button><button id="REL_NO" class="b sec-b">Cancelar</button></div></section>`;document.body.appendChild(ov);$("REL_NO").onclick=()=>ov.remove();$("REL_ACK").onchange=()=>{$("REL_YES").disabled=!$("REL_ACK").checked};$("REL_YES").onclick=()=>{if(!$("REL_ACK").checked||S.party[idx]!==mon)return; if(mon.it)S.inv[mon.it]=(S.inv[mon.it]||0)+1;S.party.splice(idx,1);ov.remove();toast(`${name} foi solto.`);$("CL").click();render()};$("REL_ACK").focus()}
function play(i){cur=i;RL=-1;$("MS").textContent="";$("MS").hidden=false;$("M").hidden=false;upd()}

function upd(){
  const c=S.party[cur];if(!c)return;
  const e=c.t=="egg",mxEn=maxEnergy();
  if($("MS"))$("MS").hidden=e;
  $("T1").innerHTML=e?"Aquecendo Ovo…":`${monNameHtml(c)}${c.nh?ownDot(c.had):""} · Nv ${c.lv}`;
  if($("TXP"))$("TXP").textContent=e?"":`(${c.xp||0}/${xn(c.lv)} XP)`;
  const spEl=$("MSPR"),spWrap=$("MSPR_WRAP");
  const eggSprite=$("MEGG");if(eggSprite){eggSprite.hidden=!e;eggSprite.innerHTML=e?eg(c):""}
  if(spWrap){spWrap.hidden=false;spWrap.classList.toggle("fey-sprite-wrap",!e&&!!c.fey);}
  if(spEl){
    if(e){spEl.onerror=null;spEl.style.display="none";spEl.removeAttribute("src")}
    else{spEl.style.display="block";spEl.classList.toggle("fey-sprite",!!c.fey);delete spEl.dataset.spriteFallback;spEl.onerror=()=>fallbackCreatureSprite(spEl,c.d,c.s);spEl.src=creatureSpriteUrl(c)}
  }
  const men=$("MEN");
  if(men){
    const lowE=S.en<=Math.ceil(mxEn*.2);
    men.className=S.en<=0?"empty":(lowE?"low":"");
    const energyStatus=S.en<mxEn*.1?"⚠️ Energia crítica! Use a <strong>Pousada</strong> para descansar!":(lowE?"Energia baixa":"");
    men.innerHTML=`<b class="trainer-energy-value">${S.en}/${mxEn}</b><br><span>⚡ Energia do Treinador</span>${energyStatus?`<small class="trainer-energy-status">${energyStatus}</small>`:""}`;
  }
  const btn=$("ACT_BTN");
  if(btn){
    btn.textContent=e?"🔥 Aquecer":"💪 Treinar";
    btn.disabled=S.en<=0;
  }
  const need=e?(c.need||NEED[c.r]||4):xn(c.lv),v=e?(c.p||0):c.xp;
  $("MB").style.width=Math.min(100,v/need*100)+"%";
  const mxa=$("MXA");
  if(mxa){
    const left=Math.max(0,need-v);
    mxa.hidden=false;
    if(e){
      const urgent=left<=1;
      mxa.className="m-alert egg"+(urgent?" urgent":"");
      mxa.innerHTML=urgent?`🥚 <b>Último clique</b> para eclodir!`:`🥚 Faltam <b>${left} cliques</b> para eclodir!`;
    }else{
      const per=Math.max(1,trainerLevelBonus()+tb("tx")+xb(c)),trn=Math.ceil(left/per),urgent=trn<=1;
      mxa.className="m-alert"+(urgent?" urgent":"");
      mxa.innerHTML=urgent?`⬆️ <b>Próximo treino</b> sobe para o Nv ${c.lv+1}!<small>Faltam ${left} XP</small>`:`⬆️ Faltam <b>${left} XP</b> para o Nv ${c.lv+1}<small>≈ ${trn} treino${trn>1?"s":""} (+${per} XP por treino)</small>`;
    }
  }
  const hasEnQuick=Object.keys(IT).some(k=>(IT[k][2]==="en"||IT[k][2]==="cp")&&S.inv[k]>0);
  const shzQuick=(!e&&c.t==="mon"&&!c.s)?Object.keys(IT).filter(k=>IT[k][2]==="shz"&&S.inv[k]>0).map(k=>`<button class="b ok-b" style="font-size:11.5px;padding:5px 8px" onclick="useShinizerOnCurrent('${k}')">✨ ${IT[k][0]} ×${S.inv[k]}</button>`).join(""):"";
  $("MI").innerHTML=(hasEnQuick?`<div class="ap" style="justify-content:center;width:100%"><button class="b ok-b" style="font-size:12px;padding:6px 14px" onclick="openEnergyItemsModal()">⚡ Itens de Energia</button></div>`:"")+(shzQuick?`<div class="ap" style="justify-content:center;width:100%">${shzQuick}</div>`:"")+(e?"":`<select onchange="eqP('party',cur,this.value)">${opts(["x","xm","mk","w","dx","bx","gift","br","ev"],c.it)}</select><div class="berry-tools">${(()=>{const bKeys=Object.keys(IT).filter(k=>(IT[k][2]=="y"||IT[k][2]=="fj")&&S.inv[k]>0).sort((a,b)=>(IT[a][2]=="fj")-(IT[b][2]=="fj")||IT[a][3]-IT[b][3]);return`<select aria-label="Berry para o próximo treino" onchange="setBerrySelection(this.value)"><option value="" ${!BERRY_SEL?"selected":""}>— Sem berries —</option>`+bKeys.map(k=>`<option value="${k}" ${BERRY_SEL===k?"selected":""}>${IT[k][2]=="fj"?"🧃 Suco de Frutas":IT[k][0]} ×${S.inv[k]} (+${IT[k][3]} XP)</option>`).join("")+`</select>`})()}</div><button class="b dn-b" onclick="rel()">Soltar</button>`);
}

function setBerrySelection(id){BERRY_SEL=id||"";if(cur>=0&&S.party[cur])upd()}

// v1.94: um único botão "Itens de Energia" na Party abre um modal com todos os itens de recuperação de energia possuídos
function openEnergyItemsModal(){
  let m=document.getElementById("EN_ITEMS_MODAL");
  if(m)m.remove();
  const EN_ICON={en1:"🍊",en2:"🥣",en3:"🍫",en4:"⚡",en5:"🧪",cp1:"🥤"};
  const rows=Object.keys(IT).filter(k=>(IT[k][2]==="en"||IT[k][2]==="cp")&&S.inv[k]>0).sort((a,b)=>((IT[a][2]==="cp")-(IT[b][2]==="cp"))||((Number(IT[a][3])||0)-(Number(IT[b][3])||0)));
  if(!rows.length)return toast("Você não possui itens de recuperação de energia.");
  const list=rows.map(k=>{const isCp=IT[k][2]==="cp",icon=EN_ICON[k]||(isCp?"🥤":"⚡"),label=isCp?`${icon} ${IT[k][0]}<small>Recupera Tudo + Efeito Extra</small>`:`${icon} ${IT[k][0]}<small>+${IT[k][3]} ⚡</small>`;return`<button class="b ok-b" style="flex:1 1 auto;min-width:150px;font-size:11.5px;padding:5px 8px;display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center" onclick="closeEnergyItemsModal();useEnergyItem('${k}')"><span style="white-space:nowrap">${label.split("<small>")[0]}</span><small style="color:#facc15;font-weight:700;text-shadow:1px 1px 1px rgba(0,0,0,.45)">${label.split("<small>")[1].replace("</small>","")}</small><b>×${S.inv[k]}</b></button>`}).join("");
  m=document.createElement("div");m.id="EN_ITEMS_MODAL";m.className="dg-progress-backdrop";m.setAttribute("role","presentation");
  m.onclick=ev=>{if(ev.target===m)closeEnergyItemsModal()};
  m.innerHTML=`<section class="dg-progress-modal" role="dialog" aria-modal="true" aria-labelledby="EN_ITEMS_TITLE"><header class="dg-progress-head"><div><small>Recuperação de energia do treinador</small><h2 id="EN_ITEMS_TITLE">⚡ Itens de Energia</h2></div><button type="button" class="b sec-b" aria-label="Fechar" onclick="closeEnergyItemsModal()">✕</button></header><div style="display:flex;flex-wrap:wrap;gap:8px">${list}</div></section>`;
  m._escHandler=ev=>{if(ev.key==="Escape")closeEnergyItemsModal()};
  document.addEventListener("keydown",m._escHandler);
  document.body.appendChild(m);
}
function closeEnergyItemsModal(){
  const m=document.getElementById("EN_ITEMS_MODAL");
  if(m){if(m._escHandler)document.removeEventListener("keydown",m._escHandler);m.remove()}
}

function born(c){const sp=c.d||1,ra=c.r??0,hadBefore=ownedSpecies(c).has(sp),sh=c.s===1?1:(c.s===0?0:(Math.random()*100<1+tb("s")?1:0)),fey=sh?0:(c.fey===1?1:c.fey===0?0:rollGalaxy(false));const mon=Object.assign({t:"mon",d:sp,r:ra,lv:1,xp:0,it:0,s:sh,fey,g:rollGender(sp),nh:1,had:hadBefore,src:c.src||""},c.mn?{mn:1}:{});grantDuelCard(mon);return mon}

function useWeakestEnergyItem(){
  const candidates=Object.keys(IT).filter(k=>IT[k][2]==="en"&&Number(S.inv[k])>0).sort((a,b)=>(Number(IT[a][3])||0)-(Number(IT[b][3])||0));
  if(!candidates.length)return toast("Você não possui itens de recuperação de energia.");
  useEnergyItem(candidates[0]);
}
function hit(){
  const c=S.party[cur];if(!c)return;
  if(S.en<=0){
    const msg="⚡ Energia esgotada! Aguarde recuperar energia ou consuma um item de energia.";
    $("MS").textContent=msg;toast(msg);return;
  }
  S.en=Math.max(0,S.en-1);
  let m="",didHatch=false;S.co++;S.st.w++;RL=-1;
  if(c.t=="egg"){
    const bonusClicks=tb("hc");
    const eggClicks=1+bonusClicks+Math.floor((Number(S.tlv)||1)/5);
    c.p=(c.p||0)+eggClicks;const req=c.need||NEED[c.r]||4;
    if(c.p>=req){const n=born(c),hXp=10+Math.floor(Math.random()*11);gain(n,hXp);gainTrainerXp(hXp);S.party[cur]=n;S.co+=10;didHatch=true;m=`🎉 Nasceu ${n.fey?"Galaxy ":""}${n.s?"✨ ":""}${N[n.d-1]} (${RN[n.r]})! +${hXp} XP`}
    else{m=`🔥 Ovo aquecido (${c.p}/${req}) · +${eggClicks} cliques · -1 ⚡`}
  }else{
    let bx=0;
    if(BERRY_SEL&&IT[BERRY_SEL]&&S.inv[BERRY_SEL]>0){bx=IT[BERRY_SEL][3];S.inv[BERRY_SEL]--;if(S.inv[BERRY_SEL]<=0)BERRY_SEL=""}
    const tLvlXp=trainerLevelBonus(),eqTx=tb("tx"),gainXp=tLvlXp+eqTx+xb(c)+bx;gainTrainerXp(2+Math.floor(gainXp/8));
    const lvUp=gain(c,gainXp);
    const parts=[`+${gainXp} XP`];
    parts.push(`🏅 Nv ${tLvlXp}`);
    if(eqTx)parts.push(`🎓 +${eqTx}`);
    if(bx)parts.push(`🍓 +${bx}`);
    if(lvUp)parts.push(lvUp);
    m=parts.join(" · ");
  }
  if(m)$("MS").textContent=m;
  upd();render();if(didHatch&&$("M")&&!$("M").hidden)$("CL").click();
}
$("CL").onclick=()=>{$("M").hidden=true;cur=-1};
document.onkeydown=e=>{if(e.key=="Escape")$("CL").click();if((e.key=="Enter"||e.key==" ")&&!$("M").hidden&&document.activeElement?.id!=="ACT_BTN"){e.preventDefault();hit()}};
const TG_COOLDOWN_MS=5*60*1000;
function tallGrassCooldownMs(){return Math.max(0,(S.tgNext||0)-Date.now())}
function migrateTallGrassCooldown(){const next=Number(S.tgNext)||0,cap=Date.now()+TG_COOLDOWN_MS;if(next>cap){S.tgNext=cap;saveNow()}}
migrateTallGrassCooldown();
const TG_RUSH_RESET_MS=5*60*1000;
function tallGrassRushCost(now=Date.now()){const usedAt=Number(S.tgRushAt)||0;if(!usedAt||now-usedAt>=TG_RUSH_RESET_MS)return 100;return Math.max(100,Math.min(Number.MAX_SAFE_INTEGER,Math.floor(Number(S.tgRushCost)||100)))}
function rushTallGrass(){
  const rem=tallGrassCooldownMs();if(rem<=0)return toast("Não há tempo de espera para apressar.");
  const now=Date.now(),cost=tallGrassRushCost(now);if((Number(S.co)||0)<cost)return toast(`Você precisa de ${cost.toLocaleString("pt-BR")} moedas para apressar.`);
  S.co-=cost;S.tgRushCost=Math.min(Number.MAX_SAFE_INTEGER,cost*2);S.tgRushAt=now;S.tgNext=now+Math.ceil(rem*.2);saveNow();renderHeader();renderTallGrass();toast(`Espera reduzida em 80%. Custo: ${cost.toLocaleString("pt-BR")} moedas.`);
}
function useTallGrassMower(){
  const run=S.tgRun;if(!run||run.selected!==null)return toast("O Cortador só pode ser usado antes de escolher uma grama.");
  const uses=tallGrassMowerUses(run),maxUses=tallGrassMowerMaxUses(run.r),cost=tallGrassMowerCost(run);
  if(uses>=maxUses)return toast(`Você já usou o Cortador ${maxUses} vez(es) nesta tentativa.`);
  if((Number(S.co)||0)<cost)return toast(`Você precisa de ${cost.toLocaleString("pt-BR")} moedas para usar o Cortador de Grama.`);
  const mowed=new Set(tallGrassMowedIndices(run)),empty=run.prizes.map((v,i)=>v===""&&!mowed.has(i)?i:-1).filter(i=>i>=0);
  if(!empty.length)return toast("Não há gramas vazias para cortar.");
  run.mowed=[...mowed,empty[Math.floor(Math.random()*empty.length)]];run.mowerUses=run.mowed.length;delete run.mowedAt;S.co-=cost;saveNow();renderHeader();renderTallGrass();toast(`Uma grama sem prêmio foi removida. Custo: ${cost.toLocaleString("pt-BR")} moedas.`);
}
function tallGrassEligible(d){return Number.isInteger(d)&&!isSpecial(d)&&d>=1&&d<=MAX_DEX&&d<MEGA_FIRST&&root(d)===d}
function tallGrassSpeciesList(){return N.slice(0,MAX_DEX).map((name,i)=>({name,d:i+1})).filter(x=>tallGrassEligible(x.d))}
const TG_COIN_RATES=[.10,.12,.14,.18,.22],TG_BERRY_RATES=[.10,.11,.12,.15,.18];
// v2.62: busca por Pokemon liberada por Upgrade (uma raridade por upgrade) e custo por busca; especies Starter custam como Epico
const TG_SEARCH_COST=[500,1000,1500,2000,3000],TG_RANK_NAMES=["Comum","Incomum","Raro","Épico","Lendário"];
const tallGrassSearchRank=d=>STARTER_POOL.includes(d)?3:Math.min(4,R(d));
const tallGrassRankUnlocked=r=>(S.tgUnlocked||0)>r;
const tallGrassUpgradeCost=()=>5000*((S.tgUnlocked||0)+1);
const tgUpgradeBtn=()=>{const cost=tallGrassUpgradeCost();return (S.tgUnlocked||0)>=5?`<span class="mut" style="align-self:center">✅ Todas as raridades desbloqueadas</span>`:`<button class="b" id="TG_UPGRADE" onclick="upgradeTallGrass()"${Number(S.co||0)<cost?" disabled":""}>Desbloquear Raridade: ${TG_RANK_NAMES[S.tgUnlocked||0]} (${cost.toLocaleString("pt-BR")} 🪙)</button>`};
function upgradeTallGrass(){const cost=tallGrassUpgradeCost();if((S.tgUnlocked||0)>=5)return toast("Todas as raridades já estão desbloqueadas.");if(Number(S.co||0)<cost)return toast("Moedas insuficientes.");S.co-=cost;S.tgUnlocked=(S.tgUnlocked||0)+1;saveNow();renderHeader();renderTallGrass();toast(`🌿 Busca desbloqueada: ${TG_RANK_NAMES[S.tgUnlocked-1]}!`)}
function tallGrassRewardCounts(r,total){const rank=Math.max(0,Math.min(4,Number(r)||0));return{coinCount:Math.max(1,Math.ceil(total*TG_COIN_RATES[rank])),berryCount:Math.max(1,Math.ceil(total*TG_BERRY_RATES[rank]))}}
function tallGrassMowedIndices(run){return Array.isArray(run&&run.mowed)?run.mowed:(Number.isInteger(run&&run.mowedAt)?[run.mowedAt]:[])}
function tallGrassMowerUses(run){return Math.max(tallGrassMowedIndices(run).length,Math.max(0,Math.floor(Number(run&&run.mowerUses)||0)))}
function tallGrassMowerMaxUses(r){const rank=Math.max(0,Math.min(4,Number(r)||0));return rank>=3?3:rank===2?2:1}
function tallGrassMowerCost(run){return 250*Math.pow(2,tallGrassMowerUses(run))}
function tallGrassMowed(run,i){return tallGrassMowedIndices(run).includes(i)}
function migrateTallGrassGrid(){
  const run=S.tgRun;if(!run||!Array.isArray(run.prizes)||run.rarityV3)return;
  const newR=Math.min(4,R(run.d)),newCols=[3,4,5,6,8][newR],oldPrizes=run.prizes,oldCols=run.cols||Math.round(Math.sqrt(oldPrizes.length)),oldMowed=tallGrassMowedIndices(run).slice(),newTotal=newCols*newCols;
  if(oldPrizes.length&& (oldCols!==newCols||oldPrizes.length!==newTotal)){
    const next=Array(newTotal).fill(""),mapped=Array(oldPrizes.length),used=new Set();
    const place=idx=>{if(!Number.isInteger(idx)||idx<0||idx>=oldPrizes.length||Number.isInteger(mapped[idx]))return;let pos=Math.min(newTotal-1,Math.floor(idx*newTotal/oldPrizes.length));while(used.has(pos))pos=(pos+1)%newTotal;used.add(pos);mapped[idx]=pos;next[pos]=oldPrizes[idx]||""};
    if(Number.isInteger(run.selected))place(run.selected);
    const pokemon=oldPrizes.findIndex(x=>x==="pokemon");if(pokemon>=0)place(pokemon);
    oldMowed.forEach(place);
    for(let i=0;i<oldPrizes.length;i++)if(oldPrizes[i])place(i);
    run.prizes=next;
    if(Number.isInteger(run.selected)&&Number.isInteger(mapped[run.selected]))run.selected=mapped[run.selected];
    run.mowed=oldMowed.map(i=>mapped[i]).filter(Number.isInteger);
  }else run.mowed=oldMowed;
  run.r=newR;run.cols=newCols;run.mowerUses=run.mowed.length;delete run.mowedAt;run.rarityV3=1;saveNow();
}
migrateTallGrassGrid();
function updateTallGrassTimer(){
  const el=$("TG_COOLDOWN");if(!el)return;
  const rem=tallGrassCooldownMs();
  el.textContent=rem>0?`Próxima tentativa em ${fmt(rem)}`:"Pronto para explorar!";
  const btn=$("TG_START");if(btn)btn.disabled=rem>0;
  const rush=$("TG_RUSH");if(rush){const cost=tallGrassRushCost();rush.disabled=rem<=0||Number(S.co||0)<cost;rush.textContent=`⏩ Apressar (-80%) · ${cost.toLocaleString("pt-BR")} moedas`}
}
function renderTallGrass(){
  const root=$("TG");if(!root)return;
  const run=S.tgRun||null,rem=tallGrassCooldownMs(),priorSpecies=Math.max(1,Math.min(MAX_DEX,Math.floor(S.tgSelectedSpecies||1))),savedSpecies=run?run.d:(tallGrassEligible(priorSpecies)?priorSpecies:root(priorSpecies));
  let body=`<h2>🌿 Tall Grass</h2>
    <p class="hint tg-hint">Explore a grama alta uma vez a cada 10 minutos. Escolha uma espécie na forma-base da Pokédex (sem evoluções). O tamanho da área depende da raridade; recompensas aumentam com a raridade do alvo. A busca por Pokémon é liberada por Upgrade (uma raridade por upgrade, Comum → Lendário) e cada busca paga um custo em moedas: Comum 500 · Incomum 1.000 · Raro 1.500 · Épico 2.000 · Lendário 3.000. O Pokémon pode fugir, mas deixa um ovo da própria espécie. Algumas áreas também escondem moedas ou berries simples.</p>
    <div class="ap" style="justify-content:space-between"><b id="TG_COOLDOWN">${rem>0?`Próxima tentativa em ${fmt(rem)}`:"Pronto para explorar!"}</b>${run?`<span class="mut">Último alvo: ${N[run.d-1]} · ${run.cols}×${run.cols}</span>`:""}</div>
    <div class="tg-controls"><select id="TG_SPECIES" aria-label="Escolha um Pokémon" onchange="setTallGrassSpecies(this.value)">${tallGrassSpeciesList().filter(({d})=>tallGrassRankUnlocked(tallGrassSearchRank(d))).map(({name,d})=>`<option value="${d}"${d===savedSpecies?" selected":""}>#${String(d).padStart(3,"0")} · ${name} · ${RN[R(d)]}</option>`).join("")}</select><button class="b ok-b" id="TG_START" onclick="startTallGrass()"${rem>0?" disabled":""}>🔎 Procurar na grama</button></div>
    <div class="tg-actions"><button class="b sec-b" id="TG_RUSH" onclick="rushTallGrass()"${rem<=0||Number(S.co||0)<tallGrassRushCost()?" disabled":""}>⏩ Apressar (-80%) · ${tallGrassRushCost().toLocaleString("pt-BR")} moedas</button>${tgUpgradeBtn()}</div>`;
  if(run){
    const names=["Comum","Incomum","Raro","Épico","Lendário"],selected=run.selected,total=run.cols*run.cols,mowedSet=new Set(tallGrassMowedIndices(run)),mowerUses=tallGrassMowerUses(run),mowerMax=tallGrassMowerMaxUses(run.r),mowerCost=tallGrassMowerCost(run);
    const {coinCount,berryCount}=tallGrassRewardCounts(run.r,total);
    const probabilityDenominator=Math.max(1,total-mowedSet.size);
    const pct=count=>`${(100*count/probabilityDenominator).toLocaleString("pt-BR",{maximumFractionDigits:2})}%`;
    body+=`<div class="tg-target-alert" role="note" aria-label="Pokémon procurado e probabilidades">
        <div class="tg-target-title">🔎 Pokémon procurado: ${N[run.d-1]} <span>· ${names[Math.min(4,run.r)]} · ${run.cols}×${run.cols}</span></div>
        <div class="tg-odds">
          <div class="tg-odds-item">🐾 Encontrar o Pokémon<b>${pct(1)}</b></div>
          <div class="tg-odds-item">🪙 Encontrar apenas moedas<b>${pct(coinCount)}</b></div>
          <div class="tg-odds-item">🍓 Encontrar apenas berries<b>${pct(berryCount)}</b></div>
          <div class="tg-odds-item">🪙🍓 Moedas ou berries<b>${pct(coinCount+berryCount)}</b></div>
        </div>
      </div>
      ${selected===null?`<div class="tg-mower-action"><button class="b sec-b" id="TG_MOWER" onclick="useTallGrassMower()"${mowerUses>=mowerMax||Number(S.co||0)<mowerCost?" disabled":""}>✂️ Cortador de Grama · ${mowerUses}/${mowerMax} usos · ${mowerCost.toLocaleString("pt-BR")} moedas</button></div>`:""}
      <div class="tg-grid" style="--tg-cols:${run.cols}">${run.prizes.map((pr,i)=>{const mowed=mowedSet.has(i);let icon="",cls=mowed?"tg-mowed":"",disabled=selected!==null||mowed;
        if(selected===i){cls="tg-picked";icon=pr==="pokemon"?'<img class="tg-reveal-sprite" src="assets/mystery-egg.png" alt="Ovo misterioso encontrado">':pr==="coin"?'<span class="tg-reveal-emoji" aria-label="Moedas encontradas">🪙</span>':pr==="berry"?berrySpriteHtml(run.rewardItem||"ba1","tg-reveal-sprite"):""}
        const adminPreview=adm()&&selected===null&&!mowed,previewIcon=pr==="pokemon"?"🐾":pr==="coin"?"🪙":pr==="berry"?"🍓":"·";
        if(adminPreview){cls+=" tg-admin-preview";icon=previewIcon}
        return `<button class="tg-tile ${cls}" aria-label="${mowed?"Grama cortada, sem prêmio":adminPreview?`Admin: ${pr==="pokemon"?"Pokémon":pr==="coin"?"moedas":pr==="berry"?"berries":"vazia"}`:`Grama ${i+1}`}" title="${mowed?"Grama vazia removida pelo Cortador":selected===i?esc(run.message||"Resultado"):adminPreview?`Admin: conteúdo oculto = ${pr==="pokemon"?"Pokémon":pr==="coin"?"moedas":pr==="berry"?"berries":"nada"}`:"Grama alta"}" onclick="pickTallGrass(${i})"${disabled?" disabled":""}>${icon}</button>`
      }).join("")}</div>
      ${mowerUses?`<p class="tg-mow-note">✂️ O Cortador removeu ${mowerUses} grama(s) sem prêmio; essas casas não podem ser escolhidas.</p>`:""}
      ${selected===null?`<p class="tg-instruction">Escolha uma única grama para revelar o que está escondido nela.</p>`:""}`;
  }
  root.innerHTML=body;
  updateTallGrassTimer();
}
function setTallGrassSpecies(v){const d=Math.floor(Number(v)||0);if(tallGrassEligible(d))S.tgSelectedSpecies=d}
function startTallGrass(){
  const now=Date.now();if(tallGrassCooldownMs()>0)return toast(`A grama estará disponível em ${fmt(tallGrassCooldownMs())}.`);
  const sel=$("TG_SPECIES"),d=Math.floor(Number(sel&&sel.value)||0);
  if(!tallGrassEligible(d))return toast("Escolha uma espécie válida na forma-base (sem evoluções).");
  const rank=tallGrassSearchRank(d);if(!tallGrassRankUnlocked(rank))return toast(`Busca por Pokémon ${TG_RANK_NAMES[rank]} bloqueada — faça o Upgrade da grama.`);const tCost=TG_SEARCH_COST[rank];if(Number(S.co||0)<tCost)return toast(`A busca ${TG_RANK_NAMES[rank]} custa ${tCost.toLocaleString("pt-BR")} moedas.`);S.co-=tCost;renderHeader();
  if(S.party.length>=6&&!boxHasRoom())return toast("Libere espaço na Party ou Box antes de procurar um ovo.");
  S.tgSelectedSpecies=d;
  const r=tallGrassSearchRank(d),cols=[3,4,5,6,8][r],total=cols*cols,order=Array.from({length:total},(_,i)=>i).sort(()=>Math.random()-.5),prizes=Array(total).fill(""),pokemonAt=order.pop();
  prizes[pokemonAt]="pokemon";
  const {coinCount,berryCount}=tallGrassRewardCounts(r,total);
  for(let i=0;i<coinCount&&order.length;i++)prizes[order.pop()]="coin";
  for(let i=0;i<berryCount&&order.length;i++)prizes[order.pop()]="berry";
  S.tgRun={d,r,cols,prizes,selected:null,message:"",startedAt:now,mowed:[],mowerUses:0,rarityV3:1};
  S.tgNext=now+TG_COOLDOWN_MS;
  renderTallGrass();saveNow();
}
function pickTallGrass(i){
  const run=S.tgRun;if(!run||run.selected!==null||tallGrassMowed(run,i)||!Number.isInteger(i)||i<0||i>=run.prizes.length)return;
  run.selected=i;const result=run.prizes[i];
  if(result==="pokemon"){
    const rarity=Math.min(4,run.r),egg={t:"egg",src:"tallgrass",d:run.d,r:rarity,need:NEED[rarity],p:0,h:Math.random()*360|0,f:Math.random()*SHP.length|0,rv:1,s:Math.random()<0.5?1:0};
    if(S.party.length>=6&&!boxHasRoom()){run.message="A Party e a Box estão cheias; libere espaço para receber o ovo.";run.selected=null;renderTallGrass();toast(run.message,"err");return}
    deliverToPartyOrBox(egg);run.message=`O ${N[run.d-1]} fugiu, mas deixou um Ovo ${RN[rarity]}! O ovo foi enviado à Party ou à Box.`;
  }else if(result==="coin"){
    const coinRange=[[20,80],[60,160],[120,280],[240,480],[500,1000]][Math.max(0,Math.min(4,run.r))],amount=coinRange[0]+Math.floor(Math.random()*(coinRange[1]-coinRange[0]+1));S.co+=amount;run.message=`Você encontrou 🪙 ${amount} moedas entre as folhas!`;
  }else if(result==="berry"){
    const berryRange=[[5,7],[7,9],[9,12],[12,16],[16,20]][Math.max(0,Math.min(4,run.r))],qty=6*(berryRange[0]+Math.floor(Math.random()*(berryRange[1]-berryRange[0]+1))),item=Math.random()<.7?"ba1":"ba2";S.inv[item]=(S.inv[item]||0)+qty;run.rewardItem=item;run.message=`Você encontrou 🍓 ${qty}× ${IT[item][0]}!`;
  }else run.message="Não havia nada nesta grama. O Pokémon-alvo permaneceu escondido.";
  renderTallGrass();renderHeader();saveNow();if(run.message)toast(run.message);
}
setInterval(()=>{if($("TG")&&$("TG").classList.contains("on"))updateTallGrassTimer()},1000);

const INN_WINDOW_MS=10*60*1000,INN_CHALLENGE_MS=20*1000,INN_GRID_SIZE=36,INN_TARGET_COUNT=10;
let INN_TIMER_ID=0;
function innWindowExpired(now=Date.now()){return !S.inn.windowStart||now-S.inn.windowStart>=INN_WINDOW_MS}
function innNextCost(now=Date.now()){
  if(innWindowExpired(now))return 0;
  const uses=Math.max(0,Number(S.inn.uses)||0);
  if(!uses)return 0;
  return Math.min(Number.MAX_SAFE_INTEGER,100*Math.pow(2,Math.min(50,uses-1)));
}
function innGenerateTargets(){const pool=Array.from({length:INN_GRID_SIZE},(_,i)=>i),targets=[];while(targets.length<INN_TARGET_COUNT){const i=Math.floor(Math.random()*pool.length);targets.push(pool.splice(i,1)[0])}return targets.sort((a,b)=>a-b)}
function innStopTimer(){if(INN_TIMER_ID){clearInterval(INN_TIMER_ID);INN_TIMER_ID=0}}
function innUpdateTimer(){
  const q=S.inn.challenge;if(!q||q.phase!=="play"){innStopTimer();return}
  const remaining=Math.max(0,(Number(q.deadline)||0)-Date.now()),seconds=Math.ceil(remaining/1000),value=$("INN_TIMER_VALUE"),box=$("INN_TIMER");
  if(value&&value.textContent!==String(seconds))value.textContent=String(seconds);
  if(box){box.classList.toggle("urgent",remaining<=5000);box.setAttribute("aria-label",`Tempo restante: ${seconds} segundos`)}
  if(remaining<=0)innFinishMemory(true);
}
function innEnsureTimer(){
  if(!S.inn.challenge||S.inn.challenge.phase!=="play"){innStopTimer();return}
  if(INN_TIMER_ID){innUpdateTimer();return}
  innUpdateTimer();
  if(S.inn.challenge&&S.inn.challenge.phase==="play")INN_TIMER_ID=setInterval(innUpdateTimer,100);
}
function innStart(){
  if(S.inn.challenge)return;
  const now=Date.now();
  if(innWindowExpired(now)){S.inn.windowStart=now;S.inn.uses=0}
  const cost=innNextCost(now);
  if(S.co<cost){toast(`Moedas insuficientes. A próxima estadia custa 🪙 ${cost.toLocaleString("pt-BR")}.`);return}
  if(cost){S.co-=cost;S.st.sp=(S.st.sp||0)+cost}
  S.inn.uses++;S.inn.lastResult=null;
  S.inn.challenge={phase:"memory",targets:innGenerateTargets(),found:[],startedAt:now,deadline:0,paid:cost,recovered:0};
  saveNow();renderHeader();renderInn();
}
function innBeginMemory(){
  const q=S.inn.challenge;if(!q||q.phase!=="memory")return;
  const now=Date.now();q.phase="play";q.startedAt=now;q.deadline=now+INN_CHALLENGE_MS;q.found=[];saveNow();renderInn();
}
function innTapTile(index){
  const q=S.inn.challenge;if(!q||q.phase!=="play")return;
  if(Date.now()>=Number(q.deadline||0))return innFinishMemory(true);
  const i=Number(index);if(!Number.isInteger(i)||i<0||i>=INN_GRID_SIZE||q.found.includes(i))return;
  if(!q.targets.includes(i)){q.deadline=Math.max(Date.now(),Number(q.deadline||0)-2000);if(q.deadline<=Date.now())return innFinishMemory(true);save();renderInn();return}
  q.found.push(i);const mx=maxEnergy(),before=S.en,earned=Math.floor(mx/10);S.en=Math.min(mx,S.en+earned);q.recovered=(Number(q.recovered)||0)+(S.en-before);
  if(q.found.length>=INN_TARGET_COUNT)innFinishMemory(false);else{save();renderHeader();renderInn()}
}
function innFinishMemory(timedOut=false){
  const q=S.inn.challenge;if(!q)return;
  const hits=Math.min(INN_TARGET_COUNT,Array.isArray(q.found)?q.found.length:0);
  innStopTimer();S.inn.lastResult={hits,total:INN_TARGET_COUNT,recovered:Number(q.recovered)||0,timedOut,endedAt:Date.now(),paid:q.paid||0};S.inn.challenge=null;saveNow();renderHeader();renderInn();
}
function renderInn(){
  const root=$("INN");if(!root)return;
  const q=S.inn.challenge,now=Date.now(),cost=innNextCost(now),mx=maxEnergy(),costLabel=cost?`🪙 ${cost.toLocaleString("pt-BR")}`:"Grátis",last=S.inn.lastResult;
  const targets=new Set(q?.targets||[]),found=new Set(q?.found||[]),playing=q?.phase==="play";
  const tiles=Array.from({length:INN_GRID_SIZE},(_,i)=>{const lit=q?.phase==="memory"&&targets.has(i),done=found.has(i);return`<button type="button" class="inn-memory-tile${lit?" is-lit":""}${done?" is-found":""}" aria-label="Tile ${i+1}${lit?" aceso":""}" ${playing?`onclick="innTapTile(${i})"` :"disabled"}>${lit?"✦":done?"✓":""}</button>`}).join("");
  root.innerHTML=`<div class="inn-panel"><h2>🏨 Pousada</h2>
    <p><b>Descansar</b></p><p class="hint" style="font-size:14px">Memorize os 10 tiles acesos no grid 6×6. Depois clique em <b>Começar</b> e encontre todos em até 20 segundos.</p>
    <p class="inn-status">Vida atual: ⚡ ${S.en}/${mx}</p>
    ${q?`<div class="inn-memory-grid" aria-label="Grid de memória 6 por 6">${tiles}</div>${q.phase==="memory"?`<p class="inn-progress">10 tiles acesos. Memorize as posições e pressione Começar.</p><button type="button" class="b ok-b" onclick="innBeginMemory()">Começar</button>`:`<div id="INN_TIMER" class="inn-timer" role="timer" aria-live="polite" aria-label="Tempo restante: 20 segundos"><span class="inn-timer-label">⏱ TEMPO</span><span class="inn-timer-value"><span id="INN_TIMER_VALUE">20</span><small>s</small></span></div><div class="inn-progress">Tiles encontrados: ${found.size}/${INN_TARGET_COUNT} · Cada acerto recupera 10% da vida máxima.</div>`}`:
      `<p>Cada tile encontrado corretamente recupera 10% da vida máxima do treinador.</p><p class="hint">A primeira estadia é grátis; depois custa 🪙 100 e dobra a cada uso. O custo volta a ser grátis 10 minutos após o primeiro uso.</p><p class="inn-status">Próxima estadia: <b>${costLabel}</b></p><button class="b ok-b" onclick="innStart()">Descansar</button>`}
    ${!q&&last?`<div class="inn-result">Último descanso${last.timedOut?" — tempo esgotado":""}: ${last.hits}/${last.total} tiles corretos · +${last.recovered} ⚡ recuperadas${last.paid?` · custo 🪙 ${Number(last.paid).toLocaleString("pt-BR")}`:" · grátis"}.</div>`:""}
  </div>`;
  innEnsureTimer();
}
document.querySelectorAll('nav button,[data-t="MO"],[data-t="TR"]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('nav button,[data-t="MO"],[data-t="TR"],.sec').forEach(x=>x.classList.remove("on"));
  b.classList.add("on");
  const t=b.dataset.t;$(t).classList.add("on");
  if(t!=="B"&&typeof boxUnload==="function")boxUnload(); // v1.68: libera o DOM da Box ao sair da aba
  if(t=="TG")renderTallGrass();
  else if(t=="EXP")renderExplore();
  else if(t=="L")renderLab();
  else if(t=="P")renderParty();
  else if(t=="B")renderBox();
  else if(t=="SH")shop();
  else if(t=="MO")bag();
  else if(t=="TR")trainer();
  else if(t=="DG"){SEL={};dgui()}
  else if(t=="TSN"){TRADE_SEL="";tradeui()}
  else if(t=="LGX"){legTradeUi()}
  else if(t=="BR"){breedingUi()}
  else if(t=="GARDEN"){renderGarden()}
  else if(t=="TC"){transferCenterUi()}
  else if(t=="AP"){apostarUi()}
  else if(t=="DU")renderDuels();
  else if(t=="TKS"){ticketShopUi()}
  else if(t=="INN")renderInn();
  else if(t=="CLD")renderCauldron();
  else if(t=="MIX")renderMixer();
  else if(t=="QU")renderQuests();
  else if(t=="A")fillAdm();
});
