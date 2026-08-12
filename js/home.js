/* ==========================================================================
   home.js — the home page only.
     • the phrase card in the hero that you can shuffle through
     • the stats row (phrases available, your streak, your stars)
     • the situation tiles
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var allPhrases = getAllPhrases();
  var allWords = getAllWords();
  var current = phraseOfTheDay();

  /* ----------------------------------------------- hero phrase card */
  var elEmoji = $("#hero-emoji");
  var elHanzi = $("#hero-hanzi");
  var elJyut  = $("#hero-jyut");
  var elEn    = $("#hero-en");
  var elLit   = $("#hero-lit");
  var btnSay  = $("#hero-speak");
  var btnNext = $("#hero-next");
  var card    = $("#hero-card");

  function showPhrase(p) {
    current = p;
    elEmoji.textContent = getSituation(p.situationId).emoji;
    elHanzi.textContent = p.hanzi;
    elJyut.textContent  = p.jyutping;
    elEn.textContent    = p.en;
    elLit.textContent   = p.lit;

    // little pop so it's obvious something changed
    card.classList.remove("pop-in");
    void card.offsetWidth;           // force the browser to restart the animation
    card.classList.add("pop-in");
  }

  function nextPhrase() {
    var next = pick(allPhrases);
    while (next === current && allPhrases.length > 1) next = pick(allPhrases);
    showPhrase(next);
    Speech.say(next.hanzi, btnSay);
  }

  btnSay.addEventListener("click", function () { Speech.say(current.hanzi, btnSay); });
  btnNext.addEventListener("click", nextPhrase);

  // Start on the phrase of the day, so the front page has something to say.
  showPhrase(current);

  /* ------------------------------------------------------ stats row */
  var progress = Progress.get();
  var streak = Progress.getStreak();

  $("#home-stats").innerHTML = [
    { n: allPhrases.length + allWords.length, label: "phrases &amp; words" },
    { n: SITUATIONS.length, label: "real-life situations" },
    { n: streak, label: streak === 1 ? "day streak 🔥" : "day streak 🔥", cls: "streak" },
    { n: progress.stars, label: "stars earned ⭐" }
  ].map(function (s) {
    return '<div class="stat ' + (s.cls || "") + '"><b>' + s.n + '</b><span>' + s.label + '</span></div>';
  }).join("");

  /* ----------------------------------------------- situation tiles */
  $("#home-situations").innerHTML = SITUATIONS.map(function (s) {
    return '' +
      '<a class="tile c-' + s.color + '" href="phrases.html#' + s.id + '">' +
        '<span class="tile-emoji">' + s.emoji + '</span>' +
        '<h3>' + s.name + '</h3>' +
        '<span class="tile-hanzi hanzi">' + s.hanzi + '</span>' +
        '<p>' + s.blurb + '</p>' +
        '<p style="margin-top:10px"><span class="pill">' + s.phrases.length + ' phrases</span></p>' +
      '</a>';
  }).join("");

  /* Warn about missing Cantonese voices once, on the home page. */
  Speech.renderVoiceNotice($("#notice-host"));
});
