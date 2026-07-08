// KCSE History & Government — KLB Form 1-4
import type { SubjectSeed } from "./types";

const HIST: SubjectSeed = {
  id: "hist", name: "History & Govt", emoji: "📜", color: "#EF4444", order: 5,
  topics: [
    // FORM 1
    {
      id: "hist-f1-intro", subjectId: "hist", form: 1, code: "F1.1",
      title: "Introduction to History & Government", summary: "Meaning, sources, importance; terms.",
      prerequisites: "", estMinutes: 30,
      lessons: [
        { heading: "What is History & Government?",
          body: `**History** is the study of past events in their proper context — what happened, when, why, who was involved, and the consequences. The word comes from the Greek *historia* meaning "inquiry" or "investigation".\n\n**Government** is the system or group of people governing an organised community, often a state. It includes the structures, institutions, and processes through which a society is ruled.\n\n**Sources of information on History and Government:**\n1. **Written sources** — books, letters, diaries, constitutions, treaties, archives, newspapers.\n2. **Oral sources** — folktales, myths, legends, songs, proverbs, oral traditions passed down by elders.\n3. **Linguistics** — study of languages to trace migrations and connections.\n4. **Anthropology** — study of human cultures and customs.\n5. **Archaeology** — excavation of material remains (pottery, tools, bones, buildings).\n6. **Paleontology** — study of fossils.\n7. **Genetics/DNA** — modern tool to trace human ancestry.\n8. **Electronic/digital sources** — internet, documentaries.\n\n**Importance of studying History & Government:**\n• Helps us understand who we are and where we came from.\n• Develops critical thinking — evaluating evidence and arguments.\n• Helps us understand current events by knowing their roots.\n• Teaches lessons from past successes and failures.\n• Fosters national identity and patriotism.\n• Develops respect for other cultures.\n• Helps develop careers in law, journalism, public service, education, diplomacy.\n• Provides knowledge of governance and citizenship.\n\n**Key terms:**\n• **Chronology** — arranging events in order of time.\n• **Century** — 100 years.\n• **Decade** — 10 years.\n• **Millennium** — 1 000 years.\n• **Prehistory** — period before written records.\n• **BC/BCE** — Before Christ / Before Common Era.\n• **AD/CE** — Anno Domini / Common Era.`,
          keyPoints: "History = study of past events\nGovernment = system ruling a state\nSources: written, oral, linguistic, archaeological, anthropological\nCentury = 100 years; Decade = 10 years",
          examples: "The Rosetta Stone (written source) unlocked Egyptian hieroglyphics.\nGriots in West Africa preserved oral history for centuries.\nThe Thematic Mahdist state in Sudan is studied through both Arabic writings and oral traditions."
        }
      ],
      questions: [
        { type: "mcq", stem: "The Greek word *historia* means...",
          options: ["Story","Inquiry / investigation","Time","Government"], answerIndex: 1,
          explanation: "Historia = inquiry or investigation — the search for truth about the past.", difficulty: "easy" },
        { type: "mcq", stem: "Which is NOT a source of historical information?",
          options: ["Oral tradition","Archaeology","Linguistics","Weather forecast"], answerIndex: 3,
          explanation: "Weather forecast predicts the future, not the past.", difficulty: "easy" },
        { type: "mcq", stem: "A period of 100 years is called a...",
          options: ["Decade","Century","Millennium","Era"], answerIndex: 1,
          explanation: "1 century = 100 years.", difficulty: "easy" },
        { type: "mcq", stem: "Prehistory refers to...",
          options: ["Future events","Period before written records","Recent past","History of pre-modern people"], answerIndex: 1,
          explanation: "Prehistory = before written records (about 5 000 years ago).", difficulty: "medium" },
        { type: "mcq", stem: "Excavation of pottery, tools, and bones is the method of...",
          options: ["Anthropology","Archaeology","Linguistics","Genetics"], answerIndex: 1,
          explanation: "Archaeology uncovers material remains of past human activity.", difficulty: "easy" }
      ]
    },
    {
      id: "hist-f1-peopling", subjectId: "hist", form: 1, code: "F1.2",
      title: "Peopling of Kenya & Early Man", summary: "Origin of man, Stone Age, Kenyan communities.",
      prerequisites: "hist-f1-intro", estMinutes: 45,
      lessons: [
        { heading: "Early Man & Peopling of Kenya",
          body: `**The Origin of Man:**\n• Africa is the cradle of humankind.\n• **Australopithecus** (e.g. "Lucy" found in Ethiopia, 1974) — ~3.5 million years ago; bipedal.\n• **Homo habilis** ("handy man") — made stone tools; ~2.5 mya.\n• **Homo erectus** — used fire; ~1.8 mya to 300 000 ya.\n• **Homo sapiens** (modern humans) — ~300 000 ya.\n\n**Stone Age periods:**\n1. **Old Stone Age (Paleolithic)** — hunting and gathering; simple stone tools; nomadic.\n2. **Middle Stone Age (Mesolithic)** — better tools (microliths); fishing; first rock art.\n3. **New Stone Age (Neolithic)** — agriculture; domestication of animals; settled communities; pottery.\n\n**Key archaeological sites in Kenya:**\n• **Koobi Fora** (east of Lake Turkana) — fossils of early hominids; Richard Leakey's finds.\n• **Olorgesailie** (Rift Valley) — Acheulean hand axes.\n• **Hyrax Hill** near Nakuru — burial sites, stone tools.\n• **Lamu, Manda, Gedi** — Swahili coastal settlements.\n\n**Peopling of Kenya — main groups:**\n1. **Cushites** (came from Ethiopia ~2000 BC) — Oromo, Somali, Rendille, Borana. Pastoralists.\n2. **Nilotes** (came from South Sudan ~1000 AD) — Luo, Maasai, Kalenjin, Samburu, Turkana. Pastoralists and farmers.\n3. **Bantus** (came from Central Africa ~1000 AD) — Kikuyu, Kamba, Luhya, Gusii, Meru, Mijikenda, Kisii. Mixed farmers.\n\n**Reasons for migration:**\n• Search for land and pasture.\n• Drought/famine.\n• Internal conflicts.\n• Disease outbreaks.\n• External pressure from other groups.\n\n**Effects of migration:**\n• Displacement and assimilation of earlier groups.\n• Intermarriage and cultural blending.\n• Spread of iron-working, agriculture, language.\n• Formation of new communities.\n• Some conflicts over resources.`,
          keyPoints: "Africa = cradle of humanity\nStone Age: Paleolithic → Mesolithic → Neolithic\nKenya's peoples: Cushites, Nilotes, Bantus (in order of arrival)\nKey site: Koobi Fora (Lake Turkana)",
          examples: "Lucy (Australopithecus) found in Ethiopia 1974 — 3.2 million years old.\nThe Kikuyu are Bantu; the Maasai are Nilotic; the Somali are Cushitic.\nHyrax Hill near Nakuru has both Stone Age and Iron Age finds."
        }
      ],
      questions: [
        { type: "mcq", stem: "Continent considered the cradle of humankind?",
          options: ["Asia","Africa","Europe","Australia"], answerIndex: 1,
          explanation: "Earliest hominid fossils are from Africa.", difficulty: "easy" },
        { type: "mcq", stem: "Famous fossil nicknamed 'Lucy' was a...",
          options: ["Homo sapiens","Australopithecus","Homo erectus","Neanderthal"], answerIndex: 1,
          explanation: "Lucy was an Australopithecus afarensis from Ethiopia.", difficulty: "medium" },
        { type: "mcq", stem: "Stone Age period characterised by agriculture?",
          options: ["Paleolithic","Mesolithic","Neolithic","Bronze Age"], answerIndex: 2,
          explanation: "Neolithic = New Stone Age; saw farming and settled life.", difficulty: "easy" },
        { type: "mcq", stem: "Which group of Kenyan communities arrived FIRST?",
          options: ["Bantus","Nilotes","Cushites","Europeans"], answerIndex: 2,
          explanation: "Cushites came ~2000 BC; Nilotes ~1000 AD; Bantus ~1000 AD.", difficulty: "medium" },
        { type: "mcq", stem: "Famous archaeological site east of Lake Turkana?",
          options: ["Hyrax Hill","Koobi Fora","Olorgesailie","Gedi"], answerIndex: 1,
          explanation: "Koobi Fora has yielded many early hominid fossils.", difficulty: "medium" },
        { type: "mcq", stem: "Kikuyu community belongs to which group?",
          options: ["Bantu","Nilote","Cushite","Semite"], answerIndex: 0,
          explanation: "Kikuyu are the largest Bantu group in Kenya.", difficulty: "easy" }
      ]
    },
    {
      id: "hist-f1-society", subjectId: "hist", form: 1, code: "F1.3",
      title: "Social & Economic Organisation", summary: "Agriculture, trade, industry, traditional Kenyan societies.",
      prerequisites: "hist-f1-peopling", estMinutes: 45,
      lessons: [
        { heading: "Economic Activities of Kenyan Peoples",
          body: `Traditional Kenyan societies had distinct economic activities based on their environment and culture.\n\n**Agriculture:**\n• **Crop farming** — Bantu communities (Kikuyu, Luhya, Gusii, Kamba, Mijikenda) grew crops like yams, sweet potatoes, sorghum, millet, beans, bananas, pumpkins.\n• Used simple tools: hoes, sticks, pangas.\n• Slash-and-burn (shifting cultivation) common.\n• Land owned communally; allocated by elders.\n\n**Pastoralism:**\n• **Cushites** (Somali, Borana, Rendille) and **Nilotes** (Maasai, Samburu, Turkana, Pokot).\n• Cattle, sheep, goats, camels (in drier areas).\n• Animals were wealth, status, and food.\n• Seasonal migration in search of pasture.\n\n**Fishing:**\n• Communities near water bodies — Luo (Lake Victoria), Luhya, Suba, El Molo (Lake Turkana).\n• Methods: hooks, baskets, spears, nets, traps.\n• Fish dried/smoked for trade.\n\n**Hunting and gathering:**\n• **Okiek (Dorobo)** — hunted with bows, arrows, spears; gathered honey, fruits, roots.\n• Some Kalenjin sub-groups hunted.\n\n**Trade:**\n• **Local trade** — between neighbouring communities: agricultural products for livestock, salt, iron tools, pottery.\n• **Regional trade** — coastal trade with Arab, Indian, Persian merchants from ~7th century AD.\n• Trade items: ivory, gold, slaves, mangrove poles, spices, cloth, beads.\n• Routes: from hinterland to coastal towns (Mombasa, Malindi, Lamu).\n\n**Industry/Crafts:**\n• **Iron working** — smelting in many Bantu and Nilotic communities. Blacksmiths were highly respected.\n• **Pottery** — women usually made pots for cooking and storage.\n• **Basketry and weaving** — baskets, mats, huts.\n• **Wood carving** — spoons, stools, canoes, weapons.\n• **Bee keeping** — honey for food, brewing, trade.\n• **Cloth making** — bark cloth (olubengo), animal skins.\n\n**Division of labour:**\n• By age and gender — men cleared land, hunted, defended; women farmed, cooked, raised children; children herded animals and ran errands; elders ruled and judged.\n• Specialisation — blacksmiths, diviners, healers, potters.\n\n**Currency:**\n• Barter trade was common.\n• Some used cowrie shells, salt, iron hoes, livestock as currency.`,
          keyPoints: "Bantu = farmers; Nilotes + Cushites = pastoralists; Lakeside = fishing\nLocal + regional trade (coastal with Arabs/Indians)\nCrafts: iron, pottery, basketry, wood carving\nLabour divided by age and gender",
          examples: "The Kikuyu traded food with the Maasai for livestock and hides.\nCoastal trade brought Islam and Arabic influences inland.\nThe Luhyas made iron hoes used as currency in some markets."
        }
      ],
      questions: [
        { type: "mcq", stem: "Main economic activity of the Maasai?",
          options: ["Crop farming","Pastoralism","Fishing","Trade"], answerIndex: 1,
          explanation: "Maasai are Nilotic pastoralists — cattle central to their life.", difficulty: "easy" },
        { type: "mcq", stem: "Bantu communities in Kenya mainly practised...",
          options: ["Pastoralism","Crop farming","Hunting","Fishing"], answerIndex: 1,
          explanation: "Bantu grew yams, sorghum, millet, beans.", difficulty: "easy" },
        { type: "mcq", stem: "Okiek (Dorobo) were known for...",
          options: ["Fishing","Hunting and gathering","Iron working","Trade"], answerIndex: 1,
          explanation: "Okiek lived in forests — hunting and gathering.", difficulty: "medium" },
        { type: "mcq", stem: "Coastal trade was mainly with...",
          options: ["Europeans","Arab, Indian, and Persian merchants","Americans","Chinese only"], answerIndex: 1,
          explanation: "Indian Ocean trade linked East Africa with Arabia, India, Persia.", difficulty: "medium" },
        { type: "mcq", stem: "Respected craft specialist in traditional society?",
          options: ["Blacksmith","Cook","Herder","Child"], answerIndex: 0,
          explanation: "Blacksmiths made weapons and tools — highly skilled and respected.", difficulty: "easy" }
      ]
    },
    {
      id: "hist-f1-political", subjectId: "hist", form: 1, code: "F1.4",
      title: "Political Organisation", summary: "Councils of elders, age-sets, kingship in pre-colonial Kenya.",
      prerequisites: "hist-f1-peopling", estMinutes: 45,
      lessons: [
        { heading: "Political Systems in Pre-Colonial Kenya",
          body: `Kenyan communities had varied political systems suited to their social structures.\n\n**A. Centralised systems (with a single ruler):**\n• **Wanga** (Luhya sub-group) — ruled by the **Nabongo** (king). Most centralised Bantu polity in Kenya. Nabongo Shiundu, Nabongo Mumia (famous 19th century king).\n• **Coastal city-states** — each ruled by a **sultan** or **liwali** (Mombasa, Malindi, Lamu, Pate).\n\n**B. Decentralised / acephalous systems (no single ruler; governed by councils):**\nMost Kenyan communities had councils of elders.\n\n**Councils of elders by community:**\n• **Kikuyu** — *Kiama* (council of elders). Senior elders (*kiama kia ndundu*) made key decisions. Spiritual leader: *mugumo* tree elders.\n• **Maasai** — *Oloiboni* (spiritual/diviner); council of elders (Ilpayiani). Age-set (Moran) system central.\n• **Luo** — *Doho* (council of elders) led by *ruoth* (village headman) and *jaduong*.\n• **Kalenjin** — *Kokwet* council; elders (myoot). Age-set system across all Kalenjin sub-groups.\n• **Luhya** — *Likhabi* (council of elders).\n• **Kamba** — *Nzama ya atumia* (council of elders).\n• **Mijikenda** — *Kaya* elders (sacred forests).\n\n**Age-set system:**\n• Found among Nilotes (Maasai, Samburu, Turkana, Kalenjin) and some Bantu (Meru, Kikuyu).\n• Boys initiated together form a lifelong age-set.\n• Sets move through stages: warriors (morans) → junior elders → senior elders → retired.\n• Provides military, social, and political structure.\n\n**Functions of councils of elders:**\n• Resolved disputes (land, family, theft).\n• Presided over rituals and ceremonies.\n• Declared war or peace.\n• Allocated land.\n• Punished offenders.\n• Advised the community.\n\n**Religious leaders:**\n• Many communities had diviners, healers, prophets.\n• **Maasai Oloiboni** — Mbatiany (famous 19th century prophet).\n• **Luo** — *ajuoga* (diviners).\n\n**Special case — Kingdom of Wanga:**\n• Most organised kingdom in pre-colonial Kenya.\n• Nabongo (king) had authority over a federation of clans.\n• Hereditary — passed through maternal line in early history.\n• Nabongo Mumia (1873–1949) — most famous Wanga king; collaborated with British.\n\n**Aspects of citizenship:**\n• By birth.\n• By adoption (marriage, ritual).\n• By capture (slaves in some societies).\n• Foreigners could be incorporated after adoption rituals.`,
          keyPoints: "Centralised: Wanga (Nabongo), Coastal city-states (sultan)\nDecentralised: councils of elders in most communities\nAge-set system: Nilotes + some Bantu (warriors → elders → retired)\nWanga Kingdom = most organised pre-colonial Kenyan state",
          examples: "Nabongo Mumia of Wanga is the most well-documented Kenyan king pre-colonial.\nThe Maasai Moran age-set defended the community and herded cattle.\nKikuyu Kiama elders sat under the mugumo tree for deliberations."
        }
      ],
      questions: [
        { type: "mcq", stem: "Title of the Wanga king?",
          options: ["Sultan","Nabongo","Liwali","Moran"], answerIndex: 1,
          explanation: "The Wanga kingdom was ruled by the Nabongo.", difficulty: "easy" },
        { type: "mcq", stem: "Most Kenyan pre-colonial communities had...",
          options: ["A king","Councils of elders","Sultans","No government"], answerIndex: 1,
          explanation: "Most were decentralised; governed by councils of elders.", difficulty: "medium" },
        { type: "mcq", stem: "Age-set system is most associated with...",
          options: ["Bantus only","Nilotes and some Bantus","Cushites only","Coastal people"], answerIndex: 1,
          explanation: "Age-set system is strongest among Nilotes (Maasai, Kalenjin) and some Bantus (Meru, Kikuyu).", difficulty: "medium" },
        { type: "mcq", stem: "Famous Maasai spiritual leader?",
          options: ["Mbatiany","Nabongo Mumia","Oloiboni Mbatian","Koitalel"], answerIndex: 2,
          explanation: "Mbatiany was the famous Oloiboni of the Maasai.", difficulty: "medium" },
        { type: "mcq", stem: "Most organised kingdom in pre-colonial Kenya?",
          options: ["Kingdom of Wanga","Kingdom of Buganda","Kilwa Sultanate","Zulu Kingdom"], answerIndex: 0,
          explanation: "Wanga (Luhya) was the most organised Kenyan kingdom pre-colonial.", difficulty: "medium" }
      ]
    },
    // FORM 2
    {
      id: "hist-f2-trade", subjectId: "hist", form: 2, code: "F2.1",
      title: "Trade & Coastal City-States", summary: "Indian Ocean trade, Swahili city-states, Portuguese.",
      prerequisites: "hist-f1-society", estMinutes: 50,
      lessons: [
        { heading: "Indian Ocean Trade & Swahili City-States",
          body: `**Indian Ocean trade** connected East Africa with Arabia, Persia, India, and China from the 7th century onward. This trade shaped the East African coast for over 1 000 years.\n\n**Origins:**\n• Arab, Persian, and Indian merchants sailed with the **monsoon winds** — northeast monsoon (Dec-Mar) brought them to East Africa; southwest monsoon (Jun-Sep) took them home.\n• They sought African goods; African coast sought Asian goods.\n\n**Items traded:**\n• From Africa: ivory, gold, slaves, leopard skins, tortoise shells, mangrove poles, copal, amber, rhino horn.\n• From Asia: cloth, beads, glass, porcelain, swords, iron, spices.\n\n**Development of coastal city-states (8th–15th centuries):**\n• Arab and Persian merchants intermarried with local Bantu women.\n• Result: the **Swahili people** — language (Kiswahili = Bantu grammar + Arabic vocabulary), Islamic religion, mixed culture.\n• Major city-states: **Lamu, Mombasa, Malindi, Pate, Kilwa, Mafia, Zanzibar, Mogadishu, Brava**.\n• Each ruled by a **sultan**; some had palaces, mosques, schools.\n• Kilwa was the wealthiest (12th-14th c.) until the Portuguese arrived.\n\n**Famous visitors:**\n• **Ibn Battuta** (1331) — visited Kilwa, Mombasa; praised their civilisation.\n• **Zheng He** — Chinese admiral, reached East African coast 1417-1421.\n\n**Portuguese conquest (1498 onward):**\n• **Vasco da Gama** reached Mombasa and Malindi in 1498 — first European on the East African coast.\n• Portuguese wanted to control the spice trade and bypass Arab middlemen.\n• Built **Fort Jesus** in Mombasa (1593) to secure their control.\n• Captured and looted coastal cities; established harsh rule.\n• Heavy taxation, forced labour, religious persecution.\n\n**Decline of Portuguese (17th century):**\n• Local resistance.\n• Ottoman/Arab fleets.\n• Omanis finally captured Fort Jesus in **1698** — end of Portuguese rule.\n\n**Effects of Indian Ocean trade:**\n• Rise of Swahili culture and language.\n• Spread of Islam along the coast.\n• Growth of wealthy city-states.\n• New crops introduced: rice, coconut, mango, citrus.\n• Slavery expanded to supply Arabian markets.\n• New building styles (coral stone, lime mortar, arches).\n• Decline of some interior trade routes (raided for slaves).\n• Eventual colonisation when Europeans arrived.`,
          keyPoints: "Indian Ocean trade 7th c. onward, driven by monsoons\nSwahili culture = Bantu + Arab fusion\nCity-states: Lamu, Mombasa, Malindi, Kilwa, Zanzibar (sultans)\nVasco da Gama 1498; Fort Jesus built 1593; Omanis 1698",
          examples: "Kiswahili word 'saa' (hour) comes from Arabic — influence of trade.\nFort Jesus in Mombasa is a UNESCO site — built 1593 by Portuguese.\nIbn Battuta called Kilwa 'the most beautiful city in the world' in 1331."
        }
      ],
      questions: [
        { type: "mcq", stem: "Winds that drove Indian Ocean trade?",
          options: ["Trade winds","Monsoons","Westerlies","Hurricanes"], answerIndex: 1,
          explanation: "Northeast monsoon brought merchants to East Africa; southwest took them home.", difficulty: "easy" },
        { type: "mcq", stem: "First European to reach East African coast?",
          options: ["Columbus","Vasco da Gama","Magellan","Henry the Navigator"], answerIndex: 1,
          explanation: "Vasco da Gama reached Mombasa/Malindi in 1498.", difficulty: "easy" },
        { type: "mcq", stem: "Year Fort Jesus was built?",
          options: ["1498","1593","1698","1840"], answerIndex: 1,
          explanation: "Built by the Portuguese in 1593 to control Mombasa.", difficulty: "medium" },
        { type: "mcq", stem: "Year the Portuguese lost Fort Jesus?",
          options: ["1498","1593","1698","1840"], answerIndex: 2,
          explanation: "1698 — Omanis captured Fort Jesus.", difficulty: "medium" },
        { type: "mcq", stem: "Swahili culture is a fusion of...",
          options: ["Bantu + Arab","European + African","Indian + Chinese","Cushite + Nilote"], answerIndex: 0,
          explanation: "Bantu grammar + Arabic vocabulary; mixed culture from intermarriage.", difficulty: "easy" },
        { type: "mcq", stem: "14th century traveller who praised Kilwa?",
          options: ["Ibn Battuta","Vasco da Gama","Marco Polo","Zheng He"], answerIndex: 0,
          explanation: "Ibn Battuta visited in 1331.", difficulty: "medium" }
      ]
    },
    {
      id: "hist-f2-religion", subjectId: "hist", form: 2, code: "F2.2",
      title: "Spread of Religion & Christianity", summary: "Christianity in Africa, missionaries in Kenya.",
      prerequisites: "hist-f2-trade", estMinutes: 40,
      lessons: [
        { heading: "Spread of Religion in Kenya",
          body: `**Christianity** in East Africa predates European colonisation — Ethiopian Kingdom of Aksum adopted Christianity in 4th century AD. But Christianity in Kenya came mainly in the 19th century through European missionaries.\n\n**Pioneer missionaries:**\n• **Johann Ludwig Krapf** (German, CMS — Church Missionary Society) — arrived 1844; first Protestant missionary in Kenya. Founded first mission at **Rabai** near Mombasa in 1846. Translated Bible into Kiswahili; pioneered study of Kiswahili, Kikuyu, Kamba.\n• **Johannes Rebmann** — accompanied Krapf; in 1848 became the first European to see **Mt Kilimanjaro**. Saw **Mt Kenya** (with Krapf) in 1849.\n• **CMS** opened stations at Rabai, Freretown (near Mombasa, freed slaves).\n• **Methodists** arrived 1862 at Ribe.\n• **White Fathers** (Catholic) — arrived 1880s.\n• **Holy Ghost Fathers** (Catholic) — arrived 1890; opened stations at Bura, St Austin's (Nairobi).\n• **Church of Scotland Mission (CSM)** — arrived 1891; opened Kikuyu mission (1898) led by William Scott Robertson.\n• **Africa Inland Mission (AIM)** — 1895 by Peter Cameron Scott; first station at Nzaui, then Kijabe.\n\n**Reasons for missionary coming:**\n• Spread Christianity.\n• End the slave trade.\n• Provide education and healthcare.\n• 'Civilise' Africans (from European perspective).\n• Explore the interior.\n\n**Missionary activities:**\n• Built churches and schools.\n• Built hospitals/dispensaries.\n• Taught reading, writing, arithmetic, agriculture, crafts.\n• Translated the Bible into local languages.\n• Freed and resettled slaves (e.g. Freretown near Mombasa).\n• Opposed harmful cultural practices (FGM, witchcraft, twin killing).\n\n**Achievements:**\n• Spread Christianity — millions of African converts today.\n• Introduced Western education — schools like Alliance High (1926), Mang'u (1925).\n• Built hospitals — Kikuyu Hospital, Thika, Tumutumu.\n• Developed Kiswahili, Kikuyu orthography.\n• Freed slaves; established freed slave settlements.\n• Trained African teachers, catechists, clergy.\n• Influenced colonial policy (sometimes supported African rights, e.g. Kikuyu Mission controversy over FGM 1929-32).\n\n**Problems faced:**\n• Tropical diseases (malaria, blackwater fever) — many missionaries died.\n• Hostile communities (some, e.g. Kikuyu initially resisted).\n• Language barriers.\n• Lack of funds.\n• Tropical climate.\n• Some cultural practices (e.g. FGM in central Kenya) caused friction.\n• Rivalry between different missionary societies.\n\n**Effects of missionary activity:**\n• Spread of Christianity alongside Islam.\n• New education system producing literate Africans.\n• New crops and farming methods.\n• African converts questioned traditional practices.\n• Some African values undermined.\n• African languages written down — preservation.\n• Rise of African clergy and political leaders (many nationalist leaders were mission-educated).\n• Churches became centres of resistance during colonial rule.\n\n**Islam in Kenya** spread mainly through Indian Ocean trade (see F2.1) and Nubian/Somali settlement. Strong on coast and in northern Kenya. Less missionary in approach compared to Christianity.`,
          keyPoints: "Krapf (CMS) — first missionary, 1844; Rabai mission 1846\nRebmann saw Kilimanjaro 1848; Krapf saw Mt Kenya 1849\nMajor missions: CMS, AIM, Church of Scotland, Holy Ghost Fathers\nAchievements: schools, hospitals, Bibles in local languages",
          examples: "Alliance High School (1926) — first secondary school for Africans in Kenya.\nKrapf translated parts of the Bible into Kiswahili by 1847.\nThe 1929-32 'female circumcision controversy' split the Kikuyu mission churches."
        }
      ],
      questions: [
        { type: "mcq", stem: "First Protestant missionary in Kenya?",
          options: ["Krapf","Rebmann","Livingstone","Mackay"], answerIndex: 0,
          explanation: "Johann Ludwig Krapf of CMS arrived in 1844.", difficulty: "easy" },
        { type: "mcq", stem: "Year Krapf established the Rabai mission?",
          options: ["1824","1844","1846","1895"], answerIndex: 2,
          explanation: "Rabai mission founded in 1846 near Mombasa.", difficulty: "medium" },
        { type: "mcq", stem: "First European to see Mt Kilimanjaro?",
          options: ["Krapf","Rebmann","Thomson","Lugard"], answerIndex: 1,
          explanation: "Johannes Rebmann in 1848.", difficulty: "medium" },
        { type: "mcq", stem: "First secondary school for Africans in Kenya?",
          options: ["Alliance High","Mang'u","Maseno","Starehe"], answerIndex: 0,
          explanation: "Alliance High School founded in 1926 by Alliance of missions.", difficulty: "medium" },
        { type: "mcq", stem: "Missionary society that opened Kijabe mission?",
          options: ["CMS","AIM","Methodists","Holy Ghost Fathers"], answerIndex: 1,
          explanation: "Africa Inland Mission founded by Peter Cameron Scott; Kijabe became their main centre.", difficulty: "hard" }
      ]
    },
    {
      id: "hist-f2-scramble", subjectId: "hist", form: 2, code: "F2.3",
      title: "Scramble for Africa & Colonisation", summary: "Causes, Berlin Conference, colonisation of Kenya.",
      prerequisites: "hist-f2-trade", estMinutes: 50,
      lessons: [
        { heading: "Scramble & Partition of Africa",
          body: `The **Scramble for Africa** (1881–1914) was the rapid colonisation of the African continent by European powers. Within ~30 years, almost the entire continent was conquered.\n\n**Causes of the Scramble:**\n1. **Economic** — Industrial Revolution needed raw materials (cotton, rubber, palm oil, minerals) and new markets for manufactured goods. Africa was rich in both.\n2. **Strategic/Rivalry** — European powers competing for prestige and global dominance. Britain vs France vs Germany vs Belgium.\n3. **Nationalism** — colonies = power; public celebrated colonial conquests.\n4. **Missionary factor** — missionaries had opened the interior; their reports interested home publics.\n5. **Scientific curiosity / exploration** — explorers like Livingstone, Stanley, Burton, Speke mapped Africa.\n6. **Humanitarian claims** — Europe claimed to want to end slave trade and 'civilise' Africa.\n7. **Internal African weakness** — fragmented political systems; some kings collaborated.\n\n**Berlin Conference (1884–1885):**\n• Called by **Otto von Bismarck** of Germany.\n• 14 European nations attended (no African representation).\n• Decisions:\n  1. **Principle of effective occupation** — a European power had to actually control a territory to claim it.\n  2. **Free trade** in the Congo basin.\n  3. **Notification** — powers had to inform each other of new claims.\n  4. **Freedom of navigation** on Niger and Congo rivers.\n  5. Act against slave trade.\n\n**Result:** Africa was carved up. Britain, France, Germany, Belgium, Portugal, Italy, Spain claimed colonies.\n\n**Colonisation of Kenya:**\n• **IBEAC (Imperial British East Africa Company)** — formed 1888; given royal charter to administer East Africa on Britain's behalf. Led by William Mackinnon.\n• IBEAC ran out of money and was unable to control the territory.\n• **In 1895** the British government declared a protectorate — **British East Africa Protectorate** (covering present-day Kenya).\n• Construction of **Uganda Railway** (1896–1901) from Mombasa to Kisumu (then Port Florence). Cost ~£5 million; called the 'Lunatic Express' by critics.\n• **White settlers** began arriving from 1903 — led by Lord Delamere. They took prime Kikuyu and Kalenjin land.\n• **Kenya Colony** declared in **1920** (after East Africa Protectorate became crown colony).\n\n**Methods of colonisation:**\n• **Treaties** — e.g. Maasai Treaty 1904, 1911 (displaced Maasai to southern reserves).\n• **Military conquest** — Nandi resistance crushed (1905-06, Koitalel arap Samoei killed); Giriama resistance (1913-14, Mekatilili wa Menza).\n• **Collaboration** — some kings (Nabongo Mumia of Wanga, Mumia) collaborated for protection.\n• **Construction of administrative posts** — chiefs appointed, taxes imposed.\n• **Use of divide and rule** — played ethnic groups against each other.`,
          keyPoints: "Scramble 1881-1914; causes: economic, strategic, nationalism\nBerlin Conference 1884-85: 'effective occupation' rule\nIBEAC 1888 → British Protectorate 1895 → Kenya Colony 1920\nUganda Railway 1896-1901; White settlers from 1903",
          examples: "Berlin Conference had NO African representatives — Africa carved up on European maps.\nLord Delamere's 1903 arrival began large-scale white settlement in Kenya's White Highlands.\nThe Nandi resistance led by Koitalel arap Samoei was crushed in 1905-06."
        }
      ],
      questions: [
        { type: "mcq", stem: "Years of the Berlin Conference?",
          options: ["1870-71","1884-85","1899-1900","1914-18"], answerIndex: 1,
          explanation: "Berlin Conference 1884-1885 in Germany.", difficulty: "easy" },
        { type: "mcq", stem: "Year the British East Africa Protectorate was declared?",
          options: ["1888","1895","1920","1963"], answerIndex: 1,
          explanation: "Britain declared the protectorate in 1895 after IBEAC failed.", difficulty: "medium" },
        { type: "mcq", stem: "Leader of the Nandi resistance against British?",
          options: ["Koitalel arap Samoei","Mekatilili wa Menza","Waiyaki wa Hinga","Mwangeka"], answerIndex: 0,
          explanation: "Koitalel led the Nandi resistance 1895-1905; killed by British in 1905.", difficulty: "medium" },
        { type: "mcq", stem: "Year Kenya became a Crown Colony?",
          options: ["1895","1920","1945","1963"], answerIndex: 1,
          explanation: "In 1920 the East Africa Protectorate became the Kenya Colony.", difficulty: "medium" },
        { type: "mcq", stem: "Uganda Railway was built between?",
          options: ["1890-1895","1896-1901","1910-1914","1920-1925"], answerIndex: 1,
          explanation: "Built 1896-1901 from Mombasa to Port Florence (Kisumu).", difficulty: "medium" },
        { type: "mcq", stem: "Leader of the Giriama resistance (1913-14)?",
          options: ["Mekatilili wa Menza","Waiyaki","Koitalel","Mekatilili"], answerIndex: 0,
          explanation: "Mekatilili wa Menza led the Giriama revolt against British forced labour and taxes.", difficulty: "medium" }
      ]
    },
    // FORM 3
    {
      id: "hist-f3-resistance", subjectId: "hist", form: 3, code: "F3.1",
      title: "African Responses to Colonisation", summary: "Resistance, collaboration, adaptation.",
      prerequisites: "hist-f2-scramble", estMinutes: 45,
      lessons: [
        { heading: "Resistance & Collaboration",
          body: `African responses to European colonisation fell into three categories: **resistance, collaboration, and adaptation**.\n\n**RESISTANCE movements in Kenya:**\n\n1. **Nandi Resistance (1895–1906)** — led by **Koitalel arap Samoei** (Orkoiyot/spiritual leader). Nandi attacked railway builders; British could not defeat them openly. British tricked Koitalel to a peace meeting in 1905 and killed him; Nandi were defeated and moved to reserves.\n\n2. **Giriama Resistance (1913–1914)** — led by **Mekatilili wa Menza** and Wanje wa Mwadori. Cause: forced labour, hut tax, conscription into WWI carrier corps. Mekatilili was exiled to Mumias but escaped back; led continued resistance. The Giriama were brutally suppressed.\n\n3. **Agiriama / Mijikenda resistance to recruitment for WWI.**\n\n4. **Bukusu Resistance (1895)** — led by **Omukutu wa Nameme** against British expedition. Bukusu warriors armed with spears and shields fought British with rifles.\n\n5. **Kikuyu Resistance** — led by **Waiyaki wa Hinga** (Dagoretti 1890s). Waiyaki was arrested, died in exile. Kikuyu lost land to settlers; tensions simmered into Mau Mau (1950s).\n\n6. **Somali resistance** in Northern Kenya — ongoing low-level resistance well into 20th century.\n\n**COLLABORATION (some leaders chose this strategy):**\n\n1. **Nabongo Mumia** of Wanga — let the British use his territory as a base to expand; appointed paramount chief; received British protection against neighbouring enemies.\n\n2. **Kikuyu chiefs like Kinyanjui wa Gathirimu** — worked with British; received land and authority.\n\n3. **Maasai laibons (Purko and Loita sections)** signed the 1904 and 1911 agreements moving them to reserves (Laikipia initially, then Narok/Kajiado). Not pure collaboration — effectively displacement.\n\n4. **Lugard-style 'indirect rule'** used African chiefs to administer on behalf of British.\n\n**ADAPTATION** — many Africans accommodated British rule while preserving key aspects of life:\n• Accepted education, Christianity, new crops.\n• Took advantage of economic opportunities.\n• Served in WWI carrier corps.\n• Migrated to cities for work.\n• Used the legal system to challenge colonial abuses.\n\n**Why some resisted and others collaborated:**\n• Military strength and organisation.\n• Past experience with foreigners.\n• Leadership personality.\n• Recognition that resistance would fail (small communities).\n• Hope for advantages from alliance.\n• Internal conflicts (some used Europeans against rivals).\n\n**Reasons for African defeat in resistance:**\n• Inferior weapons (spears vs Maxim guns).\n• Disunity among African groups.\n• Poor military strategy against well-trained armies.\n• Some communities collaborated with the British.\n• Diseases weakened populations.\n• Lack of communication among resisting groups.\n\n**Results of colonisation:**\n• Loss of land and independence.\n• Imposition of taxes (hut tax, poll tax).\n• Forced labour.\n• Introduction of cash crops.\n• Disruption of traditional life.\n• Beginning of nationalist awakening that led to independence decades later.`,
          keyPoints: "Three responses: resistance, collaboration, adaptation\nKey resisters: Koitalel (Nandi), Mekatilili (Giriama), Waiyaki (Kikuyu)\nKey collaborators: Nabongo Mumia (Wanga), some Kikuyu chiefs\nMaasai agreements 1904 & 1911 — effective displacement",
          examples: "Mekatilili wa Menza is honoured as a Kenyan heroine — twice exiled, twice escaped.\nWaiyaki wa Hinga was arrested by Capt. Frederick Lugard; died in exile at Kibwezi.\nNabongo Mumia's collaboration kept his Wanga kingdom relatively intact during colonial rule."
        }
      ],
      questions: [
        { type: "mcq", stem: "Leader of the Nandi resistance (1895-1906)?",
          options: ["Koitalel arap Samoei","Mekatilili wa Menza","Waiyaki wa Hinga","Nabongo Mumia"], answerIndex: 0,
          explanation: "Koitalel was the Orkoiyot of the Nandi; killed by British in 1905.", difficulty: "easy" },
        { type: "mcq", stem: "Mekatilili wa Menza led the...",
          options: ["Giriama resistance","Nandi resistance","Bukusu resistance","Somali resistance"], answerIndex: 0,
          explanation: "Mekatilili led the Giriama revolt 1913-1914.", difficulty: "easy" },
        { type: "mcq", stem: "Nabongo Mumia of Wanga chose to...",
          options: ["Resist","Collaborate","Adapt","Migrate"], answerIndex: 1,
          explanation: "Nabongo Mumia collaborated with the British for protection.", difficulty: "medium" },
        { type: "mcq", stem: "Maasai were moved to reserves in agreements of...",
          options: ["1885 and 1895","1904 and 1911","1920 and 1930","1945 and 1963"], answerIndex: 1,
          explanation: "1904 and 1911 Maasai agreements moved them from Laikipia to southern reserves.", difficulty: "medium" },
        { type: "mcq", stem: "Waiyaki wa Hinga was a resistance leader among the...",
          options: ["Kikuyu","Luo","Kalenjin","Luhya"], answerIndex: 0,
          explanation: "Waiyaki resisted British in the 1890s in Dagoretti.", difficulty: "medium" }
      ]
    },
    {
      id: "hist-f3-colonial", subjectId: "hist", form: 3, code: "F3.2",
      title: "Colonial Administration & Economy", summary: "Indirect rule, settler economy, land, labour, taxes.",
      prerequisites: "hist-f2-scramble", estMinutes: 50,
      lessons: [
        { heading: "Colonial Administration & Economy",
          body: `**Colonial administration system in Kenya:**\n\nKenya was governed from London through the **Colonial Office**. The local head was the **Governor** (assisted by Executive and Legislative Councils). Below the governor:\n• **Provincial Commissioners** (PCs) — over provinces.\n• **District Commissioners** (DCs) — over districts.\n• **District Officers** (DOs) — over divisions.\n• **Chiefs and headmen** — usually African appointees at the lowest level.\n\nThis was the "**indirect rule**" model — British ruled through appointed African chiefs (not traditional hereditary ones necessarily).\n\n**Settler economy:**\n\nFrom 1903, British settlers were encouraged to take up land in the **White Highlands** (Rift Valley, central Kenya). Famous settlers: **Lord Delamere** (pioneer of wheat, dairy, ranching).\n\nKey features:\n• Africans were pushed into 'Native Reserves' (Kikuyu, Maasai, Nandi, etc.).\n• Land taken by settlers — Africans became **squatters** on their ancestral land.\n• Africans had to carry a **kipande** (pass book) from 1919.\n• **Hut tax** (1901) and **Poll tax** (1910) — Africans forced to work in settler farms to pay.\n• African wages were extremely low.\n• Africans were barred from growing cash crops (coffee, tea, sisal) — settler monopoly.\n• Forced labour was common.\n• Settlers dominated the Legislative Council — pushing for white-ruled Kenya.\n\n**Education under colonial rule:**\n• **Phelps-Stokes Commission (1924)** — recommended separate education for Africans, Europeans, Asians.\n• African schools under mission control; government gave limited grants.\n• Few secondary schools for Africans — Alliance High (1926), Maseno.\n• Racism: separate curricula, facilities, lower funding for Africans.\n• Education was meant to produce low-level clerks and labourers — not leaders.\n\n**Urbanisation:**\n• Growth of Nairobi, Mombasa, Kisumu as administrative and trade centres.\n• Africans migrated to towns for work — but lived in segregated locations (e.g. Eastlands in Nairobi).\n• Pass laws controlled African movement.\n\n**Health:**\n• Western medicine introduced (hospitals in Nairobi, Mombasa).\n• Mostly for Europeans and Asians; Africans got mission hospitals.\n• Major campaigns against smallpox, sleeping sickness.\n\n**Transport:**\n• Uganda Railway (1896-1901) — Mombasa-Kisumu.\n• Branch lines to Thika (1913), Nanyuki, Kitale, Nyahururu.\n• Roads developed.\n\n**Effects of colonial economy on Africans:**\n• Loss of land and independence.\n• Disruption of traditional economy.\n• Forced wage labour.\n• Rural-urban migration; family separation.\n• New social classes — educated elite, workers.\n• Spread of Christianity and Western education.\n• Growth of nationalism among the educated.\n• foundations of post-colonial inequality.\n\n**World Wars impact:**\n• WWI (1914-1918) — Kenyan Africans served as **Carrier Corps** in East Africa campaign; many died of disease. Resentment over forced conscription.\n• WWII (1939-1945) — Kenyan Africans (King's African Rifles) served in Burma, India, Middle East. Returned politicised; exposed to ideas of freedom; demanded rights.\n\n**Key colonial policies/agreements:**\n• **Devonshire White Paper (1923)** — declared Kenya is 'primarily African territory'; settler demands for self-government rejected. (But often ignored in practice.)\n• **Carter Commission (1932-34)** — investigated Kikuyu land grievances; little action.\n• **Labour Welfare Office** created after WWII — better African wages (slowly).\n• **Lennox-Boyd Constitution (1958)** — increased African representation in LegCo.`,
          keyPoints: "Indirect rule through governors → PC → DC → DO → chiefs\nWhite Highlands taken by settlers; Africans pushed to reserves\nHut tax (1901), Poll tax (1910), Kipande (1919)\nDevonshire White Paper 1923 — 'Kenya is African territory'",
          examples: "Lord Delamere pioneered large-scale wheat farming in Rift Valley.\nThe Kikuyu Central Association (KCA) was formed in 1924 to fight land grievances.\nReturning WWII veterans like Waruhiu Itote (China) later became Mau Mau leaders."
        }
      ],
      questions: [
        { type: "mcq", stem: "System of colonial administration through African chiefs?",
          options: ["Direct rule","Indirect rule","Federalism","Democracy"], answerIndex: 1,
          explanation: "British used 'indirect rule' through appointed chiefs.", difficulty: "easy" },
        { type: "mcq", stem: "Year the hut tax was introduced in Kenya?",
          options: ["1895","1901","1910","1923"], answerIndex: 1,
          explanation: "Hut tax imposed in 1901 to force Africans into wage labour.", difficulty: "medium" },
        { type: "mcq", stem: "Document Africans had to carry from 1919?",
          options: ["Voter card","Kipande (pass book)","ID card","Work permit"], answerIndex: 1,
          explanation: "Kipande — registration certificate with fingerprints and employer info.", difficulty: "medium" },
        { type: "mcq", stem: "Famous pioneer British settler in Kenya?",
          options: ["Lord Delamere","Hugh Cholmondeley","Eliud Mathu","Jomo Kenyatta"], answerIndex: 0,
          explanation: "Lord Delamere arrived 1903 — pioneered wheat, dairy, ranching.", difficulty: "easy" },
        { type: "mcq", stem: "Devonshire White Paper (1923) declared that Kenya was...",
          options: ["White man's country","African territory","Asian colony","Independent"], answerIndex: 1,
          explanation: "It said Kenya was 'primarily African territory' — settler self-government rejected.", difficulty: "medium" },
        { type: "mcq", stem: "Africans were barred from growing which cash crops?",
          options: ["Maize","Beans","Coffee","Cassava"], answerIndex: 2,
          explanation: "Coffee, tea, sisal reserved for settlers — Africans not allowed to compete.", difficulty: "medium" }
      ]
    },
    {
      id: "hist-f3-ww", subjectId: "hist", form: 3, code: "F3.3",
      title: "World Wars & Impact on Kenya", summary: "WWI, WWII, Kenyan participation, consequences.",
      prerequisites: "hist-f3-colonial", estMinutes: 45,
      lessons: [
        { heading: "World Wars and Kenya",
          body: `Both World Wars had major effects on Kenya.\n\n**WORLD WAR I (1914-1918):**\n• Cause: Assassination of Archduke Franz Ferdinand of Austria-Hungary in Sarajevo (1914); complex alliance system dragged Europe into war.\n• Two sides: **Allies** (Britain, France, Russia, later USA, Italy) vs **Central Powers** (Germany, Austria-Hungary, Ottoman Empire).\n• East African campaign: German East Africa (Tanganyika) bordered British East Africa (Kenya). Fighting between British and German colonial forces.\n• **General Paul von Lettow-Vorbeck** (German commander) used guerrilla tactics; tied down large British forces for 4 years.\n• Kenya's contribution: Africans conscripted as **Carrier Corps** — porters carrying supplies; thousands died of disease, hunger, exhaustion.\n• Settlers fought on British side; some died.\n\n**Effects of WWI on Kenya:**\n• Heavy loss of African life (Carrier Corps).\n• Famine in some areas (labour shortage, locusts).\n• Resentment over conscription and forced labour.\n• Spread of Spanish flu (1918) — killed tens of thousands.\n• Returning servicemen brought ideas of equality.\n• Britain took over German East Africa (Tanganyika) as a mandate territory.\n• Settlers pushed for more land and self-government (frustrated by Devonshire Declaration 1923).\n• African nationalism began stirring — Harry Thuku formed **Young Kikuyu Association** in 1921 (later KCA 1924).\n\n**WORLD WAR II (1939-1945):**\n• Causes: Treaty of Versailles' harshness on Germany; rise of fascism (Hitler, Mussolini); Japanese militarism; failure of League of Nations.\n• Two sides: **Allies** (Britain, USSR, USA, France, China) vs **Axis** (Germany, Italy, Japan).\n• Kenyan contribution: **King's African Rifles (KAR)** — 75 000+ Kenyans served in Burma, India, Madagascar, Middle East, Ethiopia (against Italians).\n• Famous Kenyan soldiers: **Kipchoge Keino's relatives' generation; Waruhiu Itote (later "General China" of Mau Mau).**\n\n**Effects of WWII on Kenya:**\n• Returning African soldiers demanded rights — had fought for 'freedom' abroad but were second-class at home.\n• Exposure to Asian nationalism (Indian soldiers, Gandhi's movement).\n• Increased settler-African tensions.\n• Economic strain — inflation, food shortages.\n• Britain financially weakened — less able to maintain empire.\n• Stimulated nationalism — formation of **Kenya African Union (KAU)** in 1946.\n• Returning veterans (Itote, Dedan Kimathi) led Mau Mau in 1950s.\n• Britain began planning decolonisation after 1945.\n\n**Key African nationalist organisations:**\n• **Young Kikuyu Association (1921)** — Harry Thuku. Demanded end to forced labour, kipande, taxation. Thuku arrested 1922; demonstrations in Nairobi fired on, ~25 killed.\n• **Kikuyu Central Association (KCA, 1924)** — Joseph Kang'ethe, Jesse Kariuki. **Jomo Kenyatta** joined and became its secretary; went to London in 1929 to present Kikuyu land grievances.\n• **Piny Owacho (1931)** — Luo-based; **Oginga Odinga** was a member.\n• **Taita Hills Association (1939)** — defended Taita land rights.\n• **Ukamba Members Association (1938)** — Kamba members.\n• **North Kavirondo Central Association (1934)** — Luhya-Luo coalition.\n• **Kenya African Union (KAU, 1946)** — reorganised from KASU; led by James Gichuru, then Jomo Kenyatta (1947). Demanded African representation, land return, end to kipande.\n\n**Outcome:** WWII accelerated African nationalism, leading to Mau Mau uprising (1952-60) and eventually independence in 1963.`,
          keyPoints: "WWI: Carrier Corps, German East Africa campaign, Spanish flu 1918\nWWII: 75 000+ Kenyans in KAR; veterans led nationalism\nHarry Thuku 1921 → KCA 1924 → KAU 1946 (Kenyatta)\nWWII accelerated decolonisation",
          examples: "Waruhiu Itote served in WWII Burma campaign — became General China in Mau Mau.\nHarry Thuku was arrested on 15 March 1922 — demonstrations led to the first colonial massacre in Nairobi.\nJomo Kenyatta went to London in 1929 to present Kikuyu land grievances to the British government."
        }
      ],
      questions: [
        { type: "mcq", stem: "Year WWI began?",
          options: ["1905","1914","1918","1939"], answerIndex: 1,
          explanation: "WWI 1914-1918.", difficulty: "easy" },
        { type: "mcq", stem: "African porters in WWI East African campaign?",
          options: ["KAR","Carrier Corps","Askari","Boer scouts"], answerIndex: 1,
          explanation: "Carrier Corps carried supplies; many died of disease.", difficulty: "medium" },
        { type: "mcq", stem: "Year WWII ended?",
          options: ["1918","1939","1945","1952"], answerIndex: 2,
          explanation: "WWII 1939-1945.", difficulty: "easy" },
        { type: "mcq", stem: "Founder of Young Kikuyu Association (1921)?",
          options: ["Harry Thuku","Jomo Kenyatta","Oginga Odinga","James Gichuru"], answerIndex: 0,
          explanation: "Harry Thuku — first major Kenyan nationalist leader.", difficulty: "medium" },
        { type: "mcq", stem: "Year Kenya African Union (KAU) was formed?",
          options: ["1924","1946","1952","1963"], answerIndex: 1,
          explanation: "KAU formed 1946; Kenyatta became president in 1947.", difficulty: "medium" },
        { type: "mcq", stem: "Kenyans served in WWII mainly in which unit?",
          options: ["Carrier Corps","King's African Rifles","British Army","Royal Navy"], answerIndex: 1,
          explanation: "King's African Rifles (KAR) — fought in Burma, Ethiopia, Madagascar.", difficulty: "medium" }
      ]
    },
    // FORM 4
    {
      id: "hist-f4-maumau", subjectId: "hist", form: 4, code: "F4.1",
      title: "Mau Mau & Road to Independence", summary: "Causes, course, key figures, Operation Anvil.",
      prerequisites: "hist-f3-resistance", estMinutes: 60,
      lessons: [
        { heading: "Mau Mau & Decolonisation",
          body: `**Mau Mau uprising (1952–1960)** was the armed struggle that accelerated Kenya's independence. Also known as the **Kenya Land and Freedom Army (KLFA)**.\n\n**Causes:**\n1. **Land grievances** — Kikuyu lost prime land to settlers; pushed into overcrowded reserves.\n2. **Forced labour and low wages** on settler farms and in towns.\n3. **Kipande system** — Africans had to carry pass books.\n4. **Taxation** — hut and poll taxes forced Africans into wage labour.\n5. **Racial discrimination** — Africans barred from growing cash crops, from quality education, from certain areas.\n6. **Lack of political representation** — Africans under-represented in LegCo.\n7. **Failure of peaceful agitation** — KAU's peaceful petitions ignored; KCA banned in 1940.\n8. **Influence of returning WWII veterans** — had military skills and knew the white man wasn't invincible.\n9. **Oathing** — bound Kikuyu to solidarity for land and freedom.\n10. **Religious factor** — some Kikuyu Independent Churches rejected missionary-controlled Christianity.\n\n**Course of the uprising:**\n• **October 1952** — State of Emergency declared by Governor Evelyn Baring.\n• **Jomo Kenyatta arrested** (with 5 others — the "Kapenguria Six"): Achieng Oneko, Bildad Kaggia, Fred Kubai, Kung'u Karumba, Paul Ngei. Tried at Kapenguria; sentenced to 7 years imprisonment (1953-61).\n• **Forest fighters** — based in Mount Kenya and Aberdare forests. Main leaders:\n  - **Dedan Kimathi** (Field Marshal) — captured 1956, executed 1957.\n  - **Stanley Mathenge** (General)\n  - **Waruhiu Itote (General China)** — captured 1954, negotiated briefly.\n  - **Muthoni Kirima** — only female field marshal.\n• **Passive Wing** — supporters in reserves and towns who supplied the fighters.\n• **Operation Anvil (April 1954)** — British sealed off Nairobi, arrested ~20 000 Kikuyu, sent many to detention camps. Suspected Mau Mau sent to camps in Hola, Manyani, Athi River.\n• **Hola Massacre (March 1959)** — 11 detainees beaten to death by guards. Sparked international outrage.\n• **Lari Massacre (March 1953)** — Mau Mau killed ~120 Loyalist Kikuyu at Lari; revenge by security forces killed many more.\n\n**Brutality on both sides:**\n• Mau Mau killed African loyalists and some white settlers (~32 settlers, ~100 African policemen, ~1 800 loyalist civilians).\n• British tortured detainees; hundreds of executions; ~11 000 Mau Mau killed in action; ~25 000 died in detention/reserves; many more displaced.\n• ~1 million Kikuyu held in villages/enclosures.\n\n**End and impact:**\n• By 1956, forest fighters largely defeated.\n• State of Emergency ended **January 1960**.\n• Britain realised colony was ungovernable without African support.\n• Liberation leaders released (Kenyatta 1961).\n• Negotiations at **Lancaster House Conferences** (1960, 1962, 1963) — produced independence constitution.\n• **KANU** (1960) and **KADU** (1960) parties formed.\n\n**Road to independence:**\n• 1957 — first African elections to LegCo (8 elected). Leaders included **Oginga Odinga, Tom Mboya, Daniel arap Moi, Ronald Ngala, Masinde Muliro, Jaramogi Oginga**.\n• 1961 — KANU won elections but refused to form government until Kenyatta released.\n• 1962 — Lancaster House II; Majimbo (federal) constitution.\n• **1 June 1963** — Internal self-government (Madaraka Day); Kenyatta PM.\n• **12 December 1963** — Full independence (Jamhuri Day). Kenya joins Commonwealth.\n• **12 December 1964** — Republic declared; Kenyatta President. Kenya leaves Commonwealth briefly, rejoins later.\n\n**Key nationalist leaders:**\n• **Jomo Kenyatta** — father of the nation; first PM (1963) and President (1964-78).\n• **Oginga Odinga** — first VP (1963-66); later opposition leader.\n• **Tom Mboya** — trade unionist, founder of Kenya Federation of Labour; assassinated 1969.\n• **Daniel arap Moi** — second President (1978-2002).\n• **Ronald Ngala** — led KADU; first minister of cooperatives.\n• **Masinde Muliro** — Luhya leader; KADU then KANU.\n• **Jaramogi Odinga** — Luo leader; later founded KPU (1966).\n• **Pio Gama Pinto, Argwings Kodhek, Mbiyu Koinange, James Gichuru, Makhan Singh, Fred Kubai, Bildad Kaggia, Achieng Oneko, Paul Ngei** — other key figures.\n\n**Legacy of Mau Mau:**\n• Forced Britain to accelerate decolonisation.\n• Symbol of African resistance.\n• Controversial within Kenya — some see it as Kikuyu-centric; others as national struggle.\n• 2013 — British government apologised and paid compensation to 5 000+ Mau Mau veterans.\n• Mashujaa Day (October 20) honours all freedom fighters.`,
          keyPoints: "Mau Mau / KLFA 1952-1960\nKapenguria Six: Kenyatta + 5 others (1952-61)\nDedan Kimathi captured 1956, executed 1957\nMadaraka: 1 June 1963; Independence: 12 Dec 1963; Republic: 12 Dec 1964",
          examples: "The Kapenguria trial is famous as a colonial-era political trial.\nDedan Kimathi's statue on Kimathi Street, Nairobi, honours his leadership.\nMashujaa Day (formerly Kenyatta Day, October 20) honours all freedom fighters."
        }
      ],
      questions: [
        { type: "mcq", stem: "Year State of Emergency was declared?",
          options: ["1946","1952","1960","1963"], answerIndex: 1,
          explanation: "October 1952 — Governor Baring declared emergency.", difficulty: "easy" },
        { type: "mcq", stem: "The 'Kapenguria Six' were arrested in...",
          options: ["1952","1956","1960","1963"], answerIndex: 0,
          explanation: "Kenyatta + 5 others arrested October 1952.", difficulty: "medium" },
        { type: "mcq", stem: "Famous Mau Mau Field Marshal executed in 1957?",
          options: ["Dedan Kimathi","General China","Stanley Mathenge","Muthoni Kirima"], answerIndex: 0,
          explanation: "Kimathi captured 1956, executed February 1957.", difficulty: "easy" },
        { type: "mcq", stem: "Year Kenya gained full independence?",
          options: ["1 June 1963","12 December 1963","12 December 1964","1 June 1964"], answerIndex: 1,
          explanation: "12 December 1963 — Jamhuri Day.", difficulty: "easy" },
        { type: "mcq", stem: "Madaraka Day (internal self-government)?",
          options: ["12 Dec 1963","1 June 1963","12 Dec 1964","20 Oct 1963"], answerIndex: 1,
          explanation: "1 June 1963 — Kenyatta became PM.", difficulty: "medium" },
        { type: "mcq", stem: "Operation Anvil (1954) targeted...",
          options: ["Nairobi Kikuyu","Maasai reserves","Coastal Muslims","Settler farms"], answerIndex: 0,
          explanation: "April 1954 — British sealed Nairobi, arrested ~20 000 suspected Mau Mau.", difficulty: "medium" },
        { type: "mcq", stem: "Year Hola Massacre took place?",
          options: ["1953","1956","1959","1962"], answerIndex: 2,
          explanation: "March 1959 — 11 detainees killed; international outrage.", difficulty: "hard" }
      ]
    },
    {
      id: "hist-f4-independence", subjectId: "hist", form: 4, code: "F4.2",
      title: "Independent Kenya (1963–Present)", summary: "Kenyatta era, Moi era, multiparty, constitution.",
      prerequisites: "hist-f4-maumau", estMinutes: 55,
      lessons: [
        { heading: "Independent Kenya — Politics & Challenges",
          body: `**The Kenyatta Era (1963–1978):**\n\n• 1 June 1963: Internal self-government; Kenyatta PM.\n• 12 December 1963: Full independence.\n• 12 December 1964: Kenya became a Republic; Kenyatta President; left Commonwealth (rejoined 1965).\n\n**Major events:**\n• 1964: KADU dissolved and joined KANU — Kenya became de facto one-party state.\n• 1965: Sessional Paper No. 10 on African Socialism and Harambee — economic policy.\n• 1966: **Oginga Odinga** resigned as VP; formed **Kenya People's Union (KPU)**. KANU passed law requiring MPs who defected to seek re-election ('KPU law').\n• 1969: **Tom Mboya assassinated** (July 5). Riots in Kisumu when Kenyatta visited; KPU banned; Kenya became **de jure one-party state**.\n• 1969: New constitution cementing one-party state.\n• 1975: **JM Kariuki assassinated** (March 2). Outspoken critic of corruption; body found in Ngong Hills.\n• 1977: East African Community collapsed.\n• 1978: Kenyatta died; **Daniel arap Moi** became President (had been VP since 1967).\n\n**Achievements of Kenyatta era:**\n• Stability and economic growth (GDP grew ~6% p.a. in early years).\n• Expansion of education (free primary 1974, again 1979).\n• Harambee spirit — community self-help projects.\n• Land buying companies helped some Africans recover land.\n• Foreign investment and tourism grew.\n\n**Criticisms:**\n• Growing corruption and 'kihii' (ill-gotten wealth).\n• Political assassinations (Mboya, JM Kariuki).\n• Ethnic favouritism (Kikuyu dominance).\n• Growing gap between rich and poor.\n• Suppression of opposition.\n\n**The Moi Era (1978–2002):**\n• Moi declared **Nyayo philosophy** — peace, love, unity. Continued Kenyatta's policies with his own style.\n• 1982: Attempted coup (August 1) by Kenya Air Force — failed but Moi tightened control.\n• 1982: Constitution amendment made Kenya **de jure one-party state** (Section 2A).\n• Repression of dissidents — cells at Nyayo House (torture reports later).\n• 1986: Mwakenya crackdowns.\n• 1990: **Ouko assassination** (February 13). Foreign Minister Robert Ouko killed; major international scandal.\n• 1990: Calls for multiparty democracy — **Saba Saba rally (July 7, 1990)** led by Kenneth Matiba, Charles Rubia, Raila Odinga; violent protests; many arrested.\n• 1991: **Section 2A repealed** — Kenya returned to multiparty.\n• 1992: First multiparty elections; Moi won (opposition split among FORD-Kenya, FORD-Asili, DP).\n• 1997: Second multiparty elections; Moi won again.\n• 1998: US Embassy bombing in Nairobi (August 7) — 213+ killed, ~4 000 wounded; Al-Qaeda.\n• 2002: Moi constitutionally required to retire; supported Uhuru Kenyatta as successor.\n\n**The Kibaki Era (2002–2013):**\n• 2002: **Mwai Kibaki** (NARC) won — ending KANU's 39-year rule. Symbol of democratic transition.\n• 2003: Free Primary Education introduced — 1 million+ additional children enrolled.\n• 2003: Anti-Corruption chief John Githongo appointed (resigned 2005 amid Anglo Leasing scandal).\n• 2005: Constitution referendum — Wako Draft rejected (NO won).\n• 2007: Disputed election (December 27); violence Jan-Feb 2008 left ~1 200 dead, ~600 000 displaced. **Kofi Annan** mediated — coalition government; Raila Odinga PM, Kibaki President.\n• 2010: **New Constitution** promulgated August 27 — devolved 47 counties; bill of rights; reduced presidential powers.\n• 2013: First elections under new constitution — **Uhuru Kenyatta** won.\n\n**The Uhuru Era (2013–2022):**\n• Devolution implemented — 47 county governments with governors and assemblies.\n• SGR (Standard Gauge Railway) Nairobi-Mombasa opened 2017.\n• Huduma Number registration 2019 (controversial).\n• ICC cases against Uhuru and Ruto (2007-08 violence) — dropped 2014/2016.\n• COVID-19 pandemic 2020-2022.\n• 2022 election — **William Ruto** won (August), became 5th President.\n\n**The Ruto Era (2022-present):**\n• Bottom-up economic model.\n• Hustler Fund launched 2022.\n• Housing levy controversy.\n• Anti-government protests (2023-24) led by Raila Odinga over cost of living.\n\n**Key national achievements:**\n• Constitution 2010 — among the most progressive in Africa.\n• Devolution bringing services closer to people.\n• ICT revolution (M-Pesa 2007; tech hub in Nairobi 'Silicon Savannah').\n• Long-distance running dominance.\n• Conservation leadership — Wangari Maathai (Nobel 2004).\n\n**Continuing challenges:**\n• Corruption.\n• Youth unemployment.\n• High cost of living.\n• Tribalism.\n• Inequality.\n• Devolution teething problems.`,
          keyPoints: "Kenyatta 1963-78; Moi 1978-2002; Kibaki 2002-2013; Uhuru 2013-2022; Ruto 2022-\nKey events: 1969 KPU ban, 1982 coup attempt, 1991 multiparty, 2007-08 PEV, 2010 Constitution\n2010 Constitution: devolution, bill of rights, 47 counties",
          examples: "Wangari Maathai won the 2004 Nobel Peace Prize for her Green Belt Movement.\nM-Pesa launched by Safaricom in 2007 revolutionised mobile money globally.\nKibaki's free primary education doubled enrollment within a year."
        }
      ],
      questions: [
        { type: "mcq", stem: "Year Kenya became a Republic?",
          options: ["12 Dec 1963","12 Dec 1964","1 June 1963","1 June 1964"], answerIndex: 1,
          explanation: "12 December 1964 — Kenya became a Republic.", difficulty: "medium" },
        { type: "mcq", stem: "VP who became President in 1978?",
          options: ["Oginga Odinga","Daniel arap Moi","Mwai Kibaki","Uhuru Kenyatta"], answerIndex: 1,
          explanation: "Daniel arap Moi succeeded Kenyatta in 1978.", difficulty: "easy" },
        { type: "mcq", stem: "Year of attempted coup in Kenya?",
          options: ["1964","1982","1992","2007"], answerIndex: 1,
          explanation: "1 August 1982 — Kenya Air Force coup attempt failed.", difficulty: "medium" },
        { type: "mcq", stem: "Year Kenya returned to multiparty politics?",
          options: ["1982","1991","1997","2002"], answerIndex: 1,
          explanation: "Section 2A repealed in 1991; multiparty elections 1992.", difficulty: "medium" },
        { type: "mcq", stem: "Year new constitution was promulgated?",
          options: ["2005","2007","2010","2013"], answerIndex: 2,
          explanation: "August 27, 2010 — new constitution with devolution.", difficulty: "easy" },
        { type: "mcq", stem: "Number of devolved counties in Kenya?",
          options: ["8","14","47","290"], answerIndex: 2,
          explanation: "47 counties under the 2010 constitution.", difficulty: "medium" },
        { type: "mcq", stem: "First Kenyan Nobel Peace Prize winner?",
          options: ["Wangari Maathai","Ngugi wa Thiong'o","Tegla Loroupe","Kipchoge Keino"], answerIndex: 0,
          explanation: "Wangari Maathai won the Nobel Peace Prize in 2004.", difficulty: "medium" }
      ]
    },
    {
      id: "hist-f4-government", subjectId: "hist", form: 4, code: "F4.3",
      title: "Government of Kenya", summary: "Constitution, arms of government, devolution, citizenship.",
      prerequisites: "hist-f4-independence", estMinutes: 50,
      lessons: [
        { heading: "Government of Kenya — Constitution & Structure",
          body: `**The Constitution of Kenya (2010)** is the supreme law. It replaced the 1963 independence constitution (heavily amended since). Promulgated **27 August 2010** after a 2010 referendum.\n\n**Key features of the 2010 Constitution:**\n• Sovereignty of the people (Article 1).\n• Bill of Rights (Articles 19-59) — extensive rights: life, liberty, expression, assembly, equality, environment, social/economic rights.\n• Devolution — 47 county governments (Articles 174-200).\n• Separation of powers — Executive, Legislature, Judiciary.\n• Independent commissions — IEBC, Judicial Service Commission, Public Service Commission, EACC, KNHRC, etc.\n• Reduced presidential powers — requires approval of appointments; 2-term limit (10 years max).\n• Land reforms — community land recognised; National Land Commission.\n• Citizenship by birth cannot be revoked.\n• Recall of MPs; citizens' initiative.\n\n**Three arms of government (separation of powers):**\n\n**1. Executive** — implements laws.\n• **President** — Head of State and Government; Commander-in-Chief; elected for 5-year term, max 2 terms.\n• **Deputy President** — running mate.\n• **Cabinet** — 18-22 Cabinet Secretaries (not MPs); appointed by President with National Assembly approval.\n• **Attorney General** — chief legal advisor.\n• **Principal Secretaries** — head ministries.\n• **Public service** — civil servants implementing policy.\n\n**2. Legislature (Parliament)** — makes laws.\n• Bicameral: **National Assembly** (349 members: 290 elected from constituencies + 47 women reps + 12 nominated + Speaker + Deputy Speaker) AND **Senate** (67 members: 47 elected one per county + 16 women + 2 youth + 2 PWDs + Speaker).\n• National Assembly: represents people; appropriates money; oversight of executive.\n• Senate: represents counties; protects devolution; considers county-related bills.\n• Process: Bill → first reading → committee → second reading → committee of the whole → third reading → President's assent.\n\n**3. Judiciary** — interprets laws.\n• **Supreme Court** (Chief Justice + 6 judges) — highest court; hears presidential election petitions; constitutional interpretation appeals.\n• **Court of Appeal** (no fewer than 12 judges).\n• **High Court** — unlimited original jurisdiction; constitutional matters.\n• **Magistrate's Courts** — lower; civil and criminal cases.\n• **Kadhi Courts** — Islamic personal law for Muslims (marriage, divorce, inheritance).\n• Other courts: military courts, industrial court, environment court.\n• **Judicial Service Commission** — appoints judges.\n\n**Devolved government:**\n• 47 counties — each with **County Executive** (Governor + Deputy + Executive Committee) and **County Assembly** (MCAs).\n• Counties handle: health, agriculture, county roads, pre-primary education, trade, culture, water.\n• National government handles: foreign affairs, defence, security, education standards, national infrastructure.\n• Council of Governors (COG) coordinates.\n• County revenue: equitable share (≥15% of national revenue), own source taxes (e.g. parking, single business permits), conditional grants.\n\n**Independent commissions and offices:**\n• **IEBC** (Independent Electoral and Boundaries Commission) — elections.\n• **JSC** (Judicial Service Commission) — judiciary.\n• **PSC** (Public Service Commission).\n• **EACC** (Ethics and Anti-Corruption Commission).\n• **KNHRC** (Kenya National Human Rights Commission).\n• **CAJ** (Commission on Administrative Justice — Ombudsman).\n• **NGEC** (National Gender and Equality Commission).\n• **CRC** (Commission on Revenue Allocation).\n• **NLC** (National Land Commission).\n• **Auditor General**, **Controller of Budget**, **DPP** (Director of Public Prosecutions).\n\n**Citizenship:**\n• By birth — if born in Kenya with at least one Kenyan parent; cannot be revoked.\n• By registration — spouses of Kenyans, lawful residents 7 years, children adopted by Kenyans.\n• By naturalisation — 7 years lawful residence, good character, contribution.\n• Dual citizenship now permitted.\n\n**Rights and responsibilities of citizens:**\n• Rights: life, liberty, expression, assembly, religion, education, health, fair trial, vote, environment, work.\n• Responsibilities: obey laws, pay taxes, defend country, participate in governance, protect environment, promote national values.\n\n**Elections:**\n• Every 5 years (2nd Tuesday of August).\n• Universal suffrage 18+.\n• Votes: President, MP, Woman Rep, Senator, Governor, MCA — 6 ballots.\n• IEBC conducts; secret ballot.\n• To win presidency: 50%+1 and 25% in at least 24 counties; otherwise runoff.`,
          keyPoints: "Constitution 2010: Bill of Rights, devolution, separation of powers\nThree arms: Executive (President), Legislature (Parliament bicameral), Judiciary (Supreme Court highest)\n47 counties: Governor + Assembly; functions: health, agriculture, county roads, pre-primary\n6 ballots every 5 years; presidency needs 50%+1 AND 25% in 24 counties",
          examples: "The Supreme Court annulled the August 2017 presidential election — first in Africa.\nGovernor can be impeached by County Assembly + Senate.\nA person born to Kenyan parents abroad is still a Kenyan citizen by birth."
        }
      ],
      questions: [
        { type: "mcq", stem: "Supreme law of Kenya?",
          options: ["1963 Constitution","2010 Constitution","Penal Code","Acts of Parliament"], answerIndex: 1,
          explanation: "The 2010 Constitution is the supreme law.", difficulty: "easy" },
        { type: "mcq", stem: "Number of arms of government?",
          options: ["Two","Three","Four","Five"], answerIndex: 1,
          explanation: "Executive, Legislature, Judiciary — three arms with separation of powers.", difficulty: "easy" },
        { type: "mcq", stem: "Highest court in Kenya?",
          options: ["High Court","Court of Appeal","Supreme Court","Magistrate's Court"], answerIndex: 2,
          explanation: "Supreme Court is the apex court.", difficulty: "easy" },
        { type: "mcq", stem: "Number of counties in Kenya?",
          options: ["8","47","290","67"], answerIndex: 1,
          explanation: "47 counties, each with a governor and county assembly.", difficulty: "easy" },
        { type: "mcq", stem: "Maximum term for a President?",
          options: ["1 term of 7 years","2 terms of 5 years","3 terms of 4 years","No limit"], answerIndex: 1,
          explanation: "2 terms of 5 years each — max 10 years.", difficulty: "easy" },
        { type: "mcq", stem: "Courts handling Islamic personal law for Muslims?",
          options: ["Magistrate's Court","Kadhi Courts","Supreme Court","High Court"], answerIndex: 1,
          explanation: "Kadhi Courts handle marriage, divorce, inheritance for Muslims.", difficulty: "medium" },
        { type: "mcq", stem: "To win presidency, candidate needs...",
          options: ["Simple majority","50%+1 AND 25% in 24 counties","2/3 of votes","60% in 24 counties"], answerIndex: 1,
          explanation: "Article 138 — 50%+1 and 25% in at least 24 counties; else runoff.", difficulty: "medium" }
      ]
    }
  ]
};

export default HIST;
