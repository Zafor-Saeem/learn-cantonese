/* ==========================================================================
   listen.js — "Listen & Choose".
   Question: audio only (with replay + slow buttons).  Options: picture + English.
   The Cantonese is deliberately hidden so learners use their ears, not their eyes.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var currentCat = "all";
  var currentWord = null;          // what's being asked right now, for the replay buttons

  $("#topic-bar").innerHTML =
    '<button class="chip active" data-cat="all">🌏 Mix everything</button>' +
    CATEGORIES.map(function (c) {
      return '<button class="chip" data-cat="' + c.id + '">' + c.emoji + " " + c.name + '</button>';
    }).join("");

  $("#topic-bar").addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (!chip) return;
    currentCat = chip.getAttribute("data-cat");
    $$("#topic-bar .chip").forEach(function (c) { c.classList.toggle("active", c === chip); });
    run();
  });

  function poolForCategory() {
    var all = getAllWords();
    return currentCat === "all"
      ? all
      : all.filter(function (w) { return w.categoryId === currentCat; });
  }

  function run() {
    QuizEngine.start({
      key: "listen",
      pool: poolForCategory(),

      renderPrompt: function (word) {
        currentWord = word;
        return '<div class="p-emoji">🔊</div>' +
               '<div class="p-sub" style="margin-bottom:14px">What did you hear?</div>' +
               '<div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap">' +
                 '<button class="btn btn-teal" id="replay">🔊 Play again</button>' +
                 '<button class="btn btn-ghost" id="replay-slow">🐢 Slowly</button>' +
               '</div>';
      },

      renderOption: function (word) {
        return '<span class="o-emoji">' + word.emoji + '</span>' +
               '<span class="o-en">' + word.en + '</span>';
      },

      // Play the word automatically when the question appears.
      onQuestion: function (word) {
        setTimeout(function () { Speech.say(word.hanzi); }, 350);
      }
    });
  }

  // The replay buttons are re-created every question, so listen on the page.
  document.addEventListener("click", function (e) {
    if (!currentWord) return;
    var again = e.target.closest("#replay");
    if (again) { Speech.say(currentWord.hanzi, again); return; }
    var slow = e.target.closest("#replay-slow");
    if (slow) Speech.saySlow(currentWord.hanzi, slow);
  });

  $("#q-restart").addEventListener("click", run);
  $("#q-again").addEventListener("click", run);

  run();
  Speech.renderVoiceNotice($("#notice-host"));
});
