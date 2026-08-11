/* ==========================================================================
   quiz.js — "Quick Quiz".
   Question: an English meaning + picture.  Options: four Cantonese words.
   All the machinery lives in quiz-engine.js; this file just says how it looks.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var currentCat = "all";

  $("#topic-bar").innerHTML =
    '<button class="chip active" data-cat="all">🌏 Mix everything</button>' +
    CATEGORIES.map(function (c) {
      return '<button class="chip" data-cat="' + c.id + '">' + c.emoji + " " + c.name + '</button>';
    }).join("");

  $("#topic-bar").addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (!chip) return;
    currentCat = chip.getAttribute("data-cat");
    $$("#topic-bar .chip").forEach(function (c) {
      c.classList.toggle("active", c === chip);
    });
    run();
  });

  function poolForCategory() {
    // Always start from getAllWords() so each word carries its categoryId —
    // the engine uses that to choose sensible wrong answers.
    var all = getAllWords();
    return currentCat === "all"
      ? all
      : all.filter(function (w) { return w.categoryId === currentCat; });
  }

  function run() {
    QuizEngine.start({
      key: "quiz",
      pool: poolForCategory(),

      renderPrompt: function (word) {
        return '<div class="p-emoji">' + word.emoji + '</div>' +
               '<div class="p-en">' + word.en + '</div>' +
               '<div class="p-sub">Which one is this in Cantonese?</div>';
      },

      renderOption: function (word) {
        return '<span class="o-hanzi hanzi">' + word.hanzi + '</span>' +
               '<span class="o-jyut">' + word.jyutping + '</span>';
      }
    });
  }

  $("#q-restart").addEventListener("click", run);
  $("#q-again").addEventListener("click", run);

  run();
  Speech.renderVoiceNotice($("#notice-host"));
});
