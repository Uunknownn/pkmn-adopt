// @part Painel Admin: itens, dungeons, edição de Pokémon

function mopts(sel,noLeg=false,onlyDup=false,sortDungeon=false,minLv=1){
  const counts={};
  if(onlyDup)[...S.party,...S.box].forEach(c=>{if(c&&c.t=="mon")counts[c.d]=(counts[c.d]||0)+1});
  const a=[];
  // v1.25: o Pokémon Main não pode ser enviado para Dungeons
  S.party.forEach((c,i)=>c.t=="mon"&&!(sortDungeon&&c.mn)&&(c.lv||1)>=minLv&&(!noLeg||c.r<4)&&(!onlyDup||counts[c.d]>1)&&a.push(["p:"+i,c]));
  S.box.forEach((c,i)=>!(sortDungeon&&c.mn)&&(c.lv||1)>=minLv&&(!noLeg||c.r<4)&&(!onlyDup||counts[c.d]>1)&&a.push(["b:"+i,c]));
  if(sortDungeon){
    a.sort(([,x],[,y])=>{
      const hx=(x.it&&IT[x.it])?1:0,hy=(y.it&&IT[y.it])?1:0;
      if(hy!==hx)return hy-hx;
      if((y.lv||1)!==(x.lv||1))return(y.lv||1)-(x.lv||1);
      return(x.d||9999)-(y.d||9999);
    });
  }
  return'<option value="">— Escolher Pokémon —</option>'+a.map(([v,c])=>`<option value="${v}"${v==sel?" selected":""}>${v[0]=="p"?"Party":"Box"} · ${c.fey?"Galaxy ":""}${c.s?"✨ ":""}${N[c.d-1]} Nv ${c.lv}${c.it&&IT[c.it]?` [${IT[c.it][0]}]`:""}</option>`).join("");
}

const TYO='<option value="x">XP por treino (Pokémon)</option><option value="xm">XP por segundo (Pokémon)</option><option value="tx">XP por treino (Treinador)</option><option value="en">Recuperar energia (Treinador)</option><option value="em">Energia máxima temporária (Treinador)</option><option value="w">Tempo de troca (Pokémon)</option><option value="dx">Bônus XP dungeon (Pokémon)</option><option value="r">Chance de raros</option><option value="s">Chance de Shiny</option><option value="t">Tempo de dungeon</option><option value="m">Moedas de dungeon</option><option value="d">Saque de dungeon</option><option value="c">Consumível de XP</option><option value="y">Berry</option><option value="z">Revelar todos os ovos</option><option value="v">Revelar ovo</option><option value="b">Boost de raridade</option><option value="shz">Shinizer (Tornar Shiny)</option><option value="ev">Equipamento Pokémon · Impede evolução</option><option value="br">Equipamento Pokémon · Breeding</option><option value="hc">Equipamento Pokémon · Aquecer ovos</option><option value="bx">Bônus de XP em combate</option><option value="ball">Pokébola · Multiplicador de captura</option><option value="mgs">Mega Stone</option><option value="gift">Presente misterioso</option><option value="potion">Poção de batalha</option><option value="seed">Semente de Berry</option><option value="g">Valioso (venda)</option>';
const ADM_ITEM_TYPE_LABELS={vc:"Voucher de Tickets",x:"XP por treino (Pokémon)",xm:"XP por segundo (Pokémon)",tx:"XP por treino (Treinador)",en:"Recuperação de energia",em:"Energia máxima temporária",w:"Tempo de troca (Pokémon)",dx:"Bônus XP dungeon",r:"Chance de ovos raros",s:"Chance de Shiny",t:"Tempo de dungeon",m:"Moedas de dungeon",d:"Saque de dungeon",c:"Consumível de XP",y:"Berry",z:"Revelar todos os ovos",v:"Revelar ovo",b:"Boost de raridade",shz:"Shinizer",ev:"Impede evolução",br:"Equipamento de Breeding",hc:"Aquecer ovos",bx:"Bônus de XP em combate",ball:"Pokébola",mgs:"Mega Stone",gift:"Presente misterioso",potion:"Poção de batalha",seed:"Semente de Berry",g:"Item valioso",bb:"Battle Boosters",caur:"Receitas de Caldeirão",caus:"Receitas de Caldeirão",cp:"Coke Pop (Energia)",fj:"Suco de Frutas",sg:"Açúcar",mk:"Marca (Pokémon)",tk:"Marca (Treinador)"};
const ADMIN_SESSION_KEY="pkmn-beta-global-item-admin";
const GLOBAL_CATALOG_API="/.netlify/functions/item-catalog";
  function adminNameCandidate(){return (S?.name||"").trim().toLowerCase().startsWith("adm__")}
function adminSessionToken(){try{return sessionStorage.getItem(ADMIN_SESSION_KEY)||""}catch{return""}}
function admRefreshAccess(){
  const allowed=adminNameCandidate();
  if($("ADM_LOGIN_BOX"))$("ADM_LOGIN_BOX").hidden=true;
  if($("ADM_TOOLS"))$("ADM_TOOLS").hidden=!allowed;
  if($("ADM_LOGOUT"))$("ADM_LOGOUT").hidden=true;
}
async function admAdminLogin(){
  if(!adm())return;
  admRefreshAccess();renderHeader();render();
}
function admAdminLogout(){admRefreshAccess();renderHeader();render()}
async function adminPersistCatalog(catalog=ITEM_CATALOG_DATA){
  if(!adm())return false;
  try{
    const response=await fetch(GLOBAL_CATALOG_API,{method:"POST",headers:{"content-type":"application/json","authorization":"Bearer "+adminSessionToken()},body:JSON.stringify({action:"save",catalog})});
    const result=await response.json();if(!response.ok)throw new Error(result.error||"Falha ao gravar o catálogo.");
    return true;
  }catch(error){try{localStorage.setItem("pkmn-beta-local-item-catalog",JSON.stringify(catalog));toast("Alteração salva neste navegador; a senha não é necessária.")}catch{toast("Não foi possível salvar o catálogo localmente.")}return true}
}
let ADM_CUR_TAB="mons";
function setAdmTab(tab){
  ADM_CUR_TAB=tab;
  document.querySelectorAll("#ADM_TABS button").forEach(btn=>{
    if(btn.dataset.at===tab)btn.classList.remove("sec-b");
    else btn.classList.add("sec-b");
  });
  document.querySelectorAll(".adm-sub").forEach(div=>{
    div.hidden=(div.id!=="ADM_SUB_"+tab);
  });
  if(tab==="items")renderAdmItems();
  if(tab==="gift"){
    const gSel=$("ADM_GIFT_ITEM");
    if(gSel){
      gSel.innerHTML=Object.keys(IT).filter(k=>IT[k]).sort((a,b)=>String(IT[a][0]).localeCompare(String(IT[b][0]),"pt-BR")).map(k=>`<option value="${k}">${esc(IT[k][0])} (${k})</option>`).join("");
    }
    renderAdmGiftDraft();
  }
}
function admQuickAddItem(k,q){
  if(!adm()||!IT[k])return;
  S.inv[k]=(S.inv[k]||0)+q;
  toast(`+${q}× ${IT[k][0]} no inventário (Total: ${S.inv[k]})`);
  render();
}
function openAdmItemEdit(k){
  if(!adm()||!IT[k])return;
  const box=$("ADM_IT_EDIT_BOX");
  $("IS").value=k;
  $("ADM_IT_EDIT_TITLE").textContent=`✏️ Editando: ${IT[k][0]} (${k})`;
  itLoad();
  box.hidden=false;
  box.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function closeAdmItemEdit(){
  const box=$("ADM_IT_EDIT_BOX");
  if(box)box.hidden=true;
}
function renderAdmItems(){
  if(!adm()||!$("ADM_IT_LIST"))return;
  const typeSelect=$("ADM_IT_T"),previousType=typeSelect?.value||"all";
  if(typeSelect){
    const counts={};Object.values(IT).forEach(item=>{if(item&&item[2])counts[item[2]]=(counts[item[2]]||0)+1});
    const types=Object.keys(counts).sort((a,b)=>(ADM_ITEM_TYPE_LABELS[a]||a).localeCompare(ADM_ITEM_TYPE_LABELS[b]||b,"pt-BR"));
    typeSelect.innerHTML=`<option value="all">Todos os tipos (${Object.keys(IT).filter(k=>IT[k]).length})</option>`+types.map(type=>`<option value="${esc(type)}">${esc(ADM_ITEM_TYPE_LABELS[type]||`Tipo ${type}`)} · ${counts[type]}</option>`).join("");
    typeSelect.value=counts[previousType]?previousType:"all";
  }
  const q=($("ADM_IT_Q")?.value||"").trim().toLowerCase();
  const tf=typeSelect?.value||"all";
  const keys=Object.keys(IT).filter(k=>{
    const it=IT[k];
    if(!it)return false;
    if(tf!=="all"&&it[2]!==tf)return false;
    if(q&&!it[0].toLowerCase().includes(q)&&!k.toLowerCase().includes(q))return false;
    return true;
  });
  const itemCard=k=>{
    const it=IT[k],ty=it[2],desc=formatItemDescription(ty,it[3]),price=it[1]||0,sellVal=sp(k),bagQty=S.inv[k]||0;
    const sourceTag=price>0?`🪙 Loja: ${price}`:`🗺️ Exclusivo Dungeon`;
    return`<div class="card" style="cursor:default;align-items:stretch;text-align:left;gap:6px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:4px">
        <b style="font-size:13px">${esc(it[0])}</b>
        <small class="mut" style="font-family:monospace">${esc(k)}</small>
      </div>
      <small style="color:var(--tx)">${esc(desc)}</small>
      <small>${sourceTag} · Venda: 🪙 ${sellVal} · Inventário: <b>${bagQty}</b></small>
      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px">
        <button class="b ok-b" style="flex:1;padding:6px 8px;font-size:12px" onclick="admQuickAddItem('${k}',1)">+1</button>
        <button class="b ok-b" style="flex:1;padding:6px 8px;font-size:12px" onclick="admQuickAddItem('${k}',5)">+5</button>
        <button class="b ok-b" style="flex:1;padding:6px 8px;font-size:12px" onclick="admQuickAddItem('${k}',10)">+10</button>
        <button class="b sec-b" style="flex:1;padding:6px 8px;font-size:12px" onclick="openAdmItemEdit('${k}')">✏️ Editar</button>
      </div>
    </div>`;
  };
  // v2.23: itens agrupados por categoria (rótulo do tipo), respeitando busca e filtro
  const groups={};
  keys.forEach(k=>{const ty=IT[k][2]||"outros";(groups[ty]=groups[ty]||[]).push(k)});
  const orderedTypes=Object.keys(groups).sort((a,b)=>{
    const ia=["x","xm","w","dx","bx","br","ev","mk","tk","tx","hc","bb","r","s","t","m","d"].indexOf(a),ib=["x","xm","w","dx","bx","br","ev","mk","tk","tx","hc","bb","r","s","t","m","d"].indexOf(b);
    if(ia>=0||ib>=0)return(ia<0?99:ia)-(ib<0?99:ib);
    return(ADM_ITEM_TYPE_LABELS[a]||a).localeCompare(ADM_ITEM_TYPE_LABELS[b]||b,"pt-BR");
  });
  $("ADM_IT_LIST").innerHTML=orderedTypes.map(ty=>`
    <div style="grid-column:1/-1;display:flex;align-items:center;gap:8px;margin-top:10px">
      <h3 style="margin:0;font-size:14.5px">${esc(ADM_ITEM_TYPE_LABELS[ty]||`Tipo ${ty}`)}</h3>
      <small class="mut">${groups[ty].length} item${groups[ty].length>1?"s":""}</small>
    </div>
    <div style="grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px">${groups[ty].map(itemCard).join("")}</div>
  `).join("")||'<p class="mut">Nenhum item encontrado.</p>';
}
const fs=(id,h)=>{const e=$(id);if(!e)return;const v=e.value;e.innerHTML=h;e.value=v};
function fillAdm(){
  if(!adm())return;
  const speciesSelect=$("AS");
  if(speciesSelect){const selected=speciesSelect.value;speciesSelect.innerHTML=N.map((name,index)=>`<option value="${index+1}">#${dexNum(index+1)} ${esc(name)}</option>`).join("");if([...speciesSelect.options].some(option=>option.value===selected))speciesSelect.value=selected;}
  fs("EM",mopts($("EM").value));
  fs("DS",'<option value="">+ Nova</option>'+DGS.map((g,k)=>`<option value="${k}">${g[1]} ${g[0]}</option>`).join(""));
  setAdmTab(ADM_CUR_TAB||"mons");
}
function itLoad(){const t=IT[$("IS").value];if(!t)return;$("INm").value=t[0];$("ITy").value=t[2];$("IVl").value=t[3];$("IPr").value=t[1]}
async function itSave(){
  const k=$("IS").value,n=$("INm").value.trim();if(!adm()||!k||!n)return;
  const oldItem=ITEM_CATALOG_DATA.items[k],oldRow=IT[k]?.slice(),ty=$("ITy").value,vl=Math.max(1,+$("IVl").value||1),pr=Math.max(0,+$("IPr").value||0);
  const item={...(oldItem||{}),name:n,price:pr,type:ty,value:vl,storeFlag:oldRow?.length>4?(oldRow[4]?1:0):0};
  if(ty==="g")item.sellPrice=vl;else delete item.sellPrice;
  ITEM_CATALOG_DATA.items[k]=item;
  IT[k]=[n,pr,ty,vl,item.storeFlag,...(ty==="g"?[vl]:[])];
  if(!await adminPersistCatalog()){if(oldItem)ITEM_CATALOG_DATA.items[k]=oldItem;else delete ITEM_CATALOG_DATA.items[k];if(oldRow)IT[k]=oldRow;else delete IT[k];return}
  toast("Item salvo globalmente para todos os jogadores.");closeAdmItemEdit();render();
}
function admCatalogStatus(message,ok=false){const e=$("ADM_CATALOG_STATUS");if(e){e.textContent=message;e.style.color=ok?"var(--ok)":""}}
function admValidateCatalogObject(catalog){
  if(!catalog||catalog.schemaVersion!==1||!catalog.items||typeof catalog.items!=="object"||Array.isArray(catalog.items))throw new Error("O catálogo precisa ter schemaVersion 1 e um objeto items.");
  const ids=Object.keys(catalog.items);if(!ids.length)throw new Error("O catálogo não pode ficar sem itens.");
  const required=["name","price","type","value"];
  for(const id of ids){const item=catalog.items[id];if(!item||typeof item!=="object")throw new Error(`Item ${id} inválido.`);for(const field of required)if(!(field in item))throw new Error(`Item ${id} não contém o campo ${field}.`);if(typeof item.name!=="string"||!item.name.trim())throw new Error(`Item ${id} precisa de um nome.`)}
  return catalog;
}
function admLoadCatalogJson(){if(!adm())return;$("ADM_CATALOG_JSON").value=JSON.stringify(ITEM_CATALOG_DATA,null,2);admCatalogStatus(`Catálogo atual carregado: ${Object.keys(ITEM_CATALOG_DATA.items).length} itens.`,true)}
function admOpenCatalogFile(event){
  if(!adm())return;const file=event.target.files?.[0];if(!file)return;const reader=new FileReader();
  reader.onload=()=>{try{const catalog=admValidateCatalogObject(JSON.parse(reader.result));$("ADM_CATALOG_JSON").value=JSON.stringify(catalog,null,2);admCatalogStatus(`Arquivo ${file.name} aberto e validado: ${Object.keys(catalog.items).length} itens.`,true)}catch(error){admCatalogStatus(error.message||"JSON inválido.");toast(error.message||"JSON inválido")}event.target.value=""};
  reader.onerror=()=>{admCatalogStatus("Não foi possível ler o arquivo.");event.target.value=""};reader.readAsText(file,"utf-8");
}
function admReadCatalogJson(){try{return admValidateCatalogObject(JSON.parse($("ADM_CATALOG_JSON").value))}catch(error){admCatalogStatus(error.message||"JSON inválido.");toast(error.message||"JSON inválido");return null}}
function admValidateCatalogJson(){const catalog=admReadCatalogJson();if(catalog)admCatalogStatus(`JSON válido: ${Object.keys(catalog.items).length} itens prontos para exportação.`,true)}
function admExportCatalogJson(){const catalog=admReadCatalogJson();if(!catalog)return;const blob=new Blob([JSON.stringify(catalog,null,2)+"\n"],{type:"application/json;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="items-data-editado.json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);admCatalogStatus("JSON exportado como items-data-editado.json.",true)}
function admLocalCatalogStatus(message,ok=false){const e=$("ADM_LOCAL_CATALOG_STATUS");if(e){e.textContent=message;e.style.color=ok?"var(--ok)":""}}
const LOCAL_ITEM_COLUMNS=["name","category","description","price","type","value","storeFlag","sellPrice","sprite","berrySpriteSlug"];
const localGridEscape=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
function admRenderLocalCatalogGrid(catalog){
  const host=$("ADM_LOCAL_CATALOG_GRID");if(!host)return;
  const labels={name:"Nome",category:"Categoria",description:"Descrição",price:"Preço",type:"Tipo",value:"Valor",storeFlag:"Store flag",sellPrice:"Venda",sprite:"Sprite",berrySpriteSlug:"Berry slug"};
  const head=LOCAL_ITEM_COLUMNS.map(f=>`<th style="position:sticky;top:0;background:var(--card);z-index:1;padding:7px;text-align:left;white-space:nowrap">${labels[f]}</th>`).join("");
  const rows=Object.entries(catalog.items).map(([id,item])=>`<tr data-local-item-id="${localGridEscape(id)}"><th style="position:sticky;left:0;background:var(--card);padding:5px;text-align:left;white-space:nowrap;font-family:ui-monospace,monospace">${localGridEscape(id)}</th>${LOCAL_ITEM_COLUMNS.map(field=>{const value=field==="category"?catalog.typeDescriptions?.[item.type]:field==="description"?catalog.descriptionTemplates?.[item.type]:item[field];return`<td style="padding:3px;min-width:${field==="name"?"180":field==="description"?"260":field==="category"?"180":"90"}px"><input data-local-item-field="${field}" value="${localGridEscape(value)}" oninput="admLocalCatalogStatus('Alterações na planilha aguardando validação.')" style="width:100%;box-sizing:border-box;padding:6px;border:1px solid var(--bd);border-radius:6px;background:var(--bg);color:var(--tx)"></td>`}).join("")}</tr>`).join("");
  host.innerHTML=`<table style="border-collapse:separate;border-spacing:0;width:max-content;min-width:100%;font-size:12px"><thead><tr><th style="position:sticky;top:0;left:0;background:var(--card);z-index:2;padding:7px;text-align:left">ID</th>${head}</tr></thead><tbody>${rows}</tbody></table>`;
}
function admLoadLocalCatalogJson(){if(!adm())return;const catalog=admValidateCatalogObject(JSON.parse(JSON.stringify(ITEM_CATALOG_DATA)));$("ADM_LOCAL_CATALOG_JSON").value=JSON.stringify(catalog,null,2);admRenderLocalCatalogGrid(catalog);admLocalCatalogStatus(`Planilha carregada: ${Object.keys(catalog.items).length} itens editáveis.`,true)}
function admOpenLocalCatalogFile(event){if(!adm())return;const file=event.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const catalog=admValidateCatalogObject(JSON.parse(reader.result));$("ADM_LOCAL_CATALOG_JSON").value=JSON.stringify(catalog,null,2);admRenderLocalCatalogGrid(catalog);admLocalCatalogStatus(`Arquivo ${file.name} aberto na planilha: ${Object.keys(catalog.items).length} itens.`,true)}catch(error){admLocalCatalogStatus(error.message||"JSON inválido.");toast(error.message||"JSON inválido")}event.target.value=""};reader.onerror=()=>{admLocalCatalogStatus("Não foi possível ler o arquivo.");event.target.value=""};reader.readAsText(file,"utf-8")}
function admReadLocalCatalogGrid(){
  const catalog=JSON.parse($("ADM_LOCAL_CATALOG_JSON").value),rows=$("ADM_LOCAL_CATALOG_GRID")?.querySelectorAll("tr[data-local-item-id]");
  if(!rows?.length)return admValidateCatalogObject(catalog);
  rows.forEach(row=>{const id=row.dataset.localItemId,item=catalog.items[id];if(!item)return;row.querySelectorAll("[data-local-item-field]").forEach(input=>{const field=input.dataset.localItemField,value=input.value.trim();if(field==="category"){catalog.typeDescriptions[item.type]=value;return}if(field==="description"){catalog.descriptionTemplates[item.type]=value;return}if(value===""&&(field==="storeFlag"||field==="sellPrice"||field==="sprite"||field==="berrySpriteSlug")){delete item[field];return}if(["price","value","storeFlag","sellPrice"].includes(field)){const numeric=Number(value);item[field]=Number.isNaN(numeric)?value:numeric}else item[field]=value})});
  $("ADM_LOCAL_CATALOG_JSON").value=JSON.stringify(catalog,null,2);return admValidateCatalogObject(catalog);
}
function admReadLocalCatalogJson(){try{return admReadLocalCatalogGrid()}catch(error){admLocalCatalogStatus(error.message||"JSON inválido.");toast(error.message||"JSON inválido");return null}}
function admValidateLocalCatalogJson(){if(!adm())return;const catalog=admReadLocalCatalogJson();if(catalog){admRenderLocalCatalogGrid(catalog);admLocalCatalogStatus(`Planilha válida: ${Object.keys(catalog.items).length} itens prontos para exportação.`,true)}}
 function admExportLocalCatalogJson(){if(!adm())return;const catalog=admReadLocalCatalogJson();if(!catalog)return;const blob=new Blob([JSON.stringify(catalog,null,2)+"\n"],{type:"application/json;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="items-data-editado.json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);admLocalCatalogStatus("JSON exportado como items-data-editado.json.",true)}
async function admSaveCatalogJson(){
  if(!adm())return;
  const catalog=admReadCatalogJson();if(!catalog)return;
  if(!await adminPersistCatalog(catalog))return;
  toast("Catálogo global publicado. Atualizando os dados da Beta…");location.reload();
}
function dgFill(){const k=$("DS").value,g=k===""?["","🗺️",1,0]:DGS[+k],e=g[4]&&g[4][0];$("DN").value=g[0];$("DE").value=g[1];$("DD").value=g[2];$("DF").value=g[3]||0;$("DR").value=e?e[0]:"";$("DC").value=e?Math.round(e[1]*100):10}
function dgSave(){const n=$("DN").value.trim();if(!adm()||!n)return;const r=$("DR").value,g=[n,$("DE").value||"🗺️",Math.max(1,Math.min(10,+$("DD").value||1)),Math.max(0,+$("DF").value||0)];if(r!=="")g.push([[+r,Math.max(1,Math.min(100,+$("DC").value||1))/100]]);const k=$("DS").value;if(k==="")DGS.push(g);else DGS[+k]=g;S.dgs=DGS;toast("Dungeon salva");render();dgui()}
async function mkItem(){const n=$("CNm").value.trim();if(!adm()||!n)return;const ty=$("CTy").value,vl=Math.max(1,+$("CVl").value||1),pr=Math.max(0,+$("CPr").value||0);let id="u"+Date.now();while(Object.prototype.hasOwnProperty.call(IT,id))id="u"+(Date.now()+Math.floor(Math.random()*10000));const item={name:n,price:pr,type:ty,value:vl,storeFlag:0};if(ty==="g")item.sellPrice=vl;ITEM_CATALOG_DATA.items[id]=item;IT[id]=[n,pr,ty,vl,0,...(ty==="g"?[vl]:[])];if(!await adminPersistCatalog()){delete ITEM_CATALOG_DATA.items[id];delete IT[id];return}$("CNm").value="";toast("Novo item criado globalmente.");render()}
function edM(){if(!adm())return;const v=$("EM").value,c=v&&(v[0]=="p"?S.party:S.box)[+v.slice(2)];if(!c||c.t!="mon")return;c.lv=Math.max(1,Math.floor(+$("EL").value||1));c.xp=0;const shiny=$("EH").checked;c.s=shiny?1:0;c.fey=!shiny&&$("EFY").checked?1:0;render()}
