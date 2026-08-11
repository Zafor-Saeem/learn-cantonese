/* ==========================================================================
   home.js — the home page only.
     • the word card in the hero that you can shuffle through
     • the stats row (words available, topics, your stars)
     • the topic tiles
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var allWords = getAllWords();
  var current = allWords[0];

  /* ------------------------------------------------- hero word card */
  var elEmoji = $("#hero-emoji");
  var elHanzi = $("#hero-hanzi");
  var elJyut  = $("#hero-jyut");
  var elEn    = $("#hero-en");
  var btnSay  = $("#hero-speak");
  var btnNext = $("#hero-next");
  var card    = $("#hero-card");

  function showWord(word) {
    current = word;
    elEmoji.textContent = word.emoji;
    elHanzi.textContent = word.hanzi;
    elJyut.textContent  = word.jyutping;
    elEn.textContent    = word.en;

    // little pop so it's obvious something changed
    card.classList.remove("pop-in");
    void card.offsetWidth;           // force the browser to restart the animation
    card.classList.add("pop-in");
  }

  function nextWord() {
    var next = pick(allWords);
    while (next === current && allWords.length > 1) next = pick(allWords);
    showWord(next);
    Speech.say(next.hanzi, btnSay);
  }

  btnSay.addEventListener("click", function () { Speech.say(current.hanzi, btnSay); });
  btnNext.addEventListener("click", nextWord);

  showWord(pick(allWords));

  /* ------------------------------------------------------ stats row */
  var progress = Progress.get();
  $("#home-stats").innerHTML = [
    { n: allWords.length,         label: "words to learn" },
    { n: CATEGORIES.length,       label: "topics" },
    { n: progress.learned.length, label: "words practised" },
    { n: progress.stars,          label: "stars earned ⭐" }
  ].map(function (s) {
    return '<div class="stat"><b>' + s.n + '</b><span>' + s.label + '</span></div>';
  }).join("");

  /* --------------------------------------------------- topic tiles */
  $("#home-categories").innerHTML = CATEGORIES.map(function (cat) {
    return '' +
      '<a class="tile c-' + cat.color + '" href="lessons.html#' + cat.id + '">' +
        '<span class="tile-emoji">' + cat.emoji + '</span>' +
        '<h3>' + cat.name + '</h3>' +
        '<span class="tile-hanzi hanzi">' + cat.hanzi + '</span>' +
        '<p>' + cat.blurb + '</p>' +
        '<p style="margin-top:10px"><span class="pill">' + cat.words.length + ' words</span></p>' +
      '</a>';
  }).join("");

  /* Warn about missing Cantonese voices once, on the home page. */
  Speech.renderVoiceNotice($("#notice-host"));
});
