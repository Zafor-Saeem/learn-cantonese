/* ==========================================================================
   phrases.js — the adult phrasebook.

   One long list of phrases that you can narrow down three ways at once:
   by situation (the chips), by text (the search box), and by whether you've
   starred it. All three are combined by render(), so they never fight.

   Nothing is fetched — SITUATIONS comes straight from data-adult.js.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var state = {
    situation: "all",
    query: "",
    savedOnly: false,
    showGloss: true
  };

  var ALL = getAllPhrases();

  /* --------------------------------------------------- phrase of the day */

  function drawPhraseOfTheDay() {
    var p = phraseOfTheDay();
    $("#potd").className = "potd card c-" + p.color;
    $("#potd").innerHTML =
      '<div class="potd-label">📅 Phrase of the day · ' + p.situationName + '</div>' +
      '<div class="potd-hanzi hanzi">' + p.hanzi + '</div>' +
      '<div class="potd-jyut">' + p.jyutping + '</div>' +
      '<div class="potd-en">' + p.en + '</div>' +
      '<div class="potd-lit">' + p.lit + '</div>' +
      '<div class="potd-actions">' +
        '<button class="btn btn-teal" data-say="' + esc(p.hanzi) + '">🔊 Hear it</button>' +
        '<button class="btn btn-ghost" data-slow="' + esc(p.hanzi) + '">🐢 Slowly</button>' +
      '</div>';
  }

  /* ------------------------------------------------------ situation chips */

  function drawFilter() {
    var chips = [{ id: "all", name: "Everything", emoji: "✨", count: ALL.length }]
      .concat(SITUATIONS.map(function (s) {
        return { id: s.id, name: s.name, emoji: s.emoji, count: s.phrases.length };
      }));

    $("#situation-filter").innerHTML = chips.map(function (c) {
      return '<button class="chip' + (c.id === state.situation ? " active" : "") +
             '" data-situation="' + c.id + '">' +
             c.emoji + " " + c.name + ' <span class="chip-count">' + c.count + '</span></button>';
    }).join("");
  }

  /* ------------------------------------------------------------ the list */

  /** Does this phrase match everything the learner has asked for? */
  function matches(p) {
    if (state.situation !== "all" && p.situationId !== state.situation) return false;
    if (state.savedOnly && !Progress.isSaved(phraseId(p))) return false;

    if (state.query) {
      var haystack = (p.hanzi + " " + p.jyutping + " " + p.en + " " +
                      (p.lit || "") + " " + (p.note || "") + " " + p.situationName).toLowerCase();
      // Jyutping tone numbers are noise when searching, so "mgoi" finds 唔該 too.
      var bare = haystack.replace(/[0-9\s]/g, "");
      var q = state.query.toLowerCase();
      if (haystack.indexOf(q) === -1 && bare.indexOf(q.replace(/[0-9\s]/g, "")) === -1) return false;
    }
    return true;
  }

  function phraseCard(p) {
    var id = phraseId(p);
    var saved = Progress.isSaved(id);

    return '' +
      '<article class="phrase c-' + p.color + '" data-id="' + esc(id) + '">' +
        '<div class="ph-top">' +
          '<div class="ph-text">' +
            '<div class="ph-hanzi hanzi">' + p.hanzi + '</div>' +
            '<div class="ph-jyut">' + p.jyutping + '</div>' +
            '<div class="ph-en">' + p.en + '</div>' +
          '</div>' +
          '<div class="ph-actions">' +
            '<button class="btn icon-btn ph-say" data-say="' + esc(p.hanzi) + '" ' +
                    'aria-label="Hear this phrase">🔊</button>' +
            '<button class="btn btn-ghost icon-btn" data-slow="' + esc(p.hanzi) + '" ' +
                    'aria-label="Hear it slowly">🐢</button>' +
            '<button class="btn btn-ghost icon-btn star' + (saved ? " on" : "") + '" ' +
                    'data-save="' + esc(id) + '" aria-pressed="' + saved + '" ' +
                    'aria-label="Save this phrase">' + (saved ? "⭐" : "☆") + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="ph-extra">' +
          '<div class="ph-lit"><span>literally</span> ' + p.lit + '</div>' +
          (p.note ? '<p class="ph-note">' + p.note + '</p>' : "") +
          (p.reply
            ? '<div class="ph-reply">' +
                '<span>you might hear</span> ' +
                '<b class="hanzi">' + p.reply.hanzi + '</b> ' +
                '<i>' + p.reply.jyutping + '</i> — ' + p.reply.en +
                ' <button class="link-btn" data-say="' + esc(p.reply.hanzi) + '">🔊</button>' +
              '</div>'
            : "") +
        '</div>' +
      '</article>';
  }

  function render() {
    var shown = ALL.filter(matches);

    $("#result-count").textContent =
      shown.length + (shown.length === 1 ? " phrase" : " phrases") +
      (state.savedOnly ? " saved" : "");

    if (!shown.length) {
      $("#phrase-list").innerHTML =
        '<div class="card center empty">' +
          '<span style="font-size:2.6rem">🤷</span>' +
          '<h3>Nothing here</h3>' +
          '<p>' + (state.savedOnly
            ? "You haven't starred any phrases yet. Tap ☆ on one you want to keep."
            : "Try a different word, or clear the search.") + '</p>' +
        '</div>';
      return;
    }

    // Group by situation so the list still reads like a phrasebook, not a dump.
    var html = "";
    SITUATIONS.forEach(function (s) {
      var mine = shown.filter(function (p) { return p.situationId === s.id; });
      if (!mine.length) return;

      html +=
        '<section class="situation c-' + s.color + '">' +
          '<div class="situation-head">' +
            '<span class="situation-emoji">' + s.emoji + '</span>' +
            '<div>' +
              '<h2>' + s.name + ' <span class="hanzi situation-hanzi">' + s.hanzi + '</span></h2>' +
              '<p>' + s.blurb + '</p>' +
            '</div>' +
            '<button class="btn btn-ghost btn-sm play-all" data-situation="' + s.id + '">▶️ Play all</button>' +
          '</div>' +
          '<div class="phrase-list">' + mine.map(phraseCard).join("") + '</div>' +
        '</section>';
    });

    $("#phrase-list").innerHTML = html;
    $("#phrase-list").classList.toggle("hide-gloss", !state.showGloss);
  }

  /* -------------------------------------------------------------- events */

  /* One delegated handler for the whole page — the list is rebuilt often, so
     binding to individual buttons would mean rebinding after every render. */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-say], [data-slow], [data-save], [data-situation]");
    if (!t) return;

    if (t.hasAttribute("data-say")) {
      Speech.say(t.getAttribute("data-say"), t);
      Progress.touch();
      return;
    }

    if (t.hasAttribute("data-slow")) {
      Speech.saySlow(t.getAttribute("data-slow"), t);
      return;
    }

    if (t.hasAttribute("data-save")) {
      var id = t.getAttribute("data-save");
      var nowSaved = Progress.toggleSaved(id);
      t.classList.toggle("on", nowSaved);
      t.textContent = nowSaved ? "⭐" : "☆";
      t.setAttribute("aria-pressed", String(nowSaved));
      // If we're filtered to favourites, un-starring should remove the card.
      if (state.savedOnly && !nowSaved) render();
      return;
    }

    if (t.classList.contains("play-all")) {
      playSituation(t.getAttribute("data-situation"));
      return;
    }

    if (t.classList.contains("chip")) {
      state.situation = t.getAttribute("data-situation");
      drawFilter();
      render();
      window.scrollTo({ top: $(".toolbar").offsetTop - 80, behavior: "smooth" });
    }
  });

  /** Read a whole situation aloud, one phrase every couple of seconds. */
  var playTimer = null;
  function playSituation(id) {
    clearTimeout(playTimer);
    var list = getSituation(id).phrases;
    var i = 0;

    (function next() {
      if (i >= list.length) return;
      Speech.say(list[i].hanzi);
      i++;
      playTimer = setTimeout(next, 2400);
    })();

    Progress.touch();
  }

  $("#search").addEventListener("input", function (e) {
    state.query = e.target.value.trim();
    render();
  });

  $("#toggle-gloss").addEventListener("click", function () {
    state.showGloss = !state.showGloss;
    this.classList.toggle("active", state.showGloss);
    this.setAttribute("aria-pressed", String(state.showGloss));
    $("#phrase-list").classList.toggle("hide-gloss", !state.showGloss);
  });

  $("#toggle-saved").addEventListener("click", function () {
    state.savedOnly = !state.savedOnly;
    this.classList.toggle("active", state.savedOnly);
    this.setAttribute("aria-pressed", String(state.savedOnly));
    render();
  });

  /** Escape a value going into an HTML attribute. */
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  /* ---------------------------------------------------------------- init */

  // Links like phrases.html#food (from the home page tiles) open that situation.
  var hash = location.hash.replace("#", "");
  if (hash && getSituation(hash)) state.situation = hash;

  $("#toggle-gloss").classList.add("active");
  drawPhraseOfTheDay();
  drawFilter();
  render();
  Speech.renderVoiceNotice($("#notice-host"));
});
