// @part Mixer (v1.19): combine até 3 berries diferentes (+ até 5 Cubos de Açúcar) para criar Suco de Frutas
const MIXER_SLOTS=3,MIXER_MIN_BERRIES=2,MIXER_MAX_SUGAR=5,MIXER_SUGAR_BONUS=.20;
// v1.24: bônus crescente por cubo (+20%, +40%, +60%, +80%, +100%); total acumulado: 20, 60, 120, 200, 300%
const mixerSugarBonus=n=>{const c=Math.max(0,Math.min(MIXER_MAX_SUGAR,Math.floor(Number(n)||0)));return MIXER_SUGAR_BONUS*c*(c+1)/2};
function mixerState(){
  if(!S.mixer||typeof S.mixer!=="object")S.mixer={};
  const m=S.mixer;
  if(!Array.isArray(m.sel))m.sel=[];
  m.sel=Array.from({length:MIXER_SLOTS},(_,i)=>typeof m.sel[i]==="string"?m.sel[i]:"");
  m.sugar=Math.max(0,Math.min(MIXER_MAX_SUGAR,Math.floor(Number(m.sugar)||0)));
  m.qty=Math.max(1,Math.floor(Number(m.qty)||1));
  return m;
}
function mixerBerryKeys(){return Object.keys(IT).filter(k=>IT[k]&&IT[k][2]==="y"&&(S.inv[k]||0)>0).sort((a,b)=>(Number(IT[a][3])||0)-(Number(IT[b][3])||0)||String(IT[a][0]).localeCompare(String(IT[b][0])))}
function mixerSanitize(){
  const m=mixerState(),seen=new Set();
  m.sel=m.sel.map(k=>{if(!k||!IT[k]||IT[k][2]!=="y"||(S.inv[k]||0)<=0||seen.has(k))return"";seen.add(k);return k});
  m.sugar=Math.min(m.sugar,Math.max(0,S.inv.sugar||0));
  return m;
}
function mixerChosen(){return mixerState().sel.filter(Boolean)}
function mixerXp(berries,sugar){const sum=berries.reduce((a,k)=>a+(Number(IT[k]?.[3])||0),0);return Math.max(1,Math.round(sum*(1+mixerSugarBonus(sugar))))}
function mixerMaxQty(){
  const m=mixerState(),chosen=mixerChosen();if(chosen.length<MIXER_MIN_BERRIES)return 0;
  let max=Math.min(...chosen.map(k=>S.inv[k]||0));
  if(m.sugar>0)max=Math.min(max,Math.floor((S.inv.sugar||0)/m.sugar));
  return Math.max(0,max);
}
function mixerSetBerry(slot,id){const m=mixerState();if(slot<0||slot>=MIXER_SLOTS)return;if(id&&m.sel.some((k,i)=>i!==slot&&k===id))return;m.sel[slot]=id||"";m.last=null;save();renderMixer()}
function mixerSetSugar(delta){const m=mixerState();m.sugar=Math.max(0,Math.min(MIXER_MAX_SUGAR,Math.min(S.inv.sugar||0,m.sugar+delta)));m.last=null;save();renderMixer()}
function mixerSetQty(v){const m=mixerState(),max=Math.max(1,mixerMaxQty());m.qty=v==="max"?max:Math.max(1,Math.min(max,m.qty+v));save();renderMixer()}
function openMixerTab(){const b=document.querySelector('nav button[data-t="MIX"]');if(b)b.click()}
function mixerCraft(){
  const m=mixerSanitize(),chosen=mixerChosen();
  if(chosen.length<MIXER_MIN_BERRIES){toast(`🧃 Escolha pelo menos ${MIXER_MIN_BERRIES} berries diferentes.`);return}
  const max=mixerMaxQty();if(max<=0){toast("🧃 Ingredientes insuficientes.");return}
  const qty=Math.max(1,Math.min(max,m.qty)),sugar=m.sugar,xp=mixerXp(chosen,sugar),id=juiceId(xp);
  ensureJuiceItem(id);
  chosen.forEach(k=>{S.inv[k]-=qty;if(S.inv[k]<=0)delete S.inv[k]});
  if(sugar>0){S.inv.sugar-=sugar*qty;if(S.inv.sugar<=0)delete S.inv.sugar}
  S.inv[id]=(S.inv[id]||0)+qty;
  m.last={id,qty,xp,berries:chosen.map(k=>IT[k][0]),sugar};
  mixerSanitize();m.qty=1;
  saveNow();renderHeader();
  toast(`🧃 ${qty}× Suco de Frutas (+${xp} XP) criado${qty>1?"s":""}!`);
  renderMixer();
}
function mixerBerryLabel(k){return`${typeof berrySpriteHtml==="function"?berrySpriteHtml(k):""}${esc(IT[k][0])}`}
function renderMixer(){
  const root=$("MIX");if(!root)return;
  const m=mixerSanitize(),berries=mixerBerryKeys(),chosen=mixerChosen(),sugarInv=S.inv.sugar||0;
  const max=mixerMaxQty();if(max>0)m.qty=Math.min(m.qty,max);else m.qty=1;
  const sum=chosen.reduce((a,k)=>a+(Number(IT[k][3])||0),0),xp=chosen.length?mixerXp(chosen,m.sugar):0,ready=chosen.length>=MIXER_MIN_BERRIES&&max>0;
  const slots=m.sel.map((sel,i)=>{
    const opts=berries.filter(k=>k===sel||!m.sel.includes(k)).map(k=>`<option value="${k}" ${k===sel?"selected":""}>${esc(IT[k][0])} ×${S.inv[k]} (+${IT[k][3]} XP)</option>`).join("");
    return`<div class="mixer-slot${sel?" filled":""}"><span class="mixer-slot-n">Berry ${i+1}${i>=MIXER_MIN_BERRIES?" · opcional":""}</span><div class="mixer-slot-ico">${sel?(typeof berrySpriteHtml==="function"?berrySpriteHtml(sel):"🍓"):"<span class=\"mixer-empty\">＋</span>"}</div><b>${sel?esc(IT[sel][0]):"Vazio"}</b><small>${sel?`+${IT[sel][3]} XP · ×${S.inv[sel]}`:"&nbsp;"}</small><select aria-label="Berry ${i+1} do Mixer" onchange="mixerSetBerry(${i},this.value)"><option value="">— Nenhuma —</option>${opts}</select></div>`;
  }).join("");
  const cubes=Array.from({length:MIXER_MAX_SUGAR},(_,i)=>`<span class="mixer-cube${i<m.sugar?" on":""}" aria-hidden="true" title="Cubo ${i+1}: +${Math.round(MIXER_SUGAR_BONUS*(i+1)*100)}%">🧊</span>`).join("");
  const sugarBonus=mixerSugarBonus(m.sugar),sugarSteps=Array.from({length:MIXER_MAX_SUGAR},(_,i)=>`+${Math.round(MIXER_SUGAR_BONUS*(i+1)*100)}%`).join(", ");
  const juices=Object.keys(S.inv).filter(k=>IT[k]&&IT[k][2]==="fj"&&S.inv[k]>0).sort((a,b)=>IT[b][3]-IT[a][3]);
  const last=m.last&&IT[m.last.id]?`<div class="mixer-result" role="status"><strong>🎉 Mistura concluída!</strong><span>${m.last.qty}× ${esc(IT[m.last.id][0])} · ${m.last.berries.map(esc).join(" + ")}${m.last.sugar?` + ${m.last.sugar} 🧊`:""}</span></div>`:"";
  root.innerHTML=`<div class="mixer-panel">
  <header class="mixer-heading"><h1>🧃 Mixer</h1><p>Combine de ${MIXER_MIN_BERRIES} a ${MIXER_SLOTS} berries diferentes para criar um <b>Suco de Frutas</b>, que funciona como uma berry no treino. Ele concede a soma do XP das berries, com bônus crescente por Cubo de Açúcar: cada cubo vale 20% a mais que o anterior (${sugarSteps}; máx. ${MIXER_MAX_SUGAR} cubos, até +${Math.round(mixerSugarBonus(MIXER_MAX_SUGAR)*100)}% no total).</p></header>
  ${last}
  ${berries.length?"":`<p class="mut">Você não tem berries na Bag. Consiga berries no Jardim, nas Dungeons ou no Explorar.</p>`}
  <div class="mixer-slots">${slots}</div>
  <div class="mixer-row mixer-sugar"><div><b>🧊 Cubos de Açúcar</b><small>Na Bag: ${sugarInv} · obtidos apenas nas Dungeons e no Explorar</small></div>
    <div class="mixer-stepper"><button class="b sec-b" onclick="mixerSetSugar(-1)" ${m.sugar<=0?"disabled":""} aria-label="Remover cubo">−</button><span class="mixer-cubes">${cubes}<b>${m.sugar}/${MIXER_MAX_SUGAR}</b></span><button class="b sec-b" onclick="mixerSetSugar(1)" ${m.sugar>=MIXER_MAX_SUGAR||m.sugar>=sugarInv?"disabled":""} aria-label="Adicionar cubo">＋</button></div></div>
  <div class="mixer-row mixer-preview"><div><b>Resultado</b><small>${chosen.length?`${sum} XP das berries${m.sugar?` × ${(1+sugarBonus).toFixed(1)} (açúcar +${Math.round(sugarBonus*100)}%)`:""}`:"Escolha as berries acima"}</small></div><strong class="mixer-xp">${chosen.length?`🧃 +${xp} XP`:"—"}</strong></div>
  <div class="mixer-row"><div><b>Quantidade</b><small>${ready?`Máximo com seus ingredientes: ${max}`:chosen.length<MIXER_MIN_BERRIES?`Escolha pelo menos ${MIXER_MIN_BERRIES} berries diferentes`:"Ingredientes insuficientes"}</small></div>
    <div class="mixer-stepper"><button class="b sec-b" onclick="mixerSetQty(-1)" ${!ready||m.qty<=1?"disabled":""} aria-label="Diminuir quantidade">−</button><b class="mixer-qty">${ready?m.qty:0}</b><button class="b sec-b" onclick="mixerSetQty(1)" ${!ready||m.qty>=max?"disabled":""} aria-label="Aumentar quantidade">＋</button><button class="b sec-b" onclick="mixerSetQty('max')" ${!ready?"disabled":""}>Máx.</button></div></div>
  <button class="b ok-b mixer-go" onclick="mixerCraft()" ${ready?"":"disabled"}>🧃 Misturar${ready?` ${m.qty}× (+${xp} XP)`:""}</button>
  <h3>Seus Sucos de Frutas</h3>
  ${juices.length?`<div class="mixer-juices">${juices.map(k=>`<span class="mixer-juice">🧃 <b>+${IT[k][3]} XP</b> ×${S.inv[k]}</span>`).join("")}</div><p class="hint">Selecione o suco na janela de treino de um Pokémon, como uma berry.</p>`:`<p class="mut">Nenhum suco ainda.</p>`}
</div>`;
}
