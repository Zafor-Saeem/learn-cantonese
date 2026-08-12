/* ==========================================================================
   particles.js — reference cards for the ten sentence-final particles, plus a
   fill-in-the-blank game over them.

   The game shows a sentence with the particle removed and the intended
   *feeling* in English. You pick the particle that produces that feeling.
   Every answer explains itself, because guessing right without knowing why
   doesn't transfer to a real conversation.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------------------------------------------------- reference cards */

  var COLORS = ["coral", "teal", "yellow", "purple", "blue", "green", "pink"];

  $("#particle-cards").innerHTML = PARTICLES.map(function (p, i) {
    var full = p.example.hanzi;
    return '' +
      '<article class="card particle-card c-' + COLORS[i % COLORS.length] + '">' +
        '<div class="pc-top">' +
          '<span class="pc-glyph hanzi">' + p.p + '</span>' +
          '<div>' +
            '<div class="pc-jyut">' + p.jyutping + '</div>' +
            '<div class="pc-role">' + p.role + '</div>' +
          '</div>' +
        '</div>' +
        '<p class="pc-gloss">' + p.gloss + '</p>' +
        '<div class="pc-example">' +
          '<span class="hanzi">' + full + '</span>' +
          '<i>' + p.example.jyutping + '</i>' +
          '<span>' + p.example.en + '</span>' +
          '<button class="btn btn-teal btn-sm" data-say="' + full + '">🔊</button>' +
        '</div>' +
      '</article>';
  }).join("");

  /* ------------------------------------------------------------- the game */

  var queue = [];
  var index = 0;
  var score = 0;
  var answered = false;
  var options = [];

  function startRound() {
    queue = shuffle(PARTICLE_QUIZ);
    index = 0;
    score = 0;
    $("#p-result").style.display = "none";
    $("#p-game").style.display = "";
    renderQuestion();
  }

  function renderQuestion() {
    answered = false;
    var q = queue[index];

    // Three wrong particles alongside the right one.
    var wrong = shuffle(PARTICLES.filter(function (p) { return p.p !== q.answer; })).slice(0, 3);
    options = shuffle([{ p: q.answer }].concat(wrong));

    $("#p-count").textContent = (index + 1) + " / " + queue.length;
    $("#p-score").textContent = score;
    $("#p-progress").style.width = (index / queue.length * 100) + "%";

    $("#p-stem").innerHTML = q.stem.replace("___", '<span class="blank">＿</span>');
    $("#p-jyut").textContent = q.jyutping;
    $("#p-en").textContent = "“" + q.en + "”";
    $("#p-feedback").textContent = "";
    $("#p-feedback").className = "feedback";
    $("#p-why").innerHTML = "";

    $("#p-options").innerHTML = options.map(function (o, i) {
      var meta = PARTICLES.find(function (x) { return x.p === o.p; });
      return '<button class="option" data-i="' + i + '">' +
               '<span class="o-hanzi hanzi">' + o.p + '</span>' +
               '<span class="o-jyut">' + (meta ? meta.jyutping : "") + '</span>' +
             '</button>';
    }).join("");
  }

  function answer(i, btn) {
    if (answered) return;
    answered = true;

    var q = queue[index];
    var correct = options[i].p === q.answer;
    var full = q.stem.replace("___", q.answer);

    $$("#p-options .option").forEach(function (el, n) {
      el.disabled = true;
      if (options[n].p === q.answer) el.classList.add("correct");
      else if (n === i) el.classList.add("wrong");
    });

    if (correct) {
      score++;
      $("#p-score").textContent = score;
      $("#p-feedback").textContent = "✅ Right";
      $("#p-feedback").className = "feedback good";
    } else {
      $("#p-feedback").textContent = "❌ It was " + q.answer;
      $("#p-feedback").className = "feedback bad";
      if (btn) btn.classList.add("shake");
    }

    // The blank in the Jyutping line needs the romanisation, not the character.
    var meta = PARTICLES.find(function (x) { return x.p === q.answer; });
    var fullJyut = q.jyutping.replace("___", meta ? meta.jyutping : q.answer);

    $("#p-why").innerHTML =
      '<div class="explain-card">' +
        '<div class="explain-hanzi hanzi">' + full + '</div>' +
        '<div class="explain-jyut">' + fullJyut + '</div>' +
        '<p class="explain-note">💡 ' + q.why + '</p>' +
        '<button class="btn btn-teal btn-sm" data-say="' + full + '">🔊 Hear it</button>' +
      '</div>';

    Speech.say(full);
    Progress.touch();

    setTimeout(function () {
      index++;
      if (index >= queue.length) finish();
      else renderQuestion();
    }, correct ? 2200 : 3400);
  }

  function finish() {
    $("#p-progress").style.width = "100%";
    $("#p-game").style.display = "none";

    var stars = score >= 9 ? 3 : score >= 7 ? 2 : score >= 5 ? 1 : 0;
    var isBest = Progress.saveBest("particles", score);
    if (stars) Progress.addStars(stars);

    $("#p-final").textContent = score + " / " + queue.length;
    $("#p-note").innerHTML =
      (stars ? "⭐".repeat(stars) + "<br>" : "") +
      (score >= 9 ? "You've got the ear for these. This is what makes people say you sound natural."
        : score >= 6 ? "Getting there. Re-read the cards above — the feel matters more than the rule."
        : "These take time. Listen for them in the dialogues and they'll start to click.") +
      (isBest && score > 0 ? "<br><strong>🏆 New personal best!</strong>" : "");

    $("#p-result").style.display = "";
    if (score >= 8) confetti(50);
  }

  /* -------------------------------------------------------------- events */

  document.addEventListener("click", function (e) {
    var say = e.target.closest("[data-say]");
    if (say) { Speech.say(say.getAttribute("data-say"), say); return; }

    var opt = e.target.closest("#p-options .option");
    if (opt) answer(Number(opt.getAttribute("data-i")), opt);
  });

  $("#p-again").addEventListener("click", startRound);

  /* ---------------------------------------------------------------- init */
  startRound();
  Speech.renderVoiceNotice($("#notice-host"));
});
