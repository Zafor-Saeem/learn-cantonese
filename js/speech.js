/* ==========================================================================
   speech.js — says Cantonese words out loud.

   Uses the browser's built-in Web Speech API (speechSynthesis). No audio files
   and no internet needed. We ask the browser for a Cantonese (zh-HK) voice;
   if the device doesn't have one we fall back to another Chinese voice and
   warn the learner that the accent may be off.

   Usage anywhere on the site:
     Speech.say("你好");
     Speech.say("你好", buttonElement);   // also animates the button
   ========================================================================== */

const Speech = (function () {
  var voices = [];
  var chosenVoice = null;
  var supported = typeof window.speechSynthesis !== "undefined";

  /* Voices load asynchronously in most browsers, so we refresh our list
     whenever the browser tells us it changed. */
  function loadVoices() {
    if (!supported) return;
    voices = window.speechSynthesis.getVoices() || [];
    chosenVoice = pickVoice();
  }

  /* Prefer Hong Kong Cantonese, then Taiwan/Mainland Mandarin as a rough
     fallback, then anything Chinese at all. */
  function pickVoice() {
    var order = ["zh-hk", "yue", "zh-tw", "zh-cn", "zh"];
    for (var i = 0; i < order.length; i++) {
      var tag = order[i];
      var match = voices.find(function (v) {
        return (v.lang || "").toLowerCase().replace("_", "-").indexOf(tag) === 0;
      });
      if (match) return match;
    }
    return null;
  }

  if (supported) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  /**
   * Speak some Cantonese text.
   * @param {string}  text    the hanzi to read out
   * @param {Element} [btn]   optional button to pulse while speaking
   * @param {number}  [rate]  0.5 = slow, 1 = normal. Defaults to 0.85 (learner speed)
   */
  function say(text, btn, rate) {
    if (!supported || !text) return;

    // Stop anything already talking so rapid clicks don't queue up.
    window.speechSynthesis.cancel();

    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = chosenVoice ? chosenVoice.lang : "zh-HK";
    if (chosenVoice) utter.voice = chosenVoice;
    utter.rate = typeof rate === "number" ? rate : 0.85;
    utter.pitch = 1;

    if (btn && btn.classList) {
      btn.classList.add("speaking");
      var stop = function () { btn.classList.remove("speaking"); };
      utter.onend = stop;
      utter.onerror = stop;
      // Safety net: some browsers never fire onend for short strings.
      setTimeout(stop, 4000);
    }

    window.speechSynthesis.speak(utter);
  }

  /** Say it again, slowly — handy for tricky tones. */
  function saySlow(text, btn) {
    say(text, btn, 0.55);
  }

  /** True when the device actually has a Cantonese voice installed. */
  function hasCantoneseVoice() {
    if (!chosenVoice) return false;
    var lang = (chosenVoice.lang || "").toLowerCase().replace("_", "-");
    return lang.indexOf("zh-hk") === 0 || lang.indexOf("yue") === 0;
  }

  /**
   * Drop a friendly warning at the top of a page when we can't do proper
   * Cantonese audio, so learners aren't confused by a Mandarin accent.
   * @param {Element} host element to put the notice inside
   */
  function renderVoiceNotice(host) {
    if (!host) return;

    // Voices may still be loading on first paint — check again shortly.
    setTimeout(function () {
      var msg = "";
      if (!supported) {
        msg = "🔇 This browser can't do text-to-speech. Try Chrome, Edge or Safari to hear the words.";
      } else if (!hasCantoneseVoice()) {
        msg = "🔈 No Cantonese (zh-HK) voice found on this device, so audio may sound like Mandarin. " +
              "On Mac: System Settings → Accessibility → Spoken Content → System Voice → Manage Voices → add Chinese (Hong Kong). " +
              "On Windows: Settings → Time & Language → Speech → Add voices.";
      }
      if (msg) {
        var box = document.createElement("div");
        box.className = "notice";
        box.textContent = msg;
        host.prepend(box);
      }
    }, 900);
  }

  return {
    say: say,
    saySlow: saySlow,
    supported: supported,
    hasCantoneseVoice: hasCantoneseVoice,
    renderVoiceNotice: renderVoiceNotice
  };
})();
