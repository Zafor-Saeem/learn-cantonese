/* ==========================================================================
   quiz-engine.js — shared logic behind "Quick Quiz" and "Listen & Choose".

   Both games do the same thing: ask a question, show four options, check the
   answer, keep score, then show a result screen. Only the *look* of the
   question and the options differs, so each game passes those in.

   The page must contain these elements:
     #q-prompt  #q-options  #q-feedback  #q-progress
     #q-count   #q-score    #q-result    #q-final  #q-note  #q-again

   Usage (see quiz.js / listen.js):
     QuizEngine.start({
       key: "quiz",
       pool: getAllWords(),
       renderPrompt: function (word) { return "<html for the question>"; },
       renderOption: function (word) { return "<html inside one button>"; },
       onQuestion:   function (word) { }            // optional, e.g. play audio
     });
   ========================================================================== */

const QuizEngine = (function () {

  var TOTAL = 10;                 // questions per round

  var cfg = null;
  var questions = [];
  var index = 0;
  var score = 0;
  var answered = false;

  /* Build one question: the right word plus three believable wrong ones.
     Distractors come from the same topic when possible — "cat vs dog" is a
     better test than "cat vs Where is the toilet?". */
  function makeQuestion(word, pool) {
    var sameTopic = pool.filter(function (w) {
      return w.categoryId === word.categoryId && wordId(w) !== wordId(word);
    });
    var others = pool.filter(function (w) { return wordId(w) !== wordId(word); });

    var distractors = shuffle(sameTopic.length >= 3 ? sameTopic : others).slice(0, 3);

    return {
      answer: word,
      options: shuffle([word].concat(distractors))
    };
  }

  function start(options) {
    cfg = options;
    var pool = cfg.pool;

    questions = shuffle(pool)
      .slice(0, Math.min(TOTAL, pool.length))
      .map(function (w) { return makeQuestion(w, pool); });

    index = 0;
    score = 0;

    $("#q-result").style.display = "none";
    $("#q-prompt").style.display = "";
    $("#q-options").style.display = "";
    render();
  }

  function render() {
    answered = false;
    var q = questions[index];

    $("#q-count").textContent = (index + 1) + " / " + questions.length;
    $("#q-score").textContent = score;
    $("#q-progress").style.width = (index / questions.length * 100) + "%";
    $("#q-feedback").textContent = "";
    $("#q-feedback").className = "feedback";

    $("#q-prompt").innerHTML = cfg.renderPrompt(q.answer);
    $("#q-prompt").classList.remove("pop-in");
    void $("#q-prompt").offsetWidth;
    $("#q-prompt").classList.add("pop-in");

    $("#q-options").innerHTML = q.options.map(function (w, i) {
      return '<button class="option" data-i="' + i + '">' + cfg.renderOption(w) + '</button>';
    }).join("");

    if (cfg.onQuestion) cfg.onQuestion(q.answer);
  }

  function choose(optionIndex, buttonEl) {
    if (answered) return;
    answered = true;

    var q = questions[index];
    var chosen = q.options[optionIndex];
    var correct = wordId(chosen) === wordId(q.answer);

    // Mark every button: green on the right answer, red on a wrong pick.
    $$("#q-options .option").forEach(function (btn, i) {
      btn.disabled = true;
      if (wordId(q.options[i]) === wordId(q.answer)) btn.classList.add("correct");
      else if (i === optionIndex) btn.classList.add("wrong");
    });

    if (correct) {
      score++;
      $("#q-score").textContent = score;
      $("#q-feedback").textContent = "✅ Correct! " + q.answer.hanzi + " — " + q.answer.jyutping;
      $("#q-feedback").className = "feedback good";
      Progress.markLearned(wordId(q.answer));
    } else {
      $("#q-feedback").textContent =
        "❌ It was " + q.answer.hanzi + " (" + q.answer.jyutping + ") = " + q.answer.en;
      $("#q-feedback").className = "feedback bad";
      buttonEl.classList.add("shake");
    }

    Speech.say(q.answer.hanzi);

    setTimeout(function () {
      index++;
      if (index >= questions.length) finish();
      else render();
    }, correct ? 1300 : 2100);
  }

  function finish() {
    $("#q-progress").style.width = "100%";
    $("#q-prompt").style.display = "none";
    $("#q-options").style.display = "none";
    $("#q-feedback").textContent = "";

    var stars = score >= 9 ? 3 : score >= 7 ? 2 : score >= 5 ? 1 : 0;
    var isBest = Progress.saveBest(cfg.key, score);
    if (stars > 0) Progress.addStars(stars);

    var messages = {
      3: "Outstanding! 好叻！ (hou2 lek1 — very clever!)",
      2: "Great work — nearly perfect.",
      1: "Good start! Run it again to push higher.",
      0: "Every expert started here. Listen through the lesson, then retry."
    };

    $("#q-final").textContent = score + " / " + questions.length;
    $("#q-note").innerHTML =
      (stars ? "⭐".repeat(stars) + "<br>" : "") +
      messages[stars] +
      (isBest && score > 0 ? "<br><strong>🏆 New personal best!</strong>" : "");
    $("#q-result").style.display = "";

    if (score >= 7) confetti(score * 8);
  }

  /* One click handler for all four option buttons. */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("#q-options .option");
    if (btn) choose(Number(btn.getAttribute("data-i")), btn);
  });

  return { start: start };
})();
