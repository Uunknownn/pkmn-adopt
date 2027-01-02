// @part Main: Pokémon principal (toggle, sempre em primeiro, +5 XP/min na Party)
const mainBtn=(c,w,i,cls)=>`<button class="b ${cls}${c.mn?" main-on":""}" aria-pressed="${c.mn?"true":"false"}" title="${c.mn?"Desativar Main":"Definir como Main"}" onclick="event.stopPropagation();toggleMain('${w}',${i})">Main</button>`;
// v1.36: lista central de todos os Pokémon do treinador, onde quer que estejam (Party, Box, Dungeons, Trade e Breeding)
function allMonObjs(){const sl=S.br&&S.br.slot&&typeof S.br.slot==="object"?S.br.slot:null;return[...(S.party||[]),...(S.box||[]),...(S.ex||[]).flatMap(e=>(e&&e.ms)||[]),...(S.tr||[]).map(t=>t&&t.mon),...(sl?[sl.mon,sl.partner]:[])].filter(Boolean)}
function pinMain(){
  let f=0;
  S.party.forEach(c=>{if(c&&c.mn){if(f)delete c.mn;else f=1}});
  // v1.25: Pokémon na Box não podem ser Main; volta para a Party se houver espaço, senão perde a marcação
  (S.box||[]).filter(c=>c&&c.mn).forEach(c=>{if(f||c.t!=="mon"||(S.party||[]).length>=6)delete c.mn;else{f=1;S.box.splice(S.box.indexOf(c),1);S.party.push(c)}});
  const i=S.party.findIndex(c=>c&&c.mn);
  if(i>0){const m=S.party.splice(i,1)[0];S.party.unshift(m)}
}
function toggleMain(w,i){
  if(w!=="party")return toast("⭐ Apenas Pokémon da Party podem ser Main.");
  const arr=S.party,c=arr[i];if(!c||c.t!=="mon")return;
  const on=!c.mn;
  allMonObjs().forEach(x=>{if(x.mn)delete x.mn});
  if(on){c.mn=1;toast(`⭐ ${N[c.d-1]} agora é o seu Main!${w=="party"?" (+5 XP/min)":""}`)}
  else toast("Main desativado.");
  pinMain();render();saveNow();
}

// v2.04: evita recriar o DOM (e reconverter selects/sprites) quando o HTML gerado é idêntico ao já exibido
function setHtmlIfChanged(el,html){if(el.__lastHtml===html&&el.firstChild)return false;el.__lastHtml=html;el.innerHTML=html;return true}
function preserveUiState(update){
  const scrollX=window.scrollX||document.documentElement.scrollLeft||0;
  const scrollY=window.scrollY||document.documentElement.scrollTop||0;
  // v1.68: evita ler scrollTop de dezenas de milhares de elementos (cards e abas ocultas não rolam)
  let _nodes;try{_nodes=document.querySelectorAll("body *:not(.card *):not(.sec:not(.on) *)")}catch(_){_nodes=document.querySelectorAll("*")}
  const scrollers=Array.from(_nodes)
    .filter(el=>el.scrollTop!==0||el.scrollLeft!==0)
    .map(el=>{
      let selector=el.id?"#"+CSS.escape(el.id):"";
      if(!selector&&el.classList&&el.classList.length){
        const cls=Array.from(el.classList).map(c=>"."+CSS.escape(c)).join("");
        try{if(document.querySelectorAll(cls).length===1)selector=cls}catch(_){}
      }
      return{el,id:el.id||"",selector,top:el.scrollTop,left:el.scrollLeft};
    });
  const active=document.activeElement;
  const activeId=active&&active.id||"";
  const isField=active&&/^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName);
  let selectionStart=null,selectionEnd=null,selectionDirection=null;
  if(isField&&typeof active.selectionStart==="number"){
    selectionStart=active.selectionStart;selectionEnd=active.selectionEnd;
    selectionDirection=active.selectionDirection||"none";
  }
  const restore=()=>{
    if(isField){
      const target=active&&active.isConnected?active:(activeId?document.getElementById(activeId):null);
      if(target){
        if(document.activeElement!==target){try{target.focus({preventScroll:true})}catch(_){target.focus()}}
        if(selectionStart!==null&&typeof target.setSelectionRange==="function"){
          try{target.setSelectionRange(selectionStart,selectionEnd,selectionDirection)}catch(_){}
        }
      }
    }
    scrollers.forEach(({el,id,selector,top,left})=>{
      const target=el.isConnected?el:(id?document.getElementById(id):(selector?document.querySelector(selector):null));
      if(target){target.scrollTop=top;target.scrollLeft=left}
    });
    window.scrollTo(scrollX,scrollY);
  };
  try{return update()}finally{restore();requestAnimationFrame(restore)}
}
function render(){
  return preserveUiState(()=>renderCurrent());
}
function renderCurrent(){_ownedSpeciesSet=null;
  pinMain();
  if(adm())duelGrantAdminMegaCards();
  S.party=(S.party||[]).filter(c=>c&&typeof c==="object"&&(c.t==="egg"||c.t==="mon"));
  renderHeader();
  renderTrainerEquipmentTop();
  renderLab();
  renderParty();
  renderBox();
  if($("A").classList.contains("on"))fillAdm();
  if($("SH").classList.contains("on"))shop();
  if($("MO").classList.contains("on"))bag();
  if($("TR").classList.contains("on"))trainer();
  if($("TSN").classList.contains("on"))tradeui();
  if($("LGX").classList.contains("on"))legTradeUi();
  if($("BR").classList.contains("on"))breedingUi();
  if($("GARDEN").classList.contains("on"))renderGarden();
  if($("TC").classList.contains("on"))transferCenterUi();
  if($("AP").classList.contains("on"))apostarUi();
  if($("TG").classList.contains("on"))renderTallGrass();
  if($("EXP").classList.contains("on"))renderExplore();
  if($("CLD").classList.contains("on"))renderCauldron();
  if($("MIX")&&$("MIX").classList.contains("on")&&typeof renderMixer==="function")renderMixer();
  if($("DU").classList.contains("on"))renderDuels();
  if($("INN").classList.contains("on"))renderInn();
  if($("TKS")&&$("TKS").classList.contains("on")&&typeof ticketShopUi==="function")ticketShopUi();
  if($("QU")&&$("QU").classList.contains("on")&&typeof renderQuests==="function")renderQuests();
  save();
}

function cleanParty(){S.party=(S.party||[]).filter(c=>c&&typeof c==="object"&&(c.t==="egg"||c.t==="mon")).slice(0,6)}
const BOX_CAP_TIERS=[100,250,500,750,1000,1500,2000],BOX_CAP_COSTS=[0,1000,1500,2000,2500,3000,3500];
function boxHasRoom(n=1){return (S.box||[]).length+n<=(S.boxCap||100)}
function addToBox(c){if(!boxHasRoom())return false;S.box.push(c);return true}
function deliverToPartyOrBox(c){cleanParty();if(S.party.length<6){S.party.push(c);grantDuelCard(c);return true}if(addToBox(c)){grantDuelCard(c);return true}toast(`📦 Box cheia (${S.box.length}/${S.boxCap}). Libere espaço ou aumente a capacidade; Pokémon não foi descartado.`,`err`);return false}
function upgradeBoxCapacity(){const i=BOX_CAP_TIERS.findIndex((x,n)=>n>0&&x>(S.boxCap||100));if(i<0)return toast("A Box já está na capacidade máxima!");const cost=BOX_CAP_COSTS[i];if(S.co<cost)return toast("Moedas insuficientes para ampliar a Box.");S.co-=cost;S.st.sp=(S.st.sp||0)+cost;S.boxCap=BOX_CAP_TIERS[i];toast(`📦 Capacidade da Box aumentada para ${S.boxCap}!`);render();saveNow()}
function adopt(i){cleanParty();if(S.party.length>=6||!S.lab[i]||S.lab[i].a)return;const e=S.lab[i],axp=eggRarityXp(e);gainTrainerXp(axp);S.party.push(e);S.st.egAdopted=(S.st.egAdopted||0)+1;S.lab[i]={a:1};toast(`🥚 Ovo enviado para a Party! +${axp} XP`);render();saveNow()}
function store(i,choice){
  cleanParty();const c=S.party[i];if(!c||c.t==="egg")return;
  if(c.mn)return toast("⭐ O Pokémon Main não pode ser guardado na Box.");
  if(c.it&&!choice){
    if(document.getElementById("STORE_EQUIP_CONFIRM"))return;
    const itemName=IT[c.it]?IT[c.it][0]:c.it,pokemonName=(c.fey?"Galaxy ":"")+(c.s?"Shiny ":"")+(N[c.d-1]||"Pokémon"),ov=document.createElement("div");
    ov.id="STORE_EQUIP_CONFIRM";ov.className="release-confirm-overlay";ov.setAttribute("role","presentation");
    ov.innerHTML=`<section class="release-confirm-dialog store-equip-dialog" role="dialog" aria-modal="true" aria-labelledby="STORE_EQUIP_TITLE"><h2 id="STORE_EQUIP_TITLE">🎒 Pokémon equipado</h2><p><b>${esc(pokemonName)}</b> está usando <b>${esc(itemName)}</b>. Como deseja guardá-lo na Box?</p><div class="release-confirm-actions"><button class="b ok-b" id="STORE_EQUIP_REMOVE">Remover item e guardar</button><button class="b" id="STORE_EQUIP_KEEP">Mover com o item</button></div><button class="b sec-b" id="STORE_EQUIP_CANCEL">Cancelar</button></section>`;
    document.body.appendChild(ov);
    const close=()=>ov.remove();ov.addEventListener("click",e=>{if(e.target===ov)close()});
    $("STORE_EQUIP_CANCEL").onclick=close;
    $("STORE_EQUIP_REMOVE").onclick=()=>{if(S.party[i]!==c){close();return}close();store(i,"remove")};
    $("STORE_EQUIP_KEEP").onclick=()=>{if(S.party[i]!==c){close();return}close();store(i,"keep")};
    $("STORE_EQUIP_REMOVE").focus();return;
  }
  if(c.it&&choice==="remove"){
    if(!addToBox(c))return toast(`📦 Box cheia (${S.box.length}/${S.boxCap}). Aumente a capacidade ou libere espaço.`);
    S.inv[c.it]=(S.inv[c.it]||0)+1;c.it=0;
  }else if(!addToBox(c))return toast(`📦 Box cheia (${S.box.length}/${S.boxCap}). Aumente a capacidade ou libere espaço.`);
  delete c.nh;S.party.splice(i,1);renderHeader();renderParty();
  requestAnimationFrame(()=>{
    if($("B")?.classList.contains("on"))renderBox();
    saveNow();
  });
}
function take(i){
  cleanParty();
  if(S.party.length>=6)return toast("Party cheia (6/6).");
  const c=S.box[i];
  if(!c)return;
  S.party.push(c);
  S.box.splice(i,1);
  // Feedback imediato: header + party + remoção visual do card
  renderHeader();
  renderParty();
  const boxRoot=$("box");
  if(boxRoot){
    const card=boxRoot.querySelector(`[data-box-i="${i}"]`);
    if(card)card.remove();
    // Reindexa cards restantes com índice original > i para cliques rápidos consecutivos
    boxRoot.querySelectorAll("[data-box-i]").forEach(el=>{
      const old=Number(el.getAttribute("data-box-i"));
      if(!Number.isFinite(old)||old<=i)return;
      const ni=old-1;
      el.setAttribute("data-box-i",String(ni));
      el.querySelectorAll("button[onclick*='take(']").forEach(btn=>{
        btn.setAttribute("onclick",btn.getAttribute("onclick").replace(/take\(\d+\)/,`take(${ni})`));
      });
      el.querySelectorAll("select[onchange*='eqP(']").forEach(sel=>{
        sel.setAttribute("onchange",sel.getAttribute("onchange").replace(/eqP\('box',\d+/,`eqP('box',${ni}`));
      });
    });
    // Atualiza contador de capacidade sem re-render completo
    const capEl=$("BOX_CAPACITY");
    if(capEl){
      const cap=S.boxCap||100;
      const pokemonCount=S.box.reduce((n,x)=>n+(x&&x.t==="mon"?1:0),0);
      const eggCount=S.box.reduce((n,x)=>n+(x&&x.t==="egg"?1:0),0);
      const label=capEl.querySelector("b");
      if(label)label.innerHTML=`📦 Box: ${pokemonCount} Pokémon${eggCount?` · ${eggCount} ovo${eggCount===1?"":"s"}`:""} (${S.box.length}/${cap} espaços)`;
    }
  }
  // Re-render completo da Box + save fora do caminho crítico do clique
  // (evita travar o botão Transferir quando a Box tem centenas de cards)
  requestAnimationFrame(()=>{
    if($("B")?.classList.contains("on"))renderBox();
    saveNow();
  });
}
