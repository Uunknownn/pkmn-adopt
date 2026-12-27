// @part Breeding (Ditto, streak, aceleração, acúmulo de ovos e offline)


let BR_SEL1="",BR_SEL2="",BR_MODE="ditto";
function isBreedBlocked(c){
  return !c||c.t!="mon"||c.d===132;
}
// v1.88: todo ovo gerado é sempre da primeira forma da linha evolutiva (Hitmontop → Tyrogue, Charizard → Charmander, Jolteon → Eevee...)
function breedEggSpecies(d){
  if(!d)return d;
  return root(isSpecial(d)?(SPECIAL_EGG_SPECIES[d]||SPECIAL_BASE[d]):d);
}
function breedMatchSpecies(d){return root(breedEggSpecies(d))}
function breedOffspringSpecies(d1,d2){const special=[d1,d2].find(isSpecial);return special?root(SPECIAL_EGG_SPECIES[special]||SPECIAL_BASE[special]):breedEggSpecies(d1)}
// v1.39: card de destaque do Ditto (status no modo Pokémon + Ditto e parceiro no processo ativo)
function brDittoCard(mode){
  const m=(typeof allMonObjs==="function"?allMonObjs():[...S.party,...S.box]).find(c=>c&&c.t==="mon"&&c.d===132),has=mode==="active"||hasDitto(),mon=m||{t:"mon",d:132,r:0,s:0,fey:0,lv:0};
  const title=mode==="active"?"Ditto (parceiro)":has?"✓ Você possui Ditto":"✗ Você não possui Ditto",sub=mode==="active"?"Faz par com o Pokémon enviado":has?"Pronto para o Breeding com qualquer Pokémon":"Obtenha um Ditto para usar este modo";
  return`<div class="card br-ditto-card ${has?"br-ditto-yes":"br-ditto-no"}" style="cursor:default">
    <span class="dex-tag">${m?dexLabel(m):"#132"}</span>
    <div class="dot" style="background:${RC[mon.r]||"var(--bd)"}"><div class="dot-in${mon.fey?" fey-sprite-wrap":""}" style="background:${TC[TYP[131][0]]}"><img crossorigin="anonymous" loading="lazy" src="${creatureSpriteUrl(mon)}" alt="Ditto" onload="applySpriteBgColor(this,132,${mon.s?1:0})" onerror="fallbackCreatureSprite(this,132,${mon.s?1:0})"></div></div>
    <b>${title}</b><small>${sub}</small>
  </div>`;
}
function hasDitto(){
  return [...S.party,...S.box,...S.ex.flatMap(e=>e.ms),...(S.tr||[]).map(t=>t.mon)].some(c=>c&&c.t=="mon"&&c.d===132);
}
const brItemTxt=c=>c&&c.it&&IT[c.it]?` · 🎒 ${IT[c.it][0]}`:"";
function brDittoOpts(sel){
  const a=[];
  S.party.forEach((c,i)=>!isBreedBlocked(c)&&a.push(["p:"+i,c]));
  S.box.forEach((c,i)=>!isBreedBlocked(c)&&a.push(["b:"+i,c]));
  a.sort(([,x],[,y])=>(dexNum(x.d)||9999)-(dexNum(y.d)||9999)||(y.lv||1)-(x.lv||1));
  return'<option value="">— Escolher Pokémon —</option>'+a.map(([v,c])=>`<option value="${v}"${v==sel?" selected":""}>${dexLabel(c)} ${v[0]=="p"?"Party":"Box"} · ${c.fey?"Galaxy ":""}${c.s?"✨ ":""}${N[c.d-1]} (${ensureGender(c)}) Nv ${c.lv}${brItemTxt(c)}${(isMega(c.d)||isSpecial(c.d))?` → Ovo: ${N[breedEggSpecies(c.d)-1]}`:""}</option>`).join("");
}
function brPairMaleOpts(sel){
  const a=[];
  S.party.forEach((c,i)=>!isBreedBlocked(c)&&ensureGender(c)==="M"&&a.push(["p:"+i,c]));
  S.box.forEach((c,i)=>!isBreedBlocked(c)&&ensureGender(c)==="M"&&a.push(["b:"+i,c]));
  a.sort(([,x],[,y])=>(dexNum(x.d)||9999)-(dexNum(y.d)||9999)||(y.lv||1)-(x.lv||1));
  return'<option value="">— Escolher Macho (♂) —</option>'+a.map(([v,c])=>`<option value="${v}"${v==sel?" selected":""}>${dexLabel(c)} ${v[0]=="p"?"Party":"Box"} · ${c.fey?"Galaxy ":""}${c.s?"✨ ":""}${N[c.d-1]} (♂) Nv ${c.lv}${brItemTxt(c)}${(isMega(c.d)||isSpecial(c.d))?` → Ovo: ${N[breedEggSpecies(c.d)-1]}`:""}</option>`).join("");
}
function brPairFemaleOpts(sel,maleMon){
  const maleBase=maleMon?breedMatchSpecies(maleMon.d):null;
  const a=[];
  S.party.forEach((c,i)=>!isBreedBlocked(c)&&ensureGender(c)==="F"&&(!maleMon||breedMatchSpecies(c.d)===maleBase)&&a.push(["p:"+i,c]));
  S.box.forEach((c,i)=>!isBreedBlocked(c)&&ensureGender(c)==="F"&&(!maleMon||breedMatchSpecies(c.d)===maleBase)&&a.push(["b:"+i,c]));
  a.sort(([,x],[,y])=>(dexNum(x.d)||9999)-(dexNum(y.d)||9999)||(y.lv||1)-(x.lv||1));
  return'<option value="">— Escolher Fêmea (♀) mesma espécie —</option>'+a.map(([v,c])=>`<option value="${v}"${v==sel?" selected":""}>${dexLabel(c)} ${v[0]=="p"?"Party":"Box"} · ${c.fey?"Galaxy ":""}${c.s?"✨ ":""}${N[c.d-1]} (♀) Nv ${c.lv}${brItemTxt(c)}${(isMega(c.d)||isSpecial(c.d))?` → Ovo: ${N[breedEggSpecies(c.d)-1]}`:""}</option>`).join("");
}
function rollBreedWaitMs(spId){
  const ranges=[[60,120],[121,240],[241,480],[481,720],[3600,5400],[5400,7200]]; // v2.39: Lendário (1h–1h30) e Mega (1h30–2h) demoram consideravelmente mais
  const rank=Math.max(0,Math.min(5,Number(rarityOf(spId))||0));
  const [minSec,maxSec]=ranges[rank];
  return 2*(minSec+Math.floor(Math.random()*(maxSec-minSec+1)))*1000;
}
function getNextEggSeqForSpecies(spId){
  if(!spId)return 1;
  if(S.br && S.br.lastEggSpecies===spId){
    return Math.max(1,(S.br.seqCount||0)+1);
  }
  return 1;
}
function makeBreedEgg(spId,seqBonus){
  const seq=(typeof seqBonus==="number"&&seqBonus>=1)?Math.floor(seqBonus):getNextEggSeqForSpecies(spId);
  const shinyChance=1+tb("s")+seq;
  const isShiny=Math.random()*100<shinyChance?1:0;
  const rVal=rarityOf(spId);
  return{t:"egg",src:"breeding",d:spId,r:rVal,need:NEED[rVal],p:0,h:Math.random()*360|0,f:Math.random()*SHP.length|0,s:isShiny};
}
function recordGeneratedEgg(spId,eggObj){
  const prevSp=S.br.lastEggSpecies;
  const nextSeq=(prevSp===spId)?((S.br.seqCount||0)+1):1;
  S.br.lastEggSpecies=spId;
  S.br.seqCount=nextSeq;
  S.br.streak=nextSeq;
  S.br.eggs.push(eggObj);
  return nextSeq;
}
function ensureBreedState(){
  S.br=S.br||{slot:null,eggs:[],lastSpecies:null,lastEggSpecies:null,seqCount:0,streak:0,sp1:150,sp2:400};
  if(!Array.isArray(S.br.eggs))S.br.eggs=[];
  const caps=[4,6,8,10];
  if(!Number.isInteger(S.br.eggCapLevel)||S.br.eggCapLevel<0||S.br.eggCapLevel>3){
    const legacyCap=Number(S.br.eggCap);
    S.br.eggCapLevel=caps.indexOf(legacyCap);
    if(S.br.eggCapLevel<0)S.br.eggCapLevel=0;
  }
  S.br.eggCap=caps[S.br.eggCapLevel];
  if(S.br.slot&&typeof S.br.slot!=="object")S.br.slot=null;
  if(!S.br.sp1||S.br.sp1<150)S.br.sp1=150;
  if(!S.br.sp2||S.br.sp2<400)S.br.sp2=400;
  if(S.br.lastEggSpecies==null&&S.br.lastSpecies!=null){
    S.br.lastEggSpecies=S.br.lastSpecies;
  }
  if(typeof S.br.seqCount!=="number"||S.br.seqCount<0){
    S.br.seqCount=0;
  }
  processBreedingProgress(Date.now());
}
const isBreederItem=id=>!!(id&&IT[id]&&IT[id][2]==="br");
const breederPer=sl=>(sl&&((sl.mon&&isBreederItem(sl.mon.it))||(sl.partner&&isBreederItem(sl.partner.it))))?2:1;
function genBreedEggs(spId,n){
  let seq=1;
  const capacity=Math.max(0,(S.br.eggCap||4)-(S.br.eggs||[]).length);
  const count=Math.min(Math.max(0,Math.floor(n)||0),capacity);
  for(let k=0;k<count;k++){
    const nextSeq=getNextEggSeqForSpecies(spId);
    const eggObj=makeBreedEgg(spId,nextSeq);
    seq=recordGeneratedEgg(spId,eggObj);
  }
  return count?seq:0;
}
function processBreedingProgress(now){
  if(!S.br||!S.br.slot||!S.br.slot.mon)return false;
  if(!Array.isArray(S.br.eggs))S.br.eggs=[];
  const sl=S.br.slot;
  const spId=breedOffspringSpecies(sl.mon.d,sl.partner&&sl.partner.d);
  let generated=0;
  if(sl.ready&&(!sl.end||now>=sl.end)){
    const made=genBreedEggs(spId,breederPer(sl));
    if(!made){sl.end=0;return false;}
    sl.streak=made;
    sl.ready=false;
    sl.end=now+rollBreedWaitMs(spId);
    S.br.sp1=150;
    S.br.sp2=400;
    generated++;
  }
  while(sl.end&&now>=sl.end&&generated<500){
    const made=genBreedEggs(spId,breederPer(sl));
    if(!made){sl.ready=true;sl.end=0;break;}
    sl.streak=made;
    sl.ready=false;
    sl.end+=rollBreedWaitMs(spId);
    S.br.sp1=150;
    S.br.sp2=400;
    generated++;
  }
  if(sl.end&&now>=sl.end&&generated>=500){
    sl.end=now+rollBreedWaitMs(spId);
  }
  return generated>0;
}
function startBreeding(){
  ensureBreedState();
  if(S.br.slot)return;
  if(BR_MODE==="pair"){
    if(!BR_SEL1||!BR_SEL2||BR_SEL1===BR_SEL2)return;
    const arr1=BR_SEL1[0]=="p"?S.party:S.box,idx1=+BR_SEL1.slice(2),m1=arr1[idx1];
    const arr2=BR_SEL2[0]=="p"?S.party:S.box,idx2=+BR_SEL2.slice(2),m2=arr2[idx2];
    if(isBreedBlocked(m1)||isBreedBlocked(m2)||breedMatchSpecies(m1.d)!==breedMatchSpecies(m2.d))return;
    const g1=ensureGender(m1),g2=ensureGender(m2);
    if(!((g1==="M"&&g2==="F")||(g1==="F"&&g2==="M")))return;
    if(m1.it&&!isBreederItem(m1.it))S.inv[m1.it]=(S.inv[m1.it]||0)+1;
    if(m2.it&&!isBreederItem(m2.it))S.inv[m2.it]=(S.inv[m2.it]||0)+1;
    [[arr1,m1],[arr2,m2]].forEach(([arr,monObj])=>{const p=arr.indexOf(monObj);if(p>=0)arr.splice(p,1)});
    const eggSp=breedOffspringSpecies(m1.d,m2.d);
    S.br.lastSpecies=eggSp;
    const nextSeq=getNextEggSeqForSpecies(eggSp);
    S.br.slot={mon:m1,partner:m2,end:Date.now()+rollBreedWaitMs(eggSp),streak:nextSeq,ready:false};
    BR_SEL1="";BR_SEL2="";
    render();
    return;
  }
  if(!hasDitto())return;
  if(!BR_SEL1)return;
  const srcArr=BR_SEL1[0]=="p"?S.party:S.box;
  const idx=+BR_SEL1.slice(2);
  const c=srcArr[idx];
  if(isBreedBlocked(c))return;
  if(c.it&&!isBreederItem(c.it))S.inv[c.it]=(S.inv[c.it]||0)+1;
  srcArr.splice(idx,1);
  const eggSp=breedEggSpecies(c.d);
  S.br.lastSpecies=eggSp;
  const nextSeq=getNextEggSeqForSpecies(eggSp);
  S.br.slot={mon:c,partner:null,end:Date.now()+rollBreedWaitMs(eggSp),streak:nextSeq,ready:false};
  BR_SEL1="";
  render();
}
function cancelBreeding(){
  ensureBreedState();
  const sl=S.br.slot;if(!sl||!sl.mon)return;
  [sl.mon,sl.partner].filter(Boolean).forEach(m=>deliverToPartyOrBox(m));
  S.br.slot=null;
  render();
}
function upgradeBreedingCapacity(){
  ensureBreedState();
  const level=S.br.eggCapLevel;
  if(level>=3)return;
  const cost=(level+1)*5000;
  if(S.co<cost)return toast("Moedas insuficientes para ampliar o limite de ovos.");
  S.co-=cost;S.st.sp=(S.st.sp||0)+cost;
  S.br.eggCapLevel=level+1;S.br.eggCap=[4,6,8,10][S.br.eggCapLevel];
  processBreedingProgress(Date.now());
  toast(`🥚 Limite de ovos aumentado para ${S.br.eggCap}!`);
  render();saveNow();
}
function speedUpBreeding(tier,pct){
  ensureBreedState();
  const sl=S.br.slot;if(!sl)return;
  const cost=tier===2?(S.br.sp2||400):(S.br.sp1||150);
  if(S.co<cost)return;
  S.co-=cost;S.st.sp+=cost;
  if(tier===2)S.br.sp2=cost*2;
  else S.br.sp1=cost*2;
  const now=Date.now(),rem=Math.max(0,(sl.end||now)-now);
  sl.end=now+Math.round(rem*(1-pct));
  render();saveNow();
}
function donateBreedingEggAt(i){
  ensureBreedState();
  const eggs=S.br.eggs||[],egg=eggs[i];
  if(!egg)return;
  // Seeds ordenadas da pior para a melhor Berry; melhores seeds são raras e ovos mais raros puxam a chance para cima.
  const seedIds=["bs1","bs2","bs3","bs4","bs5","bs6","bs7","bs8","bs9","bs10","bs11","bs12"].filter(id=>IT[id]?.[2]==="seed");
  if(!seedIds.length)return;
  const eggRarity=Math.max(0,Math.min(5,Math.floor(Number(egg.r)||0))),decay=[.35,.36,.37,.55,1.25,1.4][eggRarity]; // v2.48: Lendário/Mega (>1) passam a favorecer as seeds mais raras (peso cresce a cada nível); as demais raridades seguem favorecendo as comuns
  const weights=seedIds.map((_,k)=>Math.pow(decay,k)),totalWeight=weights.reduce((a,b)=>a+b,0);
  const amount=1;
  const received=[];
  for(let n=0;n<amount;n++){
    let roll=Math.random()*totalWeight,id=seedIds[0];
    for(let k=0;k<seedIds.length;k++){roll-=weights[k];if(roll<=0){id=seedIds[k];break}}
    S.inv[id]=(S.inv[id]||0)+1;received.push(IT[id][0]);
  }
  eggs.splice(i,1);
  processBreedingProgress(Date.now());
  const counts=received.reduce((m,name)=>(m[name]=(m[name]||0)+1,m),{});
  toast(`🌱 Ovo doado! Você recebeu ${Object.entries(counts).map(([name,q])=>`${q}× ${name}`).join(", ")}.`);
  render();saveNow();
}
function collectBreedingEggAt(i){
  ensureBreedState();
  cleanParty();
  if(S.party.length>=6){toast("🥚 Party cheia (6/6). Libere espaço para coletar o ovo.");render();return}
  const e=(S.br.eggs||[]).splice(i,1)[0];
  if(!e)return;
  S.party.push(e);
  processBreedingProgress(Date.now());
  render();saveNow();
}
function collectAllBreedingEggs(){
  ensureBreedState();
  cleanParty();
  if(S.party.length>=6){toast("🥚 Party cheia (6/6). Libere espaço para coletar os ovos.");render();return}
  while(S.party.length<6&&S.br.eggs&&S.br.eggs.length){
    S.party.push(S.br.eggs.shift());
  }
  processBreedingProgress(Date.now());
  render();saveNow();
}
function detectBreedingPair(){
  ensureBreedState();
  if(S.br.slot)return;
  const pool=[];
  S.party.forEach((c,i)=>!isBreedBlocked(c)&&pool.push({v:"p:"+i,c}));
  S.box.forEach((c,i)=>!isBreedBlocked(c)&&pool.push({v:"b:"+i,c}));
  const males=pool.filter(x=>ensureGender(x.c)==="M");
  const females=pool.filter(x=>ensureGender(x.c)==="F");
  for(const m of males){
    const f=females.find(y=>breedMatchSpecies(y.c.d)===breedMatchSpecies(m.c.d)&&y.v!==m.v);
    if(f){
      BR_MODE="pair";
      BR_SEL1=m.v;
      BR_SEL2=f.v;
      breedingUi();
      return;
    }
  }
}
function breedingUi(){
  ensureBreedState();
  cleanParty();
  const dittoOk=hasDitto();
  const sl=S.br.slot;
  const eggs=S.br.eggs||[];
  const freeParty=Math.max(0,6-S.party.length);
  const previewSpId=sl&&sl.mon?breedOffspringSpecies(sl.mon.d,sl.partner&&sl.partner.d):null;
  const curSeq=previewSpId?getNextEggSeqForSpecies(previewSpId):1;
  const shinyPreview=(1+tb("s")+curSeq).toFixed(0);
  let html=`
    <h3>Breeding</h3>
    <p class="hint">Utilize um casal de pokémons da mesma espécie, ou um pokémon de qualquer gênero fazendo par com um Ditto para produzir ovos.</p>
    <p class="hint">Cada ovo de um mesmo pokémon gerado em sequência aumenta em 1% a chance do próximo ovo chocar em um Shiny.</p>
    <div class="ap" style="align-items:center;margin:8px 0"><b>🥚 Limite de ovos: ${eggs.length}/${S.br.eggCap}</b>${S.br.eggCapLevel<3?`<button class="b ok-b" onclick="upgradeBreedingCapacity()"${S.co<(S.br.eggCapLevel+1)*5000?" disabled":""}>⬆️ Aumentar para ${[6,8,10][S.br.eggCapLevel]} ovos · 🪙 ${((S.br.eggCapLevel+1)*5000).toLocaleString("pt-BR")}</button>`:`<span class="mut">Limite máximo atingido</span>`}</div>
  `;
  if(eggs.length){
    html+=`
      <div style="margin:10px 0">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <b>🥚 Ovos Acumulados (${eggs.length})</b>
          ${eggs.length>1?`<button class="b" onclick="collectAllBreedingEggs()"${freeParty<=0?" disabled":""}>📥 Coletar Máx. (${Math.min(eggs.length,freeParty)})</button>`:""}
        </div>
        ${freeParty<=0?'<small style="color:#ef4444">Party cheia (6/6). Libere espaço para coletar.</small>':`<small class="mut">Party: ${S.party.length}/6</small>`}
        <div class="grid" style="margin-top:8px">${eggs.map((egItem,idx)=>`
          <div class="card" style="cursor:default;border-color:${RC[egItem.r]??"var(--bd)"}">
            <span class="dex-tag">#${idx+1}</span>
            ${eg(egItem)}
            <b>Ovo de ${N[egItem.d-1]}</b>
            <small>${RN[egItem.r]||""}</small>
            <div class="sell-row" style="width:100%;gap:6px"><button class="b ok-b" style="flex:1" onclick="collectBreedingEggAt(${idx})"${freeParty<=0?" disabled":""}>🥚 Coletar</button><button class="b dn-b" style="flex:1" onclick="donateBreedingEggAt(${idx})">🤝 Doar</button></div>
          </div>`).join("")}</div>
      </div>
    `;
  }
  if(!sl){
    const maleObj=BR_SEL1?((BR_SEL1[0]=="p"?S.party:S.box)[+BR_SEL1.slice(2)]):null;
    const canStartPair=!!(BR_SEL1&&BR_SEL2&&BR_SEL1!==BR_SEL2);
    const canStartDitto=!!(dittoOk&&BR_SEL1);
    html+=`
      <div class="ap" style="margin:8px 0">
        <button class="b ${BR_MODE==="ditto"?"ok-b":"sec-b"}" onclick="BR_MODE='ditto';BR_SEL1='';BR_SEL2='';breedingUi()">🧬 Pokémon + Ditto</button>
        <button class="b ${BR_MODE==="pair"?"ok-b":"sec-b"}" onclick="BR_MODE='pair';BR_SEL1='';BR_SEL2='';breedingUi()">💑 Casal Mesma Espécie</button>
      </div>
    `;
    if(BR_MODE==="pair"){
      html+=`
        <div class="ap" style="margin:10px 0">
          <select onchange="BR_SEL1=this.value;BR_SEL2='';breedingUi()" style="flex:1;min-width:190px">${brPairMaleOpts(BR_SEL1)}</select>
          <select onchange="BR_SEL2=this.value;breedingUi()" style="flex:1;min-width:190px">${brPairFemaleOpts(BR_SEL2,maleObj)}</select>
          <button class="b ok-b" onclick="startBreeding()"${!canStartPair?" disabled":""}>🧬 Iniciar Casal</button>
          <button class="b sec-b" onclick="detectBreedingPair()">🔍 Detectar Casal</button>
        </div>
      `;
    }else{
      html+=`
        ${brDittoCard("status")}
        <div class="ap" style="margin:10px 0">
          <select onchange="BR_SEL1=this.value;breedingUi()" style="flex:1;min-width:210px">${brDittoOpts(BR_SEL1)}</select>
          <button class="b ok-b" onclick="startBreeding()"${!canStartDitto?" disabled":""}>🧬 Iniciar Breeding</button>
        </div>
      `;
    }
  }else{
    const m=sl.mon,p=sl.partner;
    const c1=S.br.sp1||150,c2=S.br.sp2||400;
    const activeSeq=getNextEggSeqForSpecies(breedOffspringSpecies(m.d,p&&p.d));
    html+=`
      <div class="br-active-row">
      <div class="card" style="cursor:default;max-width:360px;border-color:${RC[m.r]};margin:10px 0">
        <span class="dex-tag">${dexLabel(m)}</span>
        <div class="dot" style="background:${RC[m.r]}"><div class="dot-in${m.fey?" fey-sprite-wrap":""}" style="background:${TC[TYP[m.d-1][0]]}"><img crossorigin="anonymous" loading="lazy" src="${creatureSpriteUrl(m)}" alt="" onload="applySpriteBgColor(this,${m.d},${m.s?1:0})" onerror="fallbackCreatureSprite(this,${m.d},${m.s?1:0})"></div></div>
        <b>${monNameHtml(m)} ${genderBadge(m)}${p?` + ${monNameHtml(p)} ${genderBadge(p)}`:""}</b>
        <small>Nv ${m.lv}${p?` / Nv ${p.lv}`:""} · Gera ovo de <b>${N[breedOffspringSpecies(m.d,p&&p.d)-1]}</b> (${activeSeq}º ovo · +${activeSeq}% · ${shinyPreview}% Shiny)</small>
        ${breederPer(sl)>1?'<small style="font-weight:800;color:#7c3aed">🥚🥚 Breeder ativo: 2 ovos por vez!</small>':""}
        ${eggs.length>=S.br.eggCap&&sl.ready?'<small style="font-weight:800;color:#b45309">Limite atingido: colete ou doe ovos para continuar.</small>':""}
        <div class="sell-row" style="width:100%">
          <button class="b sec-b" onclick="speedUpBreeding(1,0.5)"${S.co<c1?" disabled":""}>Acelerar (🪙 ${c1})</button>
          <button class="b" onclick="speedUpBreeding(2,0.8)"${S.co<c2?" disabled":""}>Acelerar mais (🪙 ${c2})</button>
        </div>
        <button class="b dn-b" onclick="cancelBreeding()">Retirar Pokémon</button>
      </div>
      ${p?"":brDittoCard("active")}
      </div>
    `;
  }
  $("BR").innerHTML=html;
}
