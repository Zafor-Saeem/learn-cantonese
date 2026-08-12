/* ==========================================================================
   survival.js — 60-second rapid fire over the whole adult phrasebook.

   The clock is the point. There's no time to translate in your head, so you
   end up recognising phrases whole — which is how you'll actually use them.

     right  +1 point, +1 second, streak grows
     wrong  -3 seconds, streak resets

   Distractors are pulled from the same situation where possible, so you're
   choosing between four plausible restaurant phrases rather than one
   restaurant phrase and three about ambulances.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var START_SECONDS = 60;
  var BONUS = 1;                  // seconds gained per correct answer
  var PENALTY = 3;                // seconds lost per wrong answer

  var ALL = getAllPhrases();

  var left = START_SECONDS;
  var score = 0;
  var streak = 0;
  var bestStreak = 0;
  var current = null;
  var ticker = null;
  var locked = false;

  /* --------------------------------------------------------------- clock */

  function tick() {
    left--;
    if (left <= 0) { left = 0; paint(); return end(); }
    paint();
  }

  function paint() {
    $("#s-clock").textContent = left;
    $("#s-timer").style.width = Math.max(0, Math.min(100, left / START_SECONDS * 100)) + "%";
    $("#s-clock").parentElement.classList.toggle("low", left <= 10);
    $("#s-score").textContent = score;
    $("#s-streak").textContent = streak >= 3 ? "🔥 " + streak + " in a row" : "";
  }

  /* ------------------------------------------------------------ question */

  function ask() {
    locked = false;
    current = pick(ALL);

    var sameSituation = ALL.filter(function (p) {
      return p.situationId === current.situationId && phraseId(p) !== phraseId(current);
    });
    var others = ALL.filter(function (p) { return phraseId(p) !== phraseId(current); });

    var distractors = shuffle(sameSituation.length >= 3 ? sameSituation : others).slice(0, 3);
    var options = shuffle([current].concat(distractors));

    $("#s-en").textContent = current.en;
    $("#s-where").textContent = current.situationName;
    $("#s-feedback").textContent = "";
    $("#s-feedback").className = "feedback";

    $("#s-options").innerHTML = options.map(function (p, i) {
      return '<button class="option" data-i="' + i + '">' +
               '<span class="o-hanzi hanzi">' + p.hanzi + '</span>' +
               '<span class="o-jyut">' + p.jyutping + '</span>' +
             '</button>';
    }).join("");

    // Stash the options so the click handler can look them up.
    $("#s-options").dataset.answers = options.map(phraseId).join("\n");
  }

  function answer(i, btn) {
    if (locked) return;
    locked = true;

    var ids = $("#s-options").dataset.answers.split("\n");
    var correct = ids[i] === phraseId(current);

    $$("#s-options .option").forEach(function (el, n) {
      el.disabled = true;
      if (ids[n] === phraseId(current)) el.classList.add("correct");
      else if (n === i) el.classList.add("wrong");
    });

    if (correct) {
      score++;
      streak++;
      bestStreak = Math.max(bestStreak, streak);
      left = Math.min(START_SECONDS, left + BONUS);
      $("#s-feedback").textContent = "✅ " + current.jyutping;
      $("#s-feedback").className = "feedback good";
      Progress.markLearned(phraseId(current));
    } else {
      streak = 0;
      left = Math.max(0, left - PENALTY);
      $("#s-feedback").textContent = "❌ " + current.hanzi + " · " + current.jyutping;
      $("#s-feedback").className = "feedback bad";
      if (btn) btn.classList.add("shake");
    }

    Speech.say(current.hanzi);
    paint();

    if (left <= 0) return end();
    setTimeout(function () { if (left > 0) ask(); }, correct ? 550 : 1500);
  }

  /* --------------------------------------------------------- start / end */

  function start() {
    left = START_SECONDS;
    score = 0;
    streak = 0;
    bestStreak = 0;

    $("#s-start").style.display = "none";
    $("#s-result").style.display = "none";
    $("#s-game").style.display = "";

    paint();
    ask();
    clearInterval(ticker);
    ticker = setInterval(tick, 1000);
    Progress.touch();
  }

  function end() {
    clearInterval(ticker);
    if (window.speechSynthesis) window.speechSynthesis.cancel();

    $("#s-game").style.display = "none";

    var isBest = Progress.saveBest("survival", score);
    var stars = score >= 20 ? 3 : score >= 12 ? 2 : score >= 6 ? 1 : 0;
    if (stars) Progress.addStars(stars);

    $("#s-final").textContent = score;
    $("#s-note").innerHTML =
      (stars ? "⭐".repeat(stars) + "<br>" : "") +
      "Best streak: <strong>" + bestStreak + "</strong><br>" +
      (score >= 20 ? "That's a fluent-feeling pace. 好叻！"
        : score >= 12 ? "Good going — you're recognising phrases whole now."
        : score >= 6 ? "Decent. Read a situation in the phrasebook, then sprint again."
        : "Everyone starts slow. Try one situation at a time in the phrasebook first.") +
      (isBest && score > 0 ? "<br><strong>🏆 New personal best!</strong>" : "");

    $("#s-result").style.display = "";
    $("#s-best").textContent = Progress.getBest("survival");

    if (score >= 12) confetti(score * 4);
  }

  /* -------------------------------------------------------------- events */

  $("#s-options").addEventListener("click", function (e) {
    var btn = e.target.closest(".option");
    if (btn) answer(Number(btn.getAttribute("data-i")), btn);
  });

  $("#s-go").addEventListener("click", start);
  $("#s-retry").addEventListener("click", start);
  $("#s-quit").addEventListener("click", function () { left = 0; end(); });

  /* ---------------------------------------------------------------- init */
  $("#s-best").textContent = Progress.getBest("survival");
  Speech.renderVoiceNotice($("#notice-host"));
});
