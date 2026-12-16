// Layout v2: menu lateral (gaveta no celular), título da aba atual e tema claro/escuro.
(function(){
  const $=id=>document.getElementById(id);
  const side=$("APP_SIDE"),scrim=$("APP_SCRIM"),menuBtn=$("APP_MENU_BTN"),title=$("APP_TITLE");
  const mq=window.matchMedia("(max-width: 1023px)");
  function setOpen(open){
    document.body.classList.toggle("side-open",open);
    if(scrim)scrim.hidden=!open;
    if(menuBtn)menuBtn.setAttribute("aria-expanded",open?"true":"false");
    if(open){const cur=side.querySelector("nav button.on")||side.querySelector("nav button");cur&&cur.focus({preventScroll:true})}
  }
  menuBtn&&menuBtn.addEventListener("click",()=>setOpen(!document.body.classList.contains("side-open")));
  $("APP_SIDE_CLOSE")&&$("APP_SIDE_CLOSE").addEventListener("click",()=>{setOpen(false);menuBtn&&menuBtn.focus()});
  scrim&&scrim.addEventListener("click",()=>setOpen(false));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("side-open")){setOpen(false);menuBtn&&menuBtn.focus()}});
  mq.addEventListener&&mq.addEventListener("change",()=>{if(!mq.matches)setOpen(false)});
  const extra={TR:["exp-share","Treinador"]};
  function syncTitle(t){
    if(!title||!t)return;
    const b=document.querySelector(`nav button[data-t="${t}"]`);
    let icon,label;
    if(b){icon=b.querySelector(".nav-ico")?.getAttribute("src");label=b.querySelector(".nav-lbl")?.textContent}
    else if(extra[t]){icon=`assets/ui-icons/${extra[t][0]}.png`;label=extra[t][1]}
    if(!label)return;
    title.querySelector("img").src=icon;title.querySelector("h1").textContent=label;
    document.title=`${label} · Pokémon Explorers`;
  }
  document.addEventListener("click",e=>{
    const b=e.target.closest&&e.target.closest("[data-t]");if(!b)return;
    syncTitle(b.dataset.t);
    if(mq.matches)setOpen(false);
    window.scrollTo({top:0,behavior:"auto"});
  });
  // Mantém o título correto quando o jogo troca de aba por código (ex.: abrir Mixer pela Bag).
  const obs=new MutationObserver(()=>{const on=document.querySelector(".sec.on");if(on)syncTitle(on.id)});
  document.querySelectorAll(".sec").forEach(s=>obs.observe(s,{attributes:true,attributeFilter:["class"]}));
})();
