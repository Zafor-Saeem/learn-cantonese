/* ==========================================================================
   dialogues.js — role-play a Cantonese conversation.

   Two modes for the same scene:

     read      every line visible, tap 🔊 on any of them
     role-play your lines are covered up. You get the English only, you say it
               out loud, then reveal to check yourself.

   "Play scene" walks the conversation line by line. In role-play mode it stops
   dead on your lines and waits — that pause is the whole exercise.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var current = DIALOGUES[0];
  var roleplay = false;
  var step = -1;          // which line the walkthrough is on; -1 = not started
  var timer = null;

  /* ------------------------------------------------------------- picker */

  function drawPicker() {
    $("#scene-picker").innerHTML = DIALOGUES.map(function (d) {
      return '<button class="chip' + (d.id === current.id ? " active" : "") +
             '" data-scene="' + d.id + '">' + d.emoji + " " + d.title + '</button>';
    }).join("");
  }

  /* -------------------------------------------------------------- scene */

  function lineHtml(line, i) {
    var mine = line.who === "you";
    var hidden = mine && roleplay;

    return '' +
      '<div class="line' + (mine ? " mine" : "") + (hidden ? " hidden-line" : "") +
           '" data-line="' + i + '">' +
        '<div class="line-who">' + (mine ? "🙋 " : "🗣️ ") + line.name + '</div>' +
        '<div class="bubble">' +
          (hidden
            ? '<div class="line-cue">Say: <b>' + line.en + '</b></div>' +
              '<button class="btn btn-ghost btn-sm reveal" data-reveal="' + i + '">👀 Reveal</button>'
            : '<div class="line-hanzi hanzi">' + line.hanzi + '</div>' +
              '<div class="line-jyut">' + line.jyutping + '</div>' +
              '<div class="line-en">' + line.en + '</div>') +
        '</div>' +
        '<button class="btn icon-btn line-say" data-say="' + esc(line.hanzi) + '" ' +
                'aria-label="Hear this line">🔊</button>' +
      '</div>';
  }

  function render() {
    $("#scene").innerHTML =
      '<div class="scene-card card c-' + current.color + '">' +
        '<div class="scene-head">' +
          '<span class="scene-emoji">' + current.emoji + '</span>' +
          '<div>' +
            '<h2>' + current.title + ' <span class="hanzi scene-hanzi">' + current.hanzi + '</span></h2>' +
            '<span class="pill">' + current.level + '</span>' +
          '</div>' +
        '</div>' +

        '<p class="scene-setup">' + current.setup + '</p>' +

        '<div class="scene-controls">' +
          '<button class="btn btn-primary" id="play-scene">▶️ Play scene</button>' +
          '<button class="btn btn-ghost" id="stop-scene" style="display:none">⏹ Stop</button>' +
          '<button class="btn ' + (roleplay ? "btn-teal" : "btn-ghost") + '" id="toggle-roleplay" ' +
                  'aria-pressed="' + roleplay + '">' +
            (roleplay ? "🎭 Role-play: on" : "🎭 Role-play: off") +
          '</button>' +
        '</div>' +

        (roleplay
          ? '<p class="scene-hint">Your lines are hidden. Say them out loud first — ' +
            'then reveal and check. Getting it wrong out loud beats getting it right in your head.</p>'
          : "") +

        '<div class="lines">' + current.lines.map(lineHtml).join("") + '</div>' +
      '</div>';
  }

  /* -------------------------------------------------------- walkthrough */

  /** Roughly how long a line takes to say, so playback doesn't trample itself. */
  function pauseFor(line) {
    return 900 + line.hanzi.length * 260;
  }

  function highlight(i) {
    $$(".line").forEach(function (el) { el.classList.remove("active"); });
    var el = $('.line[data-line="' + i + '"]');
    if (!el) return;
    el.classList.add("active");
    el.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function advance() {
    step++;
    if (step >= current.lines.length) return finishScene();

    var line = current.lines[step];
    highlight(step);

    // In role-play the learner speaks their own lines, so we stop and wait.
    if (roleplay && line.who === "you") {
      $("#play-scene").style.display = "";
      $("#play-scene").textContent = "🎤 Your turn — next →";
      return;
    }

    Speech.say(line.hanzi);
    timer = setTimeout(advance, pauseFor(line));
  }

  function startScene() {
    stopScene();
    step = -1;
    $("#stop-scene").style.display = "";
    $("#play-scene").style.display = roleplay ? "" : "none";
    Progress.touch();
    advance();
  }

  function stopScene() {
    clearTimeout(timer);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    $$(".line").forEach(function (el) { el.classList.remove("active"); });
    var play = $("#play-scene"), stop = $("#stop-scene");
    if (play) { play.style.display = ""; play.textContent = "▶️ Play scene"; }
    if (stop) stop.style.display = "none";
    step = -1;
  }

  function finishScene() {
    stopScene();
    if (roleplay) {
      confetti(30);
      Progress.addStars(1);
    }
  }

  /* -------------------------------------------------------------- events */

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-scene], [data-say], [data-reveal], #play-scene, #stop-scene, #toggle-roleplay");
    if (!t) return;

    if (t.hasAttribute("data-scene")) {
      stopScene();
      current = getDialogue(t.getAttribute("data-scene"));
      drawPicker();
      render();
      return;
    }

    if (t.hasAttribute("data-reveal")) {
      // Uncover one line without leaving role-play mode.
      var i = Number(t.getAttribute("data-reveal"));
      var line = current.lines[i];
      // Grab both elements before touching innerHTML — rewriting the bubble
      // detaches the button we're standing on, and closest() would then be null.
      var bubble = t.closest(".bubble");
      var row = t.closest(".line");
      bubble.innerHTML =
        '<div class="line-hanzi hanzi">' + line.hanzi + '</div>' +
        '<div class="line-jyut">' + line.jyutping + '</div>' +
        '<div class="line-en">' + line.en + '</div>';
      row.classList.remove("hidden-line");
      Speech.say(line.hanzi);
      return;
    }

    if (t.hasAttribute("data-say")) {
      Speech.say(t.getAttribute("data-say"), t);
      return;
    }

    if (t.id === "play-scene") {
      // Same button does double duty: start the scene, then step through it.
      if (step === -1) startScene();
      else { $("#play-scene").textContent = "🎤 Your turn — next →"; advance(); }
      return;
    }

    if (t.id === "stop-scene") { stopScene(); return; }

    if (t.id === "toggle-roleplay") {
      stopScene();
      roleplay = !roleplay;
      render();
    }
  });

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  /* ---------------------------------------------------------------- init */
  drawPicker();
  render();
  Speech.renderVoiceNotice($("#notice-host"));
});
