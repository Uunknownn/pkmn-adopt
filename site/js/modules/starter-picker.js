// @part Seleção do Pokémon inicial (Starter)
const dexLabel=c=>`#${dexNum(c.d)}`;
const STARTERS=[
  {g:"Geração I · Kanto",l:[1,4,7,SPECIAL_PIKACHU_ID]},
  {g:"Geração II · Johto",l:[152,155,158,179]},
  {g:"Geração III · Hoenn",l:[252,255,258,280]},
  {g:"Geração IV · Sinnoh",l:[387,390,393,403]},
  {g:"Geração V · Unova",l:[495,498,501,607]},
  {g:"Geração VI · Kalos",l:[650,653,656,679]}
];
let ST_PICK=0;
function openStarterPicker(){
  ST_PICK=0;
  $("SM_LIST").innerHTML=STARTERS.map(G=>`<div class="sm-gen"><h4>${G.g}</h4><div class="sm-row${G.l.length>3?" four":""}">${G.l.map(d=>`<button type="button" class="sm-opt${d===SPECIAL_PIKACHU_ID?" pika":""}" data-d="${d}" onclick="pickStarter(${d})"><img src="${sprUrl(d,0)}" alt="${N[d-1]}" loading="lazy" onerror="this.style.visibility='hidden'"><span>${N[d-1]}</span><small>${TYP[d-1].split("").map(k=>TNm[k]).join(" / ")}</small></button>`).join("")}</div></div>`).join("");
  $("SM_SEL").textContent="Toque em um Pokémon";$("SM_OK").disabled=true;
  $("SM").hidden=false;
}
function pickStarter(d){
  ST_PICK=d;
  document.querySelectorAll("#SM_LIST .sm-opt").forEach(b=>b.classList.toggle("on",+b.dataset.d===d));
  $("SM_SEL").innerHTML=`Inicial escolhido: <b>${N[d-1]}</b> · ${tyi(d)}`;
  $("SM_OK").disabled=false;
}
function confirmStarter(){
  const d=ST_PICK;if(!d||!S.starterPending)return;
  const r=R(d),e={t:"egg",src:"starter",d,r,need:NEED[r],p:0,h:Math.random()*360|0,f:Math.random()*SHP.length|0,mn:1,rv:1};
  cleanParty();S.party.unshift(e);delete S.starterPending;
  $("SM").hidden=true;
  toast(`⭐ Ovo de ${N[d-1]} adicionado à Party como seu Main!`);
  render();saveNow();
}
$("SM_OK").onclick=confirmStarter;
function maybeStarterPicker(){if(S.starterPending&&S.name&&$("NM").hidden)openStarterPicker()}

function setName(){const v=$("NI").value.trim().slice(0,20);if(!v)return;S.name=v;$("NM").hidden=true;render();if(adminNameCandidate()&&!adm()){document.querySelector('nav button[data-t="A"]').click();$("ADM_PASSWORD")?.focus();return}maybeStarterPicker();if(!adminNameCandidate()&&$("A").classList.contains("on"))document.querySelector('nav button[data-t="L"]').click();render()}
$("NB").onclick=setName;$("NI").onkeydown=e=>{if(e.key=="Enter")setName()};
$("CN").onclick=()=>{$("NI").value=S.name||"";$("RS").hidden=!S.name;$("NM").classList.add("edit");$("NM").hidden=false;$("NI").focus()};

function pkConfirm(msg){
  try{
    if(typeof window.confirm==="function")return !!window.confirm(msg);
  }catch(e){}
  return true;
}

function resetSaveGame(){
  if($("RS_CONFIRM"))return;
  const ov=document.createElement("div");
  ov.id="RS_CONFIRM";
  ov.style.cssText="position:fixed;inset:0;z-index:60;background:rgba(9,13,22,.85);display:grid;place-items:center;padding:16px";
  ov.innerHTML=`<div style="background:var(--card);color:var(--tx);border:2px solid var(--bd);border-radius:16px;max-width:380px;width:100%;padding:16px;display:flex;flex-direction:column;gap:10px;text-align:center"><b style="font-size:17px">⚠️ Excluir save e começar novo jogo?</b><span style="font-size:13.5px;line-height:1.4">Esta ação é <b>SEM VOLTA</b>! Todo o seu save (Pokémon, Box, itens, moedas e estatísticas) será excluído permanentemente.</span><button class="b dn-b" id="RS_YES">🗑️ Sim, excluir tudo</button><button class="b sec-b" id="RS_NO">Cancelar</button></div>`;
  document.body.appendChild(ov);
  $("RS_NO").onclick=()=>ov.remove();
  $("RS_YES").onclick=doResetSave;
}
function doResetSave(){
  RESETTING=true;
  if(_saveT){clearTimeout(_saveT);_saveT=0}
  try{localStorage.removeItem("pkchoc-beta");localStorage.removeItem("pkchoc-beta-writer")}catch(e){}
  location.reload();
}

function recoverEnergySeconds(secs){
  if(secs<=0)return;
  const mxEn=maxEnergy();
  if(S.en<mxEn)S.en=Math.min(mxEn,S.en+secs);
}

function processPartyXmSeconds(secs){
  if(secs<=0||!S.party||!S.party.length)return false;
  if(secs>120)return false; // v2.53: correção — XP passivo (xm/Marca) não acumula em rajadas de catch-up offline/aba em segundo plano
  let changed=false;
  for(let idx=0;idx<S.party.length;idx++){
    const c=S.party[idx];
    if(!c||c.t!=="mon")continue;
    const itemType=c.it&&IT[c.it]?IT[c.it][2]:"",itemRate=itemType==="xm"?(IT[c.it][3]||0):itemType==="mk"?MARK_POKEMON_XPS:0;
    let add=itemRate*secs;
    if(c.mn){ // Main: +5 XP por minuto (1 XP a cada 12 s, contado em segundos inteiros)
      const tot=(c.mxs||0)+secs;
      add+=Math.floor(tot/12);
      c.mxs=tot%12;
    }
    if(add>0){
      gain(c,add);
      changed=true;
    }
  }
  return changed;
}

function updatePartyXpOnly(){
  const partyGrid=$("party");
  if(!partyGrid)return;
  const cards=partyGrid.children;
  if(!cards||cards.length!==6)return renderParty();
  for(let i=0;i<6;i++){
    const c=S.party[i];
    const card=cards[i];
    if(!c||c.t!=="mon"||!card||card.classList.contains("empty"))continue;
    const needed=xn(c.lv);
    const pct=Math.min(100,((c.xp||0)/needed)*100);
    const statBox=card.querySelector('div[style*="padding:5px 8px"]');
    if(statBox){
      const rows=statBox.children;
      if(rows[0]&&rows[0].children.length>=2){
        rows[0].children[0].textContent=`Nv ${c.lv}`;
        rows[0].children[1].textContent=`${c.xp||0}/${needed} XP`;
      }
      const barFill=statBox.querySelector(".bar i");
      if(barFill)barFill.style.width=pct+"%";
    }
  }
}

// v1.19: cada ovo da Party recebe 1 clique automático a cada 2 segundos (sem custo de energia)
function processPartyEggTicks(ticks,silent=false){
  if(ticks<=0||!S.party||!S.party.length)return 0;
  let hatched=0;const msgs=[];
  for(let idx=0;idx<S.party.length;idx++){
    const c=S.party[idx];if(!c||c.t!="egg")continue;
    const req=c.need||NEED[c.r]||4;
    c.p=Math.min(req,(c.p||0)+ticks);
    if(c.p>=req){
      const n=born(c),hXp=10+Math.floor(Math.random()*11);gain(n,hXp);gainTrainerXp(hXp);S.party[idx]=n;S.co+=10;hatched++;
      const m=`🎉 Nasceu ${n.fey?"Galaxy ":""}${n.s?"✨ ":""}${N[n.d-1]} (${RN[n.r]})! +${hXp} XP`;msgs.push(m);
      if(cur===idx&&$("MS"))$("MS").textContent=m;
    }
  }
  if(hatched)toast(hatched===1?msgs[0]:`🎉 ${hatched} ovos chocaram na Party!`);
  return hatched;
}

function processPartyMinutes(ticks,silent=false){
  if(ticks<=0||!S.party||!S.party.length)return;
  const onPartyTab=$("P")&&$("P").classList.contains("on"),catchup=!!silent; // v2.53
  let hatched=0,leveled=0;
  for(let t=0;t<ticks;t++){
    for(let idx=0;idx<S.party.length;idx++){
      const c=S.party[idx];if(!c)continue;
      S.co++;S.st.w++;
      if(c.t=="egg"){
        // v1.19: ovos agora recebem 1 clique automático a cada 2s (processPartyEggTicks)
      }else{
        if(catchup)continue; // v2.53: interação automática em catch-up não concede XP ao Pokémon/treinador nem consome Berries
        let bx=0;
        if(BERRY_SEL&&IT[BERRY_SEL]&&S.inv[BERRY_SEL]>0){bx=IT[BERRY_SEL][3];S.inv[BERRY_SEL]--;if(S.inv[BERRY_SEL]<=0)BERRY_SEL=""}
        const txBonus=tb("tx")+trainerLevelBonus();
        const autoXp=xb(c)+txBonus+bx;
        gainTrainerXp(1);
        const lvMsg=gain(c,autoXp);
        if(lvMsg)leveled++;
      }
    }
  }
  if(silent&&ticks>0&&onPartyTab&&!hatched&&!leveled)toast(`⏱️ Progresso offline: ${ticks} min na Party!`);
}
