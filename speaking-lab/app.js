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

  const data =
    typeof ANNIE_SPEAKING_QUESTIONS !== "undefined"
      ? ANNIE_SPEAKING_QUESTIONS
      : {};

  const queues = {};
  const last = {};

  let selectedPart = "1";
  let currentQuestion = null;
  let revealed = false;
  let audioGeneration = 0;
  let clip = null;
  let utterance = null;

  const synth = window.speechSynthesis;

  // ==========================================
  // QUESTION CONTROLS
  // ==========================================

  const controls = document.createElement("div");
  controls.id = "sp-listening-controls";
  controls.hidden = true;

  controls.innerHTML = `
    <div class="sp-listening-buttons">
      <button type="button"
        class="secondary sp-listen-replay"
        id="sp-listen-replay">
        ▶ Nghe câu hỏi
      </button>

      <button type="button"
        class="secondary"
        id="sp-listen-reveal"
        aria-controls="sp-topic sp-question"
        aria-expanded="false">
        Hiện câu hỏi
      </button>
    </div>

    <p id="sp-listen-status" role="status" hidden></p>
  `;

  cardEl.appendChild(controls);

  const questionActions = randomButton.parentElement;

  const listeningButtons = controls.querySelector(".sp-listening-buttons");

  // Replace random button with Skip.

  randomButton.className = "secondary sp-skip";
  randomButton.textContent = "Bỏ qua";

  randomButton.setAttribute(
    "aria-label",
    "Bỏ qua và chuyển sang câu tiếp theo",
  );

  // Manual completion button.

  const doneButton = document.createElement("button");

  doneButton.id = "sp-done";
  doneButton.type = "button";
  doneButton.className = "primary-cta";
  doneButton.textContent = "✓ Đã luyện";

  doneButton.setAttribute(
    "aria-label",
    "Đánh dấu đã luyện và chuyển sang câu tiếp theo",
  );

  questionActions.appendChild(doneButton);

  const replay = $("sp-listen-replay");
  const reveal = $("sp-listen-reveal");
  const status = $("sp-listen-status");

  // ==========================================
  // STYLES
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `
    #page-speaking-practice #sp-listening-controls[hidden],
    #page-speaking-practice #sp-topic[hidden],
    #page-speaking-practice #sp-question[hidden],
    #page-speaking-practice #sp-listen-status[hidden] {
      display: none !important;
    }

    #page-speaking-practice .sp-listening-buttons,
    #page-speaking-practice .sp-question-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 10px;
    }

    #page-speaking-practice .sp-question-actions[hidden] {
      display: none !important;
    }

    #page-speaking-practice #sp-listening-controls {
      margin-top: 16px;
    }

    #page-speaking-practice
    #sp-question[hidden] ~ #sp-listening-controls {
      margin-top: 0;
    }

    #page-speaking-practice .sp-listening-buttons .secondary,
    #page-speaking-practice .sp-question-actions .sp-skip {
      font: inherit;
      font-weight: 750;
      background: #fff;
      min-height: 42px;
      padding: 10px 14px;
      border: 1px solid var(--line);
      border-radius: 10px;
      cursor: pointer;
      color: var(--ink);
    }

    #page-speaking-practice
    .sp-listening-buttons .secondary:hover,

    #page-speaking-practice
    .sp-listening-buttons .secondary:focus-visible,

    #page-speaking-practice
    .sp-question-actions .sp-skip:hover,

    #page-speaking-practice
    .sp-question-actions .sp-skip:focus-visible {
      background: #fff;
      border-color: var(--teal);
      color: var(--teal);
    }

    #page-speaking-practice
    .sp-listening-buttons .sp-listen-replay {
      border-color: var(--teal);
      color: var(--teal);
    }

    #page-speaking-practice #sp-done {
      font: inherit;
      font-weight: 750;
      min-height: 42px;
      padding: 10px 14px;
      border-radius: 10px;
    }

    #page-speaking-practice #sp-done:disabled,
    #page-speaking-practice #sp-random:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    #page-speaking-practice #sp-listen-status {
      color: var(--muted);
      font-size: 13px;
      margin: 10px 0 0;
    }
  `;
  style.textContent += `
  #page-speaking-practice .sp-question-actions {
    justify-content: flex-end !important;
    gap: 10px !important;
  }

  #page-speaking-practice .sp-question-actions #sp-random,
  #page-speaking-practice .sp-question-actions #sp-done {
    margin: 0 !important;
    width: auto !important;
    flex: 0 0 auto !important;
  }
`;
  document.head.appendChild(style);

  // ==========================================
  // LISTENING MODE
  // ==========================================

  function isListeningPart() {
    return selectedPart === "1" || selectedPart === "3";
  }

  function setAudioStatus(message = "") {
    status.textContent = message;
    status.hidden = !message;
  }

  function syncVisibility() {
    const listening = isListeningPart() && Boolean(currentQuestion);

    controls.hidden = !listening;

    const target = listening ? listeningButtons : questionActions;

    if (randomButton.parentElement !== target) {
      target.appendChild(randomButton);
    }

    if (doneButton.parentElement !== target) {
      target.appendChild(doneButton);
    }

    questionActions.hidden = listening;

    topicEl.hidden = listening && !revealed;
    questionEl.hidden = listening && !revealed;

    reveal.setAttribute("aria-expanded", String(revealed));

    reveal.textContent = revealed ? "Ẩn câu hỏi" : "Hiện câu hỏi";

    cardEl.setAttribute("data-listening", String(listening));
  }

  // ==========================================
  // QUESTION AUDIO
  // ==========================================

  function stopQuestionAudio() {
    audioGeneration++;

    if (clip) {
      const old = clip;
      clip = null;

      old.onended = old.onerror = null;
      old.pause();
    }

    if (utterance) {
      utterance = null;
      synth?.cancel();
    }

    setAudioStatus();
  }

  function chooseVoice() {
    if (!synth) return null;

    const voices = synth
      .getVoices()
      .filter((v) => /^en(?:[-_]|$)/i.test(v.lang));

    const score = (v) => {
      const name = (v.name + " " + v.voiceURI).toLowerCase();

      let value = 0;

      if (/natural|neural|premium|enhanced/.test(name)) {
        value += 100;
      }

      if (/google|online/.test(name)) {
        value += 45;
      }

      if (/^en[-_]us$/i.test(v.lang)) {
        value += 30;
      }

      if (/^en[-_]gb$/i.test(v.lang)) {
        value += 20;
      }

      if (v.default) value += 3;

      return value;
    };

    return voices.sort((a, b) => score(b) - score(a))[0] || null;
  }

  synth?.getVoices();

  function speakQuestion(item, generation) {
    if (generation !== audioGeneration) return;

    if (!synth || !window.SpeechSynthesisUtterance) {
      setAudioStatus(
        "Trình duyệt chưa hỗ trợ giọng đọc. Bạn có thể hiện câu hỏi.",
      );

      return;
    }

    const u = new window.SpeechSynthesisUtterance(item.question);

    utterance = u;

    const voice = chooseVoice();

    if (voice) u.voice = voice;

    u.lang = voice?.lang || "en-US";
    u.rate = 0.95;
    u.pitch = 1;
    u.volume = 1;

    u.onend = () => {
      if (generation !== audioGeneration) return;

      utterance = null;

      setAudioStatus();
    };

    u.onerror = () => {
      if (generation !== audioGeneration) return;

      utterance = null;

      setAudioStatus(
        "Không phát được audio. Hãy nhấn Nghe lại hoặc Hiện câu hỏi.",
      );
    };

    try {
      synth.speak(u);
    } catch (_) {
      u.onerror();
    }
  }

  function playQuestion() {
    if (!isListeningPart() || !currentQuestion) return;

    stopQuestionAudio();

    const generation = audioGeneration;
    const item = currentQuestion;

    replay.textContent = "▶ Nghe lại";

    setAudioStatus("Đang đọc câu hỏi…");

    const url = [item.audio, item.audioUrl].find(
      (value) => typeof value === "string" && value.trim(),
    );

    if (!url || !window.Audio) {
      speakQuestion(item, generation);
      return;
    }

    try {
      const audio = new window.Audio(url);

      clip = audio;

      let fallbackUsed = false;

      const fallback = () => {
        if (fallbackUsed || generation !== audioGeneration) {
          return;
        }

        fallbackUsed = true;

        audio.onended = audio.onerror = null;
        audio.pause();

        clip = null;

        speakQuestion(item, generation);
      };

      audio.onended = () => {
        if (generation !== audioGeneration) return;

        clip = null;

        setAudioStatus();
      };

      audio.onerror = fallback;

      Promise.resolve(audio.play()).catch(fallback);
    } catch (_) {
      clip = null;

      speakQuestion(item, generation);
    }
  }

  // ==========================================
  // QUESTION RANDOMIZATION
  // ==========================================

  function validQuestions(part) {
    const list = Array.isArray(data[part]) ? data[part] : [];

    return list.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.question === "string" &&
        item.question.trim().length > 0,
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

      if (shuffled.length > 1 && shuffled[0].id === last[part]) {
        const different = shuffled.findIndex((item) => item.id !== last[part]);

        if (different > 0) {
          [shuffled[0], shuffled[different]] = [
            shuffled[different],
            shuffled[0],
          ];
        }
      }

      queues[part] = shuffled;
    }

    const question = queues[part].shift();

    last[part] = question.id;

    return question;
  }

  function syncQuestionControls() {
    randomButton.disabled = !currentQuestion;
    doneButton.disabled = !currentQuestion;

    if (lockNote) lockNote.hidden = true;
  }

  // ==========================================
  // SPEAKING PROGRESS
  // ==========================================

  const PROGRESS_KEY = "annie-ielts-speaking-progress-v1";

  const parts = ["1", "2", "3"];

  const practiced = Object.fromEntries(parts.map((part) => [part, new Set()]));

  // Load saved progress.

  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");

    for (const part of parts) {
      if (Array.isArray(saved?.[part])) {
        practiced[part] = new Set(
          saved[part].filter((id) => typeof id === "string"),
        );
      }
    }
  } catch (_) {}

  function saveSpeakingProgress() {
    try {
      localStorage.setItem(
        PROGRESS_KEY,

        JSON.stringify(
          Object.fromEntries(parts.map((part) => [part, [...practiced[part]]])),
        ),
      );
    } catch (_) {}
  }

  // Display progress under each Part.

  const progressBadges = {};

  for (const button of buttons) {
    const badge = document.createElement("span");

    badge.className = "sp-progress-count";

    button.appendChild(badge);

    progressBadges[button.dataset.spPart] = badge;
  }

  // Reset progress button.

  const resetProgress = document.createElement("button");

  resetProgress.type = "button";
  resetProgress.className = "sp-progress-reset";
  resetProgress.textContent = "Đặt lại tiến độ";

  countEl.hidden = true;

  countEl.after(resetProgress);

  style.textContent += `
    #page-speaking-practice #sp-count[hidden] {
      display: none !important;
    }

    #page-speaking-practice .sp-progress-count {
      display: block;
      margin-top: 5px;
      font-size: 12px;
      line-height: 1.3;
      font-weight: 600;
      color: inherit;
      opacity: 0.8;
    }

    #page-speaking-practice .sp-progress-reset {
      appearance: none;
      border: 0;
      background: transparent;
      color: var(--muted);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      text-decoration: underline;
      text-underline-offset: 3px;
      padding: 6px 0;
    }

    #page-speaking-practice .sp-progress-reset:hover {
      color: var(--teal);
      background: transparent;
    }
  `;

  function renderSpeakingProgress() {
    for (const part of parts) {
      const ids = new Set(validQuestions(part).map((q) => q.id));

      const completed = [...ids].filter((id) => practiced[part].has(id)).length;

      if (progressBadges[part]) {
        progressBadges[part].textContent =
          completed + "/" + ids.size + " đã luyện";
      }
    }
  }

  // Only called when clicking "Đã luyện".

  function markCurrentSpeakingQuestion() {
    const part = cardEl.dataset.part;
    const id = currentQuestion?.id;

    if (!id || !practiced[part] || practiced[part].has(id)) {
      return;
    }

    practiced[part].add(id);

    saveSpeakingProgress();
    renderSpeakingProgress();
  }

  resetProgress.addEventListener("click", () => {
    if (!window.confirm("Bạn muốn đặt lại tiến độ của cả 3 Part?")) {
      return;
    }

    for (const part of parts) {
      practiced[part].clear();
    }

    saveSpeakingProgress();
    renderSpeakingProgress();
  });

  renderSpeakingProgress();

  // ==========================================
  // RENDER QUESTION
  // ==========================================

  function renderQuestion(autoPlay = false) {
    stopQuestionAudio();

    const list = validQuestions(selectedPart);
    const item = nextQuestion(selectedPart);

    currentQuestion = item;

    revealed = false;

    replay.textContent = "▶ Nghe câu hỏi";

    countEl.textContent =
      list.length + (selectedPart === "2" ? " cue cards" : " câu hỏi");

    cardEl.dataset.part = selectedPart;

    cueList.replaceChildren();

    followUp.textContent = "";
    followUp.hidden = true;
    cuesEl.hidden = true;

    syncVisibility();

    if (!item) {
      topicEl.textContent = "";

      questionEl.textContent = "Chưa có câu hỏi cho Part này.";

      syncQuestionControls();

      return;
    }

    topicEl.textContent = item.topic || "IELTS Speaking";

    questionEl.textContent = item.question;

    if (selectedPart === "2") {
      cuesEl.hidden = false;

      for (const point of Array.isArray(item.points) ? item.points : []) {
        const li = document.createElement("li");

        li.textContent = point;

        cueList.appendChild(li);
      }

      followUp.textContent = item.followUp
        ? "And explain: " + item.followUp
        : "";

      followUp.hidden = !item.followUp;
    }

    syncQuestionControls();

    if (autoPlay && isListeningPart()) {
      playQuestion();
    }
  }

  // ==========================================
  // PART SELECTION
  // ==========================================

  function selectPart(part, autoPlay = true) {
    if (!["1", "2", "3"].includes(part)) return;

    selectedPart = part;

    for (const button of buttons) {
      const active = button.dataset.spPart === selectedPart;

      button.classList.toggle("active", active);

      button.setAttribute("aria-pressed", String(active));
    }

    renderQuestion(autoPlay);
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.spPart !== selectedPart) {
        selectPart(button.dataset.spPart);
      }
    });
  });

  // Skip: move to next question without counting.

  randomButton.addEventListener("click", () => {
    if (currentQuestion) {
      renderQuestion(true);
    }
  });

  // Done: mark completed and move to next question.

  doneButton.addEventListener("click", () => {
    if (!currentQuestion) return;

    markCurrentSpeakingQuestion();

    renderQuestion(true);
  });

  // Replay current question.

  replay.addEventListener("click", playQuestion);

  // Show or hide current question.

  reveal.addEventListener("click", () => {
    if (!currentQuestion || !isListeningPart()) return;

    revealed = !revealed;

    syncVisibility();
  });

  // Stop question audio when leaving Speaking Lab.

  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(() => {
      if (root.hidden) {
        stopQuestionAudio();
      }
    }).observe(root, {
      attributes: true,
      attributeFilter: ["hidden"],
    });
  }

  window.addEventListener("pagehide", stopQuestionAudio);

  if (
    !validQuestions("1").length &&
    typeof ANNIE_SPEAKING_QUESTIONS === "undefined"
  ) {
    console.warn("[Speaking Practice] Could not load the question bank.");
  }

  selectPart("1", false);

  syncQuestionControls();
})();

(function () {
  const transcript = document.getElementById("speaking-transcript");
  const playback = document.getElementById("speaking-playback");
  const start = document.getElementById("speaking-start");
  const clear = document.getElementById("speaking-clear");

  if (!transcript || !playback || !start || !clear) return;
  if (document.getElementById("speaking-ai")) return;

  const aiButton = document.createElement("button");

  aiButton.id = "speaking-ai";
  aiButton.type = "button";
  aiButton.className = "primary-cta";
  aiButton.textContent = "Sửa bài nói bằng AI ↗";
  aiButton.style.display = "none";

  clear.after(aiButton);

  function getTranscript() {
    const text = transcript.textContent.trim();

    if (!text || text.startsWith("Nội dung bạn nói sẽ xuất hiện tại đây")) {
      return "";
    }

    return text;
  }

  function updateAIButton() {
    const hasRecording = !playback.hidden;
    const hasTranscript = Boolean(getTranscript());
    const isRecording = start.disabled;

    aiButton.style.display =
      hasRecording && hasTranscript && !isRecording ? "inline-flex" : "none";
  }

  aiButton.addEventListener("click", () => {
    const text = getTranscript();

    if (!text || start.disabled || playback.hidden) return;

    const prompt = `Sửa bài nói IELTS Speaking sau thành câu trả lời ở mức Band 9.0.

Yêu cầu:
- Sử dụng ngôn ngữ tự nhiên, phù hợp với IELTS Speaking.
- Sửa lỗi ngữ pháp và cách dùng từ.
- Giữ nguyên ý chính của người nói.
- Tránh sử dụng từ vựng quá cầu kỳ hoặc mang tính văn viết.
- Chỉ trả lại câu trả lời mẫu đã chỉnh sửa.

Bài nói gốc:
${text}`;

    const url = "https://chatgpt.com/?q=" + encodeURIComponent(prompt);

    // Copy prompt as a backup.
    navigator.clipboard?.writeText(prompt).catch(() => {});

    window.open(url, "_blank", "noopener,noreferrer");
  });

  const observer = new MutationObserver(updateAIButton);

  observer.observe(transcript, {
    childList: true,
    characterData: true,
    subtree: true,
  });

  observer.observe(playback, {
    attributes: true,
    attributeFilter: ["hidden"],
  });

  observer.observe(start, {
    attributes: true,
    attributeFilter: ["disabled"],
  });

  updateAIButton();
})();
