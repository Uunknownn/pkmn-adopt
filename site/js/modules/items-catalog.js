// @part Catálogo de itens (IT/ID), comprar e equipar

// @part Camada de compatibilidade do catálogo de itens e lógica de loja/equipamentos
const BETA_SEED_DEFAULTS={
  bs1:{name:"Cheri Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:4,berrySpriteSlug:"cheri"},bs2:{name:"Chesto Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:9,berrySpriteSlug:"chesto"},bs3:{name:"Pecha Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:17,berrySpriteSlug:"pecha"},bs4:{name:"Rawst Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:37,berrySpriteSlug:"rawst"},bs5:{name:"Aspear Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:80,berrySpriteSlug:"aspear"},bs6:{name:"Leppa Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:120,berrySpriteSlug:"leppa"},bs7:{name:"Oran Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:170,berrySpriteSlug:"oran"},bs8:{name:"Persim Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:260,berrySpriteSlug:"persim"},bs9:{name:"Lum Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:400,berrySpriteSlug:"lum"},bs10:{name:"Sitrus Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:600,berrySpriteSlug:"sitrus"},bs11:{name:"Figy Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:950,berrySpriteSlug:"figy"},bs12:{name:"Wiki Seed",price:0,type:"seed",value:0,storeFlag:0,sellPrice:1500,berrySpriteSlug:"wiki"}
};
ITEM_CATALOG_DATA.items=ITEM_CATALOG_DATA.items||{};Object.entries(BETA_SEED_DEFAULTS).forEach(([id,item])=>{if(!ITEM_CATALOG_DATA.items[id])ITEM_CATALOG_DATA.items[id]=item});
if(!ITEM_CATALOG_DATA.items.ev1)ITEM_CATALOG_DATA.items.ev1={name:"Everstone",price:500,type:"ev",value:1};
ITEM_CATALOG_DATA.items.ev1.price=500;
ITEM_CATALOG_DATA.typeDescriptions=ITEM_CATALOG_DATA.typeDescriptions||{};ITEM_CATALOG_DATA.typeDescriptions.seed=ITEM_CATALOG_DATA.typeDescriptions.seed||"semente correspondente a uma Berry";
ITEM_CATALOG_DATA.descriptionTemplates=ITEM_CATALOG_DATA.descriptionTemplates||{};ITEM_CATALOG_DATA.descriptionTemplates.seed=ITEM_CATALOG_DATA.descriptionTemplates.seed||"Semente de cultivo da Berry correspondente";
ITEM_CATALOG_DATA.typeDescriptions.ev=ITEM_CATALOG_DATA.typeDescriptions.ev||"equipamento que impede a evolução";
ITEM_CATALOG_DATA.descriptionTemplates.ev=ITEM_CATALOG_DATA.descriptionTemplates.ev||"Impede a evolução enquanto estiver equipado";
const BETA_CAULDRON_RECIPES={
  crare1:{name:"Receita Rara I",price:600,type:"caur",value:50,sellPrice:100},crare2:{name:"Receita Rara II",price:1000,type:"caur",value:75,sellPrice:150},crare3:{name:"Receita Rara III",price:2000,type:"caur",value:100,sellPrice:200},crare4:{name:"Receita Rara IV",price:4000,type:"caur",value:150,sellPrice:200},crare5:{name:"Receita Rara V",price:8000,type:"caur",value:200,sellPrice:200},
  csup1:{name:"Receita Suprema I",price:1000,type:"caus",value:5,sellPrice:100},csup2:{name:"Receita Suprema II",price:2500,type:"caus",value:10,sellPrice:150},csup3:{name:"Receita Suprema III",price:5000,type:"caus",value:15,sellPrice:200},csup4:{name:"Receita Suprema IV",price:10000,type:"caus",value:20,sellPrice:200},csup5:{name:"Receita Suprema V",price:20000,type:"caus",value:25,sellPrice:200}
};
Object.entries(BETA_CAULDRON_RECIPES).forEach(([id,item])=>{if(!ITEM_CATALOG_DATA.items[id])ITEM_CATALOG_DATA.items[id]=item});
ITEM_CATALOG_DATA.typeDescriptions.caur="Receitas do Caldeirão";ITEM_CATALOG_DATA.typeDescriptions.caus="Receitas do Caldeirão";
ITEM_CATALOG_DATA.descriptionTemplates.d="Equipe para conseguir #% mais itens nas dungeons.";
ITEM_CATALOG_DATA.descriptionTemplates.caur="Aumenta a quantidade de Berries e Moedas (apenas) obtidas no caldeirão em #%";
ITEM_CATALOG_DATA.descriptionTemplates.caus="Aumenta a chance de obter uma Mega Stone em #%";

// Mixer (v1.19): Cubo de Açúcar (categoria Açúcar, sem variantes) e Suco de Frutas (categoria própria, funciona como berry).
if(!ITEM_CATALOG_DATA.items.sugar)ITEM_CATALOG_DATA.items.sugar={name:"Cubo de Açúcar",price:0,type:"sg",value:20,storeFlag:1,sellPrice:15};
ITEM_CATALOG_DATA.typeDescriptions.sg="Açúcar";ITEM_CATALOG_DATA.typeDescriptions.fj="Suco de Frutas";
ITEM_CATALOG_DATA.descriptionTemplates.sg="Use para potencializar Sucos de Frutas.";
ITEM_CATALOG_DATA.descriptionTemplates.fj="+# XP adicional ao treinar";

// v1.34: Battle Booster I/II (Ticket Shop) — equipamentos do Treinador que aumentam XP e recompensas dos Pokémon nas batalhas do Explorar.
if(!ITEM_CATALOG_DATA.items.bb1)ITEM_CATALOG_DATA.items.bb1={name:"Battle Booster I",price:0,type:"bb",value:100,storeFlag:1,sellPrice:1};
if(!ITEM_CATALOG_DATA.items.bb2)ITEM_CATALOG_DATA.items.bb2={name:"Battle Booster II",price:0,type:"bb",value:200,storeFlag:1,sellPrice:1};
ITEM_CATALOG_DATA.typeDescriptions.bb="equipamento do treinador: XP e recompensas de batalha no Explorar";
// v1.64: Coke Pop (Ticket Shop) — item premium de energia: restaura tudo e define máximo 200 por 1 hora
if(!ITEM_CATALOG_DATA.items.cp1)ITEM_CATALOG_DATA.items.cp1={name:"Coke Pop",price:0,type:"cp",value:100,storeFlag:1,sellPrice:1,sprite:"assets/items/coke-pop.png"};
ITEM_CATALOG_DATA.typeDescriptions.cp=ITEM_CATALOG_DATA.typeDescriptions.cp||"refrigerante premium de energia";
ITEM_CATALOG_DATA.descriptionTemplates.cp=ITEM_CATALOG_DATA.descriptionTemplates.cp||"Restaura toda a energia do Treinador e define o máximo de energia para 200 por 1 hora";
// v2.30: Vouchers de Tickets — usados na Bag; hoje só podem ser obtidos pelo Admin. Faixas de Tickets concedidos (inclusive) por uso.
const VOUCHER_RANGES={vb1:[1,5],vp1:[5,10],vo1:[11,20],vd1:[21,30]};
[["vb1","Voucher Bronze"],["vp1","Voucher Prata"],["vo1","Voucher Ouro"],["vd1","Voucher Diamante"]].forEach(([id,name])=>{if(!ITEM_CATALOG_DATA.items[id])ITEM_CATALOG_DATA.items[id]={name,price:0,type:"vc",value:VOUCHER_RANGES[id][1],storeFlag:1,sellPrice:1}});
ITEM_CATALOG_DATA.typeDescriptions.vc="voucher de Tickets";
ITEM_CATALOG_DATA.descriptionTemplates.vc="Use na Bag para receber Tickets";
// v2.20: Marcas (Ticket Shop)
if(!ITEM_CATALOG_DATA.items.mk1)ITEM_CATALOG_DATA.items.mk1={name:"Marca do Pokémon",price:0,type:"mk",value:100,storeFlag:1,sellPrice:1};
if(!ITEM_CATALOG_DATA.items.tk1)ITEM_CATALOG_DATA.items.tk1={name:"Marca do Treinador",price:0,type:"tk",value:100,storeFlag:1,sellPrice:1};
ITEM_CATALOG_DATA.typeDescriptions.mk="equipamento: Marca do Pokémon";
// v2.32: Rubi (Primal Groudon), Safira (Primal Kyogre) e Esmeralda (Mega Rayquaza) - exclusivos de Dungeons Nv 150+
[["rubi","Rubi"],["safira","Safira"],["esmeralda","Esmeralda"]].forEach(([id,name])=>{if(!ITEM_CATALOG_DATA.items[id])ITEM_CATALOG_DATA.items[id]={name,price:0,type:"mgs",value:1,storeFlag:0,sellPrice:6000}});ITEM_CATALOG_DATA.typeDescriptions.tk="equipamento: Marca do Treinador";
ITEM_CATALOG_DATA.descriptionTemplates.mk="Equipada em um Pokémon: +100 XP por treino e +10 XP/s";
ITEM_CATALOG_DATA.descriptionTemplates.tk="Equipada no Treinador: +100 XP ao treinar Pokémon e +5 cliques ao aquecer ovos";
ITEM_CATALOG_DATA.descriptionTemplates.bb="Seus Pokémon ganham +#% de XP e recompensas (Moedas, Berries e Cubos de Açúcar) ao vencer batalhas no Explorar";

const IT=Object.fromEntries(Object.entries(ITEM_CATALOG_DATA.items).map(([id,item])=>{
  const row=[item.name,item.price,item.type,item.value];
  if(Object.prototype.hasOwnProperty.call(item,"storeFlag"))row[4]=item.storeFlag;
  if(Object.prototype.hasOwnProperty.call(item,"sellPrice"))row[5]=item.sellPrice;
  return[id,row];
}));
const BERRY_SPRITE_BY_ID=ITEM_CATALOG_DATA.berries.spriteSlugs;
const berrySpriteUrl=id=>`assets/berries/${BERRY_SPRITE_BY_ID[id]||"cheri"}-berry.png`;
const berrySpriteHtml=(id,cls="berry-sprite")=>`<img class="${cls}" src="${berrySpriteUrl(id)}" alt="${IT[id]?.[0]||"Berry"}" loading="lazy" onerror="this.style.display='none'">`;
const JUICE_RE=/^fj(\d+)$/;
function juiceId(xp){return"fj"+Math.max(1,Math.floor(Number(xp)||1))}
function ensureJuiceItem(id){const m=JUICE_RE.exec(String(id||""));if(!m)return false;const xp=Number(m[1]);if(!IT[id])IT[id]=[`Suco de Frutas (+${xp} XP)`,0,"fj",xp,1,3];return true}
Object.keys(S.inv||{}).forEach(ensureJuiceItem);
Object.entries(S.ci||{}).forEach(([id,row])=>{if(!Object.prototype.hasOwnProperty.call(IT,id))IT[id]=row});
for(const legacy of ["dg_en1","dg_en2"]){
  const qty=Math.max(0,Math.floor(S.inv[legacy]||0));
  if(qty)S.inv.en5=(S.inv.en5||0)+qty;
  delete S.inv[legacy];delete IT[legacy];
}
const ID=ITEM_CATALOG_DATA.descriptionTemplates;
const ITEM_DESC_PREFIX=/^(?:Equipamentos? \(Treinador\)|Equipamento \(Pokémon\)|Berry|Tesouro|Presente misterioso):\s*/i;
const formatItemDescription=(type,value)=>type==="potion"?`Recupera ${value==="full"?"todo o HP":`${value} HP`} em batalha`:((ID[type]||"").replace("#",value??"")).replace(ITEM_DESC_PREFIX,"");
const itemTypeTierComparator=(left,right)=>{const a=Array.isArray(left)?left:(IT[left]||[]),b=Array.isArray(right)?right:(IT[right]||[]),type=String(a[2]||"").localeCompare(String(b[2]||""));if(type)return type;const av=Number(a[3]),bv=Number(b[3]);if(Number.isFinite(av)&&Number.isFinite(bv)&&av!==bv)return av-bv;const suffix=x=>{const m=String(x||"").match(/(\d+)$/);return m?Number(m[1]):Number.POSITIVE_INFINITY},as=suffix(Array.isArray(left)?a[0]:left),bs=suffix(Array.isArray(right)?b[0]:right);if(as!==bs)return as-bs;return String(a[0]||left||"").localeCompare(String(b[0]||right||""),"pt-BR",{numeric:true,sensitivity:"base"})};
const itemTypeTierSort=ids=>ids.slice().sort(itemTypeTierComparator);

// v2.20: Marca do Pokémon (tipo "mk": +100 XP por treino e +10 XP/s) e Marca do Treinador (tipo "tk": +100 XP por treino de Pokémon e +5 cliques ao aquecer ovos)
const MARK_POKEMON_XP=100,MARK_POKEMON_XPS=10,MARK_TRAINER_XP=100,MARK_TRAINER_HEAT=5;
const xb=c=>{const t=c.it&&IT[c.it]?IT[c.it][2]:"";return t=="x"?IT[c.it][3]:t=="mk"?MARK_POKEMON_XP:0};
const tb=t=>S.eq.reduce((a,id)=>{const it=id&&IT[id];if(!it)return a;return a+(it[2]==t?it[3]:it[2]=="tk"?(t=="tx"?MARK_TRAINER_XP:t=="hc"?MARK_TRAINER_HEAT:0):0)},0);
// Cache de opções de equipamento: evita varrer IT inteiro a cada card da Box (principal causa de lag)
let _optsCacheKey="",_optsCacheBase="";
function opts(ty,cur){
  const types=Array.isArray(ty)?ty:[];
  // Assinatura do inventário só dos tipos pedidos
  const invParts=[];
  for(const k of Object.keys(S.inv||{})){
    if((S.inv[k]|0)>0&&IT[k]&&types.includes(IT[k][2]))invParts.push(k+":"+S.inv[k]);
  }
  invParts.sort();
  const key=types.join(",")+"|"+invParts.join(",");
  let base;
  if(key===_optsCacheKey)base=_optsCacheBase;
  else{
    base=Object.keys(IT).filter(k=>types.includes(IT[k][2])&&(S.inv[k]|0)>0)
      .map(k=>`<option value="${k}">${IT[k][0]} ×${S.inv[k]}</option>`).join("");
    _optsCacheKey=key;_optsCacheBase=base;
  }
  let html='<option value="">— Sem item —</option>'+base;
  if(cur&&IT[cur]&&!(S.inv[cur]>0))html+=`<option value="${cur}">${IT[cur][0]}</option>`;
  if(cur)html=html.replace(`value="${cur}"`,`value="${cur}" selected`);
  return html;
}

function buy(id,qty=1){
  const u=IT[id]?.[1]||0,n=Math.max(1,Math.floor(qty)),tot=u*n;
  if(!u||S.co<tot)return;
  S.co-=tot;S.st.sp+=tot;S.inv[id]=(S.inv[id]||0)+n;
  toast(n>1?`Comprou ${n}× ${IT[id][0]}`:"Comprou "+IT[id][0]);
  render();
}
function equipTrainerFromBag(k){
  if(!IT[k]||!(S.inv[k]>0))return;
  if(!eqT(0,k))return;
  toast(`🏅 ${IT[k][0]} equipado no Treinador!`);
}
function equipMonFromBag(k){
  const selEl=$("EP_"+k),v=selEl?selEl.value:"";
  if(!v)return toast("Selecione um Pokémon para equipar.");
  if(!IT[k]||!(S.inv[k]>0))return;
  const w=v[0]=="p"?"party":"box",idx=+v.slice(2);
  const c=(w=="party"?S.party:S.box)[idx];
  if(!c||c.t!="mon")return;
  eqP(w,idx,k);
  toast(`🎒 ${IT[k][0]} equipado em ${N[c.d-1]}!`);
}
function eqT(k,id){const o=S.eq[k];if(id&&!(S.inv[id]>0))return false;if(o)S.inv[o]=(S.inv[o]||0)+1;if(id)S.inv[id]--;S.eq[k]=id||0;render();return true}
function eqP(w,i,id){const c=(w=="party"?S.party:S.box)[i];if(!c||id&&!(S.inv[id]>0))return;if(c.it)S.inv[c.it]=(S.inv[c.it]||0)+1;if(id)S.inv[id]--;c.it=id||0;render();if(cur>=0)upd()}
