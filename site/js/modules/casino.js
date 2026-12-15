// @part Cassino (slot machine com Cassino Coins)
const CS_SYMS=[["🍒",28],["🍋",24],["🔔",18],["⭐",14],["💎",10],["7️⃣",6]];
const CS_TRIPLE={"7️⃣":600,"💎":100,"⭐":50,"🔔":24,"🍋":12,"🍒":8};
const CS_PACKS=[100,500,1000,5000],CS_RATE=5;
const CS_SHOP=[
  {id:"hc30",name:"Incenso de Aquecimento",icon:"🔥",cost:1500,desc:"+1 clique ao aquecer ovos enquanto estiver equipado."},
  {id:"mg1",name:"Mega Stone",icon:"💎",cost:5000,desc:"Usada para Mega Evoluir um Pokémon."},
  {id:"mon132",mon:132,name:"Ditto",icon:"🟣",cost:2000,desc:"Pokémon Nv 1 enviado à Party (ou Box se estiver cheia)."},
  {id:"mon137",mon:137,name:"Porygon",icon:"🔷",cost:500,desc:"Pokémon Nv 1 enviado à Party (ou Box se estiver cheia)."},
  {id:"potion1",name:"Potion",icon:"🧪",cost:40,desc:"Recupera 70 HP durante batalhas de Explorar."},
  {id:"potion2",name:"Super Potion",icon:"🧴",cost:90,desc:"Recupera 150 HP durante batalhas de Explorar."},
  {id:"potion3",name:"Hiper Potion",icon:"⚗️",cost:180,desc:"Recupera 300 HP durante batalhas de Explorar."},
  {id:"potion4",name:"Full Restore",icon:"💊",cost:360,desc:"Recupera todo o HP durante batalhas de Explorar."},
  {id:"ball1",name:"Pokéball",icon:"🔴",cost:45,desc:"Pokébola padrão para capturar selvagens."},
  {id:"ball2",name:"Superball",icon:"🔵",cost:120,desc:"Pokébola com multiplicador de captura ×1,5."},
  {id:"ball3",name:"Ultraball",icon:"⚫",cost:260,desc:"Pokébola com multiplicador de captura ×2."},
  {id:"en1",name:"Suco de Laranja",icon:"🧃",cost:45,desc:"Recupera 10 pontos de energia do treinador."},
  {id:"en2",name:"Tigela de Cereais",icon:"🥣",cost:100,desc:"Recupera 20 pontos de energia do treinador."},
  {id:"ba5",name:"Aspear Berry",icon:"🍒",cost:70,desc:"Berry que concede XP adicional ao ser usada."},
  {id:"bd3",name:"Lum Berry",icon:"🫐",cost:260,desc:"Berry rara com grande bônus de XP."},
  {id:"r1",name:"Poké Radar I",icon:"📡",cost:180,desc:"+10% de chance de ovos raros enquanto equipado."},
  {id:"r2",name:"Poké Radar II",icon:"📡",cost:480,desc:"+20% de chance de ovos raros enquanto equipado."},
  {id:"s1",name:"Brilho Estelar I",icon:"✨",cost:220,desc:"+1% de chance de Pokémon Shiny enquanto equipado."},
  {id:"s2",name:"Brilho Estelar II",icon:"🌟",cost:600,desc:"+2% de chance de Pokémon Shiny enquanto equipado."},
  {id:"q1",name:"Ampulheta de Exploração I",icon:"⏳",cost:220,desc:"Reduz em 10% o tempo das dungeons."},
  {id:"q2",name:"Ampulheta de Exploração II",icon:"⌛",cost:620,desc:"Reduz em 20% o tempo das dungeons."},
  {id:"m1",name:"Bolsa de Moedas I",icon:"💰",cost:220,desc:"Aumenta em 25% as moedas das dungeons."},
  {id:"m2",name:"Bolsa de Moedas II",icon:"🪙",cost:650,desc:"Aumenta em 50% as moedas das dungeons."},
  {id:"d1",name:"Mapa do Tesouro I",icon:"🗺️",cost:300,desc:"Equipe para conseguir 10% mais itens nas dungeons."},
  {id:"d2",name:"Mapa do Tesouro II",icon:"🧭",cost:800,desc:"Equipe para conseguir 25% mais itens nas dungeons."},
  {id:"tx2",name:"Códice do Mestre II",icon:"📖",cost:550,desc:"+3 XP por clique ao treinar Pokémon."},
  {id:"tx3",name:"Códice do Mestre III",icon:"📚",cost:1300,desc:"+5 XP por clique ao treinar Pokémon."},
  {id:"x2",name:"Amuleto de XP II",icon:"🔆",cost:180,desc:"+3 XP no treino ativo do Pokémon equipado."},
  {id:"x3",name:"Amuleto de XP III",icon:"🌠",cost:450,desc:"+5 XP no treino ativo do Pokémon equipado."},
  {id:"xm2",name:"Ampulheta de Treino II",icon:"⏱️",cost:650,desc:"+2 XP/s de treino passivo na Party."},
  {id:"xm3",name:"Ampulheta de Treino III",icon:"⏰",cost:1400,desc:"+3 XP/s de treino passivo na Party."},
  {id:"dx2",name:"Talismã de Expedição II",icon:"🪬",cost:380,desc:"+100% de XP em uma dungeon (uso único)."},
  {id:"bx2",name:"Orbe de Experiência II",icon:"🔮",cost:650,desc:"+50% de XP de combate para o Pokémon equipado."},
  {id:"w2",name:"Selo de Troca II",icon:"🔁",cost:120,desc:"Reduz em 50% o tempo de espera nas trocas."},
  {id:"c3",name:"Candy Bar VIII",icon:"🍬",cost:180,desc:"Consumível que concede 30 XP ao Pokémon."},
  {id:"bx1",name:"Orbe de Experiência I",icon:"🔮",cost:260,desc:"+25% de XP de combate para o Pokémon equipado."},
  {id:"xm1",name:"Ampulheta de Treino I",icon:"⏲️",cost:300,desc:"+1 XP/s de treino passivo na Party."},
  {id:"w3",name:"Selo de Troca III",icon:"🔁",cost:260,desc:"Reduz em 60% o tempo de espera nas trocas."},
  {id:"w4",name:"Selo de Troca IV",icon:"🔁",cost:480,desc:"Reduz em 70% o tempo de espera nas trocas."},
  {id:"b2",name:"Essência Rara II",icon:"🧬",cost:520,desc:"+20% de raridade nos ovos por 3 min."},
  {id:"c4",name:"Candy Bar IX",icon:"🍬",cost:400,desc:"Consumível que concede 75 XP ao Pokémon."},
  {id:"x4",name:"Amuleto de XP IV",icon:"💫",cost:800,desc:"+10 XP no treino ativo do Pokémon equipado."},
  {id:"b3",name:"Essência Rara III",icon:"🧬",cost:1200,desc:"+20% de raridade nos ovos por 5 min."},
  // Tier alta
  {id:"tx4",name:"Códice do Mestre IV",icon:"📚",cost:3000,desc:"+10 XP por clique ao treinar Pokémon."},
  {id:"xm4",name:"Ampulheta de Treino IV",icon:"⏰",cost:2800,desc:"+4 XP/s de treino passivo na Party."},
  {id:"dg_bx1",name:"Orbe de Experiência III",icon:"🔮",cost:1000,desc:"+75% de XP de combate para o Pokémon equipado."},
  {id:"w5",name:"Selo de Troca V",icon:"🔁",cost:800,desc:"Reduz em 80% o tempo de espera nas trocas."},
  {id:"c5",name:"Candy Bar X",icon:"🍬",cost:2800,desc:"Consumível que concede 180 XP ao Pokémon."},
  {id:"dg_x1",name:"Amuleto de XP V",icon:"🌠",cost:1400,desc:"+20 XP no treino ativo do Pokémon equipado."},
  {id:"dg_t1",name:"Ampulheta de Exploração III",icon:"⌛",cost:1000,desc:"Reduz em 30% o tempo das dungeons."},
  {id:"dg_d1",name:"Mapa do Tesouro III",icon:"🧭",cost:1300,desc:"Equipe para conseguir 50% mais itens nas dungeons."},
  {id:"s3",name:"Brilho Estelar III",icon:"🌟",cost:1300,desc:"+3% de chance de Pokémon Shiny enquanto equipado."},
  {id:"hc60",name:"Chama de Incubação II",icon:"🔥",cost:3500,desc:"+2 cliques ao aquecer ovos enquanto estiver equipada."},
  // Tier máxima
  {id:"tx5",name:"Códice do Mestre V",icon:"📚",cost:6000,desc:"+20 XP por clique ao treinar Pokémon."},
  {id:"xm5",name:"Ampulheta de Treino V",icon:"⏰",cost:5500,desc:"+5 XP/s de treino passivo na Party."},
  {id:"dg_bx2",name:"Orbe de Experiência IV",icon:"🔮",cost:1800,desc:"+100% de XP de combate para o Pokémon equipado."},
  {id:"w6",name:"Selo de Troca VI",icon:"🔁",cost:1400,desc:"Reduz em 90% o tempo de espera nas trocas."},
  {id:"c6",name:"Candy Bar XI",icon:"🍬",cost:7500,desc:"Consumível que concede 420 XP ao Pokémon."},
  {id:"dg_x2",name:"Amuleto de XP VI",icon:"🌠",cost:2200,desc:"+25 XP no treino ativo do Pokémon equipado."},
  {id:"dg_t2",name:"Ampulheta de Exploração IV",icon:"⌛",cost:1800,desc:"Reduz em 40% o tempo das dungeons."},
  {id:"dg_d2",name:"Mapa do Tesouro IV",icon:"🧭",cost:2300,desc:"Equipe para conseguir 75% mais itens nas dungeons."},
  {id:"dg_s1",name:"Brilho Estelar IV",icon:"🌟",cost:2600,desc:"+4% de chance de Pokémon Shiny enquanto equipado."},
  {id:"crare1",name:"Receita Rara I",icon:"📜",cost:250,desc:"Aumenta a quantidade de Berries e Moedas (apenas) obtidas no caldeirão em 50%."},
  {id:"crare2",name:"Receita Rara II",icon:"📜",cost:500,desc:"Aumenta a quantidade de Berries e Moedas (apenas) obtidas no caldeirão em 75%."},
  {id:"crare3",name:"Receita Rara III",icon:"📜",cost:1000,desc:"Aumenta a quantidade de Berries e Moedas (apenas) obtidas no caldeirão em 100%."},
  {id:"crare4",name:"Receita Rara IV",icon:"📜",cost:2000,desc:"Aumenta a quantidade de Berries e Moedas (apenas) obtidas no caldeirão em 150%."},
  {id:"crare5",name:"Receita Rara V",icon:"📜",cost:4000,desc:"Aumenta a quantidade de Berries e Moedas (apenas) obtidas no caldeirão em 200%."},
  {id:"csup1",name:"Receita Suprema I",icon:"📜",cost:500,desc:"Aumenta a chance de obter uma Mega Stone em 5%."},
  {id:"csup2",name:"Receita Suprema II",icon:"📜",cost:1000,desc:"Aumenta a chance de obter uma Mega Stone em 10%."},
  {id:"csup3",name:"Receita Suprema III",icon:"📜",cost:2000,desc:"Aumenta a chance de obter uma Mega Stone em 15%."},
  {id:"csup4",name:"Receita Suprema IV",icon:"📜",cost:4000,desc:"Aumenta a chance de obter uma Mega Stone em 20%."},
  {id:"csup5",name:"Receita Suprema V",icon:"📜",cost:8000,desc:"Aumenta a chance de obter uma Mega Stone em 25%."}
];
const CS_BETS=[10,25,50,100];
let CS_BET=10,CS_BUSY=false,CS_REELS=["7️⃣","7️⃣","7️⃣"],CS_LAST=null,CS_PRE=0;
function csRoll(){let r=Math.random()*100,a=0;for(const[sy,w]of CS_SYMS){a+=w;if(r<a)return sy}return"🍒"}
function csMult(r){
  if(r[0]===r[1]&&r[1]===r[2])return CS_TRIPLE[r[0]];
  const ch=r.filter(x=>x==="🍒").length;
  return ch===2?4:(ch===1?0.8:0);
}
function csBuy(n){
  if(CS_BUSY)return;
  if(!CS_PACKS.includes(n))return;
  const cost=n*CS_RATE;
  if((S.co||0)<cost)return toast("Moedas insuficientes para comprar Cassino Coins.");
  S.co-=cost;S.st.sp=(S.st.sp||0)+cost;
  S.cc=(S.cc||0)+n;
  toast(`🎟️ +${n} Cassino Coins!`);
  render();saveNow();
}
function csShopBuy(id){
  if(CS_BUSY)return;
  const it=CS_SHOP.find(x=>x.id===id);if(!it)return;
  if((S.cc||0)<it.cost)return toast("Cassino Coins insuficientes.");
  if(it.mon&&S.party.length>=6&&!boxHasRoom())return toast("Party e Box cheias. Libere espaço antes de comprar este Pokémon.");
  S.cc-=it.cost;
  if(it.mon){
    cleanParty();
    const m=born({t:"egg",d:it.mon,r:rarityOf(it.mon),s:0});
    const toParty=S.party.length<6;
    (toParty?S.party:S.box).push(m);
    toast(`🛍️ ${it.name} comprado por ${it.cost} CC! Enviado para ${toParty?"a Party":"a Box"}.`);
  }else{
    S.inv[id]=(S.inv[id]||0)+1;
    toast(`🛍️ ${it.name} comprada por ${it.cost} CC! Ela está no seu Inventário.`);
  }
  render();saveNow();
}
function csSetBet(n){if(CS_BUSY)return;CS_BET=n;apostarUi()}
function csSpin(){
  if(CS_BUSY)return;
  const bet=CS_BET;
  if((S.cc||0)<bet)return toast("Cassino Coins insuficientes. Compre mais para jogar!");
  const res=[csRoll(),csRoll(),csRoll()],mult=csMult(res),win=Math.round(bet*mult);
  S.cc-=bet;CS_PRE=S.cc;S.cc+=win;saveNow();
  CS_BUSY=true;CS_LAST=null;apostarUi();
  const stopped=[false,false,false];
  const iv=setInterval(()=>{for(let i=0;i<3;i++)if(!stopped[i]){CS_REELS[i]=csRoll();const el=$("CS_R"+i);if(el)el.textContent=CS_REELS[i]}},70);
  [900,1400,1900].forEach((t,i)=>setTimeout(()=>{
    stopped[i]=true;CS_REELS[i]=res[i];
    const el=$("CS_R"+i);if(el)el.textContent=res[i];
    if(i===2){
      clearInterval(iv);CS_BUSY=false;
      const jack=res.every(x=>x==="7️⃣");
      CS_LAST={res,bet,win,mult,jack};
      toast(jack?`🎰 JACKPOT 7️⃣7️⃣7️⃣! +${win} Cassino Coins!!!`:win>bet?`🎰 Você ganhou +${win-bet} CC!`:win>0?`🎰 Retorno parcial: ${win} CC`:"🎰 Sem sorte desta vez.");
      render();
    }
  },t));
}
function cassinoHtml(){
  const bal=CS_BUSY?CS_PRE:(S.cc||0);
  const reelStyle="display:grid;place-items:center;height:84px;font-size:46px;background:#0b1220;border:2px solid #f59e0b;border-radius:12px;box-shadow:inset 0 0 12px rgba(0,0,0,.6)";
  const reels=[0,1,2].map(i=>`<div id="CS_R${i}" style="${reelStyle}">${CS_REELS[i]}</div>`).join("");
  let result='<small>Escolha sua aposta e gire!</small>';
  if(CS_LAST&&!CS_BUSY){
    const L=CS_LAST,net=L.win-L.bet;
    const col=L.jack?"#f59e0b":net>0?"#16a34a":L.win>0?"#d97706":"#dc2626";
    result=`<div style="padding:8px 12px;border-radius:10px;border:2px solid ${col};background:${L.jack?"rgba(245,158,11,.2)":"var(--bg)"};font-weight:800;font-size:${L.jack?16:13}px;color:${col}">${L.jack?"🎰 JACKPOT 777! ":""}${net>0?`🎉 Ganhou +${net} CC (prêmio ${L.win} CC · ×${L.mult})`:L.win>0?`Retorno parcial: ${L.win} CC (×${L.mult})`:`Sem prêmio. −${L.bet} CC`}</div>`;
  }
  const canSpin=!CS_BUSY&&(S.cc||0)>=CS_BET;
  const payRows=[["7️⃣7️⃣7️⃣","×600 (JACKPOT)"],["💎💎💎","×100"],["⭐⭐⭐","×50"],["🔔🔔🔔","×24"],["🍋🍋🍋","×12"],["🍒🍒🍒","×8"],["🍒🍒 (2 cerejas)","×4"],["🍒 (1 cereja)","×0,8"]];
  return`
    <div class="card" style="cursor:default;max-width:440px;align-items:stretch;text-align:center;gap:10px">
      <b>🎰 Cassino</b>
      <div style="display:flex;justify-content:space-between;align-items:center;background:var(--bg);border:1.5px solid var(--bd);border-radius:10px;padding:8px 12px">
        <span><small>Cassino Coins</small><br><b style="color:#eab308;font-size:18px">🎟️ ${bal} CC</b></span>
        <span style="text-align:right"><small>Suas moedas</small><br><b>🪙 ${S.co||0}</b></span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:10px;background:#111827;border-radius:14px;border:3px solid #f59e0b">${reels}</div>
      ${result}
      <div><small><b>Aposta</b> (em CC):</small>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:4px">${CS_BETS.map(n=>`<button class="b ${CS_BET===n?"ok-b":"sec-b"}" style="padding:8px 4px" onclick="csSetBet(${n})"${CS_BUSY?" disabled":""}>${n}</button>`).join("")}</div>
      </div>
      <button class="b" style="padding:12px;font-size:16px" onclick="csSpin()"${canSpin?"":" disabled"}>${CS_BUSY?"🎰 Girando...":`🎰 Girar por ${CS_BET} CC`}</button>
      ${(S.cc||0)<CS_BET&&!CS_BUSY?'<small style="color:#ef4444">Cassino Coins insuficientes para esta aposta. Compre mais abaixo.</small>':""}
      <div style="border-top:1.5px solid var(--bd);padding-top:8px">
        <small><b>🎟️ Comprar Cassino Coins</b> (1 CC = 🪙 ${CS_RATE})</small>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:4px">${CS_PACKS.map(n=>`<button class="b sec-b" style="padding:8px 4px;font-size:12px" onclick="csBuy(${n})"${CS_BUSY||(S.co||0)<n*CS_RATE?" disabled":""}>${n} CC<br>🪙 ${n*CS_RATE}</button>`).join("")}</div>
        <small class="mut">Cassino Coins não voltam a ser moedas: serão trocadas por prêmios no Cassino Shop.</small>
      </div>
      <details style="text-align:left"><summary style="cursor:pointer;font-weight:700;font-size:13px">📋 Tabela de prêmios</summary>
        <div style="margin-top:6px;font-size:13px;display:grid;gap:3px">${payRows.map(([a,b])=>`<div style="display:flex;justify-content:space-between"><span>${a}</span><b>${b}</b></div>`).join("")}</div>
        <small class="mut">Os valores multiplicam a aposta.</small>
      </details>
      <div style="border-top:1.5px solid var(--bd);padding-top:8px;display:flex;flex-direction:column;gap:6px;text-align:left">
        <b style="font-size:13px">🛍️ Cassino Shop</b>
        ${CS_SHOP.slice().sort((a,b)=>itemTypeTierComparator(a.id,b.id)).map(it=>`<div style="display:flex;align-items:center;gap:8px;background:var(--bg);border:1.5px solid var(--bd);border-radius:10px;padding:8px 10px"><span style="font-size:26px;width:40px;text-align:center">${it.mon?`<img src="${sprUrl(it.mon,0)}" alt="${it.name}" width="40" height="40" style="image-rendering:pixelated;vertical-align:middle" onerror="this.replaceWith(document.createTextNode('${it.icon}'))">`:it.icon}</span><span style="flex:1"><b style="font-size:13px">${it.name}</b><br><small class="mut">${it.desc}</small></span><button class="b" style="padding:8px 10px;font-size:12px" onclick="csShopBuy('${it.id}')"${CS_BUSY||(S.cc||0)<it.cost?" disabled":""}>${it.cost} CC</button></div>`).join("")}
      </div>
    </div>`;
}

function apostarUi(){
  const mx = maxCoinflipBet();
  if(CF_BET > mx) CF_BET = mx;
  if(CF_BET < 1 && mx >= 1) CF_BET = Math.min(10, mx);

  const subTabsHtml = `
    <div class="ap" style="margin-bottom:12px">
      <button class="b ${AP_SUB_TAB==="coinflip"?"":"sec-b"}" onclick="setApostarSubTab('coinflip')">🪙 Coinflip</button>
      <button class="b ${AP_SUB_TAB==="sequencer"?"":"sec-b"}" onclick="setApostarSubTab('sequencer')">🔢 Sequencer</button>
      <button class="b ${AP_SUB_TAB==="cassino"?"":"sec-b"}" onclick="setApostarSubTab('cassino')">🎰 Cassino</button>
    </div>
  `;

  let bodyHtml = "";
  if(AP_SUB_TAB === "coinflip"){
    const canBet = !CF_BUSY && mx >= 1 && CF_BET >= 1 && CF_BET <= mx;
    const coinVisual = CF_BUSY
      ? `<div style="font-size:52px;line-height:1.1;margin:6px 0;animation:spinCoin .4s linear infinite">🪙</div>`
      : CF_LAST
        ? `<div style="width:76px;height:76px;border-radius:50%;margin:4px auto;display:grid;place-items:center;font-weight:900;font-size:15px;border:3px solid ${CF_LAST.won?"#16a34a":"#dc2626"};background:${CF_LAST.side==="cara"?"rgba(245,158,11,.18)":"rgba(148,163,184,.2)"};color:var(--tx)">${CF_LAST.side==="cara"?"👑 CARA":"🛡️ COROA"}</div>`
        : `<div style="width:76px;height:76px;border-radius:50%;margin:4px auto;display:grid;place-items:center;font-weight:900;font-size:28px;border:3px dashed var(--bd);background:var(--bg)">🪙</div>`;

    const lastResultHtml = CF_LAST
      ? `<div style="padding:8px 12px;border-radius:10px;background:${CF_LAST.won?"rgba(22,163,74,.12)":"rgba(220,38,38,.12)"};border:1.5px solid ${CF_LAST.won?"#16a34a":"#dc2626"};font-weight:700;font-size:13px;color:${CF_LAST.won?"#16a34a":"#dc2626"}">
          ${CF_LAST.won
            ? `🎉 Deu ${CF_LAST.side.toUpperCase()}! Você ganhou +🪙 ${CF_LAST.amt}!`
            : `❌ Deu ${CF_LAST.side.toUpperCase()}! Você perdeu 🪙 ${CF_LAST.amt}.`}
        </div>`
      : `<small>Escolha Cara ou Coroa e faça sua aposta.</small>`;

    bodyHtml = `
      <div class="card" style="cursor:default;max-width:440px;align-items:stretch;text-align:center;gap:10px">
        <b>🪙 Coinflip (50% / 50%)</b>
        <small>Aposte até 50% das suas moedas atuais (Máximo permitido: <b>🪙 ${mx}</b>). Se acertar, ganha o mesmo valor apostado!</small>
        ${coinVisual}
        ${lastResultHtml}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:2px">
          <button class="b ${CF_SIDE==="cara"?"ok-b":"sec-b"}" onclick="CF_SIDE='cara';apostarUi()"${CF_BUSY?" disabled":""}>👑 Cara</button>
          <button class="b ${CF_SIDE==="coroa"?"ok-b":"sec-b"}" onclick="CF_SIDE='coroa';apostarUi()"${CF_BUSY?" disabled":""}>🛡️ Coroa</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;text-align:left">
          <small><b>Valor da Aposta</b> (Máx: 🪙 ${mx}):</small>
          <input id="CF_INP" type="number" min="1" max="${mx}" value="${CF_BET>0?CF_BET:""}" placeholder="Digite o valor (máx. ${mx})" oninput="updateCoinflipInput(this.value)"${CF_BUSY||mx<1?" disabled":""} style="padding:10px;border:2px solid var(--bd);border-radius:10px;background:var(--bg);color:var(--tx);font-size:16px;font-weight:800;text-align:center">
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
            <button class="b sec-b" style="font-size:12px;padding:6px" onclick="setCoinflipBetPct(0.10)"${CF_BUSY||mx<1?" disabled":""}>10%</button>
            <button class="b sec-b" style="font-size:12px;padding:6px" onclick="setCoinflipBetPct(0.25)"${CF_BUSY||mx<1?" disabled":""}>25%</button>
            <button class="b sec-b" style="font-size:12px;padding:6px" onclick="setCoinflipBetPct(0.50)"${CF_BUSY||mx<1?" disabled":""}>50%</button>
            <button class="b sec-b" style="font-size:12px;padding:6px" onclick="setCoinflipBetPct(1.00)"${CF_BUSY||mx<1?" disabled":""}>Máx (50%)</button>
          </div>
        </div>
        <button id="CF_PLAY_BTN" class="b" style="padding:12px;font-size:16px" onclick="playCoinflip()"${!canBet?" disabled":""}>
          ${CF_BUSY ? "🪙 Jogando moeda..." : `🎲 Apostar 🪙 ${CF_BET||0} em ${CF_SIDE.toUpperCase()}`}
        </button>
        ${mx<1?'<small style="color:#ef4444">Você precisa ter ao menos 🪙 2 para apostar.</small>':""}
      </div>
    `;
  }

  if(AP_SUB_TAB==="cassino")bodyHtml=cassinoHtml();

  if(AP_SUB_TAB==="sequencer"){
    const colors=["#ef4444","#f97316","#eab308","#22c55e","#06b6d4","#3b82f6","#6366f1","#a855f7","#ec4899"];
    const lights=Array.from({length:9},(_,i)=>`<button aria-label="Luz ${i+1}" onclick="sequencerTap(${i})" ${!SEQ_ACTIVE||SEQ_PHASE!=="input"?"disabled":""} style="aspect-ratio:1;border-radius:9px;border:3px solid ${SEQ_LIT===i?"#fff":"rgba(255,255,255,.16)"};background:${SEQ_LIT===i?colors[i]:"#202938"};box-shadow:${SEQ_LIT===i?`0 0 22px ${colors[i]}`:"inset 0 0 10px rgba(0,0,0,.35)"};opacity:${SEQ_LIT===i?1:.82};cursor:${SEQ_ACTIVE&&SEQ_PHASE==="input"?"pointer":"default"};transition:background .08s,box-shadow .08s"></button>`).join("");
    let seqStatus=SEQ_PHASE==="show"?"Observe a sequência de luzes.":SEQ_PHASE==="input"?"Repita a sequência tocando nas luzes.":SEQ_PHASE==="transition"?"Muito bem! Preparando o próximo nível...":SEQ_PHASE==="lost"?"Você errou e perdeu todo o prêmio.":SEQ_PHASE==="won"?"Partida encerrada.":"Pague 100 moedas para começar.";
    bodyHtml=`
      <div class="card" style="cursor:default;max-width:420px;align-items:stretch;text-align:center;gap:10px">
        <b>🔢 Sequencer</b>
        <small>Pague 🪙 100 para jogar. O prêmio começa em 🪙 3 e dobra a cada acerto (3, 6, 12, 24...). A cada nível múltiplo de 5 vencido, receba diretamente 10 × nível em Cassino Coins. Repita a sequência: 1 luz, depois 2, 3 e assim por diante. Se errar, perde o prêmio acumulado.</small>
        <div style="display:flex;justify-content:space-around;gap:8px;flex-wrap:wrap;background:var(--bg);border:1px solid var(--bd);border-radius:10px;padding:9px">
          <span><small>Nível</small><br><b>${SEQ_ACTIVE?SEQ_LEVEL:SEQ_COMPLETED+1}</b></span>
          <span><small>Prêmio</small><br><b style="color:#eab308">🪙 ${SEQ_PRIZE}</b></span>
          <span><small>Acertos</small><br><b>${SEQ_COMPLETED}</b></span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;padding:8px;background:#111827;border-radius:14px;max-width:300px;width:100%;align-self:center">
          ${lights}
        </div>
        <small>${seqStatus}</small>
        ${!SEQ_ACTIVE?`<button class="b" onclick="startSequencer()" ${S.co<100?"disabled":""}>▶️ ${SEQ_PHASE==="idle"||SEQ_PHASE==="lost"||SEQ_PHASE==="won"?"Jogar por 🪙 100":"Jogar novamente por 🪙 100"}</button>`:""}
        ${SEQ_ACTIVE&&SEQ_COMPLETED>0?`<button class="b ok-b" onclick="stopSequencer()">💰 Parar e receber 🪙 ${SEQ_PRIZE}</button>`:""}
      </div>
    `;
  }

  $("AP").innerHTML = `
    <h3>Apostar · Mini-Games</h3>
    <p class="hint">Arrisque suas moedas nos mini-games abaixo. Saldos atuais: <b>🪙 ${S.co}</b>.</p>
    ${subTabsHtml}
    ${bodyHtml}
  `;
}


function useShinizerOnCurrent(k){
  const c=S.party[cur];if(!c||c.t!=="mon")return;
  if(!(S.inv[k]>0))return toast("Você não possui Shinizer no inventário.");
  if(c.fey)return toast("Pokémon Fey não pode ser transformado em Shiny.");
  if(c.s)return toast(`${N[c.d-1]} já é ✨ Shiny!`);
  S.inv[k]--;c.s=1;
  toast(`✨ ${N[c.d-1]} agora é Shiny!`);
  render();upd();
}
function useShinizer(k){
  const selEl=$("SHZ_"+k),v=selEl?selEl.value:"";
  if(!v||!(S.inv[k]>0))return toast("Selecione um Pokémon para aplicar o Shinizer.");
  const c=(v[0]=="p"?S.party:S.box)[+v.slice(2)];
  if(!c||c.t!="mon")return;
  if(c.fey)return toast("Pokémon Fey não pode ser transformado em Shiny.");
  if(c.s)return toast(`${N[c.d-1]} já é ✨ Shiny!`);
  S.inv[k]--;c.s=1;
  const msg=`✨ ${N[c.d-1]} (Nv ${c.lv}) tornou-se Shiny!`;
  toast(msg);render();
  const stEl=$("SHZS_"+k);if(stEl)stEl.textContent=msg;
}
