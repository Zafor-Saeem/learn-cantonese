/* ==========================================================================
   match.js — memory pairs game.

   The board holds 6 words × 2 cards each:
     • a "word" card  → Cantonese + Jyutping
     • a "pic" card   → emoji + English
   Turn over one of each to make a pair.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var PAIRS = 6;                 // 6 pairs = 12 cards, a comfortable board for kids

  var board = [];                // every card on the table
  var flipped = [];              // the 1-2 cards currently face up
  var matched = 0;
  var moves = 0;
  var locked = false;            // true while a wrong pair is flipping back
  var currentCat = "animals";
  var totalPairs = PAIRS;        // how many pairs are actually on the board

  var grid = $("#match-grid");

  /* ------------------------------------------------------ topic chooser */
  $("#topic-bar").innerHTML =
    '<button class="chip" data-cat="all">🌏 Mix everything</button>' +
    CATEGORIES.map(function (c) {
      return '<button class="chip" data-cat="' + c.id + '">' + c.emoji + " " + c.name + '</button>';
    }).join("");

  $("#topic-bar").addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (chip) { currentCat = chip.getAttribute("data-cat"); newGame(); }
  });

  /* ---------------------------------------------------------- new game */
  function newGame() {
    $$("#topic-bar .chip").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-cat") === currentCat);
    });

    var cat = getCategory(currentCat);
    var pool = cat ? cat.words : getAllWords();
    var chosen = shuffle(pool).slice(0, Math.min(PAIRS, pool.length));
    totalPairs = chosen.length;

    board = [];
    chosen.forEach(function (word, i) {
      board.push({ pairId: i, type: "word", word: word });
      board.push({ pairId: i, type: "pic",  word: word });
    });
    board = shuffle(board);

    flipped = [];
    matched = 0;
    moves = 0;
    locked = false;

    $("#mm-result").style.display = "none";
    $("#mm-feedback").textContent = "";
    grid.style.display = "";
    draw();
    updateScore();
  }

  function draw() {
    grid.innerHTML = board.map(function (card, i) {
      var faceBack = card.type === "word"
        ? '<span class="m-hanzi hanzi">' + card.word.hanzi + '</span>' +
          '<span class="m-jyut">' + card.word.jyutping + '</span>'
        : '<span class="m-emoji">' + card.word.emoji + '</span>' +
          '<span class="m-en">' + card.word.en + '</span>';

      return '' +
        '<button class="match-card" data-i="' + i + '" aria-label="Hidden card ' + (i + 1) + '">' +
          '<span class="match-card-inner">' +
            '<span class="match-face front">?</span>' +
            '<span class="match-face back">' + faceBack + '</span>' +
          '</span>' +
        '</button>';
    }).join("");
  }

  function updateScore() {
    $("#mm-pairs").textContent = matched + " / " + totalPairs;
    $("#mm-moves").textContent = moves;
  }

  /* ------------------------------------------------------------ playing */
  grid.addEventListener("click", function (e) {
    var btn = e.target.closest(".match-card");
    if (!btn || locked) return;

    var i = Number(btn.getAttribute("data-i"));
    var card = board[i];

    // Ignore cards that are already face up or already solved.
    if (btn.classList.contains("flipped") || btn.classList.contains("matched")) return;
    if (flipped.length === 2) return;

    btn.classList.add("flipped");
    flipped.push({ i: i, card: card, el: btn });

    // Say the word as soon as its Cantonese side is showing.
    if (card.type === "word") Speech.say(card.word.hanzi);

    if (flipped.length === 2) {
      moves++;
      checkPair();
    }
    updateScore();
  });

  function checkPair() {
    var a = flipped[0], b = flipped[1];
    var isPair = a.card.pairId === b.card.pairId && a.card.type !== b.card.type;

    if (isPair) {
      a.el.classList.add("matched");
      b.el.classList.add("matched");
      matched++;
      flipped = [];

      $("#mm-feedback").textContent = "✅ " + a.card.word.hanzi + " = " + a.card.word.en;
      $("#mm-feedback").className = "feedback good";

      Progress.markLearned(wordId(a.card.word));
      Speech.say(a.card.word.hanzi);

      updateScore();
      if (matched === totalPairs) setTimeout(finish, 700);

    } else {
      locked = true;
      $("#mm-feedback").textContent = "Not a pair — try again!";
      $("#mm-feedback").className = "feedback bad";
      a.el.classList.add("shake");
      b.el.classList.add("shake");

      setTimeout(function () {
        a.el.classList.remove("flipped", "shake");
        b.el.classList.remove("flipped", "shake");
        flipped = [];
        locked = false;
      }, 900);
    }
  }

  function finish() {
    // The fewest possible flips is one per pair, if you never guess wrong.
    var stars = moves <= totalPairs + 2 ? 3 : moves <= totalPairs + 6 ? 2 : 1;

    grid.style.display = "none";
    $("#mm-feedback").textContent = "";
    $("#mm-final").textContent = "⭐".repeat(stars);
    $("#mm-final-note").textContent =
      "You finished in " + moves + " flips" +
      (stars === 3 ? " — almost perfect memory!" : stars === 2 ? " — nicely done." : ". Try again and beat it!");
    $("#mm-result").style.display = "";

    Progress.addStars(stars);
    confetti(70);
  }

  $("#mm-restart").addEventListener("click", newGame);
  $("#mm-again").addEventListener("click", newGame);

  newGame();
  Speech.renderVoiceNotice($("#notice-host"));
});
