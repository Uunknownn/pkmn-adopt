// @part Aba Premium: catálogo, Pix, validação
// --- ABA PREMIUM (PIX) ---
const PREMIUM_CATALOG = [
  {
    id: "coins_3000",
    badge: "MOEDAS",
    badgeBg: "#d97706",
    borderColor: "#f59e0b",
    icon: "🪙",
    title: "20.000 Moedas",
    desc: "Pacote de <b>20.000 moedas</b> para usar na Loja, Laboratório, Dungeons e Mini-Games.",
    price: 4.99,
    priceLabel: "R$ 4,99",
    grant: () => {
      S.co = (S.co || 0) + 20000;
      return "+🪙 20.000 Moedas adicionadas à sua conta!";
    }
  },
  {
    id: "coins_10000",
    badge: "MOEDAS",
    badgeBg: "#b45309",
    borderColor: "#f59e0b",
    icon: "💰",
    title: "50.000 Moedas",
    desc: "Pacote de <b>50.000 moedas</b> para usar na Loja, Laboratório, Dungeons e Mini-Games.",
    price: 9.99,
    priceLabel: "R$ 9,99",
    grant: () => {
      S.co = (S.co || 0) + 50000;
      return "+🪙 50.000 Moedas adicionadas à sua conta!";
    }
  },
  {
    id: "ditto_egg_common",
    badge: "OVO DITTO",
    badgeBg: "#9333ea",
    borderColor: "#9333ea",
    icon: `<img src="${sprUrl(132,0)}" alt="Ditto" style="width:104px;height:104px;object-fit:contain;image-rendering:pixelated">`,
    title: "Ovo de Ditto (Épico)",
    desc: "Receba um <b>Ovo de Ditto</b> direto na Party (ou Box se cheia) para liberar Breeding com qualquer espécie.",
    price: 4.99,
    priceLabel: "R$ 4,99",
    grant: () => {
      cleanParty();
      const newEgg = { t: "egg", d: 132, r: 3, need: NEED[3], p: 0, h: 285, f: 0, s: 0, rv: 1 };
      deliverToPartyOrBox(newEgg);
      return "🥚 Ovo de Ditto entregue na sua Party/Box!";
    }
  },
  {
    id: "ditto_egg_shiny",
    badge: "SHINY",
    badgeBg: "#eab308",
    borderColor: "#eab308",
    icon: `<img src="${sprUrl(132,1)}" alt="Ditto Shiny" style="width:104px;height:104px;object-fit:contain;image-rendering:pixelated">`,
    title: "Ovo de Ditto Shiny",
    desc: "Receba um <b>Ovo de Ditto ✨ Shiny garantido</b> direto na Party (ou Box se cheia).",
    price: 9.99,
    priceLabel: "R$ 9,99",
    grant: () => {
      cleanParty();
      const newEgg = { t: "egg", d: 132, r: 3, need: NEED[3], p: 0, h: 195, f: 0, s: 1, rv: 1 };
      deliverToPartyOrBox(newEgg);
      return "✨🥚 Ovo de Ditto Shiny entregue na sua Party/Box!";
    }
  },
  {
    id: "shinizer_item",
    badge: "ITEM SHINY",
    badgeBg: "#ec4899",
    borderColor: "#ec4899",
    icon: "🌟",
    title: "Shinizer",
    desc: "Receba <b>1× Shinizer</b> no Inventário para usar em um Pokémon qualquer e torná-lo <b>✨ Shiny</b>.",
    price: 4.99,
    priceLabel: "R$ 4,99",
    grant: () => {
      S.inv["shz1"] = (S.inv["shz1"] || 0) + 1;
      return "🌟 +1× Shinizer adicionado ao seu Inventário!";
    }
  },
  {
    id: "shinizer_3",
    badge: "PACOTE",
    badgeBg: "#db2777",
    borderColor: "#ec4899",
    icon: "🌟",
    title: "3× Shinizer",
    desc: "Pacote com <b>3 Shinizers</b> enviados para seu Inventário para tornar até 3 Pokémon <b>✨ Shiny</b>.",
    price: 9.99,
    priceLabel: "R$ 9,99",
    grant: () => {
      S.inv["shz1"] = (S.inv["shz1"] || 0) + 3;
      return "🌟 +3× Shinizer adicionados ao seu Inventário!";
    }
  },
  {
    id: "mega_stone_1",
    badge: "MEGA STONE",
    badgeBg: "#0ea5e9",
    borderColor: "#0ea5e9",
    icon: "💎",
    title: "3× Mega Stones",
    desc: "Receba <b>3× Mega Stones</b> no Inventário para Mega Evoluir Pokémon em suas formas finais.",
    price: 4.99,
    priceLabel: "R$ 4,99",
    grant: () => {
      S.inv["mg1"] = (S.inv["mg1"] || 0) + 3;
      return "💠 +3× Mega Stones adicionadas ao seu Inventário!";
    }
  },
  {
    id: "mega_stone_3",
    badge: "PACOTE",
    badgeBg: "#0284c7",
    borderColor: "#0284c7",
    icon: "💎",
    title: "10× Mega Stones",
    desc: "Pacote com <b>10 Mega Stones</b> enviadas para seu Inventário.",
    price: 9.99,
    priceLabel: "R$ 9,99",
    grant: () => {
      S.inv["mg1"] = (S.inv["mg1"] || 0) + 10;
      return "💠 +10× Mega Stones adicionadas ao seu Inventário!";
    }
  },
  {
    id: "berries_50xp_500",
    badge: "PACOTE",
    badgeBg: "#2563eb",
    borderColor: "#2563eb",
    icon: "🍓",
    title: "500× Lum Berry (100 XP)",
    desc: "Pacote com <b>500 unidades</b> de Lum Berry (<b>+100 XP</b> por treino) enviadas para seu Inventário.",
    price: 2.99,
    priceLabel: "R$ 2,99",
    grant: () => {
      S.inv["bd3"] = (S.inv["bd3"] || 0) + 500;
      return "🍓 +500× Lum Berry (+100 XP) adicionadas ao Inventário!";
    }
  },
  {
    id: "berries_50xp_1000",
    badge: "MEGA PACOTE",
    badgeBg: "#0284c7",
    borderColor: "#0284c7",
    icon: "🍇",
    title: "1.000× Lum Berry (100 XP)",
    desc: "Pacote com <b>1.000 unidades</b> de Lum Berry (<b>+100 XP</b> por treino) enviadas para seu Inventário.",
    price: 4.99,
    priceLabel: "R$ 4,99",
    grant: () => {
      S.inv["bd3"] = (S.inv["bd3"] || 0) + 1000;
      return "🍇 +1.000× Lum Berry (+100 XP) adicionadas ao Inventário!";
    }
  },
  {
    id: "triad_blister_medium",
    badge: "10 CARTAS",
    badgeBg: "#4f46e5",
    borderColor: "#6366f1",
    icon: "🃏",
    title: "Blister Médio",
    desc: "Pacote com <b>10 cartas Pokémon aleatórias de Triple Triad</b> adicionadas à sua coleção.",
    price: 4.99,
    priceLabel: "R$ 4,99",
    grant: () => {
      const count = grantDuelBlister(10);
      return `🃏 ${count} cartas Pokémon aleatórias adicionadas à coleção de Triple Triad!`;
    }
  },
  {
    id: "triad_blister_large",
    badge: "25 CARTAS",
    badgeBg: "#7c3aed",
    borderColor: "#8b5cf6",
    icon: "🎴",
    title: "Blister Grande",
    desc: "Pacote com <b>25 cartas Pokémon aleatórias de Triple Triad</b> adicionadas à sua coleção.",
    price: 9.99,
    priceLabel: "R$ 9,99",
    grant: () => {
      const count = grantDuelBlister(25);
      return `🎴 ${count} cartas Pokémon aleatórias adicionadas à coleção de Triple Triad!`;
    }
  },
  {
    id: "trainer_boost_lv10",
    badge: "BOOST",
    badgeBg: "#16a34a",
    borderColor: "#16a34a",
    icon: "🏅",
    title: "Trainer Boost Level 10",
    desc: "Torna o seu <b>Treinador Nível 10</b> caso seu nível atual seja inferior a 10.",
    price: 9.99,
    priceLabel: "R$ 9,99",
    grant: () => {
      const curLv = Math.max(1, Math.floor(S.tlv || 1));
      if (curLv < 10) {
        S.tlv = 10;
        S.txp = 0;
        return "🏅 Trainer Boost aplicado! Seu Treinador agora é Nível 10!";
      } else {
        return `🏅 Seu Treinador já é Nível ${curLv} (nível 10 ou superior) — nenhuma alteração aplicada.`;
      }
    }
  },
  {
    id: "trainer_boost_lv20",
    badge: "BOOST",
    badgeBg: "#15803d",
    borderColor: "#15803d",
    icon: "🏅",
    title: "Trainer Boost Level 20",
    desc: "Torna o seu <b>Treinador Nível 20</b> caso seu nível atual seja inferior a 20.",
    price: 29.99,
    priceLabel: "R$ 29,99",
    grant: () => {
      const curLv = Math.max(1, Math.floor(S.tlv || 1));
      if (curLv < 20) {
        S.tlv = 20;
        S.txp = 0;
        return "🏅 Trainer Boost aplicado! Seu Treinador agora é Nível 20!";
      } else {
        return `🏅 Seu Treinador já é Nível ${curLv} (nível 20 ou superior) — nenhuma alteração aplicada.`;
      }
    }
  },
  {
    id: "trainer_xp_boost_6h",
    badge: "2× XP · 6H",
    badgeBg: "#0ea5e9",
    borderColor: "#0ea5e9",
    icon: "⚡",
    title: "Trainer Boost XP 6h",
    desc: "Dobra (<b>2×</b>) <b>toda XP ganha pelo Treinador</b> durante <b>6 horas</b>.",
    price: 4.99,
    priceLabel: "R$ 4,99",
    grant: () => {
      const durMs = 6 * 60 * 60 * 1000;
      S.txpBoostExp = Math.max(Date.now(), S.txpBoostExp || 0) + durMs;
      return "⚡ Trainer Boost XP 6h ativado! Toda XP do Treinador está em 2× por 6h!";
    }
  },
  {
    id: "trainer_xp_boost_24h",
    badge: "2× XP · 24H",
    badgeBg: "#6366f1",
    borderColor: "#6366f1",
    icon: "🔥",
    title: "Trainer Boost XP 24h",
    desc: "Dobra (<b>2×</b>) <b>toda XP ganha pelo Treinador</b> durante <b>24 horas</b>.",
    price: 9.99,
    priceLabel: "R$ 9,99",
    grant: () => {
      const durMs = 24 * 60 * 60 * 1000;
      S.txpBoostExp = Math.max(Date.now(), S.txpBoostExp || 0) + durMs;
      return "🔥 Trainer Boost XP 24h ativado! Toda XP do Treinador está em 2× por 24h!";
    }
  },
  {
    id: "legendary_egg_50_shiny",
    badge: "LENDÁRIO · 50% SHINY",
    badgeBg: "#e11d48",
    borderColor: "#e11d48",
    icon: "🌟",
    title: "Ovo Lendário Aleatório (50% Shiny)",
    desc: "Receba um <b>Ovo Lendário aleatório</b> com <b>50% de chance de nascer ✨ Shiny</b> direto na Party/Box.",
    price: 9.99,
    priceLabel: "R$ 9,99",
    grant: () => {
      cleanParty();
      const legPool = POOL[4] && POOL[4].length ? POOL[4] : [144, 145, 146, 150, 151];
      const spId = legPool[Math.floor(Math.random() * legPool.length)];
      const isShiny = Math.random() < 0.5 ? 1 : 0;
      const newEgg = { t: "egg", d: spId, r: 3, need: NEED[3], p: 0, h: Math.random() * 360 | 0, f: Math.random() * SHP.length | 0, s: isShiny };
      deliverToPartyOrBox(newEgg);
      return "🌟🥚 Ovo Lendário Aleatório (50% Shiny) entregue na sua Party/Box!";
    }
  },
  {
    id: "breeder",
    badge: "EQUIPAMENTO",
    badgeBg: "#7c3aed",
    borderColor: "#8b5cf6",
    icon: "🥚",
    title: "Breeder",
    desc: "Equipamento para Pokémon: o Pokémon equipado coloca <b>2 ovos por vez</b> (em vez de 1) quando é colocado na aba <b>Breeding</b>.",
    price: 9.99,
    priceLabel: "R$ 9,99",
    grant: () => {
      S.inv["br1"] = (S.inv["br1"] || 0) + 1;
      return "🥚 +1× Breeder adicionado ao seu Inventário! Equipe em um Pokémon antes de colocá-lo no Breeding.";
    }
  }
];

let PR_PIX_MODAL_OPEN = false;
let PR_PIX_ITEM_ID = "coins_3000";
let PR_PIX_TXID = "";
let PR_PIX_PROOF = "";
let PR_PIX_ERROR = "";

function getSelectedPremiumItem(){
  return PREMIUM_CATALOG.find(x => x.id === PR_PIX_ITEM_ID) || PREMIUM_CATALOG[0];
}

function pixEmvField(id, val){
  const s = String(val);
  return id + String(s.length).padStart(2, "0") + s;
}

function pixCrc16(str){
  let crc = 0xFFFF;
  for(let i = 0; i < str.length; i++){
    crc ^= (str.charCodeAt(i) << 8);
    for(let j = 0; j < 8; j++){
      if((crc & 0x8000) !== 0){
        crc = ((crc << 1) ^ 0x1021) & 0xFFFF;
      }else{
        crc = (crc << 1) & 0xFFFF;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function buildPixCopyPastePayload(pixKey, merchantName, merchantCity, amount, txid){
  const gui = pixEmvField("00", "br.gov.bcb.pix");
  const key = pixEmvField("01", pixKey);
  const merchantAccount = pixEmvField("26", gui + key);
  const mcc = pixEmvField("52", "0000");
  const currency = pixEmvField("53", "986");
  const amt = pixEmvField("54", Number(amount).toFixed(2));
  const country = pixEmvField("58", "BR");
  const mName = pixEmvField("59", merchantName.slice(0, 25));
  const mCity = pixEmvField("60", merchantCity.slice(0, 15));
  const addData = pixEmvField("62", pixEmvField("05", txid.slice(0, 25)));
  const base = pixEmvField("00", "01") + merchantAccount + mcc + currency + amt + country + mName + mCity + addData + "6304";
  return base + pixCrc16(base);
}

function isValidPixE2eId(rawProof){
  const v = String(rawProof || "").trim().toUpperCase();
  const isOfficialE2e = /^E[0-9]{8}(19|20)[0-9]{2}(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])[A-Z0-9]{11}$/.test(v);
  const isBankTxCode = /^(?=.*[A-Z])(?=.*[0-9])[A-Z0-9\-_./]{10,64}$/.test(v);
  if(!isOfficialE2e && !isBankTxCode){
    return { ok: false, reason: "Informe o ID da transação ou código do comprovante Pix válido (mín. 10 caracteres combinando letras e números, ou código E2E de 32 caracteres)." };
  }
  return { ok: true, normalized: v };
}

function openPixCoinsModal(itemId){
  PR_PIX_ITEM_ID = itemId || "coins_3000";
  PR_PIX_TXID = "PKX" + Date.now().toString(36).toUpperCase().slice(-8);
  PR_PIX_PROOF = "";
  PR_PIX_ERROR = "";
  PR_PIX_MODAL_OPEN = true;
  premiumUi();
}

function closePixCoinsModal(){
  PR_PIX_MODAL_OPEN = false;
  PR_PIX_ERROR = "";
  premiumUi();
}

function copyPixValue(txt, label){
  const val = String(txt ?? "");
  const showCopied = () => toast("📋 " + label + " copiado com sucesso!", "ok");
  const fallbackCopy = () => {
    try{
      const ta = document.createElement("textarea");
      ta.value = val;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if(ok){ showCopied(); return true; }
    }catch(e){}
    return false;
  };
  if(navigator.clipboard && typeof navigator.clipboard.writeText === "function"){
    navigator.clipboard.writeText(val).then(showCopied).catch(()=>{
      if(!fallbackCopy()) toast("Não foi possível copiar automaticamente. Selecione e copie manualmente.", "err");
    });
  }else{
    if(!fallbackCopy()) toast("Não foi possível copiar automaticamente. Selecione e copie manualmente.", "err");
  }
}

function confirmPixCoinsPayment(){
  const item = getSelectedPremiumItem();
  const proof = ($("PR_PROOF_INP")?.value || PR_PIX_PROOF || "").trim();
  const check = isValidPixE2eId(proof);
  if(!check.ok){
    PR_PIX_ERROR = check.reason;
    premiumUi();
    return toast("⚠️ " + check.reason);
  }
  S.pixRedeemed = Array.isArray(S.pixRedeemed) ? S.pixRedeemed : [];
  const normProof = check.normalized;
  if(S.pixRedeemed.includes(normProof)){
    PR_PIX_ERROR = "Este ID da transação (E2E) já foi resgatado anteriormente.";
    premiumUi();
    return toast("⚠️ " + PR_PIX_ERROR);
  }
  S.pixRedeemed.push(normProof);
  const rewardMsg = item.grant();
  S.st.pixPurchases = (S.st.pixPurchases || 0) + 1;
  PR_PIX_MODAL_OPEN = false;
  PR_PIX_PROOF = "";
  PR_PIX_ERROR = "";
  toast("🎉 Pagamento Pix validado! " + rewardMsg, "ok");
  render();
}

function premiumUi(){
  const pixKey = "+5584988880030";
  const beneficiary = "PF Gaming";
  const bankName = "C6 Bank";
  const selItem = getSelectedPremiumItem();
  const txid = PR_PIX_TXID || ("PKX" + Date.now().toString(36).toUpperCase().slice(-8));
  const brCode = buildPixCopyPastePayload(pixKey, "PF GAMING", "BRASIL", selItem.price, txid);

  let modalHtml = "";
  if(PR_PIX_MODAL_OPEN){
    modalHtml = `
      <div style="position:fixed;inset:0;background:rgba(9,13,22,.74);backdrop-filter:blur(3px);display:grid;place-items:center;padding:14px;z-index:25">
        <div class="box" style="max-width:440px;text-align:left;gap:10px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <b style="font-size:15.5px">💠 Pagamento via Pix · ${esc(selItem.title)}</b>
            <button class="b sec-b" style="padding:4px 9px" onclick="closePixCoinsModal()">✕</button>
          </div>

          <div style="background:var(--bg);border:1.5px solid var(--bd);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:5px;font-size:13px">
            <div><b>Item:</b> ${selItem.icon} ${esc(selItem.title)}</div>
            <div><b>Valor:</b> <span style="color:#16a34a;font-weight:800">${selItem.priceLabel}</span></div>
            <div><b>Favorecido:</b> ${beneficiary}</div>
            <div><b>Instituição:</b> ${bankName} (ISPB: <code>31872495</code>)</div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
              <span><b>Chave Pix (Telefone):</b> <code style="font-weight:800">${pixKey}</code></span>
              <button id="PR_COPY_KEY_BTN" type="button" class="b sec-b" style="padding:4px 8px;font-size:11.5px">📋 Copiar Chave</button>
            </div>
            <div><b>Identificador (TxID):</b> <code>${txid}</code></div>
          </div>

          <div style="display:flex;flex-direction:column;gap:4px">
            <small><b>Pix Copia e Cola (EMV):</b></small>
            <textarea id="PR_BRCODE_TA" readonly rows="3" style="width:100%;padding:7px;border:1.5px solid var(--bd);border-radius:9px;background:var(--bg);color:var(--tx);font-family:monospace;font-size:11px;resize:none">${esc(brCode)}</textarea>
            <button id="PR_COPY_BRCODE_BTN" type="button" class="b sec-b" style="font-size:12px">📋 Copiar Código Pix Copia e Cola</button>
          </div>

          <div style="display:flex;flex-direction:column;gap:5px;border-top:1px solid var(--bd);padding-top:8px">
            <small><b>Confirmação do Pagamento:</b> Após transferir <b>${selItem.priceLabel}</b> pelo app do seu banco, cole o <b>ID da Transação / Identificação</b> do comprovante Pix:</small>
            <input id="PR_PROOF_INP" value="${esc(PR_PIX_PROOF)}" oninput="PR_PIX_PROOF=this.value;if(PR_PIX_ERROR){PR_PIX_ERROR='';const el=$('PR_ERR_MSG');if(el)el.textContent='';}" placeholder="Ex.: ID ou código do comprovante Pix" style="padding:9px 10px;border:2px solid ${PR_PIX_ERROR?"#dc2626":"var(--bd)"};border-radius:10px;background:var(--bg);color:var(--tx);font-size:13px;font-weight:700">
            <small id="PR_ERR_MSG" style="color:#dc2626;font-weight:700">${esc(PR_PIX_ERROR)}</small>
            <div style="display:flex;gap:8px;margin-top:4px">
              <button class="b ok-b" style="flex:1" onclick="confirmPixCoinsPayment()">✅ Confirmar e Receber</button>
              <button class="b sec-b" onclick="closePixCoinsModal()">Cancelar</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  const cardsHtml = PREMIUM_CATALOG.map(it => `
    <div class="card" style="cursor:default;border-color:${it.borderColor};align-items:stretch;text-align:center;gap:8px">
      <span class="rar-tag" style="background:${it.badgeBg}">${it.badge}</span>
      <div class="big">${it.icon}</div>
      <b style="font-size:15px">${esc(it.title)}</b>
      <small>${it.desc}</small>
      <div style="background:var(--bg);border:1px solid var(--bd);border-radius:10px;padding:6px 8px;font-size:11.5px;text-align:left">
        <div><b>Valor:</b> ${it.priceLabel}</div>
        <div><b>Chave Pix:</b> ${pixKey}</div>
        <div><b>Banco:</b> ${bankName} (${beneficiary})</div>
      </div>
      <button type="button" class="b ok-b premium-buy-button" data-premium-item="${esc(it.id)}">💠 Pagar ${it.priceLabel} via Pix</button>
    </div>
  `).join("");

  $("PR").innerHTML = `
    <h3>Loja Premium · Pix</h3>
    <p class="hint">Adquira pacotes e itens exclusivos via Pix. Após realizar a transferência e informar o ID da transação (E2E) válido do comprovante, a recompensa é entregue imediatamente.</p>
    <div class="grid">${cardsHtml}</div>
    ${modalHtml}
  `;
  $("PR").querySelectorAll(".premium-buy-button[data-premium-item]").forEach(btn=>{
    btn.addEventListener("click",()=>openPixCoinsModal(btn.dataset.premiumItem));
  });
  const keyBtn = $("PR_COPY_KEY_BTN");
  if(keyBtn) keyBtn.onclick = () => copyPixValue(pixKey, "Chave Pix");
  const codeBtn = $("PR_COPY_BRCODE_BTN");
  if(codeBtn) codeBtn.onclick = () => {
    const taEl = $("PR_BRCODE_TA");
    copyPixValue(taEl ? taEl.value : brCode, "Código Pix Copia e Cola");
  };
}
