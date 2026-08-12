/* ==========================================================================
   review.js — the Daily Mix.

   One session a day, twelve questions, three formats shuffled together:

     read    you see the Cantonese, choose what it means
     recall  you see the English, choose the Cantonese
     listen  you only hear it, choose what it means

   Which phrases turn up is not random. Anything the learner starred in the
   phrasebook comes first, then anything they've already practised elsewhere,
   then new phrases from today's situation so the pile keeps growing. A brand
   new visitor with no history still gets a full, sensible mix.

   The set is seeded from the date, so it's the same twelve questions all day
   however many times you open it — and a genuinely different set tomorrow.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var COUNT = 12;
  var KINDS = ["read", "recall", "listen"];

  var ALL = getAllPhrases();
  var byId = {};
  ALL.forEach(function (p) { byId[phraseId(p)] = p; });

  var deck = [];
  var at = 0;
  var score = 0;
  var streak = 0;
  var wrong = [];
  var current = null;
  var locked = false;

  /* ------------------------------------------------------- seeded random */

  /* mulberry32 — small, fast, and good enough to pick twelve phrases. We seed
     it with the day number so everyone's mix is stable for the day. */
  function seeded(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function dayNumber(d) {
    d = d || new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }

  /** Fisher–Yates again, but driven by a supplied random function. */
  function shuffleWith(list, rnd) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ------------------------------------------------------ building today */

  /**
   * Today's twelve, in priority order: starred, then practised, then new
   * material from the situation today's phrase-of-the-day belongs to, then
   * anything at all to top up.
   */
  function buildDeck() {
    var rnd = seeded(dayNumber() * 7919);
    var saved = Progress.getSaved();
    var learned = Progress.get().learned;

    var starred = saved.map(function (id) { return byId[id]; }).filter(Boolean);
    var practised = learned.map(function (id) { return byId[id]; })
      .filter(function (p) { return p && starred.indexOf(p) === -1; });

    var todaysSituation = phraseOfTheDay().situationId;
    var fresh = ALL.filter(function (p) {
      return p.situationId === todaysSituation &&
             learned.indexOf(phraseId(p)) === -1 &&
             saved.indexOf(phraseId(p)) === -1;
    });

    var chosen = [];
    function take(list, n) {
      shuffleWith(list, rnd).forEach(function (p) {
        if (chosen.length >= COUNT || n <= 0) return;
        if (chosen.some(function (c) { return phraseId(c) === phraseId(p); })) return;
        chosen.push(p);
        n--;
      });
    }

    take(starred, 5);          // your favourites lead
    take(practised, 4);        // then things you've met before
    take(fresh, 4);            // then something new from today's situation
    take(ALL, COUNT);          // top up to twelve for a first-time visitor

    // Give each phrase a question format, spread evenly across the session.
    return shuffleWith(chosen.slice(0, COUNT), rnd).map(function (p, i) {
      return { phrase: p, kind: KINDS[i % KINDS.length] };
    });
  }

  /* ------------------------------------------------------------ painting */

  function paint() {
    $("#d-num").textContent = Math.min(at + 1, COUNT);
    $("#d-score").textContent = score;
    $("#d-streak").textContent = streak >= 3 ? "🔥 " + streak : "";
    $("#d-progress").style.width = (at / COUNT * 100) + "%";
  }

  /* ------------------------------------------------------------ question */

  function ask() {
    locked = false;
    current = deck[at];
    var p = current.phrase;
    var kind = current.kind;

    // Distractors from the same situation where possible — harder and fairer.
    var sameSituation = ALL.filter(function (o) {
      return o.situationId === p.situationId && phraseId(o) !== phraseId(p);
    });
    var others = ALL.filter(function (o) { return phraseId(o) !== phraseId(p); });
    var pool = sameSituation.length >= 3 ? sameSituation : others;
    var options = shuffle([p].concat(shuffle(pool).slice(0, 3)));

    // Reset the prompt, then show only the parts this format reveals.
    $("#d-hanzi").style.display = "none";
    $("#d-jyut").style.display = "none";
    $("#d-en").style.display = "none";
    $("#d-audio-row").style.display = "none";
    $("#d-feedback").textContent = "";
    $("#d-feedback").className = "feedback";
    $("#d-explain").innerHTML = "";

    if (kind === "read") {
      $("#d-kind").textContent = "📖 What does this mean?";
      $("#d-hanzi").textContent = p.hanzi;
      $("#d-jyut").textContent = p.jyutping;
      $("#d-hanzi").style.display = "";
      $("#d-jyut").style.display = "";
    } else if (kind === "recall") {
      $("#d-kind").textContent = "💭 How do you say this?";
      $("#d-en").textContent = p.en;
      $("#d-en").style.display = "";
    } else {
      $("#d-kind").textContent = "🎧 Listen — what did you hear?";
      $("#d-audio-row").style.display = "";
      Speech.say(p.hanzi, $("#d-say"));
    }

    $("#d-options").innerHTML = options.map(function (o, i) {
      var face = kind === "recall"
        ? '<span class="o-hanzi hanzi">' + o.hanzi + '</span>' +
          '<span class="o-jyut">' + o.jyutping + '</span>'
        : '<span class="o-en">' + o.en + '</span>';
      return '<button class="option" data-i="' + i + '">' + face + '</button>';
    }).join("");

    $("#d-options").dataset.answers = options.map(phraseId).join("\n");

    paint();
  }

  function answer(i, btn) {
    if (locked) return;
    locked = true;

    var p = current.phrase;
    var ids = $("#d-options").dataset.answers.split("\n");
    var correct = ids[i] === phraseId(p);

    $$("#d-options .option").forEach(function (el, n) {
      el.disabled = true;
      if (ids[n] === phraseId(p)) el.classList.add("correct");
      else if (n === i) el.classList.add("wrong");
    });

    if (correct) {
      score++;
      streak++;
      $("#d-feedback").textContent = "✅ " + p.jyutping;
      $("#d-feedback").className = "feedback good";
      Progress.markLearned(phraseId(p));
    } else {
      streak = 0;
      wrong.push(p);
      $("#d-feedback").textContent = "❌ " + p.hanzi + " · " + p.jyutping;
      $("#d-feedback").className = "feedback bad";
      if (btn) btn.classList.add("shake");
    }

    paint();

    /* Always show the gloss afterwards. Getting it right and seeing *why*
       it's built that way is most of the value of a review. */
    $("#d-explain").innerHTML =
      '<div class="card explain-card">' +
        '<div class="explain-hanzi hanzi">' + p.hanzi + '</div>' +
        '<div class="explain-jyut">' + p.jyutping + '</div>' +
        '<div class="explain-note"><strong>' + p.en + '</strong>' +
          (p.lit ? '<br>' + p.lit : "") +
          (p.note ? '<br><br>' + p.note : "") +
        '</div>' +
        '<button class="btn btn-primary" id="d-next">' +
          (at + 1 >= COUNT ? "See how you did →" : "Next question →") +
        '</button>' +
      '</div>';

    $("#d-next").addEventListener("click", next);
    $("#d-next").focus();

    if (!correct || current.kind !== "listen") Speech.say(p.hanzi);
  }

  function next() {
    at++;
    if (at >= COUNT) end();
    else ask();
  }

  /* --------------------------------------------------------- start / end */

  function start() {
    deck = buildDeck();
    at = 0;
    score = 0;
    streak = 0;
    wrong = [];

    $("#d-start").style.display = "none";
    $("#d-result").style.display = "none";
    $("#d-game").style.display = "";

    ask();
    Progress.touch();
  }

  function end() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();

    $("#d-game").style.display = "none";
    $("#d-progress").style.width = "100%";

    var streakNow = Progress.getStreak();
    var isBest = Progress.saveBest("review", score);
    var stars = score >= 11 ? 3 : score >= 9 ? 2 : score >= 6 ? 1 : 0;
    if (stars) Progress.addStars(stars);

    // Remember that today's mix was finished, so the start screen can say so.
    try { localStorage.setItem("cantonese-mix-day", String(dayNumber())); } catch (e) { /* blocked */ }

    $("#d-final").textContent = score + " / " + COUNT;
    $("#d-note").innerHTML =
      (stars ? "⭐".repeat(stars) + "<br>" : "") +
      (streakNow > 1 ? "🔥 <strong>" + streakNow + "-day streak</strong> — come back tomorrow for a new twelve.<br>"
                     : "Come back tomorrow and the mix will be different.<br>") +
      (score >= 11 ? "Nearly clean. Star some harder phrases so tomorrow's mix bites."
        : score >= 9 ? "Strong. The ones below are the ones to look at."
        : score >= 6 ? "Middle of the road — which is exactly what a review is for."
        : "Plenty missed, which means plenty to gain. Read one situation properly today.") +
      (isBest && score > 0 ? "<br><strong>🏆 New personal best!</strong>" : "");

    $("#d-missed").innerHTML = wrong.length
      ? '<div class="missed-list"><h3>Worth another look</h3>' +
          wrong.map(function (p) {
            return '<div class="missed-row">' +
                     '<span class="hanzi">' + p.hanzi + '</span>' +
                     '<span class="missed-jyut">' + p.jyutping + '</span>' +
                     '<span class="missed-en">' + p.en + '</span>' +
                   '</div>';
          }).join("") +
        '</div>'
      : "";

    $("#d-result").style.display = "";

    if (score >= 9) confetti(score * 5);
  }

  /* ---------------------------------------------------------- start card */

  function paintStartCard() {
    var d = new Date();
    var months = ["January", "February", "March", "April", "May", "June", "July",
                  "August", "September", "October", "November", "December"];
    $("#d-date").textContent = d.getDate() + " " + months[d.getMonth()] + "'s mix";

    var saved = Progress.getSaved().length;
    var learned = Progress.get().learned.length;
    var situation = getSituation(phraseOfTheDay().situationId);

    $("#d-blurb").innerHTML = saved || learned
      ? "Built from what you've already met, plus a few new ones from " +
        "<strong>" + situation.emoji + " " + situation.name + "</strong>."
      : "You haven't starred anything yet, so today's twelve are a spread across " +
        "the whole phrasebook — starting with <strong>" + situation.emoji + " " +
        situation.name + "</strong>.";

    $("#d-stats").innerHTML =
      '<div class="stat"><b>' + saved + '</b><span>starred ⭐</span></div>' +
      '<div class="stat"><b>' + learned + '</b><span>phrases met</span></div>' +
      '<div class="stat"><b>' + Progress.getStreak() + '</b><span>day streak 🔥</span></div>' +
      '<div class="stat"><b>' + Progress.getBest("review") + '</b><span>best mix score</span></div>';

    var doneToday = false;
    try { doneToday = localStorage.getItem("cantonese-mix-day") === String(dayNumber()); } catch (e) { /* blocked */ }
    if (doneToday) {
      $("#d-done-note").style.display = "";
      $("#d-go").textContent = "🔁 Run today's mix again";
    }
  }

  /* -------------------------------------------------------------- events */

  $("#d-options").addEventListener("click", function (e) {
    var btn = e.target.closest(".option");
    if (btn) answer(Number(btn.getAttribute("data-i")), btn);
  });

  $("#d-say").addEventListener("click", function () {
    if (current) Speech.say(current.phrase.hanzi, this);
  });
  $("#d-slow").addEventListener("click", function () {
    if (current) Speech.saySlow(current.phrase.hanzi, $("#d-say"));
  });

  $("#d-go").addEventListener("click", start);
  $("#d-retry").addEventListener("click", start);
  $("#d-quit").addEventListener("click", function () { at = COUNT; end(); });

  /* ---------------------------------------------------------------- init */
  paintStartCard();
  Speech.renderVoiceNotice($("#notice-host"));
});
