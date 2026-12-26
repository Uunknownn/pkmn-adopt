// @part Jardim: sementes, jarros, irrigação, crescimento e produção de Berries
const GARDEN_MAX_JARS=6,GARDEN_JAR_COST_STEP=5000,GARDEN_WATER_DECAY_MS=24500,GARDEN_WATER_ENERGY_COST=3;
const GARDEN_SEED_TO_BERRY={bs1:"ba1",bs2:"ba2",bs3:"ba3",bs4:"ba4",bs5:"ba5",bs6:"ba6",bs7:"bd1",bs8:"bd2",bs9:"bd3",bs10:"bd4",bs11:"bd5",bs12:"bd6"};
const GARDEN_BERRY_CHANCE={ba1:.12,ba2:.10,ba3:.08,ba4:.06,ba5:.045,ba6:.035,bd1:.025,bd2:.018,bd3:.012,bd4:.008,bd5:.005,bd6:.003};
function gardenEscape(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function gardenEnsureState(){
  if(!S.garden||typeof S.garden!=="object")S.garden={jarCount:1,jars:[],lastTick:Date.now()};
  S.garden.jarCount=Math.max(1,Math.min(GARDEN_MAX_JARS,Math.floor(Number(S.garden.jarCount)||1)));
  if(!Array.isArray(S.garden.jars))S.garden.jars=[];
  while(S.garden.jars.length<S.garden.jarCount)S.garden.jars.push(null);
  if(S.garden.jars.length>GARDEN_MAX_JARS)S.garden.jars.length=GARDEN_MAX_JARS;
  if(!Number.isFinite(Number(S.garden.lastTick)))S.garden.lastTick=Date.now();
  if(!S.garden.basket||typeof S.garden.basket!=="object"||Array.isArray(S.garden.basket))S.garden.basket={};
  return S.garden;
}
function gardenJarCost(){const g=gardenEnsureState();return g.jarCount*GARDEN_JAR_COST_STEP}
function gardenBerryPluralName(name){return name.endsWith("Berry")?`${name.slice(0,-5)}Berries`:`${name}s`}
function gardenAvailableSeeds(){return Object.entries(GARDEN_SEED_TO_BERRY).filter(([seed])=>S.inv[seed]>0)}
function gardenSeedOptions(){return gardenAvailableSeeds().map(([seed,berry])=>`<option value="${seed}">${gardenEscape(IT[berry]?.[0]||berry)} Seed · ×${S.inv[seed]}</option>`).join("")}
function gardenSelectedSeed(){return $("GARDEN_SEED_PICKER")?.value||""}
function gardenWater(jarIndex){
  const g=gardenEnsureState(),jar=g.jars[jarIndex];if(!jar||gardenJarDead(jar))return;
  if((Number(jar.water)||0)>90)return toast("O nível de irrigação já está acima de 90.");
  if((Number(S.en)||0)<GARDEN_WATER_ENERGY_COST)return toast("Você precisa de 3 ⚡ de energia para irrigar.");
  gardenProcess(Date.now());S.en=Math.max(0,(Number(S.en)||0)-GARDEN_WATER_ENERGY_COST);
  jar.water=Math.min(100,Math.max(0,Number(jar.water)||0)+10);jar.lastWaterTick=Date.now();saveNow();render();
}
// v1.99: Irrigacao Automatica (1000 moedas) - irriga por completo todas as plantas vivas
const GARDEN_AUTO_WATER_COST=1000;
function gardenAutoIrrigate(){
  gardenProcess(Date.now());
  const g=gardenEnsureState();
  const alive=g.jars.filter(jar=>jar&&!gardenJarDead(jar));
  if(!alive.length)return toast("Não há plantas para irrigar.");
  const need=alive.filter(jar=>(Number(jar.water)||0)<100);
  if(!need.length)return toast("Todas as plantas já estão totalmente irrigadas.");
  if((Number(S.co)||0)<GARDEN_AUTO_WATER_COST)return toast(`Voc\u00ea precisa de 🪙 ${GARDEN_AUTO_WATER_COST} para a irrigação automática.`);
  S.co-=GARDEN_AUTO_WATER_COST;S.st.sp=(S.st.sp||0)+GARDEN_AUTO_WATER_COST;
  const now=Date.now();
  need.forEach(jar=>{jar.water=100;jar.lastWaterTick=now});
  toast(`Irrigação automática: ${need.length} planta${need.length===1?"":"s"} irrigada${need.length===1?"":"s"} por completo!`);
  saveNow();render();
}
// v1.26: Adubar restaura toda a vida útil da planta; custa 1000 🪙 no 1º uso e dobra a cada uso naquele jarro
const GARDEN_FERTILIZE_BASE_COST=1000;
function gardenFertilizeCost(jar){const uses=Math.max(0,Math.floor(Number(jar?.fertUses)||0));return GARDEN_FERTILIZE_BASE_COST*2**uses}
function gardenFertilize(jarIndex){
  gardenProcess(Date.now());
  const g=gardenEnsureState(),jar=g.jars[jarIndex];if(!jar||gardenJarDead(jar))return;
  if((Number(jar.lifeUsed)||0)<=0)return toast("A vida útil desta planta já está completa.");
  if(gardenLifePct(jar)>=50)return toast("Só é possível adubar quando a vida útil da planta estiver abaixo de 50%.");
  const cost=gardenFertilizeCost(jar);if((Number(S.co)||0)<cost)return toast(`Você precisa de 🪙 ${cost} para adubar.`);
  S.co-=cost;S.st.sp=(S.st.sp||0)+cost;jar.lifeUsed=0;jar.fertUses=Math.max(0,Math.floor(Number(jar.fertUses)||0))+1;
  toast(`🌿 Jarro ${jarIndex+1} adubado! Vida útil restaurada. Próximo uso: 🪙 ${gardenFertilizeCost(jar)}.`);saveNow();render();
}
// v1.76: Fertilizar (500 🪙) — a planta gera berries 5× mais rápido e a vida útil se acaba 5× mais rápido (em tempo real).
// A vida útil é consumida por berry produzida; com 5× mais berries por segundo, cada berry gasta 5/5 = 1 de vida => 5× mais rápido por segundo.
const GARDEN_BOOST_COST=500,GARDEN_BOOST_SPEED=5,GARDEN_BOOST_LIFE_DRAIN=5,GARDEN_BOOST_LIFE_COST=GARDEN_BOOST_LIFE_DRAIN/GARDEN_BOOST_SPEED;
function gardenSpeedFertilize(jarIndex){
  gardenProcess(Date.now());
  const g=gardenEnsureState(),jar=g.jars[jarIndex];if(!jar||gardenJarDead(jar))return;
  if(jar.fertilized)return toast("Esta planta já está fertilizada.");
  if((Number(S.co)||0)<GARDEN_BOOST_COST)return toast(`Você precisa de 🪙 ${GARDEN_BOOST_COST} para fertilizar.`);
  S.co-=GARDEN_BOOST_COST;S.st.sp=(S.st.sp||0)+GARDEN_BOOST_COST;jar.fertilized=true;
  toast(`🧪 Jarro ${jarIndex+1} fertilizado! Mais berries, menor vida útil.`);saveNow();render();
}
function gardenHarvestBasket(berryId){
  const g=gardenEnsureState();gardenProcess(Date.now());
  const amount=Math.max(0,Math.floor(Number(g.basket[berryId])||0));
  if(!IT[berryId]||!amount)return toast("Ainda não há Berries para colher.");
  S.inv[berryId]=(S.inv[berryId]||0)+amount;delete g.basket[berryId];
  const berryName=IT[berryId][0];
  toast(`🍓 Você colheu ${amount}× ${amount===1?berryName:gardenBerryPluralName(berryName)}!`);saveNow();render();
}
function gardenBasketHtml(g){
  const buttons=Object.entries(g.basket||{}).filter(([id,n])=>IT[id]&&Math.floor(Number(n)||0)>0).map(([id,n])=>{const qty=Math.floor(Number(n)),name=IT[id][0];return`<button class="b ok-b garden-basket-button" onclick="gardenHarvestBasket('${id}')">🍓 Coletar ${qty} ${gardenEscape(qty===1?name:gardenBerryPluralName(name))}</button>`}).join("");
  return`<section class="garden-basket" aria-labelledby="GARDEN_BASKET_TITLE"><h3 id="GARDEN_BASKET_TITLE">🧺 Cesto de Berries</h3>${buttons||'<p class="mut">O cesto está vazio. As berries produzidas pelos jarros aparecem aqui.</p>'}</section>`;
}
function gardenPlantSelected(){
  const g=gardenEnsureState(),jarIndex=g.jars.findIndex(jar=>!jar);
  if(jarIndex<0)return toast("Todos os jarros ativos já estão plantados.");
  gardenPlant(jarIndex,gardenSelectedSeed());
}
// v1.36: Adubar só fica disponível com a vida útil abaixo de 50%
function gardenLifePct(jar){const lifeSpan=Math.max(1,Number(jar?.lifespan)||1);return Math.round(Math.max(0,Math.min(100,(lifeSpan-(Number(jar?.lifeUsed)||0))/lifeSpan*100)))}
function gardenJarDead(jar){return !!jar&&(jar.seedReady===false||(Number(jar.lifespan)>0&&Number(jar.lifeUsed)>=Number(jar.lifespan)-1e-6))}
// v1.36: vida útil 30% maior (antes 75–120, agora 98–156)
const GARDEN_LIFESPAN_MULT=1.3;
function gardenRandomLifespan(){return Math.round((75+Math.floor(Math.random()*46))*GARDEN_LIFESPAN_MULT)}
function gardenPlant(jarIndex,chosenSeed){
  const g=gardenEnsureState();if(!Number.isInteger(jarIndex)||jarIndex<0||jarIndex>=g.jarCount||g.jars[jarIndex])return;
  const seedId=chosenSeed||gardenSelectedSeed(),berryId=GARDEN_SEED_TO_BERRY[seedId];
  if(!berryId||!(S.inv[seedId]>0))return toast("Escolha uma semente disponível.");
  const now=Date.now(),growMs=(60+Math.floor(Math.random()*241))*1000;
  S.inv[seedId]--;g.jars[jarIndex]={seedId,berryId,plantedAt:now,readyAt:now+growMs,water:0,lastWaterTick:now,lastProduceAt:now,produced:0,pendingBerries:0,berriesSinceSeed:0,seedReady:true,lifespan:gardenRandomLifespan(),lifeUsed:0,life130:1};
  toast(`🌱 ${IT[berryId]?.[0]||"Berry"} plantada no jarro ${jarIndex+1}!`);saveNow();render();
}
function gardenBuyJar(){
  const g=gardenEnsureState(),cost=gardenJarCost();
  if(g.jarCount>=GARDEN_MAX_JARS)return toast("Você já possui os 6 jarros disponíveis.");
  if(S.co<cost)return toast(`Você precisa de 🪙 ${cost} para comprar este jarro.`);
  S.co-=cost;S.st.sp=(S.st.sp||0)+cost;g.jarCount++;g.jars.push(null);toast(`🏺 Jarro ${g.jarCount} comprado!`);saveNow();render();
}
function gardenProcess(now=Date.now()){
  const g=gardenEnsureState();let changed=false;
  g.jars.forEach(jar=>{
    if(!jar)return;if(!Number.isFinite(Number(jar.lifespan))||jar.lifespan<1){jar.lifespan=gardenRandomLifespan();jar.lifeUsed=0;jar.life130=1;changed=true}if(!jar.life130){if(jar.seedReady!==false)jar.lifespan=Math.round(Number(jar.lifespan)*GARDEN_LIFESPAN_MULT);jar.life130=1;changed=true}if(!Number.isFinite(Number(jar.lifeUsed))||jar.lifeUsed<0)jar.lifeUsed=0;{const p=Math.floor(Number(jar.pendingBerries)||0);if(p>0){g.basket[jar.berryId]=(Number(g.basket[jar.berryId])||0)+p;changed=true}jar.pendingBerries=0}if(!Number.isFinite(Number(jar.water)))jar.water=0;if(!Number.isFinite(Number(jar.lastWaterTick)))jar.lastWaterTick=jar.plantedAt||now;
    // v1.85: momento em que a irrigação chega a 0 (antes do decaimento). A produção só conta até aí, inclusive com o jogo fechado.
    const waterEmptyAt=jar.lastWaterTick+Math.max(0,Number(jar.water)||0)*GARDEN_WATER_DECAY_MS;
    const waterTicks=Math.floor(Math.max(0,now-jar.lastWaterTick)/GARDEN_WATER_DECAY_MS);
    if(waterTicks>0){const before=jar.water;jar.water=Math.max(0,jar.water-waterTicks);jar.lastWaterTick+=waterTicks*GARDEN_WATER_DECAY_MS;if(jar.water!==before)changed=true}
    if(now<(jar.readyAt||now))return;if(!jar.ready){jar.ready=1;jar.lastProduceAt=jar.lastProduceAt||jar.readyAt||now;changed=true}
    if(!Number.isFinite(Number(jar.lastProduceAt)))jar.lastProduceAt=now;if(jar.berriesSinceSeed===undefined)jar.berriesSinceSeed=0;if(!Number.isFinite(Number(jar.pendingBerries))||Number(jar.pendingBerries)<0)jar.pendingBerries=0;if(jar.seedReady===undefined)jar.seedReady=true;
    const seconds=Math.min(604800,Math.floor(Math.max(0,now-jar.lastProduceAt)/1000));if(seconds<=0)return;
    const chance=Math.min(1,(GARDEN_BERRY_CHANCE[jar.berryId]||.01)*1.6*(jar.fertilized?GARDEN_BOOST_SPEED:1)),lifeCost=jar.fertilized?GARDEN_BOOST_LIFE_COST:1;
    const wetSeconds=Math.min(seconds,Math.max(0,Math.floor((waterEmptyAt-jar.lastProduceAt)/1000)));
    if(jar.seedReady)for(let i=0;i<wetSeconds;i++)if(Math.random()<chance){const dbl=Date.now()<(Number(S.gardenDoubleExp)||0);g.basket[jar.berryId]=(Number(g.basket[jar.berryId])||0)+1+(dbl?1:0);jar.produced=(jar.produced||0)+1+(dbl?1:0);jar.berriesSinceSeed++;jar.lifeUsed=Math.round((Number(jar.lifeUsed)+lifeCost)*1e6)/1e6;changed=true;if(jar.lifeUsed>=jar.lifespan-1e-6){jar.seedReady=false;break}}
    jar.lastProduceAt+=seconds*1000;
  });
  g.jars.forEach((jar,i)=>{if(jar&&gardenJarDead(jar)){g.jars[i]=null;changed=true}});
  g.lastTick=now;return changed;
}
function gardenJarView(jar,index){
  if(!jar)return `<div class="garden-jar garden-empty"><div class="garden-jar-icon">🏺</div><h3>Jarro ${index+1}</h3><p>Jarro vazio. Use o seletor acima e confirme o plantio.</p></div>`;
  const berryName=IT[jar.berryId]?.[0]||"Berry",ready=!!jar.ready||Date.now()>=(jar.readyAt||0),pendingBerries=Math.max(0,Math.floor(Number(jar.pendingBerries)||0)),harvestBerryName=pendingBerries===1?berryName:gardenBerryPluralName(berryName),water=Math.max(0,Number(jar.water)||0),canWater=water<=90,lifeSpan=Math.max(1,Number(jar.lifespan)||1),lifePct=Math.round(Math.max(0,Math.min(100,(lifeSpan-(Number(jar.lifeUsed)||0))/lifeSpan*100))),dead=gardenJarDead(jar),fertCost=gardenFertilizeCost(jar);
  return `<div class="garden-jar ${ready?"garden-ready":"garden-growing"}"><div class="garden-jar-top"><div class="garden-jar-icon">🏺</div><div><h3>Jarro ${index+1}</h3><b>${gardenEscape(berryName)}</b><small class="garden-plant-state ${ready?"mature":"growing"}">${dead?"🍂 FIM DA VIDA ÚTIL":ready?"🌿 PLANTA MADURA":"🌱 EM CRESCIMENTO"}</small></div></div>${berrySpriteHtml(jar.berryId,"garden-berry-sprite")}<div class="garden-progress"><div class="garden-waterbar"><i style="width:${Math.max(0,Math.min(100,jar.water||0))}%"></i></div><b class="garden-water-icon" role="img" aria-label="Nível de água: ${Math.floor(jar.water||0)} de 100" title="Nível de água">💧</b></div><div class="garden-life-row"><div class="garden-lifebar" role="progressbar" aria-label="Vida útil da planta" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${lifePct}"><i style="width:${lifePct}%"></i></div><span class="garden-life-icon" aria-hidden="true">⏱️</span></div>${dead?"":`<button class="b garden-water-button" onclick="gardenWater(${index})"${canWater?"":" disabled"}>💧 Irrigar</button><button class="b garden-fertilize-button" onclick="gardenFertilize(${index})"${lifePct<50&&(Number(S.co)||0)>=fertCost?"":" disabled"} title="${lifePct<50?"Restaura toda a vida útil da planta":"Disponível quando a vida útil estiver abaixo de 50%"}">🌿 Adubar (${fertCost} 🪙)</button><button class="b garden-boost-button" onclick="gardenSpeedFertilize(${index})"${jar.fertilized||(Number(S.co)||0)<GARDEN_BOOST_COST?" disabled":""} title="Mais berries, menor vida útil.">🧪 ${jar.fertilized?"Fertilizada":`Fertilizar (${GARDEN_BOOST_COST} 🪙)`}</button>`}</div>`;
}
function renderGarden(){
  const root=$("GARDEN");if(!root)return;const selected=gardenSelectedSeed(),g=gardenEnsureState();gardenProcess(Date.now());
  const basketHtml=gardenBasketHtml(g);
  const autoWaterHtml=`<div class="garden-auto-water"><button class="b ok-b" onclick="gardenAutoIrrigate()"${(Number(S.co)||0)<GARDEN_AUTO_WATER_COST?" disabled":""}>Irrigação Automática (1000 🪙)</button></div>`;
  const free=g.jarCount<GARDEN_MAX_JARS,cost=gardenJarCost(),seeds=gardenAvailableSeeds(),hasPlantingSlot=g.jars.some(jar=>!jar),plantDisabled=hasPlantingSlot&&seeds.length?"":" disabled",plantStatus=!hasPlantingSlot?'<small class="mut">Limite de jarros ativos atingido.</small>':seeds.length?'':'<small class="mut">Você não possui sementes disponíveis.</small>';
  setHtmlIfChanged(root,`<header class="garden-heading"><h2>🌱 Jardim</h2><p>Plante sementes, irrigue e colha berries para seus pokémons!</p></header><div class="garden-plant-panel${hasPlantingSlot?"":" garden-plant-panel-disabled"}" aria-disabled="${!hasPlantingSlot}"><b>🌱 Nova plantação</b><select id="GARDEN_SEED_PICKER" aria-label="Semente para o novo jarro"${plantDisabled}><option value="">— Escolha uma semente —</option>${gardenSeedOptions()}</select><button class="b ok-b" onclick="gardenPlantSelected()"${plantDisabled}>🏺 Confirmar e criar jarro</button>${plantStatus}</div><div class="garden-summary"><b>🏺 Jarros: ${g.jarCount}/${GARDEN_MAX_JARS}</b>${free?`<button class="b ok-b" onclick="gardenBuyJar()"${S.co<cost?" disabled":""}>Comprar jarro · 🪙 ${cost}</button>`:`<span class="mut">Limite máximo alcançado</span>`}<small>Cada novo jarro custa 🪙 ${GARDEN_JAR_COST_STEP} a mais que o anterior.</small></div><p class="garden-irrigation-note">Cada irrigação custa 3⚡ do treinador. Fertilizar (500 🪙): mais berries, menor vida útil.</p>${basketHtml}${autoWaterHtml}<div class="garden-grid">${g.jars.map((jar,i)=>jar?gardenJarView(jar,i):"").join("")}</div>`);
  const picker=$("GARDEN_SEED_PICKER");if(picker&&[...picker.options].some(option=>option.value===selected))picker.value=selected;
}
