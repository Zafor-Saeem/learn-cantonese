/* ==========================================================================
   builder.js — sentence scramble.

   The English is given, the Cantonese arrives in pieces, and you tap them into
   order. Chunks are the units a native speaker feels as single blocks (一杯,
   唔見咗, 得唔得), so getting them in order teaches real word order rather
   than character-by-character guesswork.

   Sentences come from SENTENCES in data-adult.js.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var ROUND = 8;                 // sentences per round

  var queue = [];                // this round's sentences
  var index = 0;
  var score = 0;
  var placed = [];               // indexes of chunks currently in the answer
  var tray = [];                 // shuffled chunks for the current sentence
  var answered = false;

  /* ---------------------------------------------------------------- round */

  function startRound() {
    queue = shuffle(SENTENCES).slice(0, Math.min(ROUND, SENTENCES.length));
    index = 0;
    score = 0;
    $("#b-result").style.display = "none";
    $("#b-game").style.display = "";
    nextSentence();
  }

  function nextSentence() {
    answered = false;
    placed = [];

    var s = queue[index];

    // Keep the original position on each chunk so we can check the order later.
    tray = shuffle(s.chunks.map(function (c, i) {
      return { hanzi: c[0], jyutping: c[1], home: i };
    }));

    // A one-chunk shuffle that happens to come out in order would be a freebie,
    // so nudge it until it doesn't.
    var guard = 0;
    while (guard++ < 20 && tray.every(function (c, i) { return c.home === i; })) {
      tray = shuffle(tray);
    }

    $("#b-count").textContent = (index + 1) + " / " + queue.length;
    $("#b-score").textContent = score;
    $("#b-progress").style.width = (index / queue.length * 100) + "%";
    $("#b-en").textContent = s.en;
    $("#b-feedback").textContent = "";
    $("#b-feedback").className = "feedback";
    $("#b-explain").innerHTML = "";
    $("#b-check").disabled = true;

    draw();
  }

  /* ----------------------------------------------------------- rendering */

  function draw() {
    // The answer line: chunks in the order they were tapped.
    $("#b-answer").innerHTML = placed.length
      ? placed.map(function (t, pos) {
          return '<button class="chunk placed" data-remove="' + pos + '">' +
                   '<span class="hanzi">' + tray[t].hanzi + '</span>' +
                   '<span class="chunk-jyut">' + tray[t].jyutping + '</span>' +
                 '</button>';
        }).join("")
      : '<span class="build-placeholder">Tap the chunks below to build the sentence…</span>';

    // The tray: everything not yet used.
    $("#b-tray").innerHTML = tray.map(function (c, i) {
      var used = placed.indexOf(i) !== -1;
      return '<button class="chunk' + (used ? " used" : "") + '" data-add="' + i + '"' +
             (used ? " disabled" : "") + '>' +
               '<span class="hanzi">' + c.hanzi + '</span>' +
               '<span class="chunk-jyut">' + c.jyutping + '</span>' +
             '</button>';
    }).join("");

    $("#b-check").disabled = placed.length !== tray.length;
  }

  /* ------------------------------------------------------------- checking */

  function check() {
    if (answered) return;

    var correct = placed.every(function (t, pos) { return tray[t].home === pos; });
    var s = queue[index];
    var full = s.chunks.map(function (c) { return c[0]; }).join("");

    answered = true;
    $$("#b-answer .chunk").forEach(function (el) { el.disabled = true; });

    if (correct) {
      score++;
      $("#b-score").textContent = score;
      $("#b-feedback").textContent = "✅ That's it — " + s.jyutping;
      $("#b-feedback").className = "feedback good";
      $$("#b-answer .chunk").forEach(function (el) { el.classList.add("ok"); });
    } else {
      $("#b-feedback").textContent = "❌ Not quite";
      $("#b-feedback").className = "feedback bad";
      $("#b-answer").classList.add("shake");
      setTimeout(function () { $("#b-answer").classList.remove("shake"); }, 400);
    }

    $("#b-explain").innerHTML =
      '<div class="explain-card">' +
        '<div class="explain-hanzi hanzi">' + full + '</div>' +
        '<div class="explain-jyut">' + s.jyutping + '</div>' +
        (s.note ? '<p class="explain-note">💡 ' + s.note + '</p>' : "") +
        '<button class="btn btn-teal btn-sm" data-say="' + full + '">🔊 Hear it</button>' +
      '</div>';

    Speech.say(full);
    Progress.touch();
    if (correct) Progress.markLearned(full + "|" + s.jyutping);

    setTimeout(step, correct ? 2200 : 3400);
  }

  function step() {
    index++;
    if (index >= queue.length) finish();
    else nextSentence();
  }

  function finish() {
    $("#b-progress").style.width = "100%";
    $("#b-game").style.display = "none";

    var stars = score >= queue.length ? 3 : score >= queue.length - 2 ? 2 : score >= queue.length / 2 ? 1 : 0;
    var isBest = Progress.saveBest("builder", score);
    if (stars) Progress.addStars(stars);

    $("#b-final").textContent = score + " / " + queue.length;
    $("#b-note").innerHTML =
      (stars ? "⭐".repeat(stars) + "<br>" : "") +
      (score === queue.length
        ? "Perfect round. Your instinct for word order is working."
        : score >= queue.length / 2
          ? "Solid. The ones you missed are the patterns worth re-reading."
          : "Word order takes a while. Read a dialogue out loud, then come back.") +
      (isBest && score > 0 ? "<br><strong>🏆 New personal best!</strong>" : "");

    $("#b-result").style.display = "";
    if (score >= queue.length - 1) confetti(60);
  }

  /* -------------------------------------------------------------- events */

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-add], [data-remove], [data-say]");
    if (!t) return;

    if (t.hasAttribute("data-say")) { Speech.say(t.getAttribute("data-say"), t); return; }
    if (answered) return;

    if (t.hasAttribute("data-add")) {
      var i = Number(t.getAttribute("data-add"));
      if (placed.indexOf(i) === -1) placed.push(i);
      draw();
      return;
    }

    if (t.hasAttribute("data-remove")) {
      placed.splice(Number(t.getAttribute("data-remove")), 1);
      draw();
    }
  });

  $("#b-check").addEventListener("click", check);
  $("#b-clear").addEventListener("click", function () {
    if (answered) return;
    placed = [];
    draw();
  });
  $("#b-skip").addEventListener("click", function () {
    if (answered) return;
    answered = true;
    var s = queue[index];
    var full = s.chunks.map(function (c) { return c[0]; }).join("");
    $("#b-feedback").textContent = "Skipped — it was:";
    $("#b-feedback").className = "feedback";
    $("#b-explain").innerHTML =
      '<div class="explain-card">' +
        '<div class="explain-hanzi hanzi">' + full + '</div>' +
        '<div class="explain-jyut">' + s.jyutping + '</div>' +
        (s.note ? '<p class="explain-note">💡 ' + s.note + '</p>' : "") +
      '</div>';
    Speech.say(full);
    setTimeout(step, 2600);
  });
  $("#b-again").addEventListener("click", startRound);

  /* ---------------------------------------------------------------- init */
  startRound();
  Speech.renderVoiceNotice($("#notice-host"));
});
