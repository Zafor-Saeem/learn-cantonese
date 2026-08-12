/* ==========================================================================
   data-adult.js — the grown-up track: real Cantonese for real situations.

   The kids' track (data.js) teaches single words with pictures. This file
   teaches whole phrases you'd actually say in Hong Kong — ordering food,
   arguing about rent, telling your boss you'll be late.

   A phrase looks like this:
     {
       hanzi:    "唔該埋單",
       jyutping: "m4 goi1 maai4 daan1",
       en:       "Bill, please",
       lit:      "please · settle · bill",     ← word-by-word, so the grammar shows
       note:     "The standard way to ask...", ← when/how to use it (optional)
       reply:    { hanzi: "…", jyutping: "…", en: "…" }   ← what you'll hear back (optional)
     }

   `lit` is the important one for adults. Once you can see that 唔該 is doing
   the work of "please" and 埋單 is literally "close the bill", the phrase
   stops being a magic spell you memorised and becomes something you can bend.

   Romanisation is Jyutping. Characters are Traditional, as written in HK.
   ========================================================================== */

const SITUATIONS = [

  /* ------------------------------------------------------------------ */
  {
    id: "smalltalk",
    name: "Small Talk",
    hanzi: "傾偈",
    emoji: "💬",
    color: "coral",
    blurb: "Opening lines, polite noises, and how to leave a conversation gracefully.",
    phrases: [
      { hanzi: "早晨", jyutping: "zou2 san4", en: "Good morning", lit: "early · morning",
        note: "Only before noon. After that people just say 你好." },
      { hanzi: "你好", jyutping: "nei5 hou2", en: "Hello", lit: "you · good",
        note: "Safe with anyone. Slightly formal between close friends." },
      { hanzi: "好耐冇見", jyutping: "hou2 noi6 mou5 gin3", en: "Long time no see", lit: "very · long · not-have · seen",
        note: "The English phrase is a direct translation of this pattern." },
      { hanzi: "最近點呀？", jyutping: "zeoi3 gan6 dim2 aa3", en: "How've you been lately?", lit: "most · recent · how · (particle)",
        reply: { hanzi: "麻麻哋啦", jyutping: "maa4 maa2 dei2 laa1", en: "So-so" } },
      { hanzi: "食咗飯未呀？", jyutping: "sik6 zo2 faan6 mei6 aa3", en: "Have you eaten yet?", lit: "eat · (done) · rice · not-yet · (particle)",
        note: "Often just a greeting, not a real question. \"食咗喇\" (I have) closes it politely." },
      { hanzi: "你叫咩名？", jyutping: "nei5 giu3 me1 meng2", en: "What's your name?", lit: "you · called · what · name" },
      { hanzi: "幸會", jyutping: "hang6 wui6", en: "Pleased to meet you", lit: "fortunate · meeting",
        note: "Formal — business cards, first introductions at work." },
      { hanzi: "唔好意思", jyutping: "m4 hou2 ji3 si1", en: "Excuse me / sorry to bother you", lit: "not · good · meaning",
        note: "Your all-purpose opener when interrupting a stranger." },
      { hanzi: "唔該借借", jyutping: "m4 goi1 ze3 ze3", en: "Excuse me, coming through", lit: "please · borrow · borrow",
        note: "Say this on a packed MTR and people will move." },
      { hanzi: "辛苦晒", jyutping: "san1 fu2 saai3", en: "Thanks for your trouble", lit: "hard-work · completely",
        note: "For someone who has done something effortful for you — a mover, a colleague, a nurse." },
      { hanzi: "有心", jyutping: "jau5 sam1", en: "Thanks for asking / that's thoughtful", lit: "have · heart",
        note: "The warm reply when someone asks after you or your family." },
      { hanzi: "得閒飲茶", jyutping: "dak1 haan4 jam2 caa4", en: "Let's get tea sometime", lit: "have-free-time · drink · tea",
        note: "Usually means \"nice seeing you, bye\" — not an actual invitation. Everyone knows this." },
      { hanzi: "我走先喇", jyutping: "ngo5 zau2 sin1 laa3", en: "I'll head off first", lit: "I · leave · first · (particle)",
        note: "The normal way to excuse yourself from a group." },
      { hanzi: "聽日見", jyutping: "ting1 jat6 gin3", en: "See you tomorrow", lit: "tomorrow · see" },
      { hanzi: "拜拜", jyutping: "baai1 baai3", en: "Bye", lit: "bye-bye",
        note: "Note the tones — it's not the English intonation." }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "food",
    name: "Ordering Food",
    hanzi: "落單",
    emoji: "🍜",
    color: "yellow",
    blurb: "Cha chaan teng survival. Order like you've done it before, not like a tourist.",
    phrases: [
      { hanzi: "幾多位？", jyutping: "gei2 do1 wai2", en: "How many of you?", lit: "how · many · seats",
        note: "The first thing staff will say to you. Just hold up fingers if you panic." },
      { hanzi: "兩位", jyutping: "loeng5 wai2", en: "Two people", lit: "two · seats",
        note: "Use 兩 (loeng5) for counting, not 二 (ji6). 二 is for reading numbers aloud." },
      { hanzi: "唔該，俾個餐牌我", jyutping: "m4 goi1, bei2 go3 caan1 paai2 ngo5", en: "Menu, please", lit: "please · give · (classifier) · menu · me" },
      { hanzi: "我要一個…", jyutping: "ngo5 jiu3 jat1 go3 …", en: "I'll have one…", lit: "I · want · one · (classifier)",
        note: "Blunt but completely normal when ordering. Nobody expects \"could I possibly\"." },
      { hanzi: "凍檸茶少甜", jyutping: "dung3 ning4 caa4 siu2 tim4", en: "Iced lemon tea, less sugar", lit: "cold · lemon · tea · less · sweet",
        note: "The single most ordered drink in Hong Kong. 少甜 is the local move." },
      { hanzi: "熱奶茶", jyutping: "jit6 naai5 caa4", en: "Hot milk tea", lit: "hot · milk · tea" },
      { hanzi: "走冰", jyutping: "zau2 bing1", en: "No ice", lit: "leave-out · ice",
        note: "走 X means \"hold the X\" across the whole menu — 走蔥, 走青, 走糖." },
      { hanzi: "加底", jyutping: "gaa1 dai2", en: "Extra rice / noodles", lit: "add · base",
        note: "A few dollars more. 走底 means skip the rice entirely." },
      { hanzi: "有冇素食？", jyutping: "jau5 mou5 sou3 sik6", en: "Do you have vegetarian food?", lit: "have · not-have · vegetarian · food",
        note: "有冇…？ is THE way to ask if something exists. Use it everywhere." },
      { hanzi: "我唔食辣", jyutping: "ngo5 m4 sik6 laat6", en: "I don't eat spicy food", lit: "I · not · eat · spicy" },
      { hanzi: "唔該加水", jyutping: "m4 goi1 gaa1 seoi2", en: "More water, please", lit: "please · add · water" },
      { hanzi: "好味", jyutping: "hou2 mei6", en: "Delicious", lit: "good · taste",
        note: "好食 (hou2 sik6) works too and is more common for solid food." },
      { hanzi: "打包", jyutping: "daa2 baau1", en: "To take away", lit: "hit · wrap",
        note: "Also used for boxing up leftovers at the end of a meal." },
      { hanzi: "唔該埋單", jyutping: "m4 goi1 maai4 daan1", en: "Bill, please", lit: "please · close · bill",
        note: "Raise a hand and say it across the room — that's the normal volume here." },
      { hanzi: "AA制", jyutping: "AA zai3", en: "Let's split the bill", lit: "AA · system",
        note: "Said exactly like the English letters, then 制." }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "transport",
    name: "Getting Around",
    hanzi: "搭車",
    emoji: "🚕",
    color: "blue",
    blurb: "Taxis, the MTR, and the minibus shout that every Hong Konger knows.",
    phrases: [
      { hanzi: "去邊度？", jyutping: "heoi3 bin1 dou6", en: "Where to?", lit: "go · which · place",
        note: "The taxi driver's opening line. Have your destination ready." },
      { hanzi: "唔該去中環", jyutping: "m4 goi1 heoi3 zung1 waan4", en: "To Central, please", lit: "please · go · Central",
        note: "Swap in any place name after 去." },
      { hanzi: "點去…？", jyutping: "dim2 heoi3 …", en: "How do I get to…?", lit: "how · go" },
      { hanzi: "呢度落車，唔該", jyutping: "ni1 dou6 lok6 ce1, m4 goi1", en: "Stop here, please", lit: "this · place · get-off · car · please" },
      { hanzi: "前面落", jyutping: "cin4 min6 lok6", en: "I'll get off just ahead", lit: "front · side · get-off" },
      { hanzi: "有落！", jyutping: "jau5 lok6", en: "Getting off!", lit: "have · get-off",
        note: "You shout this on a red minibus. There's no bell — this is the bell." },
      { hanzi: "塞唔塞車？", jyutping: "sak1 m4 sak1 ce1", en: "Is there traffic?", lit: "jam · not · jam · car",
        note: "Verb-唔-Verb is how Cantonese asks yes/no questions. 得唔得, 好唔好, 去唔去." },
      { hanzi: "搭地鐵快啲", jyutping: "daap3 dei6 tit3 faai3 di1", en: "The MTR is faster", lit: "take · subway · fast · a-bit" },
      { hanzi: "邊個站落？", jyutping: "bin1 go3 zaam6 lok6", en: "Which station do I get off at?", lit: "which · (classifier) · station · get-off" },
      { hanzi: "我落錯車", jyutping: "ngo5 lok6 co3 ce1", en: "I got off at the wrong stop", lit: "I · get-off · wrong · car",
        note: "錯 after a verb means you did it wrongly — 講錯, 買錯, 去錯." },
      { hanzi: "八達通", jyutping: "baat3 daat6 tung1", en: "Octopus card", lit: "eight · reach · through",
        note: "Pays for transport, convenience stores, and most small shops." },
      { hanzi: "唔該轉左", jyutping: "m4 goi1 zyun3 zo2", en: "Turn left, please", lit: "please · turn · left",
        note: "Right is 轉右 (zyun3 jau6), straight on is 直行 (zik6 haang4)." },
      { hanzi: "幾遠？", jyutping: "gei2 jyun5", en: "How far is it?", lit: "how · far" },
      { hanzi: "行路去到嗎？", jyutping: "haang4 lou6 heoi3 dou3 maa3", en: "Can I walk there?", lit: "walk · road · go · arrive · (question)" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "shopping",
    name: "Shopping & Haggling",
    hanzi: "買嘢",
    emoji: "🛍️",
    color: "purple",
    blurb: "Prices, sizes, and the four words that get you a discount at a market stall.",
    phrases: [
      { hanzi: "幾多錢？", jyutping: "gei2 do1 cin2", en: "How much is it?", lit: "how · many · money" },
      { hanzi: "太貴喇", jyutping: "taai3 gwai3 laa3", en: "That's too expensive", lit: "too · expensive · (particle)",
        note: "Say it with a wince. At a market this is the opening bid, not an insult." },
      { hanzi: "平啲得唔得？", jyutping: "peng4 di1 dak1 m4 dak1", en: "Can you do it cheaper?", lit: "cheap · a-bit · can · not · can",
        note: "Works at street markets and small shops. Not in a mall." },
      { hanzi: "有冇折？", jyutping: "jau5 mou5 zit3", en: "Is there a discount?", lit: "have · not-have · discount",
        note: "In HK, 八折 means 20% OFF — the number is what you pay, not what you save." },
      { hanzi: "我睇下先", jyutping: "ngo5 tai2 haa5 sin1", en: "I'm just looking", lit: "I · look · a-bit · first",
        note: "The polite escape hatch from a pushy salesperson." },
      { hanzi: "有冇大碼？", jyutping: "jau5 mou5 daai6 maa5", en: "Do you have a large?", lit: "have · not-have · big · size",
        note: "細碼 small, 中碼 medium, 大碼 large." },
      { hanzi: "可唔可以試身？", jyutping: "ho2 m4 ho2 ji5 si3 san1", en: "Can I try it on?", lit: "can · not · can · try · body" },
      { hanzi: "我要呢個", jyutping: "ngo5 jiu3 ni1 go3", en: "I'll take this one", lit: "I · want · this · (classifier)",
        note: "呢個 = this one, 嗰個 (go2 go3) = that one. Point and you're fine." },
      { hanzi: "碌卡得唔得？", jyutping: "luk1 kaat1 dak1 m4 dak1", en: "Can I pay by card?", lit: "swipe · card · can · not · can" },
      { hanzi: "我俾現金", jyutping: "ngo5 bei2 jin6 gam1", en: "I'll pay cash", lit: "I · give · cash" },
      { hanzi: "唔使找喇", jyutping: "m4 sai2 zaau2 laa3", en: "Keep the change", lit: "no-need · give-change · (particle)" },
      { hanzi: "可唔可以退貨？", jyutping: "ho2 m4 ho2 ji5 teoi3 fo3", en: "Can I return this?", lit: "can · not · can · return · goods" },
      { hanzi: "有冇袋？", jyutping: "jau5 mou5 doi2", en: "Do you have a bag?", lit: "have · not-have · bag",
        note: "Plastic bags cost a dollar by law — you'll be asked, so know the word." }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "work",
    name: "At Work",
    hanzi: "返工",
    emoji: "💼",
    color: "teal",
    blurb: "Office Cantonese: deadlines, meetings, and getting out of things politely.",
    phrases: [
      { hanzi: "返工", jyutping: "faan1 gung1", en: "Go to work", lit: "return · work",
        note: "收工 (sau1 gung1) is finishing work — the better half of the pair." },
      { hanzi: "我遲少少", jyutping: "ngo5 ci4 siu2 siu2", en: "I'll be a little late", lit: "I · late · little · little",
        note: "Doubling 少少 softens it. 我遲到 alone sounds worse than it is." },
      { hanzi: "幾點開會？", jyutping: "gei2 dim2 hoi1 wui2", en: "What time is the meeting?", lit: "what · o'clock · open · meeting" },
      { hanzi: "幾時交？", jyutping: "gei2 si4 gaau1", en: "When is it due?", lit: "when · hand-in" },
      { hanzi: "做唔切", jyutping: "zou6 m4 cit3", en: "I can't finish in time", lit: "do · not · in-time",
        note: "唔切 after a verb = can't manage it before the cut-off. 趕唔切 is the same idea for catching things." },
      { hanzi: "幫我睇下", jyutping: "bong1 ngo5 tai2 haa5", en: "Take a look at this for me", lit: "help · me · look · a-bit",
        note: "睇下 with 下 makes any request lighter — \"just have a quick look\"." },
      { hanzi: "我跟進", jyutping: "ngo5 gan1 zeon3", en: "I'll follow up on it", lit: "I · follow · advance" },
      { hanzi: "冇問題", jyutping: "mou5 man6 tai4", en: "No problem", lit: "not-have · problem" },
      { hanzi: "我明白", jyutping: "ngo5 ming4 baak6", en: "I understand", lit: "I · clear · white",
        note: "If you don't: 我唔明 (ngo5 m4 ming4). Say it early, not after three meetings." },
      { hanzi: "麻煩你", jyutping: "maa4 faan4 nei5", en: "Sorry to trouble you", lit: "trouble · you",
        note: "Attach it to any request and you sound like a decent colleague." },
      { hanzi: "唔該晒", jyutping: "m4 goi1 saai3", en: "Thanks so much", lit: "please · completely",
        note: "晒 means \"all of it\" — it turns 唔該 up to eleven." },
      { hanzi: "今日要OT", jyutping: "gam1 jat6 jiu3 OT", en: "I have to work overtime today", lit: "today · need · overtime",
        note: "Everyone says the English letters. 加班 is understood but sounds mainland." },
      { hanzi: "我聽日放假", jyutping: "ngo5 ting1 jat6 fong3 gaa3", en: "I'm off tomorrow", lit: "I · tomorrow · release · holiday" },
      { hanzi: "交俾我啦", jyutping: "gaau1 bei2 ngo5 laa1", en: "Leave it to me", lit: "hand · give · me · (particle)" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "friends",
    name: "Making Friends",
    hanzi: "識朋友",
    emoji: "🍻",
    color: "pink",
    blurb: "Getting past hello: what people actually ask each other, and how to make plans.",
    phrases: [
      { hanzi: "你做邊行？", jyutping: "nei5 zou6 bin1 hong4", en: "What field do you work in?", lit: "you · do · which · trade",
        note: "Asked early and often. Not considered rude here." },
      { hanzi: "你住邊區？", jyutping: "nei5 zyu6 bin1 keoi1", en: "Which area do you live in?", lit: "you · live · which · district" },
      { hanzi: "得閒做啲咩？", jyutping: "dak1 haan4 zou6 di1 me1", en: "What do you do in your free time?", lit: "free-time · do · some · what" },
      { hanzi: "我學緊廣東話", jyutping: "ngo5 hok6 gan2 gwong2 dung1 waa2", en: "I'm learning Cantonese", lit: "I · learn · (ongoing) · Cantonese",
        note: "緊 after a verb = right now, in progress. 食緊飯 = currently eating." },
      { hanzi: "我識少少", jyutping: "ngo5 sik1 siu2 siu2", en: "I know a little", lit: "I · know · little · little",
        note: "Say this and watch people switch to slow, encouraging Cantonese." },
      { hanzi: "慢慢講，唔該", jyutping: "maan6 maan2 gong2, m4 goi1", en: "Slowly, please", lit: "slow · slow · speak · please" },
      { hanzi: "再講一次", jyutping: "zoi3 gong2 jat1 ci3", en: "Say that again", lit: "again · say · one · time" },
      { hanzi: "「…」點講？", jyutping: "… dim2 gong2", en: "How do you say \"…\"?", lit: "… · how · say",
        note: "Your single most valuable sentence. Point at anything and use it." },
      { hanzi: "呢個係咩意思？", jyutping: "ni1 go3 hai6 me1 ji3 si1", en: "What does this mean?", lit: "this · one · is · what · meaning" },
      { hanzi: "一齊去啦", jyutping: "jat1 cai4 heoi3 laa1", en: "Let's go together", lit: "together · go · (particle)",
        note: "啦 is what turns a statement into a friendly suggestion." },
      { hanzi: "幾時得閒？", jyutping: "gei2 si4 dak1 haan4", en: "When are you free?", lit: "when · have · free-time" },
      { hanzi: "下次啦", jyutping: "haa6 ci3 laa1", en: "Next time", lit: "next · time · (particle)",
        note: "A soft no. Everyone reads it correctly." },
      { hanzi: "飲勝！", jyutping: "jam2 sing3", en: "Cheers!", lit: "drink · victory",
        note: "Glasses up. The louder the better." },
      { hanzi: "我請客", jyutping: "ngo5 ceng2 haak3", en: "It's on me", lit: "I · invite · guest",
        note: "Expect a real fight over the bill. That fight is the point." }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "home",
    name: "Flat & Landlord",
    hanzi: "租樓",
    emoji: "🏠",
    color: "green",
    blurb: "Renting, deposits, and reporting the thing that broke at 6am.",
    phrases: [
      { hanzi: "月租幾多？", jyutping: "jyut6 zou1 gei2 do1", en: "How much is the monthly rent?", lit: "month · rent · how · much" },
      { hanzi: "包唔包水電？", jyutping: "baau1 m4 baau1 seoi2 din6", en: "Are utilities included?", lit: "include · not · include · water · electricity" },
      { hanzi: "按金幾多？", jyutping: "on3 gam1 gei2 do1", en: "How much is the deposit?", lit: "deposit · money · how · much",
        note: "Two months is standard in Hong Kong." },
      { hanzi: "可唔可以睇樓？", jyutping: "ho2 m4 ho2 ji5 tai2 lau2", en: "Can I view the flat?", lit: "can · not · can · look · building" },
      { hanzi: "有幾大？", jyutping: "jau5 gei2 daai6", en: "How big is it?", lit: "have · how · big",
        note: "Answers come in square feet, and they will be smaller than you hope." },
      { hanzi: "冷氣壞咗", jyutping: "laang5 hei3 waai6 zo2", en: "The air conditioning is broken", lit: "cold · air · broken · (done)",
        note: "咗 marks something already completed. 壞咗 = it has broken." },
      { hanzi: "漏水呀！", jyutping: "lau6 seoi2 aa3", en: "There's a leak!", lit: "leak · water · (particle)" },
      { hanzi: "塞咗渠", jyutping: "sak1 zo2 keoi4", en: "The drain is blocked", lit: "block · (done) · drain" },
      { hanzi: "冇熱水", jyutping: "mou5 jit6 seoi2", en: "There's no hot water", lit: "not-have · hot · water" },
      { hanzi: "幾時嚟修？", jyutping: "gei2 si4 lai4 sau1", en: "When will someone come to fix it?", lit: "when · come · repair" },
      { hanzi: "唔該搵人嚟睇下", jyutping: "m4 goi1 wan2 jan4 lai4 tai2 haa5", en: "Please send someone to look at it", lit: "please · find · person · come · look · a-bit" },
      { hanzi: "隔籬好嘈", jyutping: "gaak3 lei4 hou2 cou4", en: "The neighbours are very noisy", lit: "next-door · very · noisy" },
      { hanzi: "業主", jyutping: "jip6 zyu2", en: "Landlord", lit: "property · owner",
        note: "The agent is 地產經紀 (dei6 caan2 ging1 gei2)." }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "health",
    name: "Doctor & Pharmacy",
    hanzi: "睇醫生",
    emoji: "🩺",
    color: "coral",
    blurb: "How to say what hurts — the vocabulary you hope you never need at 3am.",
    phrases: [
      { hanzi: "我唔舒服", jyutping: "ngo5 m4 syu1 fuk6", en: "I don't feel well", lit: "I · not · comfortable",
        note: "The catch-all. Everything else is detail." },
      { hanzi: "我想睇醫生", jyutping: "ngo5 soeng2 tai2 ji1 sang1", en: "I'd like to see a doctor", lit: "I · want · look · doctor",
        note: "睇 covers watching, reading and consulting. 睇醫生 is literally \"look at a doctor\"." },
      { hanzi: "我頭痛", jyutping: "ngo5 tau4 tung3", en: "I have a headache", lit: "I · head · ache",
        note: "Swap the body part: 肚痛 stomach, 喉嚨痛 throat, 牙痛 tooth." },
      { hanzi: "我發燒", jyutping: "ngo5 faat3 siu1", en: "I have a fever", lit: "I · emit · burn" },
      { hanzi: "我肚痾", jyutping: "ngo5 tou5 o1", en: "I have diarrhoea", lit: "I · belly · loose" },
      { hanzi: "我感冒", jyutping: "ngo5 gam2 mou6", en: "I have a cold", lit: "I · catch · cold" },
      { hanzi: "我對…敏感", jyutping: "ngo5 deoi3 … man5 gam2", en: "I'm allergic to…", lit: "I · toward · … · sensitive",
        note: "Worth memorising exactly if it's serious. 花生 peanut, 藥物 medication." },
      { hanzi: "痛咗幾日", jyutping: "tung3 zo2 gei2 jat6", en: "It's been hurting for a few days", lit: "ache · (done) · several · days" },
      { hanzi: "有冇藥？", jyutping: "jau5 mou5 joek6", en: "Do you have medicine for this?", lit: "have · not-have · medicine" },
      { hanzi: "點食法？", jyutping: "dim2 sik6 faat3", en: "How do I take it?", lit: "how · eat · method",
        note: "Medicine is \"eaten\" in Cantonese, not taken." },
      { hanzi: "一日食幾次？", jyutping: "jat1 jat6 sik6 gei2 ci3", en: "How many times a day?", lit: "one · day · eat · how-many · times" },
      { hanzi: "好返啲喇", jyutping: "hou2 faan1 di1 laa3", en: "I'm feeling better", lit: "good · back · a-bit · (particle)" },
      { hanzi: "急症室喺邊？", jyutping: "gap1 zing3 sat1 hai2 bin1", en: "Where is A&E?", lit: "urgent · illness · room · at · where" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "numbers",
    name: "Money, Time & Numbers",
    hanzi: "數字",
    emoji: "💵",
    color: "blue",
    blurb: "Prices, dates, and being late — the arithmetic of daily life.",
    phrases: [
      { hanzi: "而家幾點？", jyutping: "ji4 gaa1 gei2 dim2", en: "What time is it now?", lit: "now · how-many · o'clock" },
      { hanzi: "三點半", jyutping: "saam1 dim2 bun3", en: "Half past three", lit: "three · o'clock · half" },
      { hanzi: "三點三", jyutping: "saam1 dim2 saam1", en: "3:15", lit: "three · o'clock · three",
        note: "Clock faces are counted in 5-minute blocks: 三 = the 3 mark = 15 minutes past." },
      { hanzi: "今日幾號？", jyutping: "gam1 jat6 gei2 hou6", en: "What's the date today?", lit: "today · how-many · number" },
      { hanzi: "聽日", jyutping: "ting1 jat6", en: "Tomorrow", lit: "listen · day",
        note: "Yesterday is 尋日 (cam4 jat6), the day after tomorrow is 後日 (hau6 jat6)." },
      { hanzi: "下個禮拜", jyutping: "haa6 go3 lai5 baai3", en: "Next week", lit: "next · (classifier) · week",
        note: "上個禮拜 is last week. 個 stays in the middle either way." },
      { hanzi: "一百蚊", jyutping: "jat1 baak3 man1", en: "One hundred dollars", lit: "one · hundred · dollar",
        note: "蚊 is the spoken word for dollars. You'll never hear 元 in a shop." },
      { hanzi: "五十蚊咋", jyutping: "ng5 sap6 man1 zaa3", en: "It's only fifty dollars", lit: "fifty · dollar · only",
        note: "咋 at the end means \"only that much\" — a small, satisfying particle." },
      { hanzi: "唔夠錢", jyutping: "m4 gau3 cin2", en: "I don't have enough money", lit: "not · enough · money" },
      { hanzi: "貴咗好多", jyutping: "gwai3 zo2 hou2 do1", en: "It's got a lot more expensive", lit: "expensive · (change) · very · much" },
      { hanzi: "我遲到喇", jyutping: "ngo5 ci4 dou3 laa3", en: "I'm running late", lit: "I · late · arrive · (particle)" },
      { hanzi: "等陣", jyutping: "dang2 zan6", en: "Hang on a moment", lit: "wait · while",
        note: "等陣 also means \"in a little while\" — 等陣見, see you shortly." },
      { hanzi: "快啲啦", jyutping: "faai3 di1 laa1", en: "Hurry up", lit: "fast · a-bit · (particle)" },
      { hanzi: "唔急", jyutping: "m4 gap1", en: "No rush", lit: "not · urgent" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "reactions",
    name: "Reactions & Opinions",
    hanzi: "回應",
    emoji: "🤨",
    color: "purple",
    blurb: "The conversational glue. Nothing makes you sound fluent faster than reacting right.",
    phrases: [
      { hanzi: "真係？", jyutping: "zan1 hai6", en: "Really?", lit: "true · is" },
      { hanzi: "係咩？", jyutping: "hai6 me1", en: "Is that so?", lit: "is · (doubt)",
        note: "咩 turns a statement into a mildly sceptical question." },
      { hanzi: "咁又係", jyutping: "gam2 jau6 hai6", en: "Fair point", lit: "so · also · is",
        note: "Perfect for conceding an argument without conceding the argument." },
      { hanzi: "我覺得…", jyutping: "ngo5 gok3 dak1 …", en: "I think…", lit: "I · feel · get" },
      { hanzi: "冇所謂", jyutping: "mou5 so2 wai6", en: "I don't mind", lit: "not-have · so-called" },
      { hanzi: "隨便啦", jyutping: "ceoi4 bin2 laa1", en: "Whatever you like", lit: "follow · convenience · (particle)",
        note: "Genuinely relaxed here — not passive-aggressive like the English." },
      { hanzi: "唔係呀嘛！", jyutping: "m4 hai6 aa4 maa3", en: "You're kidding!", lit: "not · is · (particles)",
        note: "Pure disbelief. The particles do all the work." },
      { hanzi: "好誇張", jyutping: "hou2 kwaa1 zoeng1", en: "That's ridiculous / over the top", lit: "very · exaggerated" },
      { hanzi: "慘喇", jyutping: "caam2 laa3", en: "Oh no", lit: "miserable · (particle)",
        note: "Said when you realise you've left your keys inside." },
      { hanzi: "唔緊要", jyutping: "m4 gan2 jiu3", en: "It doesn't matter", lit: "not · tight · important",
        note: "The standard reply when someone apologises to you." },
      { hanzi: "好彩", jyutping: "hou2 coi2", en: "Luckily", lit: "good · fortune" },
      { hanzi: "認真？", jyutping: "jing6 zan1", en: "Seriously?", lit: "recognise · true" },
      { hanzi: "咁都得？", jyutping: "gam2 dou1 dak1", en: "That works?!", lit: "so · even · can" },
      { hanzi: "我同意", jyutping: "ngo5 tung4 ji3", en: "I agree", lit: "I · same · meaning" },
      { hanzi: "睇情況啦", jyutping: "tai2 cing4 fong3 laa1", en: "It depends", lit: "look · situation · (particle)" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "slang",
    name: "Slang & Attitude",
    hanzi: "口語",
    emoji: "😎",
    color: "teal",
    blurb: "The words that don't make it into textbooks but come up every single day.",
    phrases: [
      { hanzi: "好正！", jyutping: "hou2 zeng3", en: "That's awesome", lit: "very · proper",
        note: "Food, films, weather, anything. Extremely Hong Kong." },
      { hanzi: "麻麻哋", jyutping: "maa4 maa2 dei2", en: "So-so, nothing special", lit: "so · so · -ish",
        note: "哋 on the end of an adjective softens it to \"-ish\"." },
      { hanzi: "頂唔順", jyutping: "ding2 m4 seon6", en: "I can't take it any more", lit: "support · not · smoothly",
        note: "Heat, a boss, a queue — all valid targets." },
      { hanzi: "慢慢嚟", jyutping: "maan6 maan2 lai4", en: "Take your time", lit: "slow · slow · come",
        note: "Kind, and very common. Say it to someone struggling." },
      { hanzi: "執生", jyutping: "zap1 saang1", en: "Play it by ear / improvise", lit: "pick-up · life",
        note: "What your boss says instead of giving you instructions." },
      { hanzi: "論盡", jyutping: "leon6 zeon6", en: "Clumsy, all fingers and thumbs", lit: "(idiom)" },
      { hanzi: "心思思", jyutping: "sam1 si1 si1", en: "Itching to do something", lit: "heart · think · think",
        note: "That feeling of half-planning a holiday during a meeting." },
      { hanzi: "唔關我事", jyutping: "m4 gwaan1 ngo5 si6", en: "Not my problem", lit: "not · concern · my · matter" },
      { hanzi: "老友", jyutping: "lou5 jau5", en: "Mate, buddy", lit: "old · friend",
        note: "Also an adjective: 好老友 = very close." },
      { hanzi: "加油！", jyutping: "gaa1 jau2", en: "You've got this!", lit: "add · oil",
        note: "Exams, marathons, breakups. The all-purpose encouragement." },
      { hanzi: "唔好啦", jyutping: "m4 hou2 laa1", en: "Let's not / don't", lit: "not · good · (particle)" },
      { hanzi: "傻嘅", jyutping: "so4 ge2", en: "Don't be silly", lit: "silly · (particle)",
        note: "Affectionate when said to a friend waving off your thanks." },
      { hanzi: "醒目", jyutping: "sing2 muk6", en: "Sharp, on the ball", lit: "awake · eye",
        note: "A real compliment. 好醒目 about a colleague means a lot." }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "trouble",
    name: "When Things Go Wrong",
    hanzi: "求助",
    emoji: "🆘",
    color: "yellow",
    blurb: "Lost, locked out, or worse. Short sentences that get help fast.",
    phrases: [
      { hanzi: "救命！", jyutping: "gau3 meng6", en: "Help!", lit: "save · life",
        note: "Emergency only. For everyday help use 幫幫我 (bong1 bong1 ngo5)." },
      { hanzi: "唔該幫幫我", jyutping: "m4 goi1 bong1 bong1 ngo5", en: "Please help me", lit: "please · help · help · me" },
      { hanzi: "我蕩失路", jyutping: "ngo5 dong6 sat1 lou6", en: "I'm lost", lit: "I · wander · lose · road" },
      { hanzi: "我唔見咗銀包", jyutping: "ngo5 m4 gin3 zo2 ngan4 baau1", en: "I've lost my wallet", lit: "I · not · see · (done) · wallet",
        note: "唔見咗 = have lost. Swap in 電話 phone, 鎖匙 keys, 護照 passport." },
      { hanzi: "有冇人識講英文？", jyutping: "jau5 mou5 jan4 sik1 gong2 jing1 man2", en: "Does anyone speak English?", lit: "have · not-have · person · know · speak · English" },
      { hanzi: "唔該報警", jyutping: "m4 goi1 bou3 ging2", en: "Please call the police", lit: "please · report · police" },
      { hanzi: "叫白車", jyutping: "giu3 baak6 ce1", en: "Call an ambulance", lit: "call · white · car",
        note: "白車 is the everyday word — literally \"white car\"." },
      { hanzi: "火燭呀！", jyutping: "fo2 zuk1 aa3", en: "Fire!", lit: "fire · burn · (particle)" },
      { hanzi: "小心！", jyutping: "siu2 sam1", en: "Watch out!", lit: "small · heart" },
      { hanzi: "我電話冇電", jyutping: "ngo5 din6 waa2 mou5 din6", en: "My phone is dead", lit: "my · phone · not-have · electricity" },
      { hanzi: "借個電話用下", jyutping: "ze3 go3 din6 waa2 jung6 haa5", en: "Could I borrow a phone?", lit: "borrow · (classifier) · phone · use · a-bit" },
      { hanzi: "我入唔到屋", jyutping: "ngo5 jap6 m4 dou2 uk1", en: "I'm locked out", lit: "I · enter · not · able · house",
        note: "V-唔到 means \"can't manage to V\" — 搵唔到 can't find, 聽唔到 can't hear." }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "phone",
    name: "Phone & Messages",
    hanzi: "電話短訊",
    emoji: "📱",
    color: "blue",
    blurb: "You lose every visual cue on a phone call, which makes it the scariest Cantonese there is. These are the lines that carry it.",
    phrases: [
      { hanzi: "喂", jyutping: "wai2", en: "Hello? (answering)", lit: "hey",
        note: "Rising tone — wai2. Said flat and loud (wai3) it's how you shout at someone across a road." },
      { hanzi: "我係…", jyutping: "ngo5 hai6…", en: "This is … speaking", lit: "I · am",
        note: "Just your name after 係. No equivalent of \"it's me here\"." },
      { hanzi: "你聽唔聽到我呀？", jyutping: "nei5 teng1 m4 teng1 dou2 ngo5 aa3", en: "Can you hear me?", lit: "you · hear · not · hear · able · me · (particle)" },
      { hanzi: "訊號唔好", jyutping: "seon3 hou6 m4 hou2", en: "The signal's bad", lit: "signal · not · good" },
      { hanzi: "我而家唔方便講", jyutping: "ngo5 ji4 gaa1 m4 fong1 bin6 gong2", en: "I can't talk right now", lit: "I · now · not · convenient · speak",
        note: "Polite and complete on its own — no excuse needed after it." },
      { hanzi: "我遲啲覆你", jyutping: "ngo5 ci4 di1 fuk1 nei5", en: "I'll get back to you", lit: "I · late · a-bit · reply · you" },
      { hanzi: "大聲啲，唔該", jyutping: "daai6 seng1 di1, m4 goi1", en: "Speak up a bit, please", lit: "big · voice · a-bit · please" },
      { hanzi: "我WhatsApp你", jyutping: "ngo5 WhatsApp nei5", en: "I'll WhatsApp you", lit: "I · WhatsApp · you",
        note: "English words get used as Cantonese verbs unchanged — send, book, check, WhatsApp." },
      { hanzi: "收到", jyutping: "sau1 dou2", en: "Got it", lit: "receive · able",
        note: "The universal reply to any message. Two syllables and you sound like a local." },
      { hanzi: "我啱啱先睇到", jyutping: "ngo5 ngaam1 ngaam1 sin1 tai2 dou2", en: "I only just saw it", lit: "I · just · just · only-then · see · able" },
      { hanzi: "你打錯電話", jyutping: "nei5 daa2 co3 din6 waa2", en: "You've got the wrong number", lit: "you · dial · wrong · phone" },
      { hanzi: "我send咗畀你", jyutping: "ngo5 send zo2 bei2 nei5", en: "I've sent it to you", lit: "I · send · (done) · give · you" },
      { hanzi: "覆返我", jyutping: "fuk1 faan1 ngo5", en: "Get back to me", lit: "reply · back · me" },
      { hanzi: "得閒再傾", jyutping: "dak1 haan4 zoi3 king1", en: "Let's talk when you're free", lit: "have-time · again · chat",
        note: "How you end a call without it sounding abrupt." }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "errands",
    name: "Bank & Paperwork",
    hanzi: "銀行手續",
    emoji: "🏦",
    color: "green",
    blurb: "Counters, queue tickets and forms. Dull, unavoidable, and almost never in the phrasebooks.",
    phrases: [
      { hanzi: "我想開戶口", jyutping: "ngo5 soeng2 hoi1 wu6 hau2", en: "I'd like to open an account", lit: "I · want · open · account" },
      { hanzi: "攞籌", jyutping: "lo2 cau4", en: "Take a queue ticket", lit: "take · ticket",
        note: "The machine by the door. Nothing happens until you've got a number." },
      { hanzi: "到我未呀？", jyutping: "dou3 ngo5 mei6 aa3", en: "Is it my turn yet?", lit: "reach · me · not-yet · (particle)" },
      { hanzi: "我要提款", jyutping: "ngo5 jiu3 tai4 fun2", en: "I'd like to withdraw money", lit: "I · want · withdraw · funds" },
      { hanzi: "唔該換散紙", jyutping: "m4 goi1 wun6 saan2 zi2", en: "Small notes, please", lit: "please · change · loose · paper",
        note: "Useful before a taxi or a market run — nobody wants your $500 note." },
      { hanzi: "要唔要預約？", jyutping: "jiu3 m4 jiu3 jyu6 joek3", en: "Do I need an appointment?", lit: "need · not · need · appointment" },
      { hanzi: "要帶咩證件？", jyutping: "jiu3 daai3 me1 zing3 gin2", en: "What documents do I need?", lit: "need · bring · what · documents" },
      { hanzi: "有冇表格要填？", jyutping: "jau5 mou5 biu2 gaak3 jiu3 tin4", en: "Is there a form to fill in?", lit: "have · not-have · form · need · fill" },
      { hanzi: "喺邊度簽名？", jyutping: "hai2 bin1 dou6 cim1 meng2", en: "Where do I sign?", lit: "at · which · place · sign · name" },
      { hanzi: "手續費幾多？", jyutping: "sau2 zuk6 fai3 gei2 do1", en: "What's the fee?", lit: "procedure · fee · how · much" },
      { hanzi: "我想寄呢個去英國", jyutping: "ngo5 soeng2 gei3 ni1 go3 heoi3 jing1 gwok3", en: "I'd like to send this to the UK", lit: "I · want · post · this · (classifier) · to · England",
        note: "Swap 英國 for wherever — 美國 US, 澳洲 Australia, 加拿大 Canada." },
      { hanzi: "要幾耐先到？", jyutping: "jiu3 gei2 noi6 sin1 dou3", en: "How long until it arrives?", lit: "need · how · long · only-then · arrive" },
      { hanzi: "我想申請…", jyutping: "ngo5 soeng2 san1 cing2…", en: "I'd like to apply for…", lit: "I · want · apply" },
      { hanzi: "你哋幾點關門？", jyutping: "nei5 dei6 gei2 dim2 gwaan1 mun4", en: "What time do you close?", lit: "you · (plural) · what · time · close · door" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "weather",
    name: "Weather & Typhoons",
    hanzi: "天氣",
    emoji: "🌦️",
    color: "teal",
    blurb: "Hong Kong's default small talk. Also genuinely operational — when the T8 goes up, the city stops.",
    phrases: [
      { hanzi: "今日好熱", jyutping: "gam1 jat6 hou2 jit6", en: "It's hot today", lit: "today · very · hot" },
      { hanzi: "好翳焗", jyutping: "hou2 ai3 guk6", en: "It's so muggy", lit: "very · stifling · stuffy",
        note: "The exact HK summer complaint: hot, still, and damp all at once. No English word does it." },
      { hanzi: "今日好凍", jyutping: "gam1 jat6 hou2 dung3", en: "It's cold today", lit: "today · very · cold" },
      { hanzi: "好潮濕", jyutping: "hou2 ciu4 sap1", en: "It's so humid", lit: "very · damp · wet" },
      { hanzi: "落緊雨", jyutping: "lok6 gan2 jyu5", en: "It's raining", lit: "fall · (ongoing) · rain" },
      { hanzi: "記得帶遮", jyutping: "gei3 dak1 daai3 ze1", en: "Remember your umbrella", lit: "remember · bring · umbrella" },
      { hanzi: "好大風", jyutping: "hou2 daai6 fung1", en: "It's really windy", lit: "very · big · wind" },
      { hanzi: "打風呀", jyutping: "daa2 fung1 aa3", en: "There's a typhoon coming", lit: "strike · wind · (particle)" },
      { hanzi: "掛八號", jyutping: "gwaa3 baat3 hou6", en: "The T8 signal is up", lit: "hang · eight · number",
        note: "At signal 8 the city shuts — offices close, buses stop. People check this before bed all summer." },
      { hanzi: "黑雨", jyutping: "hak1 jyu5", en: "Black rainstorm warning", lit: "black · rain",
        note: "The heaviest of the three rain warnings — amber, red, black. Stay where you are." },
      { hanzi: "今日幾多度？", jyutping: "gam1 jat6 gei2 do1 dou6", en: "What's the temperature today?", lit: "today · how · many · degrees" },
      { hanzi: "聽日會落雨", jyutping: "ting1 jat6 wui5 lok6 jyu5", en: "It'll rain tomorrow", lit: "tomorrow · will · fall · rain" },
      { hanzi: "出返太陽喇", jyutping: "ceot1 faan1 taai3 joeng4 laa3", en: "The sun's back out", lit: "come-out · back · sun · (particle)" },
      { hanzi: "冷氣開得太大", jyutping: "laang5 hei3 hoi1 dak1 taai3 daai6", en: "The aircon is up too high", lit: "cold · air · on · to-the-degree · too · big",
        note: "A year-round grievance. Every office in Hong Kong is 19°C in August." }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "dating",
    name: "Dating & Feelings",
    hanzi: "拍拖",
    emoji: "💗",
    color: "pink",
    blurb: "Asking someone out, saying how you feel, and the kind sentence for when you don't.",
    phrases: [
      { hanzi: "你有冇拍緊拖？", jyutping: "nei5 jau5 mou5 paak3 gan2 to1", en: "Are you seeing anyone?", lit: "you · have · not-have · dating · (ongoing)",
        note: "拍拖 is the everyday word for dating. 緊 makes it \"currently\"." },
      { hanzi: "我單身", jyutping: "ngo5 daan1 san1", en: "I'm single", lit: "I · single · body" },
      { hanzi: "你今個星期得唔得閒？", jyutping: "nei5 gam1 go3 sing1 kei4 dak1 m4 dak1 haan4", en: "Are you free this week?", lit: "you · this · (classifier) · week · have · not · have · free-time" },
      { hanzi: "不如我哋去飲杯嘢？", jyutping: "bat1 jyu4 ngo5 dei6 heoi3 jam2 bui1 je5", en: "How about we go for a drink?", lit: "how-about · we · go · drink · cup · thing",
        note: "不如 is the low-pressure way to suggest anything. It leaves the other person room to decline." },
      { hanzi: "我對你好有好感", jyutping: "ngo5 deoi3 nei5 hou2 jau5 hou2 gam2", en: "I really like you", lit: "I · toward · you · very · have · good · feeling",
        note: "Warmer than 鍾意 but short of a declaration — the honest middle step." },
      { hanzi: "我鍾意你", jyutping: "ngo5 zung1 ji3 nei5", en: "I like you", lit: "I · like · you" },
      { hanzi: "我掛住你", jyutping: "ngo5 gwaa3 zyu6 nei5", en: "I miss you", lit: "I · hang · (continuing) · you",
        note: "Literally that you're hanging in someone's thoughts." },
      { hanzi: "你好靚", jyutping: "nei5 hou2 leng3", en: "You look lovely", lit: "you · very · pretty",
        note: "靚 leng3 for a woman; 靚仔 leng3 zai2 to a man." },
      { hanzi: "今晚好開心", jyutping: "gam1 maan5 hou2 hoi1 sam1", en: "I had a really good time tonight", lit: "tonight · very · open · heart" },
      { hanzi: "我送你返屋企", jyutping: "ngo5 sung3 nei5 faan1 uk1 kei2", en: "I'll see you home", lit: "I · escort · you · back · house · home" },
      { hanzi: "下次再約", jyutping: "haa6 ci3 zoi3 joek3", en: "Let's arrange something next time", lit: "next · time · again · arrange" },
      { hanzi: "我哋做朋友好啲", jyutping: "ngo5 dei6 zou6 pang4 jau5 hou2 di1", en: "Let's just be friends", lit: "we · be · friends · good · a-bit",
        note: "The standard soft no. 好啲 \"a bit better\" does the gentling." },
      { hanzi: "佢係我男朋友", jyutping: "keoi5 hai6 ngo5 naam4 pang4 jau5", en: "He's my boyfriend", lit: "he · is · my · boyfriend",
        note: "女朋友 neoi5 pang4 jau5 for girlfriend. 佢 covers he, she and they." },
      { hanzi: "我哋分咗手", jyutping: "ngo5 dei6 fan1 zo2 sau2", en: "We broke up", lit: "we · separate · (done) · hand" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "nightlife",
    name: "Drinks & Going Out",
    hanzi: "夜蒲",
    emoji: "🍻",
    color: "purple",
    blurb: "Bars, karaoke, and the quiet panic of working out whether you've missed the last train.",
    phrases: [
      { hanzi: "今晚去邊度？", jyutping: "gam1 maan5 heoi3 bin1 dou6", en: "Where are we going tonight?", lit: "tonight · go · which · place" },
      { hanzi: "訂咗枱", jyutping: "deng6 zo2 toi2", en: "We've got a booking", lit: "reserve · (done) · table" },
      { hanzi: "我要杯啤酒", jyutping: "ngo5 jiu3 bui1 be1 zau2", en: "A beer for me", lit: "I · want · cup · beer" },
      { hanzi: "唔該加冰", jyutping: "m4 goi1 gaa1 bing1", en: "With ice, please", lit: "please · add · ice" },
      { hanzi: "再嚟一支", jyutping: "zoi3 lai4 jat1 zi1", en: "Another bottle", lit: "again · come · one · (classifier)",
        note: "支 is the classifier for bottles. 再嚟一杯 for another glass." },
      { hanzi: "飲多杯啦", jyutping: "jam2 do1 bui1 laa1", en: "Have another drink", lit: "drink · more · cup · (particle)",
        note: "啦 is what makes it an invitation rather than an instruction." },
      { hanzi: "今晚我請", jyutping: "gam1 maan5 ngo5 cing2", en: "Tonight's on me", lit: "tonight · I · treat" },
      { hanzi: "我唔飲得多", jyutping: "ngo5 m4 jam2 dak1 do1", en: "I can't drink much", lit: "I · not · drink · able · much" },
      { hanzi: "我飲醉咗", jyutping: "ngo5 jam2 zeoi3 zo2", en: "I'm drunk", lit: "I · drink · drunk · (done)" },
      { hanzi: "一齊去唱K", jyutping: "jat1 cai4 heoi3 coeng3 K", en: "Let's go to karaoke", lit: "together · go · sing · K",
        note: "唱K — the K is karaoke. The default second half of a Hong Kong night out." },
      { hanzi: "好嘈，聽唔到", jyutping: "hou2 cou4, teng1 m4 dou2", en: "It's so loud, I can't hear you", lit: "very · noisy · hear · not · able" },
      { hanzi: "你哋做到幾點？", jyutping: "nei5 dei6 zou6 dou3 gei2 dim2", en: "How late are you open?", lit: "you · (plural) · work · until · what · time" },
      { hanzi: "我搭尾班車", jyutping: "ngo5 daap3 mei5 baan1 ce1", en: "I'm getting the last train", lit: "I · ride · tail · scheduled · vehicle",
        note: "The MTR stops around 1am. This sentence ends more Hong Kong evenings than any other." },
      { hanzi: "我要返屋企喇", jyutping: "ngo5 jiu3 faan1 uk1 kei2 laa3", en: "I need to head home", lit: "I · need · return · house · home · (particle)" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "services",
    name: "Haircuts & Repairs",
    hanzi: "剪髮維修",
    emoji: "✂️",
    color: "coral",
    blurb: "Handing something of yours to a stranger and explaining what you want done to it.",
    phrases: [
      { hanzi: "我想剪頭髮", jyutping: "ngo5 soeng2 zin2 tau4 faat3", en: "I'd like a haircut", lit: "I · want · cut · head · hair" },
      { hanzi: "剪短啲", jyutping: "zin2 dyun2 di1", en: "A bit shorter", lit: "cut · short · a-bit",
        note: "啲 after an adjective is \"a bit more\" — 平啲 cheaper, 快啲 faster, 細啲 smaller." },
      { hanzi: "唔好剪太短", jyutping: "m4 hou2 zin2 taai3 dyun2", en: "Don't cut it too short", lit: "don't · cut · too · short",
        note: "唔好 + verb is how you tell someone not to do something without being rude." },
      { hanzi: "同之前一樣", jyutping: "tung4 zi1 cin4 jat1 joeng6", en: "Same as last time", lit: "same-as · before · one · kind" },
      { hanzi: "要唔要洗頭？", jyutping: "jiu3 m4 jiu3 sai2 tau4", en: "Do you want a wash?", lit: "want · not · want · wash · head",
        note: "They'll ask you this, not the other way round. 唔使 (m4 sai2) to decline." },
      { hanzi: "我要乾洗", jyutping: "ngo5 jiu3 gon1 sai2", en: "Dry cleaning, please", lit: "I · want · dry · wash" },
      { hanzi: "條褲要改短", jyutping: "tiu4 fu3 jiu3 goi2 dyun2", en: "These trousers need taking up", lit: "(classifier) · trousers · need · alter · short" },
      { hanzi: "部電話爛咗", jyutping: "bou6 din6 waa2 laan6 zo2", en: "My phone is broken", lit: "(classifier) · phone · broken · (done)",
        note: "部 is the classifier for machines — 部電腦 computer, 部車 car." },
      { hanzi: "整唔整到？", jyutping: "zing2 m4 zing2 dou2", en: "Can you fix it?", lit: "fix · not · fix · able" },
      { hanzi: "換電池得唔得？", jyutping: "wun6 din6 ci4 dak1 m4 dak1", en: "Can you replace the battery?", lit: "change · battery · can · not · can" },
      { hanzi: "修理要幾錢？", jyutping: "sau1 lei5 jiu3 gei2 cin2", en: "How much to repair it?", lit: "repair · need · how · much · money" },
      { hanzi: "幾時攞得返？", jyutping: "gei2 si4 lo2 dak1 faan1", en: "When can I collect it?", lit: "when · take · able · back" },
      { hanzi: "有冇保養？", jyutping: "jau5 mou5 bou2 joeng5", en: "Is it under warranty?", lit: "have · not-have · maintain · support" },
      { hanzi: "聽日得唔得？", jyutping: "ting1 jat6 dak1 m4 dak1", en: "Would tomorrow work?", lit: "tomorrow · can · not · can" }
    ]
  }
];


/* ==========================================================================
   DIALOGUES — short scenes you can role-play.

   Each line has a speaker key. `you` marks the lines the learner plays in
   role-play mode; everything else is the other person and gets read aloud.
   ========================================================================== */

const DIALOGUES = [
  {
    id: "chachaanteng",
    title: "Lunch at a cha chaan teng",
    hanzi: "茶餐廳食晏",
    emoji: "🍱",
    color: "yellow",
    level: "Beginner",
    setup: "You sit down at a busy cha chaan teng. The waiter is already at your table with a pen.",
    lines: [
      { who: "staff", name: "Waiter", hanzi: "幾多位？", jyutping: "gei2 do1 wai2", en: "How many of you?" },
      { who: "you", name: "You", hanzi: "一位，唔該。", jyutping: "jat1 wai2, m4 goi1", en: "Just one, thanks." },
      { who: "staff", name: "Waiter", hanzi: "坐呢邊。飲咩？", jyutping: "co5 ni1 bin1. jam2 me1", en: "Sit over here. What are you drinking?" },
      { who: "you", name: "You", hanzi: "凍檸茶少甜，唔該。", jyutping: "dung3 ning4 caa4 siu2 tim4, m4 goi1", en: "Iced lemon tea, less sugar, please." },
      { who: "staff", name: "Waiter", hanzi: "食咩？", jyutping: "sik6 me1", en: "And to eat?" },
      { who: "you", name: "You", hanzi: "我要一個叉燒飯。", jyutping: "ngo5 jiu3 jat1 go3 caa1 siu1 faan6", en: "I'll have the char siu rice." },
      { who: "staff", name: "Waiter", hanzi: "加底加三蚊。", jyutping: "gaa1 dai2 gaa1 saam1 man1", en: "Extra rice is three dollars more." },
      { who: "you", name: "You", hanzi: "唔使喇，多謝。", jyutping: "m4 sai2 laa3, do1 ze6", en: "No need, thanks." },
      { who: "staff", name: "Waiter", hanzi: "好，等陣。", jyutping: "hou2, dang2 zan6", en: "Right, won't be long." },
      { who: "you", name: "You", hanzi: "唔該埋單！", jyutping: "m4 goi1 maai4 daan1", en: "Bill, please!" }
    ]
  },

  {
    id: "taxi",
    title: "Taking a taxi",
    hanzi: "搭的士",
    emoji: "🚕",
    color: "blue",
    level: "Beginner",
    setup: "You flag a red taxi on the street. The driver doesn't look up from his phone.",
    lines: [
      { who: "driver", name: "Driver", hanzi: "去邊度？", jyutping: "heoi3 bin1 dou6", en: "Where to?" },
      { who: "you", name: "You", hanzi: "唔該去尖沙咀。", jyutping: "m4 goi1 heoi3 zim1 saa1 zeoi2", en: "Tsim Sha Tsui, please." },
      { who: "driver", name: "Driver", hanzi: "而家好塞車㗎。", jyutping: "ji4 gaa1 hou2 sak1 ce1 gaa3", en: "There's a lot of traffic right now." },
      { who: "you", name: "You", hanzi: "冇問題，唔急。", jyutping: "mou5 man6 tai4, m4 gap1", en: "That's fine, I'm not in a rush." },
      { who: "driver", name: "Driver", hanzi: "去邊條街？", jyutping: "heoi3 bin1 tiu4 gaai1", en: "Which street?" },
      { who: "you", name: "You", hanzi: "彌敦道就得喇。", jyutping: "nei4 deon1 dou6 zau6 dak1 laa3", en: "Nathan Road is fine." },
      { who: "you", name: "You", hanzi: "呢度落車，唔該。", jyutping: "ni1 dou6 lok6 ce1, m4 goi1", en: "I'll get off here, please." },
      { who: "driver", name: "Driver", hanzi: "八十六蚊。", jyutping: "baat3 sap6 luk6 man1", en: "Eighty-six dollars." },
      { who: "you", name: "You", hanzi: "俾一百，唔使找喇。", jyutping: "bei2 jat1 baak3, m4 sai2 zaau2 laa3", en: "Here's a hundred, keep the change." }
    ]
  },

  {
    id: "market",
    title: "Haggling at the market",
    hanzi: "街市講價",
    emoji: "🥬",
    color: "green",
    level: "Intermediate",
    setup: "A wet market stall. The vegetables look good and the price does not.",
    lines: [
      { who: "seller", name: "Stallholder", hanzi: "靚仔，要啲咩？", jyutping: "leng3 zai2, jiu3 di1 me1", en: "Hey there, what do you need?" },
      { who: "you", name: "You", hanzi: "呢啲菜幾多錢？", jyutping: "ni1 di1 coi3 gei2 do1 cin2", en: "How much are these vegetables?" },
      { who: "seller", name: "Stallholder", hanzi: "三十蚊一斤。", jyutping: "saam1 sap6 man1 jat1 gan1", en: "Thirty dollars a catty." },
      { who: "you", name: "You", hanzi: "嘩，太貴喇！", jyutping: "waa4, taai3 gwai3 laa3", en: "Wow, that's too expensive!" },
      { who: "you", name: "You", hanzi: "平啲得唔得？", jyutping: "peng4 di1 dak1 m4 dak1", en: "Can you do it cheaper?" },
      { who: "seller", name: "Stallholder", hanzi: "二十五啦，好新鮮㗎。", jyutping: "ji6 sap6 ng5 laa1, hou2 san1 sin1 gaa3", en: "Twenty-five then, they're very fresh." },
      { who: "you", name: "You", hanzi: "要兩斤，二十蚊得唔得？", jyutping: "jiu3 loeng5 gan1, ji6 sap6 man1 dak1 m4 dak1", en: "I'll take two catties — twenty each?" },
      { who: "seller", name: "Stallholder", hanzi: "好啦好啦，畀你啦。", jyutping: "hou2 laa1 hou2 laa1, bei2 nei5 laa1", en: "Fine, fine, they're yours." },
      { who: "you", name: "You", hanzi: "多謝晒！", jyutping: "do1 ze6 saai3", en: "Thanks a lot!" }
    ]
  },

  {
    id: "party",
    title: "Meeting someone at a party",
    hanzi: "派對識朋友",
    emoji: "🥂",
    color: "pink",
    level: "Intermediate",
    setup: "A friend's rooftop. Someone hands you a drink and starts talking.",
    lines: [
      { who: "other", name: "Ka Yan", hanzi: "你好，我叫嘉欣。", jyutping: "nei5 hou2, ngo5 giu3 gaa1 jan1", en: "Hi, I'm Ka Yan." },
      { who: "you", name: "You", hanzi: "你好！我識少少廣東話。", jyutping: "nei5 hou2! ngo5 sik1 siu2 siu2 gwong2 dung1 waa2", en: "Hi! I speak a little Cantonese." },
      { who: "other", name: "Ka Yan", hanzi: "嘩，好叻喎！你做邊行？", jyutping: "waa4, hou2 lek1 wo3! nei5 zou6 bin1 hong4", en: "Wow, impressive! What field are you in?" },
      { who: "you", name: "You", hanzi: "我做設計。你呢？", jyutping: "ngo5 zou6 cit3 gai3. nei5 ne1", en: "I work in design. And you?" },
      { who: "other", name: "Ka Yan", hanzi: "我做老師。你住邊區？", jyutping: "ngo5 zou6 lou5 si1. nei5 zyu6 bin1 keoi1", en: "I'm a teacher. Which area do you live in?" },
      { who: "you", name: "You", hanzi: "我住喺灣仔。慢慢講，唔該。", jyutping: "ngo5 zyu6 hai2 waan1 zai2. maan6 maan2 gong2, m4 goi1", en: "I live in Wan Chai. Slowly, please." },
      { who: "other", name: "Ka Yan", hanzi: "冇問題！得閒一齊飲嘢啦。", jyutping: "mou5 man6 tai4! dak1 haan4 jat1 cai4 jam2 je5 laa1", en: "No problem! Let's grab a drink sometime." },
      { who: "you", name: "You", hanzi: "好呀，飲勝！", jyutping: "hou2 aa3, jam2 sing3", en: "Sounds good — cheers!" }
    ]
  },

  {
    id: "late",
    title: "Telling your boss you're late",
    hanzi: "話俾老細聽你遲到",
    emoji: "⏰",
    color: "teal",
    level: "Intermediate",
    setup: "The train is stuck at Admiralty. Your 9:30 meeting is not going to happen.",
    lines: [
      { who: "you", name: "You", hanzi: "喂，陳生，唔好意思。", jyutping: "wai2, can4 saang1, m4 hou2 ji3 si1", en: "Hello Mr Chan, sorry to bother you." },
      { who: "boss", name: "Mr Chan", hanzi: "喂，咩事呀？", jyutping: "wai2, me1 si6 aa3", en: "Hello, what's up?" },
      { who: "you", name: "You", hanzi: "地鐵壞咗，我遲少少。", jyutping: "dei6 tit3 waai6 zo2, ngo5 ci4 siu2 siu2", en: "The MTR has broken down, I'll be a little late." },
      { who: "boss", name: "Mr Chan", hanzi: "大概幾點到？", jyutping: "daai6 koi3 gei2 dim2 dou3", en: "Roughly what time will you arrive?" },
      { who: "you", name: "You", hanzi: "大概十點。", jyutping: "daai6 koi3 sap6 dim2", en: "Around ten." },
      { who: "boss", name: "Mr Chan", hanzi: "好，我哋遲啲開會。", jyutping: "hou2, ngo5 dei6 ci4 di1 hoi1 wui2", en: "Fine, we'll push the meeting back." },
      { who: "you", name: "You", hanzi: "唔該晒，麻煩你喇。", jyutping: "m4 goi1 saai3, maa4 faan4 nei5 laa3", en: "Thank you so much, sorry for the trouble." },
      { who: "boss", name: "Mr Chan", hanzi: "唔緊要，小心啲。", jyutping: "m4 gan2 jiu3, siu2 sam1 di1", en: "It's fine, take care." }
    ]
  },

  {
    id: "clinic",
    title: "At the clinic",
    hanzi: "睇醫生",
    emoji: "🩺",
    color: "coral",
    level: "Intermediate",
    setup: "A neighbourhood clinic. You've had a headache for three days.",
    lines: [
      { who: "doc", name: "Doctor", hanzi: "邊度唔舒服？", jyutping: "bin1 dou6 m4 syu1 fuk6", en: "What's bothering you?" },
      { who: "you", name: "You", hanzi: "我頭痛，痛咗三日。", jyutping: "ngo5 tau4 tung3, tung3 zo2 saam1 jat6", en: "I have a headache — for three days now." },
      { who: "doc", name: "Doctor", hanzi: "有冇發燒？", jyutping: "jau5 mou5 faat3 siu1", en: "Any fever?" },
      { who: "you", name: "You", hanzi: "冇，但係好攰。", jyutping: "mou5, daan6 hai6 hou2 gui6", en: "No, but I'm very tired." },
      { who: "doc", name: "Doctor", hanzi: "有冇食藥？", jyutping: "jau5 mou5 sik6 joek6", en: "Have you taken anything for it?" },
      { who: "you", name: "You", hanzi: "冇。我對阿士匹靈敏感。", jyutping: "mou5. ngo5 deoi3 aa3 si6 pat1 ling4 man5 gam2", en: "No. I'm allergic to aspirin." },
      { who: "doc", name: "Doctor", hanzi: "明白。呢啲藥一日食三次。", jyutping: "ming4 baak6. ni1 di1 joek6 jat1 jat6 sik6 saam1 ci3", en: "Understood. Take this medicine three times a day." },
      { who: "you", name: "You", hanzi: "食飯前定食飯後？", jyutping: "sik6 faan6 cin4 ding6 sik6 faan6 hau6", en: "Before or after meals?" },
      { who: "doc", name: "Doctor", hanzi: "食飯後。多啲休息。", jyutping: "sik6 faan6 hau6. do1 di1 jau1 sik1", en: "After meals. And get more rest." },
      { who: "you", name: "You", hanzi: "唔該晒醫生。", jyutping: "m4 goi1 saai3 ji1 sang1", en: "Thank you, doctor." }
    ]
  },

  {
    id: "salon",
    title: "Getting a haircut",
    hanzi: "剪頭髮",
    emoji: "✂️",
    color: "coral",
    level: "Beginner",
    setup: "You're in the chair. The stylist is holding scissors and waiting for a number.",
    lines: [
      { who: "staff", name: "Stylist", hanzi: "今日想點剪？", jyutping: "gam1 jat6 soeng2 dim2 zin2", en: "How would you like it today?" },
      { who: "you", name: "You", hanzi: "剪短啲，同之前一樣。", jyutping: "zin2 dyun2 di1, tung4 zi1 cin4 jat1 joeng6", en: "A bit shorter, same as last time." },
      { who: "staff", name: "Stylist", hanzi: "後面要唔要剷青？", jyutping: "hau6 min6 jiu3 m4 jiu3 caan2 ceng1", en: "Do you want the back cut close?" },
      { who: "you", name: "You", hanzi: "唔好剪太短。", jyutping: "m4 hou2 zin2 taai3 dyun2", en: "Don't cut it too short." },
      { who: "staff", name: "Stylist", hanzi: "冇問題。要唔要洗頭？", jyutping: "mou5 man6 tai4. jiu3 m4 jiu3 sai2 tau4", en: "No problem. Would you like a wash?" },
      { who: "you", name: "You", hanzi: "唔使喇，唔該。", jyutping: "m4 sai2 laa3, m4 goi1", en: "No need, thanks." },
      { who: "staff", name: "Stylist", hanzi: "咁樣得唔得？", jyutping: "gam2 joeng6 dak1 m4 dak1", en: "Is this alright?" },
      { who: "you", name: "You", hanzi: "好靚，多謝晒！", jyutping: "hou2 leng3, do1 ze6 saai3", en: "Looks great, thanks a lot!" }
    ]
  },

  {
    id: "bank",
    title: "Opening a bank account",
    hanzi: "去銀行開戶口",
    emoji: "🏦",
    color: "green",
    level: "Intermediate",
    setup: "You've taken a queue ticket and waited forty minutes. Your number is finally up.",
    lines: [
      { who: "staff", name: "Teller", hanzi: "唔該，下一位。要辦咩手續？", jyutping: "m4 goi1, haa6 jat1 wai2. jiu3 baan6 me1 sau2 zuk6", en: "Next, please. What can I do for you?" },
      { who: "you", name: "You", hanzi: "我想開戶口。", jyutping: "ngo5 soeng2 hoi1 wu6 hau2", en: "I'd like to open an account." },
      { who: "staff", name: "Teller", hanzi: "有冇帶身份證同住址證明？", jyutping: "jau5 mou5 daai3 san1 fan2 zing3 tung4 zyu6 zi2 zing3 ming4", en: "Have you brought your ID and proof of address?" },
      { who: "you", name: "You", hanzi: "有。仲要帶咩證件？", jyutping: "jau5. zung6 jiu3 daai3 me1 zing3 gin2", en: "Yes. Do I need any other documents?" },
      { who: "staff", name: "Teller", hanzi: "夠喇。填埋呢張表格。", jyutping: "gau3 laa3. tin4 maai4 ni1 zoeng1 biu2 gaak3", en: "That's enough. Fill in this form as well." },
      { who: "you", name: "You", hanzi: "喺邊度簽名？", jyutping: "hai2 bin1 dou6 cim1 meng2", en: "Where do I sign?" },
      { who: "staff", name: "Teller", hanzi: "下面呢度。要幾日先開到。", jyutping: "haa6 min6 ni1 dou6. jiu3 gei2 jat6 sin1 hoi1 dou2", en: "Down here. It'll take a few days to open." },
      { who: "you", name: "You", hanzi: "手續費幾多？", jyutping: "sau2 zuk6 fai3 gei2 do1", en: "What's the fee?" },
      { who: "staff", name: "Teller", hanzi: "唔使錢。搞掂喇。", jyutping: "m4 sai2 cin2. gaau2 dim6 laa3", en: "No charge. All done." }
    ]
  },

  {
    id: "askout",
    title: "Asking someone out",
    hanzi: "約人出街",
    emoji: "💗",
    color: "pink",
    level: "Intermediate",
    setup: "You've been messaging for two weeks. Time to say something.",
    lines: [
      { who: "other", name: "Wing", hanzi: "喂，做緊咩呀？", jyutping: "wai2, zou6 gan2 me1 aa3", en: "Hey, what are you up to?" },
      { who: "you", name: "You", hanzi: "啱啱放工。你今個星期得唔得閒？", jyutping: "ngaam1 ngaam1 fong3 gung1. nei5 gam1 go3 sing1 kei4 dak1 m4 dak1 haan4", en: "Just finished work. Are you free this week?" },
      { who: "other", name: "Wing", hanzi: "星期五得。做咩呀？", jyutping: "sing1 kei4 ng5 dak1. zou6 me1 aa3", en: "Friday works. Why?" },
      { who: "you", name: "You", hanzi: "不如我哋去飲杯嘢？", jyutping: "bat1 jyu4 ngo5 dei6 heoi3 jam2 bui1 je5", en: "How about we go for a drink?" },
      { who: "other", name: "Wing", hanzi: "好呀！去邊度好？", jyutping: "hou2 aa3! heoi3 bin1 dou6 hou2", en: "Sure! Where should we go?" },
      { who: "you", name: "You", hanzi: "我訂枱，八點得唔得？", jyutping: "ngo5 deng6 toi2, baat3 dim2 dak1 m4 dak1", en: "I'll book a table — does eight work?" },
      { who: "other", name: "Wing", hanzi: "冇問題，見。", jyutping: "mou5 man6 tai4, gin3", en: "No problem, see you." },
      { who: "you", name: "You", hanzi: "星期五見！", jyutping: "sing1 kei4 ng5 gin3", en: "See you Friday!" }
    ]
  },

  {
    id: "typhoon",
    title: "The T8 goes up",
    hanzi: "掛八號風球",
    emoji: "🌀",
    color: "teal",
    level: "Intermediate",
    setup: "It's 6am, the wind is howling, and your colleague is calling to work out whether anyone is going in.",
    lines: [
      { who: "other", name: "Ming", hanzi: "喂，你起咗身未？", jyutping: "wai2, nei5 hei2 zo2 san1 mei6", en: "Hey, are you up yet?" },
      { who: "you", name: "You", hanzi: "起咗。掛八號呀？", jyutping: "hei2 zo2. gwaa3 baat3 hou6 aa3", en: "I'm up. Is the T8 hoisted?" },
      { who: "other", name: "Ming", hanzi: "係呀，啱啱掛。今日唔使返工。", jyutping: "hai6 aa3, ngaam1 ngaam1 gwaa3. gam1 jat6 m4 sai2 faan1 gung1", en: "Yes, just went up. No work today." },
      { who: "you", name: "You", hanzi: "咁開會呢？", jyutping: "gam2 hoi1 wui2 ne1", en: "What about the meeting, then?" },
      { who: "other", name: "Ming", hanzi: "改咗聽日。你嗰邊風大唔大？", jyutping: "goi2 zo2 ting1 jat6. nei5 go2 bin1 fung1 daai6 m4 daai6", en: "Moved to tomorrow. Is the wind bad where you are?" },
      { who: "you", name: "You", hanzi: "好大風，仲落緊雨添。", jyutping: "hou2 daai6 fung1, zung6 lok6 gan2 jyu5 tim1", en: "Very windy, and it's raining on top of that." },
      { who: "other", name: "Ming", hanzi: "咁你唔好出街喇。", jyutping: "gam2 nei5 m4 hou2 ceot1 gaai1 laa3", en: "Then don't go outside." },
      { who: "you", name: "You", hanzi: "知喇。小心啲，聽日見。", jyutping: "zi1 laa3. siu2 sam1 di1, ting1 jat6 gin3", en: "I know. Stay safe, see you tomorrow." }
    ]
  }
];


/* ==========================================================================
   SENTENCES — used by the sentence-scramble game (builder.html).

   `chunks` is the sentence broken into the pieces a native speaker would feel
   as single units. The game shuffles them and you tap them back into order.
   ========================================================================== */

const SENTENCES = [
  { en: "I'd like an iced lemon tea.", jyutping: "ngo5 soeng2 jiu3 jat1 bui1 dung3 ning4 caa4",
    chunks: [["我", "ngo5"], ["想要", "soeng2 jiu3"], ["一杯", "jat1 bui1"], ["凍檸茶", "dung3 ning4 caa4"]],
    note: "Quantity + classifier (一杯) always sits directly in front of the thing being counted." },

  { en: "Can you make it a bit cheaper?", jyutping: "peng4 di1 dak1 m4 dak1",
    chunks: [["平", "peng4"], ["啲", "di1"], ["得", "dak1"], ["唔得", "m4 dak1"]],
    note: "得唔得 is the yes/no question tacked onto the end — literally \"can, not can\"." },

  { en: "I'm learning Cantonese now.", jyutping: "ngo5 ji4 gaa1 hok6 gan2 gwong2 dung1 waa2",
    chunks: [["我", "ngo5"], ["而家", "ji4 gaa1"], ["學緊", "hok6 gan2"], ["廣東話", "gwong2 dung1 waa2"]],
    note: "Time words (而家, 聽日) come early — right after the subject, before the verb." },

  { en: "Please stop here.", jyutping: "m4 goi1 ni1 dou6 lok6 ce1",
    chunks: [["唔該", "m4 goi1"], ["呢度", "ni1 dou6"], ["落車", "lok6 ce1"]],
    note: "Place before verb: where it happens is stated before what happens." },

  { en: "I don't have enough money today.", jyutping: "ngo5 gam1 jat6 m4 gau3 cin2",
    chunks: [["我", "ngo5"], ["今日", "gam1 jat6"], ["唔夠", "m4 gau3"], ["錢", "cin2"]] },

  { en: "The air conditioning in my flat is broken.", jyutping: "ngo5 uk1 kei2 ge3 laang5 hei3 waai6 zo2",
    chunks: [["我屋企", "ngo5 uk1 kei2"], ["嘅", "ge3"], ["冷氣", "laang5 hei3"], ["壞咗", "waai6 zo2"]],
    note: "嘅 is the possessive — A 嘅 B means \"A's B\", the reverse of English word order." },

  { en: "What time is the meeting tomorrow?", jyutping: "ting1 jat6 gei2 dim2 hoi1 wui2",
    chunks: [["聽日", "ting1 jat6"], ["幾點", "gei2 dim2"], ["開會", "hoi1 wui2"]],
    note: "No word order change for questions — 幾點 just sits where the answer would go." },

  { en: "Do you have anything vegetarian?", jyutping: "jau5 mou5 sou3 sik6 aa3",
    chunks: [["有冇", "jau5 mou5"], ["素食", "sou3 sik6"], ["呀", "aa3"]] },

  { en: "I've lost my wallet.", jyutping: "ngo5 m4 gin3 zo2 go3 ngan4 baau1",
    chunks: [["我", "ngo5"], ["唔見咗", "m4 gin3 zo2"], ["個", "go3"], ["銀包", "ngan4 baau1"]],
    note: "咗 marks the action as already done. It goes straight after the verb, never at the end." },

  { en: "Sorry, I'll be a little late.", jyutping: "m4 hou2 ji3 si1, ngo5 ci4 siu2 siu2",
    chunks: [["唔好意思", "m4 hou2 ji3 si1"], ["我", "ngo5"], ["遲", "ci4"], ["少少", "siu2 siu2"]] },

  { en: "How do you say this in Cantonese?", jyutping: "ni1 go3 gwong2 dung1 waa2 dim2 gong2",
    chunks: [["呢個", "ni1 go3"], ["廣東話", "gwong2 dung1 waa2"], ["點講", "dim2 gong2"]],
    note: "Topic first: name the thing, then ask about it. Very Cantonese." },

  { en: "Let's have a drink together sometime.", jyutping: "dak1 haan4 jat1 cai4 jam2 je5 laa1",
    chunks: [["得閒", "dak1 haan4"], ["一齊", "jat1 cai4"], ["飲嘢", "jam2 je5"], ["啦", "laa1"]],
    note: "啦 at the end is what makes it an invitation rather than a statement." },

  { en: "Are the utilities included?", jyutping: "baau1 m4 baau1 seoi2 din6 aa3",
    chunks: [["包", "baau1"], ["唔包", "m4 baau1"], ["水電", "seoi2 din6"], ["呀", "aa3"]] },

  { en: "I've had a headache for three days.", jyutping: "ngo5 tau4 tung3 zo2 saam1 jat6",
    chunks: [["我", "ngo5"], ["頭痛", "tau4 tung3"], ["咗", "zo2"], ["三日", "saam1 jat6"]],
    note: "Duration goes after the verb, not before — the opposite of the time-when rule." },

  { en: "I can't finish this today.", jyutping: "ngo5 gam1 jat6 zou6 m4 cit3",
    chunks: [["我", "ngo5"], ["今日", "gam1 jat6"], ["做", "zou6"], ["唔切", "m4 cit3"]] },

  { en: "Can I pay by card?", jyutping: "luk1 kaat1 dak1 m4 dak1 aa3",
    chunks: [["碌卡", "luk1 kaat1"], ["得", "dak1"], ["唔得", "m4 dak1"], ["呀", "aa3"]] },

  { en: "I can't talk right now.", jyutping: "ngo5 ji4 gaa1 m4 fong1 bin6 gong2",
    chunks: [["我", "ngo5"], ["而家", "ji4 gaa1"], ["唔方便", "m4 fong1 bin6"], ["講", "gong2"]],
    note: "唔方便 is \"not convenient\" — a complete, polite reason on its own." },

  { en: "I'll get back to you later.", jyutping: "ngo5 ci4 di1 fuk1 nei5",
    chunks: [["我", "ngo5"], ["遲啲", "ci4 di1"], ["覆", "fuk1"], ["你", "nei5"]] },

  { en: "How about we go for a drink?", jyutping: "bat1 jyu4 ngo5 dei6 heoi3 jam2 bui1 je5",
    chunks: [["不如", "bat1 jyu4"], ["我哋", "ngo5 dei6"], ["去", "heoi3"], ["飲杯嘢", "jam2 bui1 je5"]],
    note: "不如 opens a suggestion. Everything after it is what you're proposing." },

  { en: "Are you free this week?", jyutping: "nei5 gam1 go3 sing1 kei4 dak1 m4 dak1 haan4",
    chunks: [["你", "nei5"], ["今個星期", "gam1 go3 sing1 kei4"], ["得唔得閒", "dak1 m4 dak1 haan4"]] },

  { en: "The wind is strong and it's raining too.", jyutping: "hou2 daai6 fung1, zung6 lok6 gan2 jyu5 tim1",
    chunks: [["好大風", "hou2 daai6 fung1"], ["仲", "zung6"], ["落緊雨", "lok6 gan2 jyu5"], ["添", "tim1"]],
    note: "仲…添 wraps around the extra thing — \"and on top of that…\"." },

  { en: "Don't cut it too short.", jyutping: "m4 hou2 zin2 taai3 dyun2",
    chunks: [["唔好", "m4 hou2"], ["剪", "zin2"], ["太", "taai3"], ["短", "dyun2"]],
    note: "唔好 + verb is the ordinary negative command. Not rude, just direct." },

  { en: "When can I collect it?", jyutping: "gei2 si4 lo2 dak1 faan1 aa3",
    chunks: [["幾時", "gei2 si4"], ["攞", "lo2"], ["得返", "dak1 faan1"], ["呀", "aa3"]] },

  { en: "What documents do I need to bring?", jyutping: "jiu3 daai3 me1 zing3 gin2 aa3",
    chunks: [["要", "jiu3"], ["帶", "daai3"], ["咩", "me1"], ["證件", "zing3 gin2"], ["呀", "aa3"]] },

  { en: "I'm getting the last train home.", jyutping: "ngo5 daap3 mei5 baan1 ce1 faan1 uk1 kei2",
    chunks: [["我", "ngo5"], ["搭", "daap3"], ["尾班車", "mei5 baan1 ce1"], ["返屋企", "faan1 uk1 kei2"]] },

  { en: "I only just saw your message.", jyutping: "ngo5 ngaam1 ngaam1 sin1 tai2 dou2",
    chunks: [["我", "ngo5"], ["啱啱", "ngaam1 ngaam1"], ["先", "sin1"], ["睇到", "tai2 dou2"]],
    note: "啱啱先 = \"only just now\". 到 on the end of a verb means you managed it." }
];


/* ==========================================================================
   PARTICLES — the little words at the end of a sentence.

   Cantonese carries in particles what English carries in tone of voice. Same
   sentence, different final syllable, completely different attitude. This is
   the thing that makes a learner sound blunt without knowing why.
   ========================================================================== */

const PARTICLES = [
  { p: "啦", jyutping: "laa1", role: "Suggesting / urging",
    gloss: "Turns a statement into \"come on, let's\" or a gentle push.",
    example: { hanzi: "一齊去啦", jyutping: "jat1 cai4 heoi3 laa1", en: "Let's go together" } },

  { p: "喇", jyutping: "laa3", role: "Something has changed",
    gloss: "Marks a new state of affairs — it wasn't like this before, it is now.",
    example: { hanzi: "我食飽喇", jyutping: "ngo5 sik6 baau2 laa3", en: "I'm full now" } },

  { p: "㗎", jyutping: "gaa3", role: "Stating a fact",
    gloss: "\"That's just how it is.\" Adds matter-of-fact authority.",
    example: { hanzi: "佢好忙㗎", jyutping: "keoi5 hou2 mong4 gaa3", en: "He's genuinely busy, you know" } },

  { p: "咩", jyutping: "me1", role: "Surprised question",
    gloss: "\"Really? Is that so?\" Doubt, mild disbelief.",
    example: { hanzi: "你唔去咩？", jyutping: "nei5 m4 heoi3 me1", en: "You're not going?!" } },

  { p: "呢", jyutping: "ne1", role: "And what about…?",
    gloss: "Bounces the question back, or softens a follow-up.",
    example: { hanzi: "你呢？", jyutping: "nei5 ne1", en: "And you?" } },

  { p: "喎", jyutping: "wo3", role: "Noticing / reporting",
    gloss: "\"Oh — turns out…\" A little discovery, or passing on what you heard.",
    example: { hanzi: "落雨喎", jyutping: "lok6 jyu5 wo3", en: "Hey, it's raining" } },

  { p: "添", jyutping: "tim1", role: "On top of that",
    gloss: "\"And what's more…\" Adds one more thing, often with feeling.",
    example: { hanzi: "仲要落雨添", jyutping: "zung6 jiu3 lok6 jyu5 tim1", en: "And on top of it, it's raining" } },

  { p: "咋", jyutping: "zaa3", role: "Only that much",
    gloss: "Downplays: \"just\", \"only\", \"that's all\".",
    example: { hanzi: "五十蚊咋", jyutping: "ng5 sap6 man1 zaa3", en: "It's only fifty dollars" } },

  { p: "啩", jyutping: "gwaa3", role: "I suppose",
    gloss: "Hedges a guess — \"probably\", \"I think so anyway\".",
    example: { hanzi: "佢會嚟啩", jyutping: "keoi5 wui5 lai4 gwaa3", en: "He'll probably come, I guess" } },

  { p: "嘅", jyutping: "ge3", role: "That's how it is",
    gloss: "Softens an assertion into an explanation.",
    example: { hanzi: "佢係咁嘅", jyutping: "keoi5 hai6 gam2 ge3", en: "That's just how she is" } }
];

/* Quiz items for the particle game: one sentence, one missing particle. */
const PARTICLE_QUIZ = [
  { stem: "一齊去___", jyutping: "jat1 cai4 heoi3 ___", en: "Let's go together (inviting a friend)",
    answer: "啦", why: "啦 laa1 turns it into a suggestion. Without it you're giving an order." },
  { stem: "五十蚊___", jyutping: "ng5 sap6 man1 ___", en: "It's only fifty dollars",
    answer: "咋", why: "咋 zaa3 means \"only that much\" — it does the work of the word \"only\"." },
  { stem: "你唔去___？", jyutping: "nei5 m4 heoi3 ___", en: "What, you're not going?",
    answer: "咩", why: "咩 me1 marks a surprised question. You expected them to go." },
  { stem: "落雨___", jyutping: "lok6 jyu5 ___", en: "Oh look, it's raining",
    answer: "喎", why: "喎 wo3 is the sound of noticing something just now." },
  { stem: "我食飽___", jyutping: "ngo5 sik6 baau2 ___", en: "I'm full now (I wasn't before)",
    answer: "喇", why: "喇 laa3 marks the change of state — the situation is now different." },
  { stem: "佢好忙___", jyutping: "keoi5 hou2 mong4 ___", en: "He's genuinely busy, that's just how it is",
    answer: "㗎", why: "㗎 gaa3 states it as an established fact, not an opinion." },
  { stem: "你___？", jyutping: "nei5 ___", en: "And you?",
    answer: "呢", why: "呢 ne1 bounces the same question back at the other person." },
  { stem: "佢會嚟___", jyutping: "keoi5 wui5 lai4 ___", en: "He'll probably come, I think",
    answer: "啩", why: "啩 gwaa3 hedges — you're guessing, not promising." },
  { stem: "仲要落雨___", jyutping: "zung6 jiu3 lok6 jyu5 ___", en: "And on top of everything, it's raining",
    answer: "添", why: "添 tim1 piles one more thing on — usually one thing too many." },
  { stem: "佢係咁___", jyutping: "keoi5 hai6 gam2 ___", en: "That's just how she is",
    answer: "嘅", why: "嘅 ge3 softens it into an explanation rather than a complaint." }
];


/* ==========================================================================
   PATTERNS — sentence frames with a swappable slot.

   Learn one frame, get twenty sentences. This is the fastest way for an adult
   to go from phrases to actually saying new things.
   ========================================================================== */

const PATTERNS = [
  {
    id: "want",
    frame: "我想___",
    jyutping: "ngo5 soeng2 ___",
    en: "I want to ___",
    color: "coral",
    note: "想 is \"want to\" before a verb. For wanting a thing, use 我要 (ngo5 jiu3).",
    slots: [
      { hanzi: "去", jyutping: "heoi3", en: "go" },
      { hanzi: "食飯", jyutping: "sik6 faan6", en: "eat" },
      { hanzi: "瞓覺", jyutping: "fan3 gaau3", en: "sleep" },
      { hanzi: "睇醫生", jyutping: "tai2 ji1 sang1", en: "see a doctor" },
      { hanzi: "學廣東話", jyutping: "hok6 gwong2 dung1 waa2", en: "learn Cantonese" },
      { hanzi: "飲杯嘢", jyutping: "jam2 bui1 je5", en: "have a drink" }
    ]
  },
  {
    id: "canyou",
    frame: "___得唔得？",
    jyutping: "___ dak1 m4 dak1",
    en: "Can we / is ___ okay?",
    color: "blue",
    note: "The most useful question shape in the language. Put any verb phrase in front.",
    slots: [
      { hanzi: "平啲", jyutping: "peng4 di1", en: "make it cheaper" },
      { hanzi: "碌卡", jyutping: "luk1 kaat1", en: "pay by card" },
      { hanzi: "試身", jyutping: "si3 san1", en: "try it on" },
      { hanzi: "遲少少", jyutping: "ci4 siu2 siu2", en: "be a bit late" },
      { hanzi: "坐呢度", jyutping: "co5 ni1 dou6", en: "sit here" },
      { hanzi: "影相", jyutping: "jing2 soeng2", en: "take a photo" }
    ]
  },
  {
    id: "haveornot",
    frame: "有冇___？",
    jyutping: "jau5 mou5 ___",
    en: "Do you have ___?",
    color: "teal",
    note: "Literally \"have, not have\". Use it in every shop, restaurant and clinic.",
    slots: [
      { hanzi: "位", jyutping: "wai2", en: "a table / seat" },
      { hanzi: "大碼", jyutping: "daai6 maa5", en: "a large size" },
      { hanzi: "素食", jyutping: "sou3 sik6", en: "vegetarian food" },
      { hanzi: "折", jyutping: "zit3", en: "a discount" },
      { hanzi: "袋", jyutping: "doi2", en: "a bag" },
      { hanzi: "Wi-Fi", jyutping: "Wi-Fi", en: "wifi" }
    ]
  },
  {
    id: "toomuch",
    frame: "太___喇",
    jyutping: "taai3 ___ laa3",
    en: "It's too ___",
    color: "purple",
    note: "喇 on the end signals you've just reached that conclusion. Very natural.",
    slots: [
      { hanzi: "貴", jyutping: "gwai3", en: "expensive" },
      { hanzi: "熱", jyutping: "jit6", en: "hot" },
      { hanzi: "嘈", jyutping: "cou4", en: "noisy" },
      { hanzi: "遠", jyutping: "jyun5", en: "far" },
      { hanzi: "多", jyutping: "do1", en: "much / many" },
      { hanzi: "辣", jyutping: "laat6", en: "spicy" }
    ]
  },
  {
    id: "doing",
    frame: "我___緊",
    jyutping: "ngo5 ___ gan2",
    en: "I'm ___ing right now",
    color: "green",
    note: "緊 straight after the verb is the present continuous. No other change needed.",
    slots: [
      { hanzi: "食", jyutping: "sik6", en: "eating" },
      { hanzi: "做", jyutping: "zou6", en: "working" },
      { hanzi: "學", jyutping: "hok6", en: "studying" },
      { hanzi: "等", jyutping: "dang2", en: "waiting" },
      { hanzi: "搵", jyutping: "wan2", en: "looking for it" },
      { hanzi: "諗", jyutping: "nam2", en: "thinking" }
    ]
  },
  {
    id: "where",
    frame: "___喺邊度？",
    jyutping: "___ hai2 bin1 dou6",
    en: "Where is the ___?",
    color: "yellow",
    note: "喺 is \"at/in\". 邊度 is \"which place\" — the question word sits where the answer goes.",
    slots: [
      { hanzi: "廁所", jyutping: "ci3 so2", en: "toilet" },
      { hanzi: "地鐵站", jyutping: "dei6 tit3 zaam6", en: "MTR station" },
      { hanzi: "醫院", jyutping: "ji1 jyun2", en: "hospital" },
      { hanzi: "銀行", jyutping: "ngan4 hong4", en: "bank" },
      { hanzi: "電梯", jyutping: "din6 tai1", en: "lift" },
      { hanzi: "出口", jyutping: "ceot1 hau2", en: "exit" }
    ]
  },
  {
    id: "howabout",
    frame: "不如___啦",
    jyutping: "bat1 jyu4 ___ laa1",
    en: "How about we ___?",
    color: "pink",
    note: "The low-pressure suggestion. 不如 opens it, 啦 softens it into an invitation rather than a plan.",
    slots: [
      { hanzi: "飲杯嘢", jyutping: "jam2 bui1 je5", en: "get a drink" },
      { hanzi: "食飯", jyutping: "sik6 faan6", en: "get dinner" },
      { hanzi: "行路去", jyutping: "haang4 lou6 heoi3", en: "walk there" },
      { hanzi: "遲啲再講", jyutping: "ci4 di1 zoi3 gong2", en: "talk about it later" },
      { hanzi: "叫外賣", jyutping: "giu3 ngoi6 maai6", en: "order delivery" },
      { hanzi: "去唱K", jyutping: "heoi3 coeng3 K", en: "go to karaoke" }
    ]
  },
  {
    id: "dont",
    frame: "唔好___",
    jyutping: "m4 hou2 ___",
    en: "Don't ___",
    color: "coral",
    note: "The ordinary negative command — direct but not rude. Add 啦 on the end to soften it further.",
    slots: [
      { hanzi: "急", jyutping: "gap1", en: "rush" },
      { hanzi: "嘈", jyutping: "cou4", en: "make noise" },
      { hanzi: "客氣", jyutping: "haak3 hei3", en: "stand on ceremony" },
      { hanzi: "遲到", jyutping: "ci4 dou3", en: "be late" },
      { hanzi: "剪太短", jyutping: "zin2 taai3 dyun2", en: "cut it too short" },
      { hanzi: "話畀佢聽", jyutping: "waa6 bei2 keoi5 teng1", en: "tell them" }
    ]
  },
  {
    id: "cant",
    frame: "我___唔到",
    jyutping: "ngo5 ___ m4 dou2",
    en: "I can't manage to ___",
    color: "blue",
    note: "V-唔到 is \"tried but couldn't\" — different from 唔識 (don't know how) and 唔可以 (not allowed).",
    slots: [
      { hanzi: "搵", jyutping: "wan2", en: "find it" },
      { hanzi: "聽", jyutping: "teng1", en: "hear it" },
      { hanzi: "睇", jyutping: "tai2", en: "see it" },
      { hanzi: "買", jyutping: "maai5", en: "get hold of it" },
      { hanzi: "訂", jyutping: "deng6", en: "book it" },
      { hanzi: "瞓", jyutping: "fan3", en: "get to sleep" }
    ]
  },
  {
    id: "yet",
    frame: "___咗未？",
    jyutping: "___ zo2 mei6",
    en: "Have you ___ yet?",
    color: "green",
    note: "咗 marks it done, 未 asks whether. Answer 咗喇 (yes) or 未 (not yet) — no need to repeat the verb.",
    slots: [
      { hanzi: "食", jyutping: "sik6", en: "eaten" },
      { hanzi: "到", jyutping: "dou3", en: "arrived" },
      { hanzi: "起身", jyutping: "hei2 san1", en: "got up" },
      { hanzi: "放工", jyutping: "fong3 gung1", en: "finished work" },
      { hanzi: "訂枱", jyutping: "deng6 toi2", en: "booked a table" },
      { hanzi: "覆佢", jyutping: "fuk1 keoi5", en: "replied to them" }
    ]
  }
];


/* ==========================================================================
   Helpers
   ========================================================================== */

/** Every adult phrase from every situation, in one flat list. */
function getAllPhrases() {
  var all = [];
  SITUATIONS.forEach(function (s) {
    s.phrases.forEach(function (p) {
      all.push(Object.assign({ situationId: s.id, situationName: s.name, color: s.color }, p));
    });
  });
  return all;
}

/** Find one situation by id. */
function getSituation(id) {
  return SITUATIONS.find(function (s) { return s.id === id; });
}

/** Find one dialogue by id. */
function getDialogue(id) {
  return DIALOGUES.find(function (d) { return d.id === id; });
}

/**
 * A stable id for a phrase, so we can save favourites.
 * Same shape as wordId() in data.js so Progress can hold both.
 */
function phraseId(p) {
  return p.hanzi + "|" + p.jyutping;
}

/**
 * The phrase of the day. Deterministic — everyone opening the site on the
 * same date gets the same one, and it doesn't change if you refresh.
 */
function phraseOfTheDay(date) {
  var d = date || new Date();
  var day = Math.floor(
    Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000
  );
  var all = getAllPhrases();
  return all[day % all.length];
}
