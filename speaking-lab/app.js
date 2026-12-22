(function () {
  "use strict";

  const root = document.getElementById("page-speaking-practice");
  if (!root) return;

  const $ = (id) => root.querySelector("#" + id);
  const buttons = [...root.querySelectorAll("[data-sp-part]")];
  const randomButton = $("sp-random");
  const questionEl = $("sp-question");
  const topicEl = $("sp-topic");
  const cardEl = $("sp-question-card");
  const cuesEl = $("sp-cues");
  const cueList = $("sp-cue-list");
  const followUp = $("sp-follow-up");
  const countEl = $("sp-count");
  const lockNote = $("sp-lock-note");
  const recorderStart = $("speaking-start");
  const data = typeof ANNIE_SPEAKING_QUESTIONS !== "undefined" ? ANNIE_SPEAKING_QUESTIONS : {};

  // A separate shuffled queue per part. Each question is used once per round.
  const queues = {};
  const last = {};
  let selectedPart = "1";
  let locked = false;

  function validQuestions(part) {
    const list = Array.isArray(data[part]) ? data[part] : [];
    return list.filter((item) =>
      item && typeof item.id === "string" &&
      typeof item.question === "string" &&
      item.question.trim().length > 0
    );
  }

  function shuffle(items) {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  function nextQuestion(part) {
    const list = validQuestions(part);
    if (!list.length) return null;

    if (!queues[part] || queues[part].length === 0) {
      const shuffled = shuffle([...list]);
      // Also avoid an immediate repeat when a new round starts.
      if (shuffled.length > 1 && shuffled[0].id === last[part]) {
        const different = shuffled.findIndex((item) => item.id !== last[part]);
        if (different > 0) {
          [shuffled[0], shuffled[different]] = [shuffled[different], shuffled[0]];
        }
      }
      queues[part] = shuffled;
    }

    const question = queues[part].shift();
    last[part] = question.id;
    return question;
  }

  function syncLock() {
    locked = Boolean(recorderStart?.disabled);
    for (const button of buttons) button.disabled = locked;
    randomButton.disabled = locked || validQuestions(selectedPart).length === 0;
    lockNote.hidden = !locked;
  }

  function renderQuestion() {
    const list = validQuestions(selectedPart);
    const item = nextQuestion(selectedPart);

    countEl.textContent = list.length + (selectedPart === "2" ? " cue cards" : " câu hỏi");
    cardEl.dataset.part = selectedPart;

    if (!item) {
      topicEl.textContent = "";
      questionEl.textContent = "Chưa có câu hỏi cho Part này.";
      cuesEl.hidden = true;
      followUp.textContent = "";
      cueList.replaceChildren();
      syncLock();
      return;
    }

    topicEl.textContent = item.topic || "IELTS Speaking";
    questionEl.textContent = item.question;

    // Part 2 displays a complete cue card. Parts 1 and 3 show one question.
    cueList.replaceChildren();
    cuesEl.hidden = selectedPart !== "2";

    if (selectedPart === "2") {
      for (const point of Array.isArray(item.points) ? item.points : []) {
        const li = document.createElement("li");
        li.textContent = point;
        cueList.appendChild(li);
      }
      followUp.textContent = item.followUp ? "And explain: " + item.followUp : "";
      followUp.hidden = !item.followUp;
    } else {
      followUp.textContent = "";
      followUp.hidden = true;
    }

    syncLock();
  }

  function selectPart(part) {
    if (locked || !["1", "2", "3"].includes(part)) return;
    selectedPart = part;
    for (const button of buttons) {
      const active = button.dataset.spPart === selectedPart;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    }
    renderQuestion();
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.spPart !== selectedPart) {
        selectPart(button.dataset.spPart);
      }
    });
  });

  randomButton.addEventListener("click", () => {
    if (!locked) renderQuestion();
  });

  // Do not allow the question to change while starting/recording an answer.
  if (recorderStart && typeof MutationObserver !== "undefined") {
    new MutationObserver(syncLock).observe(recorderStart, {
      attributes: true,
      attributeFilter: ["disabled"],
    });
  }

  const initialItem = validQuestions("1")[0];
  if (!initialItem && typeof ANNIE_SPEAKING_QUESTIONS === "undefined") {
    console.warn("[Speaking Practice] Could not load the question bank.");
  }
  selectPart("1");
  syncLock();
})();
