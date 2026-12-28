(function () {
  "use strict";

  const QUESTIONS = ANNIE_WRITING_QUESTIONS;

  const root = document.getElementById("page-writing");
  const $ = (id) => root.querySelector("#wl-" + id);

  // Each question has two contextual choices: article and written noun form.
  const ARTICLE_OPTIONS = [
    ["A/AN", "a / an"],
    ["THE", "the"],
    ["Ø", "Không mạo từ"],
  ];

  const FORM_OPTIONS = [
    ["base", "Giữ nguyên"],
    ["plural", "Thêm -s/-es"],
  ];

  // Keep existing progress storage and question IDs.
  const KEY = "annie-ielts-nouns-v1";
  const CLASSIFICATION_VERSION = 3;
  const GROUPING_VERSION = 1;

  function targetHead(q) {
    return q.head || q.lemma;
  }

  function normalizedArticle(article) {
    // A possessive (their, the household's) excludes an article for this noun.
    return article === "A/AN" || article === "THE" ? article : "Ø";
  }

  function getNounForm(q) {
    if (q.nounForm) return q.nounForm;
    // Compatibility when a browser still has an older cached question bank.
    const head = targetHead(q);
    const highlight = (
      q.answer.match(/\*\*(.*?)\*\*/)?.[1] || ""
    ).toLowerCase();
    const words = highlight.match(/[a-z]+/g) || [];
    const base = head.toLowerCase();

    if (head.includes(" ") || words.includes(base)) return head;
    const candidates = [
      base === "child" ? "children" : "",
      base + "s",
      base + "es",
      base.endsWith("y") ? base.slice(0, -1) + "ies" : "",
    ];
    return candidates.find((word) => word && words.includes(word)) || head;
  }

  function grammarAnswers(q) {
    const main = { article: q.article, nounForm: getNounForm(q) };
    return [main, ...(q.grammarAlternatives || [])].map((item) => ({
      article: normalizedArticle(item.article),
      rawArticle: item.article,
      nounForm: item.nounForm,
      form:
        item.nounForm.toLowerCase() === targetHead(q).toLowerCase()
          ? "base"
          : "plural",
    }));
  }

  function hasBothChoices(a) {
    return (
      ARTICLE_OPTIONS.some(([id]) => id === a.articleChoice) &&
      FORM_OPTIONS.some(([id]) => id === a.formChoice)
    );
  }

  function matchingAnswer(q, a) {
    if (!q || !a || !hasBothChoices(a)) return null;
    return (
      grammarAnswers(q).find(
        (answer) =>
          answer.article === a.articleChoice && answer.form === a.formChoice,
      ) || null
    );
  }

  function isCorrect(q, a) {
    return Boolean(matchingAnswer(q, a));
  }

  function answerLabel(q) {
    const main = grammarAnswers(q)[0];
    return articleLabel(main.rawArticle) + "; dạng danh từ: " + main.nounForm;
  }

  // ==============================
  // GEMINI API CONFIGURATION
  // ==============================

  const GEMINI_API_KEY = ""; // Điền API key cũ của bạn vào đây
  const GEMINI_MODEL = "gemini-3.5-flash-lite";
  const GEMINI_TIMEOUT_MS = 20000;

  const byId = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

  const GROUPS = [
    ["all", "Tất cả câu hỏi"],
    ["Cơ bản", "Cơ bản"],
    ...Object.entries({
      Education: "Giáo dục",
      Environment: "Môi trường",
      Technology: "Công nghệ",
      Health: "Sức khỏe",
      Society: "Xã hội",
      Employment: "Việc làm",
      Crime: "Tội phạm",
      Transport: "Giao thông",
      Family: "Gia đình",
      Media: "Truyền thông",
      Culture: "Văn hóa",
      Finance: "Tài chính",
    }).map(([en, vi]) => [en, en + " · " + vi]),
    ["review", "Câu cần ôn lại"],
  ];

  function esc(x) {
    return String(x ?? "").replace(
      /[&<>"']/g,
      (m) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[m],
    );
  }

  function rich(s) {
    return esc(s)
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function read() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch {
      return {};
    }
  }

  const saved = read();

  let records =
    saved.records && typeof saved.records === "object" ? saved.records : {};

  let state = saved.state;
  let timer;

  // The old C/U score is not a score for the new exercise. Keep completed
  // translations, drafts and review flags, but ask the new grammar questions
  // when the learner next encounters an old attempt.
  if (saved.classificationVersion !== CLASSIFICATION_VERSION) {
    for (const r of Object.values(records)) {
      if (!r || typeof r !== "object") continue;
      r.legacyReview = Boolean(
        r.legacyReview || r.typePending || r.typeCorrect === false,
      );
      r.grammarCorrect = null;
      delete r.typeCorrect;
      delete r.typePending;
    }

    if (state?.attempts) {
      for (const attempt of Object.values(state.attempts)) {
        if (!attempt || typeof attempt !== "object") continue;
        delete attempt.choice;
        attempt.articleChoice = null;
        attempt.formChoice = null;
        attempt.checked = false;
        attempt.checking = false;
      }
    }
  }

  function persist() {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({
          records,
          state,
          classificationVersion: CLASSIFICATION_VERSION,
          groupingVersion: GROUPING_VERSION,
        }),
      );
    } catch {}
  }

  function needsReview(id) {
    const r = records[id];

    return (
      r && (r.legacyReview || r.grammarCorrect === false || r.self === "review")
    );
  }

  function newSession(group = "all", mode = "shuffle") {
    let q = QUESTIONS.filter(
      (x) =>
        group === "all" ||
        (group === "review" ? needsReview(x.id) : x.group === group),
    ).map((x) => x.id);

    if (mode === "shuffle") q = shuffle(q);

    state = {
      group,
      mode,
      ids: q,
      index: 0,
      attempts: {},
    };

    persist();
  }

  // Chuyển bộ câu đang mở từ nhóm cũ sang nhóm mới, giữ thứ tự, vị trí,
  // lựa chọn và bản dịch đang làm. Các câu vừa được thêm nối vào cuối bộ.
  if (
    saved.groupingVersion !== GROUPING_VERSION &&
    state &&
    Array.isArray(state.ids) &&
    state.ids.every((id) => byId[id]) &&
    state.attempts &&
    Number.isInteger(state.index) &&
    state.index >= 0 &&
    state.index <= state.ids.length
  ) {
    const removedGroups = ["Task 2 · Hai cách dùng", "Task 1 · Hai cách dùng"];
    if (removedGroups.includes(state.group)) state.group = "all";
    if (
      state.group !== "review" &&
      GROUPS.some(([group]) => group === state.group)
    ) {
      const existing = new Set(state.ids);
      const addedIds = QUESTIONS.filter(
        (q) =>
          (state.group === "all" || q.group === state.group) &&
          !existing.has(q.id),
      ).map((q) => q.id);
      state.ids = state.ids.concat(
        state.mode === "shuffle" ? shuffle(addedIds) : addedIds,
      );
    }
  }

  if (
    !state ||
    !Array.isArray(state.ids) ||
    !state.ids.every((x) => byId[x]) ||
    !state.attempts ||
    !GROUPS.some((x) => x[0] === state.group) ||
    state.index < 0 ||
    state.index > state.ids.length
  ) {
    newSession();
  }

  // Khôi phục trạng thái nếu trang bị đóng
  // trong lúc đang gọi API.

  for (const attempt of Object.values(state.attempts)) {
    if (attempt) attempt.checking = false;
  }
  persist();

  function getQ() {
    return byId[state.ids[state.index]];
  }

  function getA() {
    const q = getQ();

    return q
      ? state.attempts[q.id] ||
          (state.attempts[q.id] = {
            articleChoice: null,
            formChoice: null,
            checked: false,
            draft: "",
            revealed: false,
            self: null,
            reviewText: null,
            checking: false,
          })
      : null;
  }

  // ==============================
  // GEMINI TRANSLATION EVALUATION
  // ==============================

  async function evaluateTranslation(q, draft) {
    // Không gọi Gemini nếu câu dịch trùng đáp án mẫu.
    if (!GEMINI_API_KEY || norm(draft) === norm(q.answer)) {
      return null;
    }

    const prompt = `Bạn là giám khảo IELTS Writing chuyên nghiệp, chấm bài cho học viên Việt Nam.
Hãy nhận xét bản dịch tiếng Anh của học viên dựa trên thông tin sau:

- Câu gốc tiếng Việt: "${q.vi.replace(/\*\*/g, "")}"
- Từ khóa trọng tâm: "${q.lemma}" (Cách viết trong mẫu: ${answerLabel(q)}; các cách dùng thay thế hợp lệ: ${
      grammarAnswers(q)
        .slice(1)
        .map((x) => articleLabel(x.rawArticle) + " + " + x.nounForm)
        .join("; ") || "không liệt kê"
    })
- Đáp án mẫu tham khảo: "${q.answer.replace(/\*\*/g, "")}"
- Câu dịch của học viên: "${draft}"

Yêu cầu trả lời ngắn gọn, súc tích bằng tiếng Việt (tối đa 4-5 dòng):
Xưng hô tôi và bạn
Đừng dùng dấu * ở câu trả lời
Không cần phần chào hỏi, hãy đi thẳng vào nhận xét gồm 3 ý dưới đây:
1. Đánh giá chung: Đạt / Gần đạt / Cần sửa (chấp nhận các cách diễn đạt tự nhiên khác miễn đúng ngữ pháp và sát nghĩa).
2. Kiểm tra mạo từ và dạng danh từ của "${q.lemma}". Tham khảo cách viết trong mẫu, nhưng chấp nhận các cách diễn đạt khác đúng ngữ pháp và sát nghĩa.
3. Góp ý sửa lỗi (nếu có): Chỉ ra lỗi ngữ pháp/từ vựng và viết lại 1 câu gợi ý tự nhiên hơn dựa trên chính câu của học viên.`;

    const controller = new AbortController();

    const timeout = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

      const res = await fetch(url, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": GEMINI_API_KEY,
        },

        signal: controller.signal,

        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],

          generationConfig: {
            temperature: 0.3,
          },
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);

        const detail = String(data?.error?.message || res.statusText || "")
          .split(GEMINI_API_KEY)
          .join("[REDACTED]");

        console.warn("[Writing Lab] Gemini HTTP error:", res.status, detail);

        return null;
      }

      const data = await res.json();

      const text = data?.candidates?.[0]?.content?.parts
        ?.filter((part) => !part.thought && typeof part.text === "string")
        .map((part) => part.text)
        .join("\n")
        .trim();

      if (!text) {
        console.warn(
          "[Writing Lab] Gemini returned no review text.",
          data?.candidates?.[0]?.finishReason ||
            data?.promptFeedback?.blockReason ||
            "",
        );

        return null;
      }

      console.info("[Writing Lab] Gemini review received.");

      return text;
    } catch (error) {
      const detail = String(error?.message || error)
        .split(GEMINI_API_KEY)
        .join("[REDACTED]");

      console.warn(
        "[Writing Lab] Gemini request failed:",
        error?.name || "Error",
        detail,
      );

      // Fallback về manual nếu gọi API thất bại.
      return null;
    } finally {
      clearTimeout(timeout);
    }
  }

  // ==============================
  // PROGRESS & STATISTICS
  // ==============================

  function updateStats() {
    const checked = Object.values(records).filter(
      (r) => typeof r?.grammarCorrect === "boolean",
    );

    const done = Object.values(records).filter((r) => r.self);

    const review = QUESTIONS.filter((q) => needsReview(q.id)).length;

    $("completed").textContent = done.length + "/" + QUESTIONS.length;

    // The catalogue card mirrors the same saved lesson progress.
    const cardProgress = $("nouns-card-progress");
    const cardMeter = $("nouns-card-meter");
    if (cardProgress) {
      cardProgress.textContent =
        done.length + "/" + QUESTIONS.length + " đã luyện";
    }
    if (cardMeter) {
      cardMeter.style.width =
        (QUESTIONS.length ? (done.length / QUESTIONS.length) * 100 : 0) + "%";
    }

    $("overall-meter").style.width =
      (done.length / QUESTIONS.length) * 100 + "%";

    $("overall-meter").parentElement.setAttribute(
      "aria-valuenow",
      Math.round((done.length / QUESTIONS.length) * 100),
    );

    $("type-accuracy").textContent = checked.length
      ? Math.round(
          (100 * checked.filter((r) => r.grammarCorrect).length) /
            checked.length,
        ) + "%"
      : "—";

    $("review-count").textContent = review;
    $("review").disabled = !review;
  }

  function populateSelect() {
    $("group").innerHTML = GROUPS.map(([value, name]) => {
      const count =
        value === "all"
          ? QUESTIONS.length
          : value === "review"
            ? QUESTIONS.filter((q) => needsReview(q.id)).length
            : QUESTIONS.filter((q) => q.group === value).length;

      return (
        '<option value="' +
        esc(value) +
        '">' +
        esc(name) +
        " (" +
        count +
        ")</option>"
      );
    }).join("");

    $("group").value = state.group;
    $("mode").value = state.mode;
  }

  function setRecord(q, a) {
    records[q.id] = {
      grammarCorrect: isCorrect(q, a),
      legacyReview: false,
      self: a.self || records[q.id]?.self || null,
    };

    persist();
    updateStats();
  }

  function toast(s) {
    $("toast").textContent = s;
    $("toast").hidden = false;

    clearTimeout(timer);

    timer = setTimeout(() => ($("toast").hidden = true), 2300);
  }

  // Chuẩn hóa câu trước khi so sánh.
  // Bỏ qua chữ hoa/thường, markdown, dấu câu
  // và khoảng trắng thừa.

  function norm(s) {
    return String(s)
      .toLowerCase()
      .replace(/\*\*/g, "")
      .replace(/[’‘]/g, "'")
      .replace(/[.!?,;:]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function articleLabel(x) {
    if (x === "A/AN") return "a/an";
    if (x === "THE") return "the";
    if (x && x !== "Ø") return "Không mạo từ (" + x + ")";
    return "Không mạo từ";
  }

  function renderChoices(options, kind, selectedValue, correctValue, checked) {
    return options
      .map(([value, label]) => {
        const cls = checked
          ? value === correctValue
            ? "correct"
            : value === selectedValue
              ? "wrong"
              : ""
          : value === selectedValue
            ? "selected"
            : "";
        return (
          '<button type="button" class="choice grammar-choice ' +
          cls +
          '" data-grammar="' +
          esc(kind) +
          '" data-choice="' +
          esc(value) +
          '" aria-pressed="' +
          (value === selectedValue) +
          '" ' +
          (checked ? "disabled" : "") +
          '><span class="choice-name">' +
          esc(label) +
          "</span></button>"
        );
      })
      .join("");
  }

  // ==============================
  // RENDER EXERCISE
  // ==============================

  function render() {
    updateStats();
    populateSelect();

    const current = getQ();
    const a = getA();
    const len = state.ids.length;

    const done = Object.values(state.attempts).filter((x) => x.self).length;

    // Hiển thị chủ đề thực tế của câu, không lặp lại bộ câu trong dropdown.
    $("session-label").textContent = current
      ? current.group
      : state.group === "all"
        ? "Tất cả câu hỏi"
        : state.group === "review"
          ? "Ôn lại"
          : state.group;

    $("position").textContent = current
      ? "Câu " + (state.index + 1) + " / " + len
      : done + " / " + len + " đã hoàn thành";

    const sessionProgress = len
      ? ((current ? state.index : len) / len) * 100
      : 0;
    $("session-meter").style.width = sessionProgress + "%";
    $("session-meter").parentElement.setAttribute(
      "aria-valuenow",
      Math.round(sessionProgress),
    );

    $("nav").hidden = !current;

    // Hoàn thành bộ câu hoặc không có câu cần ôn.

    if (!current) {
      const correct = Object.entries(state.attempts).filter(
        ([id, a]) => a.checked && isCorrect(byId[id], a),
      ).length;

      const classified = Object.values(state.attempts).filter(
        (a) => a.checked,
      ).length;

      $("exercise").innerHTML =
        '<div class="exercise-card empty">' +
        '<div class="big-check">✓</div><h3>' +
        (!len ? "Chưa có câu cần ôn" : "Đã đến cuối bộ câu") +
        "</h3><p>" +
        (!len
          ? "Các câu chọn sai mạo từ hoặc dạng danh từ, hay cần luyện dịch lại sẽ xuất hiện ở đây."
          : "Bạn đã hoàn thành " +
            done +
            " / " +
            len +
            " câu.<br>Chọn đúng cả hai: " +
            correct +
            " / " +
            classified +
            ".") +
        '</p><div class="empty-buttons">' +
        '<button id="wl-again" class="secondary">' +
        (len ? "Luyện lại bộ câu" : "Luyện tổng hợp") +
        '</button><button id="wl-finish-review" class="primary" ' +
        (QUESTIONS.some((q) => needsReview(q.id)) ? "" : "disabled") +
        ">Ôn câu cần luyện</button></div></div>";

      $("again").onclick = () => {
        newSession(len ? state.group : "all", state.mode);

        render();
      };

      $("finish-review").onclick = () => {
        newSession("review", state.mode);
        render();
      };

      return;
    }

    const modelGrammar = grammarAnswers(current)[0];
    const matchedGrammar = matchingAnswer(current, a);
    const correct = Boolean(matchedGrammar);
    // For a valid alternative, show the learner's own correct pair in green.
    const highlightedGrammar = matchedGrammar || modelGrammar;
    const head = targetHead(current);
    const targetForm =
      current.answer.match(/\*\*(.*?)\*\*/)?.[1] || modelGrammar.nounForm;

    const articleChoices = renderChoices(
      ARTICLE_OPTIONS,
      "article",
      a.articleChoice,
      highlightedGrammar.article,
      a.checked,
    );
    const formChoices = renderChoices(
      head === "child"
        ? [
            ["base", "Giữ nguyên"],
            ["plural", "Đổi thành children"],
          ]
        : FORM_OPTIONS,
      "form",
      a.formChoice,
      highlightedGrammar.form,
      a.checked,
    );

    const target =
      '<p class="target-word"> <strong>' +
      esc(current.lemma) +
      "</strong>" +
      (head !== current.lemma
        ? " <span>(danh từ chính: <strong>" + esc(head) + "</strong>)</span>"
        : "") +
      "</p>";

    const grammarPrompt =
      '<div class="grammar-question"><h4 id="wl-article-heading">Mạo từ</h4>' +
      '<div class="choices grammar-choices article-choices" role="group" aria-labelledby="wl-article-heading">' +
      articleChoices +
      "</div></div>" +
      '<div class="grammar-question"><h4 id="wl-form-heading">Dạng danh từ</h4>' +
      '<div class="choices grammar-choices noun-form-choices" role="group" aria-labelledby="wl-form-heading">' +
      formChoices +
      "</div></div>";

    const sameAsModel =
      matchedGrammar &&
      matchedGrammar.article === modelGrammar.article &&
      matchedGrammar.form === modelGrammar.form;
    const pickedArticle = articleLabel(a.articleChoice);
    const pickedForm =
      a.formChoice === "base"
        ? "Giữ nguyên"
        : head === "child"
          ? "children"
          : "Thêm -s/-es";
    const feedback = a.checked
      ? '<div class="feedback ' +
        (correct ? "" : "wrong") +
        '" id="wl-feedback" role="status">' +
        '<div class="feedback-head">' +
        (correct
          ? sameAsModel
            ? "✓ Chính xác!"
            : "✓ Cách dùng này cũng đúng!"
          : "Chưa đúng") +
        "</div>" +
        (!correct
          ? "<p>Bạn chọn: " + esc(pickedArticle + " · " + pickedForm) + "</p>"
          : "") +
        (correct && !sameAsModel
          ? "<p>Đáp án của bạn: <strong>" +
            esc(
              articleLabel(matchedGrammar.rawArticle) +
                " · " +
                matchedGrammar.nounForm,
            ) +
            "</strong></p>"
          : "") +
        "<p>" +
        (sameAsModel ? "" : "Câu mẫu: ") +
        "<strong>" +
        esc(
          articleLabel(modelGrammar.rawArticle) + " · " + modelGrammar.nounForm,
        ) +
        "</strong></p>" +
        (targetForm.toLowerCase() !== modelGrammar.nounForm.toLowerCase()
          ? '<p class="grammar-example">' + esc(targetForm) + "</p>"
          : "") +
        (current.note
          ? '<p class="grammar-note">' + esc(current.note) + "</p>"
          : "") +
        "</div>"
      : "";

    // ==============================
    // AI FEEDBACK INTERFACE
    // ==============================

    let reviewBox = "";

    // Kiểm tra xem bản dịch có trùng đáp án không.
    const exact = a.revealed && norm(a.draft) === norm(current.answer);

    // Chỉ hiển thị nhận xét AI nếu câu không trùng đáp án.
    if (a.revealed && !exact) {
      if (a.checking) {
        reviewBox =
          '<div class="review-status">' +
          "⏳ <strong>Đang phân tích câu dịch của bạn...</strong>" +
          "</div>";
      } else if (a.reviewText) {
        reviewBox =
          '<div class="review-result">' +
          '<div class="review-title">Nhận xét chi tiết</div>' +
          "<div>" +
          rich(a.reviewText) +
          "</div></div>";
      }
    }

    const model = a.revealed
      ? '<div class="model"><div class="model-label">Đáp án mẫu' +
        (exact ? " · Trùng khớp ✓" : "") +
        '</div><div class="model-sentence">' +
        rich(current.answer) +
        "</div>" +
        (reviewBox ||
          (!exact ? "<p>Đối chiếu bản dịch của bạn với câu mẫu.</p>" : "")) +
        '</div><div class="assessment">' +
        '<span>Tự đánh giá</span><div class="assess-buttons">' +
        '<button class="secondary ' +
        (a.self === "correct" ? "selected" : "") +
        '" data-self="correct">✓ Đúng / tương đương</button>' +
        '<button class="secondary ' +
        (a.self === "review" ? "review-selected" : "") +
        '" data-self="review">Cần luyện lại</button>' +
        "</div></div>"
      : "";

    // Keep the Vietnamese prompt and both choices in their original positions.
    // Below the checked choices, reveal the result and a full-width translation field.
    $("exercise").innerHTML =
      '<article class="exercise-card">' +
      '<div class="prompt"><p class="sentence" id="wl-source-sentence">' +
      rich(current.vi) +
      "</p>" +
      target +
      "</div>" +
      '<section class="step grammar-step' +
      (a.checked ? " checked" : "") +
      '" aria-label="Mạo từ và dạng danh từ">' +
      grammarPrompt +
      (!a.checked
        ? '<div class="actions"><button class="primary" id="wl-check-type" ' +
          (!hasBothChoices(a) ? "disabled" : "") +
          ">Kiểm tra đáp án</button></div>"
        : '<div class="grammar-result">' + feedback + "</div>") +
      "</section>" +
      (a.checked
        ? '<section class="step translation-step">' +
          '<div class="translation-editor" id="wl-translation-editor">' +
          '<div class="translation-entry">' +
          '<label class="translation-heading" for="wl-translation">Dịch sang tiếng Anh</label>' +
          '<textarea id="wl-translation" aria-describedby="wl-source-sentence" placeholder="Write your English sentence here…" ' +
          (a.revealed ? "readonly" : "") +
          ">" +
          esc(a.draft) +
          "</textarea>" +
          (!a.revealed
            ? '<div class="actions"><button class="primary" id="wl-check-translation" ' +
              (!a.draft.trim() ? "disabled" : "") +
              ">Kiểm tra</button></div>"
            : "") +
          "</div></div>" +
          model +
          "</section>"
        : "") +
      "</article>";

    // ==============================
    // EVENT HANDLERS
    // ==============================

    root.querySelectorAll("[data-grammar][data-choice]").forEach((btn) => {
      btn.onclick = () => {
        if (a.checked) return;

        const choice = btn.dataset.choice;
        const kind = btn.dataset.grammar;
        if (kind === "article") a.articleChoice = choice;
        if (kind === "form") a.formChoice = choice;

        persist();
        render();

        root
          .querySelector(
            '[data-grammar="' + kind + '"][data-choice="' + choice + '"]',
          )
          ?.focus({ preventScroll: true });
      };
    });

    if ($("check-type")) {
      $("check-type").onclick = () => {
        if (!hasBothChoices(a)) return;

        a.checked = true;

        setRecord(current, a);
        render();

        // Không cuộn về đầu bài hoặc đổi bố cục sau khi kiểm tra.
        // Desktop: đưa ô nhập vào tầm nhìn nếu cần; mobile giữ nguyên vị trí
        // để học sinh đọc kết quả trước, không tự bật bàn phím ảo.
        if (innerWidth > 650 && !matchMedia("(pointer: coarse)").matches) {
          $("translation")?.focus({ preventScroll: true });
          $("translation-editor")?.scrollIntoView({
            block: "nearest",
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          });
        }
      };
    }

    if ($("translation")) {
      $("translation").oninput = (e) => {
        a.draft = e.target.value;

        persist();

        if ($("check-translation")) {
          $("check-translation").disabled = !a.draft.trim();
        }
      };
    }

    // ==============================
    // CHECK TRANSLATION
    // ==============================

    if ($("check-translation")) {
      $("check-translation").onclick = async () => {
        if (!a.draft.trim()) return;

        // So sánh bản dịch với đáp án mẫu trước.
        const exact = norm(a.draft) === norm(current.answer);

        // Chỉ gọi AI nếu có API key
        // và bản dịch khác đáp án mẫu.
        const shouldReview = Boolean(GEMINI_API_KEY) && !exact;

        a.revealed = true;
        a.checking = shouldReview;
        a.reviewText = null;

        persist();
        render();

        root.querySelector(".model")?.scrollIntoView({
          block: "nearest",
          behavior: "smooth",
        });

        // Nếu bản dịch trùng đáp án mẫu
        // hoặc không có API key,
        // kết thúc ngay mà không gọi Gemini.

        if (!shouldReview) return;

        const session = state;

        const text = await evaluateTranslation(current, a.draft);

        // Không cập nhật nếu học viên
        // đã chuyển sang bộ câu khác.

        if (state !== session) return;

        a.checking = false;
        a.reviewText = text;

        persist();

        // Tránh render lại câu khác
        // trong lúc học viên đang luyện.

        if (getQ()?.id === current.id) {
          render();
        }
      };
    }

    root.querySelectorAll("[data-self]").forEach(
      (btn) =>
        (btn.onclick = () => {
          a.self = btn.dataset.self;

          setRecord(current, a);
          render();

          // toast(
          //   a.self === "correct"
          //     ? "Đã ghi nhận câu hoàn thành."
          //     : "Đã thêm câu vào danh sách ôn lại.",
          // );
        }),
    );

    $("prev").disabled = state.index === 0;
    $("next").disabled = !a.checked || !a.self;

    $("next").textContent =
      state.index === len - 1 ? "Hoàn thành bộ câu" : "Câu tiếp theo";
  }

  // ==============================
  // NAVIGATION
  // ==============================

  function go(dir) {
    state.index = Math.max(0, Math.min(state.ids.length, state.index + dir));

    persist();
    render();

    // Khi chuyển câu từ cuối bài, đưa câu hỏi mới trở lại tầm nhìn trên
    // cả desktop lẫn mobile, thay vì để trang ở vị trí đáp án cũ.
    $("exercise").scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  }

  $("group").onchange = (e) => {
    newSession(e.target.value, state.mode);
    render();
  };

  $("mode").onchange = (e) => {
    newSession(state.group, e.target.value);
    render();
  };

  $("restart").onclick = () => {
    if (confirm("Bắt đầu lại bộ câu hiện tại? Tiến độ tổng vẫn được giữ.")) {
      newSession(state.group, state.mode);
      render();

      toast("Đã bắt đầu bộ câu mới.");
    }
  };

  $("review").onclick = () => {
    newSession("review", state.mode);
    render();
  };

  $("reset-all").onclick = () => {
    if (confirm("Xóa toàn bộ tiến độ và câu cần ôn lại trên thiết bị này?")) {
      records = {};

      newSession("all", "shuffle");
      render();

      toast("Đã xóa tiến độ.");
    }
  };

  $("prev").onclick = () => go(-1);
  $("next").onclick = () => go(1);
  $("skip").onclick = () => go(1);

  render();
})();
