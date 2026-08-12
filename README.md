# Learn Cantonese 學廣東話

A free, playful website for learning Cantonese — built around the phrases
adults actually need in Hong Kong, with a gentler picture-based track for kids
alongside it.

Plain HTML, CSS and JavaScript. **No build step, no npm install, no dependencies.**

---

## Running it

Just open `index.html` in a browser and it works.

For the best experience (and because some browsers restrict local files), run a
tiny local server from this folder:

```bash
python3 -m http.server 4321
```

Then visit <http://localhost:4321>.

---

## Two tracks

The site teaches the same language two different ways, because a 35-year-old
moving to Hong Kong and a 6-year-old learning their first words need very
different things.

### 🧑‍💼 The adult track — everyday phrases

Whole sentences, grouped by the situation you'd say them in, each with a
word-by-word gloss so the grammar is visible rather than magic.

| Page | What it does |
|---|---|
| `phrases.html` | 249 phrases across 18 situations. Search, filter, star favourites, hear any phrase slowly |
| `dialogues.html` | Ten scenes to role-play. Turn on role-play and your lines are hidden — you have to produce them |
| `builder.html` | Sentence scramble. Tap Cantonese chunks into the right order |
| `survival.html` | 60-second sprint. Right answers buy time, wrong ones cost three seconds |
| `particles.html` | The ten sentence-final particles (啦 喇 㗎 咩 呢 …) plus a fill-in-the-blank game |
| `patterns.html` | Ten sentence frames with swappable slots — learn one, say thirty things |
| `reply.html` | Say It Back. Someone speaks a line from a scene; choose the reply that answers it |
| `roulette.html` | Phrase Roulette. Spin a wheel of situations, say the phrase out loud, then grade yourself |
| `review.html` | Daily Mix. Twelve questions in three formats, weighted to what you've starred. New set each day |

### 🧒 The kids' track — single words with pictures

| Page | What it does |
|---|---|
| `lessons.html` | All 90 words grouped into 9 topics. Tap 🔊 to hear any word, or "Play all" for a whole topic |
| `flashcards.html` | Flip cards. Front = Cantonese, back = picture + Jyutping + English |
| `match.html` | Memory pairs — match each Cantonese word to its picture |
| `listen.html` | Audio only. Hear a word, pick what it means |
| `quiz.html` | Ten questions: see the English, choose the right Cantonese |

### Shared

| Page | What it does |
|---|---|
| `index.html` | Home — today's phrase, your streak, both tracks |
| `games.html` | Practice hub linking every game, adult and kids, plus your totals |
| `tones.html` | The six tones with pitch diagrams, plus a tone ear-training game |

---

## Files

```
index.html, phrases.html, dialogues.html,   ← adult track
builder.html, survival.html,
particles.html, patterns.html,
reply.html, roulette.html, review.html

lessons.html, flashcards.html, match.html,  ← kids track
quiz.html, listen.html

games.html, tones.html                      ← shared

css/style.css        one stylesheet for the whole site

js/data.js           kids' vocabulary — 90 words in 9 topics
js/data-adult.js     ALL the adult content lives here (see below)
js/speech.js         text-to-speech (the 🔊 buttons)
js/app.js            shared header/footer, progress, streak, helpers

js/home.js           home page
js/phrases.js        phrasebook
js/dialogues.js      role-play scenes
js/builder.js        sentence scramble
js/survival.js       60-second sprint
js/particles.js      particle cards + game
js/patterns.js       pattern lab
js/reply.js          say it back
js/roulette.js       phrase roulette
js/review.js         daily mix
js/lessons.js        kids' word lists
js/flashcards.js     flashcards
js/match.js          memory match
js/quiz-engine.js    shared engine behind quiz + listen
js/quiz.js           quiz game
js/listen.js         listening game
js/tones.js          tone cards + tone trainer
```

---

## Adding content

### A new adult phrase

Everything an adult learner sees comes from **`js/data-adult.js`**. Adding a
phrase is one entry inside the right situation's `phrases` list:

```js
{
  hanzi:    "唔該埋單",
  jyutping: "m4 goi1 maai4 daan1",
  en:       "Bill, please",
  lit:      "please · close · bill",       // word-by-word — this is the useful bit
  note:     "Raise a hand and say it...",  // optional usage tip
  reply:    { hanzi: "…", jyutping: "…", en: "…" }   // optional, what you'll hear back
}
```

The phrasebook, the survival sprint and the home page all pick it up
automatically. `lit` is what separates this from a tourist phrasebook — once a
learner can see that 有冇 is "have, not-have", they can build their own
questions.

To add a whole situation, copy an existing block and give it a new `id`:

```js
{
  id: "bank",
  name: "At the Bank",
  hanzi: "銀行",
  emoji: "🏦",
  color: "green",             // coral | teal | yellow | purple | blue | green | pink
  blurb: "One sentence on why these matter.",
  phrases: [ /* ... */ ]
}
```

`js/data-adult.js` also holds `DIALOGUES` (role-play scenes), `SENTENCES` (the
scramble game), `PARTICLES` + `PARTICLE_QUIZ`, and `PATTERNS` (the frames).
Each is commented where it's defined.

### A new kids' word

Same idea, in **`js/data.js`**:

```js
{ hanzi: "書", jyutping: "syu1", en: "book", emoji: "📖" },
```

---

## About the Cantonese

- **Romanisation is Jyutping**, the standard used in Hong Kong schools. The
  number after each syllable is the tone: `nei5 hou2` = tone 5, then tone 2.
- **Characters are Traditional**, as written in Hong Kong.
- **Six tones.** Same sound, different pitch, completely different word —
  `si1` 詩 is *poem*, `si4` 時 is *time*. See `tones.html`.
- **The spoken language, not the written one.** Phrases use 唔, 冇, 嘅, 喺 and
  the rest of the colloquial character set — what people say, not what gets
  printed in a newspaper.

## About the audio

Audio uses the browser's built-in speech synthesis (the Web Speech API), so
there are no sound files to host and it works offline.

The site asks for a Cantonese voice and falls back to another Chinese voice if
the device doesn't have one — in that case a yellow banner appears telling the
learner the accent may sound like Mandarin, with instructions to install a
Cantonese voice.

- **macOS:** System Settings → Accessibility → Spoken Content → System Voice →
  Manage Voices → add **Chinese (Hong Kong)**. The voice is called *Sinji*.
- **Windows:** Settings → Time & Language → Speech → Add voices → Chinese
  (Traditional, Hong Kong SAR).

Chrome, Edge and Safari all work. Audio quality varies by device.

Synthesised speech is good enough for word shape and rhythm, but it is not a
model for tones. Use it to recognise phrases, not to perfect your accent.

---

## Saved progress

Stars, your daily streak, practised items and starred phrases are stored in the
browser's `localStorage` under the key `cantonese-progress-v1`. Nothing is sent
anywhere — there's no server, no account and no tracking. Clearing browser data
resets progress, and there's a reset button on the practice page.

The streak counts consecutive days on which you practised anything. Practising
twice in one day doesn't double it; skipping a day ends the run.

---

## Publishing it for free

Push this folder to GitHub, then in the repo go to **Settings → Pages** and set
the source to your `main` branch. The site will be live at
`https://<your-username>.github.io/<repo-name>/` in a minute or two.

It's all static files, so Netlify, Vercel or Cloudflare Pages work the same way
— drag the folder in, no configuration needed.

---

## Ideas for extending it

- Record real human audio and play MP3s instead of synthesised speech
- Proper spaced repetition — the Daily Mix weights by what you've starred and
  met, but it doesn't yet schedule by how long ago you got something wrong
- Speech recognition so role-play and Phrase Roulette can hear whether you said it
- More dialogue branches — let the other person react to what you chose
- A writing game that traces the stroke order of characters
- Print-friendly phrase cards for the fridge
