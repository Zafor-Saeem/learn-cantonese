/* ==========================================================================
   lessons.js — the vocabulary browser.

   Shows one section per topic. The chips at the top filter down to a single
   topic. Opening lessons.html#animals jumps straight to that topic.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var bar  = $("#filter-bar");
  var area = $("#lesson-area");

  /* ------------------------------------------------------------- chips */
  bar.innerHTML =
    '<button class="chip active" data-filter="all">🌏 All topics</button>' +
    CATEGORIES.map(function (c) {
      return '<button class="chip" data-filter="' + c.id + '">' + c.emoji + " " + c.name + '</button>';
    }).join("");

  /* ---------------------------------------------------------- sections */
  area.innerHTML = CATEGORIES.map(function (cat) {
    return '' +
      '<section class="card c-' + cat.color + '" id="' + cat.id + '" data-cat="' + cat.id + '" ' +
              'style="margin-bottom:26px; border-color:var(--accent)">' +

        '<div class="cat-header">' +
          '<span class="cat-emoji">' + cat.emoji + '</span>' +
          '<div>' +
            '<h2 style="margin:0">' + cat.name +
              ' <span class="hanzi" style="color:var(--accent)">' + cat.hanzi + '</span>' +
            '</h2>' +
            '<p style="margin:2px 0 0; color:var(--ink-soft)">' + cat.blurb + '</p>' +
          '</div>' +
          '<div style="margin-left:auto; display:flex; gap:8px; flex-wrap:wrap">' +
            '<button class="btn btn-ghost btn-sm" data-playall="' + cat.id + '">▶️ Play all</button>' +
            '<a class="btn btn-teal btn-sm" href="flashcards.html?cat=' + cat.id + '">🃏 Practise</a>' +
          '</div>' +
        '</div>' +

        '<div class="word-list">' +
          cat.words.map(function (w) {
            return '' +
              '<div class="word-row">' +
                '<span class="w-emoji">' + w.emoji + '</span>' +
                '<div class="w-text">' +
                  '<div class="w-hanzi hanzi">' + w.hanzi + '</div>' +
                  '<div class="w-jyut">' + w.jyutping + '</div>' +
                  '<div class="w-en">' + w.en + '</div>' +
                '</div>' +
                '<button class="btn icon-btn" data-say="' + w.hanzi + '" ' +
                        'data-wid="' + wordId(w) + '" aria-label="Hear ' + w.en + '">🔊</button>' +
              '</div>';
          }).join("") +
        '</div>' +
      '</section>';
  }).join("");

  /* ------------------------------------------------------ interactions */

  // One listener on the whole page handles every speaker button.
  document.addEventListener("click", function (e) {
    var sayBtn = e.target.closest("[data-say]");
    if (sayBtn) {
      Speech.say(sayBtn.getAttribute("data-say"), sayBtn);
      Progress.markLearned(sayBtn.getAttribute("data-wid"));
      return;
    }

    var playAll = e.target.closest("[data-playall]");
    if (playAll) {
      playCategory(getCategory(playAll.getAttribute("data-playall")), playAll);
      return;
    }

    var chip = e.target.closest(".chip");
    if (chip) applyFilter(chip.getAttribute("data-filter"));
  });

  /** Read a whole topic aloud, one word every 1.8 seconds. */
  var playTimer = null;
  var playingBtn = null;

  function stopPlayback() {
    if (playTimer) clearInterval(playTimer);
    playTimer = null;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (playingBtn) playingBtn.textContent = "▶️ Play all";
    playingBtn = null;
  }

  function playCategory(cat, btn) {
    var wasPlaying = playTimer !== null;
    var sameButton = playingBtn === btn;
    stopPlayback();
    if (wasPlaying && sameButton) return;   // clicking the same button again stops it

    var i = 0;
    playingBtn = btn;
    btn.textContent = "⏹ Stop";
    Speech.say(cat.words[i++].hanzi);

    playTimer = setInterval(function () {
      if (i >= cat.words.length) { stopPlayback(); return; }
      Speech.say(cat.words[i++].hanzi);
    }, 1800);
  }

  /** Show only one topic (or everything). */
  function applyFilter(id) {
    stopPlayback();
    $$(".chip").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-filter") === id);
    });
    $$("[data-cat]").forEach(function (sec) {
      sec.style.display = (id === "all" || sec.getAttribute("data-cat") === id) ? "" : "none";
    });
  }

  /* Deep link support: lessons.html#animals opens that topic on its own. */
  var hash = location.hash.replace("#", "");
  if (hash && getCategory(hash)) {
    applyFilter(hash);
    window.scrollTo(0, 0);
  }

  Speech.renderVoiceNotice($("#notice-host"));
});
