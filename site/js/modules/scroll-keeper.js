// v1.86: botões que re-renderizam a aba diretamente (sem passar por render()) deixam de levar a tela ao topo.
// Cada handler abaixo passa a rodar dentro de preserveUiState, que guarda e restaura a rolagem da página e dos painéis internos.
(function(){
  const names=[
    "duelAutoDeck","duelBuyItem","duelChangeRegion","duelChangeView","duelClearDeck","duelExitBattle","duelPlaceAt","duelRemoveCard","duelSelectCard","duelSetDifficulty","duelStart","duelTogglePredictions",
    "exploreRecoverParty",
    "mixerCraft","mixerSetQty","mixerSetSugar",
    "pickTallGrass","rushTallGrass","startTallGrass","useTallGrassMower",
    "toggleShopCat",
    "setApostarSubTab","setCoinflipBetPct","csSetBet"
  ];
  if(typeof preserveUiState!=="function")return;
  names.forEach(name=>{
    const original=window[name];
    if(typeof original!=="function"||original.__keepScroll)return;
    const wrapped=function(...args){return preserveUiState(()=>original.apply(this,args))};
    wrapped.__keepScroll=true;
    window[name]=wrapped;
  });
})();
