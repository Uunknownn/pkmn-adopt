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

const IT=Object.fromEntries(Object.entries(ITEM_CATALOG_DATA.items).map(([id,item])=>{
  const row=[item.name,item.price,item.type,item.value];
  if(Object.prototype.hasOwnProperty.call(item,"storeFlag"))row[4]=item.storeFlag;
  if(Object.prototype.hasOwnProperty.call(item,"sellPrice"))row[5]=item.sellPrice;
  return[id,row];
}));
const BERRY_SPRITE_BY_ID=ITEM_CATALOG_DATA.berries.spriteSlugs;
const berrySpriteUrl=id=>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${BERRY_SPRITE_BY_ID[id]||"cheri"}-berry.png`;
const berrySpriteHtml=(id,cls="berry-sprite")=>`<img class="${cls}" src="${berrySpriteUrl(id)}" alt="${IT[id]?.[0]||"Berry"}" loading="lazy" onerror="this.style.display='none'">`;
Object.entries(S.ci||{}).forEach(([id,row])=>{if(!Object.prototype.hasOwnProperty.call(IT,id))IT[id]=row});
for(const legacy of ["dg_en1","dg_en2"]){
  const qty=Math.max(0,Math.floor(S.inv[legacy]||0));
  if(qty)S.inv.en5=(S.inv.en5||0)+qty;
  delete S.inv[legacy];delete IT[legacy];
}
const ID=ITEM_CATALOG_DATA.descriptionTemplates;
const ITEM_DESC_PREFIX=/^(?:Equipamentos? \(Treinador\)|Equipamento \(Pokémon\)|Berry|Tesouro|Presente misterioso):\s*/i;
const formatItemDescription=(type,value)=>type==="potion"?`Recupera ${value==="full"?"todo o HP":`${value} HP`} em batalha`:((ID[type]||"").replace("#",value??"")).replace(ITEM_DESC_PREFIX,"");

const xb=c=>c.it&&IT[c.it]&&IT[c.it][2]=="x"?IT[c.it][3]:0;
const tb=t=>S.eq.reduce((a,id)=>a+(id&&IT[id]&&IT[id][2]==t?IT[id][3]:0),0);
const opts=(ty,cur)=>'<option value="">— Sem item —</option>'+Object.keys(IT).filter(k=>ty.includes(IT[k][2])&&(S.inv[k]>0||k==cur)).map(k=>`<option value="${k}"${k==cur?" selected":""}>${IT[k][0]}${S.inv[k]>0?" ×"+S.inv[k]:""}</option>`).join("");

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
