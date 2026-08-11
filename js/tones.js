/* ==========================================================================
   tones.js — the six-tone reference cards and the tone ear-training game.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ------------------------------------------------- pitch contour drawing
     A tiny picture of what your voice does. The box is 80 × 44; y = 10 is a
     high note and y = 36 is a low note. */
  var CONTOURS = {
    high:      "M8,10 L72,10",
    rising:    "M8,32 Q40,30 72,10",
    mid:       "M8,23 L72,23",
    falling:   "M8,26 Q40,32 72,38",
    lowrising: "M8,37 Q40,36 72,22",
    low:       "M8,36 L72,36"
  };

  function contourSvg(shape) {
    return '' +
      '<svg width="80" height="44" viewBox="0 0 80 44" aria-hidden="true">' +
        '<line x1="4" y1="10" x2="76" y2="10" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 4"/>' +
        '<line x1="4" y1="23" x2="76" y2="23" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 4"/>' +
        '<line x1="4" y1="36" x2="76" y2="36" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 4"/>' +
        '<path d="' + CONTOURS[shape] + '" fill="none" stroke="var(--accent, var(--purple))" ' +
              'stroke-width="4" stroke-linecap="round"/>' +
      '</svg>';
  }

  /* ------------------------------------------------------ reference cards */
  var TONE_COLORS = ["coral", "yellow", "green", "teal", "blue", "purple"];

  $("#tone-grid").innerHTML = TONES.map(function (t, i) {
    return '' +
      '<button class="tone-card c-' + TONE_COLORS[i] + '" data-tone="' + t.num + '">' +
        '<span class="t-num">Tone ' + t.num + '</span>' +
        contourSvg(t.shape) +
        '<div class="t-hanzi hanzi">' + t.hanzi + '</div>' +
        '<div class="t-jyut">' + t.jyutping + '</div>' +
        '<div class="t-en">' + t.emoji + " " + t.en + '</div>' +
        '<div class="t-desc">' + t.desc + '<br>' + t.hint + '</div>' +
      '</button>';
  }).join("");

  $("#tone-grid").addEventListener("click", function (e) {
    var card = e.target.closest(".tone-card");
    if (!card) return;
    var tone = TONES.find(function (t) { return t.num === Number(card.getAttribute("data-tone")); });
    Speech.say(tone.hanzi, card);
  });

  /* ==================================================== tone ear training */

  var TOTAL = 8;
  var round = [];
  var index = 0;
  var score = 0;
  var answered = false;

  function startGame() {
    // Random tones, but never the same one three times running.
    round = [];
    for (var i = 0; i < TOTAL; i++) {
      var t = pick(TONES);
      while (i >= 2 && round[i - 1] === t && round[i - 2] === t) t = pick(TONES);
      round.push(t);
    }
    index = 0;
    score = 0;
    $("#tt-result").style.display = "none";
    $("#tt-prompt").style.display = "";
    $("#tt-options").style.display = "";
    renderQuestion();
  }

  function renderQuestion() {
    answered = false;
    $("#tt-count").textContent = (index + 1) + " / " + TOTAL;
    $("#tt-score").textContent = score;
    $("#tt-progress").style.width = (index / TOTAL * 100) + "%";
    $("#tt-feedback").textContent = "";
    $("#tt-feedback").className = "feedback";

    $("#tt-options").innerHTML = TONES.map(function (t, i) {
      return '<button class="option c-' + TONE_COLORS[i] + '" data-answer="' + t.num + '">' +
               contourSvg(t.shape) +
               '<span class="o-en">Tone ' + t.num + '</span>' +
               '<span class="o-jyut">' + t.desc + '</span>' +
             '</button>';
    }).join("");

    setTimeout(function () { Speech.say(round[index].hanzi); }, 350);
  }

  function answer(num, btn) {
    if (answered) return;
    answered = true;

    var right = round[index];
    var correct = num === right.num;

    $$("#tt-options .option").forEach(function (b) {
      b.disabled = true;
      if (Number(b.getAttribute("data-answer")) === right.num) b.classList.add("correct");
    });

    if (correct) {
      score++;
      $("#tt-score").textContent = score;
      $("#tt-feedback").textContent = "✅ Yes — tone " + right.num + ", " + right.jyutping + " " + right.hanzi;
      $("#tt-feedback").className = "feedback good";
    } else {
      btn.classList.add("wrong", "shake");
      $("#tt-feedback").textContent =
        "❌ That was tone " + right.num + " (" + right.desc.toLowerCase() + ") — " +
        right.jyutping + " " + right.hanzi + " = " + right.en;
      $("#tt-feedback").className = "feedback bad";
    }

    setTimeout(function () {
      index++;
      if (index >= TOTAL) finishGame();
      else renderQuestion();
    }, correct ? 1400 : 2400);
  }

  function finishGame() {
    $("#tt-progress").style.width = "100%";
    $("#tt-prompt").style.display = "none";
    $("#tt-options").style.display = "none";
    $("#tt-feedback").textContent = "";

    var stars = score >= 7 ? 3 : score >= 5 ? 2 : score >= 3 ? 1 : 0;
    var isBest = Progress.saveBest("tones", score);
    if (stars) Progress.addStars(stars);

    $("#tt-final").textContent = score + " / " + TOTAL;
    $("#tt-note").innerHTML =
      (stars ? "⭐".repeat(stars) + "<br>" : "") +
      (score >= 7 ? "Brilliant ear! Native speakers would be impressed."
       : score >= 5 ? "Solid — you're hearing the difference."
       : score >= 3 ? "Getting there. Play the six cards above a few more times."
       : "Tones take weeks, not minutes. Listen to the cards above, then retry.") +
      (isBest && score > 0 ? "<br><strong>🏆 New personal best!</strong>" : "");
    $("#tt-result").style.display = "";

    if (score >= 6) confetti(50);
  }

  $("#tt-options").addEventListener("click", function (e) {
    var btn = e.target.closest(".option");
    if (btn) answer(Number(btn.getAttribute("data-answer")), btn);
  });

  $("#tt-replay").addEventListener("click", function (e) {
    Speech.say(round[index].hanzi, e.currentTarget);
  });
  $("#tt-slow").addEventListener("click", function (e) {
    Speech.saySlow(round[index].hanzi, e.currentTarget);
  });

  $("#tt-restart").addEventListener("click", startGame);
  $("#tt-again").addEventListener("click", startGame);

  startGame();
  Speech.renderVoiceNotice($("#notice-host"));
});
