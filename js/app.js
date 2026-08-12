/* ==========================================================================
   app.js — shared bits used by every page.

     • builds the header and footer so we only write the nav once
     • Progress: saves stars / words learned in the browser (localStorage)
     • small helpers: shuffle, pick, confetti
   ========================================================================== */

/* ------------------------------------------------------------ tiny helpers */

/** Fisher–Yates shuffle. Returns a NEW array, leaves the original alone. */
function shuffle(list) {
  var a = list.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

/** One random item from a list. */
function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

/** Shorthand for document.querySelector / querySelectorAll. */
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

/* ------------------------------------------------------------------ header */

/* `owns` lists the extra pages that should light up this nav link, so a game
   page still shows you which section you're in. */
const NAV_LINKS = [
  { href: "index.html",     label: "Home" },
  { href: "phrases.html",   label: "Phrasebook" },
  { href: "dialogues.html", label: "Dialogues" },
  { href: "games.html",     label: "Practice",
    owns: ["builder.html", "survival.html", "particles.html", "patterns.html",
           "reply.html", "roulette.html", "review.html",
           "quiz.html", "listen.html", "match.html", "flashcards.html"] },
  { href: "tones.html",     label: "Tones" },
  { href: "lessons.html",   label: "For Kids" }
];

/** The file we're currently on, e.g. "phrases.html". */
function currentPage() {
  return location.pathname.split("/").pop() || "index.html";
}

function renderChrome() {
  var page = currentPage();

  var header = $("#site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="wrap bar">' +
        '<a class="logo" href="index.html"><span class="dot">粵</span> Learn Cantonese</a>' +
        '<nav class="nav" aria-label="Main">' +
          NAV_LINKS.map(function (l) {
            var owned = (l.owns || []).indexOf(page) !== -1;
            var active = (l.href === page || owned) ? ' class="active"' : "";
            return '<a href="' + l.href + '"' + active + '>' + l.label + '</a>';
          }).join("") +
        '</nav>' +
      '</div>';
  }

  var footer = $("#site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="wrap">' +
        '<p>Everyday Cantonese 廣東話 for adults — and a gentler track for kids · ' +
        'Romanisation: <strong>Jyutping</strong></p>' +
        '<p style="font-size:.85rem">Your progress is saved in this browser only — nothing is uploaded anywhere.</p>' +
      '</div>';
  }
}

/* ---------------------------------------------------------------- progress */

/**
 * Everything the learner has achieved, kept in localStorage under one key.
 * Shape: {
 *   stars: 0,
 *   learned: ["你好|nei5 hou2", ...],   words + phrases practised
 *   best:   { quiz: 8, survival: 24, ... },
 *   saved:  ["唔該埋單|m4 goi1 maai4 daan1", ...],   phrasebook favourites
 *   streak: 3, lastDay: "2026-08-11"    consecutive days with any practice
 * }
 *
 * Old saves only have the first three fields, so every reader fills in
 * defaults rather than assuming the newer shape exists.
 */
const Progress = (function () {
  var KEY = "cantonese-progress-v1";

  /** Today as YYYY-MM-DD in the learner's own timezone. */
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" +
           String(d.getMonth() + 1).padStart(2, "0") + "-" +
           String(d.getDate()).padStart(2, "0");
  }

  /** Whole days between two YYYY-MM-DD strings. */
  function daysBetween(a, b) {
    return Math.round((new Date(b) - new Date(a)) / 86400000);
  }

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var data = raw ? JSON.parse(raw) : null;
      if (!data || typeof data !== "object") throw new Error("empty");
      data.stars = data.stars || 0;
      data.learned = Array.isArray(data.learned) ? data.learned : [];
      data.best = data.best || {};
      data.saved = Array.isArray(data.saved) ? data.saved : [];
      data.streak = data.streak || 0;
      data.lastDay = data.lastDay || null;
      return data;
    } catch (e) {
      // Private browsing, cleared storage, or corrupt data — start fresh.
      return { stars: 0, learned: [], best: {}, saved: [], streak: 0, lastDay: null };
    }
  }

  function write(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* storage full or blocked */ }
  }

  return {
    get: read,

    /** Award stars for finishing something. */
    addStars: function (n) {
      var d = read();
      d.stars += n;
      write(d);
      return d.stars;
    },

    /** Remember that a word has been practised. */
    markLearned: function (id) {
      if (!id) return;
      var d = read();
      if (d.learned.indexOf(id) === -1) {
        d.learned.push(id);
        write(d);
      }
      return d.learned.length;
    },

    isLearned: function (id) {
      return read().learned.indexOf(id) !== -1;
    },

    /** Keep the highest score seen for a given game. */
    saveBest: function (game, score) {
      var d = read();
      if (!d.best[game] || score > d.best[game]) {
        d.best[game] = score;
        write(d);
        return true;      // it was a new personal best
      }
      return false;
    },

    getBest: function (game) {
      return read().best[game] || 0;
    },

    /* ----------------------------------------------------- saved phrases */

    /** Add or remove a phrase from the favourites list. Returns the new state. */
    toggleSaved: function (id) {
      var d = read();
      var at = d.saved.indexOf(id);
      if (at === -1) d.saved.push(id);
      else d.saved.splice(at, 1);
      write(d);
      return at === -1;             // true = it is now saved
    },

    isSaved: function (id) {
      return read().saved.indexOf(id) !== -1;
    },

    getSaved: function () {
      return read().saved;
    },

    /* ------------------------------------------------------------ streak */

    /**
     * Call this whenever the learner actually practises something. Practising
     * twice in one day doesn't double the streak; skipping a day resets it.
     * Returns { streak, isNewDay }.
     */
    touch: function () {
      var d = read();
      var day = today();
      if (d.lastDay === day) return { streak: d.streak, isNewDay: false };

      var gap = d.lastDay ? daysBetween(d.lastDay, day) : null;
      d.streak = (gap === 1) ? d.streak + 1 : 1;
      d.lastDay = day;
      write(d);
      return { streak: d.streak, isNewDay: true };
    },

    /**
     * The streak as it stands right now — zero if the last practice was
     * before yesterday, because that run is over.
     */
    getStreak: function () {
      var d = read();
      if (!d.lastDay) return 0;
      var gap = daysBetween(d.lastDay, today());
      return gap <= 1 ? d.streak : 0;
    },

    reset: function () {
      write({ stars: 0, learned: [], best: {}, saved: [], streak: 0, lastDay: null });
    }
  };
})();

/* ---------------------------------------------------------------- confetti */

/** Throw a burst of paper bits down the screen. Pure decoration. */
function confetti(amount) {
  var layer = $("#confetti-layer");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "confetti-layer";
    document.body.appendChild(layer);
  }

  var colors = ["#FF6B6B", "#2EC4B6", "#FFC93C", "#9B7EDE", "#4D96FF", "#FF8FAB"];
  var count = amount || 40;

  for (var i = 0; i < count; i++) {
    var bit = document.createElement("div");
    bit.className = "confetti-bit";
    bit.style.left = Math.random() * 100 + "vw";
    bit.style.background = colors[i % colors.length];
    bit.style.animationDuration = (1.6 + Math.random() * 1.4) + "s";
    bit.style.animationDelay = (Math.random() * .35) + "s";
    layer.appendChild(bit);

    // Clean up so the page doesn't slowly fill with thousands of divs.
    (function (el) {
      setTimeout(function () { el.remove(); }, 3600);
    })(bit);
  }
}

/* ------------------------------------------------------------------- start */
document.addEventListener("DOMContentLoaded", renderChrome);
