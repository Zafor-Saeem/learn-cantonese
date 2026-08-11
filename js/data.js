/* ==========================================================================
   data.js — All the Cantonese content for the site.

   Every word looks like this:
     { hanzi: "你好", jyutping: "nei5 hou2", en: "hello", emoji: "👋" }

   - hanzi    : the Cantonese written form (Traditional characters, as used in HK)
   - jyutping : romanisation. The number at the end of each syllable is the tone
                (Cantonese has 6 tones — see tones.html)
   - en       : English meaning
   - emoji    : a picture clue, used by the games

   To add a new word, just add another line to the right category.
   To add a whole new topic, copy one of the blocks below and change the id.
   ========================================================================== */

const CATEGORIES = [
  {
    id: "greetings",
    name: "Greetings",
    hanzi: "問候",
    emoji: "👋",
    color: "coral",
    blurb: "The first words you need to say hi to someone.",
    words: [
      { hanzi: "你好",     jyutping: "nei5 hou2",        en: "hello",           emoji: "👋" },
      { hanzi: "早晨",     jyutping: "zou2 san4",        en: "good morning",    emoji: "🌅" },
      { hanzi: "晚安",     jyutping: "maan5 on1",        en: "good night",      emoji: "🌙" },
      { hanzi: "再見",     jyutping: "zoi3 gin3",        en: "goodbye",         emoji: "🙋" },
      { hanzi: "多謝",     jyutping: "do1 ze6",          en: "thank you (gift)",emoji: "🎁" },
      { hanzi: "唔該",     jyutping: "m4 goi1",          en: "thanks / excuse me", emoji: "🙏" },
      { hanzi: "對唔住",   jyutping: "deoi3 m4 zyu6",    en: "sorry",           emoji: "😔" },
      { hanzi: "唔使客氣", jyutping: "m4 sai2 haak3 hei3", en: "you're welcome",emoji: "😊" },
      { hanzi: "係",       jyutping: "hai6",             en: "yes / it is",     emoji: "✅" },
      { hanzi: "唔係",     jyutping: "m4 hai6",          en: "no / it isn't",   emoji: "❌" }
    ]
  },

  {
    id: "numbers",
    name: "Numbers",
    hanzi: "數字",
    emoji: "🔢",
    color: "blue",
    blurb: "Count from one to ten — then you can count to a hundred!",
    words: [
      { hanzi: "一", jyutping: "jat1",  en: "one",   emoji: "1️⃣" },
      { hanzi: "二", jyutping: "ji6",   en: "two",   emoji: "2️⃣" },
      { hanzi: "三", jyutping: "saam1", en: "three", emoji: "3️⃣" },
      { hanzi: "四", jyutping: "sei3",  en: "four",  emoji: "4️⃣" },
      { hanzi: "五", jyutping: "ng5",   en: "five",  emoji: "5️⃣" },
      { hanzi: "六", jyutping: "luk6",  en: "six",   emoji: "6️⃣" },
      { hanzi: "七", jyutping: "cat1",  en: "seven", emoji: "7️⃣" },
      { hanzi: "八", jyutping: "baat3", en: "eight", emoji: "8️⃣" },
      { hanzi: "九", jyutping: "gau2",  en: "nine",  emoji: "9️⃣" },
      { hanzi: "十", jyutping: "sap6",  en: "ten",   emoji: "🔟" }
    ]
  },

  {
    id: "colors",
    name: "Colours",
    hanzi: "顏色",
    emoji: "🎨",
    color: "purple",
    blurb: "Every colour ends in 色 (sik1), which means “colour”.",
    words: [
      { hanzi: "紅色",   jyutping: "hung4 sik1",     en: "red",    emoji: "🔴" },
      { hanzi: "藍色",   jyutping: "laam4 sik1",     en: "blue",   emoji: "🔵" },
      { hanzi: "黃色",   jyutping: "wong4 sik1",     en: "yellow", emoji: "🟡" },
      { hanzi: "綠色",   jyutping: "luk6 sik1",      en: "green",  emoji: "🟢" },
      { hanzi: "橙色",   jyutping: "caang2 sik1",    en: "orange", emoji: "🟠" },
      { hanzi: "紫色",   jyutping: "zi2 sik1",       en: "purple", emoji: "🟣" },
      { hanzi: "黑色",   jyutping: "hak1 sik1",      en: "black",  emoji: "⚫" },
      { hanzi: "白色",   jyutping: "baak6 sik1",     en: "white",  emoji: "⚪" },
      { hanzi: "粉紅色", jyutping: "fan2 hung4 sik1", en: "pink",  emoji: "🩷" },
      { hanzi: "啡色",   jyutping: "fe1 sik1",       en: "brown",  emoji: "🟤" }
    ]
  },

  {
    id: "animals",
    name: "Animals",
    hanzi: "動物",
    emoji: "🐼",
    color: "green",
    blurb: "Zoo trip! Kids usually learn these fastest.",
    words: [
      { hanzi: "貓",   jyutping: "maau1",      en: "cat",      emoji: "🐱" },
      { hanzi: "狗",   jyutping: "gau2",       en: "dog",      emoji: "🐶" },
      { hanzi: "魚",   jyutping: "jyu4",       en: "fish",     emoji: "🐟" },
      { hanzi: "鳥",   jyutping: "niu5",       en: "bird",     emoji: "🐦" },
      { hanzi: "馬",   jyutping: "maa5",       en: "horse",    emoji: "🐴" },
      { hanzi: "豬",   jyutping: "zyu1",       en: "pig",      emoji: "🐷" },
      { hanzi: "牛",   jyutping: "ngau4",      en: "cow",      emoji: "🐮" },
      { hanzi: "雞",   jyutping: "gai1",       en: "chicken",  emoji: "🐔" },
      { hanzi: "兔仔", jyutping: "tou3 zai2",  en: "rabbit",   emoji: "🐰" },
      { hanzi: "老虎", jyutping: "lou5 fu2",   en: "tiger",    emoji: "🐯" },
      { hanzi: "大象", jyutping: "daai6 zoeng6", en: "elephant", emoji: "🐘" },
      { hanzi: "熊貓", jyutping: "hung4 maau1", en: "panda",   emoji: "🐼" }
    ]
  },

  {
    id: "food",
    name: "Food & Drink",
    hanzi: "食物",
    emoji: "🍜",
    color: "yellow",
    blurb: "Hong Kong runs on food. Order something tasty!",
    words: [
      { hanzi: "飯",   jyutping: "faan6",       en: "rice",       emoji: "🍚" },
      { hanzi: "麵",   jyutping: "min6",        en: "noodles",    emoji: "🍜" },
      { hanzi: "水",   jyutping: "seoi2",       en: "water",      emoji: "💧" },
      { hanzi: "茶",   jyutping: "caa4",        en: "tea",        emoji: "🍵" },
      { hanzi: "牛奶", jyutping: "ngau4 naai5", en: "milk",       emoji: "🥛" },
      { hanzi: "麵包", jyutping: "min6 baau1",  en: "bread",      emoji: "🍞" },
      { hanzi: "雞蛋", jyutping: "gai1 daan2",  en: "egg",        emoji: "🥚" },
      { hanzi: "蘋果", jyutping: "ping4 gwo2",  en: "apple",      emoji: "🍎" },
      { hanzi: "香蕉", jyutping: "hoeng1 ziu1", en: "banana",     emoji: "🍌" },
      { hanzi: "西瓜", jyutping: "sai1 gwaa1",  en: "watermelon", emoji: "🍉" },
      { hanzi: "雪糕", jyutping: "syut3 gou1",  en: "ice cream",  emoji: "🍦" },
      { hanzi: "點心", jyutping: "dim2 sam1",   en: "dim sum",    emoji: "🥟" }
    ]
  },

  {
    id: "family",
    name: "Family",
    hanzi: "屋企人",
    emoji: "👨‍👩‍👧",
    color: "pink",
    blurb: "Cantonese has a different word for older and younger siblings.",
    words: [
      { hanzi: "媽媽",   jyutping: "maa4 maa1",     en: "mum",             emoji: "👩" },
      { hanzi: "爸爸",   jyutping: "baa4 baa1",     en: "dad",             emoji: "👨" },
      { hanzi: "哥哥",   jyutping: "go4 go1",       en: "older brother",   emoji: "🧑" },
      { hanzi: "姐姐",   jyutping: "ze2 ze1",       en: "older sister",    emoji: "👧" },
      { hanzi: "弟弟",   jyutping: "dai4 dai2",     en: "younger brother", emoji: "👦" },
      { hanzi: "妹妹",   jyutping: "mui4 mui2",     en: "younger sister",  emoji: "👧" },
      { hanzi: "爺爺",   jyutping: "je4 je2",       en: "grandpa (dad's side)", emoji: "👴" },
      { hanzi: "嫲嫲",   jyutping: "maa4 maa4",     en: "grandma (dad's side)", emoji: "👵" },
      { hanzi: "屋企人", jyutping: "uk1 kei2 jan4", en: "family",          emoji: "👨‍👩‍👧" },
      { hanzi: "朋友",   jyutping: "pang4 jau5",    en: "friend",          emoji: "🤝" }
    ]
  },

  {
    id: "body",
    name: "My Body",
    hanzi: "身體",
    emoji: "🧍",
    color: "teal",
    blurb: "Point at it and say it — that's the fastest way to remember.",
    words: [
      { hanzi: "頭",   jyutping: "tau4",       en: "head",  emoji: "🗣️" },
      { hanzi: "眼",   jyutping: "ngaan5",     en: "eye",   emoji: "👁️" },
      { hanzi: "耳仔", jyutping: "ji5 zai2",   en: "ear",   emoji: "👂" },
      { hanzi: "鼻",   jyutping: "bei6",       en: "nose",  emoji: "👃" },
      { hanzi: "口",   jyutping: "hau2",       en: "mouth", emoji: "👄" },
      { hanzi: "手",   jyutping: "sau2",       en: "hand",  emoji: "✋" },
      { hanzi: "腳",   jyutping: "goek3",      en: "foot / leg", emoji: "🦶" },
      { hanzi: "頭髮", jyutping: "tau4 faat3", en: "hair",  emoji: "💇" }
    ]
  },

  {
    id: "feelings",
    name: "Feelings",
    hanzi: "感覺",
    emoji: "😊",
    color: "coral",
    blurb: "Tell someone how you feel today.",
    words: [
      { hanzi: "開心",   jyutping: "hoi1 sam1",    en: "happy",    emoji: "😄" },
      { hanzi: "唔開心", jyutping: "m4 hoi1 sam1", en: "sad",      emoji: "😢" },
      { hanzi: "攰",     jyutping: "gui6",         en: "tired",    emoji: "😴" },
      { hanzi: "肚餓",   jyutping: "tou5 ngo6",    en: "hungry",   emoji: "🍽️" },
      { hanzi: "頸渴",   jyutping: "geng2 hot3",   en: "thirsty",  emoji: "🥤" },
      { hanzi: "嬲",     jyutping: "nau1",         en: "angry",    emoji: "😠" },
      { hanzi: "驚",     jyutping: "geng1",        en: "scared",   emoji: "😨" },
      { hanzi: "興奮",   jyutping: "hing1 fan5",   en: "excited",  emoji: "🤩" }
    ]
  },

  {
    id: "phrases",
    name: "Useful Phrases",
    hanzi: "常用語",
    emoji: "💬",
    color: "blue",
    blurb: "Real sentences you can use on day one in Hong Kong.",
    words: [
      { hanzi: "你叫咩名？",     jyutping: "nei5 giu3 me1 meng2",   en: "What's your name?",  emoji: "❓" },
      { hanzi: "我叫…",         jyutping: "ngo5 giu3 …",           en: "My name is…",        emoji: "🪪" },
      { hanzi: "你好嗎？",       jyutping: "nei5 hou2 maa3",        en: "How are you?",       emoji: "🤔" },
      { hanzi: "我好好",         jyutping: "ngo5 hou2 hou2",        en: "I'm very well",      emoji: "👍" },
      { hanzi: "我唔明",         jyutping: "ngo5 m4 ming4",         en: "I don't understand", emoji: "😵" },
      { hanzi: "請講慢啲",       jyutping: "cing2 gong2 maan6 di1", en: "Please speak slower",emoji: "🐢" },
      { hanzi: "幾多錢？",       jyutping: "gei2 do1 cin2",         en: "How much is it?",    emoji: "💰" },
      { hanzi: "廁所喺邊度？",   jyutping: "ci3 so2 hai2 bin1 dou6", en: "Where is the toilet?", emoji: "🚻" },
      { hanzi: "我肚餓",         jyutping: "ngo5 tou5 ngo6",        en: "I'm hungry",         emoji: "🍚" },
      { hanzi: "請幫我",         jyutping: "cing2 bong1 ngo5",      en: "Please help me",     emoji: "🆘" }
    ]
  }
];

/* --------------------------------------------------------------------------
   The six tones of Cantonese, all demonstrated with the same sound "si".
   Change only the tone and you change the whole meaning — that is why tones
   matter so much. Used by tones.html.
   -------------------------------------------------------------------------- */
const TONES = [
  { num: 1, hanzi: "詩", jyutping: "si1", en: "poem",    desc: "High and flat",   hint: "Sing a high note and hold it.", shape: "high",     emoji: "📜" },
  { num: 2, hanzi: "史", jyutping: "si2", en: "history", desc: "Rising",          hint: "Like asking “huh?”",            shape: "rising",   emoji: "📚" },
  { num: 3, hanzi: "試", jyutping: "si3", en: "to try",  desc: "Mid and flat",    hint: "Normal speaking pitch.",        shape: "mid",      emoji: "🧪" },
  { num: 4, hanzi: "時", jyutping: "si4", en: "time",    desc: "Low and falling", hint: "A tired, sinking sigh.",        shape: "falling",  emoji: "⏰" },
  { num: 5, hanzi: "市", jyutping: "si5", en: "market",  desc: "Low rising",      hint: "Starts low, curls up.",         shape: "lowrising",emoji: "🏪" },
  { num: 6, hanzi: "是", jyutping: "si6", en: "is / yes",desc: "Low and flat",    hint: "Low note, held steady.",        shape: "low",      emoji: "✔️" }
];

/* --------------------------------------------------------------------------
   Small helpers used across the site.
   -------------------------------------------------------------------------- */

/** Find one category by its id, e.g. getCategory("animals") */
function getCategory(id) {
  return CATEGORIES.find(function (c) { return c.id === id; });
}

/** Every word from every category, in one flat list. */
function getAllWords() {
  var all = [];
  CATEGORIES.forEach(function (cat) {
    cat.words.forEach(function (w) {
      all.push(Object.assign({ categoryId: cat.id, categoryName: cat.name }, w));
    });
  });
  return all;
}

/** A stable unique id for a word, so we can save progress about it. */
function wordId(word) {
  return word.hanzi + "|" + word.jyutping;
}
