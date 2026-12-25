// @part Toasts, slots, revelar ovos, upgrades do lab, boost, tema

let SMG="",SEL={},BERRY_SEL="",TRADE_SEL="",TRADE_DUP=false,REORDER_MODE=false,ORD_PICK=-1;
function toggleReorder(){REORDER_MODE=!REORDER_MODE;ORD_PICK=-1;render()}
function swapParty(i){const mi=S.party.findIndex(c=>c&&c.mn);if(mi>=0&&(i===mi||ORD_PICK===mi)){toast("⭐ O Main fica sempre em primeiro.");ORD_PICK=-1;render();return}if(ORD_PICK<0){ORD_PICK=i;render();return}if(ORD_PICK!==i){const tmp=S.party[ORD_PICK];S.party[ORD_PICK]=S.party[i];S.party[i]=tmp}ORD_PICK=-1;render()}


function toast(msg, kind=""){
  if(!msg||S&&S.thm&&S.thm.hideToasts)return;
  let box=document.getElementById("PK_TOAST_CONTAINER");
  if(!box){
    box=document.createElement("div");
    box.id="PK_TOAST_CONTAINER";
    document.body.appendChild(box);
  }
  const el=document.createElement("div");
  el.className="pk-toast"+(kind?" "+kind:"");
  el.textContent=String(msg);
  el.setAttribute("role","button");el.setAttribute("tabindex","0");el.setAttribute("aria-label","Mensagem flutuante; toque para dispensar todas");
  const dismissAll=()=>{const stack=document.getElementById("PK_TOAST_CONTAINER");if(stack)stack.replaceChildren()};
  el.addEventListener("click",dismissAll);
  el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();dismissAll()}});
  box.appendChild(el);
  while(box.children.length>3)box.firstElementChild.remove();
  requestAnimationFrame(()=>el.classList.add("show"));
  setTimeout(()=>{
    el.classList.remove("show");
    setTimeout(()=>el.remove(),220);
  },5500);
}

const sm=t=>{SMG=t;toast(t)};
const EXUP_COST=[5000,10000,15000];
const exUpLv=()=>Math.min(3,Math.max(0,Number(S.exUp&&S.exUp.lv)||0));
const mx=()=>3+exUpLv();

const SHP=["50% 50% 50% 50%/60% 60% 40% 40%","50%","45% 45% 55% 55%/70% 70% 30% 30%","40% 40% 50% 50%/55% 55% 45% 45%","50% 50% 40% 40%/40% 40% 60% 60%"];
const eg=e=>{
  const h=e.h??40,shape=(e.f??0)%SHP.length,cx=24,cy=32;
  // v2.35: silhueta e textura por variacao (h = matiz, shape = forma), gradiente + brilho + sementes deterministas
  const rx=[15,16,14,13,14][shape],ry=[21,23,19,18,20][shape],wob=[1,.95,1.05,.92,1][shape];
  const bw=rx*wob,bh=ry;
  let speckles="";
  for(let i=0;i<5;i++){
    const a=((h*7+i*137)%360)*Math.PI/180,d=.35+(((h+i*53)%40))/100;
    const sx=(cx+Math.cos(a)*bw*d*.9).toFixed(1),sy=(cy+Math.sin(a)*bh*d*.85).toFixed(1);
    speckles+=`<ellipse cx="${sx}" cy="${sy}" rx="${(2+((h+i*29)%3)).toFixed(1)}" ry="${(1.4+((h+i*17)%2)).toFixed(1)}" fill="hsl(${(h+50)%360} 60% 38%)" opacity=".3" transform="rotate(${(h+i*41)%40-20} ${sx} ${sy})"/>`;
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="64" viewBox="0 0 48 64"><defs><radialGradient id="g" cx="35%" cy="28%" r="80%"><stop offset="0%" stop-color="hsl(${h} 85% 90%)"/><stop offset="55%" stop-color="hsl(${h} 75% 70%)"/><stop offset="100%" stop-color="hsl(${h} 65% 50%)"/></radialGradient></defs><ellipse cx="${cx}" cy="${cy}" rx="${bw.toFixed(1)}" ry="${bh}" fill="url(#g)" stroke="hsl(${h} 55% 36%)" stroke-width="1.4"/><ellipse cx="${cx-6}" cy="${cy-11}" rx="6.5" ry="9.5" fill="hsl(${h} 90% 96%)" opacity=".55"/>${speckles}</svg>`;
  const src=`data:image/svg+xml,${encodeURIComponent(svg)}`;
  return`<img class="egg" src="${src}" alt="Ovo Misterioso" draggable="false">`;
};
const vk=()=>Object.keys(S.inv).find(k=>S.inv[k]>0&&IT[k]&&IT[k][2]=="v");
function reveal(i){const k=vk(),e=S.lab[i];if(!k||!e||e.a||e.rv)return;S.inv[k]--;e.rv=1;toast(`🔍 ${N[e.d-1]} (${RN[e.r]})`);render()}
function revealAll(k="v2"){
  const key=(S.inv[k]>0&&IT[k]&&IT[k][2]=="z")?k:Object.keys(S.inv).find(x=>S.inv[x]>0&&IT[x]&&IT[x][2]=="z");
  if(!key||!(S.inv[key]>0))return;
  const dur=(IT[key][3]||30)*1000;
  S.inv[key]--;S.va=Math.max(S.va||0,Date.now())+dur;
  toast(`🔮 ${IT[key][0]} ativo por ${Math.round(dur/1000)}s!`);render();
}
function labSlotCost(){const cap=S.labCap||3;return cap===3?10000:cap===4?15000:20000}
function upgradeLabSlots(){const cap=S.labCap||3;if(cap>=6)return toast("Limite máximo de 6 slots!");const cost=labSlotCost();if(S.co<cost)return toast("Moedas insuficientes.");S.co-=cost;S.st.sp+=cost;S.labCap=cap+1;S.lab.push(egg());toast(`🥚 Novo slot desbloqueado (${S.labCap}/6)!`);render()}
function getResetLabCost(){
  const now=Date.now();
  if(!S.labRstCost||!S.labRstExp||now>=S.labRstExp){
    S.labRstCost=100;
    S.labRstExp=0;
  }
  return S.labRstCost;
}
function resetLab(){
  const cost=getResetLabCost();
  if(S.co<cost)return toast("Moedas insuficientes.");
  S.co-=cost;S.st.sp+=cost;
  S.labRstCost=cost*2;
  S.labRstExp=Date.now()+300000;
  newLab();
  toast(`Ovos renovados! Próximo reset: 🪙 ${S.labRstCost} (volta a 100 em 5 min)`);
}
function boost(k){if(!(S.inv[k]>0))return;S.inv[k]--;S.bu=Math.max(Date.now(),S.bu||0)+IT[k][3]*60000;toast(`✨ Boost ativo por ${IT[k][3]} min!`);render()}

const esc=t=>String(t).replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";");

function setTheme(k,v){
  S.thm=S.thm||{skin:"auto",ac:"",bg:"",card:""};S.thm[k]=v;
  if(k!=="skin"&&k!=="layout"&&k!=="hideToasts"&&k!=="radius")S.thm.skin="custom";
  if(k==="hideToasts"&&v){const box=document.getElementById("PK_TOAST_CONTAINER");if(box)box.replaceChildren()}
  if(k==="skin"&&v==="custom"){S.thm.ac=S.thm.ac||"#e11d48";S.thm.bg=S.thm.bg||"#eef1f6";S.thm.card=S.thm.card||"#ffffff"}
  applyTheme();save();trainer();
}
