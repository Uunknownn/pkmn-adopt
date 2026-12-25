
// @part Dados da Pokédex: nomes, tipos, evoluções, raridades, gênero
const DUEL_REWARD_MULT=.7;
const N="Bulbasaur,Ivysaur,Venusaur,Charmander,Charmeleon,Charizard,Squirtle,Wartortle,Blastoise,Caterpie,Metapod,Butterfree,Weedle,Kakuna,Beedrill,Pidgey,Pidgeotto,Pidgeot,Rattata,Raticate,Spearow,Fearow,Ekans,Arbok,Pikachu,Raichu,Sandshrew,Sandslash,Nidoran♀,Nidorina,Nidoqueen,Nidoran♂,Nidorino,Nidoking,Clefairy,Clefable,Vulpix,Ninetales,Jigglypuff,Wigglytuff,Zubat,Golbat,Oddish,Gloom,Vileplume,Paras,Parasect,Venonat,Venomoth,Diglett,Dugtrio,Meowth,Persian,Psyduck,Golduck,Mankey,Primeape,Growlithe,Arcanine,Poliwag,Poliwhirl,Poliwrath,Abra,Kadabra,Alakazam,Machop,Machoke,Machamp,Bellsprout,Weepinbell,Victreebel,Tentacool,Tentacruel,Geodude,Graveler,Golem,Ponyta,Rapidash,Slowpoke,Slowbro,Magnemite,Magneton,Farfetch’d,Doduo,Dodrio,Seel,Dewgong,Grimer,Muk,Shellder,Cloyster,Gastly,Haunter,Gengar,Onix,Drowzee,Hypno,Krabby,Kingler,Voltorb,Electrode,Exeggcute,Exeggutor,Cubone,Marowak,Hitmonlee,Hitmonchan,Lickitung,Koffing,Weezing,Rhyhorn,Rhydon,Chansey,Tangela,Kangaskhan,Horsea,Seadra,Goldeen,Seaking,Staryu,Starmie,Mr. Mime,Scyther,Jynx,Electabuzz,Magmar,Pinsir,Tauros,Magikarp,Gyarados,Lapras,Ditto,Eevee,Vaporeon,Jolteon,Flareon,Porygon,Omanyte,Omastar,Kabuto,Kabutops,Aerodactyl,Snorlax,Articuno,Zapdos,Moltres,Dratini,Dragonair,Dragonite,Mewtwo,Mew,Chikorita,Bayleef,Meganium,Cyndaquil,Quilava,Typhlosion,Totodile,Croconaw,Feraligatr,Sentret,Furret,Hoothoot,Noctowl,Ledyba,Ledian,Spinarak,Ariados,Crobat,Chinchou,Lanturn,Pichu,Cleffa,Igglybuff,Togepi,Togetic,Natu,Xatu,Mareep,Flaaffy,Ampharos,Bellossom,Marill,Azumarill,Sudowoodo,Politoed,Hoppip,Skiploom,Jumpluff,Aipom,Sunkern,Sunflora,Yanma,Wooper,Quagsire,Espeon,Umbreon,Murkrow,Slowking,Misdreavus,Unown,Wobbuffet,Girafarig,Pineco,Forretress,Dunsparce,Gligar,Steelix,Snubbull,Granbull,Qwilfish,Scizor,Shuckle,Heracross,Sneasel,Teddiursa,Ursaring,Slugma,Magcargo,Swinub,Piloswine,Corsola,Remoraid,Octillery,Delibird,Mantine,Skarmory,Houndour,Houndoom,Kingdra,Phanpy,Donphan,Porygon2,Stantler,Smeargle,Tyrogue,Hitmontop,Smoochum,Elekid,Magby,Miltank,Blissey,Raikou,Entei,Suicune,Larvitar,Pupitar,Tyranitar,Lugia,Ho-Oh,Celebi,Treecko,Grovyle,Sceptile,Torchic,Combusken,Blaziken,Mudkip,Marshtomp,Swampert,Poochyena,Mightyena,Zigzagoon,Linoone,Wurmple,Silcoon,Beautifly,Cascoon,Dustox,Lotad,Lombre,Ludicolo,Seedot,Nuzleaf,Shiftry,Taillow,Swellow,Wingull,Pelipper,Ralts,Kirlia,Gardevoir,Surskit,Masquerain,Shroomish,Breloom,Slakoth,Vigoroth,Slaking,Nincada,Ninjask,Shedinja,Whismur,Loudred,Exploud,Makuhita,Hariyama,Azurill,Nosepass,Skitty,Delcatty,Sableye,Mawile,Aron,Lairon,Aggron,Meditite,Medicham,Electrike,Manectric,Plusle,Minun,Volbeat,Illumise,Roselia,Gulpin,Swalot,Carvanha,Sharpedo,Wailmer,Wailord,Numel,Camerupt,Torkoal,Spoink,Grumpig,Spinda,Trapinch,Vibrava,Flygon,Cacnea,Cacturne,Swablu,Altaria,Zangoose,Seviper,Lunatone,Solrock,Barboach,Whiscash,Corphish,Crawdaunt,Baltoy,Claydol,Lileep,Cradily,Anorith,Armaldo,Feebas,Milotic,Castform,Kecleon,Shuppet,Banette,Duskull,Dusclops,Tropius,Chimecho,Absol,Wynaut,Snunt,Glalie,Spheal,Sealeo,Walrein,Clamperl,Huntail,Gorebyss,Relicanth,Luvdisc,Bagon,Shelgon,Salamence,Beldum,Metang,Metagross,Regirock,Regice,Registeel,Latias,Latios,Kyogre,Groudon,Rayquaza,Jirachi,Deoxys,Turtwig,Grotle,Torterra,Chimchar,Monferno,Infernape,Piplup,Prinplup,Empoleon,Starly,Staravia,Staraptor,Bidoof,Bibarel,Kricketot,Kricketune,Shinx,Luxio,Luxray,Budew,Roserade,Cranidos,Rampardos,Shieldon,Bastiodon,Burmy,Wormadam,Mothim,Combee,Vespiquen,Pachirisu,Buizel,Floatzel,Cherubi,Cherrim,Shellos,Gastrodon,Ambipom,Drifloon,Drifblim,Buneary,Lopunny,Mismagius,Honchkrow,Glameow,Purugly,Chingling,Stunky,Skuntank,Bronzor,Bronzong,Bonsly,Mime Jr.,Happiny,Chatot,Spiritomb,Gible,Gabite,Garchomp,Munchlax,Riolu,Lucario,Hippopotas,Hippowdon,Skorupi,Drapion,Croagunk,Toxicroak,Carnivine,Finneon,Lumineon,Mantyke,Snover,Abomasnow,Weavile,Magnezone,Lickilicky,Rhyperior,Tangrowth,Electivire,Magmortar,Togekiss,Yanmega,Leafeon,Glaceon,Gliscor,Mamoswine,Porygon-Z,Gallade,Probopass,Dusknoir,Froslass,Rotom,Uxie,Mesprit,Azelf,Dialga,Palkia,Heatran,Regigigas,Giratina,Cresselia,Phione,Manaphy,Darkrai,Shaymin,Arceus,Victini,Snivy,Servine,Serperior,Tepig,Pignite,Emboar,Oshawott,Dewott,Samurott,Patrat,Watchog,Lillipup,Herdier,Stoutland,Purrloin,Liepard,Pansage,Simisage,Pansear,Simisear,Panpour,Simipour,Munna,Musharna,Pidove,Tranquill,Unfezant,Blitzle,Zebstrika,Roggenrola,Boldore,Gigalith,Woobat,Swoobat,Drilbur,Excadrill,Audino,Timburr,Gurdurr,Conkeldurr,Tympole,Palpitoad,Seismitoad,Throh,Sawk,Sewaddle,Swadloon,Leavanny,Venipede,Whirlipede,Scolipede,Cottonee,Whimsicott,Petilil,Lilligant,Basculin,Sandile,Krokorok,Krookodile,Darumaka,Darmanitan,Maractus,Dwebble,Crustle,Scraggy,Scrafty,Sigilyph,Yamask,Cofagrigus,Tirtouga,Carracosta,Archen,Archeops,Trubbish,Garbodor,Zorua,Zoroark,Minccino,Cinccino,Gothita,Gothorita,Gothitelle,Solosis,Duosion,Reuniclus,Ducklett,Swanna,Vanillite,Vanillish,Vanilluxe,Deerling,Sawsbuck,Emolga,Karrablast,Escavalier,Foongus,Amoonguss,Frillish,Jellicent,Alomomola,Joltik,Galvantula,Ferroseed,Ferrothorn,Klink,Klang,Klinklang,Tynamo,Eelektrik,Eelektross,Elgyem,Beheeyem,Litwick,Lampent,Chandelure,Axew,Fraxure,Haxorus,Cubchoo,Beartic,Cryogonal,Shelmet,Accelgor,Stunfisk,Mienfoo,Mienshao,Druddigon,Golett,Golurk,Pawniard,Bisharp,Bouffalant,Rufflet,Braviary,Vullaby,Mandibuzz,Heatmor,Durant,Deino,Zweilous,Hydreigon,Larvesta,Volcarona,Cobalion,Terrakion,Virizion,Tornadus,Thundurus,Reshiram,Zekrom,Landorus,Kyurem,Keldeo,Meloetta,Genesect".replace("Snunt","Snorunt").split(",");
const TYP="gp gp gp f f fy w w w b b by bp bp bp ny ny ny n n ny ny p p e e d d p p pd p p pd n n f f n n py py gp gp gp bg bg bp bp d d n n w w c c f f w w wc s s s c c c gp gp gp wp wp rd rd rd f f ws ws et et ny ny ny w wi p p w wi hp hp hp rd s s w w e e gs gs d d c c n p p dr dr n g n w w w w w ws s by is e f b n w wy wi n n w e f n rw rw rw rw ry n iy ey fy a a ay s s g g g f f f w w w n n ny ny by by bp bp py we we e n n n ny sy sy e e e g w w r w gy gy gy n g g by wd wd s k ky ws h s s ns b bt n dy td n n wp bt br bc ki n n f fr id id wr w w iy wy ty kf kf wa d d n n n c c is e f n n e f w rd rd rk sy fy sg g g g f fc fc w wd wd k k n n b b by b bp wg wg wg g gk gk ny ny wy wy s s s bw by g gc n n n bd by bh n n n c c n r n n kh t tr tr tr cs cs e e e e b b gp p p wk wk w w fd fd f s s n d da da g gk ny ay n p rs rs wd wd w wk ds ds rg rg rb rb w w n n h h h h gy s k s i i iw iw iw w w w wr w a a ay ts ts ts r i t as as w d ay ts s g g gd f fc fc w w wt ny ny ny n nw b b e e e gp gp r r rt rt b bg by by by e w w g g w wd n hy hy n n h ky n n s pk pk ts ts r s n ny hk ad ad ad n c ct d d pb pk pc pc g w w wy gi gi ki et n dr g e f ny by g i dy id n sc rt h ih eh s s s ts wa ft n ha s w w k g n sf g g g f fc fc w w w n n n n n k k g g f f w w s s ny ny ny e e r r r sy sy d dt n c c c w wd wd c c bg bg bg bp bp bp g g g g w dk dk dk f f g br br kc kc sy h h wr wr ry ry p p k k n n s s s s s s wy wy i i i ng ng ey b bt gp gp wh wh w be be gt gt t t t e e e s s fh fh fh a a a i i i b b de c c a dh dh kt kt n ny ny ky ky f bt ka ka ka bf bf tc rc gc y ey af ae dy ai wc ns bt".split(" ");
const TC={n:"#949468",f:"#ea580c",w:"#2563eb",g:"#16a34a",e:"#eab308",i:"#06b6d4",c:"#dc2626",p:"#9333ea",d:"#ca8a04",y:"#6366f1",s:"#ec4899",b:"#65a30d",r:"#a16207",h:"#581c87",a:"#4f46e5",k:"#334155",t:"#64748b",z:"#e879f9"},
TNm={n:"Normal",f:"Fogo",w:"Água",g:"Planta",e:"Elétrico",i:"Gelo",c:"Lutador",p:"Veneno",d:"Terra",y:"Voador",s:"Psíquico",b:"Inseto",r:"Pedra",h:"Fantasma",a:"Dragão",k:"Sombrio",t:"Aço",z:"Fada"};
// --- 6ª GERAÇÃO (#650–#721) ---
N.push(..."Chespin,Quilladin,Chesnaught,Fennekin,Braixen,Delphox,Froakie,Frogadier,Greninja,Bunnelby,Diggersby,Fletchling,Fletchinder,Talonflame,Scatterbug,Spewpa,Vivillon,Litleo,Pyroar,Flabébé,Floette,Florges,Skiddo,Gogoat,Pancham,Pangoro,Furfrou,Espurr,Meowstic,Honedge,Doublade,Aegislash,Spritzee,Aromatisse,Swirlix,Slurpuff,Inkay,Malamar,Binacle,Barbaracle,Skrelp,Dragalge,Clauncher,Clawitzer,Helioptile,Heliolisk,Tyrunt,Tyrantrum,Amaura,Aurorus,Sylveon,Hawlucha,Dedenne,Carbink,Goomy,Sliggoo,Goodra,Klefki,Phantump,Trevenant,Pumpkaboo,Gourgeist,Bergmite,Avalugg,Noibat,Noivern,Xerneas,Yveltal,Zygarde,Diancie,Hoopa,Volcanion".split(","));
TYP.push(..."g g gc f f fs w w wk n nd ny fy fy b b by fn fn z z z g g c ck n s s th th th z z z z ks ks rw rw pw pa w w en en ra ra ri ri z cy ez rz a a a tz hg hg hg hg i i ya ya z ky ad rz sh fw".split(" "));
// --- MEGA EVOLUÇÕES: [espécie base, nome, tipos, ID do sprite na PokeAPI]. Entram na Pokédex a partir do #722 ---
const MAX_DEX=721,MEGA_FIRST=722;
const MEGAS=[[3,"Mega Venusaur","gp",10033],[6,"Mega Charizard X","fa",10034],[6,"Mega Charizard Y","fy",10035],[9,"Mega Blastoise","w",10036],[15,"Mega Beedrill","bp",10090],[18,"Mega Pidgeot","ny",10073],[65,"Mega Alakazam","s",10037],[80,"Mega Slowbro","wp",10071],[94,"Mega Gengar","hp",10038],[115,"Mega Kangaskhan","n",10039],[127,"Mega Pinsir","by",10040],[130,"Mega Gyarados","wk",10041],[142,"Mega Aerodactyl","ry",10042],[150,"Mega Mewtwo X","sc",10043],[150,"Mega Mewtwo Y","s",10044],[181,"Mega Ampharos","ea",10045],[208,"Mega Steelix","td",10072],[212,"Mega Scizor","bt",10046],[214,"Mega Heracross","bc",10047],[229,"Mega Houndoom","kf",10048],[248,"Mega Tyranitar","rk",10049],[254,"Mega Sceptile","ga",10065],[257,"Mega Blaziken","fc",10050],[260,"Mega Swampert","wd",10064],[282,"Mega Gardevoir","sz",10051],[302,"Mega Sableye","kh",10066],[303,"Mega Mawile","tz",10052],[306,"Mega Aggron","t",10053],[308,"Mega Medicham","cs",10054],[310,"Mega Manectric","e",10055],[319,"Mega Sharpedo","wk",10070],[323,"Mega Camerupt","fd",10087],[334,"Mega Altaria","az",10067],[354,"Mega Banette","h",10056],[359,"Mega Absol","k",10057],[362,"Mega Glalie","i",10074],[373,"Mega Salamence","ay",10089],[376,"Mega Metagross","ts",10076],[380,"Mega Latias","as",10062],[381,"Mega Latios","as",10063],[384,"Mega Rayquaza","ay",10079],[428,"Mega Lopunny","nc",10088],[445,"Mega Garchomp","ad",10058],[448,"Mega Lucario","ct",10059],[460,"Mega Abomasnow","gi",10060],[475,"Mega Gallade","sc",10068],[531,"Mega Audino","nz",10069],[719,"Mega Diancie","rz",10075]];
const MEGA_BASE={},MEGA_BY_BASE={},MEGA_API={};
MEGAS.forEach((m,i)=>{const d=MEGA_FIRST+i;N.push(m[1]);TYP.push(m[2]);MEGA_BASE[d]=m[0];(MEGA_BY_BASE[m[0]]=MEGA_BY_BASE[m[0]]||[]).push(d);MEGA_API[d]=m[3]});
// Cada E-Pokémon recebe um ID próprio após as Megas; os dados de batalha copiam a espécie-base.
const SPECIAL_POKEMON_DATA=[
  {base:25,name:"Pikachu",types:TYP[24],sprite:10094,evolution:[[26,30]],eggSpecies:172,prefix:"E"}
];
const SPECIAL_FIRST=MEGA_FIRST+MEGAS.length,SPECIAL_BASE={},SPECIAL_API={},SPECIAL_PREFIX={},SPECIAL_EVOLUTIONS={},SPECIAL_EGG_SPECIES={};
SPECIAL_POKEMON_DATA.forEach((p,i)=>{const d=SPECIAL_FIRST+i;N.push(p.name);TYP.push(p.types);SPECIAL_BASE[d]=p.base;SPECIAL_API[d]=p.sprite;SPECIAL_PREFIX[d]=p.prefix||"E";SPECIAL_EGG_SPECIES[d]=p.eggSpecies??p.base;if(p.evolution)SPECIAL_EVOLUTIONS[d]=p.evolution});
const SPECIAL_PIKACHU_ID=SPECIAL_FIRST,POKEDEX_TOTAL=MAX_DEX+SPECIAL_POKEMON_DATA.length;
// v2.31: Megas adicionadas depois (Pokémon Legends Z-A / Mega Dimension, espécies até #721): [espécie base, nome, tipos, ID do sprite na PokeAPI, atributos HP/Atk/Def/SpA/SpD/Spe].
// Ficam DEPOIS dos E-Pokémon de propósito: assim os IDs já salvos (Megas 722-769 e E-Pikachu 770) não mudam. Novos E-Pokémon só podem ser adicionados se MEGA2_FIRST continuar igual (771).
const MEGAS2=[[26,"Mega Raichu X","e",10304,[60,135,95,90,95,110]],
  [26,"Mega Raichu Y","e",10305,[60,100,55,160,80,130]],
  [36,"Mega Clefable","zy",10278,[95,80,93,135,110,70]],
  [71,"Mega Victreebel","gp",10279,[80,125,85,135,95,70]],
  [121,"Mega Starmie","ws",10280,[60,100,105,130,105,120]],
  [149,"Mega Dragonite","ay",10281,[91,124,115,145,125,100]],
  [154,"Mega Meganium","gz",10282,[80,92,115,143,115,80]],
  [160,"Mega Feraligatr","wa",10283,[85,160,125,89,93,78]],
  [227,"Mega Skarmory","ty",10284,[65,140,110,40,100,110]],
  [358,"Mega Chimecho","st",10306,[75,50,110,135,120,65]],
  [359,"Mega Absol Z","kh",10307,[65,154,60,75,60,151]],
  [398,"Mega Staraptor","cy",10308,[85,140,100,60,90,110]],
  [445,"Mega Garchomp Z","a",10309,[108,130,85,141,85,151]],
  [448,"Mega Lucario Z","ct",10310,[70,100,70,164,70,151]],
  [478,"Mega Froslass","ih",10285,[70,80,70,140,100,120]],
  [485,"Mega Heatran","ft",10311,[91,120,106,175,141,67]],
  [491,"Mega Darkrai","k",10312,[70,120,130,165,130,85]],
  [500,"Mega Emboar","fc",10286,[110,148,75,110,110,75]],
  [530,"Mega Excadrill","dt",10287,[110,165,100,65,65,103]],
  [545,"Mega Scolipede","bp",10288,[60,140,149,75,99,62]],
  [560,"Mega Scrafty","kc",10289,[65,130,135,55,135,68]],
  [604,"Mega Eelektross","e",10290,[85,145,80,135,90,80]],
  [609,"Mega Chandelure","hf",10291,[60,75,110,175,110,90]],
  [623,"Mega Golurk","dh",10313,[89,159,105,70,105,55]],
  [652,"Mega Chesnaught","gc",10292,[88,137,172,74,115,44]],
  [655,"Mega Delphox","fs",10293,[75,69,72,159,125,134]],
  [658,"Mega Greninja","wk",10294,[72,125,77,133,81,142]],
  [668,"Mega Pyroar","fn",10295,[86,88,92,129,86,126]],
  [670,"Mega Floette","z",10296,[74,85,87,155,148,102]],
  [678,"Mega Meowstic ♂","s",10314,[74,48,76,143,101,124]],
  [678,"Mega Meowstic ♀","s",10326,[74,48,76,143,101,124]],
  [687,"Mega Malamar","ks",10297,[86,102,88,98,120,88]],
  [689,"Mega Barbaracle","rc",10298,[72,140,130,64,106,88]],
  [691,"Mega Dragalge","pa",10299,[65,85,105,132,163,44]],
  [701,"Mega Hawlucha","cy",10300,[78,137,100,74,93,118]],
  [718,"Mega Zygarde","ad",10301,[216,70,91,216,85,100]],
// v2.32: formas Primais (nao usam Mega Stone: Rubi para Groudon, Safira para Kyogre), no FIM da lista para nao deslocar os IDs salvos
  [383,"Primal Groudon","df",10077,[100,150,140,150,90,90]],
  [382,"Primal Kyogre","w",10078,[100,150,90,180,160,90]]];
const MEGA2_FIRST=SPECIAL_FIRST+SPECIAL_POKEMON_DATA.length,MEGA_LAST=MEGA2_FIRST+MEGAS2.length-1;
MEGAS2.forEach((m,i)=>{const d=MEGA2_FIRST+i;N.push(m[1]);TYP.push(m[2]);MEGA_BASE[d]=m[0];(MEGA_BY_BASE[m[0]]=MEGA_BY_BASE[m[0]]||[]).push(d);MEGA_API[d]=m[3]});
const ALL_MEGA_IDS=[];for(let d=MEGA_FIRST;d<SPECIAL_FIRST;d++)ALL_MEGA_IDS.push(d);for(let d=MEGA2_FIRST;d<=MEGA_LAST;d++)ALL_MEGA_IDS.push(d);
const isMega=d=>Number.isInteger(d)&&((d>=MEGA_FIRST&&d<SPECIAL_FIRST)||(d>=MEGA2_FIRST&&d<=MEGA_LAST));
const isSpecial=d=>Object.prototype.hasOwnProperty.call(SPECIAL_BASE,d);
const baseDex=d=>isMega(d)?MEGA_BASE[d]:isSpecial(d)?SPECIAL_BASE[d]:d;
const dexNum=d=>isSpecial(d)?`${SPECIAL_PREFIX[d]}${SPECIAL_BASE[d]}`:isMega(d)?("M"+MEGA_BASE[d]):d;

/* Duelos — cards, coleção, deck, adversários e regras do tabuleiro. Dados PokeAPI são embutidos pelo builder. */
const DUEL_BASE_STATS=[[45,49,49,65,65,45],[60,62,63,80,80,60],[80,82,83,100,100,80],[39,52,43,60,50,65],[58,64,58,80,65,80],[78,84,78,109,85,100],[44,48,65,50,64,43],[59,63,80,65,80,58],[79,83,100,85,105,78],[45,30,35,20,20,45],[50,20,55,25,25,30],[60,45,50,90,80,70],[40,35,30,20,20,50],[45,25,50,25,25,35],[65,90,40,45,80,75],[40,45,40,35,35,56],[63,60,55,50,50,71],[83,80,75,70,70,101],[30,56,35,25,35,72],[55,81,60,50,70,97],[40,60,30,31,31,70],[65,90,65,61,61,100],[35,60,44,40,54,55],[60,95,69,65,79,80],[35,55,40,50,50,90],[60,90,55,90,80,110],[50,75,85,20,30,40],[75,100,110,45,55,65],[55,47,52,40,40,41],[70,62,67,55,55,56],[90,92,87,75,85,76],[46,57,40,40,40,50],[61,72,57,55,55,65],[81,102,77,85,75,85],[70,45,48,60,65,35],[95,70,73,95,90,60],[38,41,40,50,65,65],[73,76,75,81,100,100],[115,45,20,45,25,20],[140,70,45,85,50,45],[40,45,35,30,40,55],[75,80,70,65,75,90],[45,50,55,75,65,30],[60,65,70,85,75,40],[75,80,85,110,90,50],[35,70,55,45,55,25],[60,95,80,60,80,30],[60,55,50,40,55,45],[70,65,60,90,75,90],[10,55,25,35,45,95],[35,100,50,50,70,120],[40,45,35,40,40,90],[65,70,60,65,65,115],[50,52,48,65,50,55],[80,82,78,95,80,85],[40,80,35,35,45,70],[65,105,60,60,70,95],[55,70,45,70,50,60],[90,110,80,100,80,95],[40,50,40,40,40,90],[65,65,65,50,50,90],[90,95,95,70,90,70],[25,20,15,105,55,90],[40,35,30,120,70,105],[55,50,45,135,95,120],[70,80,50,35,35,35],[80,100,70,50,60,45],[90,130,80,65,85,55],[50,75,35,70,30,40],[65,90,50,85,45,55],[80,105,65,100,70,70],[40,40,35,50,100,70],[80,70,65,80,120,100],[40,80,100,30,30,20],[55,95,115,45,45,35],[80,120,130,55,65,45],[50,85,55,65,65,90],[65,100,70,80,80,105],[90,65,65,40,40,15],[95,75,110,100,80,30],[25,35,70,95,55,45],[50,60,95,120,70,70],[52,90,55,58,62,60],[35,85,45,35,35,75],[60,110,70,60,60,110],[65,45,55,45,70,45],[90,70,80,70,95,70],[80,80,50,40,50,25],[105,105,75,65,100,50],[30,65,100,45,25,40],[50,95,180,85,45,70],[30,35,30,100,35,80],[45,50,45,115,55,95],[60,65,60,130,75,110],[35,45,160,30,45,70],[60,48,45,43,90,42],[85,73,70,73,115,67],[30,105,90,25,25,50],[55,130,115,50,50,75],[40,30,50,55,55,100],[60,50,70,80,80,150],[60,40,80,60,45,40],[95,95,85,125,75,55],[50,50,95,40,50,35],[60,80,110,50,80,45],[50,120,53,35,110,87],[50,105,79,35,110,76],[90,55,75,60,75,30],[40,65,95,60,45,35],[65,90,120,85,70,60],[80,85,95,30,30,25],[105,130,120,45,45,40],[250,5,5,35,105,50],[65,55,115,100,40,60],[105,95,80,40,80,90],[30,40,70,70,25,60],[55,65,95,95,45,85],[45,67,60,35,50,63],[80,92,65,65,80,68],[30,45,55,70,55,85],[60,75,85,100,85,115],[40,45,65,100,120,90],[70,110,80,55,80,105],[65,50,35,115,95,95],[65,83,57,95,85,105],[65,95,57,100,85,93],[65,125,100,55,70,85],[75,100,95,40,70,110],[20,10,55,15,20,80],[95,125,79,60,100,81],[130,85,80,85,95,60],[48,48,48,48,48,48],[55,55,50,45,65,55],[130,65,60,110,95,65],[65,65,60,110,95,130],[65,130,60,95,110,65],[65,60,70,85,75,40],[35,40,100,90,55,35],[70,60,125,115,70,55],[30,80,90,55,45,55],[60,115,105,65,70,80],[80,105,65,60,75,130],[160,110,65,65,110,30],[90,85,100,95,125,85],[90,90,85,125,90,100],[90,100,90,125,85,90],[41,64,45,50,50,50],[61,84,65,70,70,70],[91,134,95,100,100,80],[106,110,90,154,90,130],[100,100,100,100,100,100],[45,49,65,49,65,45],[60,62,80,63,80,60],[80,82,100,83,100,80],[39,52,43,60,50,65],[58,64,58,80,65,80],[78,84,78,109,85,100],[50,65,64,44,48,43],[65,80,80,59,63,58],[85,105,100,79,83,78],[35,46,34,35,45,20],[85,76,64,45,55,90],[60,30,30,36,56,50],[100,50,50,86,96,70],[40,20,30,40,80,55],[55,35,50,55,110,85],[40,60,40,40,40,30],[70,90,70,60,70,40],[85,90,80,70,80,130],[75,38,38,56,56,67],[125,58,58,76,76,67],[20,40,15,35,35,60],[50,25,28,45,55,15],[90,30,15,40,20,15],[35,20,65,40,65,20],[55,40,85,80,105,40],[40,50,45,70,45,70],[65,75,70,95,70,95],[55,40,40,65,45,35],[70,55,55,80,60,45],[90,75,85,115,90,55],[75,80,95,90,100,50],[70,20,50,20,50,40],[100,50,80,60,80,50],[70,100,115,30,65,30],[90,75,75,90,100,70],[35,35,40,35,55,50],[55,45,50,45,65,80],[75,55,70,55,95,110],[55,70,55,40,55,85],[30,30,30,30,30,30],[75,75,55,105,85,30],[65,65,45,75,45,95],[55,45,45,25,25,15],[95,85,85,65,65,35],[65,65,60,130,95,110],[95,65,110,60,130,65],[60,85,42,85,42,91],[95,75,80,100,110,30],[60,60,60,85,85,85],[48,72,48,72,48,48],[190,33,58,33,58,33],[70,80,65,90,65,85],[50,65,90,35,35,15],[75,90,140,60,60,40],[100,70,70,65,65,45],[65,75,105,35,65,85],[75,85,200,55,65,30],[60,80,50,40,40,30],[90,120,75,60,60,45],[65,95,85,55,55,85],[70,130,100,55,80,65],[20,10,230,10,230,5],[80,125,75,40,95,85],[55,95,55,35,75,115],[60,80,50,50,50,40],[90,130,75,75,75,55],[40,40,40,70,40,20],[60,50,120,90,80,30],[50,50,40,30,30,50],[100,100,80,60,60,50],[65,55,95,65,95,35],[35,65,35,65,35,65],[75,105,75,105,75,45],[45,55,45,65,45,75],[85,40,70,80,140,70],[65,80,140,40,70,70],[45,60,30,80,50,65],[75,90,50,110,80,95],[75,95,95,95,95,85],[90,60,60,40,40,40],[90,120,120,60,60,50],[85,80,90,105,95,60],[73,95,62,85,65,85],[55,20,35,20,45,75],[35,35,35,35,35,35],[50,95,95,35,110,70],[45,30,15,85,65,65],[45,63,37,65,55,95],[45,75,37,70,55,83],[95,80,105,40,70,100],[255,10,10,75,135,55],[90,85,75,115,100,115],[115,115,85,90,75,100],[100,75,115,90,115,85],[50,64,50,45,50,41],[70,84,70,65,70,51],[100,134,110,95,100,61],[106,90,130,90,154,110],[106,130,90,110,154,90],[100,100,100,100,100,100],[40,45,35,65,55,70],[50,65,45,85,65,95],[70,85,65,105,85,120],[45,60,40,70,50,45],[60,85,60,85,60,55],[80,120,70,110,70,80],[50,70,50,50,50,40],[70,85,70,60,70,50],[100,110,90,85,90,60],[35,55,35,30,30,35],[70,90,70,60,60,70],[38,30,41,30,41,60],[78,70,61,50,61,100],[45,45,35,20,30,20],[50,35,55,25,25,15],[60,70,50,100,50,65],[50,35,55,25,25,15],[60,50,70,50,90,65],[40,30,30,40,50,30],[60,50,50,60,70,50],[80,70,70,90,100,70],[40,40,50,30,30,30],[70,70,40,60,40,60],[90,100,60,90,60,80],[40,55,30,30,30,85],[60,85,60,75,50,125],[40,30,30,55,30,85],[60,50,100,95,70,65],[28,25,25,45,35,40],[38,35,35,65,55,50],[68,65,65,125,115,80],[40,30,32,50,52,65],[70,60,62,100,82,80],[60,40,60,40,60,35],[60,130,80,60,60,70],[60,60,60,35,35,30],[80,80,80,55,55,90],[150,160,100,95,65,100],[31,45,90,30,30,40],[61,90,45,50,50,160],[1,90,45,30,30,40],[64,51,23,51,23,28],[84,71,43,71,43,48],[104,91,63,91,73,68],[72,60,30,20,30,25],[144,120,60,40,60,50],[50,20,40,20,40,20],[30,45,135,45,90,30],[50,45,45,35,35,50],[70,65,65,55,55,90],[50,75,75,65,65,50],[50,85,85,55,55,50],[50,70,100,40,40,30],[60,90,140,50,50,40],[70,110,180,60,60,50],[30,40,55,40,55,60],[60,60,75,60,75,80],[40,45,40,65,40,65],[70,75,60,105,60,105],[60,50,40,85,75,95],[60,40,50,75,85,95],[65,73,75,47,85,85],[65,47,75,73,85,85],[50,60,45,100,80,65],[70,43,53,43,53,40],[100,73,83,73,83,55],[45,90,20,65,20,65],[70,120,40,95,40,95],[130,70,35,70,35,60],[170,90,45,90,45,60],[60,60,40,65,45,35],[70,100,70,105,75,40],[70,85,140,85,70,20],[60,25,35,70,80,60],[80,45,65,90,110,80],[60,60,60,60,60,60],[45,100,45,45,45,10],[50,70,50,50,50,70],[80,100,80,80,80,100],[50,85,40,85,40,35],[70,115,60,115,60,55],[45,40,60,40,75,50],[75,70,90,70,105,80],[73,115,60,60,60,90],[73,100,60,100,60,65],[90,55,65,95,85,70],[90,95,85,55,65,70],[50,48,43,46,41,60],[110,78,73,76,71,60],[43,80,65,50,35,35],[63,120,85,90,55,55],[40,40,55,40,70,55],[60,70,105,70,120,75],[66,41,77,61,87,23],[86,81,97,81,107,43],[45,95,50,40,50,75],[75,125,100,70,80,45],[20,15,20,10,55,80],[95,60,79,100,125,81],[70,70,70,70,70,70],[60,90,70,60,120,40],[44,75,35,63,33,45],[64,115,65,83,63,65],[20,40,90,30,90,25],[40,70,130,60,130,25],[99,68,83,72,87,51],[75,50,80,95,90,65],[65,130,60,75,60,75],[95,23,48,23,48,23],[50,50,50,50,50,50],[80,80,80,80,80,80],[70,40,50,55,50,25],[90,60,70,75,70,45],[110,80,90,95,90,65],[35,64,85,74,55,32],[55,104,105,94,75,52],[55,84,105,114,75,52],[100,90,130,45,65,55],[43,30,55,40,65,97],[45,75,60,40,30,50],[65,95,100,60,50,50],[95,135,80,110,80,100],[40,55,80,35,60,30],[60,75,100,55,80,50],[80,135,130,95,90,70],[80,100,200,50,100,50],[80,50,100,100,200,50],[80,75,150,75,150,50],[80,80,90,110,130,110],[80,90,80,130,110,110],[100,100,90,150,140,90],[100,150,140,100,90,90],[105,150,90,150,90,95],[100,100,100,100,100,100],[50,150,50,150,50,150],[55,68,64,45,55,31],[75,89,85,55,65,36],[95,109,105,75,85,56],[44,58,44,58,44,61],[64,78,52,78,52,81],[76,104,71,104,71,108],[53,51,53,61,56,40],[64,66,68,81,76,50],[84,86,88,111,101,60],[40,55,30,30,30,60],[55,75,50,40,40,80],[85,120,70,50,60,100],[59,45,40,35,40,31],[79,85,60,55,60,71],[37,25,41,25,41,25],[77,85,51,55,51,65],[45,65,34,40,34,45],[60,85,49,60,49,60],[80,120,79,95,79,70],[40,30,35,50,70,55],[60,70,65,125,105,90],[67,125,40,30,30,58],[97,165,60,65,50,58],[30,42,118,42,88,30],[60,52,168,47,138,30],[40,29,45,29,45,36],[60,59,85,79,105,36],[70,94,50,94,50,66],[30,30,42,30,42,70],[70,80,102,80,102,40],[60,45,70,45,90,95],[55,65,35,60,30,85],[85,105,55,85,50,115],[45,35,45,62,53,35],[70,60,70,87,78,85],[76,48,48,57,62,34],[111,83,68,92,82,39],[75,100,66,60,66,115],[90,50,34,60,44,70],[150,80,44,90,54,80],[55,66,44,44,56,85],[65,76,84,54,96,105],[60,60,60,105,105,105],[100,125,52,105,52,71],[49,55,42,42,37,85],[71,82,64,64,59,112],[45,30,50,65,50,45],[63,63,47,41,41,74],[103,93,67,71,61,84],[57,24,86,24,86,23],[67,89,116,79,116,33],[50,80,95,10,45,10],[20,25,45,70,90,60],[100,5,5,15,65,30],[76,65,45,92,42,91],[50,92,108,92,108,35],[58,70,45,40,45,42],[68,90,65,50,55,82],[108,130,95,80,85,102],[135,85,40,40,85,5],[40,70,40,35,40,60],[70,110,70,115,70,90],[68,72,78,38,42,32],[108,112,118,68,72,47],[40,50,90,30,55,65],[70,90,110,60,75,95],[48,61,40,61,40,50],[83,106,65,86,65,85],[74,100,72,90,72,46],[49,49,56,49,61,66],[69,69,76,69,86,91],[45,20,50,60,120,50],[60,62,50,62,60,40],[90,92,75,92,85,60],[70,120,65,45,85,125],[70,70,115,130,90,60],[110,85,95,80,95,50],[115,140,130,55,55,40],[100,100,125,110,50,50],[75,123,67,95,85,95],[75,95,67,125,95,83],[85,50,95,120,115,80],[86,76,86,116,56,95],[65,110,130,60,65,95],[65,60,110,130,95,65],[75,95,125,45,75,95],[110,130,80,70,60,80],[85,80,70,135,75,90],[68,125,65,65,115,80],[60,55,145,75,150,40],[45,100,135,65,135,45],[70,80,70,80,70,110],[50,50,77,95,77,91],[75,75,130,75,130,95],[80,105,105,105,105,80],[75,125,70,125,70,115],[100,120,120,150,100,90],[90,120,100,150,120,100],[91,90,106,130,106,77],[110,160,110,80,110,100],[150,100,120,100,120,90],[120,70,110,75,120,85],[80,80,80,80,80,80],[100,100,100,100,100,100],[70,90,90,135,90,125],[100,100,100,100,100,100],[120,120,120,120,120,120],[100,100,100,100,100,100],[45,45,55,45,55,63],[60,60,75,60,75,83],[75,75,95,75,95,113],[65,63,45,45,45,45],[90,93,55,70,55,55],[110,123,65,100,65,65],[55,55,45,63,45,45],[75,75,60,83,60,60],[95,100,85,108,70,70],[45,55,39,35,39,42],[60,85,69,60,69,77],[45,60,45,25,45,55],[65,80,65,35,65,60],[85,110,90,45,90,80],[41,50,37,50,37,66],[64,88,50,88,50,106],[50,53,48,53,48,64],[75,98,63,98,63,101],[50,53,48,53,48,64],[75,98,63,98,63,101],[50,53,48,53,48,64],[75,98,63,98,63,101],[76,25,45,67,55,24],[116,55,85,107,95,29],[50,55,50,36,30,43],[62,77,62,50,42,65],[80,115,80,65,55,93],[45,60,32,50,32,76],[75,100,63,80,63,116],[55,75,85,25,25,15],[70,105,105,50,40,20],[85,135,130,60,80,25],[65,45,43,55,43,72],[67,57,55,77,55,114],[60,85,40,30,45,68],[110,135,60,50,65,88],[103,60,86,60,86,50],[75,80,55,25,35,35],[85,105,85,40,50,40],[105,140,95,55,65,45],[50,50,40,50,40,64],[75,65,55,65,55,69],[105,95,75,85,75,74],[120,100,85,30,85,45],[75,125,75,30,75,85],[45,53,70,40,60,42],[55,63,90,50,80,42],[75,103,80,70,80,92],[30,45,59,30,39,57],[40,55,99,40,79,47],[60,100,89,55,69,112],[40,27,60,37,50,66],[60,67,85,77,75,116],[45,35,50,70,50,30],[70,60,75,110,75,90],[70,92,65,80,55,98],[50,72,35,35,35,65],[60,82,45,45,45,74],[95,117,80,65,70,92],[70,90,45,15,45,50],[105,140,55,30,55,95],[75,86,67,106,67,60],[50,65,85,35,35,55],[70,105,125,65,75,45],[50,75,70,35,70,48],[65,90,115,45,115,58],[72,58,80,103,80,97],[38,30,85,55,65,30],[58,50,145,95,105,30],[54,78,103,53,45,22],[74,108,133,83,65,32],[55,112,45,74,45,70],[75,140,65,112,65,110],[50,50,62,40,62,65],[80,95,82,60,82,75],[40,65,40,80,40,65],[60,105,60,120,60,105],[55,50,40,40,40,75],[75,95,60,65,60,115],[45,30,50,55,65,45],[60,45,70,75,85,55],[70,55,95,95,110,65],[45,30,40,105,50,20],[65,40,50,125,60,30],[110,65,75,125,85,30],[62,44,50,44,50,55],[75,87,63,87,63,98],[36,50,50,65,60,44],[51,65,65,80,75,59],[71,95,85,110,95,79],[60,60,50,40,50,75],[80,100,70,60,70,95],[55,75,60,75,60,103],[50,75,45,40,45,60],[70,135,105,60,105,20],[69,55,45,55,55,15],[114,85,70,85,80,30],[55,40,50,65,85,40],[100,60,70,85,105,60],[165,75,80,40,45,65],[50,47,50,57,50,65],[70,77,60,97,60,108],[44,50,91,24,86,10],[74,94,131,54,116,20],[40,55,70,45,60,30],[60,80,95,70,85,50],[60,100,115,70,85,90],[35,55,40,45,40,60],[65,85,70,75,70,40],[85,115,80,105,80,50],[55,55,55,85,55,30],[75,75,75,125,95,40],[50,30,55,65,55,20],[60,40,60,95,60,55],[60,55,90,145,90,80],[46,87,60,30,40,57],[66,117,70,40,50,67],[76,147,90,60,70,97],[55,70,40,60,40,40],[95,130,80,70,80,50],[80,50,50,95,135,105],[50,40,85,40,65,25],[80,70,40,100,60,145],[109,66,84,81,99,32],[45,85,50,55,50,65],[65,125,60,95,60,105],[77,120,90,60,90,48],[59,74,50,35,50,35],[89,124,80,55,80,55],[45,85,70,40,40,60],[65,125,100,60,70,70],[95,110,95,40,95,55],[70,83,50,37,50,60],[100,123,75,57,75,80],[70,55,75,45,65,60],[110,65,105,55,95,80],[85,97,66,105,66,65],[58,109,112,48,48,109],[52,65,50,45,50,38],[72,85,70,65,70,58],[92,105,90,125,90,98],[55,85,55,50,55,60],[85,60,65,135,105,100],[91,90,129,90,72,108],[91,129,90,72,90,108],[91,90,72,90,129,108],[79,115,70,125,80,111],[79,115,70,125,80,111],[100,120,100,150,120,90],[100,150,120,120,100,90],[89,125,90,115,80,101],[125,130,90,130,90,95],[91,72,90,129,90,108],[100,77,77,128,128,90],[71,120,95,120,95,99],[56,61,65,48,45,38],[61,78,95,56,58,57],[88,107,122,74,75,64],[40,45,40,62,60,60],[59,59,58,90,70,73],[75,69,72,114,100,104],[41,56,40,62,44,71],[54,63,52,83,56,97],[72,95,67,103,71,122],[38,36,38,32,36,57],[85,56,77,50,77,78],[45,50,43,40,38,62],[62,73,55,56,52,84],[78,81,71,74,69,126],[38,35,40,27,25,35],[45,22,60,27,30,29],[80,52,50,90,50,89],[62,50,58,73,54,72],[86,68,72,109,66,106],[44,38,39,61,79,42],[54,45,47,75,98,52],[78,65,68,112,154,75],[66,65,48,62,57,52],[123,100,62,97,81,68],[67,82,62,46,48,43],[95,124,78,69,71,58],[75,80,60,65,90,102],[62,48,54,63,60,68],[74,48,76,83,81,104],[45,80,100,35,37,28],[59,110,150,45,49,35],[60,50,140,50,140,60],[78,52,60,63,65,23],[101,72,72,99,89,29],[62,48,66,59,57,49],[82,80,86,85,75,72],[53,54,53,37,46,45],[86,92,88,68,75,73],[42,52,67,39,56,50],[72,105,115,54,86,68],[50,60,60,60,60,30],[65,75,90,97,123,44],[50,53,62,58,63,44],[71,73,88,120,89,59],[44,38,33,61,43,70],[62,55,52,109,94,109],[58,89,77,45,45,48],[82,121,119,69,59,71],[77,59,50,67,63,46],[123,77,72,99,92,58],[95,65,65,110,130,60],[78,92,75,74,63,118],[67,58,57,81,67,101],[50,50,150,50,150,50],[45,50,35,55,75,40],[68,75,53,83,113,60],[90,100,70,110,150,80],[57,80,91,80,87,75],[43,70,48,50,60,38],[85,110,76,65,82,56],[49,66,70,44,55,51],[65,90,122,58,75,84],[55,69,85,32,35,28],[95,117,184,44,46,28],[40,30,35,45,40,55],[85,70,80,97,80,123],[126,131,95,131,98,99],[126,131,95,131,98,99],[108,100,121,81,95,95],[50,100,150,100,150,50],[80,110,60,150,130,70],[80,110,120,130,90,70]];
// Status-base próprios das formas Mega, alinhados à ordem HP/ATK/DEF/SpA/SpD/VEL. Fonte: PokéAPI.
const DUEL_MEGA_STATS={"722":[80,100,123,122,120,80],"723":[78,130,111,130,85,100],"724":[78,104,78,159,115,100],"725":[79,103,120,135,115,78],"726":[65,150,40,15,80,145],"727":[83,80,80,135,80,121],"728":[55,50,65,175,105,150],"729":[95,75,180,130,80,30],"730":[60,65,80,170,95,130],"731":[105,125,100,60,100,100],"732":[65,155,120,65,90,105],"733":[95,155,109,70,130,81],"734":[80,135,85,70,95,150],"735":[106,190,100,154,100,130],"736":[106,150,70,194,120,140],"737":[90,95,105,165,110,45],"738":[75,125,230,55,95,30],"739":[70,150,140,65,100,75],"740":[80,185,115,40,105,75],"741":[75,90,90,140,90,115],"742":[100,164,150,95,120,71],"743":[70,110,75,145,85,145],"744":[80,160,80,130,80,100],"745":[100,150,110,95,110,70],"746":[68,85,65,165,135,100],"747":[50,85,125,85,115,20],"748":[50,105,125,55,95,50],"749":[70,140,230,60,80,50],"750":[60,100,85,80,85,100],"751":[70,75,80,135,80,135],"752":[70,140,70,110,65,105],"753":[70,120,100,145,105,20],"754":[75,110,110,110,105,80],"755":[64,165,75,93,83,75],"756":[65,150,60,115,60,115],"757":[80,120,80,120,80,100],"758":[95,145,130,120,90,120],"759":[80,145,150,105,110,110],"760":[80,100,120,140,150,110],"761":[80,130,100,160,120,110],"762":[105,180,100,180,100,115],"763":[65,136,94,54,96,135],"764":[108,170,115,120,95,92],"765":[70,145,88,140,70,112],"766":[90,132,105,132,105,30],"767":[68,165,95,65,115,110],"768":[103,60,126,80,126,50],"769":[50,160,110,160,110,110]};
MEGAS2.forEach((m,i)=>{DUEL_MEGA_STATS[MEGA2_FIRST+i]=m[4]}); // v2.31
const DUEL_TYPE_REL={"n":{"double":[],"half":["r","t"],"none":["h"]},"f":{"double":["b","g","i","t"],"half":["a","f","r","w"],"none":[]},"w":{"double":["d","f","r"],"half":["a","g","w"],"none":[]},"g":{"double":["d","r","w"],"half":["a","b","f","g","p","t","y"],"none":[]},"e":{"double":["w","y"],"half":["a","e","g"],"none":["d"]},"i":{"double":["a","d","g","y"],"half":["f","i","t","w"],"none":[]},"c":{"double":["i","k","n","r","t"],"half":["b","p","s","y","z"],"none":["h"]},"p":{"double":["g","z"],"half":["d","h","p","r"],"none":["t"]},"d":{"double":["e","f","p","r","t"],"half":["b","g"],"none":["y"]},"y":{"double":["b","c","g"],"half":["e","r","t"],"none":[]},"s":{"double":["c","p"],"half":["s","t"],"none":["k"]},"b":{"double":["g","k","s"],"half":["c","f","h","p","t","y","z"],"none":[]},"r":{"double":["b","f","i","y"],"half":["c","d","t"],"none":[]},"h":{"double":["h","s"],"half":["k"],"none":["n"]},"a":{"double":["a"],"half":["t"],"none":["z"]},"k":{"double":["h","s"],"half":["c","k","z"],"none":[]},"t":{"double":["i","r","z"],"half":["e","f","t","w"],"none":[]},"z":{"double":["a","c","k"],"half":["f","p","t"],"none":[]}};
const DUEL_STAT_NAMES=["HP","Ataque","Defesa","Ataque Esp.","Defesa Esp.","Velocidade"];
const DUEL_STAT_SHORT=["HP","ATK","DEF","SpA","SpD","VEL"];
const DUEL_TYPE_BONUS=1;
const DUEL_REGIONS=[
  {id:"kanto",name:"Kanto",range:"#1–151",maxDex:151,note:"Elenco de referência de Red/Blue e FireRed/LeafGreen.",gyms:[["Brock","r","Pedra"],["Misty","w","Cascata"],["Lt. Surge","e","Trovão"],["Erika","g","Arco-Íris"],["Koga","p","Alma"],["Sabrina","s","Pântano"],["Blaine","f","Vulcão"],["Giovanni","d","Terra"]],elite:[["Lorelei","i"],["Bruno","c"],["Agatha","h"],["Lance","a"]],champion:["Blue","*"]},
  {id:"johto",name:"Johto",range:"#152–251",maxDex:251,note:"Elenco de Gold/Silver/Crystal e HeartGold/SoulSilver.",gyms:[["Falkner","y","Zephyr"],["Bugsy","b","Hive"],["Whitney","n","Plain"],["Morty","h","Fog"],["Chuck","c","Storm"],["Jasmine","t","Mineral"],["Pryce","i","Glacier"],["Clair","a","Rising"]],elite:[["Will","s"],["Koga","p"],["Bruno","c"],["Karen","k"]],champion:["Lance","a"]},
  {id:"hoenn",name:"Hoenn",range:"#252–386",maxDex:386,note:"Elenco de Ruby/Sapphire; as variantes Emerald não estão simuladas.",gyms:[["Roxanne","r","Stone"],["Brawly","c","Knuckle"],["Wattson","e","Dynamo"],["Flannery","f","Heat"],["Norman","n","Balance"],["Winona","y","Feather"],["Tate & Liza","s","Mind"],["Wallace","w","Rain"]],elite:[["Sidney","k"],["Phoebe","h"],["Glacia","i"],["Drake","a"]],champion:["Steven","t"]},
  {id:"sinnoh",name:"Sinnoh",range:"#387–493",maxDex:493,note:"Ordem de Diamond/Pearl; em Platinum, Fantina é a 3ª líder.",gyms:[["Roark","r","Coal"],["Gardenia","g","Forest"],["Maylene","c","Cobble"],["Crasher Wake","w","Fen"],["Fantina","h","Relic"],["Byron","t","Mine"],["Candice","i","Icicle"],["Volkner","e","Beacon"]],elite:[["Aaron","b"],["Bertha","d"],["Flint","f"],["Lucian","s"]],champion:["Cynthia","*"]},
  {id:"unova",name:"Unova",range:"#494–649",maxDex:649,note:"Elenco de Black/White: Cilan como líder inicial e Drayden como 8º líder; variações de versão não simuladas.",gyms:[["Cilan","g","Trio"],["Lenora","n","Basic"],["Burgh","b","Insect"],["Elesa","e","Bolt"],["Clay","d","Quake"],["Skyla","y","Jet"],["Brycen","i","Freeze"],["Drayden","a","Legend"]],elite:[["Shauntal","h"],["Grimsley","k"],["Caitlin","s"],["Marshal","c"]],champion:["Alder","*"]},
  {id:"kalos",name:"Kalos",range:"#650–721",maxDex:721,note:"Elenco de X/Y.",gyms:[["Viola","b","Bug"],["Grant","r","Cliff"],["Korrina","c","Rumble"],["Ramos","g","Plant"],["Clemont","e","Voltage"],["Valerie","z","Fairy"],["Olympia","s","Psychic"],["Wulfric","i","Iceberg"]],elite:[["Malva","f"],["Wikstrom","t"],["Drasna","a"],["Siebold","w"]],champion:["Diantha","*"]}
];
const DUEL_BADGE_FIRST={kanto:1,johto:9,hoenn:17,sinnoh:25,unova:33,kalos:41};
function duelBadgeId(opp){const first=DUEL_BADGE_FIRST[opp&&opp.region&&opp.region.id];return first&&opp.group==="Ginásio"?first+(Number(opp.stage)||1)-1:null}
function duelBadgeHtml(opp,label){const id=duelBadgeId(opp);return id?`<span class="duel-badge-label"><img class="duel-badge-sprite" src="assets/pokeapi-badges/${id}.png" alt="Insígnia ${duelEscape(label||opp.badge||"")}" loading="lazy"><span>${duelEscape(label||opp.badge||"")}</span></span>`:duelEscape(label||"")}
function duelBuildOpponents(){
  const all=[];
  DUEL_REGIONS.forEach((r,ri)=>{
    r.gyms.forEach((g,i)=>all.push({id:`${r.id}-g${i+1}`,region:r,regionIndex:ri,name:g[0],type:g[1],badge:g[2],group:"Ginásio",stage:i+1,localIndex:i}));
    r.elite.forEach((e,i)=>all.push({id:`${r.id}-e${i+1}`,region:r,regionIndex:ri,name:e[0],type:e[1],group:"Elite Four",stage:9+i,localIndex:8+i}));
    all.push({id:`${r.id}-champion`,region:r,regionIndex:ri,name:r.champion[0],type:r.champion[1],group:"Champion",stage:13,localIndex:12});
  });
  return all;
}
const DUEL_OPPONENTS=duelBuildOpponents();
let DUEL_SELECTED=-1;
let DUEL_AI_TIMER=0;
function duelEscape(s){return String(s??"").replace(/[&<>\"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]))}
function duelTypeCodes(d){return String(TYP[(Number(d)||1)-1]||"n").split("")}
function duelTypesEffective(attackDex,defendDex){
  const defenders=duelTypeCodes(defendDex);
  return duelTypeCodes(attackDex).some(at=>{
    const rel=DUEL_TYPE_REL[at];if(!rel)return false;
    let mult=1;
    for(const dt of defenders){if(rel.none.includes(dt)){mult=0;break}if(rel.double.includes(dt))mult*=2;else if(rel.half.includes(dt))mult*=.5}
    return mult>1;
  });
}
function duelCardStats(d){
  const id=Number(d)||1;
  if(isMega(id))return DUEL_MEGA_STATS[id]||DUEL_BASE_STATS[(MEGA_BASE[id]||1)-1]||[45,45,45,45,45,45];
  const base=baseDex(id),idx=base-1;
  return DUEL_BASE_STATS[idx]||[45,45,45,45,45,45];
}
function duelTriadValue(raw){const n=Math.max(1,Math.min(255,Number(raw)||1));if(n<=34)return 1;if(n<=54)return 2;if(n<=74)return 3;if(n<=94)return 4;if(n<=104)return 5;if(n<=114)return 6;if(n<=124)return 7;if(n<=154)return 8;if(n<=184)return 9;return 10}
function duelSpeciesSides(d){
  const stats=duelCardStats(d).map((v,i)=>({v:Number(v)||1,i}));
  // Seed by species so every card copy (including opponent cards) gets the same four stats and positions.
  let seed=(Number(d)>>>0)^0x9e3779b9;
  seed=Math.imul(seed^(seed>>>16),0x21f0aaad);seed=Math.imul(seed^(seed>>>15),0x735a2d97);seed=(seed^(seed>>>15))>>>0;
  const random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296};
  for(let i=stats.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[stats[i],stats[j]]=[stats[j],stats[i]]}
  return stats.slice(0,4).map(x=>({v:duelTriadValue(x.v),base:x.v,stat:x.i,label:DUEL_STAT_SHORT[x.i],full:DUEL_STAT_NAMES[x.i]}));
}
function duelCreateCard(d,id){
  return{id:String(id),d:Number(d),statScale:8,sides:duelSpeciesSides(d)};
}
function duelScaleCard(card){
  if(!card||!Number.isInteger(Number(card.d)))return false;
  const expected=duelSpeciesSides(Number(card.d)),old=Array.isArray(card.sides)?card.sides:[];
  const changed=card.statScale!==8||old.length!==4||expected.some((side,i)=>{const prior=old[i];return !prior||Number(prior.v)!==side.v||Number(prior.base)!==side.base||Number(prior.stat)!==side.stat||prior.label!==side.label||prior.full!==side.full});
  if(changed)card.sides=expected;
  card.statScale=8;return changed;
}
function grantDuelCard(mon){
  if(!mon||mon.t!=="mon"||!Number.isInteger(Number(mon.d))||Number(mon.d)<1)return null;
  S.duelCollection=Array.isArray(S.duelCollection)?S.duelCollection:[];
  S.duelDeck=Array.isArray(S.duelDeck)?S.duelDeck:[];
  S.duelNextId=Math.max(0,Math.floor(Number(S.duelNextId)||0));
  const d=Number(mon.d),key=String(d);
  if(!mon.duelCardsGiven||typeof mon.duelCardsGiven!=="object")mon.duelCardsGiven={};
  // v1.39: cada espécie tem no máximo uma carta na coleção
  const existing=S.duelCollection.find(c=>c&&Number(c.d)===d);
  if(mon.duelCardsGiven[key])return S.duelCollection.find(c=>c.id===mon.duelCardsGiven[key])||existing||null;
  if(existing){mon.duelCardsGiven[key]=existing.id;return existing}
  const id=`c${++S.duelNextId}`,card=duelCreateCard(d,id);
  S.duelCollection.push(card);mon.duelCardsGiven[key]=id;
  return card;
}
function grantDuelBlister(count){
  S.duelCollection=Array.isArray(S.duelCollection)?S.duelCollection:[];
  const maxId=S.duelCollection.reduce((m,c)=>Math.max(m,parseInt(String(c&&c.id||"").replace(/^c/,""),10)||0),0);
  S.duelNextId=Math.max(0,Math.floor(Number(S.duelNextId)||0),maxId);
  // v1.39: o blister só sorteia espécies que ainda não estão na coleção
  const owned=new Set(S.duelCollection.map(c=>Number(c&&c.d))),missing=[];
  for(let d=1;d<=POKEDEX_TOTAL;d++)if(!owned.has(d))missing.push(d);
  const qty=Math.min(missing.length,Math.max(0,Math.floor(Number(count)||0)));
  for(let i=0;i<qty;i++){
    const k=i+Math.floor(Math.random()*(missing.length-i));[missing[i],missing[k]]=[missing[k],missing[i]];
    S.duelCollection.push(duelCreateCard(missing[i],`c${++S.duelNextId}`));
  }
  return qty;
}
// v1.39: remove cartas repetidas (mantém a que estiver no deck) e corrige o deck
function duelDedupeCollection(){
  const deckSet=new Set(S.duelDeck.map(String)),keep=new Map();
  S.duelCollection.forEach(c=>{if(!c)return;const d=Number(c.d),prev=keep.get(d);if(!prev||(!deckSet.has(String(prev.id))&&deckSet.has(String(c.id))))keep.set(d,c)});
  if(keep.size===S.duelCollection.length)return false;
  const remap=new Map();S.duelCollection.forEach(c=>{if(c)remap.set(String(c.id),String(keep.get(Number(c.d)).id))});
  S.duelCollection=S.duelCollection.filter(c=>c&&keep.get(Number(c.d))===c);
  S.duelDeck=[...new Set(S.duelDeck.map(id=>remap.get(String(id))||String(id)))];
  return true;
}
function duelSeedCollection(){
  S.duelCollection=Array.isArray(S.duelCollection)?S.duelCollection:[];
  S.duelDeck=Array.isArray(S.duelDeck)?S.duelDeck:[];
  if(!adm()&&S.duelAdminMegaGranted){const removed=new Set(S.duelCollection.filter(c=>isMega(Number(c?.d))).map(c=>String(c.id)));S.duelCollection=S.duelCollection.filter(c=>!removed.has(String(c.id)));S.duelDeck=S.duelDeck.filter(id=>!removed.has(String(id)));delete S.duelAdminMegaGranted}
  S.duelWins=S.duelWins&&typeof S.duelWins==="object"?S.duelWins:{};
  S.duelBadges=S.duelBadges&&typeof S.duelBadges==="object"?S.duelBadges:{};
  S.triadCoins=Math.max(0,Math.floor(Number(S.triadCoins)||0));
  S.duelNextId=Math.max(S.duelNextId||0,...S.duelCollection.map(c=>parseInt(String(c.id||"").replace(/^c/,""),10)||0));
  S.duelNextStarter=S.duelNextStarter==="opponent"?"opponent":"player";
  S.duelCollection.forEach(duelScaleCard);
  if(duelDedupeCollection())saveNow();
  const seen=new WeakSet();
  const visit=x=>{if(!x||typeof x!=="object"||seen.has(x))return;seen.add(x);if(x.t==="mon"&&x.d)grantDuelCard(x);if(Array.isArray(x))x.forEach(visit);else Object.values(x).forEach(visit)};
  [S.party,S.box,S.ex,S.tr,S.br].forEach(visit);
  const valid=new Set(S.duelCollection.map(c=>String(c.id)));
  S.duelDeck=S.duelDeck.map(String).filter(id=>valid.has(id)).slice(0,20);
  const battle=S.duelCurrent;if(battle){if(battle.showPredictions===undefined)battle.showPredictions=S.duelPredictions!==false;(battle.playerHand||[]).forEach(duelScaleCard);(battle.opponentHand||[]).forEach(duelScaleCard);(battle.board||[]).forEach(x=>duelScaleCard(x&&x.card));if(battle.aiPending&&!DUEL_AI_TIMER)battle.aiPending=false}
}
function duelGrantAdminMegaCards(){
  if(!adm()||S.duelAdminMegaGranted)return 0;
  duelSeedCollection();const present=new Set(S.duelCollection.map(c=>Number(c.d)));let added=0;
  for(const d of ALL_MEGA_IDS)if(!present.has(d)){const id=`c${++S.duelNextId}`;S.duelCollection.push(duelCreateCard(d,id));present.add(d);added++}
  S.duelAdminMegaGranted=1;saveNow();if(added)toast(`Admin: ${added} cartas de Mega Pokémon adicionadas à coleção de Duelos.`);return added;
}
function duelCardHtml(card,opts={}){
  if(!card)return"";
  const hid=!!opts.hidden,d=Number(card.d),name=hid?"":duelEscape(N[d-1]||"Pokémon"),bonuses=opts.bonuses||[0,0,0,0],power=(card.sides||[]).reduce((sum,s)=>sum+(Number(s&&s.v)||0),0),rarity=typeof rarityOf==="function"?rarityOf(d):0;
  let sprite="";try{sprite=creatureSpriteUrl({t:"mon",d,s:0,fey:0})}catch(e){sprite=`assets/sprites/${baseDex(d)}.png`}
  const tags=duelTypeCodes(d).map(t=>`<span class="duel-type-block duel-type-${t}">${duelEscape(TNm[t]||String(t))}</span>`).join(""); // v1.69: badge de tipo em bloco CSS puro (sem imagem)
  const areas=["north","east","south","west"],faces=(card.sides||[]).map((s,i)=>{const bonus=bonuses[i]?DUEL_TYPE_BONUS:0,val=Math.min(10,(Number(s.v)||1)+bonus),shown=val===10?"A":String(val);return`<span class="duel-value duel-${areas[i]}" title="${hid?"":val+(bonus?` (inclui +${DUEL_TYPE_BONUS} de super efetividade)`:"")}"><b>${shown}</b></span>`}).join("");
  return`<div class="duel-card duel-rarity-${rarity}${opts.selected?" selected":""}${opts.board?" on-board":""}${hid?" duel-card-hidden":""}"${hid?" aria-hidden=\"true\"":""}><div class="duel-card-art"><div class="duel-card-pic"><img src="${duelEscape(sprite)}" alt="${name}" loading="lazy" onerror="this.style.opacity='.25'"></div></div><div class="duel-attribute-wheel" title="Atributos e PW"><div class="duel-wheel-values">${faces}</div><strong class="duel-wheel-pw">${power}</strong></div><div class="duel-type-tags">${tags}</div></div>`;
}
function duelShuffle(arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function duelFindOpponent(id){return DUEL_OPPONENTS.find(o=>o.id===id)}
function duelRegionUnlocked(idx){if(idx===0)return true;const prev=DUEL_REGIONS[idx-1];return(S.duelWins[`${prev.id}-champion`]||0)>0}
function duelOpponentUnlocked(opp){if(!duelRegionUnlocked(opp.regionIndex))return false;if(opp.localIndex===0)return true;const prev=DUEL_OPPONENTS.find(x=>x.region.id===opp.region.id&&x.localIndex===opp.localIndex-1);return !!prev&&(S.duelWins[prev.id]||0)>0}
function duelOpponentBstLimit(opp){const progress=opp.regionIndex*13+opp.localIndex,total=DUEL_OPPONENTS.length-1;return Math.min(720,Math.round(300+420*Math.pow(progress/total,.72)))}
function duelOpponentDeck(opp){
  const maxDex=MAX_DEX,limit=duelOpponentBstLimit(opp),candidates=[];
  for(let d=1;d<=maxDex;d++)if(opp.type==="*"||duelTypeCodes(d).includes(opp.type))candidates.push(d);
  const source=candidates.length?candidates:Array.from({length:maxDex},(_,i)=>i+1);
  const ranked=source.map(d=>({d,bst:duelCardStats(d).reduce((a,b)=>a+b,0)})).sort((a,b)=>a.bst-b.bst||a.d-b.d);
  const eligible=ranked.filter(x=>x.bst<=limit),pool=(eligible.length?eligible.slice(-Math.min(35,eligible.length)):ranked.slice(0,Math.min(5,ranked.length))).map(x=>x.d);
  const picks=[];while(picks.length<20){const cycle=duelShuffle(pool);picks.push(...cycle.slice(0,20-picks.length))}
  return picks.map((d,i)=>duelCreateCard(d,`o${i+1}`));
}
function duelCardCopy(card){return JSON.parse(JSON.stringify(card))}
function duelStart(opId){
  duelSeedCollection();const opp=duelFindOpponent(opId);
  if(!opp||!duelOpponentUnlocked(opp))return toast("Esse treinador ainda está bloqueado.");
  if(S.duelDeck.length!==20)return toast("Monte um deck com exatamente 20 cartas antes do duelo.");
  const playerDeck=S.duelDeck.map(id=>S.duelCollection.find(c=>String(c.id)===String(id))).filter(Boolean);
  if(playerDeck.length!==20)return toast("Seu deck precisa de 20 cartas válidas.");
  const starter=S.duelNextStarter==="opponent"?"opponent":"player";S.duelNextStarter=starter==="player"?"opponent":"player";
  const battle={oppId:opp.id,board:Array(9).fill(null),playerHand:duelShuffle(playerDeck.map(duelCardCopy)).slice(0,5),opponentHand:duelShuffle(duelOpponentDeck(opp)).slice(0,5),turn:starter,showPredictions:S.duelPredictions!==false,hard:S.duelHard===true,startedAt:Date.now(),finished:false,aiPending:false};
  S.duelCurrent=battle;DUEL_SELECTED=-1;if(starter==="opponent")duelScheduleAiTurn(battle);saveNow();renderDuels();
}
function duelAdjacent(index,dir){const row=Math.floor(index/3),col=index%3;if(dir===0)return row>0?index-3:-1;if(dir===1)return col<2?index+1:-1;if(dir===2)return row<2?index+3:-1;return col>0?index-1:-1}
function duelFaceValue(card,side,other){const s=card.sides[side];return(Number(s&&s.v)||0)+(duelTypesEffective(card.d,other.d)?DUEL_TYPE_BONUS:0)}
function duelCapturePredictions(board,index,owner,card){const out=[];for(let dir=0;dir<4;dir++){const ni=duelAdjacent(index,dir),target=ni>=0?board[ni]:null;if(!target||target.owner===owner)continue;const theirs=(dir+2)%4;if(duelFaceValue(card,dir,target.card)>duelFaceValue(target.card,theirs,card))out.push(ni)}return out}
function duelCapturePlaced(battle,index){const entry=battle.board[index],captures=duelCapturePredictions(battle.board,index,entry.owner,entry.card);captures.forEach(i=>battle.board[i].owner=entry.owner);return captures.length}
function duelScore(board){let player=0,opponent=0;board.forEach(c=>{if(c){if(c.owner==="player")player++;else opponent++}});return{player,opponent}}
function duelFinish(battle){
  if(!battle||battle.finished)return;
  battle.finished=true;const score=duelScore(battle.board),opp=duelFindOpponent(battle.oppId);let result=score.player>score.opponent?"win":score.player<score.opponent?"loss":"draw",reward=null;
  if(result==="win"&&opp){const wins=Number(S.duelWins[opp.id])||0,first=wins===0;S.duelWins[opp.id]=wins+1;const multiplier=(battle.showPredictions===false?3:2)*5*(battle.hard?1.5:1),coins=Math.round((first?100+opp.stage*25:35+opp.stage*9)*multiplier*DUEL_REWARD_MULT),triad=Math.round((first?14+opp.stage*2:5+Math.floor(opp.stage/2))*multiplier*DUEL_REWARD_MULT);S.co=(S.co||0)+coins;S.triadCoins=(S.triadCoins||0)+triad;if(first&&opp.badge)S.duelBadges[opp.id]=opp.badge;reward={first,coins,triad,badge:first?opp.badge:null,predictionsDisabled:battle.showPredictions===false,hard:!!battle.hard};}
  battle.result=result;battle.score=score;battle.reward=reward;DUEL_SELECTED=-1;renderHeader();saveNow();
}
function duelAiTurn(battle){
  if(!battle||battle.finished||!battle.opponentHand.length)return;
  const empty=battle.board.map((c,i)=>c? -1:i).filter(i=>i>=0);if(!empty.length)return;
  const opp=duelFindOpponent(battle.oppId),progress=opp?opp.regionIndex*13+opp.localIndex:0,total=Math.max(1,DUEL_OPPONENTS.length-1);
  /* A jogada impensada é comum nos primeiros adversários e quase desaparece no fim. */
  const randomChance=opp?Math.max(0.03,0.35-0.32*(progress/total)):0.35;
  if(Math.random()<randomChance){
    const ci=Math.floor(Math.random()*battle.opponentHand.length),pos=empty[Math.floor(Math.random()*empty.length)],card=battle.opponentHand.splice(ci,1)[0];
    battle.board[pos]={owner:"opponent",card};duelCapturePlaced(battle,pos);return;
  }
  let best=[];for(let ci=0;ci<battle.opponentHand.length;ci++)for(const pos of empty){const score=duelCapturePredictions(battle.board,pos,"opponent",battle.opponentHand[ci]).length;if(!best.length||score>best[0].score)best=[{ci,pos,score}];else if(score===best[0].score)best.push({ci,pos,score})}
  const move=best[Math.floor(Math.random()*best.length)],card=battle.opponentHand.splice(move.ci,1)[0];battle.board[move.pos]={owner:"opponent",card};duelCapturePlaced(battle,move.pos);
}
function duelSelectCard(i){const b=S.duelCurrent;if(!b||b.finished||b.turn!=="player"||b.aiPending||i<0||i>=b.playerHand.length)return;DUEL_SELECTED=DUEL_SELECTED===i?-1:i;renderDuels()}
function duelSetDifficulty(hard){S.duelHard=!!hard;saveNow();renderDuels()}
function duelDifficultyControl(current){
  const hard=S.duelHard===true,active=current?!!current.hard:hard;
  const text=current?`Nesta partida: <b>${active?"Difícil":"Normal"}</b>. A escolha vale a partir da próxima partida.`:hard?"Difícil: as cartas do adversário ficam borradas e a recompensa aumenta em 50%.":"Normal: você vê as cartas do adversário.";
  return`<div class="duel-prediction-control duel-prediction-highlight duel-difficulty-control"><span><b>Dificuldade</b><br><small>${text}</small></span><div class="duel-difficulty-toggle" role="group" aria-label="Dificuldade"><button class="b ${hard?"sec-b":""}" aria-pressed="${!hard}" onclick="duelSetDifficulty(false)">Normal</button><button class="b ${hard?"":"sec-b"}" aria-pressed="${hard}" onclick="duelSetDifficulty(true)">Difícil</button></div></div>`;
}
function duelTogglePredictions(){S.duelPredictions=S.duelPredictions===false;saveNow();renderDuels()}
function duelPlaceAt(pos){
  const b=S.duelCurrent;if(!b||b.finished||b.turn!=="player"||b.aiPending||!Array.isArray(b.board)||b.board[pos]||DUEL_SELECTED<0)return;
  const card=b.playerHand.splice(DUEL_SELECTED,1)[0];if(!card){DUEL_SELECTED=-1;return renderDuels()}
  b.board[pos]={owner:"player",card};duelCapturePlaced(b,pos);DUEL_SELECTED=-1;
  if(b.board.every(Boolean)){duelFinish(b);renderDuels();return}
  b.turn="opponent";duelScheduleAiTurn(b);saveNow();renderDuels();
}
function duelScheduleAiTurn(battle){
  if(!battle||battle.finished||DUEL_AI_TIMER)return;
  battle.turn="opponent";battle.aiPending=true;saveNow();
  DUEL_AI_TIMER=setTimeout(()=>{DUEL_AI_TIMER=0;if(S.duelCurrent!==battle||battle.finished)return;battle.aiPending=false;duelAiTurn(battle);if(battle.board.every(Boolean))duelFinish(battle);else battle.turn="player";saveNow();renderDuels()},1000);
  renderDuels();
}
function duelExitBattle(){S.duelCurrent=null;DUEL_SELECTED=-1;saveNow();renderDuels()}
function duelChangeView(view){if(!["opponents","deck","shop"].includes(view))return;S.duelView=view;save();renderDuels()}
function duelChangeRegion(id){if(DUEL_REGIONS.some(r=>r.id===id)){S.duelRegion=id;save();renderDuels()}}
function duelAddCard(id){
  duelSeedCollection();if(S.duelDeck.length>=20)return toast("O deck já tem 20 cartas.");if(S.duelDeck.includes(String(id)))return toast("Essa carta já está no deck.");if(!S.duelCollection.some(c=>String(c.id)===String(id)))return;
  const grid=document.querySelector(".duel-collection-grid"),scrollTop=grid?grid.scrollTop:0,scrollY=window.scrollY,search=document.querySelector(".duel-search")?.value||"",items=[...document.querySelectorAll(".duel-collection-item")],itemIndex=items.findIndex(el=>el.dataset.cardId===String(id));
  S.duelDeck.push(String(id));saveNow();renderDuels();
  requestAnimationFrame(()=>{const nextGrid=document.querySelector(".duel-collection-grid"),input=document.querySelector(".duel-search");if(input&&search){input.value=search;duelFilterCards(search)}if(nextGrid)nextGrid.scrollTop=scrollTop;const sameItem=document.querySelector(`.duel-collection-item[data-card-id="${CSS.escape(String(id))}"]`);if(sameItem)sameItem.focus({preventScroll:true});window.scrollTo({top:scrollY,behavior:"instant"})});
}
function duelRemoveCard(i){if(i<0||i>=S.duelDeck.length)return;S.duelDeck.splice(i,1);saveNow();renderDuels()}
function duelToggleCard(id){
  duelSeedCollection();
  const key=String(id),index=S.duelDeck.indexOf(key);
  if(index<0)return duelAddCard(key);
  const grid=document.querySelector(".duel-collection-grid"),scrollTop=grid?grid.scrollTop:0,scrollY=window.scrollY,search=document.querySelector(".duel-search")?.value||"";
  S.duelDeck.splice(index,1);saveNow();renderDuels();
  requestAnimationFrame(()=>{const nextGrid=document.querySelector(".duel-collection-grid"),input=document.querySelector(".duel-search");if(input&&search){input.value=search;duelFilterCards(search)}if(nextGrid)nextGrid.scrollTop=scrollTop;const sameItem=document.querySelector(`.duel-collection-item[data-card-id="${CSS.escape(key)}"]`);if(sameItem)sameItem.focus({preventScroll:true});window.scrollTo({top:scrollY,behavior:"instant"})});
}
function duelClearDeck(){if(!S.duelDeck.length)return;S.duelDeck=[];saveNow();renderDuels()}
function duelCardPower(card){return(card.sides||[]).reduce((sum,side)=>sum+Math.min(10,Math.max(1,Number(side.v)||1)),0)}
function duelAutoDeck(){duelSeedCollection();S.duelDeck=S.duelCollection.filter(c=>c&&c.id!=null).slice().sort((a,b)=>duelCardPower(b)-duelCardPower(a)||String(a.id).localeCompare(String(b.id))).slice(0,20).map(c=>String(c.id));saveNow();renderDuels();toast(`Auto montou o deck com ${S.duelDeck.length} carta${S.duelDeck.length===1?"":"s"} mais forte${S.duelDeck.length===1?"":"s"} disponível${S.duelDeck.length===1?"":"is"}.`)}
function duelFilterCards(q){const term=String(q||"").toLowerCase().trim();document.querySelectorAll(".duel-collection-item").forEach(el=>{el.hidden=!!term&&!el.dataset.search.includes(term)})}
function duelCollectionView(){
  duelSeedCollection();const cards=S.duelCollection.slice().sort((a,b)=>a.d-b.d||String(a.id).localeCompare(String(b.id))),deck=S.duelDeck;
  const deckRows=Array.from({length:20},(_,i)=>{const id=deck[i],c=id&&S.duelCollection.find(x=>String(x.id)===String(id));return c?`<div class="duel-deck-slot" role="button" tabindex="0" title="Toque para remover ${duelEscape(N[c.d-1])} do deck" onclick="duelRemoveCard(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();duelRemoveCard(${i})}"><b>${i+1}</b><span class="duel-deck-name">${duelEscape(N[c.d-1])}</span><strong class="duel-deck-pw">${duelCardPower(c)}</strong></div>`:`<div class="duel-deck-slot"><b>${i+1}</b><span class="mut">Vazio</span></div>`}).join("");
  const list=cards.length?cards.map(c=>{const selected=deck.includes(String(c.id)),search=`#${dexNum(c.d)} ${N[c.d-1]}`.toLowerCase(),cardId=duelEscape(c.id);return`<article class="duel-collection-item${selected?" in-deck":""}" data-card-id="${cardId}" data-search="${duelEscape(search)}" role="button" tabindex="0" aria-pressed="${selected}" aria-label="${selected?"Remover":"Adicionar"} carta ${cardId} ao deck" onclick="duelToggleCard('${cardId}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();duelToggleCard('${cardId}')}"}><div class="duel-collection-preview">${duelCardHtml(c)}</div></article>`}).join(""):`<p class="hint">Você ainda não tem cartas. Cada Pokémon obtido concede uma carta; ovos concedem a carta ao eclodir.</p>`;
  return`<div class="duel-panel"><h2>📚 Coleção e deck</h2><p class="hint">Cada espécie de Pokémon concede uma única carta; obter outro Pokémon da mesma espécie não gera carta repetida. Os atributos são recalculados a partir dos status-base na escala de Triple Triad de 1 a 10; o valor 10 é exibido como A. O deck precisa conter 20 cartas; em cada duelo você compra 5 aleatórias. Auto escolhe as cartas com maior soma de valores-base.</p><div class="duel-deck-builder"><div><div class="duel-row-head"><b>Deck (${deck.length}/20)</b><div class="duel-deck-actions"><button class="b ok-b" onclick="duelAutoDeck()" ${cards.length?"":"disabled"}>Auto</button><button class="b sec-b" onclick="duelClearDeck()" ${deck.length?"":"disabled"}>Limpar</button></div></div><div class="duel-deck-list">${deckRows}</div></div><div><div class="duel-row-head"><b>Cartas (${cards.length})</b><input class="duel-search" placeholder="Buscar carta" oninput="duelFilterCards(this.value)"></div><div class="duel-collection-grid">${list}</div></div></div></div>`;
}
function duelBuyItem(id){const item=IT[id],stock=DUEL_SHOP_ITEMS.find(x=>x.id===id);if(!item||!stock)return;if(S.triadCoins<stock.cost)return toast("Triad Coins insuficientes.");S.triadCoins-=stock.cost;S.inv[id]=(S.inv[id]||0)+1;toast(`${item[0]} comprado por ${stock.cost} Triad Coins.`);renderDuels();saveNow()}
function duelShopView(){
  const items=DUEL_SHOP_ITEMS.filter(x=>IT[x.id]).slice().sort((a,b)=>itemTypeTierComparator(a.id,b.id)).map(x=>{const item=IT[x.id],type=item[2],description=formatItemDescription(type,item[3]??"")||"Item de jogo";return`<article class="duel-shop-item"><div class="duel-shop-item-info"><b>${duelEscape(item[0])}</b><small class="duel-shop-description">${duelEscape(description)}</small><small class="duel-shop-stock">No inventário: ${S.inv[x.id]||0}</small></div><button class="b ok-b" onclick="duelBuyItem('${x.id}')">Comprar · ${x.cost} TC</button></article>`}).join("");
  return`<div class="duel-panel"><h2>🛒 Loja Triad</h2><p class="hint">Troque Triad Coins por itens. Pokémon e cartas não estão à venda nesta loja.</p><div class="duel-shop-grid">${items}</div></div>`;
}
function duelRegionView(){
  const region=S.duelRegion||"kanto",ri=DUEL_REGIONS.findIndex(r=>r.id===region),reg=DUEL_REGIONS[Math.max(0,ri)],lockedRegion=!duelRegionUnlocked(Math.max(0,ri));
  const regions=DUEL_REGIONS.map((r,i)=>{const unlock=duelRegionUnlocked(i),wins=DUEL_OPPONENTS.filter(o=>o.region.id===r.id&&(S.duelWins[o.id]||0)>0).length;return`<button class="b ${r.id===reg.id?"":"sec-b"}" onclick="duelChangeRegion('${r.id}')">${unlock?"🗺️":"🔒"} ${r.name} <small>${wins}/13</small></button>`}).join("");
  const opps=DUEL_OPPONENTS.filter(o=>o.region.id===reg.id).map(o=>{const wins=S.duelWins[o.id]||0,unlocked=duelOpponentUnlocked(o),badge=o.badge&&S.duelBadges[o.id],typeName=o.type==="*"?"Multitipo":TNm[o.type],canFight=unlocked&&S.duelDeck.length===20;return`<article class="duel-opponent ${unlocked?"":"locked"}"><div><small>${o.group} · ${o.group==="Ginásio"?`#${o.stage}`:o.group}</small><h3>${unlocked?"":"🔒 "}${duelEscape(o.name)}</h3><p>${o.type==="*"?"⭐ ":""}${duelEscape(typeName)}${o.badge?` · Insígnia ${duelBadgeHtml(o,o.badge)}`:""}</p><p class="hint">${wins?`Vitórias: ${wins}`:"Ainda não derrotado"}${badge?` · ${duelBadgeHtml(o,badge)}`:""}</p></div><button class="b ${wins?"sec-b":"ok-b"}" ${canFight?"":"disabled"} onclick="duelStart('${o.id}')">${wins?"Duelo / Revanche":"Desafiar"}</button></article>`}).join("");
  return`<div class="duel-panel"><h2>${lockedRegion?"🔒 ":""}${reg.name} · ${reg.range}</h2><p class="hint">${duelEscape(reg.note)} ${lockedRegion?"Derrote o Champion da região anterior para desbloquear esta região.":"Desbloqueie treinadores em sequência; batalhas vencidas podem ser repetidas."}</p><div class="duel-region-list">${regions}</div>${S.duelDeck.length!==20?`<p class="duel-warning">Monte um deck com 20 cartas na aba “Coleção e deck” para desafiar treinadores. Deck atual: ${S.duelDeck.length}/20.</p>`:""}<div class="duel-opponent-list">${opps}</div></div>`;
}
function duelBattleView(){
  const b=S.duelCurrent,opp=duelFindOpponent(b.oppId);if(!opp)return`<div class="duel-panel"><p>O treinador deste duelo não foi encontrado.</p><button class="b" onclick="duelExitBattle()">Voltar</button></div>`;
  const score=duelScore(b.board||[]),badgeText=b.reward&&b.reward.badge?`<p class="duel-reward">🏅 Nova insígnia: <b>${duelBadgeHtml(opp,b.reward.badge)}</b></p>`:"",rewardText=b.reward?`<p class="duel-reward">+${b.reward.coins} moedas · +${b.reward.triad} Triad Coins ${b.reward.first?"(bônus da primeira vitória)":"(recompensa de revanche)"}${b.reward.predictionsDisabled?" · +50% sem previsão":""}${b.reward.hard?" · +50% no modo Difícil":""}</p>`:"";
  const header=`<div class="duel-battle-head"><div><small>${duelEscape(opp.region.name)} · ${duelEscape(opp.group)}</small><h2>⚔️ ${duelEscape(opp.name)}</h2><p>${opp.type==="*"?"Multitipo":duelEscape(TNm[opp.type])}</p></div><div class="duel-score"><b>${score.player}</b><span>–</span><b>${score.opponent}</b><small>Você · Oponente</small></div></div>`;
  if(b.finished){const title=b.result==="win"?"Vitória!":b.result==="loss"?"Derrota":"Empate";return`<div class="duel-panel">${header}<div class="duel-result ${b.result}"><h2>${title}</h2>${rewardText}${badgeText}<button class="b" onclick="duelExitBattle()">Voltar aos treinadores</button></div></div>`}
  const board=(b.board||Array(9).fill(null)).map((entry,i)=>{if(!entry){const chosen=DUEL_SELECTED>=0&&b.turn==="player"&&!b.aiPending?b.playerHand[DUEL_SELECTED]:null,captureCount=chosen&&b.showPredictions?duelCapturePredictions(b.board,i,"player",chosen).length:null,bonusDirs=chosen?[0,1,2,3].filter(dir=>{const ni=duelAdjacent(i,dir),near=ni>=0?b.board[ni]:null;return !!near&&near.owner==="opponent"&&duelTypesEffective(chosen.d,near.card.d)}):[],effective=!!chosen&&captureCount>0&&bonusDirs.length>0;return`<button class="duel-board-cell empty${effective?" super-effective-target":""}${captureCount!==null?" has-prediction":""}" onclick="duelPlaceAt(${i})" ${DUEL_SELECTED<0||b.turn!=="player"||b.aiPending?"disabled":""}${captureCount!==null?` aria-label="Casa ${i+1}: vira ${captureCount} carta${captureCount===1?"":"s"}" title="Esta jogada vira ${captureCount} carta${captureCount===1?"":"s"}"`:""}>${effective?"⚡ ":""}＋${captureCount!==null?`<span class="duel-prediction-badge">${captureCount}</span>`:""}</button>`}const bonuses=[0,0,0,0];for(let dir=0;dir<4;dir++){const ni=duelAdjacent(i,dir),near=ni>=0?b.board[ni]:null;if(near&&near.owner!==entry.owner&&duelTypesEffective(entry.card.d,near.card.d))bonuses[dir]=1}const edges=["north","east","south","west"].map((a,k)=>bonuses[k]?`<i class="duel-edge duel-edge-${a}" aria-hidden="true"></i>`:"").join("");return`<div class="duel-board-cell ${entry.owner}${edges?" has-type-bonus":""}">${duelCardHtml(entry.card,{board:true,bonuses})}${edges}</div>`}).join("");
  const opponentHand=(b.opponentHand||[]).map(card=>duelCardHtml(card,{hidden:!!b.hard})).join(""),hand=b.playerHand.map((card,i)=>`<button class="duel-hand-button" onclick="duelSelectCard(${i})" ${DUEL_SELECTED===i?"aria-pressed='true'":""}>${duelCardHtml(card,{selected:DUEL_SELECTED===i})}</button>`).join("");
  return`<div class="duel-panel">${header}<div class="duel-prediction-control duel-prediction-highlight"><span><b>Previsão de cartas viradas</b><br><small>${b.showPredictions?"Ao selecionar uma carta, cada casa mostra quantas cartas serão viradas.":"Desativada nesta partida; vitória concede +50% em moedas e Triad Coins."}</small></span><button class="b sec-b duel-prediction-toggle" onclick="duelTogglePredictions()">${S.duelPredictions===false?"Ativar previsão":"Desativar previsão"} (próxima partida)</button></div>${duelDifficultyControl(b)}<p class="duel-rule-note">O lado de uma carta voltado para um adversário contra o qual ela é super efetiva recebe <b>+${DUEL_TYPE_BONUS}</b>. Esse lado fica marcado por uma barra laranja pulsante na borda da carta. ${b.showPredictions?"As casas indicam quantas cartas serão viradas.":"A previsão foi desligada para esta partida."}</p><h3>Mão do adversário (${b.opponentHand.length})</h3><div class="duel-hand duel-opponent-hand">${opponentHand||"<span class='mut'>Sem cartas restantes.</span>"}</div><div class="duel-board">${board}</div><h3>Sua mão (${b.playerHand.length})</h3><div class="duel-hand">${hand||"<span class='mut'>Sem cartas restantes.</span>"}</div><p class="hint">${b.aiPending?"O oponente está pensando…":"Sua vez: selecione uma carta e toque em uma casa vazia."}</p></div>`;
}
function renderDuels(){
  const root=$("DU");if(!root)return;duelSeedCollection();
  if(S.duelCurrent&&!S.duelCurrent.finished&&S.duelCurrent.turn==="opponent"&&!S.duelCurrent.aiPending)duelScheduleAiTurn(S.duelCurrent);
  const views=[["opponents","🥇 Treinadores"],["deck","📚 Coleção e deck"],["shop","🛒 Loja Triad"]].map(([id,label])=>`<button class="b ${S.duelView===id?"":"sec-b"}" onclick="duelChangeView('${id}')">${label}</button>`).join("");
  const wins=Object.values(S.duelWins).reduce((a,b)=>a+(Number(b)||0),0),badges=Object.keys(S.duelBadges).length;
  const content=S.duelCurrent?duelBattleView():S.duelView==="deck"?duelCollectionView():S.duelView==="shop"?duelShopView():duelRegionView();
  const predictionControl=S.duelCurrent?"":`<div class="duel-prediction-control duel-prediction-highlight"><span><b>Previsão de cartas viradas</b><br><small>${S.duelPredictions!==false?"Veja quantas cartas cada jogada vai virar.":"Desativada: vitórias rendem +50% em moedas e Triad Coins."}</small></span><button class="b sec-b duel-prediction-toggle" onclick="duelTogglePredictions()">${S.duelPredictions===false?"Ativar previsão":"Desativar previsão"}</button></div>`;
  root.innerHTML=`<div class="duel-top"><div><h1>⚔️ Duelos</h1><p class="hint">Cartas inspiradas em Triple Triad: 3×3, cinco cartas por jogador e bônus de tipagem.</p></div><div class="duel-wallet"><span>🪙 ${Number(S.co)||0} moedas</span><span>🪙 ${S.triadCoins} Triad Coins</span><span>🏅 ${badges} insígnias</span><span>⚔️ ${wins} vitórias</span></div></div>${predictionControl}${S.duelCurrent?"":duelDifficultyControl()}${S.duelCurrent?"":`<div class="duel-nav">${views}</div>`}${content}`;
}

// v1.58: insígnias de tipo da PokeAPI (Gen IX - Champions), servidas de assets/types/<id>.png
const TYPE_API_ID={n:1,c:2,y:3,p:4,d:5,r:6,b:7,h:8,t:9,f:10,w:11,g:12,e:13,s:14,i:15,a:16,k:17,z:18};
function typeBadge(k,cls){const id=TYPE_API_ID[k],name=TNm[k]||String(k||"");return id?`<img class="type-badge${cls?" "+cls:""}" src="assets/types/${id}.png?v=beta-v2.27" alt="${name}" title="${name}" width="96" height="32" decoding="async">`:""}
const tyCache={};
const tyi=d=>tyCache[d]||(tyCache[d]=`<span class="ty">${TYP[d-1].split("").map(k=>typeBadge(k)).join("")}</span>`);

const EV={};"1>2@16,2>3@32,4>5@16,5>6@36,7>8@16,8>9@36,10>11@7,11>12@10,13>14@7,14>15@10,16>17@18,17>18@36,19>20@20,21>22@20,23>24@22,25>26@30,27>28@22,29>30@16,30>31@36,32>33@16,33>34@36,35>36@30,37>38@30,39>40@30,41>42@22,43>44@21,44>45@36,46>47@24,48>49@31,50>51@26,52>53@28,54>55@33,56>57@28,58>59@30,60>61@25,61>62@36,63>64@16,64>65@36,66>67@28,67>68@40,69>70@21,70>71@36,72>73@30,74>75@25,75>76@40,77>78@40,79>80@37,81>82@30,84>85@31,86>87@34,88>89@38,90>91@30,92>93@25,93>94@40,95>208@40,96>97@26,98>99@28,100>101@30,102>103@30,104>105@28,109>110@35,111>112@42,116>117@32,118>119@33,120>121@30,123>212@40,129>130@20,133>134@30,138>139@40,140>141@40,147>148@30,148>149@55,172>25@10,173>35@10,174>39@10,176>468@30,190>424@32,193>469@33,198>430@40,200>429@40,207>472@40,215>461@40,221>473@44,117>230@45,137>233@36,233>474@46,236>107@20,238>124@30,239>125@30,240>126@30,125>466@50,126>467@50,82>462@40,108>463@40,112>464@42,114>465@40,298>183@10,299>476@40,300>301@20,356>477@50,406>315@10,315>407@30,360>202@15,438>185@15,439>122@15,440>113@15,433>358@15,446>143@20,458>226@20,447>448@40,42>169@40,113>242@40,175>176@15,191>192@20,218>219@38".split(",").forEach(s=>{const[a,r]=s.split(">"),[b,l]=r.split("@");EV[+a]=[+b,+l]});
"152:16:32,155:14:36,158:18:30,161:15,163:20,165:18,167:22,170:27,177:25,179:15:30,183:18,187:18:27,194:20,204:31,209:23,216:30,220:33,223:25,228:24,231:25,246:30:55,252:16:36,255:16:36,258:16:36,261:18,263:20,265:7:10,268:10,270:14:30,273:14:30,276:22,278:25,280:20:30,283:22,285:23,287:18:36,290:20,293:20:40,296:24,304:32:42,307:37,309:26,316:26,318:30,320:40,322:33,325:32,328:35:45,331:32,333:35,339:30,341:30,343:36,345:40,347:40,349:35,353:37,355:37,361:42,363:32:44,371:30:50,374:20:45,387:18:32,390:14:36,393:16:36,396:14:34,399:15,401:10,403:15:30,408:30,410:30,415:21,418:26,420:25,422:30,425:28,427:30,431:38,434:34,436:33,443:24:48,449:34,451:40,453:37,456:31,459:40,495:17:36,498:17:36,501:17:36,504:20,506:16:32,509:20,511:20,513:20,515:20,517:20,519:21:32,522:27,524:25:35,527:25,529:31,532:25:40,535:25:36,540:20:30,543:22:30,546:20,548:20,551:29:40,554:35,557:34,559:39,562:34,564:37,566:37,568:36,570:30,572:20,574:32:41,577:32:41,580:35,582:35:47,585:34,588:30,590:30,592:40,595:36,597:40,599:38:49,602:39:49,605:42,607:41:50,610:38:48,613:37,616:35,619:50,622:43,624:52,627:54,629:54,633:50:64,636:59,650:16:36,653:16:36,656:16:36,661:17:35,664:9:12,669:19:35,704:40:50,659:20,667:35,672:32,674:32,677:25,679:35:45,682:35,684:35,686:30,688:39,690:48,692:37,694:35,696:39,698:39,708:35,710:35,712:37,714:48".split(",").forEach(t=>{const[a,x,y]=t.split(":").map(Number);EV[a]=[a+1,x];if(y)EV[a+1]=[a+2,y]});
const EX={};"44>182@36,61>186@36,79>199@37,133>135@30,133>136@30,133>196@30,133>197@30,133>470@30,133>471@30,236>106@20,236>237@20,366>367@30,366>368@30,265>268@7,281>475@30,361>478@42,412>413@20,412>414@20,290>292@20,133>700@30".split(",").forEach(t=>{const[a,r]=t.split(">"),[b,l]=r.split("@");(EX[+a]=EX[+a]||[]).push([+b,+l])});
const TG=new Set([...Object.values(EV),...Object.values(EX).flat()].map(v=>v[0]));
const LGR=[[144,146],[150,151],[243,245],[249,251],[377,386],[480,494],[638,649],[716,721]],LGf=d=>LGR.some(r=>d>=r[0]&&d<=r[1]),EP=[132,147,131,143,142,137,138,140,106,107,113,123,125,126,127,128,115,135,136,246,371,374,443,633,610,447,349,564,566,345,347,408,410,636,696,698,704];
const COMMON_SPAWNS=new Set([10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,27,28,29,30,32,33,41,42,43,44,46,47,48,49,50,51,52,53,54,55,56,57,60,61,62,69,70,71,72,73,74,75,76,77,78,79,80,81,82,84,85,86,87,88,89,90,91,96,97,98,99,100,101,102,103,104,105,109,110,116,117,118,119,120,121,129,130,133,161,162,163,164,165,166,167,168,172,179,183,187,190,191,193,194,198,204,265,266,267,268,269,276,277,278,279,283,284,285,286,287,288,289,290,291,293,296,298,300,307,309,311,312,316,317,318,319,320,322,328,331,332,333,334,335,336,339,340,341,342,343,344,345,346,347,348,353,355,360,363,396,397,400,401,403,406,412,415,418,420,422,425,427,431,434,436,439,440,441,443,446,449,451]);
const RARITY_PARENT={};Object.entries(EV).forEach(([a,b])=>RARITY_PARENT[b[0]]=+a);Object.values(EX).flat().forEach(([b])=>{if(!RARITY_PARENT[b])for(const a in EX)if(EX[a].some(x=>x[0]===b)){RARITY_PARENT[b]=+a;break}});
const rarityBase=d=>{let cur=isSpecial(d)?SPECIAL_BASE[d]:d,seen=new Set();while(RARITY_PARENT[cur]&&!seen.has(cur)){seen.add(cur);cur=RARITY_PARENT[cur]}return cur};
const rarityDepth=(d,seen=new Set())=>{if(seen.has(d))return 1;const next=[...(EV[d]?[EV[d][0]]:[]),...((EX[d]||[]).map(e=>e[0]))];return next.length?1+Math.max(...next.map(n=>rarityDepth(n,new Set([...seen,d])))):1};
const EP_BASES=new Set(EP.map(rarityBase));
const FORCE_COMMON_BASES=new Set([10,13,265,19,23,16,21,261,41,50]),FORCE_RARE_BASES=new Set([25]);
const ch=d=>EV[d]?1+ch(EV[d][0]):1;
const R=d=>{if(isMega(d))return 5;if(isSpecial(d))return R(SPECIAL_BASE[d]);if(LGf(d))return 4;const base=rarityBase(d);if(FORCE_COMMON_BASES.has(base))return 0;if(FORCE_RARE_BASES.has(base))return 2;if(EP_BASES.has(base))return 3;if(COMMON_SPAWNS.has(d)||COMMON_SPAWNS.has(base))return 1;return rarityDepth(base)>=3?2:0};
const rarityOf=d=>isMega(d)?5:isSpecial(d)?R(SPECIAL_BASE[d]):LGf(d)?4:R(d);
const POOL=[[],[],[],[],[]];for(let d=1;d<=MAX_DEX;d++)if(!TG.has(d))POOL[R(d)].push(d);
const ROOT_MAP=new Int16Array(MAX_DEX+1);
for(let d=1;d<=MAX_DEX;d++){let cur=d,moved=1;while(moved){moved=0;for(const k in EV)if(EV[k][0]==cur){cur=+k;moved=1;break}if(!moved)for(const k in EX)if(EX[k].some(e=>e[0]==cur)){cur=+k;moved=1;break}}ROOT_MAP[d]=cur}
const root=d=>isMega(d)?root(MEGA_BASE[d]):isSpecial(d)?root(SPECIAL_BASE[d]):(ROOT_MAP[d]||d);
const ALL_NON_LEG=[[],[],[],[],[]];for(let d=1;d<=MAX_DEX;d++)if(!LGf(d))ALL_NON_LEG[R(root(d))].push(d);


const GENDERLESS_DEX=new Set([81,82,100,101,120,121,132,137,138,139,140,141,142,144,145,146,150,151,201,233,249,250,251,292,337,338,343,344,374,375,376,377,378,379,382,383,384,385,386,436,437,462,474,479,480,481,482,483,484,485,486,487,489,490,491,492,493,494,561,599,600,601,615,622,623,638,639,640,643,644,646,647,648,649,703,716,717,718,719,720,721]);
const ONLY_FEMALE_DEX=new Set([29,30,31,113,115,124,238,241,242,314,380,413,440,478,488,629,630,669,670,671]);
const ONLY_MALE_DEX=new Set([32,33,34,106,107,128,236,237,313,381,414,475,538,539,627,628,641,642,645]);
function rollGender(d){
  if(GENDERLESS_DEX.has(d))return "N";
  if(ONLY_FEMALE_DEX.has(d))return "F";
  if(ONLY_MALE_DEX.has(d))return "M";
  return Math.random()<0.5?"M":"F";
}
function ensureGender(c){
  if(!c||c.t!=="mon")return null;
  if(!c.g||!["M","F","N"].includes(c.g))c.g=rollGender(c.d);
  return c.g;
}
function genderBadge(c){
  const g=ensureGender(c);
  if(g==="M")return'<span title="Macho" style="color:#3b82f6;font-weight:800">♂</span>';
  if(g==="F")return'<span title="Fêmea" style="color:#ec4899;font-weight:800">♀</span>';
  return'<span title="Gênero indefinido" style="color:#94a3b8;font-weight:800">⚲</span>';
}
