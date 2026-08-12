/* ==========================================================================
   patterns.js — the pattern lab.

   Pick a frame (我想___), tap a slot word, and the big card at the top rebuilds
   itself into a complete sentence with Jyutping and audio. Ten frames × six
   slots is sixty sentences you can produce from memory, which is a much
   better return than sixty memorised phrases.

   The "roll" button at the bottom picks a frame and slot at random — a small
   self-test where you say the sentence before hearing it.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var current = PATTERNS[0];
  var chosen = current.slots[0];

  /* -------------------------------------------------------------- picker */

  function drawPicker() {
    $("#pattern-picker").innerHTML = PATTERNS.map(function (p) {
      return '<button class="chip' + (p.id === current.id ? " active" : "") +
             '" data-pattern="' + p.id + '"><span class="hanzi">' + p.frame + '</span></button>';
    }).join("");
  }

  /* ----------------------------------------------------------- assembling */

  /** Put the chosen word into the frame's blank. */
  function build(pattern, slot) {
    return {
      hanzi: pattern.frame.replace("___", slot.hanzi),
      jyutping: pattern.jyutping.replace("___", slot.jyutping),
      en: pattern.en.replace("___", slot.en)
    };
  }

  function render() {
    var made = build(current, chosen);

    $("#pattern-lab").innerHTML =
      '<div class="card lab c-' + current.color + '">' +

        '<div class="lab-frame">' +
          '<span class="lab-label">The frame</span>' +
          '<span class="hanzi lab-frame-hanzi">' + current.frame + '</span>' +
          '<span class="lab-frame-en">' + current.en + '</span>' +
        '</div>' +

        '<div class="lab-output">' +
          '<div class="lab-hanzi hanzi">' + made.hanzi + '</div>' +
          '<div class="lab-jyut">' + made.jyutping + '</div>' +
          '<div class="lab-en">' + made.en + '</div>' +
          '<div class="lab-actions">' +
            '<button class="btn btn-teal" data-say="' + made.hanzi + '">🔊 Hear it</button>' +
            '<button class="btn btn-ghost" data-slow="' + made.hanzi + '">🐢 Slowly</button>' +
          '</div>' +
        '</div>' +

        '<div class="lab-slots">' +
          '<span class="lab-label">Swap the word</span>' +
          '<div class="slot-row">' +
            current.slots.map(function (s, i) {
              return '<button class="slot' + (s.hanzi === chosen.hanzi ? " on" : "") +
                     '" data-slot="' + i + '">' +
                       '<span class="hanzi">' + s.hanzi + '</span>' +
                       '<span class="slot-jyut">' + s.jyutping + '</span>' +
                       '<span class="slot-en">' + s.en + '</span>' +
                     '</button>';
            }).join("") +
          '</div>' +
        '</div>' +

        '<p class="lab-note">💡 ' + current.note + '</p>' +
      '</div>';
  }

  /* ---------------------------------------------------------------- roll */

  function roll() {
    var p = pick(PATTERNS);
    var s = pick(p.slots);
    var made = build(p, s);

    $("#roll-out").innerHTML =
      '<div class="roll-card pop-in">' +
        '<div class="roll-en">' + made.en + '</div>' +
        '<details class="roll-answer">' +
          '<summary>Say it out loud, then tap to check</summary>' +
          '<div class="roll-hanzi hanzi">' + made.hanzi + '</div>' +
          '<div class="roll-jyut">' + made.jyutping + '</div>' +
          '<button class="btn btn-teal btn-sm" data-say="' + made.hanzi + '">🔊 Hear it</button>' +
        '</details>' +
      '</div>';

    Progress.touch();
  }

  /* -------------------------------------------------------------- events */

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-pattern], [data-slot], [data-say], [data-slow]");
    if (!t) return;

    if (t.hasAttribute("data-say"))  { Speech.say(t.getAttribute("data-say"), t); Progress.touch(); return; }
    if (t.hasAttribute("data-slow")) { Speech.saySlow(t.getAttribute("data-slow"), t); return; }

    if (t.hasAttribute("data-pattern")) {
      current = PATTERNS.find(function (p) { return p.id === t.getAttribute("data-pattern"); });
      chosen = current.slots[0];
      drawPicker();
      render();
      return;
    }

    if (t.hasAttribute("data-slot")) {
      chosen = current.slots[Number(t.getAttribute("data-slot"))];
      render();
      // Saying it immediately is the whole point — hear every swap.
      Speech.say(build(current, chosen).hanzi);
    }
  });

  $("#roll").addEventListener("click", roll);

  /* ---------------------------------------------------------------- init */
  drawPicker();
  render();
  Speech.renderVoiceNotice($("#notice-host"));
});
