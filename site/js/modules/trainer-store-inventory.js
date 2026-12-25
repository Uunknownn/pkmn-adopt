// @part Perfil do treinador, loja, inventário, vender, usar itens

function renderTrainerEquipmentTop(){
  const box=$("TEQ_TOP");
  if(!box)return;
  const item=S.eq[0]&&IT[S.eq[0]];
  box.innerHTML=`<div class="trainer-equipment-top-control"><select aria-label="Equipamento do Treinador" onchange="eqT(0,this.value)">${opts(["r","s","t","m","d","tx","hc","tk","bb"],S.eq[0])}</select></div>${item?`<p class="trainer-equipment-effect" role="status">${formatItemDescription(item[2],item[3])}</p>`:""}`;
}

function trainer(){
  const mons=allMonObjs().filter(c=>c&&c.t=="mon"),
    unique=new Set(mons.map(c=>isMega(c.d)?MEGA_BASE[c.d]:c.d)).size,shinies=mons.filter(c=>c.s),uniqueShinies=new Set(shinies.map(c=>c.d)).size,
    legs=mons.filter(c=>c.r>=4||LGf(c.d)),uniqueLegs=new Set(legs.map(c=>c.d)).size,
    best=mons.slice().sort((a,b)=>b.lv-a.lv||b.r-a.r||(b.s||0)-(a.s||0))[0],
    eggs=S.party.filter(c=>c.t=="egg").length,thm=S.thm||{skin:"auto",ac:"#e11d48",bg:"#eef1f6",card:"#ffffff"};
  const bonusCards=[
    ["Energia",`${S.en}/${maxEnergy()} ⚡`],
    ["XP por Treino",`${trainerLevelBonus()+tb("tx")} XP (Nv ${S.tlv||1}${tb("tx")?` + ${tb("tx")} equip.`:""})`],
    ["Ovos Raros",`+${tb("r")}%${S.bu>Date.now()?" (+20% Boost)":""}`],
    ["Chance Shiny",`${1+tb("s")}%`],
    ["Tempo Dungeon",`-${Math.min(75,tb("t"))}%`],
    ["Moedas Dungeon",`+${tb("m")}%`],
    ["Quantidade de Itens Dungeon",`+${tb("d")}%`],
    ["Cliques ao aquecer ovos",`+${tb("hc")} por clique`]
  ];
  if(S.enMaxExp>Date.now())bonusCards.push(["Bônus Energia Máx.",`+${S.enMaxBonus} ⚡ (${fmt(S.enMaxExp-Date.now())})`]);
  if(cokePopActive())bonusCards.push(["Coke Pop 🥤",`Energia dos itens em dobro (${fmt(S.cpExp-Date.now())})`]);
  if(trainerXpBoostActive())bonusCards.push(["XP Treinador (2×)",`Ativo (${fmt(S.txpBoostExp-Date.now())})`]);
  $("TR").innerHTML=`
    <h3>Bônus Ativos</h3>
    <div class="grid" style="margin-bottom:10px">${bonusCards.map(([a,b])=>`<div class="card" style="cursor:default"><small>${a}</small><b>${b}</b></div>`).join("")}</div>
    <h3>Aparência</h3>
    <div class="ap">
      <select onchange="setTheme('skin',this.value)">
        <optgroup label="Básicos"><option value="auto"${thm.skin=="auto"?" selected":""}>Automático</option><option value="light"${thm.skin=="light"?" selected":""}>Claro</option><option value="dark"${thm.skin=="dark"?" selected":""}>Escuro</option><option value="ocean"${thm.skin=="ocean"?" selected":""}>Oceano</option><option value="forest"${thm.skin=="forest"?" selected":""}>Floresta</option><option value="royal"${thm.skin=="royal"?" selected":""}>Real</option><option value="sunset"${thm.skin=="sunset"?" selected":""}>Pôr do Sol</option><option value="sakura"${thm.skin=="sakura"?" selected":""}>Sakura</option><option value="lavender"${thm.skin=="lavender"?" selected":""}>Lavanda</option><option value="mint"${thm.skin=="mint"?" selected":""}>Menta</option></optgroup><optgroup label="Escuros"><option value="midnight"${thm.skin=="midnight"?" selected":""}>Meia-noite</option><option value="volcano"${thm.skin=="volcano"?" selected":""}>Vulcânico</option><option value="aurora"${thm.skin=="aurora"?" selected":""}>Aurora</option><option value="obsidian"${thm.skin=="obsidian"?" selected":""}>Obsidiana</option><option value="cyberpunk"${thm.skin=="cyberpunk"?" selected":""}>Cyberpunk</option><option value="abyss"${thm.skin=="abyss"?" selected":""}>Abissal</option><option value="crimson"${thm.skin=="crimson"?" selected":""}>Carmesim</option></optgroup><optgroup label="✨ Pokémon (escuros)"><option value="gengar"${thm.skin=="gengar"?" selected":""}>Gengar (Sombra)</option><option value="umbreon"${thm.skin=="umbreon"?" selected":""}>Umbreon (Lua)</option><option value="rayquaza"${thm.skin=="rayquaza"?" selected":""}>Rayquaza (Céu)</option><option value="mewtwo"${thm.skin=="mewtwo"?" selected":""}>Mewtwo (Psíquico)</option><option value="lucario"${thm.skin=="lucario"?" selected":""}>Lucario (Aura)</option><option value="darkrai"${thm.skin=="darkrai"?" selected":""}>Darkrai (Pesadelo)</option></optgroup><optgroup label="🌌 Galáxias (escuros)"><option value="nebula"${thm.skin=="nebula"?" selected":""}>Nebulosa</option><option value="milkyway"${thm.skin=="milkyway"?" selected":""}>Via Láctea</option><option value="blackhole"${thm.skin=="blackhole"?" selected":""}>Buraco Negro</option><option value="andromeda"${thm.skin=="andromeda"?" selected":""}>Andrômeda</option></optgroup><optgroup label="🔥 Elementos (escuros)"><option value="inferno"${thm.skin=="inferno"?" selected":""}>Fogo (Inferno)</option><option value="tide"${thm.skin=="tide"?" selected":""}>Água (Maré)</option><option value="jungle"${thm.skin=="jungle"?" selected":""}>Planta (Selva)</option><option value="storm"${thm.skin=="storm"?" selected":""}>Elétrico (Tempestade)</option><option value="glacier"${thm.skin=="glacier"?" selected":""}>Gelo (Glacial)</option><option value="dragon"${thm.skin=="dragon"?" selected":""}>Dragão</option></optgroup><optgroup label="FastBootstrap (Atlassian Design)"><option value="fastbootstrap"${thm.skin=="fastbootstrap"?" selected":""}>FastBootstrap (Claro)</option><option value="fastbootstrap-dark"${thm.skin=="fastbootstrap-dark"?" selected":""}>FastBootstrap (Escuro)</option></optgroup><optgroup label="Pokémon (claros)"><option value="pokeball"${thm.skin=="pokeball"?" selected":""}>Poké Bola (vermelho e branco)</option><option value="pikachu"${thm.skin=="pikachu"?" selected":""}>Pikachu (amarelo e preto)</option><option value="bulbasaur"${thm.skin=="bulbasaur"?" selected":""}>Bulbasaur (verde e azul)</option><option value="charmander"${thm.skin=="charmander"?" selected":""}>Charmander (laranja e creme)</option><option value="squirtle"${thm.skin=="squirtle"?" selected":""}>Squirtle (azul e creme)</option></optgroup><option value="custom"${thm.skin=="custom"?" selected":""}>Personalizado</option>
      </select>
      <label class="appearance-toast-setting"><input type="checkbox" ${thm.hideToasts?"checked":""} onchange="setTheme('hideToasts',this.checked)"> Desativar todas as mensagens flutuantes</label>
      <select aria-label="Formato das bordas" onchange="setTheme('radius',this.value)">
        <option value="rounded"${(thm.radius||"rounded")==="rounded"?" selected":""}>Bordas: Arredondadas</option>
        <option value="square"${thm.radius==="square"?" selected":""}>Bordas: Quadradas</option>
      </select>
      <select aria-label="Layout do jogo" onchange="setTheme('layout',this.value)">
        <option value="default"${(thm.layout||"default")==="default"?" selected":""}>Layout: Padrão</option>
        <option value="minimal"${thm.layout==="minimal"?" selected":""}>Layout: Minimalista</option>
      </select>
      <label class="mut" style="display:flex;align-items:center;gap:4px">Destaque <input type="color" value="${thm.ac||"#e11d48"}" onchange="setTheme('ac',this.value)" style="width:32px;height:28px;padding:0;border:0"></label>
      <label class="mut" style="display:flex;align-items:center;gap:4px">Fundo <input type="color" value="${thm.bg||"#eef1f6"}" onchange="setTheme('bg',this.value)" style="width:32px;height:28px;padding:0;border:0"></label>
      <label class="mut" style="display:flex;align-items:center;gap:4px">Cards <input type="color" value="${thm.card||"#ffffff"}" onchange="setTheme('card',this.value)" style="width:32px;height:28px;padding:0;border:0"></label>
    </div>
    <h3>Estatísticas de ${esc(S.name||"")}</h3>
    <div class="grid">${[
      ["Pokémon",mons.length],["Pokédex",`${unique}/${POKEDEX_TOTAL} (${(unique/POKEDEX_TOTAL*100).toFixed(1).replace(".",",")}%)`],["Ovos na Party",eggs],["Ovos adotados",S.st.egAdopted||0],
      ["Shinies",shinies.length],["Shinies únicos",uniqueShinies],["Lendários",legs.length],["Lendários únicos",uniqueLegs],
      ["Trocas",S.st.trades||0],["Interações",S.st.w],["Moedas gastas","🪙 "+S.st.sp],
      ["Mais forte",best?`${best.s?"✨ ":""}${N[best.d-1]} Nv ${best.lv}`:"—"],
      ["Dungeons",S.st.dn],["Tempo em dungeons",Math.round(S.st.dm*10)/10+" min"]
    ].map(([a,b])=>`<div class="card" style="cursor:default"><small>${a}</small><b>${b}</b></div>`).join("")}</div>`;
}

const DU={},SH_OPEN={};
function toggleShopCat(id){
  SH_OPEN[id]=!SH_OPEN[id];
  shop();
}
const BUYBACK_LIMIT=50;
const buybackStackKey=(id,item)=>String(id)+"|"+JSON.stringify(item||null);
const buybackStackQty=entry=>(entry?.lots||[]).reduce((sum,lot)=>sum+Math.max(0,Math.floor(Number(lot.qty)||0)),0);
const buybackStackTotal=entry=>(entry?.lots||[]).reduce((sum,lot)=>sum+Math.max(0,Math.floor(Number(lot.qty)||0))*Math.max(0,Math.floor(Number(lot.price)||0)),0);
const buybackLastSoldAt=entry=>(entry?.lots||[]).reduce((latest,lot)=>Math.max(latest,Number(lot.soldAt)||0),0);
function trimBuybackStacks(history){
  let total=history.reduce((sum,entry)=>sum+buybackStackQty(entry),0);
  while(total>BUYBACK_LIMIT){
    let oldest=null,owner=null,ownerIndex=-1;
    history.forEach(entry=>(entry.lots||[]).forEach((lot,index)=>{const at=Number(lot.soldAt)||0;if(!oldest||at<Number(oldest.soldAt||0)){oldest=lot;owner=entry;ownerIndex=index}}));
    if(!owner)break;
    if(oldest.qty>1)oldest.qty--;else owner.lots.splice(ownerIndex,1);
    total--;
  }
  for(let i=history.length-1;i>=0;i--){history[i].lots=(history[i].lots||[]).filter(lot=>Math.floor(Number(lot.qty)||0)>0);history[i].qty=buybackStackQty(history[i]);if(!history[i].qty)history.splice(i,1)}
}
function ensureBuybackStacks(){
  let history=Array.isArray(S.buyback)?S.buyback:[];
  if(S.buybackSchema!==2){
    const stacks=[];
    history.forEach(old=>{
      if(!old||typeof old!=="object")return;
      const id=String(old.id||"");if(!id)return;
      const item=Array.isArray(old.item)?old.item.slice():(Array.isArray(IT[id])?IT[id].slice():null),key=buybackStackKey(id,item);
      let stack=stacks.find(entry=>buybackStackKey(entry.id,entry.item)===key);
      if(!stack){stack={id,name:String(old.name||item?.[0]||id),item,lots:[],qty:0};stacks.push(stack)}
      const lots=Array.isArray(old.lots)?old.lots:[{qty:1,price:old.price,soldAt:old.soldAt}];
      lots.forEach(lot=>{const amount=Math.max(1,Math.floor(Number(lot?.qty)||1)),price=Math.max(0,Math.floor(Number(lot?.price??old.price)||0)),soldAt=Math.max(0,Number(lot?.soldAt??old.soldAt)||0);stack.lots.push({qty:amount,price,soldAt})});
    });
    history=stacks;S.buybackSchema=2;S.buyback=history;
  }
  trimBuybackStacks(history);
  return history;
}
function shop(){
  const seen=new Set(),consumableTypes=["c","y","v","b","en","em","cp","ball","potion"];
  const history=ensureBuybackStacks(),ordered=history.slice().sort((a,b)=>itemTypeTierComparator(a.item||IT[a.id]||[],b.item||IT[b.id]||[])||buybackLastSoldAt(b)-buybackLastSoldAt(a));
  const backRows=ordered.length?ordered.map(entry=>{
    const idx=history.indexOf(entry),qty=buybackStackQty(entry),total=buybackStackTotal(entry),latest=entry.lots.reduce((best,lot)=>!best||Number(lot.soldAt)>=Number(best.soldAt)?lot:best,null),unitPrice=Math.max(0,Math.floor(Number(latest?.price)||0)),name=esc(entry.name||entry.item?.[0]||IT[entry.id]?.[0]||entry.id||"Item");
    return`<div class="trainer-shop-row"><div class="trainer-shop-info"><b>${name} ×${qty}</b><small>Mais recente: 🪙 ${unitPrice} · Lote completo: 🪙 ${total}</small></div><div class="trainer-shop-actions"><button class="b" onclick="buyBack(${idx},1)"${S.co<unitPrice?" disabled":""}>Comprar 1 · 🪙 ${unitPrice}</button>${qty>1?`<button class="b ok-b" onclick="buyBack(${idx},${qty})"${S.co<total?" disabled":""}>Comprar lote ×${qty} · 🪙 ${total}</button>`:""}</div></div>`;
  }).join(""):'<p class="hint">Você ainda não vendeu nenhum item.</p>';
  const row=k=>{
    seen.add(k);
    const u=IT[k][1],ty=IT[k][2],isCons=consumableTypes.includes(ty),can10=isCons&&S.co>=u*10;
    return`<div class="trainer-shop-row">
      <div class="trainer-shop-info"><b>${ty==="y"?`<span class="berry-label">${berrySpriteHtml(k)}${IT[k][0]}</span>`:IT[k][0]}</b><small>${formatItemDescription(ty,IT[k][3])} · Bolsa: ${S.inv[k]||0}</small></div>
      <div class="trainer-shop-actions"><button class="b" onclick="buy('${k}',1)"${S.co<u?" disabled":""}>🪙 ${u}</button>${can10?`<button class="b ok-b" onclick="buy('${k}',10)">10× · 🪙 ${u*10}</button>`:""}</div>
    </div>`;
  };
  const cats=[
    ["en","Energia do Treinador",["en"]],
    ["recipes","Receitas do Caldeirão",["caur","caus"]],
    ["trb","Equipamentos (Treinador) · Bônus",["r","s","t","m","d"]],
    ["tx","Equipamentos (Treinador) · Mentoria",["tx"]],
    ["x","Equipamento (Pokémon) · Treino Ativo",["x"]],
    ["ev","Equipamento (Pokémon) · Evolução",["ev"]],
    ["xm","Equipamento (Pokémon) · XP Passivo (Segundo)",["xm"]],
    ["marks","Equipamentos · Marcas (Premium)",["mk","tk"]],
    ["vouchers","Vouchers (Tickets)",["vc"]],
    ["dx","Equipamento (Pokémon) · Dungeons (Uso Único)",["dx"]],
    ["bx","Equipamento (Pokémon) · XP de Combate",["bx"]],
    ["w","Equipamento (Pokémon) · Trade Station",["w"]],
    ["c","Consumíveis de XP",["c"]],
    ["lab","Laboratório & Exploração",["v","b"]],
    ["potion","Poções",["potion"]],
    ["ball","Pokébolas",["ball"]],
    ["y","Berries (Oferta)",["y"]]
  ];
  $("SH").innerHTML=`<p class="hint">Toque em uma categoria abaixo para expandir e visualizar os itens disponíveis.</p>`+cats.map(([cid,title,types])=>{
    const itemsHtml=itemTypeTierSort(Object.keys(IT).filter(k=>!seen.has(k)&&types.includes(IT[k][2])&&!IT[k][4]&&IT[k][1]>0&&!(["caur","caus"].includes(IT[k][2])&&!/1$/.test(k)))).map(row).join("");
    if(!itemsHtml)return"";
    const open=!!SH_OPEN[cid];
    return`<h3 onclick="toggleShopCat('${cid}')" style="cursor:pointer;user-select:none">${open?"▼":"▶"} ${title}</h3><div class="trainer-shop-list" style="display:${open?"grid":"none"}">${itemsHtml}</div>`;
  }).join("")+`<h3>↩️ Comprar de Volta</h3><p class="hint">Os últimos 50 itens vendidos ficam agrupados por tipo. Recompras parciais ou o lote pelo valor recebido na venda.</p><div class="trainer-shop-list">${backRows}</div>`;
}

function bag(){
  const iv=Object.keys(S.inv).filter(k=>S.inv[k]>0&&IT[k]);
  if(!iv.length){$("MO").innerHTML='<p class="mut">Inventário vazio.</p>';return;}
  const seen=new Set();
  const card=k=>{
    seen.add(k);
    const t=IT[k][2],q=S.inv[k],u=sp(k);
    return`<div class="card" data-bag-item="${k}" style="cursor:default;align-items:stretch;text-align:left">
      <span><b>${t==="y"?`<span class="berry-label">${berrySpriteHtml(k)}${IT[k][0]}</span>`:t==="fj"?`<span class="berry-label"><span class="mixer-ico" aria-hidden="true">🧃</span>${IT[k][0]}</span>`:t==="sg"?`<span class="berry-label"><span class="mixer-ico" aria-hidden="true">🧊</span>${IT[k][0]}</span>`:IT[k][0]}</b> <small class="bag-qty">×${q}</small><br><small>${formatItemDescription(t,IT[k][3])}</small></span>
      ${t==="gift"?`<button class="b ok-b" onclick="openGift('${k}')">🎁 Abrir Presente</button>`:""}
      ${t=="c"?`<select id="U${k}">${mopts("")}</select><button class="b" onclick="use('${k}')">Usar</button><small id="US${k}" style="font-size:14.5px;font-weight:700;color:var(--tx)"></small>`:""}
      ${t=="shz"?`<select id="SHZ_${k}">${mopts("")}</select><button class="b ok-b" onclick="useShinizer('${k}')">✨ Tornar Shiny</button><small id="SHZS_${k}" style="font-size:14.5px;font-weight:700;color:var(--tx)"></small>`:""}
      ${t=="en"?`<button class="b ok-b" onclick="useEnergyItem('${k}')">⚡ Consumir</button>`:""}
      ${t==="cp"?`<button class="b ok-b" onclick="useEnergyItem('${k}')">Consumir (Coke Pop)</button>`:""}
      ${t=="em"?`<button class="b" onclick="useEnergyItem('${k}')">🔋 Ativar</button>`:""}
      ${t=="z"?`<button class="b" onclick="revealAll('${k}')">Usar</button>`:""}
      ${t==="vc"&&VOUCHER_RANGES[k]?`<button class="b ok-b" onclick="useVoucher('${k}')">🎟️ Usar</button>${q>1?`<button class="b" onclick="useVoucher('${k}',true)">Usar todos (${q})</button>`:""}<small>Concede de ${VOUCHER_RANGES[k][0]} a ${VOUCHER_RANGES[k][1]} Tickets.</small>`:""}
      ${t=="y"||t=="fj"?`<small>Selecione na janela de treino.</small>`:""}
      ${t=="sg"?`<button class="b ok-b" onclick="openMixerTab()">🧃 Usar no Mixer</button>`:""}
      ${t=="b"?`<button class="b" onclick="boost('${k}')">Ativar</button>`:""}
      ${t=="v"?"<small>Use nos ovos do Laboratório.</small>":""}
      ${t=="ball"?"<small>Use durante uma batalha na aba Explorar.</small>":""}
      ${t=="potion"?"<small>Use durante uma batalha na aba Explorar para recuperar HP.</small>":""}
      ${["x","xm","mk","w","dx","bx","gift","br","ev"].includes(t)?`<select id="EP_${k}">${mopts("")}</select><button class="b ok-b" onclick="equipMonFromBag('${k}')">🎒 Equipar no Pokémon</button>`:""}
      ${"rstmd".includes(t)||t=="tx"||t=="hc"||t=="tk"||t=="bb"?`<button class="b ok-b" onclick="equipTrainerFromBag('${k}')">${S.eq[0]===k?"✓ Equipado no Treinador":"🏅 Equipar no Treinador"}</button>`:""}
      ${t=="g"?"<small>Item valioso para venda.</small>":""}
      ${t=="mgs"?"<small>Use no card de um Pokémon em sua forma final (Party ou Box).</small>":""}
      <div class="sell-row">${bagSellButtons(k,q,u)}</div>
    </div>`;
  };
  const cats=[
    ["Energia do Treinador",["en","cp"]],
    ["Receitas do Caldeirão",["caur","caus"]],
    ["Energia Máxima Temporária",["em"]],
    ["Treinador · Bônus",["r","s","t","m","d"]],
    ["Equipamentos (Treinador) · Mentoria",["tx"]],
    ["Equipamento (Pokémon) · Treino Ativo",["x"]],
    ["Equipamento (Pokémon) · XP Passivo (Segundo)",["xm"]],
    ["Equipamentos · Marcas (Premium)",["mk","tk"]],
    ["Vouchers (Tickets)",["vc"]],
    ["Equipamento (Pokémon) · Dungeons (Uso Único)",["dx"]],
    ["Equipamento (Pokémon) · XP de Combate",["bx"]],
    ["Equipamento (Pokémon) · Trade Station",["w"]],
    ["Pokémon · Breeding",["br"]],
    ["Equipamentos (Treinador)",["hc"]],
    ["Equipamentos (Treinador) · Batalha",["bb"]],
    ["Consumíveis de XP",["c"]],
    ["Laboratório & Exploração",["v","b","z"]],
    ["Poções",["potion"]],
    ["Pokébolas",["ball"]],
    ["Berries",["y"]],
    ["Suco de Frutas",["fj"]],
    ["Açúcar",["sg"]],
    ["Mega Stones",["mgs"]],
    ["Presentes",["gift"]],
    ["Tesouros",["g"]]
  ];
  let html="";
  cats.forEach(([title,types])=>{
    const items=iv.filter(k=>!seen.has(k)&&types.includes(IT[k][2]));
    const treasureBulk=title==="Tesouros"?`<div class="sell-row treasure-sell-all"><button class="b sec-b" onclick="sellAllTreasures()">💰 Vender todos os Tesouros 🪙 ${bagTreasureTotal()}</button></div>`:"";
    if(items.length)html+=`<h3>${title}</h3>${treasureBulk}<div class="grid">${items.map(card).join("")}</div>`;
  });
  const rest=iv.filter(k=>!seen.has(k));
  if(rest.length)html+=`<h3>Outros</h3><div class="grid">${rest.map(card).join("")}</div>`;
  $("MO").innerHTML=html;
}


S.gifts=S.gifts||{};
let GIFT_OPEN_ID="";
function giftEntries(){
  const g=S.gifts&&S.gifts[GIFT_OPEN_ID];
  if(!g)return[];
  const out=[];
  if(Number(g.co)>0)out.push({type:"coins",qty:Math.max(1,Math.floor(Number(g.co)))});
  (Array.isArray(g.items)?g.items:[]).forEach((e,i)=>{
    if(e&&e.id&&IT[e.id]&&Number(e.qty)>0)out.push({type:"item",id:e.id,qty:Math.max(1,Math.floor(Number(e.qty))),ref:i});
  });
  return out;
}
function openGift(k){
  if(!IT[k]||IT[k][2]!=="gift"||!(S.inv[k]>0))return;
  GIFT_OPEN_ID=k;
  giftRenderModal();
}
function giftClose(){GIFT_OPEN_ID="";const m=document.getElementById("GIFT_MODAL");if(m)m.remove()}
function giftConsume(){
  if(GIFT_OPEN_ID&&S.inv[GIFT_OPEN_ID]>0)S.inv[GIFT_OPEN_ID]--;
  if(S.gifts)delete S.gifts[GIFT_OPEN_ID];
  giftClose();render();saveNow();
}
function giftWithdraw(idx){
  const k=GIFT_OPEN_ID,g=S.gifts&&S.gifts[k];if(!g)return;
  const e=giftEntries()[idx];if(!e)return;
  if(e.type==="coins"){S.co=(S.co||0)+e.qty;g.co=0;toast(`🪙 +${e.qty} moedas retiradas do Presente!`)}
  else{S.inv[e.id]=(S.inv[e.id]||0)+e.qty;g.items[e.ref].qty=0;toast(`🎁 ${IT[e.id][0]} ×${e.qty} retirado do Presente!`)}
  if(!giftEntries().length){giftConsume();toast("🎁 Presente esvaziado e descartado.")}
  else{giftRenderModal();render()}
  saveNow();
}
function giftWithdrawAll(){
  const g=S.gifts&&S.gifts[GIFT_OPEN_ID];if(!g)return;
  const entries=giftEntries();if(!entries.length)return;
  const parts=[];
  entries.forEach(e=>{
    if(e.type==="coins"){S.co=(S.co||0)+e.qty;g.co=0;parts.push(`🪙 +${e.qty} moedas`)}
    else{S.inv[e.id]=(S.inv[e.id]||0)+e.qty;g.items[e.ref].qty=0;parts.push(`${IT[e.id][0]} ×${e.qty}`)}
  });
  giftConsume();
  toast(`🎁 Presente aberto: ${parts.join(" · ")}`);
}
function giftDiscardEmpty(){giftConsume();toast("🎁 Presente vazio descartado.")}
function giftRenderModal(){
  let m=document.getElementById("GIFT_MODAL");
  if(!m){
    m=document.createElement("div");m.id="GIFT_MODAL";m.className="release-confirm-overlay";m.setAttribute("role","presentation");
    m.onclick=e=>{if(e.target===m)giftClose()};
    document.body.appendChild(m);
  }
  const k=GIFT_OPEN_ID,entries=giftEntries(),name=IT[k]?IT[k][0]:"Presente";
  const rows=entries.map((e,i)=>e.type==="coins"
    ?`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;border:1.5px solid var(--bd);border-radius:10px;padding:8px 10px"><b>🪙 Moedas</b><div style="display:flex;align-items:center;gap:8px"><small>×${e.qty}</small><button class="b ok-b" onclick="giftWithdraw(${i})">Retirar</button></div></div>`
    :`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;border:1.5px solid var(--bd);border-radius:10px;padding:8px 10px"><b>${esc(IT[e.id][0])}</b><div style="display:flex;align-items:center;gap:8px"><small>×${e.qty}</small><button class="b ok-b" onclick="giftWithdraw(${i})">Retirar</button></div></div>`).join("");
  m.innerHTML=`<section class="release-confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="GIFT_TITLE" onclick="event.stopPropagation()"><h2 id="GIFT_TITLE">🎁 ${esc(name)}</h2><p class="mut" style="margin:0">Conteúdo do presente:</p><div style="display:flex;flex-direction:column;gap:6px;max-height:45vh;overflow:auto">${rows||'<small class="mut">Presente vazio.</small>'}</div><div class="release-confirm-actions">${entries.length>1?'<button class="b ok-b" onclick="giftWithdrawAll()">Retirar Tudo</button>':""}${entries.length?'<button class="b sec-b" onclick="giftClose()">Fechar</button>':'<button class="b" onclick="giftDiscardEmpty">Descartar Presente</button>'}</div></section>`;
}
let ADM_GIFT_DRAFT=[];
function admAddGiftEntry(){
  if(!adm())return;
  const itemId=$("ADM_GIFT_ITEM")?.value;
  const qty=Math.max(1,Math.floor(+$("ADM_GIFT_QTY")?.value||1));
  if(!itemId||!IT[itemId])return;
  const existing=ADM_GIFT_DRAFT.find(x=>x.id===itemId);
  if(existing)existing.qty+=qty;
  else ADM_GIFT_DRAFT.push({id:itemId,qty});
  renderAdmGiftDraft();
}
function admRemoveGiftEntry(idx){
  if(!adm())return;
  ADM_GIFT_DRAFT.splice(idx,1);
  renderAdmGiftDraft();
}
function renderAdmGiftDraft(){
  const box=$("ADM_GIFT_LIST");
  if(!box)return;
  if(!ADM_GIFT_DRAFT.length){
    box.innerHTML='<small class="mut">Nenhum item adicionado dentro deste Presente ainda.</small>';
    return;
  }
  box.innerHTML=ADM_GIFT_DRAFT.map((e,idx)=>`
    <div style="display:flex;justify-content:space-between;align-items:center;background:var(--bg);border:1px solid var(--bd);border-radius:8px;padding:4px 8px;font-size:12px">
      <span><b>${esc(IT[e.id]?.[0]||e.id)}</b> ×${e.qty}</span>
      <button class="b dn-b" style="padding:2px 7px;font-size:11px" onclick="admRemoveGiftEntry(${idx})">✕</button>
    </div>
  `).join("");
}
function admCreateAndGiveGift(){
  if(!adm())return;
  const title=($("ADM_GIFT_NAME")?.value||"").trim()||"Presente";
  const coins=Math.max(0,Math.floor(+$("ADM_GIFT_COINS")?.value||0));
  const giveQty=Math.max(1,Math.floor(+$("ADM_GIFT_GIVE_QTY")?.value||1));
  if(coins<=0&&!ADM_GIFT_DRAFT.length){
    return toast("⚠️ Adicione ao menos moedas ou 1 item dentro do Presente.");
  }
  const giftId="gift_"+Date.now();
  S.ci=S.ci||{};
  S.ci[giftId]=IT[giftId]=[title,0,"gift",1,1,1];
  S.gifts=S.gifts||{};
  S.gifts[giftId]={co:coins,items:ADM_GIFT_DRAFT.map(x=>({id:x.id,qty:x.qty}))};
  S.inv[giftId]=(S.inv[giftId]||0)+giveQty;
  ADM_GIFT_DRAFT=[];
  if($("ADM_GIFT_COINS"))$("ADM_GIFT_COINS").value="0";
  renderAdmGiftDraft();
  toast(`🎁 ${giveQty}× "${title}" criado e enviado para seu Inventário!`);
  render();
}

const sp=k=>{
  const it=IT[k];if(!it)return 0;
  const ty=it[2],raw=(ty==="c"||ty==="y")?1:(it[5]!=null?Number(it[5]):Math.max(1,Math.floor((Number(it[1])||0)/4)));
  if(ty==="g")return Math.max(0,Math.floor(raw||0));
  if(ty==="v"||ty==="z"||ty==="b")return 1;
  return Math.max(1,Math.min(200,Math.floor(Number(raw)||1)));
};
// v1.87: venda sem re-renderizar o jogo inteiro (Box/Party/Lab) nem reconstruir a Bag; só o card vendido e as moedas são atualizados
// v2.30: Vouchers — cada uso sorteia uma quantidade de Tickets dentro da faixa do voucher
function useVoucher(k,all){
  const range=VOUCHER_RANGES[k],have=Math.floor(Number(S.inv[k])||0);
  if(!range||have<=0)return;
  const n=all?have:1;let total=0;
  for(let i=0;i<n;i++)total+=range[0]+Math.floor(Math.random()*(range[1]-range[0]+1));
  S.inv[k]=have-n;S.tk=(Number(S.tk)||0)+total;
  toast(`🎟️ ${IT[k][0]}${n>1?` ×${n}`:""}: +${total} Tickets (saldo: ${typeof fmtTickets==="function"?fmtTickets(S.tk):S.tk})`);
  render();
}
function bagSellButtons(k,q,u){
  return`<button class="b sec-b" onclick="sell('${k}',1)">Vender 🪙 ${u}</button>${q>1?`<button class="b sec-b" onclick="if(confirm('Vender ${q}× ${IT[k][0]} por 🪙 ${u*q}?'))sell('${k}',${q})">Tudo 🪙 ${u*q}</button>`:""}`;
}
function bagTreasureTotal(){return Object.keys(S.inv).filter(k=>S.inv[k]>0&&IT[k]&&IT[k][2]==="g").reduce((s,k)=>s+sp(k)*S.inv[k],0)}
function bagAfterSale(k){
  const root=$("MO"),card=root&&root.classList.contains("on")&&!(S.eq||[]).includes(k)?root.querySelector(`[data-bag-item="${CSS.escape(k)}"]`):null;
  if(!card)return render();
  $("CO").textContent=S.co;
  const q=S.inv[k]||0;
  if(q<=0){
    const grid=card.parentElement;card.remove();
    if(grid&&!grid.querySelector("[data-bag-item]")){
      let prev=grid.previousElementSibling;
      while(prev&&prev.tagName!=="H3"){const before=prev.previousElementSibling;prev.remove();prev=before}
      if(prev)prev.remove();grid.remove();
    }
    if(!root.querySelector("[data-bag-item]"))root.innerHTML='<p class="mut">Inventário vazio.</p>';
  }else{
    const qty=card.querySelector(".bag-qty");if(qty)qty.textContent="×"+q;
    const row=card.querySelector(".sell-row");if(row)row.innerHTML=bagSellButtons(k,q,sp(k));
  }
  const bulk=root.querySelector(".treasure-sell-all button");if(bulk)bulk.textContent="💰 Vender todos os Tesouros 🪙 "+bagTreasureTotal();
  save();
}
function sell(k,qty=1,batch=false){const have=S.inv[k]||0;if(have<=0||!IT[k])return;const n=Math.min(have,Math.max(1,Math.floor(Number(qty)||1))),unitValue=sp(k),total=unitValue*n,history=ensureBuybackStacks(),item=IT[k].slice(),key=buybackStackKey(k,item);let stack=history.find(entry=>buybackStackKey(entry.id,entry.item)===key);if(!stack){stack={id:k,name:IT[k][0],item,lots:[],qty:0};history.push(stack)}stack.lots.push({qty:n,price:unitValue,soldAt:Date.now()});stack.qty=buybackStackQty(stack);trimBuybackStacks(history);S.inv[k]-=n;S.co+=total;if(batch)return total;sm(`Vendeu ${IT[k][0]} ×${n} (+🪙 ${total})`);bagAfterSale(k);return total}
// v1.86: vende de uma vez todos os itens da categoria Tesouros
function sellAllTreasures(){
  const ks=Object.keys(S.inv).filter(k=>S.inv[k]>0&&IT[k]&&IT[k][2]==="g");
  if(!ks.length)return;
  const units=ks.reduce((s,k)=>s+S.inv[k],0),total=ks.reduce((s,k)=>s+sp(k)*S.inv[k],0);
  if(!confirm(`Vender todos os Tesouros (${units} ${units===1?"unidade":"unidades"} de ${ks.length} ${ks.length===1?"tipo":"tipos"}) por 🪙 ${total}?`))return;
  let got=0;ks.forEach(k=>{got+=sell(k,S.inv[k],true)||0});
  sm(`Vendeu todos os Tesouros ×${units} (+🪙 ${got})`);ks.forEach(bagAfterSale);
}
function buyBack(index,qty=1){const history=ensureBuybackStacks(),i=Math.floor(Number(index)),entry=history[i];if(!entry)return;const id=String(entry.id||""),item=Array.isArray(entry.item)?entry.item.slice():null;if(!id)return;const count=Math.min(buybackStackQty(entry),Math.max(1,Math.floor(Number(qty)||1)));let remaining=count,cost=0;for(let j=entry.lots.length-1;j>=0&&remaining>0;j--){const lot=entry.lots[j],take=Math.min(remaining,Math.max(0,Math.floor(Number(lot.qty)||0)));cost+=take*Math.max(0,Math.floor(Number(lot.price)||0));remaining-=take}if(remaining)return;if(S.co<cost)return toast("Moedas insuficientes para recomprar este item.");if(!IT[id]&&item){S.ci=S.ci&&typeof S.ci==="object"?S.ci:{};S.ci[id]=item;IT[id]=item.slice()}if(!IT[id])return toast("Este item não está mais disponível para recompra.");remaining=count;for(let j=entry.lots.length-1;j>=0&&remaining>0;j--){const lot=entry.lots[j],take=Math.min(remaining,Math.max(0,Math.floor(Number(lot.qty)||0)));lot.qty-=take;remaining-=take;if(!lot.qty)entry.lots.splice(j,1)}S.co-=cost;S.st.sp=(S.st.sp||0)+cost;S.inv[id]=(S.inv[id]||0)+count;entry.qty=buybackStackQty(entry);if(!entry.qty)history.splice(i,1);toast(`↩️ ${IT[id][0]} ×${count} comprado${count>1?"s":""} de volta por 🪙 ${cost}.`);render()}
// v1.75: enquanto o Coke Pop estiver ativo (1h), itens de recuperar energia recuperam o dobro
function cokePopActive(){return(Number(S.cpExp)||0)>Date.now()}
function useEnergyItem(k){
  if(!IT[k]||!(S.inv[k]>0))return;
  const ty=IT[k][2],val=IT[k][3]||0;
  if(ty==="en"){
    const mxEn=maxEnergy();
    if(S.en>=mxEn)return toast("Sua energia já está no máximo!");
    S.inv[k]--;
    const before=S.en,boosted=cokePopActive();
    S.en=Math.min(mxEn,S.en+(boosted?val*2:val));
    const rec=S.en-before;
    toast(`⚡ ${IT[k][0]}: +${rec} de energia${boosted?" (dobrado pelo Coke Pop 🥤)":""} (${S.en}/${mxEn})`);
    render();
    if(cur>=0&&S.party[cur])upd();
  }else if(ty==="cp"){
    S.inv[k]--;const now=Date.now();
    S.enMaxBonus=100;S.enMaxExp=now+60*60*1000;S.cpExp=now+60*60*1000;S.en=200;
    toast(`🥤 ${IT[k][0]}: energia restaurada (200/200) e máximo de energia definido para 200 por 1 hora! Itens de recuperar energia recuperam o dobro nesse período.`);
    render();if(cur>=0&&S.party[cur])upd();
  }else if(ty==="em"){
    S.inv[k]--;
    const now=Date.now();
    if(S.enMaxExp>now&&S.enMaxBonus===val){
      S.enMaxExp+=30*60000;
    }else{
      S.enMaxBonus=val;
      S.enMaxExp=now+30*60000;
    }
    S.en=Math.min(maxEnergy(),S.en+val);
    toast(`🔋 ${IT[k][0]} ativo por 30 min! Energia máx.: ${maxEnergy()} ⚡`);
    render();
    if(cur>=0&&S.party[cur])upd();
  }
}
function gain(c,x){const o=c.lv;c.xp+=x;while(c.xp>=xn(c.lv)){c.xp-=xn(c.lv);c.lv++}if(c.lv==o)return"";return`⬆️ ${N[c.d-1]} Nv ${c.lv}!`+(evl(c.d).some(e=>o<e[1]&&c.lv>=e[1])?" 🔔 Pode evoluir!":"")}

function use(k){
  const selEl=$("U"+k),v=selEl?selEl.value:"";
  if(!v||!(S.inv[k]>0))return;
  const c=(v[0]=="p"?S.party:S.box)[+v.slice(2)];
  if(!c||c.t!="mon")return;
  S.inv[k]--;
  const msg=`+${IT[k][3]} XP em ${N[c.d-1]}. ${gain(c,IT[k][3])}`;
  sm(msg);render();
  const nextSel=$("U"+k);if(nextSel)nextSel.value=v;
  if($("MO")&&$("MO").classList.contains("on")){const stEl=$("US"+k);if(stEl)stEl.textContent=msg}
}
