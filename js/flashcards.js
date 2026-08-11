/* ==========================================================================
   flashcards.js

   A deck of cards for one topic (or all topics mixed). Front = the Cantonese,
   back = picture, Jyutping and English. "I knew it" counts the word as learned.

   flashcards.html?cat=animals opens straight into that topic.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var deck = [];
  var index = 0;
  var knownThisRound = [];

  var elCard  = $("#flashcard");
  var elHanzi = $("#fc-hanzi");
  var elEmoji = $("#fc-emoji");
  var elJyut  = $("#fc-jyut");
  var elEn    = $("#fc-en");
  var elCount = $("#fc-count");
  var elKnown = $("#fc-known");
  var elFill  = $("#fc-progress");

  /* ------------------------------------------------------ topic chooser */
  var startCat = new URLSearchParams(location.search).get("cat") || "all";

  $("#topic-bar").innerHTML =
    '<button class="chip" data-cat="all">🌏 Mix everything</button>' +
    CATEGORIES.map(function (c) {
      return '<button class="chip" data-cat="' + c.id + '">' + c.emoji + " " + c.name + '</button>';
    }).join("");

  $("#topic-bar").addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (chip) loadDeck(chip.getAttribute("data-cat"));
  });

  function loadDeck(catId) {
    $$("#topic-bar .chip").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-cat") === catId);
    });

    var cat = getCategory(catId);
    deck = shuffle(cat ? cat.words : getAllWords());
    index = 0;
    knownThisRound = [];
    render();
  }

  /* ------------------------------------------------------------- render */
  function render() {
    var w = deck[index];
    elCard.classList.remove("flipped");         // always start on the front

    elHanzi.textContent = w.hanzi;
    elEmoji.textContent = w.emoji;
    elJyut.textContent  = w.jyutping;
    elEn.textContent    = w.en;

    elCount.textContent = (index + 1) + " / " + deck.length;
    elKnown.textContent = knownThisRound.length;
    elFill.style.width  = ((index + 1) / deck.length * 100) + "%";

    elCard.classList.remove("pop-in");
    void elCard.offsetWidth;
    elCard.classList.add("pop-in");
  }

  function flip() { elCard.classList.toggle("flipped"); }

  function speak(slow) {
    var btn = slow ? $("#fc-slow") : $("#fc-say");
    if (slow) Speech.saySlow(deck[index].hanzi, btn);
    else Speech.say(deck[index].hanzi, btn);
  }

  function move(step) {
    index = (index + step + deck.length) % deck.length;   // wraps around
    render();
  }

  /* -------------------------------------------------------- interactions */
  elCard.addEventListener("click", flip);
  elCard.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
  });

  $("#fc-next").addEventListener("click", function () { move(1); });
  $("#fc-prev").addEventListener("click", function () { move(-1); });
  $("#fc-say").addEventListener("click",  function () { speak(false); });
  $("#fc-slow").addEventListener("click", function () { speak(true); });

  $("#fc-shuffle").addEventListener("click", function () {
    deck = shuffle(deck);
    index = 0;
    render();
  });

  $("#fc-know").addEventListener("click", function () {
    var id = wordId(deck[index]);
    if (knownThisRound.indexOf(id) === -1) {
      knownThisRound.push(id);
      Progress.markLearned(id);
      Progress.addStars(1);
      // A whole deck marked as known? Celebrate.
      if (knownThisRound.length === deck.length) confetti(60);
    }
    move(1);
  });

  $("#fc-again").addEventListener("click", function () {
    // Push this card a few places down the deck so it comes back soon.
    var card = deck.splice(index, 1)[0];
    var insertAt = Math.min(index + 3, deck.length);
    deck.splice(insertAt, 0, card);
    if (index >= deck.length) index = 0;
    render();
  });

  /* Keyboard shortcuts anywhere on the page. */
  document.addEventListener("keydown", function (e) {
    if (e.target.closest("input, textarea")) return;
    if (e.key === "ArrowRight") { move(1); }
    else if (e.key === "ArrowLeft") { move(-1); }
    else if (e.key.toLowerCase() === "s") { speak(false); }
    else if (e.key === " " && e.target !== elCard) { e.preventDefault(); flip(); }
  });

  /* ---------------------------------------------------------------- go */
  loadDeck(getCategory(startCat) ? startCat : "all");
  Speech.renderVoiceNotice($("#notice-host"));
});
