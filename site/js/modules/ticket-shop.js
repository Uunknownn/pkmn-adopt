// @part Aba Ticket Shop: moeda virtual 🎟️ Tickets, recargas via Pix com promoção diária e catálogo de itens
// v1.29: a aba Premium foi removida; o catálogo de itens e o pagamento Pix passaram a viver aqui.
// Saldo S.tk (inicia em 0). Promoção diária (50%, 75% ou 100% de Tickets a mais) troca a cada 24h
// (meia-noite de Brasília) e a primeira recarga do jogador recebe +100% adicional sobre a promoção vigente.
S.tk = (typeof S.tk === "number" && isFinite(S.tk) && S.tk >= 0) ? Math.floor(S.tk) : 0;
// v1.34: Battle Booster virou equipamento do Treinador; quem comprou a versão permanente recebe o item na Bag
if (typeof S.battleBoost === "number") {
  S.inv = S.inv || {};
  const bbId = S.battleBoost >= 100 ? "bb2" : S.battleBoost >= 50 ? "bb1" : "";
  if (bbId && !((S.inv[bbId] || 0) > 0) && !(S.eq && S.eq[0] === bbId)) S.inv[bbId] = (S.inv[bbId] || 0) + 1;
  delete S.battleBoost;
}
if (S.tkFirstDone !== 1 && S.st && (S.st.ticketsBought || 0) > 0) S.tkFirstDone = 1;

const TICKET_PACKS = [
  { id: "tickets_20",  tickets: 20,  price: 4.99,  priceLabel: "R$ 4,99",  badge: "INICIAL",   badgeBg: "#0ea5e9", borderColor: "#0ea5e9" },
  { id: "tickets_50",  tickets: 50,  price: 9.99,  priceLabel: "R$ 9,99",  badge: "POPULAR",   badgeBg: "#16a34a", borderColor: "#16a34a" },
  { id: "tickets_100", tickets: 100, price: 14.99, priceLabel: "R$ 14,99", badge: "VANTAJOSO", badgeBg: "#9333ea", borderColor: "#9333ea" },
  { id: "tickets_200", tickets: 200, price: 19.99, priceLabel: "R$ 19,99", badge: "MELHOR VALOR", badgeBg: "#e11d48", borderColor: "#e11d48" }
];

const TICKET_SHOP_CATALOG = [
  {
    id: "magic_harvest_1",
    badge: "JARDIM",
    badgeBg: "#16a34a",
    borderColor: "#16a34a",
    icon: "🌾",
    title: "Colheita Mágica I",
    desc: "Durante <b>12 horas</b>, todas as plantas do Jardim produzem <b>Berry em dobro</b>. Comprar novamente acumula o tempo restante.",
    tickets: 10,
    grant: () => {
      const now = Date.now();
      S.gardenDoubleExp = Math.max(now, Number(S.gardenDoubleExp) || 0) + 12 * 60 * 60 * 1000;
      return "🌾 Colheita Mágica I ativa! Todas as plantas do Jardim produzem Berry em dobro por 12 horas.";
    }
  },
  {
    id: "magic_harvest_2",
    badge: "JARDIM",
    badgeBg: "#15803d",
    borderColor: "#16a34a",
    icon: "🌾✨",
    title: "Colheita Mágica II",
    desc: "Durante <b>36 horas</b>, todas as plantas do Jardim produzem <b>Berry em dobro</b>. Comprar novamente acumula o tempo restante.",
    tickets: 20,
    grant: () => {
      const now = Date.now();
      S.gardenDoubleExp = Math.max(now, Number(S.gardenDoubleExp) || 0) + 36 * 60 * 60 * 1000;
      return "🌾✨ Colheita Mágica II ativa! Todas as plantas do Jardim produzem Berry em dobro por 36 horas.";
    }
  },
  {
    id: "exploder_1",
    badge: "OVOS",
    badgeBg: "#a855f7",
    borderColor: "#a855f7",
    icon: "\ud83e\udd5a\ud83d\udca5",
    title: "Egg Exploder I",
    desc: "Durante <b>12 horas</b>, todos os ovos enviados para a Party chocam <b>imediatamente</b>. Comprar novamente acumula o tempo restante.",
    tickets: 10,
    grant: () => {
      const now = Date.now();
      S.eggExploderExp = Math.max(now, Number(S.eggExploderExp) || 0) + 12 * 60 * 60 * 1000;
      return "\ud83d\udca5 Egg Exploder I ativo! Ovos na Party chocam imediatamente por 12 horas.";
    }
  },
  {
    id: "exploder_2",
    badge: "OVOS",
    badgeBg: "#7c3aed",
    borderColor: "#7c3aed",
    icon: "\ud83e\udd5a\ud83d\udca5",
    title: "Egg Exploder II",
    desc: "Durante <b>36 horas</b>, todos os ovos enviados para a Party chocam <b>imediatamente</b>. Comprar novamente acumula o tempo restante.",
    tickets: 20,
    grant: () => {
      const now = Date.now();
      S.eggExploderExp = Math.max(now, Number(S.eggExploderExp) || 0) + 36 * 60 * 60 * 1000;
      return "\ud83d\udca5 Egg Exploder II ativo! Ovos na Party chocam imediatamente por 36 horas.";
    }
  },
  {
    id: "coke_pop_100",
    badge: "ENERGIA",
    badgeBg: "#e11d48",
    borderColor: "#e11d48",
    icon: `<img src="assets/items/coke-pop.png" alt="Coke Pop" style="width:72px;height:72px;object-fit:contain;image-rendering:pixelated">`,
    title: "100x Coke Pop",
    desc: "<b>100x Coke Pop</b> — cada um restaura toda a energia do Treinador e define o máximo de energia para <b>200</b> por <b>1 hora</b>. Durante o efeito, itens de recuperar energia recuperam o <b>dobro</b>.",
    tickets: 20,
    grant: () => {
      S.inv.cp1 = (Number(S.inv.cp1) || 0) + 100;
      return "+🥤 100x Coke Pop adicionados ao seu inventário!";
    }
  },
  {
    id: "coke_pop_300",
    badge: "ENERGIA",
    badgeBg: "#b91c1c",
    borderColor: "#e11d48",
    icon: `<img src="assets/items/coke-pop.png" alt="Coke Pop" style="width:72px;height:72px;object-fit:contain;image-rendering:pixelated">`,
    title: "300x Coke Pop",
    desc: "<b>300x Coke Pop</b> — cada um restaura toda a energia do Treinador e define o máximo de energia para <b>200</b> por <b>1 hora</b>. Durante o efeito, itens de recuperar energia recuperam o <b>dobro</b>. Melhor valor!",
    tickets: 50,
    grant: () => {
      S.inv.cp1 = (Number(S.inv.cp1) || 0) + 300;
      return "+🥤 300x Coke Pop adicionados ao seu inventário!";
    }
  },
  {
    id: "coins_3000",
    badge: "MOEDAS",
    badgeBg: "#d97706",
    borderColor: "#f59e0b",
    icon: "🪙",
    title: "20.000 Moedas",
    desc: "Pacote de <b>20.000 moedas</b> para usar na Loja, Laboratório, Dungeons e Mini-Games.",
    tickets: 20,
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
    tickets: 50,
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
    tickets: 20,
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
    tickets: 50,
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
    tickets: 20,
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
    tickets: 50,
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
    icon: "<img src='assets/items/eelektrossite.png' alt='Mega Stone' class='mgs-icon' style='width:48px;height:48px'>",
    title: "3× Mega Stones",
    desc: "Receba <b>3× Mega Stones</b> no Inventário para Mega Evoluir Pokémon em suas formas finais.",
    tickets: 20,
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
    icon: "<img src='assets/items/eelektrossite.png' alt='Mega Stone' class='mgs-icon' style='width:48px;height:48px'>",
    title: "10× Mega Stones",
    desc: "Pacote com <b>10 Mega Stones</b> enviadas para seu Inventário.",
    tickets: 50,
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
    tickets: 12,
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
    tickets: 20,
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
    desc: "Pacote com <b>10 cartas Pokémon aleatórias de Triple Triad</b>, sempre de espécies que você ainda não tem na coleção.",
    tickets: 20,
    grant: () => {
      const count = grantDuelBlister(10);
      return `🃏 ${count} cartas Pokémon inéditas adicionadas à coleção de Triple Triad!`;
    }
  },
  {
    id: "triad_blister_large",
    badge: "25 CARTAS",
    badgeBg: "#7c3aed",
    borderColor: "#8b5cf6",
    icon: "🎴",
    title: "Blister Grande",
    desc: "Pacote com <b>25 cartas Pokémon aleatórias de Triple Triad</b>, sempre de espécies que você ainda não tem na coleção.",
    tickets: 50,
    grant: () => {
      const count = grantDuelBlister(25);
      return `🎴 ${count} cartas Pokémon inéditas adicionadas à coleção de Triple Triad!`;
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
    tickets: 50,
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
    tickets: 300,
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
    tickets: 20,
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
    tickets: 50,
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
    tickets: 50,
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
    tickets: 50,
    grant: () => {
      S.inv["br1"] = (S.inv["br1"] || 0) + 1;
      return "🥚 +1× Breeder adicionado ao seu Inventário! Equipe em um Pokémon antes de colocá-lo no Breeding.";
    }
  },
  {
    id: "sugar_200",
    badge: "AÇÚCAR",
    badgeBg: "#0891b2",
    borderColor: "#06b6d4",
    icon: "🧊",
    title: "200× Cubos de Açúcar",
    desc: "Pacote com <b>200 Cubos de Açúcar</b> para turbinar os Sucos de Frutas no <b>Mixer</b>.",
    tickets: 10,
    grant: () => {
      S.inv.sugar = (S.inv.sugar || 0) + 200;
      return "🧊 +200× Cubos de Açúcar adicionados ao seu Inventário!";
    }
  },
  {
    id: "sugar_500",
    badge: "PACOTE",
    badgeBg: "#0e7490",
    borderColor: "#0891b2",
    icon: "🧊",
    title: "500× Cubos de Açúcar",
    desc: "Pacote com <b>500 Cubos de Açúcar</b> para turbinar os Sucos de Frutas no <b>Mixer</b>.",
    tickets: 20,
    grant: () => {
      S.inv.sugar = (S.inv.sugar || 0) + 500;
      return "🧊 +500× Cubos de Açúcar adicionados ao seu Inventário!";
    }
  },
  {
    id: "figy_seed_20",
    badge: "SEMENTES",
    badgeBg: "#65a30d",
    borderColor: "#84cc16",
    icon: `<img src="assets/berries/figy-berry.png" alt="Figy Seed" style="width:72px;height:72px;object-fit:contain;image-rendering:pixelated">`,
    title: "20× Figy Seed",
    desc: "Pacote com <b>20 Figy Seeds</b> para plantar no <b>Jardim</b>.",
    tickets: 10,
    grant: () => {
      S.inv["bs11"] = (S.inv["bs11"] || 0) + 20;
      return "🌱 +20× Figy Seed adicionadas ao seu Inventário!";
    }
  },
  {
    id: "figy_seed_50",
    badge: "PACOTE",
    badgeBg: "#4d7c0f",
    borderColor: "#65a30d",
    icon: `<img src="assets/berries/figy-berry.png" alt="Figy Seed" style="width:72px;height:72px;object-fit:contain;image-rendering:pixelated">`,
    title: "50× Figy Seed",
    desc: "Pacote com <b>50 Figy Seeds</b> para plantar no <b>Jardim</b>.",
    tickets: 20,
    grant: () => {
      S.inv["bs11"] = (S.inv["bs11"] || 0) + 50;
      return "🌱 +50× Figy Seed adicionadas ao seu Inventário!";
    }
  },
  {
    id: "battle_booster_1",
    badge: "EQUIP. TREINADOR",
    badgeBg: "#ea580c",
    borderColor: "#f97316",
    icon: "⚔️",
    title: "Battle Booster I",
    desc: "<b>Equipamento do Treinador</b>: enquanto equipado, seus Pokémon ganham <b>+100%</b> de XP e recompensas (🪙 Moedas, Berries e 🧊 Cubos de Açúcar) ao vencer batalhas na aba <b>Explorar</b>.",
    tickets: 30,
    owned: () => (S.inv.bb1 || 0) > 0 || (S.eq && S.eq[0] === "bb1"),
    grant: () => {
      S.inv.bb1 = (S.inv.bb1 || 0) + 1;
      return "⚔️ +1× Battle Booster I adicionado à Bag! Equipe no Treinador para ativar o bônus.";
    }
  },
  {
    id: "battle_booster_2",
    badge: "EQUIP. TREINADOR",
    badgeBg: "#dc2626",
    borderColor: "#ef4444",
    icon: "🔥",
    title: "Battle Booster II",
    desc: "<b>Equipamento do Treinador</b>: enquanto equipado, seus Pokémon ganham <b>+200%</b> de XP e recompensas (🪙 Moedas, Berries e 🧊 Cubos de Açúcar) ao vencer batalhas na aba <b>Explorar</b>.",
    tickets: 50,
    owned: () => (S.inv.bb2 || 0) > 0 || (S.eq && S.eq[0] === "bb2"),
    grant: () => {
      S.inv.bb2 = (S.inv.bb2 || 0) + 1;
      return "🔥 +1× Battle Booster II adicionado à Bag! Equipe no Treinador para ativar o bônus.";
    }
  },
  {
    id: "mark_pokemon",
    badge: "EQUIP. POKÉMON",
    badgeBg: "#0891b2",
    borderColor: "#06b6d4",
    icon: "🏷️",
    title: "Marca do Pokémon",
    desc: "<b>Equipamento do Pokémon</b>: enquanto equipada, o Pokémon recebe <b>+100 XP</b> em cada clique/treino e ainda ganha <b>+10 XP por segundo</b>.",
    tickets: 50,
    grant: () => {
      S.inv.mk1 = (S.inv.mk1 || 0) + 1;
      return "🏷️ +1× Marca do Pokémon adicionada à Bag! Equipe em um Pokémon para ativar o bônus.";
    }
  },
  {
    id: "mark_trainer",
    badge: "EQUIP. TREINADOR",
    badgeBg: "#7c3aed",
    borderColor: "#8b5cf6",
    icon: "🎖️",
    title: "Marca do Treinador",
    desc: "<b>Equipamento do Treinador</b>: enquanto equipada, concede <b>+100 XP</b> ao treinar Pokémon e <b>+5 cliques</b> ao aquecer Ovos.",
    tickets: 50,
    grant: () => {
      S.inv.tk1 = (S.inv.tk1 || 0) + 1;
      return "🎖️ +1× Marca do Treinador adicionada à Bag! Equipe no Treinador para ativar o bônus.";
    }
  }
];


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


// --- PROMOÇÃO DIÁRIA DE RECARGA ---
const TK_PROMO_DAY_MS = 24 * 60 * 60 * 1000;
const TK_PROMO_OFFSET_MS = 3 * 60 * 60 * 1000; // janelas começam à 00:00 de Brasília (03:00 UTC)
const TK_PROMO_OPTIONS = [50, 75, 100];
const TK_FIRST_PURCHASE_BONUS = 100;
function ticketPromoWindow(now = Date.now()){
  const idx = Math.floor((now - TK_PROMO_OFFSET_MS) / TK_PROMO_DAY_MS);
  let h = (idx ^ 0x5bd1e995) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0;
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39) >>> 0;
  h = (h ^ (h >>> 15)) >>> 0;
  return { idx, pct: TK_PROMO_OPTIONS[h % TK_PROMO_OPTIONS.length], endsAt: (idx + 1) * TK_PROMO_DAY_MS + TK_PROMO_OFFSET_MS };
}
function isFirstTicketPurchase(){ return S.tkFirstDone !== 1; }
function ticketPackReward(pack, promoPct){
  const pct = promoPct == null ? ticketPromoWindow().pct : promoPct;
  const promoBonus = Math.round(pack.tickets * pct / 100);
  const firstBonus = isFirstTicketPurchase() ? Math.round(pack.tickets * TK_FIRST_PURCHASE_BONUS / 100) : 0;
  return { base: pack.tickets, pct, promoBonus, firstBonus, total: pack.tickets + promoBonus + firstBonus };
}
function fmtPromoRemaining(ms){
  const t = Math.max(0, Math.floor(ms / 1000));
  const hh = String(Math.floor(t / 3600)).padStart(2, "0");
  const mm = String(Math.floor(t % 3600 / 60)).padStart(2, "0");
  const ss = String(t % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}
// --- DESTAQUES DA HORA (v1.35): a cada hora, 2 itens ficam com 50% de desconto em Tickets ---
const TK_FEATURED_HOUR_MS = 60 * 60 * 1000;
const TK_FEATURED_COUNT = 2;
const TK_FEATURED_DISCOUNT = 50;
function tkHash(n){
  let h = (n ^ 0x9e3779b9) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}
function ticketFeaturedWindow(now = Date.now()){
  const idx = Math.floor(now / TK_FEATURED_HOUR_MS);
  const ids = TICKET_SHOP_CATALOG.map(x => x.id);
  const picks = [];
  for (let k = 0; picks.length < Math.min(TK_FEATURED_COUNT, ids.length); k++) {
    const id = ids[tkHash(idx * 31 + k) % ids.length];
    if (!picks.includes(id)) picks.push(id);
  }
  return { idx, ids: picks, endsAt: (idx + 1) * TK_FEATURED_HOUR_MS };
}
function ticketItemCost(item, now = Date.now()){
  const featured = ticketFeaturedWindow(now).ids.includes(item.id);
  return { base: item.tickets, featured, cost: featured ? Math.max(1, Math.ceil(item.tickets * (100 - TK_FEATURED_DISCOUNT) / 100)) : item.tickets };
}
let TK_FEATURED_SHOWN_IDX = null;

let TK_PROMO_SHOWN_IDX = null;
setInterval(() => {
  const sec = $("TKS");
  if (!sec || !sec.classList.contains("on")) return;
  const w = ticketPromoWindow();
  if (TK_PROMO_SHOWN_IDX !== null && w.idx !== TK_PROMO_SHOWN_IDX && !TK_PIX_MODAL_OPEN) return ticketShopUi();
  const fw = ticketFeaturedWindow();
  if (TK_FEATURED_SHOWN_IDX !== null && fw.idx !== TK_FEATURED_SHOWN_IDX && !TK_PIX_MODAL_OPEN) return ticketShopUi();
  sec.querySelectorAll("[data-tk-featured-timer]").forEach(el => { el.textContent = fmtPromoRemaining(fw.endsAt - Date.now()); });
  sec.querySelectorAll("[data-tk-promo-timer]").forEach(el => { el.textContent = fmtPromoRemaining(w.endsAt - Date.now()); });
}, 1000);

function fmtTickets(n){ return Math.floor(n || 0).toLocaleString("pt-BR"); }

let TK_PIX_MODAL_OPEN = false;
let TK_PIX_PACK_ID = "tickets_20";
let TK_PIX_TXID = "";
let TK_PIX_PROOF = "";
let TK_PIX_ERROR = "";
let TK_PIX_PROMO_PCT = null;

function getSelectedTicketPack(){
  return TICKET_PACKS.find(x => x.id === TK_PIX_PACK_ID) || TICKET_PACKS[0];
}

function openTicketPixModal(packId){
  TK_PIX_PACK_ID = packId || "tickets_20";
  TK_PIX_TXID = "PKT" + Date.now().toString(36).toUpperCase().slice(-8);
  TK_PIX_PROOF = "";
  TK_PIX_ERROR = "";
  TK_PIX_PROMO_PCT = ticketPromoWindow().pct; // bônus vigente fica travado enquanto o Pix está aberto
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
  const reward = ticketPackReward(pack, TK_PIX_PROMO_PCT);
  S.tk = (S.tk || 0) + reward.total;
  S.tkFirstDone = 1;
  S.st.pixPurchases = (S.st.pixPurchases || 0) + 1;
  S.st.ticketsBought = (S.st.ticketsBought || 0) + reward.total;
  TK_PIX_MODAL_OPEN = false;
  TK_PIX_PROOF = "";
  TK_PIX_ERROR = "";
  TK_PIX_PROMO_PCT = null;
  const extras = [`+${reward.pct}% promoção`].concat(reward.firstBonus ? [`+${TK_FIRST_PURCHASE_BONUS}% primeira compra`] : []).join(", ");
  toast(`🎉 Pagamento Pix validado! +🎟️ ${fmtTickets(reward.total)} Tickets adicionados ao seu saldo (${extras})!`, "ok");
  render();
  if (typeof saveNow === "function") saveNow();
}

// Evita gastar Tickets em compras que não teriam efeito
function ticketPurchaseBlocker(item){
  if (typeof item.owned === "function" && item.owned()) return `${item.title} já está ativo na sua conta.`;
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
  const item = TICKET_SHOP_CATALOG.find(x => x.id === itemId);
  if (!item) return toast("Item inválido.");
  const price = ticketItemCost(item);
  const cost = price.cost;
  if ((S.tk || 0) < cost) return toast(`🎟️ Tickets insuficientes: você precisa de ${fmtTickets(cost)} e tem ${fmtTickets(S.tk)}.`);
  const blocker = ticketPurchaseBlocker(item);
  if (blocker) return toast("⚠️ " + blocker);
  if (!confirm(`Comprar ${item.title} por 🎟️ ${fmtTickets(cost)} Tickets${price.featured ? ` (destaque -${TK_FEATURED_DISCOUNT}%)` : ""}?`)) return;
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
  const promo = ticketPromoWindow();
  TK_PROMO_SHOWN_IDX = promo.idx;
  const firstBuy = isFirstTicketPurchase();
  const modalReward = ticketPackReward(selPack, TK_PIX_PROMO_PCT == null ? promo.pct : TK_PIX_PROMO_PCT);

  let modalHtml = "";
  if (TK_PIX_MODAL_OPEN) {
    modalHtml = `
      <div style="position:fixed;inset:0;background:rgba(9,13,22,.74);backdrop-filter:blur(3px);display:grid;place-items:center;padding:14px;z-index:25">
        <div class="box" style="max-width:440px;text-align:left;gap:10px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <b style="font-size:15.5px">💠 Pagamento via Pix · 🎟️ ${fmtTickets(modalReward.total)} Tickets</b>
            <button class="b sec-b" style="padding:4px 9px" onclick="closeTicketPixModal()">✕</button>
          </div>
          <div style="background:var(--bg);border:1.5px solid var(--bd);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:5px;font-size:13px">
            <div><b>Pacote:</b> 🎟️ ${fmtTickets(selPack.tickets)} Tickets</div>
            <div><b>Bônus promocional (+${modalReward.pct}%):</b> +🎟️ ${fmtTickets(modalReward.promoBonus)}</div>
            ${modalReward.firstBonus ? `<div><b>Bônus de primeira compra (+${TK_FIRST_PURCHASE_BONUS}%):</b> +🎟️ ${fmtTickets(modalReward.firstBonus)}</div>` : ""}
            <div><b>Você recebe:</b> <span style="color:#d97706;font-weight:900">🎟️ ${fmtTickets(modalReward.total)} Tickets</span></div>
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

  const promoHtml = `
    <div style="display:flex;flex-direction:column;gap:6px;margin:0 0 12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;border:2px solid #e11d48;border-radius:14px;background:linear-gradient(135deg,rgba(225,29,72,.16),var(--card) 75%)">
        <b style="font-size:15px">🔥 Promoção de Recarga: <span style="color:#e11d48">+${promo.pct}% Tickets</span></b>
        <span style="font-size:12.5px;font-weight:700">⏳ Termina em <span data-tk-promo-timer style="font-variant-numeric:tabular-nums;font-weight:900">${fmtPromoRemaining(promo.endsAt - Date.now())}</span></span>
      </div>
      ${firstBuy ? `<div style="padding:9px 14px;border:2px dashed #16a34a;border-radius:14px;background:rgba(22,163,74,.1);font-size:13px"><b>🎁 Primeira compra:</b> ganhe <b>+${TK_FIRST_PURCHASE_BONUS}% Tickets</b> adicionais, somados à promoção vigente, na sua primeira recarga.</div>` : ""}
    </div>
  `;

  const packsHtml = TICKET_PACKS.map(p => {
    const r = ticketPackReward(p, promo.pct);
    return `
    <div class="card" style="cursor:default;border-color:${p.borderColor};align-items:stretch;text-align:center;gap:8px">
      <span class="rar-tag" style="background:${p.badgeBg}">${p.badge}</span>
      <div class="big">🎟️</div>
      <b style="font-size:15px">${fmtTickets(r.total)} Tickets</b>
      <small><s>🎟️ ${fmtTickets(r.base)}</s> → <b style="color:#d97706">🎟️ ${fmtTickets(r.total)}</b></small>
      <div style="display:flex;flex-direction:column;gap:3px;font-size:11.5px">
        <span style="background:rgba(225,29,72,.14);color:#e11d48;border-radius:999px;padding:2px 8px;font-weight:800">+${r.pct}% promoção (+${fmtTickets(r.promoBonus)})</span>
        ${r.firstBonus ? `<span style="background:rgba(22,163,74,.14);color:#16a34a;border-radius:999px;padding:2px 8px;font-weight:800">+${TK_FIRST_PURCHASE_BONUS}% primeira compra (+${fmtTickets(r.firstBonus)})</span>` : ""}
      </div>
      <div style="background:var(--bg);border:1px solid var(--bd);border-radius:10px;padding:6px 8px;font-size:11.5px;text-align:left">
        <div><b>Valor:</b> ${p.priceLabel}</div>
        <div><b>Chave Pix:</b> ${pixKey}</div>
        <div><b>Banco:</b> ${bankName} (${beneficiary})</div>
      </div>
      <button type="button" class="b ok-b ticket-pack-button" data-ticket-pack="${esc(p.id)}">💠 Pagar ${p.priceLabel} via Pix</button>
    </div>
  `;
  }).join("");

  const featuredWin = ticketFeaturedWindow();
  TK_FEATURED_SHOWN_IDX = featuredWin.idx;
  const itemCard = it => {
    const price = ticketItemCost(it);
    const cost = price.cost;
    const owned = typeof it.owned === "function" && it.owned();
    const canBuy = !owned && balance >= cost;
    return `
    <div class="card" style="cursor:default;border-color:${price.featured ? "#f59e0b" : it.borderColor};align-items:stretch;text-align:center;gap:8px${price.featured ? ";box-shadow:0 0 0 2px rgba(245,158,11,.35),var(--sh)" : ""}">
      <span class="rar-tag" style="background:${it.badgeBg}">${it.badge}</span>
      ${price.featured ? `<span class="rar-tag" style="background:#f59e0b;left:8px;right:auto">⭐ -${TK_FEATURED_DISCOUNT}%</span>` : ""}
      <div class="big">${it.icon}</div>
      <b style="font-size:15px">${esc(it.title)}</b>
      <small>${it.desc}</small>
      <div style="background:var(--bg);border:1px solid var(--bd);border-radius:10px;padding:6px 8px;font-size:12px;text-align:center">
        <b>Preço:</b> ${price.featured ? `<s class="mut">🎟️ ${fmtTickets(price.base)}</s> ` : ""}<span style="color:#d97706;font-weight:900">🎟️ ${fmtTickets(cost)} Tickets</span>
      </div>
      <button type="button" class="b ${canBuy ? "ok-b" : "sec-b"} ticket-item-button" data-ticket-item="${esc(it.id)}" ${canBuy ? "" : "disabled"}>${owned ? "✅ Adquirido" : `🎟️ Comprar por ${fmtTickets(cost)}`}</button>
    </div>
  `;
  };
  const featuredItems = featuredWin.ids.map(id => TICKET_SHOP_CATALOG.find(x => x.id === id)).filter(Boolean);
  const featuredHtml = `
    <h3>⭐ Destaques da Hora</h3>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;margin:0 0 10px;border:2px solid #f59e0b;border-radius:14px;background:linear-gradient(135deg,rgba(245,158,11,.16),var(--card) 75%)">
      <b style="font-size:14px">⭐ ${featuredItems.length} itens com <span style="color:#d97706">${TK_FEATURED_DISCOUNT}% de desconto</span></b>
      <span style="font-size:12.5px;font-weight:700">⏳ Termina em <span data-tk-featured-timer style="font-variant-numeric:tabular-nums;font-weight:900">${fmtPromoRemaining(featuredWin.endsAt - Date.now())}</span></span>
    </div>
    <div class="grid">${featuredItems.map(itemCard).join("")}</div>
  `;
  const itemsHtml = TICKET_SHOP_CATALOG.map(itemCard).join("");

  sec.innerHTML = `
    <h3>🎟️ Ticket Shop</h3>
    ${balanceHtml}
    <h3>Comprar Tickets · Pix</h3>
    ${promoHtml}
    <p class="hint">Após realizar a transferência e informar o ID da transação (E2E) válido do comprovante, os Tickets são adicionados ao seu saldo imediatamente.</p>
    <div class="grid">${packsHtml}</div>
    ${featuredHtml}
    <h3>Itens · Tickets</h3>
    <p class="hint">Itens exclusivos pagos com 🎟️ Tickets.</p>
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
