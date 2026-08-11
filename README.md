# Learn Cantonese 學廣東話

A free, playful website for people starting Cantonese from zero — built for
beginners and kids. Every word has audio, Jyutping romanisation and a picture,
and there are five games to make the words stick.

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

## What's in the site

| Page | What it does |
|---|---|
| `index.html` | Home page — a shuffling word card, your stats, links to everything |
| `lessons.html` | All 90 words grouped into 9 topics. Tap 🔊 to hear any word, or "Play all" for a whole topic |
| `games.html` | Hub linking to every game, plus your star total and a progress reset |
| `flashcards.html` | Flip cards. Front = Cantonese, back = picture + Jyutping + English |
| `match.html` | Memory pairs — match each Cantonese word to its picture |
| `listen.html` | Audio only. Hear a word, pick what it means. Trains your ear |
| `quiz.html` | Ten questions: see the English, choose the right Cantonese |
| `tones.html` | The six tones explained with pitch diagrams, plus a tone ear-training game |

### Files

```
index.html, lessons.html, games.html,      ← the pages
flashcards.html, match.html, quiz.html,
listen.html, tones.html

css/style.css        one stylesheet for the whole site

js/data.js           ALL the vocabulary lives here
js/speech.js         text-to-speech (the 🔊 buttons)
js/app.js            shared header/footer, star progress, helpers
js/home.js           home page
js/lessons.js        lessons page
js/flashcards.js     flashcards game
js/match.js          memory match game
js/quiz-engine.js    shared engine behind quiz + listen
js/quiz.js           quiz game
js/listen.js         listening game
js/tones.js          tone cards + tone trainer
```

---

## Adding new words

Everything a learner sees comes from **`js/data.js`**. Adding a word is one line:

```js
{ hanzi: "書", jyutping: "syu1", en: "book", emoji: "📖" },
```

Drop it inside the `words: [ ... ]` list of whichever topic fits. Every game
picks it up automatically — no other file needs changing.

To add a whole new topic, copy an existing block and give it a new `id`:

```js
{
  id: "school",
  name: "At School",
  hanzi: "學校",
  emoji: "🏫",
  color: "blue",              // coral | teal | yellow | purple | blue | green | pink
  blurb: "Words for the classroom.",
  words: [ /* ... */ ]
}
```

---

## About the Cantonese

- **Romanisation is Jyutping**, the standard used in Hong Kong schools. The
  number after each syllable is the tone: `nei5 hou2` = tone 5, then tone 2.
- **Characters are Traditional**, as written in Hong Kong.
- **Six tones.** Same sound, different pitch, completely different word —
  `si1` 詩 is *poem*, `si4` 時 is *time*. See `tones.html`.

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

---

## Saved progress

Stars and practised words are stored in the browser's `localStorage` under the
key `cantonese-progress-v1`. Nothing is sent anywhere — there's no server, no
account and no tracking. Clearing browser data resets progress, and there's a
reset button on the games page.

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
- A writing game that traces the stroke order of characters
- Sentence building — drag words into the right order
- A "word of the day" that changes daily
- Print-friendly flashcards for classroom use
