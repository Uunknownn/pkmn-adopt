// Dados autoritativos de itens da Beta. Espelhados em items-data.json para edição manual.
const ITEM_CATALOG_DATA = window.__GLOBAL_ITEM_CATALOG_OVERRIDE__ || (()=>{try{return JSON.parse(localStorage.getItem("pkmn-beta-local-item-catalog-v20261209"))||null}catch{return null}})() ||  {
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "schemaVersion": 1,
  "description": "Catálogo editável dos itens da Beta. Os IDs são usados pelo save e devem permanecer estáveis. Edite os campos e envie este JSON de volta para aplicação. Não altere schemaVersion.",
  "fieldGuide": {
    "name": "Nome exibido",
    "price": "Preço em moedas da loja padrão; 0 significa não disponível para compra ali",
    "type": "Código de tipo/categoria, descrito em typeDescriptions",
    "value": "Valor principal do efeito: bônus, quantidade, chance, cura, multiplicador etc.; interpretar junto de type e descriptionTemplates",
    "storeFlag": "Campo legado opcional (posição 4 do formato interno); truthy esconde item da loja padrão",
    "sellPrice": "Preço de venda opcional (posição 5 do formato interno)",
    "sprite": "Caminho da imagem do item, quando existe arquivo local",
    "berrySpriteSlug": "Identificador usado para buscar o sprite da Berry na PokéAPI"
  },
  "typeDescriptions": {
    "v": "revela um ovo no laboratório",
    "b": "aumenta a raridade dos ovos no laboratório",
    "t": "reduz o tempo das dungeons",
    "m": "ganho de moedas em dungeons",
    "d": "mais itens nas dungeons",
    "c": "consumível de XP",
    "y": "berry com bônus de XP",
    "z": "revelação de ovos",
    "x": "equipamento: XP de treino",
    "ev": "equipamento: impede evolução",
    "xm": "equipamento: XP passivo por segundo",
    "br": "equipamento de breeding",
    "hc": "cliques de aquecimento de ovos",
    "tx": "bônus de XP por treino do treinador",
    "r": "chance de ovos raros",
    "s": "chance de Pokémon shiny",
    "w": "bônus de espera em trocas",
    "dx": "bônus de XP de dungeon (uso único)",
    "bx": "bônus de XP em combate",
    "en": "recuperação de energia",
    "ball": "multiplicador de captura",
    "em": "aumento temporário de energia máxima",
    "shz": "consumível de shiny",
    "mgs": "Mega Stone",
    "gift": "presente misterioso",
    "potion": "recupera HP em batalha",
    "g": "tesouro valioso",
    "seed": "semente correspondente a uma Berry",
    "caur": "Receitas do Caldeirão",
    "caus": "Receitas do Caldeirão"
  },
  "descriptionTemplates": {
    "v": "Revela o Pokémon de 1 ovo no laboratório",
    "b": "+20% de raridade nos ovos por # min",
    "t": "-#% no tempo das dungeons",
    "m": "+#% de moedas nas dungeons",
    "d": "Equipe para conseguir #% mais itens nas dungeons.",
    "c": "+# XP ao usar",
    "y": "+# XP adicional",
    "z": "Revela todos os ovos do laboratório por #s",
    "x": "+# XP por treino",
    "ev": "Impede a evolução enquanto estiver equipado",
    "xm": "+# XP/s na Party",
    "br": "O pokémon equipado põe 2 ovos por vez no Breeding",
    "hc": "+# clique(s) ao aquecer ovos",
    "tx": "+# XP por clique ao treinar pokémons",
    "r": "+#% de chance de ovos raros",
    "s": "+#% de chance de Shiny",
    "w": "-#% tempo de espera nas trocas",
    "dx": "+#% XP na dungeon (uso único)",
    "bx": "+#% XP em combates",
    "en": "Recupera +# ⚡ de energia do treinador",
    "em": "Aumenta energia máxima em +# ⚡ por 30 min",
    "ball": "Pokébola com multiplicador de captura ×#",
    "shz": "Torna 1 Pokémon qualquer ✨ Shiny",
    "mgs": "Permite a Mega Evolução de um Pokémon em sua forma final (consome 1 Mega Stone)",
    "gift": "Presente misterioso: abra no inventário para descobrir o que há dentro",
    "potion": "Recupera # HP em batalha",
    "g": "Pode ser vendido por 🪙 #",
    "seed": "Semente de cultivo da Berry correspondente",
    "caur": "Aumenta a quantidade de Berries e Moedas (apenas) obtidas no caldeirão em #%",
    "caus": "Aumenta a chance de obter uma Mega Stone em #%"
  },
  "items": {
    "r1": {
      "name": "Poké Radar I",
      "price": 100,
      "type": "r",
      "value": 10
    },
    "r2": {
      "name": "Poké Radar II",
      "price": 300,
      "type": "r",
      "value": 20
    },
    "s1": {
      "name": "Brilho Estelar I",
      "price": 150,
      "type": "s",
      "value": 1
    },
    "s2": {
      "name": "Brilho Estelar II",
      "price": 420,
      "type": "s",
      "value": 2
    },
    "s3": {
      "name": "Brilho Estelar III",
      "price": 950,
      "type": "s",
      "value": 3
    },
    "q1": {
      "name": "Ampulheta de Exploração I",
      "price": 180,
      "type": "t",
      "value": 10
    },
    "q2": {
      "name": "Ampulheta de Exploração II",
      "price": 520,
      "type": "t",
      "value": 20
    },
    "m1": {
      "name": "Bolsa de Moedas I",
      "price": 150,
      "type": "m",
      "value": 25
    },
    "m2": {
      "name": "Bolsa de Moedas II",
      "price": 400,
      "type": "m",
      "value": 50
    },
    "d1": {
      "name": "Mapa do Tesouro I",
      "price": 220,
      "type": "d",
      "value": 10
    },
    "d2": {
      "name": "Mapa do Tesouro II",
      "price": 600,
      "type": "d",
      "value": 25
    },
    "dg_r1": {
      "name": "Poké Radar III",
      "price": 0,
      "type": "r",
      "value": 30,
      "storeFlag": 0,
      "sellPrice": 350
    },
    "dg_s1": {
      "name": "Brilho Estelar IV",
      "price": 0,
      "type": "s",
      "value": 4,
      "storeFlag": 0,
      "sellPrice": 650
    },
    "dg_t1": {
      "name": "Ampulheta de Exploração III",
      "price": 0,
      "type": "t",
      "value": 30,
      "storeFlag": 0,
      "sellPrice": 750
    },
    "dg_t2": {
      "name": "Ampulheta de Exploração IV",
      "price": 0,
      "type": "t",
      "value": 40,
      "storeFlag": 0,
      "sellPrice": 1400
    },
    "dg_t3": {
      "name": "Ampulheta de Exploração V",
      "price": 0,
      "type": "t",
      "value": 50,
      "storeFlag": 0,
      "sellPrice": 2600
    },
    "dg_m1": {
      "name": "Bolsa de Moedas III",
      "price": 0,
      "type": "m",
      "value": 100,
      "storeFlag": 0,
      "sellPrice": 450
    },
    "dg_d1": {
      "name": "Mapa do Tesouro III",
      "price": 0,
      "type": "d",
      "value": 50,
      "storeFlag": 0,
      "sellPrice": 850
    },
    "dg_d2": {
      "name": "Mapa do Tesouro IV",
      "price": 0,
      "type": "d",
      "value": 75,
      "storeFlag": 0,
      "sellPrice": 1550
    },
    "dg_d3": {
      "name": "Mapa do Tesouro V",
      "price": 0,
      "type": "d",
      "value": 100,
      "storeFlag": 0,
      "sellPrice": 2800
    },
    "dg_s2": {
      "name": "Brilho Estelar V",
      "price": 0,
      "type": "s",
      "value": 5,
      "storeFlag": 0,
      "sellPrice": 1200
    },
    "dg_s3": {
      "name": "Brilho Estelar VI",
      "price": 0,
      "type": "s",
      "value": 7,
      "storeFlag": 0,
      "sellPrice": 2200
    },
    "tx1": {
      "name": "Códice do Mestre I",
      "price": 150,
      "type": "tx",
      "value": 1
    },
    "tx2": {
      "name": "Códice do Mestre II",
      "price": 450,
      "type": "tx",
      "value": 3
    },
    "tx3": {
      "name": "Códice do Mestre III",
      "price": 1100,
      "type": "tx",
      "value": 5
    },
    "tx4": {
      "name": "Códice do Mestre IV",
      "price": 2500,
      "type": "tx",
      "value": 10
    },
    "tx5": {
      "name": "Códice do Mestre V",
      "price": 0,
      "type": "tx",
      "value": 20,
      "storeFlag": 0,
      "sellPrice": 600
    },
    "tx6": {
      "name": "Códice do Mestre VI",
      "price": 0,
      "type": "tx",
      "value": 25,
      "storeFlag": 0,
      "sellPrice": 850
    },
    "dg_tx1": {
      "name": "Códice do Mestre VII",
      "price": 0,
      "type": "tx",
      "value": 30,
      "storeFlag": 0,
      "sellPrice": 1150
    },
    "dg_tx2": {
      "name": "Códice do Mestre VIII",
      "price": 0,
      "type": "tx",
      "value": 50,
      "storeFlag": 0,
      "sellPrice": 1600
    },
    "dg_tx3": {
      "name": "Códice do Mestre IX",
      "price": 0,
      "type": "tx",
      "value": 75,
      "storeFlag": 0,
      "sellPrice": 2200
    },
    "dg_tx4": {
      "name": "Códice do Mestre X",
      "price": 0,
      "type": "tx",
      "value": 100,
      "storeFlag": 0,
      "sellPrice": 3000
    },
    "dg_tx5": {
      "name": "Códice do Mestre XI",
      "price": 0,
      "type": "tx",
      "value": 150,
      "storeFlag": 0,
      "sellPrice": 4200
    },
    "dg_tx6": {
      "name": "Códice do Mestre XII",
      "price": 0,
      "type": "tx",
      "value": 200,
      "storeFlag": 0,
      "sellPrice": 6000
    },
    "x1": {
      "name": "Amuleto de XP I",
      "price": 30,
      "type": "x",
      "value": 1
    },
    "x2": {
      "name": "Amuleto de XP II",
      "price": 85,
      "type": "x",
      "value": 3
    },
    "x3": {
      "name": "Amuleto de XP III",
      "price": 210,
      "type": "x",
      "value": 5
    },
    "x4": {
      "name": "Amuleto de XP IV",
      "price": 520,
      "type": "x",
      "value": 10
    },
    "dg_x1": {
      "name": "Amuleto de XP V",
      "price": 0,
      "type": "x",
      "value": 20,
      "storeFlag": 0,
      "sellPrice": 500
    },
    "dg_x2": {
      "name": "Amuleto de XP VI",
      "price": 0,
      "type": "x",
      "value": 25,
      "storeFlag": 0,
      "sellPrice": 750
    },
    "dg_x3": {
      "name": "Amuleto de XP VII",
      "price": 0,
      "type": "x",
      "value": 30,
      "storeFlag": 0,
      "sellPrice": 1100
    },
    "dg_x4": {
      "name": "Amuleto de XP VIII",
      "price": 0,
      "type": "x",
      "value": 50,
      "storeFlag": 0,
      "sellPrice": 1700
    },
    "dg_x5": {
      "name": "Amuleto de XP IX",
      "price": 0,
      "type": "x",
      "value": 75,
      "storeFlag": 0,
      "sellPrice": 2500
    },
    "dg_x6": {
      "name": "Amuleto de XP X",
      "price": 0,
      "type": "x",
      "value": 100,
      "storeFlag": 0,
      "sellPrice": 3600
    },
    "dg_x7": {
      "name": "Amuleto de XP XI",
      "price": 0,
      "type": "x",
      "value": 150,
      "storeFlag": 0,
      "sellPrice": 5200
    },
    "dg_x8": {
      "name": "Amuleto de XP XII",
      "price": 0,
      "type": "x",
      "value": 200,
      "storeFlag": 0,
      "sellPrice": 7500
    },
    "xm1": {
      "name": "Ampulheta de Treino I",
      "price": 220,
      "type": "xm",
      "value": 1
    },
    "xm2": {
      "name": "Ampulheta de Treino II",
      "price": 520,
      "type": "xm",
      "value": 2
    },
    "xm3": {
      "name": "Ampulheta de Treino III",
      "price": 1150,
      "type": "xm",
      "value": 3
    },
    "xm4": {
      "name": "Ampulheta de Treino IV",
      "price": 2400,
      "type": "xm",
      "value": 4
    },
    "xm5": {
      "name": "Ampulheta de Treino V",
      "price": 4800,
      "type": "xm",
      "value": 5
    },
    "dg_xm1": {
      "name": "Ampulheta de Treino VI",
      "price": 0,
      "type": "xm",
      "value": 7,
      "storeFlag": 0,
      "sellPrice": 750
    },
    "dg_xm2": {
      "name": "Ampulheta de Treino VII",
      "price": 0,
      "type": "xm",
      "value": 10,
      "storeFlag": 0,
      "sellPrice": 1300
    },
    "dg_xm3": {
      "name": "Ampulheta de Treino VIII",
      "price": 0,
      "type": "xm",
      "value": 12,
      "storeFlag": 0,
      "sellPrice": 2100
    },
    "dg_xm4": {
      "name": "Ampulheta de Treino IX",
      "price": 0,
      "type": "xm",
      "value": 15,
      "storeFlag": 0,
      "sellPrice": 3400
    },
    "dg_xm5": {
      "name": "Ampulheta de Treino X",
      "price": 0,
      "type": "xm",
      "value": 20,
      "storeFlag": 0,
      "sellPrice": 5500
    },
    "dx1": {
      "name": "Talismã de Expedição I",
      "price": 120,
      "type": "dx",
      "value": 50
    },
    "dx2": {
      "name": "Talismã de Expedição II",
      "price": 300,
      "type": "dx",
      "value": 100
    },
    "dg_dx1": {
      "name": "Talismã de Expedição III",
      "price": 0,
      "type": "dx",
      "value": 150,
      "storeFlag": 0,
      "sellPrice": 450
    },
    "dg_dx2": {
      "name": "Talismã de Expedição IV",
      "price": 0,
      "type": "dx",
      "value": 250,
      "storeFlag": 0,
      "sellPrice": 750
    },
    "dg_dx3": {
      "name": "Talismã de Expedição V",
      "price": 0,
      "type": "dx",
      "value": 400,
      "storeFlag": 0,
      "sellPrice": 1200
    },
    "dg_dx4": {
      "name": "Talismã de Expedição VI",
      "price": 0,
      "type": "dx",
      "value": 500,
      "storeFlag": 0,
      "sellPrice": 1800
    },
    "dg_dx5": {
      "name": "Talismã de Expedição VII",
      "price": 0,
      "type": "dx",
      "value": 750,
      "storeFlag": 0,
      "sellPrice": 2800
    },
    "dg_dx6": {
      "name": "Talismã de Expedição VIII",
      "price": 0,
      "type": "dx",
      "value": 1000,
      "storeFlag": 0,
      "sellPrice": 4200
    },
    "bx1": {
      "name": "Orbe de Experiência I",
      "price": 180,
      "type": "bx",
      "value": 25
    },
    "bx2": {
      "name": "Orbe de Experiência II",
      "price": 520,
      "type": "bx",
      "value": 50
    },
    "dg_bx1": {
      "name": "Orbe de Experiência III",
      "price": 0,
      "type": "bx",
      "value": 75,
      "storeFlag": 0,
      "sellPrice": 350
    },
    "dg_bx2": {
      "name": "Orbe de Experiência IV",
      "price": 0,
      "type": "bx",
      "value": 100,
      "storeFlag": 0,
      "sellPrice": 700
    },
    "dg_bx3": {
      "name": "Orbe de Experiência V",
      "price": 0,
      "type": "bx",
      "value": 150,
      "storeFlag": 0,
      "sellPrice": 1400
    },
    "dg_bx4": {
      "name": "Orbe de Experiência VI",
      "price": 0,
      "type": "bx",
      "value": 200,
      "storeFlag": 0,
      "sellPrice": 2600
    },
    "w1": {
      "name": "Selo de Troca I",
      "price": 35,
      "type": "w",
      "value": 40
    },
    "w2": {
      "name": "Selo de Troca II",
      "price": 85,
      "type": "w",
      "value": 50
    },
    "w3": {
      "name": "Selo de Troca III",
      "price": 190,
      "type": "w",
      "value": 60
    },
    "w4": {
      "name": "Selo de Troca IV",
      "price": 360,
      "type": "w",
      "value": 70
    },
    "w5": {
      "name": "Selo de Troca V",
      "price": 650,
      "type": "w",
      "value": 80
    },
    "w6": {
      "name": "Selo de Troca VI",
      "price": 1150,
      "type": "w",
      "value": 90
    },
    "l1": {
      "name": "Candy Bar I",
      "price": 20,
      "type": "c",
      "value": 100,
      "storeFlag": 1
    },
    "l2": {
      "name": "Candy Bar II",
      "price": 60,
      "type": "c",
      "value": 130,
      "storeFlag": 1
    },
    "l3": {
      "name": "Candy Bar III",
      "price": 160,
      "type": "c",
      "value": 180,
      "storeFlag": 1
    },
    "l4": {
      "name": "Candy Bar IV",
      "price": 400,
      "type": "c",
      "value": 240,
      "storeFlag": 1
    },
    "l5": {
      "name": "Candy Bar V",
      "price": 3200,
      "type": "c",
      "value": 320,
      "storeFlag": 1
    },
    "c1": {
      "name": "Candy Bar VI",
      "price": 20,
      "type": "c",
      "value": 420
    },
    "c2": {
      "name": "Candy Bar VII",
      "price": 45,
      "type": "c",
      "value": 560
    },
    "c3": {
      "name": "Candy Bar VIII",
      "price": 120,
      "type": "c",
      "value": 750
    },
    "c4": {
      "name": "Candy Bar IX",
      "price": 300,
      "type": "c",
      "value": 1000
    },
    "c5": {
      "name": "Candy Bar X",
      "price": 2400,
      "type": "c",
      "value": 1300
    },
    "c6": {
      "name": "Candy Bar XI",
      "price": 6800,
      "type": "c",
      "value": 1800
    },
    "dg_c1": {
      "name": "Candy Bar XII",
      "price": 0,
      "type": "c",
      "value": 2400,
      "storeFlag": 0,
      "sellPrice": 900
    },
    "dg_c2": {
      "name": "Candy Bar XIII",
      "price": 0,
      "type": "c",
      "value": 3200,
      "storeFlag": 0,
      "sellPrice": 1800
    },
    "dg_c3": {
      "name": "Candy Bar XIV",
      "price": 0,
      "type": "c",
      "value": 4200,
      "storeFlag": 0,
      "sellPrice": 3400
    },
    "dg_c4": {
      "name": "Candy Bar XV",
      "price": 0,
      "type": "c",
      "value": 5600,
      "storeFlag": 0,
      "sellPrice": 6200
    },
    "dg_c5": {
      "name": "Candy Bar XVI",
      "price": 0,
      "type": "c",
      "value": 7500,
      "storeFlag": 0,
      "sellPrice": 11000
    },
    "dg_c6": {
      "name": "Candy Bar XVII",
      "price": 0,
      "type": "c",
      "value": 10000,
      "storeFlag": 0,
      "sellPrice": 20000
    },
    "v1": {
      "name": "Lente Reveladora",
      "price": 50,
      "type": "v",
      "value": 1,
      "storeFlag": 0
    },
    "b1": {
      "name": "Essência Rara I",
      "price": 150,
      "type": "b",
      "value": 1
    },
    "b2": {
      "name": "Essência Rara II",
      "price": 400,
      "type": "b",
      "value": 3
    },
    "b3": {
      "name": "Essência Rara III",
      "price": 950,
      "type": "b",
      "value": 5
    },
    "v2": {
      "name": "Visor de Ovos I",
      "price": 0,
      "type": "z",
      "value": 10,
      "storeFlag": 0,
      "sellPrice": 300
    },
    "dg_b1": {
      "name": "Essência Rara IV",
      "price": 0,
      "type": "b",
      "value": 4,
      "storeFlag": 0,
      "sellPrice": 650
    },
    "dg_b2": {
      "name": "Essência Rara V",
      "price": 0,
      "type": "b",
      "value": 5,
      "storeFlag": 0,
      "sellPrice": 1200
    },
    "dg_z1": {
      "name": "Visor de Ovos II",
      "price": 0,
      "type": "z",
      "value": 60,
      "storeFlag": 0,
      "sellPrice": 900
    },
    "ba1": {
      "name": "Cheri Berry",
      "price": 8,
      "type": "y",
      "value": 5,
      "berrySpriteSlug": "cheri"
    },
    "ba2": {
      "name": "Chesto Berry",
      "price": 18,
      "type": "y",
      "value": 10,
      "berrySpriteSlug": "chesto"
    },
    "ba3": {
      "name": "Pecha Berry",
      "price": 35,
      "type": "y",
      "value": 15,
      "berrySpriteSlug": "pecha"
    },
    "ba4": {
      "name": "Rawst Berry",
      "price": 75,
      "type": "y",
      "value": 20,
      "berrySpriteSlug": "rawst"
    },
    "ba5": {
      "name": "Aspear Berry",
      "price": 0,
      "type": "y",
      "value": 25,
      "storeFlag": 0,
      "sellPrice": 160,
      "berrySpriteSlug": "aspear"
    },
    "ba6": {
      "name": "Leppa Berry",
      "price": 0,
      "type": "y",
      "value": 30,
      "storeFlag": 0,
      "sellPrice": 240,
      "berrySpriteSlug": "leppa"
    },
    "bd1": {
      "name": "Oran Berry",
      "price": 0,
      "type": "y",
      "value": 50,
      "storeFlag": 0,
      "sellPrice": 340,
      "berrySpriteSlug": "oran"
    },
    "bd2": {
      "name": "Persim Berry",
      "price": 0,
      "type": "y",
      "value": 75,
      "storeFlag": 0,
      "sellPrice": 520,
      "berrySpriteSlug": "persim"
    },
    "bd3": {
      "name": "Lum Berry",
      "price": 0,
      "type": "y",
      "value": 100,
      "storeFlag": 0,
      "sellPrice": 800,
      "berrySpriteSlug": "lum"
    },
    "bd4": {
      "name": "Sitrus Berry",
      "price": 0,
      "type": "y",
      "value": 150,
      "storeFlag": 0,
      "sellPrice": 1200,
      "berrySpriteSlug": "sitrus"
    },
    "bd5": {
      "name": "Figy Berry",
      "price": 0,
      "type": "y",
      "value": 200,
      "storeFlag": 0,
      "sellPrice": 1900,
      "berrySpriteSlug": "figy"
    },
    "bd6": {
      "name": "Wiki Berry",
      "price": 0,
      "type": "y",
      "value": 250,
      "storeFlag": 0,
      "sellPrice": 3000,
      "berrySpriteSlug": "wiki"
    },
    "potion1": {
      "name": "Potion",
      "price": 50,
      "type": "potion",
      "value": 70,
      "sprite": "assets/items/potion.png"
    },
    "potion2": {
      "name": "Super Potion",
      "price": 120,
      "type": "potion",
      "value": 150,
      "sprite": "assets/items/super-potion.png"
    },
    "potion3": {
      "name": "Hiper Potion",
      "price": 250,
      "type": "potion",
      "value": 300,
      "sprite": "assets/items/hyper-potion.png"
    },
    "potion4": {
      "name": "Full Restore",
      "price": 500,
      "type": "potion",
      "value": "full",
      "sprite": "assets/items/full-restore.png"
    },
    "ball1": {
      "name": "Pokéball",
      "price": 30,
      "type": "ball",
      "value": 1,
      "sprite": "assets/items/poke-ball.png"
    },
    "ball2": {
      "name": "Superball",
      "price": 80,
      "type": "ball",
      "value": 1.5,
      "sprite": "assets/items/great-ball.png"
    },
    "ball3": {
      "name": "Ultraball",
      "price": 180,
      "type": "ball",
      "value": 2,
      "sprite": "assets/items/ultra-ball.png"
    },
    "en1": {
      "name": "Suco de Laranja",
      "price": 30,
      "type": "en",
      "value": 10
    },
    "en2": {
      "name": "Tigela de Cereais",
      "price": 75,
      "type": "en",
      "value": 20
    },
    "en3": {
      "name": "Barra de Chocolate",
      "price": 0,
      "type": "en",
      "value": 30,
      "storeFlag": 0,
      "sellPrice": 0
    },
    "en4": {
      "name": "Energético",
      "price": 0,
      "type": "en",
      "value": 50,
      "storeFlag": 0,
      "sellPrice": 0
    },
    "en5": {
      "name": "Elixir Revigorante",
      "price": 0,
      "type": "en",
      "value": 100,
      "storeFlag": 0,
      "sellPrice": 0
    },
    "dg_en1": {
      "name": "Item legado de energia",
      "price": 0,
      "type": "en",
      "value": 100,
      "storeFlag": 0,
      "sellPrice": 0
    },
    "dg_en2": {
      "name": "Item legado de energia",
      "price": 0,
      "type": "en",
      "value": 100,
      "storeFlag": 0,
      "sellPrice": 0
    },
    "em1": {
      "name": "Tônico de Resistência I",
      "price": 0,
      "type": "em",
      "value": 50,
      "storeFlag": 0,
      "sellPrice": 120
    },
    "em2": {
      "name": "Tônico de Resistência II",
      "price": 0,
      "type": "em",
      "value": 100,
      "storeFlag": 0,
      "sellPrice": 240
    },
    "em3": {
      "name": "Tônico de Resistência III",
      "price": 0,
      "type": "em",
      "value": 200,
      "storeFlag": 0,
      "sellPrice": 480
    },
    "em4": {
      "name": "Tônico de Resistência IV",
      "price": 0,
      "type": "em",
      "value": 400,
      "storeFlag": 0,
      "sellPrice": 900
    },
    "dg_em1": {
      "name": "Tônico de Resistência V",
      "price": 0,
      "type": "em",
      "value": 250,
      "storeFlag": 0,
      "sellPrice": 650
    },
    "dg_em2": {
      "name": "Tônico de Resistência VI",
      "price": 0,
      "type": "em",
      "value": 500,
      "storeFlag": 0,
      "sellPrice": 1200
    },
    "g50": {
      "name": "Concha Polida",
      "price": 0,
      "type": "g",
      "value": 50,
      "storeFlag": 0,
      "sellPrice": 50
    },
    "g100": {
      "name": "Pérola do Mar",
      "price": 0,
      "type": "g",
      "value": 100,
      "storeFlag": 0,
      "sellPrice": 100
    },
    "g250": {
      "name": "Fragmento de Âmbar",
      "price": 0,
      "type": "g",
      "value": 250,
      "storeFlag": 0,
      "sellPrice": 250
    },
    "g500": {
      "name": "Relíquia de Bronze",
      "price": 0,
      "type": "g",
      "value": 500,
      "storeFlag": 0,
      "sellPrice": 500
    },
    "g1000": {
      "name": "Ídolo de Prata",
      "price": 0,
      "type": "g",
      "value": 1000,
      "storeFlag": 0,
      "sellPrice": 1000
    },
    "g2500": {
      "name": "Coroa Ancestral",
      "price": 0,
      "type": "g",
      "value": 2500,
      "storeFlag": 0,
      "sellPrice": 2500
    },
    "g5000": {
      "name": "Estrela de Mithril",
      "price": 0,
      "type": "g",
      "value": 5000,
      "storeFlag": 0,
      "sellPrice": 5000
    },
    "shz1": {
      "name": "Shinizer",
      "price": 0,
      "type": "shz",
      "value": 1,
      "storeFlag": 0,
      "sellPrice": 1
    },
    "br1": {
      "name": "Breeder",
      "price": 0,
      "type": "br",
      "value": 1,
      "storeFlag": 0,
      "sellPrice": 1
    },
    "ev1": {
      "name": "Everstone",
      "price": 500,
      "type": "ev",
      "value": 1
    },
    "hc30": {
      "name": "Chama de Incubação I",
      "price": 0,
      "type": "hc",
      "value": 1
    },
    "hc60": {
      "name": "Chama de Incubação II",
      "price": 0,
      "type": "hc",
      "value": 2
    },
    "hc120": {
      "name": "Chama de Incubação III",
      "price": 0,
      "type": "hc",
      "value": 3
    },
    "mg1": {
      "name": "Mega Stone",
      "price": 0,
      "type": "mgs",
      "value": 1,
      "storeFlag": 0,
      "sellPrice": 2000
    },
    "bs1": {
      "name": "Cheri Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 4,
      "berrySpriteSlug": "cheri"
    },
    "bs2": {
      "name": "Chesto Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 9,
      "berrySpriteSlug": "chesto"
    },
    "bs3": {
      "name": "Pecha Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 17,
      "berrySpriteSlug": "pecha"
    },
    "bs4": {
      "name": "Rawst Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 37,
      "berrySpriteSlug": "rawst"
    },
    "bs5": {
      "name": "Aspear Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 80,
      "berrySpriteSlug": "aspear"
    },
    "bs6": {
      "name": "Leppa Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 120,
      "berrySpriteSlug": "leppa"
    },
    "bs7": {
      "name": "Oran Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 170,
      "berrySpriteSlug": "oran"
    },
    "bs8": {
      "name": "Persim Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 260,
      "berrySpriteSlug": "persim"
    },
    "bs9": {
      "name": "Lum Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 400,
      "berrySpriteSlug": "lum"
    },
    "bs10": {
      "name": "Sitrus Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 600,
      "berrySpriteSlug": "sitrus"
    },
    "bs11": {
      "name": "Figy Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 950,
      "berrySpriteSlug": "figy"
    },
    "bs12": {
      "name": "Wiki Seed",
      "price": 0,
      "type": "seed",
      "value": 0,
      "storeFlag": 0,
      "sellPrice": 1500,
      "berrySpriteSlug": "wiki"
    },
    "crare1": {"name":"Receita Rara I","price":600,"type":"caur","value":50,"sellPrice":100},
    "crare2": {"name":"Receita Rara II","price":1000,"type":"caur","value":75,"sellPrice":150},
    "crare3": {"name":"Receita Rara III","price":2000,"type":"caur","value":100,"sellPrice":200},
    "crare4": {"name":"Receita Rara IV","price":4000,"type":"caur","value":150,"sellPrice":200},
    "crare5": {"name":"Receita Rara V","price":8000,"type":"caur","value":200,"sellPrice":200},
    "csup1": {"name":"Receita Suprema I","price":1000,"type":"caus","value":5,"sellPrice":100},
    "csup2": {"name":"Receita Suprema II","price":2500,"type":"caus","value":10,"sellPrice":150},
    "csup3": {"name":"Receita Suprema III","price":5000,"type":"caus","value":15,"sellPrice":200},
    "csup4": {"name":"Receita Suprema IV","price":10000,"type":"caus","value":20,"sellPrice":200},
    "csup5": {"name":"Receita Suprema V","price":20000,"type":"caus","value":25,"sellPrice":200}
  },
  "berries": {
    "spriteSlugs": {
      "ba1": "cheri",
      "ba2": "chesto",
      "ba3": "pecha",
      "ba4": "rawst",
      "ba5": "aspear",
      "ba6": "leppa",
      "bd1": "oran",
      "bd2": "persim",
      "bd3": "lum",
      "bd4": "sitrus",
      "bd5": "figy",
      "bd6": "wiki"
    }
  },
  "exploration": {
    "battlePotionEffects": {
      "potion1": {
        "healFlat": 70,
        "label": "recupera 70 HP"
      },
      "potion2": {
        "healFlat": 150,
        "label": "recupera 150 HP"
      },
      "potion3": {
        "healFlat": 300,
        "label": "recupera 300 HP"
      },
      "potion4": {
        "fullHeal": true,
        "label": "recupera todo o HP"
      }
    },
    "healingItemPriceFactor": 0.6,
    "itemSprites": {
      "potion1": "potion",
      "potion2": "super-potion",
      "potion3": "hyper-potion",
      "potion4": "full-restore",
      "ball1": "poke-ball",
      "ball2": "great-ball",
      "ball3": "ultra-ball"
    }
  },
  "triadShop": [
    {
      "id": "ba1",
      "cost": 2
    },
    {
      "id": "ba2",
      "cost": 5
    },
    {
      "id": "ba3",
      "cost": 10
    },
    {
      "id": "en1",
      "cost": 23
    },
    {
      "id": "r1",
      "cost": 38
    },
    {
      "id": "s1",
      "cost": 45
    },
    {
      "id": "hc30",
      "cost": 750
    },
    {
      "id": "ba4",
      "cost": 15
    },
    {
      "id": "ba5",
      "cost": 20
    },
    {
      "id": "ba6",
      "cost": 30
    },
    {
      "id": "bd1",
      "cost": 40
    },
    {
      "id": "bd2",
      "cost": 60
    },
    {
      "id": "bd3",
      "cost": 85
    },
    {
      "id": "bd4",
      "cost": 120
    },
    {
      "id": "bd5",
      "cost": 160
    },
    {
      "id": "bd6",
      "cost": 220
    },
    {
      "id": "potion1",
      "cost": 30
    },
    {
      "id": "potion2",
      "cost": 68
    },
    {
      "id": "potion3",
      "cost": 120
    },
    {
      "id": "potion4",
      "cost": 210
    },
    {
      "id": "en2",
      "cost": 38
    },
    {
      "id": "en3",
      "cost": 68
    },
    {
      "id": "en4",
      "cost": 113
    },
    {
      "id": "en5",
      "cost": 195
    },
    {
      "id": "x1",
      "cost": 53
    },
    {
      "id": "x2",
      "cost": 120
    },
    {
      "id": "x3",
      "cost": 240
    },
    {
      "id": "x4",
      "cost": 450
    },
    {
      "id": "tx1",
      "cost": 90
    },
    {
      "id": "tx2",
      "cost": 210
    },
    {
      "id": "tx3",
      "cost": 420
    },
    {
      "id": "tx4",
      "cost": 825
    },
    {
      "id": "s2",
      "cost": 105
    },
    {
      "id": "s3",
      "cost": 240
    },
    {
      "id": "r2",
      "cost": 135
    },
    {
      "id": "w1",
      "cost": 45
    },
    {
      "id": "w2",
      "cost": 113
    },
    {
      "id": "w3",
      "cost": 225
    },
    {
      "id": "g50",
      "cost": 150
    },
    {
      "id": "g250",
      "cost": 525
    },
    {
      "id": "xm2",
      "cost": 165
    },
    {
      "id": "xm3",
      "cost": 345
    },
    {
      "id": "bx2",
      "cost": 195
    },
    {
      "id": "b2",
      "cost": 135
    },
    {
      "id": "b3",
      "cost": 300
    },
    {
      "id": "q2",
      "cost": 165
    },
    {
      "id": "d2",
      "cost": 195
    },
    {
      "id": "m2",
      "cost": 135
    },
    {
      "id": "c4",
      "cost": 120
    },
    {
      "id": "w4",
      "cost": 135
    },
    {
      "id": "dg_x1",
      "cost": 390
    },
    {
      "id": "tx5",
      "cost": 1650
    },
    {
      "id": "xm4",
      "cost": 765
    },
    {
      "id": "dg_bx1",
      "cost": 270
    },
    {
      "id": "dg_t1",
      "cost": 270
    },
    {
      "id": "dg_d1",
      "cost": 360
    },
    {
      "id": "dg_m1",
      "cost": 255
    },
    {
      "id": "dg_s1",
      "cost": 705
    },
    {
      "id": "dg_r1",
      "cost": 225
    },
    {
      "id": "w5",
      "cost": 225
    },
    {
      "id": "c5",
      "cost": 765
    },
    {
      "id": "hc60",
      "cost": 1725
    }
  ]
};

const ITEM_SPRITE_BY_ID=ITEM_CATALOG_DATA.exploration.itemSprites;
const DUEL_SHOP_ITEMS=ITEM_CATALOG_DATA.triadShop;
const EXP_BATTLE_POTIONS=ITEM_CATALOG_DATA.exploration.battlePotionEffects;
const EXP_HEAL_PRICE_FACTOR=ITEM_CATALOG_DATA.exploration.healingItemPriceFactor;
