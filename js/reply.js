/* ==========================================================================
   reply.js — "Say It Back": someone speaks, you choose your line.

   Every other game on the site asks you to recognise a phrase in isolation.
   This one puts it in a turn: the waiter has just asked how many of you there
   are, and four plausible Cantonese sentences are sitting in front of you.
   Only one of them answers the question.

   The pairs come straight out of DIALOGUES — any line spoken by someone else
   that is immediately followed by a line marked `you`. That gives us a bank
   of real adjacency pairs without writing the content twice.

   Distractors are other people's answers from other scenes. They're always
   grammatical and usually polite, so you can't win by picking the sentence
   that "sounds like Cantonese" — you have to have understood the cue.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var ROUNDS = 10;

  /* ------------------------------------------------------------- the bank */

  /** Every (their line → your line) pair across all the role-play scenes. */
  function buildPairs() {
    var pairs = [];
    DIALOGUES.forEach(function (d) {
      d.lines.forEach(function (line, i) {
        var next = d.lines[i + 1];
        if (!next) return;
        if (line.who !== "you" && next.who === "you") {
          pairs.push({
            cue: line,
            answer: next,
            sceneId: d.id,
            scene: d.title,
            emoji: d.emoji,
            color: d.color
          });
        }
      });
    });
    return pairs;
  }

  var PAIRS = buildPairs();

  var deck = [];
  var round = 0;
  var score = 0;
  var streak = 0;
  var bestStreak = 0;
  var current = null;
  var locked = false;

  /* ------------------------------------------------------------- painting */

  function paint() {
    $("#r-round").textContent = Math.min(round + 1, ROUNDS);
    $("#r-score").textContent = score;
    $("#r-streak").textContent = streak >= 3 ? "🔥 " + streak + " in a row" : "";
    $("#r-progress").style.width = (round / ROUNDS * 100) + "%";
  }

  /* ------------------------------------------------------------- question */

  function ask() {
    locked = false;
    current = deck[round];

    /* Three wrong answers. Prefer lines from other scenes — inside one scene
       the learner could sometimes get there by elimination. */
    var elsewhere = PAIRS.filter(function (p) {
      return p.sceneId !== current.sceneId && p.answer.hanzi !== current.answer.hanzi;
    });
    var distractors = shuffle(elsewhere).slice(0, 3);
    var options = shuffle([current.answer].concat(distractors.map(function (p) { return p.answer; })));

    $("#r-scene").textContent = current.emoji + " " + current.scene;
    $("#r-who").textContent = current.cue.name + " says:";
    $("#r-hanzi").textContent = current.cue.hanzi;
    $("#r-jyut").textContent = current.cue.jyutping;
    $("#r-en").textContent = current.cue.en;
    $("#r-en").style.visibility = "hidden";      // reset the peek each round
    $("#r-translate").textContent = "👀 Show English";
    $("#r-feedback").textContent = "";
    $("#r-feedback").className = "feedback";

    $("#r-options").innerHTML = options.map(function (o, i) {
      return '<button class="option" data-i="' + i + '">' +
               '<span class="o-hanzi hanzi">' + o.hanzi + '</span>' +
               '<span class="o-jyut">' + o.jyutping + '</span>' +
             '</button>';
    }).join("");

    // Stash the option order so the click handler can score it.
    $("#r-options").dataset.answers = options.map(function (o) { return o.hanzi; }).join("\n");

    paint();
    Speech.say(current.cue.hanzi, $("#r-say"));
  }

  function answer(i, btn) {
    if (locked) return;
    locked = true;

    var hanzis = $("#r-options").dataset.answers.split("\n");
    var correct = hanzis[i] === current.answer.hanzi;

    $$("#r-options .option").forEach(function (el, n) {
      el.disabled = true;
      if (hanzis[n] === current.answer.hanzi) el.classList.add("correct");
      else if (n === i) el.classList.add("wrong");
    });

    if (correct) {
      score++;
      streak++;
      bestStreak = Math.max(bestStreak, streak);
      $("#r-feedback").innerHTML = "✅ " + current.answer.en;
      $("#r-feedback").className = "feedback good";
      Progress.markLearned(current.answer.hanzi + "|" + current.answer.jyutping);
    } else {
      streak = 0;
      $("#r-feedback").innerHTML =
        "❌ You'd say <span class=\"hanzi\">" + current.answer.hanzi + "</span> — " + current.answer.en;
      $("#r-feedback").className = "feedback bad";
      if (btn) btn.classList.add("shake");
    }

    paint();

    // Hear your own line read back, so the pair lands as a unit.
    setTimeout(function () { Speech.say(current.answer.hanzi); }, 400);

    setTimeout(function () {
      round++;
      if (round >= ROUNDS) end();
      else ask();
    }, correct ? 1400 : 2600);
  }

  /* --------------------------------------------------------- start / end */

  function start() {
    deck = shuffle(PAIRS).slice(0, ROUNDS);
    round = 0;
    score = 0;
    streak = 0;
    bestStreak = 0;

    $("#r-start").style.display = "none";
    $("#r-result").style.display = "none";
    $("#r-game").style.display = "";

    ask();
    Progress.touch();
  }

  function end() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();

    $("#r-game").style.display = "none";
    $("#r-progress").style.width = "100%";

    var isBest = Progress.saveBest("reply", score);
    var stars = score >= 9 ? 3 : score >= 7 ? 2 : score >= 5 ? 1 : 0;
    if (stars) Progress.addStars(stars);

    $("#r-final").textContent = score + " / " + ROUNDS;
    $("#r-note").innerHTML =
      (stars ? "⭐".repeat(stars) + "<br>" : "") +
      "Best run of replies: <strong>" + bestStreak + "</strong><br>" +
      (score >= 9 ? "You're holding up your end of the conversation. 好叻！"
        : score >= 7 ? "Solid. The ones you missed are worth re-reading in the scene they came from."
        : score >= 5 ? "Getting there — try the same scene in role-play mode, where you produce the line yourself."
        : "Read a scene or two on the Dialogues page first, then come back. It'll click quickly.") +
      (isBest && score > 0 ? "<br><strong>🏆 New personal best!</strong>" : "");

    $("#r-result").style.display = "";
    $("#r-best").textContent = Progress.getBest("reply");

    if (score >= 7) confetti(score * 6);
  }

  /* -------------------------------------------------------------- events */

  $("#r-options").addEventListener("click", function (e) {
    var btn = e.target.closest(".option");
    if (btn) answer(Number(btn.getAttribute("data-i")), btn);
  });

  $("#r-say").addEventListener("click", function () {
    if (current) Speech.say(current.cue.hanzi, this);
  });

  $("#r-slow").addEventListener("click", function () {
    if (current) Speech.saySlow(current.cue.hanzi, $("#r-say"));
  });

  $("#r-translate").addEventListener("click", function () {
    var en = $("#r-en");
    var showing = en.style.visibility !== "hidden";
    en.style.visibility = showing ? "hidden" : "visible";
    this.textContent = showing ? "👀 Show English" : "🙈 Hide English";
  });

  $("#r-go").addEventListener("click", start);
  $("#r-retry").addEventListener("click", start);
  $("#r-quit").addEventListener("click", function () { round = ROUNDS; end(); });

  /* ---------------------------------------------------------------- init */
  $("#r-best").textContent = Progress.getBest("reply");
  Speech.renderVoiceNotice($("#notice-host"));
});
