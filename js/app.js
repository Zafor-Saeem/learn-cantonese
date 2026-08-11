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

const NAV_LINKS = [
  { href: "index.html",      label: "Home" },
  { href: "lessons.html",    label: "Lessons" },
  { href: "games.html",      label: "Games" },
  { href: "tones.html",      label: "Tones" },
  { href: "flashcards.html", label: "Flashcards" }
];

function renderChrome() {
  var page = location.pathname.split("/").pop() || "index.html";

  var header = $("#site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="wrap bar">' +
        '<a class="logo" href="index.html"><span class="dot">粵</span> Learn Cantonese</a>' +
        '<nav class="nav" aria-label="Main">' +
          NAV_LINKS.map(function (l) {
            var active = l.href === page ? ' class="active"' : "";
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
        '<p>Made for beginners and kids learning Cantonese 廣東話 · ' +
        'Romanisation: <strong>Jyutping</strong></p>' +
        '<p style="font-size:.85rem">Your stars are saved in this browser only — nothing is uploaded anywhere.</p>' +
      '</div>';
  }
}

/* ---------------------------------------------------------------- progress */

/**
 * Everything the learner has achieved, kept in localStorage under one key.
 * Shape: { stars: 0, learned: ["你好|nei5 hou2", ...], best: { quiz: 8, ... } }
 */
const Progress = (function () {
  var KEY = "cantonese-progress-v1";

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      var data = raw ? JSON.parse(raw) : null;
      if (!data || typeof data !== "object") throw new Error("empty");
      data.stars = data.stars || 0;
      data.learned = Array.isArray(data.learned) ? data.learned : [];
      data.best = data.best || {};
      return data;
    } catch (e) {
      // Private browsing, cleared storage, or corrupt data — start fresh.
      return { stars: 0, learned: [], best: {} };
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

    reset: function () {
      write({ stars: 0, learned: [], best: {} });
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
