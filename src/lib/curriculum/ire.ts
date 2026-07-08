// KCSE IRE (Islamic Religious Education) — KLB Form 1-4
import type { SubjectSeed } from "./types";

const IRE: SubjectSeed = {
  id: "ire", name: "IRE", emoji: "🕌", color: "#84CC16", order: 4,
  topics: [
    // FORM 1
    {
      id: "ire-f1-quran", subjectId: "ire", form: 1, code: "F1.1",
      title: "The Holy Qur'an", summary: "Definition, revelation, compilation, divisions, importance.",
      prerequisites: "", estMinutes: 40,
      lessons: [
        { heading: "The Holy Qur'an — Revelation & Compilation",
          body: `The **Qur'an** is the literal word of Allah (SWT), revealed to Prophet **Muhammad (SAW)** through **Angel Jibril (AS)** over a period of approximately **23 years** — beginning in the cave of **Hira** during the month of **Ramadhan** when the Prophet was 40 years old.\n\nThe first revelation was **Surah Al-Alaq (verses 1-5)**: "Read in the name of your Lord who created..."\n\n**Stages of compilation:**\n1. **During the Prophet's lifetime** — scribes (Zaid bin Thabit and others) wrote revelations on palm leaves, parchment, bone, and leather. Many Companions memorised the entire Qur'an.\n2. **During Abu Bakr's caliphate** — after the Battle of Yamama (in which many *huffaz* died), Umar suggested compiling the Qur'an into one book. Zaid bin Thabit led the effort.\n3. **During Uthman's caliphate** — variations in recitation emerged; Uthman ordered a standardised copy based on the Quraysh dialect and distributed it across the Muslim world.\n\n**Divisions of the Qur'an:**\n• **114 surahs** (chapters).\n• **30 juz** (parts) — used for daily reading in Ramadhan.\n• **60 hizb** (each juz = 2 hizb).\n• **Ayat** (verses) — total approximately 6,236.\n\n**Categories of surahs:**\n• **Makkan surahs** (86) — revealed before Hijra; focus on **aqidah** (Tawheed, hereafter, stories of prophets).\n• **Madinan surahs** (28) — revealed after Hijra; focus on **laws, social relations, family, jihad, governance**.\n\n**Importance of the Qur'an:**\n• Final divine revelation — confirms and corrects previous scriptures (Tawrat, Injil, Zabur).\n• Source of law (Shariah) and guidance for all aspects of life.\n• Preserved unchanged — Allah promises its protection (Surah Al-Hijr 15:9).\n• Healing and mercy for believers.\n• Literary miracle (I'jaz) — its Arabic is inimitable.`,
          keyPoints: "Revealed over 23 years; first Surah Al-Alaq in Hira\nCompiled under Abu Bakr; standardised under Uthman\n114 surahs, 30 juz, ~6,236 ayat\nMakkan: aqidah; Madinan: laws",
          examples: "Juz 'Amma (30th juz) contains short Makkan surahs memorised by children first.\nThe Basmalah ('Bismillah...') appears at the start of every surah except Surah At-Tawbah."
        }
      ],
      questions: [
        { type: "mcq", stem: "Angel who brought the Qur'an to Prophet Muhammad (SAW)?",
          options: ["Mikail","Israfil","Jibril","Izrail"], answerIndex: 2,
          explanation: "Angel Jibril (Gabriel) was the messenger of revelation.", difficulty: "easy" },
        { type: "mcq", stem: "First surah revealed to the Prophet?",
          options: ["Al-Fatiha","Al-Alaq","Al-Ikhlas","An-Nas"], answerIndex: 1,
          explanation: "Surah Al-Alaq, verses 1-5, was revealed in the cave of Hira.", difficulty: "easy" },
        { type: "mcq", stem: "Caliph under whom the Qur'an was first compiled into one book?",
          options: ["Umar","Uthman","Abu Bakr","Ali"], answerIndex: 2,
          explanation: "Abu Bakr ordered compilation after the Battle of Yamama.", difficulty: "medium" },
        { type: "mcq", stem: "Caliph who standardised the Qur'an into one dialect?",
          options: ["Abu Bakr","Umar","Uthman","Ali"], answerIndex: 2,
          explanation: "Uthman standardised recitation and distributed copies across the Muslim world.", difficulty: "medium" },
        { type: "mcq", stem: "Total number of surahs in the Qur'an?",
          options: ["100","114","120","99"], answerIndex: 1,
          explanation: "The Qur'an has 114 surahs.", difficulty: "easy" },
        { type: "mcq", stem: "Makkan surahs mainly focus on...",
          options: ["Laws and trade","Aqidah (Tawheed and hereafter)","Family matters","Government"], answerIndex: 1,
          explanation: "Makkan surahs establish the foundations of faith.", difficulty: "medium" }
      ]
    },
    {
      id: "ire-f1-tawheed", subjectId: "ire", form: 1, code: "F1.2",
      title: "Tawheed (Oneness of Allah)", summary: "Categories, importance, shirk and its consequences.",
      prerequisites: "ire-f1-quran", estMinutes: 35,
      lessons: [
        { heading: "Tawheed — Oneness of Allah",
          body: `**Tawheed** means affirming the absolute oneness of Allah in His essence, attributes, and worship. It is the core of Islamic faith and the first pillar of Islam (the **Shahadah**: *La ilaha illa Allah* — there is no god but Allah).\n\n**Three categories of Tawheed:**\n1. **Tawheed ar-Rububiyyah** (Oneness of Lordship) — Allah alone creates, sustains, and controls everything. He has no partner in His actions.\n2. **Tawheed al-Asma wa as-Sifat** (Oneness of Names and Attributes) — Allah's names and attributes are unique; none compare to Him (Surah Ash-Shura 42:11). We affirm what He affirmed, without distortion or comparison.\n3. **Tawheed al-Uluhiyyah / al-Ibadah** (Oneness of Worship) — all worship (prayer, fasting, dua, sacrifice, vows) must be directed to Allah alone.\n\n**Shirk** is the opposite of Tawheed — associating partners with Allah. It is the **greatest sin** in Islam; if unrepented, it is unforgivable (Surah An-Nisa 4:48).\n\n**Types of shirk:**\n• **Shirk al-Akbar** (major) — worshipping others besides Allah (idols, saints, graves).\n• **Shirk al-Asghar** (minor) — showing off (riyaa), swearing by other than Allah.\n• **Shirk al-Khafi** (hidden) — relying on worldly means while forgetting Allah.\n\n**Importance of Tawheed:**\n• Foundation of Islamic faith and the purpose of creation.\n• Leads to Paradise; saves from Hellfire.\n• Brings unity of the Muslim ummah.\n• Liberation from servitude to anything but Allah.\n\n**Pillars of Shahadah:**\n1. *La ilaha* — negation: there is no deity worthy of worship.\n2. *Illa Allah* — affirmation: except Allah.`,
          keyPoints: "Tawheed = Oneness of Allah in Lordship, Names/Attributes, Worship\nShirk = opposite — associating partners; unforgivable if unrepented\nShahadah: La ilaha illa Allah",
          examples: "Praying to a saint at a grave is shirk al-akbar.\nPraying to show off is shirk al-asghar.\nA Muslim wears a charm only for Allah's protection, not for the charm itself."
        }
      ],
      questions: [
        { type: "mcq", stem: "Tawheed means...",
          options: ["Oneness of Allah","Five daily prayers","Pilgrimage","Fasting"], answerIndex: 0,
          explanation: "Tawheed is affirming the absolute oneness of Allah.", difficulty: "easy" },
        { type: "mcq", stem: "Number of categories of Tawheed?",
          options: ["Two","Three","Four","Five"], answerIndex: 1,
          explanation: "Rububiyyah, Asma wa Sifat, Uluhiyyah — three categories.", difficulty: "easy" },
        { type: "mcq", stem: "Tawheed of worship is called...",
          options: ["Rububiyyah","Asma wa Sifat","Uluhiyyah / Ibadah","Tawakkul"], answerIndex: 2,
          explanation: "Uluhiyyah = all worship directed to Allah alone.", difficulty: "medium" },
        { type: "mcq", stem: "The greatest sin in Islam is...",
          options: ["Murder","Shirk","Theft","Lying"], answerIndex: 1,
          explanation: "Shirk is the only sin Allah may not forgive if unrepented.", difficulty: "easy" },
        { type: "mcq", stem: "Praying to a saint at a grave is an example of...",
          options: ["Tawheed","Shirk al-Akbar","Shirk al-Asghar","Bid'ah"], answerIndex: 1,
          explanation: "Major shirk — directing worship to other than Allah.", difficulty: "medium" }
      ]
    },
    {
      id: "ire-f1-pilars", subjectId: "ire", form: 1, code: "F1.3",
      title: "Pillars of Islam (Arkan al-Islam)", summary: "Shahadah, Salah, Zakah, Sawm, Hajj.",
      prerequisites: "ire-f1-tawheed", estMinutes: 50,
      lessons: [
        { heading: "The Five Pillars of Islam",
          body: `The **Pillars of Islam** (Arkan al-Islam) are the five foundational acts of worship. The Prophet (SAW) said: "Islam is built on five..."\n\n**1. Shahadah (Declaration of Faith)**\n*La ilaha illa Allah, Muhammadur Rasul Allah.* — "There is no god but Allah, and Muhammad is the Messenger of Allah."\n• The foundation of Islam; entry point to the faith.\n• Sincerely believed in the heart, said with the tongue.\n\n**2. Salah (Prayer)**\n• Five daily prayers: **Fajr** (dawn, 2 rakah), **Dhuhr** (noon, 4), **Asr** (afternoon, 4), **Maghrib** (sunset, 3), **Isha** (night, 4).\n• Performed facing the **Qibla** (Ka'bah in Makkah).\n• Requires **wudu** (ablution) — wash hands, mouth, nose, face, arms, head, ears, feet.\n• Conditions: cleanliness, covering awrah, facing qibla, correct time, intention.\n• Friday congregational **Jumu'ah** prayer replaces Dhuhr for men.\n\n**3. Zakah (Obligatory Charity)**\n• 2.5% of accumulated wealth above the **nisab** (minimum threshold ≈ 85g of gold) held for one lunar year.\n• Given to specific categories (Surah At-Tawbah 9:60): the poor, needy, zakah collectors, those whose hearts are to be reconciled, slaves, debtors, in the way of Allah, stranded travellers.\n• Purifies wealth; reduces inequality.\n\n**4. Sawm (Fasting in Ramadhan)**\n• No food, drink, or marital relations from **Fajr to Maghrib**.\n• Obligatory on every adult, sane Muslim (with exceptions: sick, travellers, pregnant/nursing women, menstruating women, children, elderly).\n• Make up missed fasts later; elderly may feed the poor instead.\n\n**5. Hajj (Pilgrimage to Makkah)**\n• Obligatory once in a lifetime on those who are physically and financially able.\n• Performed in the month of **Dhul-Hijjah**.\n• Rites include: **Ihram**, **Tawaf** (7 circuits around Ka'bah), **Sa'i** (between Safa and Marwah), **Arafat** (standing on 9th Dhul-Hijjah), **Muzdalifah**, **Mina** (stoning the jamarat), **Eid al-Adha** sacrifice.`,
          keyPoints: "5 Pillars: Shahadah, Salah, Zakah, Sawm, Hajj\nSalah: 5 daily prayers; Zakah: 2.5%; Sawm: Ramadhan; Hajj: once in lifetime\nWudu required before salah",
          examples: "A Muslim who owns wealth above the nisab for a year must pay 2.5% as zakah.\nFajr has 2 rakah; Maghrib has 3; the others have 4.\nA traveller may shorten 4-rakah prayers to 2 (qasr)."
        }
      ],
      questions: [
        { type: "mcq", stem: "Number of obligatory daily prayers?",
          options: ["3","5","7","2"], answerIndex: 1,
          explanation: "Fajr, Dhuhr, Asr, Maghrib, Isha — five daily prayers.", difficulty: "easy" },
        { type: "mcq", stem: "Number of rakah in Maghrib prayer?",
          options: ["2","3","4","7"], answerIndex: 1,
          explanation: "Maghrib is the only daily prayer with 3 rakah.", difficulty: "easy" },
        { type: "mcq", stem: "Percentage of wealth paid as Zakah?",
          options: ["1%","2.5%","5%","10%"], answerIndex: 1,
          explanation: "Zakah is 2.5% of accumulated wealth above nisab held for a year.", difficulty: "easy" },
        { type: "mcq", stem: "Month in which fasting is obligatory?",
          options: ["Muharram","Ramadhan","Rajab","Dhul-Hijjah"], answerIndex: 1,
          explanation: "Ramadhan is the month of obligatory fasting.", difficulty: "easy" },
        { type: "mcq", stem: "Pilgrimage to Makkah is obligatory...",
          options: ["Every year","Once in a lifetime","Five times","Optional always"], answerIndex: 1,
          explanation: "Hajj is obligatory once in a lifetime for those who are able.", difficulty: "easy" },
        { type: "mcq", stem: "Number of circuits in Tawaf?",
          options: ["5","7","10","12"], answerIndex: 1,
          explanation: "Tawaf is 7 circuits around the Ka'bah.", difficulty: "medium" }
      ]
    },
    {
      id: "ire-f1-prophets", subjectId: "ire", form: 1, code: "F1.4",
      title: "Prophets & Messengers", summary: "Why Allah sent prophets; 25 mentioned; Ulul-Azm.",
      prerequisites: "ire-f1-tawheed", estMinutes: 40,
      lessons: [
        { heading: "Prophethood (Risalah)",
          body: `**Risalah** (Prophethood) is Allah's way of guiding humanity. Prophets are chosen by Allah to deliver His message. They are **infallible** (ma'sum) in conveying revelation — they do not commit major sins.\n\n**Why Allah sent prophets:**\n• To guide humanity to the truth (Tawheed).\n• To teach laws and worship.\n• To be role models of good character.\n• To give glad tidings (Paradise) and warnings (Hellfire).\n• To establish justice on earth.\n\n**Difference between Nabi and Rasul:**\n• **Nabi** (Prophet) — receives revelation for himself; not necessarily with a new law.\n• **Rasul** (Messenger) — receives revelation AND a new scripture/law to convey to a nation.\n• All messengers are prophets, but not all prophets are messengers.\n\n**25 prophets mentioned in the Qur'an** including: Adam, Nuh, Ibrahim, Ismail, Ishaq, Yaqub, Yusuf, Musa, Harun, Dawud, Sulaiman, Zakariyya, Yahya, Isa, Muhammad (peace be upon them all).\n\n**Ulul-Azm** — the five greatest messengers who showed extraordinary perseverance:\n1. **Nuh (AS)** — preached 950 years; built the Ark; the Great Flood.\n2. **Ibrahim (AS)** — friend of Allah (Khalilullah); rebuilt the Ka'bah with son Ismail.\n3. **Musa (AS)** — spoke to Allah directly (Kalimullah); received the Tawrat; led Israelites out of Egypt.\n4. **Isa (AS)** — born of Maryam (virgin birth); performed miracles by Allah's will; received the Injil; will return before the Day of Judgement.\n5. **Muhammad (SAW)** — the final messenger (Khataman Nabiyyin); received the Qur'an; message for all humanity until the end of time.\n\n**Finality of Prophethood:** Muhammad (SAW) is the last prophet. No prophet will come after him. Belief in this is part of faith.\n\n**Miracles (Mu'jizat):** given by Allah to prophets to prove their truthfulness. E.g. Nuh's Ark, Ibrahim's survival of fire, Musa's staff turning to snake, Isa raising the dead, the Qur'an for Muhammad (SAW).`,
          keyPoints: "25 prophets in Qur'an; 5 Ulul-Azm\nRasul = messenger with new law; Nabi = prophet without new law\nMuhammad (SAW) is the final prophet\nMiracles prove prophethood",
          examples: "Musa's staff became a snake before Pharaoh — mu'jizah.\nIbrahim (AS) survived being thrown into fire by Namrud.\nThe Qur'an is itself a continuing miracle — unchanged for 1400+ years."
        }
      ],
      questions: [
        { type: "mcq", stem: "Number of prophets named in the Qur'an?",
          options: ["20","25","30","40"], answerIndex: 1,
          explanation: "25 prophets are mentioned by name in the Qur'an.", difficulty: "easy" },
        { type: "mcq", stem: "Final prophet in Islam?",
          options: ["Isa (AS)","Musa (AS)","Muhammad (SAW)","Ibrahim (AS)"], answerIndex: 2,
          explanation: "Muhammad (SAW) is Khataman Nabiyyin — the seal of the prophets.", difficulty: "easy" },
        { type: "mcq", stem: "A 'Rasul' is...",
          options: ["A prophet without scripture","A messenger with new law/scripture","An angel","A companion"], answerIndex: 1,
          explanation: "Rasul receives both revelation and a new scripture to convey.", difficulty: "medium" },
        { type: "mcq", stem: "Number of Ulul-Azm messengers?",
          options: ["3","5","7","12"], answerIndex: 1,
          explanation: "Nuh, Ibrahim, Musa, Isa, Muhammad (peace be upon them) — five Ulul-Azm.", difficulty: "medium" },
        { type: "mcq", stem: "Prophet known as 'Khalilullah' (Friend of Allah)?",
          options: ["Musa","Ibrahim","Nuh","Isa"], answerIndex: 1,
          explanation: "Ibrahim (AS) is called Khalilullah.", difficulty: "medium" }
      ]
    },
    {
      id: "ire-f1-muhammad", subjectId: "ire", form: 1, code: "F1.5",
      title: "Life of Prophet Muhammad (SAW)", summary: "Birth, prophethood, Hijra, Madinan period, legacy.",
      prerequisites: "ire-f1-prophets", estMinutes: 50,
      lessons: [
        { heading: "Seerah — Life of Prophet Muhammad (SAW)",
          body: `**Lineage:** Muhammad (SAW) was born in Makkah in **570 CE** (Year of the Elephant). Father: **Abdullah** (died before his birth). Mother: **Aminah** (died when he was 6). Grandfather: **Abdul Muttalib** (died when he was 8). Uncle: **Abu Talib** raised him.\n\n**Tribe:** Quraysh; clan: Banu Hashim.\n\n**Early life:** Worked as a shepherd; travelled with trade caravans to Syria. Known as **Al-Amin** (the trustworthy) for his honesty. At 25, he married **Khadijah (RA)**, a wealthy widow aged 40 — she was the first to believe in him.\n\n**Prophethood:** At age 40 (610 CE), during meditation in the **Cave of Hira**, Angel Jibril appeared and revealed the first verses of **Surah Al-Alaq**. Khadijah believed first, then **Ali** (his cousin, 10 yrs), then **Zaid bin Thabit**, then **Abu Bakr** (his closest friend).\n\n**Makkan period (610–622 CE):**\n• Preached secretly for 3 years, then openly.\n• Faced severe persecution from Quraysh.\n• Some Companions migrated to Abyssinia (Ethiopia) under Najashi's protection.\n• Boycott of Banu Hashim — three years of starvation.\n• Year of Sorrow (619 CE) — deaths of Abu Talib and Khadijah.\n\n**Hijra (622 CE):** Migration to Madinah (then Yathrib) after invitation from its people. This marks the start of the Islamic calendar (1 AH).\n\n**Madinan period (622–632 CE):**\n• Built the first mosque (Masjid Quba).\n• Constitution of Madinah — united the tribes.\n• Battles: Badr (624, victory), Uhud (625, setback), Khandaq/Trench (627, defensive), Conquest of Makkah (630, bloodless).\n• Treaty of Hudaybiyyah (628) — 10-year peace, allowed peaceful preaching.\n• Farewell Pilgrimage (632 CE) — final khutbah at Arafat.\n• Died in Madinah on 12th Rabi al-Awwal, 11 AH (632 CE), aged 63.\n\n**Legacy:**\n• Final messenger — message for all humanity.\n• Perfect character — role model (Surah Al-Ahzab 33:21).\n• United Arabia under Islam within 23 years.\n• Established a just society based on Tawheed, brotherhood, and law.`,
          keyPoints: "Born 570 CE Makkah; first revelation age 40 in Hira\nHijra 622 CE → start of Islamic calendar\nKey battles: Badr, Uhud, Khandaq, Conquest of Makkah\nDied 11 AH / 632 CE in Madinah",
          examples: "First 4 Caliphs (Rashidun): Abu Bakr, Umar, Uthman, Ali.\nBilal (RA) — first muezzin, formerly an Abyssinian slave freed by Abu Bakr.\nThe Farewell Khutbah outlined universal human rights and racial equality."
        }
      ],
      questions: [
        { type: "mcq", stem: "Year the Prophet was born?",
          options: ["570 CE","622 CE","632 CE","610 CE"], answerIndex: 0,
          explanation: "Born in 570 CE — the Year of the Elephant.", difficulty: "easy" },
        { type: "mcq", stem: "First wife of the Prophet (SAW)?",
          options: ["Aisha","Khadijah","Sawdah","Hafsa"], answerIndex: 1,
          explanation: "Khadijah (RA) was his first wife and first believer.", difficulty: "easy" },
        { type: "mcq", stem: "Age at which Muhammad (SAW) received prophethood?",
          options: ["25","30","40","63"], answerIndex: 2,
          explanation: "He received revelation at age 40 in the Cave of Hira.", difficulty: "easy" },
        { type: "mcq", stem: "Hijra marks the beginning of...",
          options: ["The Islamic calendar","The Qur'an","Fasting","Hajj"], answerIndex: 0,
          explanation: "Hijra (622 CE) = year 1 AH of the Islamic calendar.", difficulty: "easy" },
        { type: "mcq", stem: "First battle fought by the Muslims?",
          options: ["Uhud","Badr","Khandaq","Hunayn"], answerIndex: 1,
          explanation: "Battle of Badr (624 CE) — first major Muslim victory.", difficulty: "medium" },
        { type: "mcq", stem: "First man to believe in the Prophet (SAW)?",
          options: ["Umar","Ali","Abu Bakr","Zaid"], answerIndex: 2,
          explanation: "Abu Bakr (RA) was his closest friend and first adult male believer.", difficulty: "medium" }
      ]
    },
    // FORM 2
    {
      id: "ire-f2-fiqh", subjectId: "ire", form: 2, code: "F2.1",
      title: "Fiqh — Taharah & Salah", summary: "Purification, wudu, ghusl, prayer rules.",
      prerequisites: "ire-f1-pilars", estMinutes: 50,
      lessons: [
        { heading: "Taharah (Purification) & Salah Rules",
          body: `**Taharah** (purification) is the key to prayer. "Cleanliness is half of faith" (Hadith). Two types:\n1. **Taharah haqiqiyyah** — physical removal of impurity (najasah) with water.\n2. **Taharah hukmiyyah** — ritual purity (wudu, ghusl, tayammum).\n\n**Types of water for purification:**\n• **Mutlaq** (pure and purifying) — rain, well, river, sea water.\n• **Muqayyad** (used water) — already used for wudu; cannot purify.\n• **Najis** — mixed with impurity.\n\n**Wudu (ablution):** Steps (Surah Al-Ma'idah 5:6):\n1. Niyyah (intention).\n2. Say Bismillah.\n3. Wash hands to wrists (3×).\n4. Rinse mouth (3×).\n5. Rinse nose (3×).\n6. Wash face (3×).\n7. Wash arms to elbows, right first (3×).\n8. Wipe head and ears (1×).\n9. Wash feet to ankles, right first (3×).\n\n**Nullifiers of wudu:**\n• Anything exiting from front or back passages (urine, stool, wind).\n• Deep sleep.\n• Loss of consciousness.\n• Touching the opposite sex with desire (according to some schools).\n• Vomiting large amounts.\n\n**Ghusl** (full bath) — obligatory after: intimacy, menstruation, childbirth, post-natal bleeding, ejaculation. Steps: niyyah, wash hands, wash private parts, full wudu, pour water over body (right side first), rinse three times.\n\n**Tayammum** (dry ablution) — when water is unavailable or its use is harmful. Use clean earth/sand; strike once, wipe face and hands.\n\n**Salah conditions:**\n• Islam, sanity, age of discernment (tamyeez).\n• Cleanliness (body, clothes, place).\n• Covering awrah.\n• Facing qibla.\n• Correct time.\n• Niyyah.\n\n**Awrah for prayer:**\n• Male: navel to knee.\n• Female: entire body except face and hands.`,
          keyPoints: "Taharah = purification (key to salah)\nWudu: 9 steps; nullified by anything exiting body\nGhusl: after intimacy, menstruation, ejaculation\nTayammum: when no water or harmful\nMale awrah: navel-knee; Female: all except face/hands",
          examples: "A traveller on a dusty road may perform tayammum if water is more than 1 km away.\nBlood from a wound breaks wudu according to most scholars.\nA menstruating woman cannot perform salah or touch the Qur'an — she makes up fasts but not prayers."
        }
      ],
      questions: [
        { type: "mcq", stem: "Taharah means...",
          options: ["Prayer","Purification","Charity","Fasting"], answerIndex: 1,
          explanation: "Taharah = purification, both physical and ritual.", difficulty: "easy" },
        { type: "mcq", stem: "Tayammum is performed when...",
          options: ["After eating","No water or water is harmful","Before prayer always","On Fridays"], answerIndex: 1,
          explanation: "Tayammum replaces wudu when water is unavailable or harmful.", difficulty: "easy" },
        { type: "mcq", stem: "Awrah of a male in salah is...",
          options: ["Whole body","Navel to knee","Chest down","Shoulders to knee"], answerIndex: 1,
          explanation: "Male awrah: from navel to knee.", difficulty: "medium" },
        { type: "mcq", stem: "Which does NOT break wudu?",
          options: ["Sleeping deeply","Passing wind","Touching the Qur'an","Vomiting much"], answerIndex: 2,
          explanation: "Touching the Qur'an requires wudu as a respect, but doesn't break wudu.", difficulty: "medium" },
        { type: "mcq", stem: "Number of times to wash each part in wudu?",
          options: ["Once","Twice","Three times","Once is enough"], answerIndex: 2,
          explanation: "Sunnah is 3 times; once is obligatory.", difficulty: "medium" }
      ]
    },
    {
      id: "ire-f2-akhlaq", subjectId: "ire", form: 2, code: "F2.2",
      title: "Akhlaq (Moral Conduct)", summary: "Islamic ethics, character, manners, prohibited behaviors.",
      prerequisites: "ire-f1-tawheed", estMinutes: 40,
      lessons: [
        { heading: "Akhlaq — Islamic Character & Ethics",
          body: `**Akhlaq** refers to moral character, manners, and ethical conduct. The Prophet (SAW) said: "I was sent to perfect good character." Good akhlaq is a sign of complete faith.\n\n**Virtues encouraged in Islam:**\n• **Sidq** (truthfulness) — always speak the truth; truthfulness leads to Paradise.\n• **Amanah** (trustworthiness) — fulfil promises; return items entrusted to you.\n• **Adl** (justice) — be fair even against yourself or relatives (Surah An-Nisa 4:135).\n• **Rahmah** (mercy) — show mercy to receive Allah's mercy.\n• **Sabr** (patience) — in worship, hardship, and avoiding sin.\n• **Shukr** (gratitude) — thank Allah for His blessings.\n• **Haya** (modesty) — "Haya is part of faith."\n• **Tawadu'** (humility) — don't be arrogant.\n• **Birr al-walidayn** (kindness to parents) — mentioned right after Tawheed in the Qur'an.\n• **Silat ar-rahim** (keeping family ties) — severs one's provision if broken.\n• **Sadaqah** (voluntary charity) — even a smile is charity.\n\n**Prohibited behaviours:**\n• **Kizb** (lying) — leads to wickedness.\n• **Gheebah** (backbiting) — mentioning what your brother dislikes; like eating his flesh.\n• **Namimah** (tale-bearing) — carrying stories between people to cause conflict.\n• **Hasad** (envy) — destroys good deeds like fire destroys wood.\n• **Ghadab** (excessive anger) — the strong person controls anger.\n• **Bukhl** (stinginess) — opposed to generosity.\n• **Takabbur** (arrogance) — "Whoever has an atom's weight of arrogance will not enter Paradise."\n• **Riya** (showing off) — minor shirk in worship.\n\n**Relations:**\n• Neighbours — "Jibril kept reminding me about the neighbour until I thought they would inherit."\n• Orphans — care for them; the Prophet (SAW) and his household will be in Paradise.\n• The poor — feed them, treat them with dignity.\n• Non-Muslims — deal justly and kindly (Surah Al-Mumtahanah 60:8).\n\n**The Prophet's character:** He was the walking Qur'an (Aisha RA). Patient, forgiving, generous, gentle, truthful — the perfect role model.`,
          keyPoints: "Akhlaq = moral character; sign of complete faith\nVirtues: sidq, amanah, adl, rahmah, sabr, shukr, haya\nProhibited: kizb, gheebah, namimah, hasad, ghadab, bukhl, takabbur, riya\nProphet = walking Qur'an; perfect role model",
          examples: "Backbiting someone who is absent = like eating their flesh (Surah Hujurat 49:12).\nA smile to your brother is sadaqah.\nThe Prophet forgave the people of Makkah on its conquest — exemplary mercy."
        }
      ],
      questions: [
        { type: "mcq", stem: "Backbiting (gheebah) is compared in the Qur'an to...",
          options: ["Stealing","Eating the flesh of a dead brother","Murder","Lying"], answerIndex: 1,
          explanation: "Surah Al-Hujurat 49:12 likens backbiting to eating the flesh of a dead brother.", difficulty: "medium" },
        { type: "mcq", stem: "A small act that is considered charity (sadaqah)?",
          options: ["A smile","Speaking loudly","Eating in public","Sleeping"], answerIndex: 0,
          explanation: "Even a smile to your brother is sadaqah.", difficulty: "easy" },
        { type: "mcq", stem: "Hasad (envy) destroys...",
          options: ["Wealth only","Good deeds","Health only","Family"], answerIndex: 1,
          explanation: "Envy consumes good deeds like fire consumes wood.", difficulty: "medium" },
        { type: "mcq", stem: "Kindness to parents is mentioned in the Qur'an right after...",
          options: ["Salah","Tawheed","Zakah","Fasting"], answerIndex: 1,
          explanation: "Birr al-walidayn comes immediately after worshipping Allah alone.", difficulty: "medium" },
        { type: "mcq", stem: "The Prophet (SAW) was sent to perfect...",
          options: ["Trade","Good character","Warfare","Architecture"], answerIndex: 1,
          explanation: "I was sent to perfect good character.", difficulty: "easy" }
      ]
    },
    {
      id: "ire-f2-family", subjectId: "ire", form: 2, code: "F2.3",
      title: "Family Life in Islam", summary: "Marriage, rights of spouses, parents and children, inheritance.",
      prerequisites: "ire-f2-akhlaq", estMinutes: 45,
      lessons: [
        { heading: "Marriage & Family in Islam",
          body: `**Marriage (Nikah)** is a sacred contract in Islam. The Prophet (SAW) said: "Marriage is my Sunnah; whoever turns away from my Sunnah is not of me."\n\n**Purpose of marriage:**\n• Tranquility and mutual love (Surah Ar-Rum 30:21).\n• Procreation and raising righteous children.\n• Protection from zina (fornication).\n• Building the Muslim ummah.\n\n**Conditions of valid marriage:**\n• Consent of both parties (no forced marriage).\n• Wali (guardian) for the bride.\n• Two witnesses.\n• Mahr (dowry) given by groom to bride.\n• Offer (ijab) and acceptance (qabul).\n\n**Mahr** is the right of the wife — a gift from the husband. It can be money, property, or even teaching her Qur'an. It cannot be taken back except by mutual consent.\n\n**Rights of spouses:**\n• **Husband's rights:** obedience in ma'ruf (good), protection of his honour and property, household management.\n• **Wife's rights:** mahr, maintenance (nafaqah — food, clothing, shelter according to his means), kind treatment (Surah An-Nisa 4:19), protection.\n• Both have rights to companionship, intimacy, and mutual respect.\n\n**Rights of parents:**\n• Do not say even "uf" to them (Surah Al-Isra 17:23).\n• Show kindness, especially in old age.\n• Speak respectfully, lower wings of humility.\n• Serve them, especially the mother (3× more than father, after Allah and His Messenger).\n\n**Rights of children:**\n• Give them good names.\n• Provide for them.\n• Educate them (especially religious).\n• Treat them equally.\n• Aqeeqah (sacrifice on 7th day).\n• Circumcision for boys.\n\n**Divorce (Talaq):**\n• Allowed but "the most hated of permitted things" (Hadith).\n• Three pronouncements over three months (iddah).\n• Iddah: 3 menstrual cycles for non-pregnant; until delivery for pregnant; 4 months 10 days for widow.\n• Reconciliation encouraged (Surah An-Nisa 4:35).\n• Khul' — wife-initiated divorce with return of mahr.\n\n**Inheritance (Mirath):** detailed in Surah An-Nisa 4:11-12. Sons get twice the share of daughters; spouses, parents, and children all have prescribed shares. Distribution must be just.`,
          keyPoints: "Nikah: consent, wali, 2 witnesses, mahr, ijab-qabul\nMahr = wife's right\nMother has 3× the right of father in service\nDivorce allowed but discouraged; iddah required",
          examples: "A father who can afford Sh 10 000 for child A and Sh 5 000 for child B is being unjust — equal treatment.\nA widow's iddah is 4 months 10 days.\nA pregnant divorcee's iddah ends at delivery."
        }
      ],
      questions: [
        { type: "mcq", stem: "Mahr is...",
          options: ["Bride's gift to groom","Groom's gift to bride","A wedding feast","Paid by both"], answerIndex: 1,
          explanation: "Mahr is the husband's obligatory gift to his wife.", difficulty: "easy" },
        { type: "mcq", stem: "Number of witnesses required for a valid nikah?",
          options: ["One","Two","Four","None"], answerIndex: 1,
          explanation: "Two witnesses are required for the contract.", difficulty: "easy" },
        { type: "mcq", stem: "Iddah of a widow?",
          options: ["3 months","4 months 10 days","40 days","Until remarriage"], answerIndex: 1,
          explanation: "A widow observes iddah of 4 months and 10 days.", difficulty: "medium" },
        { type: "mcq", stem: "In inheritance, son's share vs daughter's?",
          options: ["Equal","Son 2× daughter","Daughter 2× son","Depends on age"], answerIndex: 1,
          explanation: "Quranic rule: son gets twice the daughter's share (because son has financial duties).", difficulty: "medium" },
        { type: "mcq", stem: "After Allah and His Messenger, who has the greatest right?",
          options: ["Father","Mother","Both equally","Elder sibling"], answerIndex: 1,
          explanation: "The mother has 3× the right of the father due to her sacrifices.", difficulty: "medium" }
      ]
    },
    // FORM 3
    {
      id: "ire-f3-sources", subjectId: "ire", form: 3, code: "F3.1",
      title: "Sources of Shariah", summary: "Qur'an, Sunnah, Ijma, Qiyas; secondary sources.",
      prerequisites: "ire-f1-quran", estMinutes: 50,
      lessons: [
        { heading: "Sources of Islamic Law (Shariah)",
          body: `**Shariah** = Islamic law — the body of rules Allah has given to govern human life. Derived from specific sources.\n\n**Primary sources (Asl):**\n1. **The Qur'an** — the literal word of Allah; first and highest source. Contains general principles and some specific laws. ~500 legal verses.\n2. **The Sunnah** — sayings (ahadith), actions, and approvals of the Prophet (SAW). Explains and complements the Qur'an. The Prophet (SAW) said: "I have left you two things; you will never go astray as long as you hold to them: the Book of Allah and my Sunnah."\n\n**Secondary sources (derived by scholars through ijtihad):**\n3. **Ijma** — consensus of the scholars (or Companions) on a matter. Types:\n   • Ijma as-sahabah (strongest — consensus of the Companions).\n   • Ijma al-ummah.\n   • Ijma al-mujtahidin (consensus of qualified scholars in an era).\n4. **Qiyas** — analogical deduction. Applying a ruling from an existing case (asl) to a new case (far') because they share the same effective cause (illah).\n   • Example: Wine is haram (Qur'an). Beer/rum not mentioned. Qiyas: all alcoholic drinks intoxicate → all haram.\n\n**Other sources recognised by some schools:**\n• **Istihsan** — juristic preference (Hanafi school) — choosing a more just ruling when strict qiyas causes hardship.\n• **Maslahah mursalah** — public interest (Maliki school) — rulings based on common good if not contradicted by text.\n• **Urf** — local custom — accepted if not contradicting Shariah.\n• **Sadd adh-dhara'i** — blocking the means to evil.\n• **Istishab** — presumption of continuity — what was established remains until evidence changes it.\n• **Opinions of the Companions** — given weight if there was no disagreement.\n• **Previous scriptures** — only when confirmed by the Qur'an/Sunnah.\n\n**Schools of fiqh (Madhahib):**\n• **Hanafi** (Imam Abu Hanifa) — most permissive; common in South Asia, Turkey, Central Asia.\n• **Maliki** (Imam Malik) — relies on people of Madinah's practice; common in North/West Africa.\n• **Shafi'i** (Imam Ash-Shafi'i) — balanced methodology; common in East Africa, Indonesia, Egypt.\n• **Hanbali** (Imam Ahmad) — strictest; common in Saudi Arabia.\n\n**Maqasid ash-Shariah** (objectives of Islamic law):\n1. Protection of religion (din).\n2. Protection of life (nafs).\n3. Protection of intellect (aql).\n4. Protection of lineage/progeny (nasl).\n5. Protection of property (mal).`,
          keyPoints: "Primary: Qur'an + Sunnah\nSecondary: Ijma (consensus) + Qiyas (analogy)\n4 main schools: Hanafi, Maliki, Shafi'i, Hanbali\n5 Maqasid: din, nafs, aql, nasl, mal",
          examples: "Qiyas: heroin not in Qur'an, but intoxicates → haram by analogy with wine.\nIjma: All scholars agree on 5 daily prayers — ijma.\nUrf: In some cultures women cover the face — accepted if culturally appropriate but not fard in Shariah."
        }
      ],
      questions: [
        { type: "mcq", stem: "Primary sources of Shariah?",
          options: ["Qur'an and Sunnah only","Qur'an, Sunnah, Ijma, Qiyas","Qur'an and Ijma","Sunnah and Qiyas"], answerIndex: 0,
          explanation: "Qur'an and Sunnah are primary; Ijma and Qiyas are secondary.", difficulty: "medium" },
        { type: "mcq", stem: "Consensus of scholars is called...",
          options: ["Qiyas","Ijma","Ijtihad","Urf"], answerIndex: 1,
          explanation: "Ijma = consensus of qualified scholars.", difficulty: "easy" },
        { type: "mcq", stem: "Analogy in Islamic law is...",
          options: ["Qiyas","Ijma","Urf","Istihsan"], answerIndex: 0,
          explanation: "Qiyas applies a ruling from one case to another with the same effective cause.", difficulty: "medium" },
        { type: "mcq", stem: "Number of main schools of fiqh?",
          options: ["Two","Three","Four","Five"], answerIndex: 2,
          explanation: "Hanafi, Maliki, Shafi'i, Hanbali — four main schools.", difficulty: "easy" },
        { type: "mcq", stem: "Most common school of fiqh in East Africa?",
          options: ["Hanafi","Maliki","Shafi'i","Hanbali"], answerIndex: 2,
          explanation: "The Shafi'i school is predominant in East Africa (Kenya, Tanzania).", difficulty: "medium" }
      ]
    },
    {
      id: "ire-f3-history", subjectId: "ire", form: 3, code: "F3.2",
      title: "History of Islam in East Africa", summary: "Spread of Islam, Swahili coast, key figures.",
      prerequisites: "ire-f1-muhammad", estMinutes: 45,
      lessons: [
        { heading: "Spread of Islam in East Africa",
          body: `**Early spread (7th–10th centuries):**\n• Muslims first came to East Africa during the Prophet's lifetime — refugees from Quraysh persecution migrated to **Abyssinia (Ethiopia)** under the Christian king **Najashi (Ashama ibn Abjar)**.\n• After the Prophet's death, Muslims spread along the Indian Ocean trade routes.\n• Arab merchants (mainly from Oman, Hadramaut, Yemen) settled on the **Swahili coast** — Lamu, Mombasa, Malindi, Kilwa, Zanzibar.\n\n**Swahili coast city-states (12th–15th centuries):**\n• Mombasa, Malindi, Lamu, Pate, Kilwa, Mafia, Zanzibar, Mogadishu, Brava.\n• Became prosperous trade hubs linking Africa, Arabia, India, China.\n• Muslim culture flourished — architecture, scholarship, poetry.\n• Famous visitor: **Ibn Battuta** (14th century) — described Kilwa as one of the most beautiful cities in the world.\n• Great Mosque of Kilwa; Gedi ruins near Malindi.\n\n**Portuguese invasion (1498–1698):**\n• Vasco da Gama arrived in 1498.\n• Portuguese captured and looted Swahili cities; destroyed Muslim trade.\n• Mombasa burned in 1505 and 1528.\n• Resistance led by local Muslim leaders.\n• Omanis under **Sayyid Said bin Sultan** finally drove the Portuguese out (1698 — fall of Fort Jesus).\n\n**Omani/Busaidi dynasty (1698–1896):**\n• Capital moved from Muscat to Zanzibar in 1840 by Sayyid Said.\n• Clove plantations established.\n• Slave trade flourished (later abolished under British pressure in 1897).\n\n**Key Islamic figures in East Africa:**\n• **Sayyid Said bin Sultan** — moved capital to Zanzibar, promoted trade.\n• **Sheikh al-Amin bin Ali Mazrui** — Mombasa scholar, founded newspaper.\n• **Sheikh Abdillahi Saleh al-Farsy** — Chief Kadhi of Zanzibar and Kenya; wrote widely in Swahili.\n• **Sheikh Hassan bin Ameir** — Tabora scholar.\n• **Tipu Tip (Hamed bin Mohammed)** — Zanzibari trader/explorer in Congo.\n\n**Means of spread:**\n• Trade (peaceful, gradual).\n• Intermarriage with locals.\n• Muslim scholars teaching.\n• Migration and settlement.\n• NOT by conquest in East Africa (unlike North Africa).\n\n**Result:** Islam became the dominant religion of the Swahili coast and spread inland along trade routes.`,
          keyPoints: "Earliest Muslims came to Abyssinia in the Prophet's lifetime\nSwahili coast city-states (12th-15th c.): Mombasa, Malindi, Kilwa, Zanzibar\nPortuguese 1498-1698; driven out by Omanis\nSpread mainly by trade + intermarriage, NOT conquest",
          examples: "Fort Jesus in Mombasa — built by Portuguese 1593, captured by Omanis 1698.\nLamu Old Town — UNESCO heritage site; Muslim architecture.\nIbn Battuta visited Kilwa in 1331 — praised its prosperity."
        }
      ],
      questions: [
        { type: "mcq", stem: "First African king to give refuge to early Muslims?",
          options: ["Negus of Abyssinia","Sultan of Zanzibar","King of Mali","Pharaoh"], answerIndex: 0,
          explanation: "Najashi (Negus) of Abyssinia sheltered Muslims fleeing Quraysh persecution.", difficulty: "easy" },
        { type: "mcq", stem: "Main means by which Islam spread in East Africa?",
          options: ["Conquest","Trade and intermarriage","Force","Migration only"], answerIndex: 1,
          explanation: "Islam spread peacefully via Indian Ocean trade and intermarriage.", difficulty: "easy" },
        { type: "mcq", stem: "Year the Portuguese were driven from Mombasa?",
          options: ["1498","1698","1840","1897"], answerIndex: 1,
          explanation: "Fort Jesus fell to the Omanis in 1698.", difficulty: "medium" },
        { type: "mcq", stem: "Omani ruler who moved the capital to Zanzibar?",
          options: ["Sultan Barghash","Sayyid Said bin Sultan","Sultan Majid","Sultan Hamoud"], answerIndex: 1,
          explanation: "Sayyid Said moved his capital from Muscat to Zanzibar in 1840.", difficulty: "medium" },
        { type: "mcq", stem: "Famous 14th century Muslim traveller who visited Kilwa?",
          options: ["Ibn Sina","Ibn Battuta","Ibn Khaldun","Al-Idrisi"], answerIndex: 1,
          explanation: "Ibn Battuta praised Kilwa's beauty and order.", difficulty: "medium" }
      ]
    },
    {
      id: "ire-f3-muamalat", subjectId: "ire", form: 3, code: "F3.3",
      title: "Muamalat — Economic Transactions", summary: "Trade, riba, contracts; halal/haram income.",
      prerequisites: "ire-f2-akhlaq", estMinutes: 45,
      lessons: [
        { heading: "Muamalat — Business & Finance in Islam",
          body: `**Muamalat** refers to worldly transactions — trade, contracts, finance, inheritance, etc. Islam gives detailed rulings to ensure justice, honesty, and social welfare.\n\n**Principles of Islamic trade:**\n• **Voluntariness** — both parties consent freely.\n• **Permissibility** — the item being traded must be halal (no alcohol, pork, idols, stolen goods).\n• **Clarity** — full disclosure; no cheating or concealment of defects.\n• **No riba** (interest/usury) — explicitly forbidden (Surah Al-Baqarah 2:275-279).\n• **No gharar** (excessive uncertainty/risk) — sale of items you don't own or can't deliver.\n• **No najsh** — fake bidding to inflate prices.\n• **No hoarding (ihtikar)** — buying essentials and hoarding to raise prices.\n• **No cheating in weights and measures** (Surah Al-Mutaffifin 83:1-3).\n\n**Riba (interest/usury):**\n• Types:\n  1. **Riba an-nasi'ah** — interest on loans for delayed payment.\n  2. **Riba al-fadl** — excess in hand-to-hand exchange of similar commodities.\n• Haram in all forms; "Allah has permitted trade and forbidden riba" (Qur'an 2:275).\n• Why forbidden: exploits the poor, concentrates wealth, harms society.\n\n**Halal sources of income:**\n• Trade (with halal goods).\n• Agriculture.\n• Manufacturing/crafts.\n• Employment (halal work).\n• Hiring services (ijarah).\n\n**Haram sources of income:**\n• Riba (interest-based banking for the Muslim).\n• Bribery (rishwah).\n• Theft, fraud, gambling (maysir).\n• Sale of haram items.\n• Prostitution/pornography.\n• Fortune-telling, magic.\n\n**Contracts (Uqud):**\n• **Bay'** — sale contract.\n• **Ijarah** — lease/hire.\n• **Mudarabah** — profit-sharing (one provides capital, other labour).\n• **Musharakah** — partnership (both contribute capital and labour).\n• **Wakalah** — agency.\n• **Kafalah** — guarantee.\n• **Rahn** — pledge/mortgage.\n\n**Zakah on trade goods:** 2.5% on the value of inventory + cash + receivables − payables, after one lunar year.\n\n**Islamic banking principles:** profit/loss sharing (mudarabah/musharakah), leasing (ijarah), cost-plus sale (murabahah) — instead of lending at interest.`,
          keyPoints: "Riba (interest) = haram; trade = halal\nPrinciples: consent, halal goods, no cheating, no hoarding\nContracts: bay', ijarah, mudarabah, musharakah\nZakah on trade: 2.5% on net worth above nisab",
          examples: "Selling a car with full disclosure of its faults = halal sale.\nBank interest on a savings account = riba — haram.\nMurabahah: bank buys a house for you and sells it to you at a profit — Islamic alternative to a mortgage."
        }
      ],
      questions: [
        { type: "mcq", stem: "Riba means...",
          options: ["Trade","Interest / usury","Charity","Profit"], answerIndex: 1,
          explanation: "Riba = interest; explicitly forbidden in the Qur'an.", difficulty: "easy" },
        { type: "mcq", stem: "A partnership where one provides capital and the other manages the business?",
          options: ["Murabahah","Mudarabah","Ijarah","Wakalah"], answerIndex: 1,
          explanation: "Mudarabah = profit-sharing partnership (capital + labour).", difficulty: "medium" },
        { type: "mcq", stem: "Hoarding essential goods to raise prices is called...",
          options: ["Najsh","Ihtikar","Gharar","Riba"], answerIndex: 1,
          explanation: "Ihtikar is haram — harms society.", difficulty: "medium" },
        { type: "mcq", stem: "Cheating in weights and measures is forbidden in Surah...",
          options: ["Al-Baqarah","Al-Mutaffifin","Al-Fatiha","Al-Ikhlas"], answerIndex: 1,
          explanation: "Surah Al-Mutaffifin (83:1-3) condemns those who give less measure.", difficulty: "hard" },
        { type: "mcq", stem: "Zakah on trade goods is...",
          options: ["1%","2.5%","5%","10%"], answerIndex: 1,
          explanation: "2.5% of net trade assets above nisab after one year.", difficulty: "easy" }
      ]
    },
    // FORM 4
    {
      id: "ire-f4-contemporary", subjectId: "ire", form: 4, code: "F4.1",
      title: "Contemporary Issues in Islam", summary: "Drugs, HIV/AIDS, technology, gender, environment.",
      prerequisites: "ire-f3-muamalat", estMinutes: 45,
      lessons: [
        { heading: "Contemporary Issues — Islamic View",
          body: `Islam addresses modern challenges by applying eternal principles to new contexts.\n\n**Drug and substance abuse:**\n• All intoxicants are haram — the Prophet (SAW) said: "Every intoxicant is khamr, and every khamr is haram."\n• Includes alcohol, bhang/marijuana, cocaine, heroin, miraa (debated — most scholars incline to harm = haram).\n• Reasons: harm to body, mind, society; loss of intellect (aql) which is one of the 5 maqasid.\n• Smoking tobacco is makruh or haram (depending on scholar) due to proven health harm.\n\n**HIV/AIDS:**\n• Islam promotes prevention through chastity (no zina), faithful marriage, avoiding shared needles.\n• Condoms within marriage for protection — debated; permitted for medical necessity by many scholars.\n• Compassion: Muslims must care for the sick, orphans, widows. Stigma is condemned.\n• No blame on a person infected by their spouse, blood transfusion, or birth.\n• Voluntary testing before marriage is encouraged.\n\n**Technology and media:**\n• Internet, TV, radio — tools; halal or haram based on use.\n• Pornography, music with vulgar content, gambling sites — haram.\n• Educational content, da'wah, halal entertainment — encouraged.\n• Social media: avoid backbiting, gossip, exposing awrah, time-wasting.\n• Cyberbullying = same as verbal bullying (haram).\n\n**Gender issues:**\n• Men and women are equal in spiritual worth (Surah An-Nahl 16:97).\n• Different roles, not different value.\n• Women's rights: education (sought by both), property, inheritance, work (with conditions), consent in marriage, divorce rights.\n• Hijab obligatory for adult Muslim women (Surah An-Nur 24:31, Al-Ahzab 33:59).\n• Domestic violence prohibited; Prophet (SAW) never hit anyone.\n• Female Genital Mutilation (FGM) — culturally debated, Islamically prohibited if it causes harm.\n\n**Environment:**\n• Humans are stewards (khalifah) of the earth.\n• Planting trees is sadaqah jariyah (continuous charity).\n• Wasteful consumption condemned (Surah Al-A'raf 7:31).\n• Pollution, deforestation, harming animals — all haram.\n• Prophet (SAW) forbade cutting trees even in war.\n• Water conservation emphasised — even at a flowing river, do not waste.\n\n**Terrorism and extremism:**\n• Islam prohibits killing innocents (Surah Al-Ma'idah 5:32 — killing one innocent = killing all humanity).\n• "There is no compulsion in religion" (Surah Al-Baqarah 2:256).\n• Suicide bombing is haram — suicide itself is haram (Surah An-Nisa 4:29).\n• Jihad has strict rules — only legitimate state authority can declare; non-combatants, women, children, monks, crops protected.\n• Khawarij/extremists condemned by classical and modern scholars.`,
          keyPoints: "All intoxicants haram (protect aql)\nHIV/AIDS: prevention through chastity + compassion\nTech: tool — halal/haram based on use\nMen/women equal in worth, different roles\nKilling innocents haram — terrorism has no Islamic basis",
          examples: "A Muslim doctor treating HIV patients earns reward — no stigma.\nPlanting a fruit tree is sadaqah jariyah.\nA Muslim blogger who spreads beneficial knowledge earns continuous reward."
        }
      ],
      questions: [
        { type: "mcq", stem: "Ruling on all intoxicants in Islam?",
          options: ["Halal","Makruh","Haram","Recommended"], answerIndex: 2,
          explanation: "Every intoxicant is khamr and every khamr is haram.", difficulty: "easy" },
        { type: "mcq", stem: "Which is NOT a preventive measure Islam encourages for HIV/AIDS?",
          options: ["Chastity","Faithful marriage","Stigma","Avoiding shared needles"], answerIndex: 2,
          explanation: "Stigma is condemned; compassion is required.", difficulty: "easy" },
        { type: "mcq", stem: "Hijab is obligatory on...",
          options: ["All Muslims","Adult Muslim women","Only in Ramadhan","Only in mosque"], answerIndex: 1,
          explanation: "Adult Muslim women must observe hijab in front of non-mahram men.", difficulty: "easy" },
        { type: "mcq", stem: "Planting a tree in Islam is...",
          options: ["Wasteful","Sadaqah jariyah","Haram","Only for farmers"], answerIndex: 1,
          explanation: "Continuous charity — reward continues even after death.", difficulty: "medium" },
        { type: "mcq", stem: "Islam's view on killing innocents (Surah Al-Ma'idah 5:32)?",
          options: ["Permitted in war","Like killing all humanity","A minor sin","Allowed for revenge"], answerIndex: 1,
          explanation: "Killing one innocent is as if killing all humanity.", difficulty: "medium" }
      ]
    },
    {
      id: "ire-f4-thought", subjectId: "ire", form: 4, code: "F4.2",
      title: "Islamic Thought & Reform", summary: "Tajdid, islah, pan-Islamism, challenges facing the ummah.",
      prerequisites: "ire-f3-sources", estMinutes: 40,
      lessons: [
        { heading: "Reform, Tajdid & Muslim Ummah",
          body: `**Tajdid** (renewal) and **Islah** (reform) are concepts addressing the need to revive Islam in changing times. The Prophet (SAW) said: "Allah will send to this ummah at the head of every hundred years someone who will renew its religion for it."\n\n**Renewal (Tajdid):**\n• Returning to the pure sources (Qur'an and Sunnah) — freeing from innovation (bid'ah) and cultural accretions.\n• Not changing the religion — but reviving its authentic practice.\n• Includes intellectual, social, and political renewal.\n\n**Reform (Islah):**\n• Improving society by applying Islamic principles to new problems.\n• Combines scholarship with activism.\n• Removes corruption, injustice, ignorance.\n\n**Famous reformers in history:**\n• **Umar bin Abdulaziz** (8th century) — Umayyad caliph; just rule.\n• **Imam Ghazali** (11th century) — revived Islamic spirituality; countered philosophers.\n• **Ibn Taymiyyah** (13th c.) — countered Mongol-influenced practices.\n• **Shah Waliullah Dehlawi** (18th c. India) — translated Qur'an; bridged schools.\n• **Muhammad bin Abdulwahhab** (18th c. Arabia) — back to Tawheed.\n• **Sheikh al-Amin al-Mazrui** (1891-1947) — East African reformer.\n\n**Challenges facing the Muslim ummah today:**\n1. **Disunity** — political, sectarian, national divisions.\n2. **Intellectual stagnation** — declining scholarship; blind following (taqlid).\n3. **Colonial legacy** — borders, weak institutions, divided loyalties.\n4. **Economic dependency** — most Muslim countries poor despite resources.\n5. **Western cultural influence** — secularism, materialism, consumerism.\n6. **Extremism** — both fundamentalist (Khawarij-like) and secularist.\n7. **Misrepresentation in media** — Islam portrayed as violent, oppressive.\n8. **Poor education** — madrasa reform needed; quality secular-scientific education lagging.\n9. **Gender injustice** — cultural practices wrongly attributed to Islam.\n10. **Weak political leadership** — corruption, dictatorship, lack of accountability.\n\n**Pan-Islamism / Caliphate question:**\n• The Ottoman Caliphate was abolished in 1924.\n• Movements like the Muslim Brotherhood (Hasan al-Banna, 1928) and Jamaat-e-Islami (Maududi, 1941) sought Islamic revival.\n• Debate: unified caliphate vs. cooperation among nation-states.\n• Practical reality: Muslim-majority states cooperate via the **Organisation of Islamic Cooperation (OIC)** founded 1969.\n\n**Way forward:**\n• Quality education combining deen and dunya.\n• Economic development through halal finance.\n• Inter-Muslim dialogue.\n• Da'wah with wisdom (Surah An-Nahl 16:125).\n• Active citizenship in plural societies.`,
          keyPoints: "Tajdid = renewal; Islah = reform\nHadith: renewer at head of every 100 years\nChallenges: disunity, stagnation, colonial legacy, extremism\nOIC = modern Muslim cooperation (founded 1969)",
          examples: 'Umar bin Abdulaziz\'s 2.5-year caliphate is remembered as a model of justice.\nEast Africa\'s Sheikh al-Amin al-Mazrui published newspaper "al-Islah" to reform Muslim practice.\nOIC has 57 member states — collective Muslim voice.'
        }
      ],
      questions: [
        { type: "mcq", stem: "Tajdid means...",
          options: ["Reform","Renewal of religion","New laws","Sufism"], answerIndex: 1,
          explanation: "Tajdid = returning to pure sources; renewing authentic practice.", difficulty: "medium" },
        { type: "mcq", stem: "Hadith says Allah sends a renewer at the head of every...",
          options: ["10 years","50 years","100 years","500 years"], answerIndex: 2,
          explanation: "Every hundred years, Allah sends someone to renew the religion.", difficulty: "medium" },
        { type: "mcq", stem: "Year the Ottoman Caliphate was abolished?",
          options: ["1900","1924","1945","1969"], answerIndex: 1,
          explanation: "Abolished by Turkey's Grand National Assembly in 1924.", difficulty: "medium" },
        { type: "mcq", stem: "Founding year of the Organisation of Islamic Cooperation (OIC)?",
          options: ["1924","1948","1969","1979"], answerIndex: 2,
          explanation: "OIC was founded in 1969 after the Al-Aqsa Mosque fire.", difficulty: "hard" },
        { type: "mcq", stem: "Famous East African reformer (1891-1947)?",
          options: ["Sheikh al-Amin al-Mazrui","Ibn Taymiyyah","Imam Ghazali","Shah Waliullah"], answerIndex: 0,
          explanation: "Sheikh al-Amin bin Ali al-Mazrui of Mombasa.", difficulty: "medium" }
      ]
    },
    {
      id: "ire-f4-devotion", subjectId: "ire", form: 4, code: "F4.3",
      title: "Devotional Acts & Spirituality", summary: "Dhikr, dua, tawbah, tawakkul, sabr, shukr.",
      prerequisites: "ire-f2-akhlaq", estMinutes: 40,
      lessons: [
        { heading: "Spiritual Devotion in Islam",
          body: `Beyond obligatory acts, Islam encourages **nafl** (voluntary) devotions that draw the believer closer to Allah.\n\n**Dhikr (remembrance of Allah):**\n• "Verily in the remembrance of Allah do hearts find rest" (Surah Ar-Ra'd 13:28).\n• Common forms: SubhanAllah, Alhamdulillah, Allahu Akbar, La ilaha illa Allah, Astaghfirullah, Salawat on the Prophet.\n• Tasbih after prayers: 33× SubhanAllah, 33× Alhamdulillah, 33× Allahu Akbar, 1× La ilaha illa Allah wahdahu...\n• Morning/evening adhkar.\n\n**Du'a (supplication):**\n• "Your Lord says: Call on Me, I will answer you" (Surah Ghafir 40:60).\n• Etiquette: face qibla, raise hands, praise Allah first, send salawat, ask with conviction, end with Ameen.\n• Best times: last third of the night, between adhan and iqamah, while prostrating, on Friday, while fasting (esp. at iftar).\n• Best words: those taught by the Prophet (SAW).\n\n**Tawbah (repentance):**\n• Conditions: immediate stop, regret, resolve never to repeat, restore rights if others harmed.\n• Allah forgives all sins if repentance is sincere (Surah Az-Zumar 39:53).\n• "Allah is more pleased with the repentance of His servant than a man who finds his lost camel in a desert."\n\n**Tawakkul (trust in Allah):**\n• Take all permissible means, then trust the outcome to Allah.\n• "Tie your camel, then trust in Allah" (Hadith).\n• Not passivity — active reliance.\n\n**Sabr (patience):**\n• Three types: patience in obedience, patience against sin, patience in hardship.\n• "Allah is with the patient" (Surah Al-Baqarah 2:153).\n• "Patient" — keeps going despite difficulty.\n\n**Shukr (gratitude):**\n• Thanking Allah with tongue, heart, and actions (using blessings in halal ways).\n• "If you are grateful, I will surely increase you" (Surah Ibrahim 14:7).\n\n**Taqwa (God-consciousness):**\n• The highest spiritual state — constant awareness of Allah's presence.\n• "The most honourable of you with Allah is the one with most taqwa" (Surah Al-Hujurat 49:13).\n• Source of all good — knowledge, provision, ease, forgiveness.\n\n**Ihsan:** the Prophet (SAW) defined it: "To worship Allah as if you see Him, and if you cannot see Him, then know that He sees you."\n\n**Voluntary fasts:** Mondays and Thursdays; 13th, 14th, 15th of each lunar month (ayyam al-beedh); 6 days of Shawwal; day of Arafah (9th Dhul-Hijjah); day of Ashura (10th Muharram) + 9th or 11th.\n\n**Voluntary prayers:** Tahajjud (night prayer), Duha (forenoon), Witr (last prayer of night), Salat al-Hajah, Salat al-Istikhara (for decisions).`,
          keyPoints: "Dhikr: remembrance; Du'a: supplication\nTawbah: immediate stop + regret + resolve + restore rights\nTawakkul: tie your camel + trust Allah\nTaqwa = God-consciousness; Ihsan = worship as if seeing Allah",
          examples: "After each prayer, say SubhanAllah 33×, Alhamdulillah 33×, Allahu Akbar 33×, then 1× completion = sins forgiven.\nIstikhara prayer for a difficult decision (marriage, job).\nFasting Mondays and Thursdays — Prophetic Sunnah."
        }
      ],
      questions: [
        { type: "mcq", stem: "Dhikr means...",
          options: ["Charity","Remembrance of Allah","Fasting","Pilgrimage"], answerIndex: 1,
          explanation: "Dhikr = remembering Allah through phrases like SubhanAllah, Alhamdulillah.", difficulty: "easy" },
        { type: "mcq", stem: "Conditions of valid tawbah include all EXCEPT:",
          options: ["Stop the sin","Regret","Promise not to repeat","Wait one year"], answerIndex: 3,
          explanation: "Tawbah is immediate — no waiting period required.", difficulty: "medium" },
        { type: "mcq", stem: "Best time for du'a according to hadith?",
          options: ["Noon","Last third of the night","Sunset","Morning"], answerIndex: 1,
          explanation: "Last third of the night — Allah descends and answers the supplicant.", difficulty: "medium" },
        { type: "mcq", stem: "Tawakkul means...",
          options: ["Lazy dependence on Allah","Trust in Allah after taking means","Praying only","Avoiding work"], answerIndex: 1,
          explanation: "Tie your camel, then trust in Allah — active reliance.", difficulty: "medium" },
        { type: "mcq", stem: "Ihsan is defined as worshipping Allah as if...",
          options: ["You are alone","You see Him","You fear punishment","You want reward"], answerIndex: 1,
          explanation: "Ihsan = awareness that Allah is watching, as if you see Him.", difficulty: "medium" }
      ]
    }
  ]
};

export default IRE;
