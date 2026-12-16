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
const eg=e=>{const h=e.h??40,shape=(e.f??0)%SHP.length,rx=[7,7,7,7,6][shape],ry=[9,10,8,9,9][shape],rows=[];for(let y=0;y<21;y++)for(let x=0;x<16;x++){const dx=(x-7.5)/rx,dy=(y-10)/ry;if(dx*dx+dy*dy>1)continue;const light=Math.max(43,88-Math.round((y/20)*38)-Math.round(Math.abs(dx)*9)),spot=((x-10.5)**2+(y-14.5)**2)<6;rows.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="hsl(${spot?(h+50)%360:h} ${spot?75:78}% ${spot?45:light}%)"/>`)}const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="21" viewBox="0 0 16 21" shape-rendering="crispEdges">${rows.join("")}</svg>`,src=`data:image/svg+xml,${encodeURIComponent(svg)}`;return`<img class="egg" src="${src}" alt="Ovo" draggable="false">`};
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
  applyTheme();save();if($("TR")&&$("TR").classList.contains("on"))trainer();
}
