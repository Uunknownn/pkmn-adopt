// @part Aba Ticket Shop: moeda virtual 🎟️ Tickets, pacotes via Pix e itens Premium pagos em Tickets
// v1.28: novo saldo S.tk (inicia em 0). Pacotes de Tickets são pagos via Pix (mesma validação da aba Premium);
// os itens da Loja Premium são vendidos aqui com o preço convertido em Tickets.
S.tk = (typeof S.tk === "number" && isFinite(S.tk) && S.tk >= 0) ? Math.floor(S.tk) : 0;

const TICKET_PACKS = [
  { id: "tickets_20",  tickets: 20,  price: 4.99,  priceLabel: "R$ 4,99",  badge: "INICIAL",   badgeBg: "#0ea5e9", borderColor: "#0ea5e9" },
  { id: "tickets_50",  tickets: 50,  price: 9.99,  priceLabel: "R$ 9,99",  badge: "POPULAR",   badgeBg: "#16a34a", borderColor: "#16a34a" },
  { id: "tickets_100", tickets: 100, price: 14.99, priceLabel: "R$ 14,99", badge: "VANTAJOSO", badgeBg: "#9333ea", borderColor: "#9333ea" },
  { id: "tickets_200", tickets: 200, price: 19.99, priceLabel: "R$ 19,99", badge: "MELHOR VALOR", badgeBg: "#e11d48", borderColor: "#e11d48" }
];

// Conversão R$ → 🎟️: cada preço da Loja Premium custa a mesma quantidade de Tickets
// que o pacote de mesmo valor entrega; preços sem pacote equivalente seguem a taxa do pacote mais próximo.
const TICKET_PRICE_MAP = { "2.99": 12, "4.99": 20, "9.99": 50, "14.99": 100, "19.99": 200, "29.99": 300 };
function premiumPriceToTickets(price){
  const key = Number(price).toFixed(2);
  if (TICKET_PRICE_MAP[key]) return TICKET_PRICE_MAP[key];
  const ref = TICKET_PACKS.reduce((a, b) => Math.abs(b.price - price) < Math.abs(a.price - price) ? b : a);
  return Math.max(1, Math.round(price * ref.tickets / ref.price));
}

function fmtTickets(n){ return Math.floor(n || 0).toLocaleString("pt-BR"); }

let TK_PIX_MODAL_OPEN = false;
let TK_PIX_PACK_ID = "tickets_20";
let TK_PIX_TXID = "";
let TK_PIX_PROOF = "";
let TK_PIX_ERROR = "";

function getSelectedTicketPack(){
  return TICKET_PACKS.find(x => x.id === TK_PIX_PACK_ID) || TICKET_PACKS[0];
}

function openTicketPixModal(packId){
  TK_PIX_PACK_ID = packId || "tickets_20";
  TK_PIX_TXID = "PKT" + Date.now().toString(36).toUpperCase().slice(-8);
  TK_PIX_PROOF = "";
  TK_PIX_ERROR = "";
  TK_PIX_MODAL_OPEN = true;
  ticketShopUi();
}

function closeTicketPixModal(){
  TK_PIX_MODAL_OPEN = false;
  TK_PIX_ERROR = "";
  ticketShopUi();
}

function confirmTicketPixPayment(){
  const pack = getSelectedTicketPack();
  const proof = ($("TK_PROOF_INP")?.value || TK_PIX_PROOF || "").trim();
  const check = isValidPixE2eId(proof);
  if(!check.ok){
    TK_PIX_ERROR = check.reason;
    ticketShopUi();
    return toast("⚠️ " + check.reason);
  }
  S.pixRedeemed = Array.isArray(S.pixRedeemed) ? S.pixRedeemed : [];
  const normProof = check.normalized;
  if(S.pixRedeemed.includes(normProof)){
    TK_PIX_ERROR = "Este ID da transação (E2E) já foi resgatado anteriormente.";
    ticketShopUi();
    return toast("⚠️ " + TK_PIX_ERROR);
  }
  S.pixRedeemed.push(normProof);
  S.tk = (S.tk || 0) + pack.tickets;
  S.st.pixPurchases = (S.st.pixPurchases || 0) + 1;
  S.st.ticketsBought = (S.st.ticketsBought || 0) + pack.tickets;
  TK_PIX_MODAL_OPEN = false;
  TK_PIX_PROOF = "";
  TK_PIX_ERROR = "";
  toast(`🎉 Pagamento Pix validado! +🎟️ ${fmtTickets(pack.tickets)} Tickets adicionados ao seu saldo!`, "ok");
  render();
  if (typeof saveNow === "function") saveNow();
}

// Evita gastar Tickets em compras que não teriam efeito
function ticketPurchaseBlocker(item){
  if (/egg/.test(item.id)) {
    cleanParty();
    if (S.party.length >= 6 && !boxHasRoom()) return "Party e Box cheias: libere espaço antes de comprar um ovo.";
  }
  const lvMatch = /^trainer_boost_lv(\d+)$/.exec(item.id);
  if (lvMatch) {
    const target = Number(lvMatch[1]);
    const curLv = Math.max(1, Math.floor(S.tlv || 1));
    if (curLv >= target) return `Seu Treinador já é Nível ${curLv} (nível ${target} ou superior).`;
  }
  return "";
}

function buyTicketItem(itemId){
  const item = PREMIUM_CATALOG.find(x => x.id === itemId);
  if (!item) return toast("Item inválido.");
  const cost = premiumPriceToTickets(item.price);
  if ((S.tk || 0) < cost) return toast(`🎟️ Tickets insuficientes: você precisa de ${fmtTickets(cost)} e tem ${fmtTickets(S.tk)}.`);
  const blocker = ticketPurchaseBlocker(item);
  if (blocker) return toast("⚠️ " + blocker);
  if (!confirm(`Comprar ${item.title} por 🎟️ ${fmtTickets(cost)} Tickets?`)) return;
  S.tk -= cost;
  S.st.ticketsSpent = (S.st.ticketsSpent || 0) + cost;
  const rewardMsg = item.grant();
  toast(`🎟️ Compra concluída (-${fmtTickets(cost)} Tickets)! ` + rewardMsg, "ok");
  render();
  if (typeof saveNow === "function") saveNow();
}

function ticketShopUi(){
  const sec = $("TKS");
  if (!sec) return;
  const pixKey = "+5584988880030";
  const beneficiary = "PF Gaming";
  const bankName = "C6 Bank";
  const selPack = getSelectedTicketPack();
  const txid = TK_PIX_TXID || ("PKT" + Date.now().toString(36).toUpperCase().slice(-8));
  const brCode = buildPixCopyPastePayload(pixKey, "PF GAMING", "BRASIL", selPack.price, txid);
  const balance = S.tk || 0;

  let modalHtml = "";
  if (TK_PIX_MODAL_OPEN) {
    modalHtml = `
      <div style="position:fixed;inset:0;background:rgba(9,13,22,.74);backdrop-filter:blur(3px);display:grid;place-items:center;padding:14px;z-index:25">
        <div class="box" style="max-width:440px;text-align:left;gap:10px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <b style="font-size:15.5px">💠 Pagamento via Pix · 🎟️ ${fmtTickets(selPack.tickets)} Tickets</b>
            <button class="b sec-b" style="padding:4px 9px" onclick="closeTicketPixModal()">✕</button>
          </div>
          <div style="background:var(--bg);border:1.5px solid var(--bd);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:5px;font-size:13px">
            <div><b>Pacote:</b> 🎟️ ${fmtTickets(selPack.tickets)} Tickets</div>
            <div><b>Valor:</b> <span style="color:#16a34a;font-weight:800">${selPack.priceLabel}</span></div>
            <div><b>Favorecido:</b> ${beneficiary}</div>
            <div><b>Instituição:</b> ${bankName} (ISPB: <code>31872495</code>)</div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
              <span><b>Chave Pix (Telefone):</b> <code style="font-weight:800">${pixKey}</code></span>
              <button id="TK_COPY_KEY_BTN" type="button" class="b sec-b" style="padding:4px 8px;font-size:11.5px">📋 Copiar Chave</button>
            </div>
            <div><b>Identificador (TxID):</b> <code>${txid}</code></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px">
            <small><b>Pix Copia e Cola (EMV):</b></small>
            <textarea id="TK_BRCODE_TA" readonly rows="3" style="width:100%;padding:7px;border:1.5px solid var(--bd);border-radius:9px;background:var(--bg);color:var(--tx);font-family:monospace;font-size:11px;resize:none">${esc(brCode)}</textarea>
            <button id="TK_COPY_BRCODE_BTN" type="button" class="b sec-b" style="font-size:12px">📋 Copiar Código Pix Copia e Cola</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;border-top:1px solid var(--bd);padding-top:8px">
            <small><b>Confirmação do Pagamento:</b> Após transferir <b>${selPack.priceLabel}</b> pelo app do seu banco, cole o <b>ID da Transação / Identificação</b> do comprovante Pix:</small>
            <input id="TK_PROOF_INP" value="${esc(TK_PIX_PROOF)}" oninput="TK_PIX_PROOF=this.value;if(TK_PIX_ERROR){TK_PIX_ERROR='';const el=$('TK_ERR_MSG');if(el)el.textContent='';}" placeholder="Ex.: ID ou código do comprovante Pix" style="padding:9px 10px;border:2px solid ${TK_PIX_ERROR ? "#dc2626" : "var(--bd)"};border-radius:10px;background:var(--bg);color:var(--tx);font-size:13px;font-weight:700">
            <small id="TK_ERR_MSG" style="color:#dc2626;font-weight:700">${esc(TK_PIX_ERROR)}</small>
            <div style="display:flex;gap:8px;margin-top:4px">
              <button class="b ok-b" style="flex:1" onclick="confirmTicketPixPayment()">✅ Confirmar e Receber</button>
              <button class="b sec-b" onclick="closeTicketPixModal()">Cancelar</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  const balanceHtml = `
    <div class="card" style="cursor:default;border-color:#f59e0b;align-items:center;text-align:center;gap:4px;margin-bottom:12px;background:linear-gradient(135deg,rgba(245,158,11,.16),var(--card) 70%)">
      <small style="text-transform:uppercase;letter-spacing:.6px;font-weight:800">Seu saldo</small>
      <div style="font-size:34px;font-weight:900;line-height:1.1;color:#d97706">🎟️ <span id="TK_BAL">${fmtTickets(balance)}</span></div>
      <b style="font-size:14px">Tickets</b>
      <small>Use seus Tickets para comprar itens exclusivos abaixo.</small>
    </div>
  `;

  const packsHtml = TICKET_PACKS.map(p => `
    <div class="card" style="cursor:default;border-color:${p.borderColor};align-items:stretch;text-align:center;gap:8px">
      <span class="rar-tag" style="background:${p.badgeBg}">${p.badge}</span>
      <div class="big">🎟️</div>
      <b style="font-size:15px">${fmtTickets(p.tickets)} Tickets</b>
      <small>Receba <b>🎟️ ${fmtTickets(p.tickets)} Tickets</b> no seu saldo para usar no Ticket Shop.</small>
      <div style="background:var(--bg);border:1px solid var(--bd);border-radius:10px;padding:6px 8px;font-size:11.5px;text-align:left">
        <div><b>Valor:</b> ${p.priceLabel}</div>
        <div><b>Chave Pix:</b> ${pixKey}</div>
        <div><b>Banco:</b> ${bankName} (${beneficiary})</div>
      </div>
      <button type="button" class="b ok-b ticket-pack-button" data-ticket-pack="${esc(p.id)}">💠 Pagar ${p.priceLabel} via Pix</button>
    </div>
  `).join("");

  const itemsHtml = PREMIUM_CATALOG.map(it => {
    const cost = premiumPriceToTickets(it.price);
    const canBuy = balance >= cost;
    return `
    <div class="card" style="cursor:default;border-color:${it.borderColor};align-items:stretch;text-align:center;gap:8px">
      <span class="rar-tag" style="background:${it.badgeBg}">${it.badge}</span>
      <div class="big">${it.icon}</div>
      <b style="font-size:15px">${esc(it.title)}</b>
      <small>${it.desc}</small>
      <div style="background:var(--bg);border:1px solid var(--bd);border-radius:10px;padding:6px 8px;font-size:12px;text-align:center">
        <b>Preço:</b> <span style="color:#d97706;font-weight:900">🎟️ ${fmtTickets(cost)} Tickets</span>
      </div>
      <button type="button" class="b ${canBuy ? "ok-b" : "sec-b"} ticket-item-button" data-ticket-item="${esc(it.id)}" ${canBuy ? "" : "disabled"}>🎟️ Comprar por ${fmtTickets(cost)}</button>
    </div>
  `;
  }).join("");

  sec.innerHTML = `
    <h3>🎟️ Ticket Shop</h3>
    ${balanceHtml}
    <h3>Comprar Tickets · Pix</h3>
    <p class="hint">Após realizar a transferência e informar o ID da transação (E2E) válido do comprovante, os Tickets são adicionados ao seu saldo imediatamente.</p>
    <div class="grid">${packsHtml}</div>
    <h3>Itens Premium · Tickets</h3>
    <p class="hint">Os mesmos itens da Loja Premium, pagos com 🎟️ Tickets.</p>
    <div class="grid">${itemsHtml}</div>
    ${modalHtml}
  `;
  sec.querySelectorAll(".ticket-pack-button[data-ticket-pack]").forEach(btn => {
    btn.addEventListener("click", () => openTicketPixModal(btn.dataset.ticketPack));
  });
  sec.querySelectorAll(".ticket-item-button[data-ticket-item]").forEach(btn => {
    btn.addEventListener("click", () => buyTicketItem(btn.dataset.ticketItem));
  });
  const keyBtn = $("TK_COPY_KEY_BTN");
  if (keyBtn) keyBtn.onclick = () => copyPixValue(pixKey, "Chave Pix");
  const codeBtn = $("TK_COPY_BRCODE_BTN");
  if (codeBtn) codeBtn.onclick = () => {
    const taEl = $("TK_BRCODE_TA");
    copyPixValue(taEl ? taEl.value : brCode, "Código Pix Copia e Cola");
  };
}
