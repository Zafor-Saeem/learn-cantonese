/* ==========================================================================
   roulette.js — spin a situation, then say the phrase out loud.

   The rest of the site is recognition: four options, tap the right one. That
   builds a passive vocabulary you can't actually speak. This game removes the
   options. You get the English, a few seconds, and the instruction to open
   your mouth — then you grade yourself.

   Self-grading is deliberate. Nothing here can hear you, so the honest button
   is the useful one; "🙈 Not yet" costs nothing and puts the phrase back in
   the pile for a later spin.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var ROUNDS = 8;
  var THINK_SECONDS = 7;          // how long before the reveal unlocks itself

  var SEG = 360 / SITUATIONS.length;
  var CX = 160, CY = 160, R = 148;

  var round = 0;
  var score = 0;
  var rotation = 0;               // cumulative, so the wheel only ever spins forward
  var current = null;             // { situation, phrase }
  var missed = [];                // phrases the learner flagged as not-yet
  var ticker = null;
  var spinning = false;

  /* ---------------------------------------------------------- the wheel */

  /** Point on the wheel's rim at `deg`, measured clockwise from 12 o'clock. */
  function rim(deg, radius) {
    var a = (deg - 90) * Math.PI / 180;
    return [CX + radius * Math.cos(a), CY + radius * Math.sin(a)];
  }

  function drawWheel() {
    var parts = SITUATIONS.map(function (s, i) {
      var a0 = i * SEG;
      var a1 = (i + 1) * SEG;
      var p0 = rim(a0, R);
      var p1 = rim(a1, R);
      var mid = rim(a0 + SEG / 2, R * 0.72);

      // Each wedge borrows its situation's colour from the stylesheet.
      var wedge =
        '<path d="M ' + CX + ' ' + CY +
        ' L ' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) +
        ' A ' + R + ' ' + R + ' 0 0 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) +
        ' Z" fill="var(--' + s.color + ')" stroke="#fff" stroke-width="2"/>';

      var label =
        '<text x="' + mid[0].toFixed(2) + '" y="' + mid[1].toFixed(2) + '" ' +
        'text-anchor="middle" dominant-baseline="central" font-size="19" ' +
        'transform="rotate(' + (a0 + SEG / 2) + ' ' + mid[0].toFixed(2) + ' ' + mid[1].toFixed(2) + ')">' +
        s.emoji + '</text>';

      return wedge + label;
    }).join("");

    $("#w-wheel").innerHTML =
      '<g id="w-spinner" style="transform-origin:' + CX + 'px ' + CY + 'px">' + parts + '</g>' +
      '<circle cx="' + CX + '" cy="' + CY + '" r="34" fill="#fff" stroke="var(--line)" stroke-width="3"/>';
  }

  /** Spin to a random situation and hand it to the dare card. */
  function spin() {
    if (spinning) return;
    spinning = true;
    $("#w-spin").disabled = true;
    $("#w-dare").style.display = "none";

    var index = Math.floor(Math.random() * SITUATIONS.length);
    var midAngle = index * SEG + SEG / 2;

    /* Land that wedge under the pointer at 12 o'clock: the wheel has to end
       at -midAngle (mod 360). Add four full turns so it always feels thrown
       rather than nudged, plus a little wobble so it doesn't stop dead centre
       every time. */
    var wobble = (Math.random() - 0.5) * SEG * 0.6;
    var base = rotation + 360 * 4;
    var target = base + (((360 - midAngle - wobble) - base) % 360 + 360) % 360;
    rotation = target;

    var spinner = $("#w-spinner");
    spinner.style.transition = "transform 3.4s cubic-bezier(.17,.67,.21,1)";
    spinner.style.transform = "rotate(" + rotation + "deg)";

    // Watch it spin, not the empty space where the last dare was.
    $(".wheel-wrap").scrollIntoView({ behavior: "smooth", block: "center" });

    setTimeout(function () {
      spinning = false;
      showDare(SITUATIONS[index]);
    }, 3500);
  }

  /* ----------------------------------------------------------- the dare */

  function showDare(situation) {
    /* Anything flagged "not yet" earlier this session gets priority — the
       point of missing one is to see it again. */
    var fromSituation = situation.phrases;
    var owed = missed.filter(function (p) { return p.situationId === situation.id; });
    var phrase = owed.length ? pick(owed) : pick(fromSituation);

    current = { situation: situation, phrase: phrase };

    $("#w-where").innerHTML =
      '<span class="dare-emoji">' + situation.emoji + '</span> ' +
      "You're doing this: <strong>" + situation.name + "</strong> " +
      '<span class="hanzi">' + situation.hanzi + '</span>';
    $("#w-en").textContent = phrase.en;

    $("#w-answer").style.display = "none";
    $("#w-rate-row").style.display = "none";
    $("#w-reveal-row").style.display = "";
    $("#w-hint").textContent = "🗣️ Out loud. Now, before the bar runs out.";
    $("#w-dare").style.display = "";
    $("#w-dare").classList.add("pop-in");
    setTimeout(function () { $("#w-dare").classList.remove("pop-in"); }, 400);

    // The wheel is tall; without this the dare lands below the fold.
    $("#w-dare").scrollIntoView({ behavior: "smooth", block: "center" });

    startThinking();
  }

  /** The thinking bar. When it empties we nudge, but never force a reveal. */
  function startThinking() {
    clearInterval(ticker);
    var left = THINK_SECONDS * 10;         // tenths, for a smooth bar

    $("#w-timer").style.width = "100%";
    ticker = setInterval(function () {
      left--;
      $("#w-timer").style.width = Math.max(0, left / (THINK_SECONDS * 10) * 100) + "%";
      if (left <= 0) {
        clearInterval(ticker);
        $("#w-hint").textContent = "⏰ Time's up — said it? Now check.";
      }
    }, 100);
  }

  function reveal() {
    clearInterval(ticker);
    var p = current.phrase;

    $("#w-hanzi").textContent = p.hanzi;
    $("#w-jyut").textContent = p.jyutping;
    $("#w-lit").textContent = p.lit || "";
    $("#w-note").textContent = p.note || "";
    $("#w-note").style.display = p.note ? "" : "none";

    $("#w-answer").style.display = "";
    $("#w-reveal-row").style.display = "none";
    $("#w-rate-row").style.display = "";
    $("#w-hint").textContent = "Say it once more with the audio, then grade yourself.";

    Speech.say(p.hanzi, $("#w-listen"));
  }

  /** Grade yourself and move on. */
  function rate(gotIt) {
    var p = current.phrase;
    var key = phraseId(p);

    if (gotIt) {
      score++;
      Progress.markLearned(key);
      // No longer owed — drop it from the retry pile if it was in there.
      missed = missed.filter(function (m) { return phraseId(m) !== key; });
      confetti(14);
    } else if (!missed.some(function (m) { return phraseId(m) === key; })) {
      missed.push(Object.assign({ situationId: current.situation.id }, p));
    }

    round++;
    $("#w-score").textContent = score;
    $("#w-round").textContent = Math.min(round + 1, ROUNDS);

    if (round >= ROUNDS) return end();

    $("#w-dare").style.display = "none";
    $("#w-spin").disabled = false;
  }

  /* --------------------------------------------------------- start / end */

  function start() {
    round = 0;
    score = 0;
    missed = [];

    $("#w-start").style.display = "none";
    $("#w-result").style.display = "none";
    $("#w-game").style.display = "";
    $("#w-dare").style.display = "none";
    $("#w-round").textContent = 1;
    $("#w-score").textContent = 0;
    $("#w-spin").disabled = false;

    drawWheel();
    Progress.touch();
  }

  function end() {
    clearInterval(ticker);
    if (window.speechSynthesis) window.speechSynthesis.cancel();

    $("#w-game").style.display = "none";

    var isBest = Progress.saveBest("roulette", score);
    var stars = score >= 7 ? 3 : score >= 5 ? 2 : score >= 3 ? 1 : 0;
    if (stars) Progress.addStars(stars);

    $("#w-final").textContent = score + " / " + ROUNDS;

    var owed = missed.length
      ? "<br>Still owed: " + missed.map(function (m) {
          return '<span class="hanzi">' + m.hanzi + '</span>';
        }).join(" · ")
      : "";

    $("#w-summary").innerHTML =
      (stars ? "⭐".repeat(stars) + "<br>" : "") +
      (score >= 7 ? "You said nearly all of those without help. That's the hard skill."
        : score >= 5 ? "Good — more than half came out of your mouth unprompted."
        : score >= 3 ? "Fair. Speaking cold is meant to be hard; it gets quick fast."
        : "That's what the first few rounds look like. Read one situation properly, then spin again.") +
      owed +
      (isBest && score > 0 ? "<br><strong>🏆 New personal best!</strong>" : "");

    $("#w-result").style.display = "";
    $("#w-best").textContent = Progress.getBest("roulette");

    if (score >= 5) confetti(score * 8);
  }

  /* -------------------------------------------------------------- events */

  $("#w-go").addEventListener("click", function () { start(); spin(); });
  $("#w-retry").addEventListener("click", function () { start(); spin(); });
  $("#w-spin").addEventListener("click", spin);
  $("#w-reveal").addEventListener("click", reveal);
  $("#w-got").addEventListener("click", function () { rate(true); });
  $("#w-missed").addEventListener("click", function () { rate(false); });
  $("#w-listen").addEventListener("click", function () {
    if (current) Speech.say(current.phrase.hanzi, this);
  });
  $("#w-quit").addEventListener("click", function () { round = ROUNDS; end(); });

  /* ---------------------------------------------------------------- init */
  $("#w-best").textContent = Progress.getBest("roulette");
  Speech.renderVoiceNotice($("#notice-host"));
});
