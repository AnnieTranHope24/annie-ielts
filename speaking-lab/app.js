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

  const histories = { 1: [], 2: [], 3: [] };
  const positions = { 1: -1, 2: -1, 3: -1 };

  let selectedPart = "1";
  let currentQuestion = null;
  let revealed = false;
  let audioGeneration = 0;
  let clip = null;

  // ==========================================
  // QUESTION CONTROLS
  // ==========================================

  const icons = {
    volume:
      '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff:
      '<path d="m3 3 18 18M10.6 5.1A12 12 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3 3.7M6.5 6.5C3.7 8.4 2 12 2 12s3.6 7 10 7a10 10 0 0 0 5.5-1.7"/><path d="M10 10a3 3 0 0 0 4 4"/>',
    left: '<path d="m12 19-7-7 7-7M5 12h14"/>',
    skip: '<path d="m5 5 10 7-10 7V5Zm14 0v14"/>',
    right: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  };

  function setIconControl(button, icon, label) {
    button.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round"
        aria-hidden="true" focusable="false">
        ${icons[icon]}
      </svg>
    `;

    button.title = label;
    button.setAttribute("aria-label", label);
    button.classList.add("sp-icon-button");
  }

  const controls = document.createElement("div");

  controls.id = "sp-listening-controls";
  controls.hidden = true;

  controls.innerHTML = `
    <div class="sp-listening-buttons">
      <button type="button" class="secondary sp-listen-replay"
        id="sp-listen-replay"></button>

      <button type="button" class="secondary"
        id="sp-listen-reveal"
        aria-controls="sp-topic sp-question"
        aria-expanded="false"></button>
    </div>

    <p id="sp-listen-status" role="status" hidden></p>
  `;

  cardEl.appendChild(controls);

  const questionActions = randomButton.parentElement;

  const listeningButtons = controls.querySelector(".sp-listening-buttons");

  const previousButton = document.createElement("button");

  previousButton.id = "sp-previous";
  previousButton.type = "button";
  previousButton.className = "secondary";

  setIconControl(previousButton, "left", "Câu trước");

  randomButton.className = "secondary sp-skip";

  setIconControl(randomButton, "skip", "Bỏ qua — không tính tiến độ");

  const doneButton = document.createElement("button");

  doneButton.id = "sp-done";
  doneButton.type = "button";
  doneButton.className = "primary-cta";

  setIconControl(doneButton, "right", "Câu sau — đánh dấu đã luyện");

  randomButton.before(previousButton);
  questionActions.appendChild(doneButton);

  const replay = $("sp-listen-replay");
  const reveal = $("sp-listen-reveal");
  const status = $("sp-listen-status");

  setIconControl(replay, "volume", "Nghe câu hỏi");
  setIconControl(reveal, "eye", "Hiện câu hỏi");

  // ==========================================
  // STYLES
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `
    #page-speaking-practice #sp-listening-controls[hidden],
    #page-speaking-practice #sp-topic[hidden],
    #page-speaking-practice #sp-question[hidden],
    #page-speaking-practice #sp-listen-status[hidden],
    #page-speaking-practice .sp-question-actions[hidden] {
      display: none !important;
    }

    #page-speaking-practice .sp-listening-buttons,
    #page-speaking-practice .sp-question-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      justify-content: flex-end !important;
      gap: 10px !important;
    }

    #page-speaking-practice #sp-listening-controls {
      margin-top: 16px;
    }

    #page-speaking-practice #sp-question[hidden] ~ #sp-listening-controls {
      margin-top: 0;
    }

    #page-speaking-practice .sp-listening-buttons .sp-icon-button,
    #page-speaking-practice .sp-question-actions .sp-icon-button {
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      width: 44px !important;
      height: 44px;
      min-width: 44px;
      min-height: 44px;
      flex: 0 0 44px !important;
      margin: 0 !important;
      padding: 0 !important;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: #fff;
      color: var(--ink);
      font: inherit;
      cursor: pointer;
    }

    #page-speaking-practice .sp-icon-button svg {
      display: block;
      width: 23px;
      height: 23px;
      flex-shrink: 0;
      pointer-events: none;
    }

    #page-speaking-practice .sp-icon-button:not(:disabled):hover,
    #page-speaking-practice .sp-icon-button:focus-visible {
      background: #fff;
      color: var(--teal);
      border-color: var(--teal);
    }

    #page-speaking-practice #sp-done.sp-icon-button,
    #page-speaking-practice #sp-done.sp-icon-button:hover,
    #page-speaking-practice #sp-done.sp-icon-button:focus-visible {
      background: var(--teal);
      border-color: var(--teal);
      color: #fff;
    }

    #page-speaking-practice .sp-icon-button:disabled {
      opacity: .38;
      cursor: not-allowed;
    }

    #page-speaking-practice #sp-listen-status {
      color: var(--muted);
      font-size: 13px;
      margin: 10px 0 0;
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

    if (previousButton.parentElement !== target) {
      target.appendChild(previousButton);
    }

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

    setIconControl(
      reveal,
      revealed ? "eyeOff" : "eye",
      revealed ? "Ẩn câu hỏi" : "Hiện câu hỏi",
    );

    cardEl.setAttribute("data-listening", String(listening));
  }

  // ==========================================
  // QUESTION AUDIO
  // ==========================================

  // ==========================================
  // QUESTION AUDIO
  // ==========================================

  let questionAudioContext = null;
  let questionAudioRequest = null;
  let questionAudioNodes = [];
  let questionVolumeObserver = null;
  let questionAudioPlaying = false;

  function setQuestionAudioPlaying(active) {
    if (questionAudioPlaying === active) return;

    questionAudioPlaying = active;

    root.dispatchEvent(
      new CustomEvent("sp-question-audio-state", {
        detail: { playing: active },
      }),
    );
  }

  const IOS_RECORDING_QUESTION_GAIN = 2.5;

  const isIOS =
    /iPad|iPhone|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  const recordingStopButton = $("speaking-stop");

  function disconnectQuestionAudioNodes() {
    questionVolumeObserver?.disconnect();
    questionVolumeObserver = null;

    for (const node of questionAudioNodes) {
      try {
        node.disconnect();
      } catch (_) {}
    }

    questionAudioNodes = [];
  }

  function connectQuestionAudio(source, context) {
    const recordingActive =
      recordingStopButton && !recordingStopButton.disabled;

    // Giữ âm lượng bình thường nếu không ghi âm trên iOS
    if (!isIOS || !recordingActive) {
      source.connect(context.destination);
      return;
    }

    // Tăng âm lượng câu hỏi khi đang ghi âm trên iOS
    const boost = context.createGain();
    boost.gain.value = IOS_RECORDING_QUESTION_GAIN;

    // Hạn chế méo tiếng khi tăng âm lượng
    const compressor = context.createDynamicsCompressor();

    compressor.threshold.value = -10;
    compressor.knee.value = 10;
    compressor.ratio.value = 8;
    compressor.attack.value = 0.003;
    compressor.release.value = 0.12;

    questionAudioNodes = [boost, compressor];

    source.connect(boost);
    boost.connect(compressor);
    compressor.connect(context.destination);

    // Trở về âm lượng bình thường khi hoàn thành ghi âm
    questionVolumeObserver = new MutationObserver(() => {
      if (clip !== source || !recordingStopButton.disabled) {
        return;
      }

      source.disconnect();
      disconnectQuestionAudioNodes();
      source.connect(context.destination);
    });

    questionVolumeObserver.observe(recordingStopButton, {
      attributes: true,
      attributeFilter: ["disabled"],
    });
  }

  function stopQuestionAudio() {
    audioGeneration++;

    if (questionAudioRequest) {
      questionAudioRequest.abort();
      questionAudioRequest = null;
    }

    const old = clip;
    clip = null;

    if (old) {
      old.onended = null;

      try {
        old.stop();
      } catch (_) {}

      try {
        old.disconnect();
      } catch (_) {}
    }

    disconnectQuestionAudioNodes();
    setQuestionAudioPlaying(false);
    setAudioStatus();
  }

  root.addEventListener("sp-stop-question-audio", stopQuestionAudio);

  async function playQuestion() {
    if (!isListeningPart() || !currentQuestion) return;

    stopQuestionAudio();

    const generation = audioGeneration;
    const item = currentQuestion;

    setIconControl(replay, "volume", "Nghe lại câu hỏi");

    const AudioContext = window.AudioContext || window.webkitAudioContext;

    if (!AudioContext || !item.id) {
      setAudioStatus("Không có audio cho câu hỏi này.");
      return;
    }

    const url = "./speaking-lab/audio/" + encodeURIComponent(item.id) + ".mp3";

    const controller = new AbortController();

    questionAudioRequest = controller;

    setAudioStatus("Đang tải audio…");

    try {
      if (!questionAudioContext || questionAudioContext.state === "closed") {
        questionAudioContext = new AudioContext();
      }

      const context = questionAudioContext;

      if (context.state !== "running") {
        await context.resume();
      }

      if (generation !== audioGeneration) return;

      const response = await fetch(url, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Không tải được " + url);
      }

      const bytes = await response.arrayBuffer();

      if (generation !== audioGeneration) return;

      const buffer = await context.decodeAudioData(bytes);

      if (generation !== audioGeneration) return;

      if (context.state !== "running") {
        await context.resume();
      }

      if (generation !== audioGeneration) return;

      questionAudioRequest = null;

      const source = context.createBufferSource();

      clip = source;

      source.buffer = buffer;

      connectQuestionAudio(source, context);

      source.onended = () => {
        if (generation !== audioGeneration || clip !== source) {
          return;
        }

        clip = null;

        source.disconnect();

        disconnectQuestionAudioNodes();

        setQuestionAudioPlaying(false);

        setAudioStatus();
      };

      setQuestionAudioPlaying(true);

      source.start(0);

      setAudioStatus("Đang đọc câu hỏi…");
    } catch (error) {
      if (generation !== audioGeneration) return;

      stopQuestionAudio();

      console.warn("[Speaking Lab] Question audio:", error);

      setAudioStatus(
        "Không phát được audio. Hãy nhấn Nghe lại hoặc Hiện câu hỏi.",
      );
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

  function historyQuestion(part, direction) {
    const history = histories[part];

    let position = positions[part];

    if (direction === "previous") {
      if (position > 0) position--;

      positions[part] = position;

      return history[position] || null;
    }

    if (direction === "current" && position >= 0) {
      return history[position] || null;
    }

    if (position + 1 < history.length) {
      positions[part] = position + 1;

      return history[position + 1];
    }

    const item = nextQuestion(part);

    if (item) {
      history.push(item);

      positions[part] = history.length - 1;
    }

    return item;
  }

  function syncQuestionControls() {
    previousButton.disabled = !currentQuestion || positions[selectedPart] <= 0;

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

  const progressBadges = {};

  for (const button of buttons) {
    const badge = document.createElement("span");

    badge.className = "sp-progress-count";

    button.appendChild(badge);

    progressBadges[button.dataset.spPart] = badge;
  }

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
    if (
      !window.confirm("Bạn muốn đặt lại tiến độ của Part " + selectedPart + "?")
    ) {
      return;
    }

    practiced[selectedPart].clear();

    saveSpeakingProgress();
    renderSpeakingProgress();
  });

  renderSpeakingProgress();

  // ==========================================
  // RENDER QUESTION
  // ==========================================
  function publishCurrentQuestion() {
    const item = currentQuestion;

    const detail = item
      ? {
          id: item.id,
          part: selectedPart,
          question: item.question,

          points:
            selectedPart === "2" && Array.isArray(item.points)
              ? [...item.points]
              : [],

          followUp: selectedPart === "2" ? item.followUp || "" : "",

          visible: selectedPart === "2" || revealed,
        }
      : null;

    root.dispatchEvent(
      new CustomEvent("sp-current-question", {
        detail,
      }),
    );
  }
  function renderQuestion(autoPlay = false, direction = "next") {
    stopQuestionAudio();

    const list = validQuestions(selectedPart);

    const item = historyQuestion(selectedPart, direction);

    currentQuestion = item;
    revealed = false;

    publishCurrentQuestion();

    setIconControl(replay, "volume", "Nghe câu hỏi");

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

  function selectPart(part, autoPlay = false) {
    if (!["1", "2", "3"].includes(part)) return;

    selectedPart = part;

    for (const button of buttons) {
      const active = button.dataset.spPart === selectedPart;

      button.classList.toggle("active", active);

      button.setAttribute("aria-pressed", String(active));
    }

    renderQuestion(autoPlay, "current");
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.spPart !== selectedPart) {
        selectPart(button.dataset.spPart);
      }
    });
  });

  previousButton.addEventListener("click", () => {
    if (!currentQuestion || previousButton.disabled) {
      return;
    }

    renderQuestion(true, "previous");
  });

  randomButton.addEventListener("click", () => {
    if (currentQuestion) {
      renderQuestion(true);
    }
  });

  doneButton.addEventListener("click", () => {
    if (!currentQuestion) return;

    markCurrentSpeakingQuestion();

    renderQuestion(true);
  });

  replay.addEventListener("click", playQuestion);

  reveal.addEventListener("click", () => {
    if (!currentQuestion || !isListeningPart()) {
      return;
    }

    revealed = !revealed;

    syncVisibility();

    publishCurrentQuestion();
  });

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

  // ==========================================
  // CẦN LUYỆN LẠI — BOOKMARK & REVIEW MODE
  // ==========================================

  const REVIEW_KEY = "annie-ielts-speaking-review-v1";

  const savedReview = Object.fromEntries(
    parts.map((part) => [part, new Set()]),
  );

  const reviewSessions = Object.fromEntries(
    parts.map((part) => [part, { history: [], index: -1 }]),
  );

  let reviewOnly = false;

  try {
    const saved = JSON.parse(localStorage.getItem(REVIEW_KEY) || "{}");

    for (const part of parts) {
      if (Array.isArray(saved?.[part])) {
        savedReview[part] = new Set(
          saved[part].filter((id) => typeof id === "string"),
        );
      }
    }
  } catch (_) {}

  function saveReviewQuestions() {
    try {
      localStorage.setItem(
        REVIEW_KEY,
        JSON.stringify(
          Object.fromEntries(
            parts.map((part) => [part, [...savedReview[part]]]),
          ),
        ),
      );
    } catch (_) {}
  }

  function reviewQuestions(part) {
    return validQuestions(part).filter((item) =>
      savedReview[part].has(item.id),
    );
  }

  icons.bookmark = '<path d="M6 4h12v16l-6-4-6 4V4Z"/>';

  const bookmarkButton = document.createElement("button");

  bookmarkButton.id = "sp-bookmark";
  bookmarkButton.type = "button";
  bookmarkButton.className = "secondary";

  setIconControl(bookmarkButton, "bookmark", "Cần luyện lại");

  const reviewRow = document.createElement("div");

  reviewRow.className = "sp-review-row";

  const reviewFilter = document.createElement("button");

  reviewFilter.id = "sp-review-filter";
  reviewFilter.type = "button";
  reviewFilter.className = "secondary";

  reviewFilter.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
    'aria-hidden="true" focusable="false">' +
    icons.bookmark +
    "</svg>";

  const reviewLabel = document.createElement("span");

  reviewFilter.appendChild(reviewLabel);
  reviewRow.appendChild(reviewFilter);

  cardEl.before(reviewRow);

  style.textContent += `
    #page-speaking-practice .sp-review-row {
      display: flex;
      justify-content: flex-end;
      margin: 12px 0;
    }

    #page-speaking-practice #sp-review-filter {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 40px;
      padding: 8px 12px;
      margin: 0;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: #fff;
      color: var(--ink);
      font: inherit;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }

    #page-speaking-practice #sp-review-filter svg {
      width: 18px;
      height: 18px;
      color: var(--teal);
      flex-shrink: 0;
      pointer-events: none;
    }

    #page-speaking-practice #sp-review-filter:hover,
    #page-speaking-practice #sp-bookmark:hover:not(:disabled) {
      border-color: var(--teal);
    }

    #page-speaking-practice #sp-review-filter[aria-pressed="true"],
    #page-speaking-practice #sp-bookmark[aria-pressed="true"] {
      background: var(--teal);
      border-color: var(--teal);
      color: #fff;
    }

    #page-speaking-practice #sp-review-filter[aria-pressed="true"] svg {
      color: #fff;
    }
  `;

  function updateReviewUI() {
    const marked = Boolean(
      currentQuestion && savedReview[selectedPart].has(currentQuestion.id),
    );

    bookmarkButton.disabled = !currentQuestion;

    bookmarkButton.setAttribute("aria-pressed", String(marked));

    bookmarkButton.title = marked
      ? "Bỏ đánh dấu cần luyện lại"
      : "Đánh dấu cần luyện lại";

    bookmarkButton.setAttribute("aria-label", bookmarkButton.title);

    reviewLabel.textContent =
      "Cần luyện lại (" + reviewQuestions(selectedPart).length + ")";

    reviewFilter.setAttribute("aria-pressed", String(reviewOnly));

    reviewFilter.title = reviewOnly
      ? "Quay về tất cả câu hỏi"
      : "Chỉ luyện các câu đã đánh dấu";
  }

  // ==========================================
  // REVIEW NAVIGATION
  // ==========================================

  const normalHistoryQuestion = historyQuestion;

  historyQuestion = function (part, direction) {
    if (!reviewOnly) {
      return normalHistoryQuestion(part, direction);
    }

    const list = reviewQuestions(part);
    const session = reviewSessions[part];

    if (!list.length) return null;

    if (direction === "previous") {
      session.index = Math.max(0, session.index - 1);

      return session.history[session.index] || null;
    }

    if (direction === "current" && session.index >= 0) {
      return session.history[session.index] || null;
    }

    if (session.index + 1 >= session.history.length) {
      const batch = shuffle([...list]);

      const previous = session.history[session.history.length - 1];

      if (batch.length > 1 && batch[0].id === previous?.id) {
        [batch[0], batch[1]] = [batch[1], batch[0]];
      }

      session.history.push(...batch);
    }

    session.index++;

    return session.history[session.index] || null;
  };

  const normalSyncVisibility = syncVisibility;

  syncVisibility = function () {
    normalSyncVisibility();

    if (!controls.hidden) {
      // Part 1 & 3
      if (doneButton.nextElementSibling !== replay) {
        doneButton.after(replay);
      }

      if (replay.nextElementSibling !== reveal) {
        replay.after(reveal);
      }

      if (reveal.nextElementSibling !== bookmarkButton) {
        reveal.after(bookmarkButton);
      }
    } else {
      // Part 2
      if (doneButton.nextElementSibling !== bookmarkButton) {
        doneButton.after(bookmarkButton);
      }
    }
  };

  const normalSyncQuestionControls = syncQuestionControls;

  syncQuestionControls = function () {
    normalSyncQuestionControls();

    if (reviewOnly) {
      previousButton.disabled =
        !currentQuestion || reviewSessions[selectedPart].index <= 0;
    }

    updateReviewUI();
  };

  const normalRenderQuestion = renderQuestion;

  renderQuestion = function (autoPlay = false, direction = "next") {
    normalRenderQuestion(autoPlay, direction);

    if (reviewOnly && !currentQuestion) {
      questionEl.textContent = "Chưa có câu cần luyện lại trong Part này.";
    }
  };

  function refreshReviewMode() {
    renderQuestion(false, "current");

    cardEl.dispatchEvent(new Event("sp-review-change"));
  }

  bookmarkButton.addEventListener("click", () => {
    if (!currentQuestion) return;

    const marked = savedReview[selectedPart];
    const id = currentQuestion.id;

    if (marked.has(id)) {
      marked.delete(id);
    } else {
      marked.add(id);
    }

    saveReviewQuestions();

    reviewSessions[selectedPart] = {
      history: [],
      index: -1,
    };

    if (reviewOnly) {
      refreshReviewMode();
    } else {
      updateReviewUI();
    }
  });

  reviewFilter.addEventListener("click", () => {
    reviewOnly = !reviewOnly;

    refreshReviewMode();
  });
  // ==========================================
  // QUESTION TOOLBAR — LABELS & REVIEW LINK
  // ==========================================

  const baseSetIconControl = setIconControl;

  setIconControl = function (button, icon, label) {
    baseSetIconControl(button, icon, label);

    const visibleLabel = {
      "sp-random": "Bỏ qua",
      "sp-listen-replay": "Nghe lại",
      "sp-listen-reveal": label,
      "sp-bookmark": "Cần luyện lại",
    }[button.id];

    if (!visibleLabel) return;

    const text = document.createElement("span");

    text.textContent = visibleLabel;

    button.appendChild(text);
    button.classList.add("sp-labeled-button");
  };

  setIconControl(randomButton, "skip", "Bỏ qua — không tính tiến độ");

  setIconControl(replay, "volume", "Nghe lại câu hỏi");
  setIconControl(reveal, "eye", "Hiện câu hỏi");
  setIconControl(bookmarkButton, "bookmark", "Cần luyện lại");

  // ==========================================
  // CẦN LUYỆN LẠI — GIỐNG WRITING LAB
  // ==========================================

  const reviewSummary = document.createElement("div");

  reviewSummary.className = "sp-review-summary";

  const reviewHeading = document.createElement("span");

  reviewHeading.className = "sp-review-heading";

  reviewFilter.classList.remove("secondary");

  reviewFilter.replaceChildren(reviewLabel);

  reviewSummary.append(reviewHeading, reviewFilter);

  reviewRow.appendChild(reviewSummary);

  icons.bookmarkChecked = icons.bookmark + '<path d="m9 10 2 2 4-4"/>';

  const baseUpdateReviewUI = updateReviewUI;

  updateReviewUI = function () {
    baseUpdateReviewUI();

    const count = reviewQuestions(selectedPart).length;

    const marked = bookmarkButton.getAttribute("aria-pressed") === "true";

    setIconControl(
      bookmarkButton,
      marked ? "bookmarkChecked" : "bookmark",
      bookmarkButton.title,
    );

    reviewHeading.textContent = reviewOnly
      ? "Đang luyện lại (" + count + ")"
      : "Cần luyện lại";

    reviewLabel.textContent = reviewOnly ? "Tất cả →" : count + " câu →";

    reviewFilter.setAttribute(
      "aria-label",
      reviewOnly
        ? "Quay về tất cả câu hỏi"
        : "Luyện lại " + count + " câu trong Part " + selectedPart,
    );
  };

  // ==========================================
  // GIAO DIỆN MỚI
  // ==========================================

  style.textContent += `
    #page-speaking-practice .sp-listening-layout {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
    }

    #page-speaking-practice .sp-audio-group {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }

    #page-speaking-practice .sp-listening-buttons {
      margin-left: auto;
    }

    #page-speaking-practice .sp-icon-button.sp-labeled-button {
      width: auto !important;
      min-width: 44px;
      flex: 0 0 auto !important;
      padding: 0 12px !important;
      gap: 7px;
      font-size: 14px;
      font-weight: 700;
      white-space: nowrap;
    }

    #page-speaking-practice .sp-labeled-button svg {
      width: 19px;
      height: 19px;
    }

    #page-speaking-practice .sp-audio-group .sp-icon-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 44px;
      min-height: 44px;
      margin: 0;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: #fff;
      color: var(--ink);
      cursor: pointer;
    }

    #page-speaking-practice .sp-review-summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      box-sizing: border-box;
      width: min(100%, 250px);
      padding: 10px 14px;
      border: 1px solid var(--line);
      border-radius: 12px;
      background: #fff;
    }

    #page-speaking-practice .sp-review-heading {
      font-size: 14px;
      font-weight: 500;
      color: var(--muted);
    }

    #page-speaking-practice #sp-review-filter,
    #page-speaking-practice #sp-review-filter:hover,
    #page-speaking-practice #sp-review-filter[aria-pressed="true"] {
      min-height: 24px;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: var(--teal);
      font-size: 14px;
      font-weight: 750;
      text-decoration: underline;
      text-underline-offset: 4px;
      white-space: nowrap;
    }

    #page-speaking-practice #sp-bookmark[aria-pressed="true"] {
      background: #fff;
      color: var(--teal);
      border-color: var(--line);
    }

    #page-speaking-practice #sp-bookmark[aria-pressed="true"]:hover,
    #page-speaking-practice #sp-bookmark[aria-pressed="true"]:focus-visible {
      border-color: var(--teal);
    }

    @media (max-width: 650px) {
      #page-speaking-practice .sp-listening-layout .sp-listening-buttons {
        width: 100%;
        margin-left: 0;
      }
    }
  `;
  // ==========================================
  // INITIALIZATION
  // ==========================================

  selectPart("1", false);

  syncQuestionControls();
})();

// ==========================================
// SỬA BÀI NÓI BẰNG AI
// ==========================================

(function () {
  const transcript = document.getElementById("speaking-transcript");

  const playback = document.getElementById("speaking-playback");

  const start = document.getElementById("speaking-start");
  const status = document.getElementById("speaking-record-status");
  const pauseResume = document.getElementById("speaking-pause-resume");

  const clear = document.getElementById("speaking-clear");

  if (!transcript || !playback || !start || !clear) {
    return;
  }

  if (document.getElementById("speaking-ai")) return;

  const aiButton = document.createElement("button");

  aiButton.id = "speaking-ai";
  aiButton.type = "button";
  aiButton.className = "primary-cta";

  aiButton.textContent = "Sửa bài nói bằng AI ↗";
  aiButton.style.display = "none";

  clear.after(aiButton);

  function getTranscript() {
    const text = (
      transcript.dataset.fullTranscript ?? transcript.textContent
    ).trim();

    if (!text || text.startsWith("Nội dung bạn nói sẽ xuất hiện tại đây")) {
      return "";
    }

    return text;
  }

  function canUseAI() {
    const isPaused =
      start.disabled &&
      status?.textContent.trim() === "Tạm dừng" &&
      pauseResume &&
      !pauseResume.hidden &&
      !pauseResume.disabled;

    const isFinished = !start.disabled && !playback.hidden;

    return Boolean(getTranscript()) && (isPaused || isFinished);
  }

  function updateAIButton() {
    aiButton.style.display = canUseAI() ? "inline-flex" : "none";
  }

  aiButton.addEventListener("click", () => {
    const text = getTranscript();

    if (!text || !canUseAI()) {
      return;
    }

    const prompt = `Sửa bài nói IELTS Speaking sau thành câu trả lời ở mức Band 9.0.

Yêu cầu:
- Sử dụng ngôn ngữ tự nhiên, phù hợp với IELTS Speaking.
- Sửa lỗi ngữ pháp và cách dùng từ.
- Giữ nguyên ý chính của người nói.
- Tránh sử dụng từ vựng quá cầu kỳ hoặc mang tính văn viết.
- Chỉ trả lại câu trả lời mẫu đã chỉnh sửa.
- Giữ nguyên câu hỏi; chỉ chỉnh sửa phần Answer của từng câu.
- Nếu có nhiều câu hỏi, giữ đúng thứ tự và trả lời riêng từng câu.
Bài nói gốc:
${text}`;

    const url =
      "https://chatgpt.com/?temporary-chat=true&q=" +
      encodeURIComponent(prompt);

    window.open(url, "_blank");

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
  if (status) {
    observer.observe(status, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  }

  if (pauseResume) {
    observer.observe(pauseResume, {
      attributes: true,
      attributeFilter: ["disabled", "hidden"],
    });
  }

  updateAIButton();
})();

// ==========================================
// PART 2 — 60 GIÂY CHUẨN BỊ
// ==========================================

(() => {
  "use strict";

  const root = document.getElementById("page-speaking-practice");

  const card = document.getElementById("sp-question-card");

  const record = document.getElementById("speaking-start");

  const skip = document.getElementById("sp-random");

  const done = document.getElementById("sp-done");

  const previous = document.getElementById("sp-previous");

  const actions = root?.querySelector(".sp-question-actions");

  if (
    !root ||
    !card ||
    !record ||
    !skip ||
    !done ||
    !actions ||
    document.getElementById("sp-preparation")
  ) {
    return;
  }

  const wrapper = document.createElement("div");

  wrapper.id = "sp-preparation";
  wrapper.hidden = true;

  wrapper.innerHTML = `
    <button id="sp-prep-clock"
      type="button"
      class="secondary">

      <svg class="sp-prep-play" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="2"
  stroke-linecap="round" stroke-linejoin="round"
  aria-hidden="true">
  <path d="m8 5 12 7-12 7V5Z"/>
</svg>

<svg class="sp-prep-pause" viewBox="0 0 24 24"
  fill="none" stroke="currentColor" stroke-width="2.5"
  stroke-linecap="round"
  aria-hidden="true">
  <path d="M9 5v14M15 5v14"/>
</svg>

<span class="sp-prep-label">Chuẩn bị</span>

<span id="sp-prep-value">01:00</span>
    </button>

    <div id="sp-prep-overlay" hidden>

      <button id="sp-prep-resume"
        type="button"
        title="Tiếp tục"
        aria-label="Tiếp tục đếm ngược">▶</button>

      <button id="sp-prep-reset"
        type="button"
        title="Đặt lại 1 phút"
        aria-label="Đặt lại 1 phút">↻</button>

    </div>
  `;

  actions.prepend(wrapper);

  const button = document.getElementById("sp-prep-clock");

  const value = document.getElementById("sp-prep-value");

  const overlay = document.getElementById("sp-prep-overlay");

  const resumeButton = document.getElementById("sp-prep-resume");

  const resetButton = document.getElementById("sp-prep-reset");

  const notice = document.createElement("p");

  notice.id = "sp-prep-record-notice";

  notice.setAttribute("role", "status");

  notice.hidden = true;

  record.parentElement.before(notice);

  // ==========================================
  // TIMER CSS
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `
    #page-speaking-practice #sp-preparation[hidden],
    #page-speaking-practice #sp-prep-overlay[hidden],
    #page-speaking-practice #sp-prep-record-notice[hidden] {
      display: none !important;
    }

    #page-speaking-practice #sp-preparation {
      position: relative;
      display: inline-flex;
      align-items: stretch;
      justify-content: center;
      flex: 0 0 auto !important;
      min-width: 85px;
      height: 44px;
      min-height: 44px;
      box-sizing: border-box;
      margin: 0 !important;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: #fff;
      color: var(--ink);
      overflow: hidden;
    }

    #page-speaking-practice #sp-preparation.sp-prep-active {
      color: var(--teal);
      border-color: var(--teal);
    }

    #page-speaking-practice #sp-prep-clock,
    #page-speaking-practice #sp-prep-clock:hover {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 42px;
      margin: 0 !important;
      width: 100% !important;
      padding: 10px 14px;
      border: 0;
      border-radius: 9px;
      background: #fff;
      color: inherit;
      font: inherit;
      font-size: 20px;
      font-weight: 800;
      line-height: 1;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
    }
#page-speaking-practice #sp-preparation {
  width: 172px;
  min-width: 172px;
}

#page-speaking-practice #sp-preparation:hover {
  border-color: var(--teal);
}

#page-speaking-practice #sp-prep-clock {
  gap: 7px;
  padding: 0 10px;
}

#page-speaking-practice #sp-prep-clock svg {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
}

#page-speaking-practice .sp-prep-label {
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
}

#page-speaking-practice .sp-prep-play,
#page-speaking-practice .sp-prep-pause,
#page-speaking-practice .sp-prep-label {
  display: none;
}

/* Chưa bắt đầu */
#page-speaking-practice #sp-preparation[data-mode="idle"] .sp-prep-play,
#page-speaking-practice #sp-preparation[data-mode="idle"] .sp-prep-label {
  display: inline-block;
}

/* Đang đếm ngược */
#page-speaking-practice #sp-preparation[data-mode="running"] .sp-prep-pause {
  display: inline-block;
}

/* Hết giờ — có thể bắt đầu lại */
#page-speaking-practice #sp-preparation[data-mode="expired"] .sp-prep-play {
  display: inline-block;
}

/* Tạm dừng — chỉ hiện hai icon Resume và Reset */
#page-speaking-practice .sp-prep-paused #sp-prep-clock {
  visibility: hidden;
}
    #page-speaking-practice #sp-prep-clock:disabled {
      opacity: 1 !important;
      cursor: default;
    }

    #page-speaking-practice .sp-prep-paused #sp-prep-value {
      visibility: hidden;
    }

    #page-speaking-practice #sp-prep-overlay {
      position: absolute;
      inset: 0;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      background: rgba(255, 255, 255, .12);
    }

    #page-speaking-practice #sp-prep-overlay button {
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 34px !important;
      height: 34px;
      min-width: 0 !important;
      flex: 0 0 34px !important;
      padding: 0;
      margin: 0 !important;
      border: 1px solid transparent;
      border-radius: 7px;
      background: transparent;
      color: var(--teal);
      font: inherit;
      font-size: 18px;
      font-weight: 800;
      line-height: 1;
      cursor: pointer;
    }

    #page-speaking-practice #sp-prep-overlay #sp-prep-reset {
      font-size: 26px;
    }

    #page-speaking-practice #sp-prep-overlay button:hover,
    #page-speaking-practice #sp-prep-overlay button:focus-visible {
      background: #fff;
      border-color: var(--teal);
    }

    #page-speaking-practice #sp-prep-clock:focus-visible {
      outline-offset: -4px;
    }

    #page-speaking-practice #sp-prep-record-notice {
      text-align: center;
      font-weight: 750;
      color: var(--teal);
      margin: 10px 0 14px;
    }

    #page-speaking-practice #speaking-start.sp-prep-ready {
      outline: 3px solid var(--teal);
      outline-offset: 5px;
      animation: sp-prep-pulse 1s ease-out 3;
    }

    @keyframes sp-prep-pulse {
      50% {
        outline-offset: 10px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #page-speaking-practice #speaking-start.sp-prep-ready {
        animation: none;
      }
    }
  `;

  document.head.appendChild(style);

  // ==========================================
  // TIMER STATE
  // ==========================================

  let timer = null;
  let deadline = 0;
  let remainingMs = 60000;
  let mode = "idle";
  let generation = 0;

  let audio = null;
  let tones = [];

  let pendingScroll = false;
  let previousPart = card.dataset.part;

  const isPart2 = () => card.dataset.part === "2" && !skip.disabled;

  function setButton(text, title) {
    wrapper.dataset.mode = mode;

    if (value.textContent !== text) {
      value.textContent = text;
    }

    if (title) {
      button.title = title;

      button.setAttribute("aria-label", title);
    }
  }

  function setPaused(paused) {
    wrapper.classList.toggle("sp-prep-paused", paused);

    overlay.hidden = !paused;
    button.disabled = paused;
  }

  function formatTime(milliseconds) {
    const seconds = Math.max(0, Math.ceil(milliseconds / 1000));

    return (
      String(Math.floor(seconds / 60)).padStart(2, "0") +
      ":" +
      String(seconds % 60).padStart(2, "0")
    );
  }

  function clearPreparation() {
    clearInterval(timer);

    timer = null;

    generation++;
    mode = "idle";

    wrapper.classList.remove("sp-prep-active");

    setPaused(false);

    remainingMs = 60000;
    pendingScroll = false;

    tones.forEach((tone) => {
      try {
        tone.stop();
      } catch (_) {}
    });

    tones = [];

    record.classList.remove("sp-prep-ready");

    notice.hidden = true;
    notice.textContent = "";
  }

  function idle() {
    clearPreparation();
    barVisibility();

    mode = record.disabled ? "recording" : "idle";

    setButton("01:00", "Bắt đầu chuẩn bị 1 phút");
  }

  function barVisibility() {
    wrapper.hidden = !isPart2() || record.disabled;
  }

  // ==========================================
  // TIMER NOTIFICATION SOUND
  // ==========================================

  function unlockAudio() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;

      if (!AudioContext) return;

      if (!audio || audio.state === "closed") {
        audio = new AudioContext();
      }

      if (audio.state !== "running") {
        audio.resume().catch(() => {});
      }
    } catch (_) {}
  }

  async function beep(token) {
    const context = audio;

    if (!context || context.state === "closed") {
      return;
    }

    try {
      if (context.state !== "running") {
        await context.resume();
      }

      if (
        token !== generation ||
        mode !== "expired" ||
        root.hidden ||
        record.disabled
      ) {
        return;
      }

      const now = context.currentTime + 0.02;

      for (const offset of [0, 0.58, 1.16]) {
        const at = now + offset;

        const oscillator = context.createOscillator();

        const gain = context.createGain();

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(880, at);

        gain.gain.setValueAtTime(0.0001, at);

        gain.gain.exponentialRampToValueAtTime(0.25, at + 0.025);

        gain.gain.setValueAtTime(0.25, at + 0.35);

        gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.48);

        oscillator.connect(gain);

        gain.connect(context.destination);

        tones.push(oscillator);

        oscillator.onended = () => {
          tones = tones.filter((tone) => tone !== oscillator);

          oscillator.disconnect();
          gain.disconnect();
        };

        oscillator.start(at);
        oscillator.stop(at + 0.5);
      }
    } catch (_) {}
  }

  // ==========================================
  // SCROLL & HIGHLIGHT RECORD BUTTON
  // ==========================================

  function scrollToRecord() {
    if (document.hidden) {
      pendingScroll = true;
      return;
    }

    pendingScroll = false;

    record.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",

      block: "center",
    });
  }

  // ==========================================
  // COUNTDOWN
  // ==========================================

  function tick() {
    if (mode !== "running") return;

    if (!isPart2() || record.disabled || root.hidden) {
      idle();
      return;
    }

    remainingMs = Math.max(0, deadline - Date.now());

    setButton(formatTime(remainingMs));

    if (remainingMs > 0) return;

    clearInterval(timer);

    timer = null;
    mode = "expired";

    setButton("00:00", "Hết giờ chuẩn bị. Nhấn để bắt đầu lại");

    notice.hidden = false;

    notice.textContent = "Hết giờ chuẩn bị. Nhấn Bắt đầu ghi âm để trả lời.";

    record.classList.add("sp-prep-ready");

    beep(generation);
    scrollToRecord();
  }

  function startPreparation() {
    if (!isPart2() || root.hidden || record.disabled) {
      idle();
      return;
    }

    clearPreparation();

    wrapper.hidden = false;
    mode = "running";

    wrapper.classList.add("sp-prep-active");

    setButton("01:00", "Tạm dừng đồng hồ");

    unlockAudio();

    deadline = Date.now() + remainingMs;

    timer = setInterval(tick, 200);
  }

  function pausePreparation() {
    if (mode !== "running") return;

    if (!isPart2() || root.hidden || record.disabled) {
      idle();
      return;
    }

    remainingMs = Math.max(0, deadline - Date.now());

    if (remainingMs === 0) {
      tick();
      return;
    }

    clearInterval(timer);

    timer = null;
    mode = "paused";

    setButton(formatTime(remainingMs), "Đang tạm dừng");

    resumeButton.setAttribute(
      "aria-label",
      "Tiếp tục từ " + formatTime(remainingMs),
    );

    setPaused(true);

    resumeButton.focus({
      preventScroll: true,
    });
  }

  function resumePreparation() {
    if (mode !== "paused") return;

    if (!isPart2() || root.hidden || record.disabled) {
      idle();
      return;
    }

    mode = "running";

    setPaused(false);

    setButton(formatTime(remainingMs), "Tạm dừng đồng hồ");

    unlockAudio();

    deadline = Date.now() + remainingMs;

    timer = setInterval(tick, 200);

    button.focus({
      preventScroll: true,
    });
  }

  // ==========================================
  // TIMER EVENTS
  // ==========================================

  root.querySelectorAll("[data-sp-part]").forEach((partButton) => {
    partButton.addEventListener("click", () => {
      const part = card.dataset.part;

      if (part === previousPart) return;

      previousPart = part;

      idle();
    });
  });

  // Không tự chạy đồng hồ khi đổi chế độ luyện lại.

  card.addEventListener("sp-review-change", idle);

  // Skip không tự chạy đồng hồ.

  skip.addEventListener("click", idle);

  // Câu sau bắt đầu một phút chuẩn bị mới.

  done.addEventListener("click", idle);

  previous?.addEventListener("click", idle);

  button.addEventListener("click", () => {
    if (mode === "running") {
      pausePreparation();
    } else {
      startPreparation();
    }
  });

  resumeButton.addEventListener("click", resumePreparation);

  resetButton.addEventListener("click", () => {
    startPreparation();

    button.focus({
      preventScroll: true,
    });
  });

  new MutationObserver(() => {
    if (!isPart2()) return;

    if (record.disabled || mode === "recording") {
      idle();
    }
  }).observe(record, {
    attributes: true,
    attributeFilter: ["disabled"],
  });

  new MutationObserver(() => {
    if (root.hidden) {
      idle();
    }
  }).observe(root, {
    attributes: true,
    attributeFilter: ["hidden"],
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden || root.hidden) {
      return;
    }

    tick();

    if (pendingScroll && mode === "expired" && !record.disabled) {
      scrollToRecord();
    }
  });

  window.addEventListener("pagehide", () => {
    idle();

    if (audio && audio.state !== "closed") {
      audio.close().catch(() => {});
    }

    audio = null;
  });

  idle();
})();

// ==========================================
// RECORDING & TRANSCRIPTION — COMPACT UI
// ==========================================

(function () {
  const $ = (id) => document.getElementById(id);

  const start = $("speaking-start");
  const stop = $("speaking-stop");
  const playback = $("speaking-playback");
  const download = $("speaking-download");
  const transcript = $("speaking-transcript");
  const copy = $("speaking-copy");
  const clear = $("speaking-clear");
  const ai = $("speaking-ai");

  if (
    !start ||
    !stop ||
    !playback ||
    !download ||
    !transcript ||
    !copy ||
    !clear
  ) {
    return;
  }

  const panel = start.closest(".speaking-practice-panel");

  const transcriptHead = copy.closest(".speaking-transcript-head");

  const playbackTitle = playback.querySelector("h3");

  if (
    !panel ||
    !transcriptHead ||
    !playbackTitle ||
    panel.classList.contains("rec-compact")
  ) {
    return;
  }

  panel.classList.add("rec-compact");

  const icons = {
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="1" fill="currentColor" stroke="none"/>',
    download:
      '<path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    trash:
      '<path d="M3 6h18M9 6V4h6v2M5 6l1 14a2 2 0 0 0 2 1h8a2 2 0 0 0 2-1l1-14M10 10v7m4-7v7"/>',
    ai: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3ZM19 2v4m-2-2h4"/>',
  };

  const svg = (name) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
    'aria-hidden="true" focusable="false">' +
    icons[name] +
    "</svg>";

  function setIcon(element, name, label) {
    element.classList.add("rec-icon");

    element.innerHTML = svg(name);

    element.title = label;

    element.setAttribute("aria-label", label);
  }

  setIcon(start, "mic", "Bắt đầu");
  start.insertAdjacentHTML("beforeend", "<span>Bắt đầu</span>");

  setIcon(stop, "stop", "Hoàn thành");
  stop.insertAdjacentHTML("beforeend", "<span>Hoàn thành</span>");

  setIcon(download, "download", "Tải bản ghi âm");

  setIcon(copy, "copy", "Sao chép văn bản");

  setIcon(clear, "trash", "Xóa văn bản");

  // ==========================================
  // PLAYBACK
  // ==========================================

  const playbackHead = document.createElement("div");

  playbackHead.className = "rec-row";

  playbackTitle.before(playbackHead);

  playbackTitle.textContent = "Bản ghi";

  playbackHead.append(playbackTitle, download);

  // ==========================================
  // TRANSCRIPT ACTIONS
  // ==========================================

  const oldActions = clear.parentElement;

  const transcriptActions = document.createElement("div");

  transcriptActions.className = "rec-tools";

  transcriptHead.appendChild(transcriptActions);

  transcriptActions.append(copy, clear);

  // ==========================================
  // AI BUTTON
  // ==========================================

  if (ai) {
    const aiRow = document.createElement("div");

    aiRow.className = "rec-ai-row";

    transcript.after(aiRow);

    ai.innerHTML = svg("ai") + "<span>Sửa bài bằng AI</span>";

    ai.classList.add("rec-ai");

    aiRow.appendChild(ai);
  }

  if (oldActions && !oldActions.children.length) {
    oldActions.remove();
  }

  // ==========================================
  // RECORDING UI CSS
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `
    #page-speaking-practice .rec-compact .rec-row,
    #page-speaking-practice .rec-compact .rec-tools {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    #page-speaking-practice .rec-compact .rec-row {
      justify-content: space-between;
    }

    #page-speaking-practice .rec-compact .rec-tools {
      margin-left: auto;
    }

    #page-speaking-practice .rec-compact .rec-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      flex: 0 0 auto;
      width: 44px;
      height: 44px;
      min-width: 44px;
      margin: 0;
      padding: 0;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: #fff;
      color: var(--ink);
      text-decoration: none;
      cursor: pointer;
    }

    #page-speaking-practice .rec-compact .rec-icon svg,
    #page-speaking-practice .rec-compact .rec-ai svg {
      display: block;
      width: 22px;
      height: 22px;
      flex-shrink: 0;
      pointer-events: none;
    }

    #page-speaking-practice .rec-compact .rec-icon:not(:disabled):hover,
    #page-speaking-practice .rec-compact .rec-icon:focus-visible {
      background: #fff;
      border-color: var(--teal);
      color: var(--teal);
    }

#page-speaking-practice .rec-compact .speaking-actions #speaking-start,
#page-speaking-practice .rec-compact .speaking-actions #speaking-pause-resume,
#page-speaking-practice .rec-compact .speaking-actions #speaking-stop {
  height: 48px;
  border-radius: 10px;
  padding: 0 12px;
  gap: 8px;
  font-size: 14px;
  font-weight: 750;
  white-space: nowrap;
}

#page-speaking-practice .rec-compact .speaking-actions #speaking-start,
#page-speaking-practice .rec-compact .speaking-actions #speaking-pause-resume,
#page-speaking-practice .rec-compact .speaking-actions #speaking-stop {
width: 128px;
min-width: 128px;
padding: 0 12px;
}

#page-speaking-practice .rec-compact .speaking-actions #speaking-stop {
  background: #fff;
  color: var(--ink);
  border-color: var(--line);
}

#page-speaking-practice .rec-compact #speaking-start:not(:disabled),
#page-speaking-practice .rec-compact #speaking-pause-resume:not(:disabled) {
  background: var(--teal);
  color: #fff;
  border-color: var(--teal);
}

#page-speaking-practice .rec-compact .speaking-actions svg {
  width: 19px;
  height: 19px;
  flex-shrink: 0;
}

    #page-speaking-practice .rec-compact .rec-icon:disabled {
      opacity: .4;
      cursor: not-allowed;
    }

    #page-speaking-practice .rec-compact [hidden] {
      display: none !important;
    }

    #page-speaking-practice .rec-compact .speaking-record-status:not(.recording) {
      border: 0;
      color: var(--muted);
      padding: 0;
    }

    #page-speaking-practice .rec-compact .speaking-timer {
      padding: 17px 0 8px;
    }

    #page-speaking-practice .rec-compact .speaking-actions {
      gap: 8px;
      margin: 8px 0 16px;
    }

    #page-speaking-practice .rec-compact .speaking-message:empty {
      display: none;
    }

    #page-speaking-practice .rec-compact .speaking-playback {
      margin: 16px 0 18px;
      padding: 16px;
    }

    #page-speaking-practice .rec-compact h3 {
      margin: 0;
    }

    #page-speaking-practice .rec-compact .speaking-playback audio {
      margin: 10px 0 0;
    }

    #page-speaking-practice .rec-compact .speaking-transcript-head {
      margin-top: 18px;
      gap: 8px;
    }

    #page-speaking-practice .rec-compact .speaking-transcript {
      min-height: 120px;
      margin-top: 10px;
      background: var(--bg);
    }

    #page-speaking-practice .rec-compact .rec-ai-row {
      display: flex;
      justify-content: flex-end;
    }

    #page-speaking-practice .rec-compact .rec-ai {
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-top: 14px;
      padding: 10px 14px;
      border: 1px solid var(--line);
      border-radius: 10px;
      background: #fff;
      color: var(--teal);
    }

    #page-speaking-practice .rec-compact .rec-ai:hover {
      background: #fff;
      border-color: var(--teal);
    }
  `;

  document.head.appendChild(style);
})();
