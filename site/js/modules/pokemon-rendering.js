// @part Ovos, laboratório, renderização de Lab/Party/Box

// v2.67: XP concedido pelo laboratorio conforme a raridade do ovo (adotar e chocar usam o mesmo valor)
const EGG_RARITY_XP=[5,7,10,15,20];
const eggRarityXp=e=>{const r=Math.floor(Number(e&&e.r));return Number.isFinite(r)&&r>=0&&r<EGG_RARITY_XP.length?EGG_RARITY_XP[r]:EGG_RARITY_XP[0]};
function egg(){
  if(Math.random()<0.03){const d=STARTER_POOL[Math.random()*STARTER_POOL.length|0];return{t:"egg",src:"starter",d,r:6,need:NEED[6],p:0,h:Math.random()*360|0,f:Math.random()*SHP.length|0}}// v2.62: 3% de chance de ovo Starter
  const b=tb("r")+(S.bu>Date.now()?20:0),x=Math.random()*100,r=x<1+b*.05?4:x<6+b*.12?3:x<16+b*.5?2:x<46+b?1:0,p=POOL[r];
  return{t:"egg",src:"lab",d:p[Math.random()*p.length|0],r,need:NEED[r],p:0,h:Math.random()*360|0,f:Math.random()*SHP.length|0}
}
function newLab(){const cap=Math.min(6,Math.max(3,S.labCap||3));S.lab=Array.from({length:cap},()=>egg());S.lt=Date.now()+30000;render()}
const xn=lv=>{
  const current=Math.max(1,Math.floor(+lv||1)),steps=current-1,base=Math.max(1,Math.floor((5+1.2+1/20)/2));
  return Math.ceil((base+Math.floor(steps*steps/4)+steps)*1.3);
};

const MON_SRC_LABELS={lab:"Obtido em Laborat\u00f3rio",starter:"Escolha Inicial",tallgrass:"Obtido na Grama Alta",breeding:"Obtido no Breeding",eggchange:"Obtido no Eggchange",dungeon:"Obtido em Dungeons",trade:"Obtido em Trocas",explore:"Obtido em Explora\u00e7\u00e3o",transfer:"Recebido via Transfer",admin:"Concedido (Admin)"};
const monSrcHtml=c=>{const l=MON_SRC_LABELS[c&&c.src];return l?`<small style="font-size:10.5px;opacity:.68;text-align:center;width:100%">${l}</small>`:""};
function mon(c,i,w){
  const rar=(c.t==="mon"&&isMega(c.d))?5:c.r;
  const x=Math.min(100,(c.xp/xn(c.lv))*100);
  return`<div class="card${c.t==="mon"?(c.fey?" is-fey":c.s?" is-shiny":""):""}${c.mn?" is-main":""}${isLegGlow(c)?" is-leg":""}" ${w=="box"?`data-box-i="${i}" `:""}${w=="party"?`onclick="play(${i})"`:""} style="border-color:${RC[rar]}">
    ${c.mn?'<span class="mn-tag">⭐ Main</span>':""}<span class="dex-tag">${dexLabel(c)}</span>
    <span class="rar-tag" style="background:${RC[rar]}">${RN[rar]}</span>
    <div class="dot" style="background:${RC[rar]}"><div class="dot-in${c.fey?" fey-sprite-wrap":""}" style="background:${TC[TYP[c.d-1][0]]}"><img crossorigin="anonymous" loading="lazy" decoding="async" src="${creatureSpriteUrl(c)}" alt="" onload="applySpriteBgColor(this,${c.d},${c.s?1:0})" onerror="fallbackCreatureSprite(this,${c.d},${c.s?1:0})"></div></div>
    <b>${monNameHtml(c)} ${genderBadge(c)}${c.nh?ownDot(c.had):""}</b>
    <div class="ty">${tyi(c.d)}</div>
    ${c.it&&IT[c.it]?`<small title="${esc(formatItemDescription(IT[c.it][2],IT[c.it][3]))}">🎒 ${IT[c.it][0]}</small>`:""}
    <div style="width:100%;background:var(--bg);border:1.5px solid var(--bd);border-radius:10px;padding:5px 8px;display:flex;flex-direction:column;gap:4px">
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px">
        <b style="color:var(--ac);font-size:13.5px">Nv ${c.lv}</b>
        <b style="font-size:11.5px;color:var(--tx)">${c.xp||0}/${xn(c.lv)} XP</b>
      </div>
      <div class="bar" style="height:9px"><i style="width:${x}%"></i></div>
    </div>
    ${monSrcHtml(c)}
    ${adm()?`<div class="adm"><button class="b" title="Diminuir 10 níveis" onclick="event.stopPropagation();lvl('${w}',${i},-10)">−10</button><button class="b" title="Diminuir 1 nível" onclick="event.stopPropagation();lvl('${w}',${i},-1)">−</button><button class="b" title="Aumentar 1 nível" onclick="event.stopPropagation();lvl('${w}',${i},1)">+</button><button class="b" title="Aumentar 10 níveis" onclick="event.stopPropagation();lvl('${w}',${i},10)">+10</button></div>`:""}
    ${evb(c,w,i)}
    ${w=="box"?`<select onclick="event.stopPropagation()" onchange="eqP('box',${i},this.value)" style="width:100%;font-size:11px;padding:4px">${opts(["x","xm","mk","w","dx","bx","gift","br","ev"],c.it)}</select>`:""}
    ${w=="party"?`<div class="btn-row">${mainBtn(c,"party",i,"sec-b")}${c.mn?"":`<button class="b sec-b" onclick="event.stopPropagation();store(${i})">Guardar</button>`}</div>`:`<div class="btn-row"><button class="b" onclick="event.stopPropagation();take(${i})"${S.party.length>=6?" disabled":""}>Transferir</button></div>`}
  </div>`
}

const BOX_COLLATOR=new Intl.Collator("pt-BR");
const boxRarityValue=c=>c&&c.t==="mon"&&isMega(c.d)?5:Math.max(0,Math.floor(Number(c&&c.r)||0));

// v2.49: Mega herda a posicao da forma base (aparece logo a direita dela)
const boxDexKey=d=>!d?9999:isMega(d)?(MEGA_BASE[d]||9999):d;
// v2.50: posse completa do treinador (Party, Box, expedicoes, trocas, criacao; Mega conta como forma base)
const boxOwnedDexIds=()=>ownedSpecies();
// v2.50: EV[d] e um par [forma, nivel] - o nivel NAO e uma especie; usa a mesma forma do evl()
const boxEvoTargets=d=>[...(EV[d]?[EV[d]]:[]),...(EX[d]||[]),...(SPECIAL_EVOLUTIONS[d]||[])].map(e=>Array.isArray(e)?e[0]:e).filter(n=>Number.isInteger(n)&&n>0);
function sortBoxList(list,mode){
  const lvKey=c=>!c||c.t==="egg"?9999:(c.lv||1);
  const mapped=list.map((c,i)=>({c,i}));
  if(mode=="levelasc")return mapped.sort((a,b)=>lvKey(a.c)-lvKey(b.c)||(a.c.xp||0)-(b.c.xp||0)||boxDexKey(a.c.d)-boxDexKey(b.c.d)||a.i-b.i);
  if(mode=="level")return mapped.sort((a,b)=>(b.c.lv||1)-(a.c.lv||1)||(b.c.xp||0)-(a.c.xp||0)||(a.c.d||9999)-(b.c.d||9999)||a.i-b.i);
  if(mode=="shiny")return mapped.sort((a,b)=>(b.c.s?1:0)-(a.c.s?1:0)||(a.c.d||9999)-(b.c.d||9999)||(b.c.lv||1)-(a.c.lv||1)||a.i-b.i);
  if(mode=="fey")return mapped.sort((a,b)=>(b.c.fey?1:0)-(a.c.fey?1:0)||(a.c.d||9999)-(b.c.d||9999)||(b.c.lv||1)-(a.c.lv||1)||a.i-b.i);
  if(mode=="alpha")return mapped.sort((a,b)=>BOX_COLLATOR.compare(N[a.c.d-1]||"",N[b.c.d-1]||"")||(a.c.d||9999)-(b.c.d||9999)||a.i-b.i);
  if(mode=="rarity")return mapped.sort((a,b)=>boxRarityValue(b.c)-boxRarityValue(a.c)||(b.c.lv||1)-(a.c.lv||1)||(a.c.d||9999)-(b.c.d||9999)||a.i-b.i);
  return mapped.sort((a,b)=>boxDexKey(a.c.d)-boxDexKey(b.c.d)||(isMega(a.c.d)?1:0)-(isMega(b.c.d)?1:0)||(a.c.d||9999)-(b.c.d||9999)||a.i-b.i);
}

function boxEgg(c,i){
  const rarity=Math.max(0,Math.min(4,Math.floor(+c.r||0))),req=Math.max(1,+c.need||NEED[rarity]||4),progress=Math.max(0,Math.min(100,(+c.p||0)/req*100)),revealed=!!c.rv||S.va>Date.now();
  let info="<small>Ovo misterioso</small>";
  if(revealed)info=`<small style="color:${RC[rarity]}"><b>${esc(N[c.d-1]||"Pokémon")}</b> · ${RN[rarity]}</small>${tyi(c.d)}`;
  else{const parts=[];if(S.vr>Date.now())parts.push(`<small style="color:${RC[rarity]}"><b>${RN[rarity]}</b></small>`);if(S.vt>Date.now())parts.push(tyi(c.d));if(parts.length)info=parts.join("")}
  return`<div class="card box-egg-card" data-box-i="${i}" style="border-color:${RC[rarity]};cursor:default">${c.mn?'<span class="mn-tag">⭐ Main</span>':""}<span class="rar-tag" style="background:${RC[rarity]}">${RN[rarity]}</span><div style="font-size:42px;line-height:1.1;margin:8px 0">${eg(c)}</div>${info}<div style="width:100%;background:var(--bg);border:1.5px solid var(--bd);border-radius:10px;padding:5px 8px;display:flex;flex-direction:column;gap:4px"><b style="font-size:12px">🥚 Aquecimento: ${c.p||0}/${req}</b><div class="bar" style="height:9px"><i style="width:${progress}%"></i></div></div><button class="b" onclick="event.stopPropagation();take(${i})"${S.party.length>=6?" disabled":""}>🥚 Transferir Ovo para Party</button></div>`;
}
function boxItem(c,i){if(c&&c.t==="egg")return boxEgg(c,i);if(c&&c.t==="mon")return mon(c,i,"box");return'<div class="card" style="cursor:default"><b>⚠ Registro não identificado</b><small>Este registro não pode ser transferido.</small></div>'}

// v1.68: a Box renderiza em lotes (rolagem infinita) para não manter dezenas de milhares de nós no DOM
const BOX_PAGE=120;let BOX_LIMIT=BOX_PAGE,BOX_KEY="",BOX_LIST=[],_boxObs=null;
function boxUnload(){if(_boxObs){_boxObs.disconnect();_boxObs=null}const el=$("box");if(el)el.replaceChildren()}
function boxMoreHtml(total){return`<div id="BOX_MORE" class="mut" style="grid-column:1/-1;text-align:center;padding:14px 0">Mostrando ${Math.min(BOX_LIMIT,total)} de ${total} · role para carregar mais <button class="b sec-b" style="margin-left:8px" onclick="boxLoadMore()">Carregar mais</button></div>`}
function boxLoadMore(){
  const more=$("BOX_MORE");if(!more||!$("B").classList.contains("on"))return;
  const from=BOX_LIMIT;BOX_LIMIT+=BOX_PAGE;
  const chunk=BOX_LIST.slice(from,BOX_LIMIT).map(({c,i})=>boxItem(c,i)).join("");
  more.insertAdjacentHTML("beforebegin",chunk);
  if(BOX_LIMIT>=BOX_LIST.length){more.remove();if(_boxObs){_boxObs.disconnect();_boxObs=null}}
  else{more.outerHTML=boxMoreHtml(BOX_LIST.length);boxWatchMore()}
}
function boxWatchMore(){
  if(_boxObs){_boxObs.disconnect();_boxObs=null}
  const el=$("BOX_MORE");if(!el||!("IntersectionObserver" in window))return;
  _boxObs=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))boxLoadMore()},{rootMargin:"700px 0px"});
  _boxObs.observe(el);
}
function renderBox(){
  if(!$("B").classList.contains("on"))return;
  const q=($("BXQ")?.value||"").trim().toLowerCase(),f=$("BXF")?.value||"all",sMode=$("BXS")?.value||"dex",onlyDup=!!$("BX_DUP")?.checked,counts={},evoOwn=f=="evo"?boxOwnedDexIds():null,megaOwn=f=="evo"?new Set(allMonObjs().filter(m=>m&&m.t==="mon").map(m=>m.d)):null;
  if(onlyDup)[...S.party,...S.box].forEach(c=>{if(c&&c.t=="mon")counts[c.d]=(counts[c.d]||0)+1});
  const a=sortBoxList(S.box,sMode).filter(({c})=>{
    const name=(N[c.d-1]||"").toLowerCase(),num=String(c.d),rarity=boxRarityValue(c);
    return(!q||name.includes(q)||num.includes(q.replace(/^#/,"")))&&(f=="all"||(f=="common"&&rarity==0)||(f=="uncommon"&&rarity==1)||(f=="rare"&&rarity==2)||(f=="epic"&&rarity==3)||(f=="legend"&&rarity==4)||(f=="mega"&&c.t==="mon"&&isMega(c.d))||(f=="shiny"&&c.s)||(f=="fey"&&c.fey)||(f=="evo"&&c.t==="mon"&&(boxEvoTargets(c.d).some(t=>!evoOwn.has(t))||(MEGA_BY_BASE[c.d]||[]).some(t=>!megaOwn.has(t)))))&&(!onlyDup||counts[c.d]>1)
  });
  const boxKey=[q,f,sMode,onlyDup].join("|");if(boxKey!==BOX_KEY){BOX_KEY=boxKey;BOX_LIMIT=BOX_PAGE}
  const mi=S.box.findIndex(c=>c&&c.mn);
  if(mi>=0){const k=a.findIndex(x=>x.i===mi);if(k>=0)a.splice(k,1);a.unshift({c:S.box[mi],i:mi})}
  const cap=S.boxCap||100,tiers=[250,500,750,1000,1500,2000],costs=[1000,1500,2000,2500,3000,3500],pokemonCount=S.box.reduce((n,c)=>n+(c&&c.t==="mon"?1:0),0),eggCount=S.box.reduce((n,c)=>n+(c&&c.t==="egg"?1:0),0);
  const next=tiers.findIndex(v=>v>cap),el=$("BOX_CAPACITY");
  if(el)el.innerHTML=`<b>📦 Box: ${pokemonCount} Pokémon${eggCount?` · ${eggCount} ovo${eggCount===1?"":"s"}`:""} (${S.box.length}/${cap} espaços)</b>${next>=0?`<button class="b sec-b" onclick="upgradeBoxCapacity()"${S.co<costs[next]?" disabled":""}>⬆️ Aumentar para ${tiers[next]} · 🪙 ${costs[next]}</button>`:`<span class="mut">✓ Capacidade máxima</span>`}`;
  BOX_LIST=a;
  $("box").innerHTML=a.length?a.slice(0,BOX_LIMIT).map(({c,i})=>boxItem(c,i)).join("")+(a.length>BOX_LIMIT?boxMoreHtml(a.length):""):'<p class="mut">Nenhum Pokémon encontrado.</p>';
  boxWatchMore();
}

function renderHeader(){
  if(typeof admRefreshAccess==="function")admRefreshAccess();
  const readyOffers=(S.tr||[]).filter(t=>Date.now()>=t.end).length;
  const isAdminName=adminNameCandidate(),isAdm=adm();
  const tName=(S.name||"").trim()||"Pokémon Explorers";
  $("pc").textContent=`(${S.party.length}/6)`;
  $("tsc").textContent=(S.tr||[]).length?`(${S.tr.length}/${maxTradeSlots()}${readyOffers?" 🔔":""})`:"";
  document.title=tName;
  $("TN").textContent=S.name||"";
  $("AB").textContent=isAdm?"🛡️":"";
  $("AT").hidden=!isAdm;
  $("AT").style.display=isAdm?"":"none";
  $("A").hidden=!isAdm;
  if(!isAdm&&$("A").classList.contains("on"))$("L").click();
  $("CO").textContent=S.co;
  if($("TLV"))$("TLV").textContent=`Nv ${S.tlv||1}`;
  if($("TLX"))$("TLX").textContent=`(${S.txp||0}/${trainerXn(S.tlv||1)})`;
  const mxEn=maxEnergy();
  if(S.en>mxEn)S.en=mxEn;
  $("EN").textContent=`${S.en}/${mxEn}`;
  $("ENT").textContent=(S.enMaxExp>Date.now())?`(+${S.enMaxBonus} · ${fmt(S.enMaxExp-Date.now())})`:"";
}

function labEggChanceData(){
  const bonus=Math.max(0,Number(tb("r")||0)+(S.bu>Date.now()?20:0));
  const cutoffs=[46+bonus,16+bonus*.5,6+bonus*.12,1].map(x=>Math.max(0,Math.min(100,x)));
  for(let i=1;i<cutoffs.length;i++)cutoffs[i]=Math.min(cutoffs[i],cutoffs[i-1]);
  const rarity=[100-cutoffs[0],cutoffs[0]-cutoffs[1],cutoffs[1]-cutoffs[2],cutoffs[2]-cutoffs[3],cutoffs[3]].map(x=>Math.max(0,x));
  const shiny=Math.max(0,Math.min(100,1+Number(tb("s")||0)));
  const fey=(100-shiny)*.01;
  return{rarity,shiny,fey,rarityBonus:bonus,shinyBonus:Number(tb("s")||0)};
}
function renderLabChanceLegend(){
  const el=$("LB_CHANCES");if(!el)return;
  const p=labEggChanceData(),fmtChance=n=>`${n.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}%`;
  el.innerHTML=`<h3>📊 Chances dos ovos</h3><div class="lab-chance-grid">${["Comum","Incomum","Raro","Épico","Lendário"].map((name,i)=>`<div class="lab-chance-item" style="--egg-rarity:${RC[i]}"><span>${name}</span><b>${fmtChance(p.rarity[i])}</b></div>`).join("")}<div class="lab-chance-item shiny"><span>✨ Shiny</span><b>${fmtChance(p.shiny)}</b></div><div class="lab-chance-item fey"><span>Galaxy</span><b>${fmtChance(p.fey)}</b></div></div><small>Probabilidades atuais na geração/eclosão. Bônus de raridade (não afeta Lendários): +${p.rarityBonus}%${p.shinyBonus?` · Bônus Shiny: +${p.shinyBonus}%`:""}. Shiny e Galaxy não podem ocorrer juntos.</small>`;
}

function renderLab(){
  if(!$("L").classList.contains("on"))return;
  const nowR=Date.now(),allVis=S.va>nowR,showTy=S.vt>nowR,showRa=S.vr>nowR,ownedLab=ownedSpecies();
  $("lab").innerHTML=S.lab.map((e,i)=>{
    if(e.a)return`<div class="card empty">Adotado</div>`;
    const rev=e.rv||allVis;
    let info="<small>Ovo Misterioso</small>";
    if(rev)info=`<small style="color:${RC[e.r]}"><b>${N[e.d-1]}</b>${ownDot(ownedLab.has(isMega(e.d)?MEGA_BASE[e.d]:e.d),isMega(e.d)?MEGA_BASE[e.d]:e.d)} · ${RN[e.r]}</small>${tyi(e.d)}`;
    else{
      const parts=[];
      if(showRa)parts.push(`<small style="color:${RC[e.r]}"><b>${RN[e.r]}</b></small>`);
      if(showTy)parts.push(tyi(e.d));
      if(parts.length)info=parts.join("");
    }
    return`<div class="card" style="cursor:default">${eg(e)}${info}${!rev&&vk()?`<button class="b sec-b" onclick="reveal(${i})">🔍 Revelar</button>`:""}<button class="b" style="width:100%" onclick="adopt(${i})"${S.party.length>=6?" disabled":""}>Adotar</button></div>`;
  }).join("");
  const cap=S.labCap||3;
  $("LB_UPG").innerHTML=cap<6?`<button class="b sec-b" onclick="upgradeLabSlots()"${S.co<labSlotCost()?" disabled":""}>➕ Slot (${cap}/6) · 🪙 ${labSlotCost()}</button>`:`<span class="mut">✓ Máx. 6</span>`;
  const labItems=[...Object.keys(S.inv).filter(k=>S.inv[k]>0&&IT[k]&&IT[k][2]=="b").map(k=>`<button class="b" onclick="boost('${k}')">✨ ${IT[k][0]} (×${S.inv[k]})</button>`),...Object.keys(S.inv).filter(k=>S.inv[k]>0&&IT[k]&&IT[k][2]=="z").map(k=>`<button class="b" onclick="revealAll('${k}')">🔮 ${IT[k][0]} (×${S.inv[k]})</button>`)];
  $("LB_IT").innerHTML=labItems.join("");
  renderLabChanceLegend();
  $("BU").textContent=S.bu>Date.now()?"✨ Boost de raridade: "+fmt(S.bu-Date.now()):"";
  const rstCost=getResetLabCost(),rstBtn=$("RST_BTN");
  if(rstBtn){
    const rem=S.labRstExp&&S.labRstExp>Date.now()?` · ${fmt(S.labRstExp-Date.now())}`:"";
    rstBtn.textContent=`🔄 Renovar (🪙 ${rstCost}${rem})`;
    rstBtn.disabled=S.co<rstCost;
  }
}

function renderParty(){
  if(!$("P").classList.contains("on"))return;
  $("ORD_BTN").textContent=REORDER_MODE?"✓ Concluir":"↕️ Reordenar";
  $("ORD_MSG").textContent=REORDER_MODE?(ORD_PICK>=0?`Slot #${ORD_PICK+1} selecionado. Toque no destino.`:"Toque em dois slots para trocar."):"";
  $("party").innerHTML=Array.from({length:6},(_,i)=>{
    const c=S.party[i];
    if(!c||typeof c!=="object"||(c.t!=="egg"&&c.t!=="mon"))return`<div class="card empty">Slot vazio</div>`;
    const onClk=REORDER_MODE?`onclick="swapParty(${i})"`:`onclick="play(${i})"`;
    const selCls=REORDER_MODE&&ORD_PICK===i?" sel-ord":"";
    if(c.t=="egg"){
      const req=c.need||NEED[c.r]||4,pct=Math.min(100,((c.p||0)/req)*100);
      return`<div class="card${selCls}${c.mn?" is-main":""}" ${onClk}>${c.mn?'<span class="mn-tag">⭐ Main</span>':""}${eg(c)}<div style="width:100%;background:var(--bg);border:1.5px solid var(--bd);border-radius:10px;padding:5px 8px;display:flex;flex-direction:column;gap:4px"><div style="display:flex;justify-content:space-between;align-items:center;font-size:12px"><b style="color:var(--ac)">Ovo</b><b style="color:var(--tx)">${c.p||0}/${req} XP</b></div><div class="bar" style="height:9px"><i style="width:${pct}%"></i></div></div>${REORDER_MODE?`<small>Slot ${i+1}</small>`:`<button class="b">🔥 Aquecer</button>${adm()?`<button class="b ok-b" onclick="event.stopPropagation();hatch(${i})">⚡ Eclodir</button>`:""}`}</div>`;
    }
    return mon(c,i,"party").replace('<div class="card',`<div class="card${selCls}`).replace(`onclick="play(${i})"`,onClk);
  }).join("");
}

// Galaxy: aplica a máscara de galáxia no formato exato de cada sprite (usa o próprio sprite como mask-image).
(function feyGalaxyMask(){
  const sync=w=>{const img=w.querySelector("img");const src=img&&img.getAttribute("src");if(!src){w.style.removeProperty("--fey-mask");return}const v=`url("${new URL(src,location.href).href.replace(/"/g,"%22")}")`;if(w.style.getPropertyValue("--fey-mask")!==v)w.style.setProperty("--fey-mask",v)};
  const scan=root=>{if(!root||root.nodeType!==1)return;if(root.classList.contains("fey-sprite-wrap"))sync(root);root.querySelectorAll(".fey-sprite-wrap").forEach(sync)};
  // v2.04: escaneia só os nós adicionados / sprites alterados (antes varria o body inteiro a cada mutação, até a do rodapé a cada segundo)
  const start=()=>{scan(document.body);let pend=false;const roots=new Set();new MutationObserver(ms=>{
    for(const m of ms){
      if(m.type==="attributes"){const t=m.target,w=t.classList&&t.classList.contains("fey-sprite-wrap")?t:(t.closest&&t.closest(".fey-sprite-wrap"));if(w)roots.add(w)}
      else for(const n of m.addedNodes)if(n.nodeType===1)roots.add(n);
    }
    if(pend||!roots.size)return;pend=true;
    requestAnimationFrame(()=>{pend=false;const list=[...roots];roots.clear();list.forEach(r=>{if(r.isConnected)scan(r)})});
  }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["src","class"]})};
  document.body?start():document.addEventListener("DOMContentLoaded",start);
})();
