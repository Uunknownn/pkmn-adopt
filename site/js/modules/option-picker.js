// @part Modal Seletor de Opções (substitui droplist/select)
let _pkActiveSelect = null;
let _pkActiveBtn = null;

function describeOptionValue(sel, optVal, optText){
  if(!optVal)return "Nenhuma seleção ativa";
  if(IT && IT[optVal]){
    const it = IT[optVal];
    const description=formatItemDescription(it[2],it[3]);
    return description || `Item: ${it[0]}`;
  }
  if(optVal.startsWith("p:")||optVal.startsWith("b:")){
    const base=optVal[0]==="p"?"Pokémon atualmente na sua Party (6 slots)":"Pokémon guardado na sua Box";
    if(sel&&sel.closest&&sel.closest("#BR")){
      const mc=(optVal[0]==="p"?S.party:S.box)[+optVal.slice(2)];
      return base+(mc&&mc.it&&IT[mc.it]?` · 🎒 Equipado: ${IT[mc.it][0]}`:" · Sem item equipado");
    }
    return base;
  }
  if(/^\d+$/.test(optVal) && !isNaN(+optVal) && optVal.length < 6){
    const d = +optVal;
    if(typeof N !== "undefined" && N[d-1]){
      const tStr = (typeof TYP !== "undefined" && TYP[d-1] && typeof TNm !== "undefined" && typeof TC !== "undefined")
        ? TYP[d-1].split("").map(k=>TNm[k]).join(" / ") : "";
      return `Pokédex #${d}${tStr ? " · " + tStr : ""}`;
    }
  }
  return optText || "";
}

function openOptionPickerModal(sel, btnEl){
  if(!sel || sel.disabled)return;
  _pkActiveSelect = sel;
  _pkActiveBtn = btnEl || null;
  const activeSelectId = sel.id || "";
  const modal = $("PK_PICKER_M");
  const listEl = $("PK_PICKER_LIST");
  const titleEl = $("PK_PICKER_TITLE");
  const searchEl = $("PK_PICKER_SEARCH");
  const filtersEl = $("PK_PICKER_DG_FILTERS");
  const dupEl = $("PK_PICKER_DUP");
  const partyEl = $("PK_PICKER_PARTY");
  const isDungeonPicker = sel.classList.contains("dg-pokemon-select");
  if(filtersEl)filtersEl.hidden = !isDungeonPicker;
  if(!modal || !listEl)return;

  const labelText = sel.getAttribute("aria-label") || sel.title || "Selecionar opção";
  if(titleEl)titleEl.textContent = labelText;

  const options = Array.from(sel.options || []);
  const isGardenBerryPicker = /^GARDEN_(?:REPLANT_)?SEED_/.test(sel.id || "");
  const showFilter = options.length > 12 && !isGardenBerryPicker;
  if(isDungeonPicker){
    if(dupEl)dupEl.checked=!!window._dgPickerOnlyDuplicates;
    if(partyEl)partyEl.checked=!!window._dgPickerPartyOnly;
  }
  const getCreature = value => {
    if(!value || (value[0]!=="p" && value[0]!=="b"))return null;
    return (value[0]==="p"?S.party:S.box)[+value.slice(2)] || null;
  };
  const duplicateSpecies = new Map();
  if(isDungeonPicker)[...S.party,...S.box].forEach(c=>{if(c&&c.t==="mon")duplicateSpecies.set(c.d,(duplicateSpecies.get(c.d)||0)+1)});
  const renderPickerItems = (filterQuery="") => {
    const q = String(filterQuery || "").trim().toLowerCase();
    const mapped = options.map((o, idx) => ({
      o,
      idx,
      desc: describeOptionValue(sel, o.value, o.textContent)
    })).filter(item => {
      if(isDungeonPicker && dupEl && dupEl.checked){const c=getCreature(item.o.value);if(!c || (duplicateSpecies.get(c.d)||0)<2)return false;}
      if(isDungeonPicker && partyEl && partyEl.checked && !item.o.value.startsWith("p:"))return false;
      if(!q)return true;
      return item.o.textContent.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
    });

    if(!mapped.length){
      listEl.innerHTML = '<p class="mut">Nenhuma opção encontrada.</p>';
      return;
    }

    listEl.innerHTML = mapped.map(({o, idx, desc}) => {
      const isSelected = o.value === sel.value;
      return `<button type="button" class="pk-picker-item" data-pk-idx="${idx}" ${o.disabled ? "disabled" : ""} style="${isSelected ? "border-color:var(--ac);background:rgba(225,29,72,.08)" : ""}">
        <span class="pk-picker-meta">
          <span class="pk-picker-title">${esc(o.textContent)}${isSelected ? " ✓" : ""}</span>
          ${desc ? `<span class="pk-picker-desc">${esc(desc)}</span>` : ""}
        </span>
      </button>`;
    }).join("");

    listEl.querySelectorAll(".pk-picker-item").forEach(itemBtn => {
      itemBtn.onclick = () => {
        const idx = +itemBtn.dataset.pkIdx;
        const o = options[idx];
        if(!o || o.disabled)return;
        // renderGarden() pode recriar o select enquanto o modal está aberto;
        // nesse caso, reaponta a escolha para o elemento atual no DOM.
        const currentSel = activeSelectId ? ($(activeSelectId) || sel) : sel;
        if(currentSel.options && [...currentSel.options].some(option => option.value === o.value)){
          currentSel.value = o.value;
          currentSel.selectedIndex = [...currentSel.options].findIndex(option => option.value === o.value);
        }else{
          currentSel.value = o.value;
        }
        _pkActiveSelect = currentSel;
        syncModalButtonForSelect(currentSel);
        currentSel.dispatchEvent(new Event("change", {bubbles:true}));
        closeOptionPickerModal();
      };
    });
  };

  if(searchEl){
    searchEl.value = "";
    searchEl.hidden = !showFilter;
    searchEl.oninput = showFilter ? () => renderPickerItems(searchEl.value) : null;
  }

  if(dupEl)dupEl.onchange=isDungeonPicker?()=>{window._dgPickerOnlyDuplicates=dupEl.checked;renderPickerItems(searchEl?searchEl.value:"")}:null;
  if(partyEl)partyEl.onchange=isDungeonPicker?()=>{window._dgPickerPartyOnly=partyEl.checked;renderPickerItems(searchEl?searchEl.value:"")}:null;
  renderPickerItems("");
  modal.hidden = false;
  if(showFilter && searchEl){
    setTimeout(() => searchEl.focus(), 10);
  }
}

function closeOptionPickerModal(){
  const modal = $("PK_PICKER_M");
  if(modal)modal.hidden = true;
  _pkActiveSelect = null;
  _pkActiveBtn = null;
}

function syncModalButtonForSelect(sel){
  if(!sel||sel.dataset.pkModalInit!=="1")return;
  const wrap=sel.parentElement;
  const btn=wrap?wrap.querySelector(".pk-picker-trigger"):null;
  if(!btn)return;
  btn.disabled=!!sel.disabled;
  const cur=sel.options[sel.selectedIndex]||sel.options[0];
  const txt=cur?cur.textContent:"— Escolher —";
  if(btn.firstElementChild)btn.firstElementChild.textContent=txt;
  btn.title=txt;
}

function convertSelectsToModalButtons(scope){
  const root=scope||document;
  root.querySelectorAll("select").forEach(sel=>{
    if(sel.dataset.pkModalInit==="1"){
      const sec=sel.closest(".sec");
      if(sec&&!sec.classList.contains("on"))return; // aba oculta: sincroniza quando for aberta
      syncModalButtonForSelect(sel);
      return;
    }
    if(!sel.parentNode)return;
    sel.dataset.pkModalInit="1";
    sel.setAttribute("aria-hidden","true");
    sel.tabIndex=-1;
    sel.style.cssText="position:absolute;opacity:0;pointer-events:none;width:1px;height:1px;overflow:hidden;";

    const wrap=document.createElement("span");
    wrap.className="pk-picker-wrap";
    wrap.style.display="inline-flex";
    wrap.style.alignItems="center";
    wrap.style.position="relative";
    wrap.style.width="100%";
    if(sel.style.flex)wrap.style.flex=sel.style.flex;
    if(sel.style.minWidth)wrap.style.minWidth=sel.style.minWidth;

    const btn=document.createElement("button");
    btn.type="button";
    btn.className="b sec-b pk-picker-trigger";
    btn.disabled=!!sel.disabled;

    const lbl=document.createElement("span");
    const cur=sel.options[sel.selectedIndex]||sel.options[0];
    const initTxt=cur?cur.textContent:"— Escolher —";
    lbl.textContent=initTxt;
    btn.title=initTxt;
    lbl.style.overflow="hidden";
    lbl.style.textOverflow="ellipsis";
    lbl.style.whiteSpace="nowrap";

    const arrow=document.createElement("span");
    arrow.textContent="▾";
    arrow.style.flexShrink="0";

    btn.appendChild(lbl);
    btn.appendChild(arrow);
    btn.onclick=e=>{
      e.stopPropagation();
      openOptionPickerModal(sel,btn);
    };

    sel.parentNode.insertBefore(wrap,sel);
    wrap.appendChild(btn);
    wrap.appendChild(sel);
  });
}

let _pkConvDepth=0;
function wrapUiFn(fnName){
  const orig=window[fnName];
  if(typeof orig==="function"){
    window[fnName]=function(){
      // v1.68: renders aninhados (render -> renderLab/renderParty/...) convertem os selects uma única vez, no fim do mais externo
      _pkConvDepth++;
      try{return orig.apply(this,arguments)}
      finally{_pkConvDepth--;if(_pkConvDepth===0)convertSelectsToModalButtons(document)}
    };
  }
}

["render","renderBox","renderLab","renderParty","bag","shop","trainer","dgui","tradeui","legTradeUi","breedingUi","transferCenterUi","apostarUi","ticketShopUi","upd","fillAdm","setAdmTab","renderAdmItems"].forEach(wrapUiFn);

const _pkObserver=new MutationObserver(mutations=>{
  let needsSync=false;
  for(const m of mutations){
    if(m.type==="childList"&&m.addedNodes.length){
      for(const node of m.addedNodes){
        if(node.nodeType===1&&(node.matches?.('select:not([data-pk-modal-init="1"])')||node.querySelector?.('select:not([data-pk-modal-init="1"])'))){
          needsSync=true;
          break;
        }
      }
    }else if(m.type==="attributes"&&m.target?.tagName==="SELECT"){
      syncModalButtonForSelect(m.target);
    }
    if(needsSync)break;
  }
  if(needsSync)convertSelectsToModalButtons(document);
});
_pkObserver.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["disabled"]});

convertSelectsToModalButtons(document);
