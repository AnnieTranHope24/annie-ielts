(function () {
  "use strict";

  const QUESTIONS = ANNIE_WRITING_QUESTIONS;

  const root = document.getElementById("page-writing");
  const $ = (id) => root.querySelector("#wl-" + id);

  const TYPES = {
    C: {
      name: "Đếm được",
      english: "Countable",
      symbol: "C",
    },
    U: {
      name: "Không đếm được",
      english: "Uncountable",
      symbol: "U",
    },
    X: {
      name: "Đặc biệt",
      english: "Special use",
      symbol: "★",
    },
  };

  const KEY = "annie-ielts-nouns-v1";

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
    ["Task 2 · Hai cách dùng", "Task 2 · Hai cách dùng"],
    ["Task 1 · Hai cách dùng", "Task 1 · Hai cách dùng"],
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

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ records, state }));
    } catch {}
  }

  function needsReview(id) {
    const r = records[id];

    return r && (r.typeCorrect === false || r.self === "review");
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
    attempt.checking = false;
  }

  function getQ() {
    return byId[state.ids[state.index]];
  }

  function getA() {
    const q = getQ();

    return q
      ? state.attempts[q.id] ||
          (state.attempts[q.id] = {
            choice: null,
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
- Từ khóa trọng tâm: "${q.lemma}" (Loại danh từ yêu cầu: ${TYPES[q.type].english}, Mạo từ gợi ý: ${q.article})
- Đáp án mẫu tham khảo: "${q.answer.replace(/\*\*/g, "")}"
- Câu dịch của học viên: "${draft}"

Yêu cầu trả lời ngắn gọn, súc tích bằng tiếng Việt (tối đa 4-5 dòng):
Xưng hô tôi và bạn
Đừng dùng dấu * ở câu trả lời
Không cần phần chào hỏi, hãy đi thẳng vào nhận xét gồm 3 ý dưới đây:
1. Đánh giá chung: Đạt / Gần đạt / Cần sửa (chấp nhận các cách diễn đạt tự nhiên khác miễn đúng ngữ pháp và sát nghĩa).
2. Kiểm tra danh từ & mạo từ: Học viên đã chia đúng dạng danh từ (${TYPES[q.type].name}) và mạo từ của từ "${q.lemma}" chưa?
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
      (r) => typeof r.typeCorrect === "boolean",
    );

    const done = Object.values(records).filter((r) => r.self);

    const review = QUESTIONS.filter((q) => needsReview(q.id)).length;

    $("completed").textContent = done.length + "/" + QUESTIONS.length;

    $("overall-meter").style.width =
      (done.length / QUESTIONS.length) * 100 + "%";

    $("overall-meter").parentElement.setAttribute(
      "aria-valuenow",
      Math.round((done.length / QUESTIONS.length) * 100),
    );

    $("type-accuracy").textContent = checked.length
      ? Math.round(
          (100 * checked.filter((r) => r.typeCorrect).length) / checked.length,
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
      typeCorrect: a.choice === q.type,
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
    return x === "Ø"
      ? "Ø · Không dùng a/an/the"
      : x === "A/AN"
        ? "A / AN"
        : x === "THE"
          ? "THE"
          : x;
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

    $("total-pill").textContent = QUESTIONS.length + " câu luyện";

    $("session-label").textContent =
      state.group === "all"
        ? "Luyện tổng hợp"
        : state.group === "review"
          ? "Ôn lại câu sai"
          : state.group;

    $("position").textContent = current
      ? "Câu " + (state.index + 1) + " / " + len
      : done + " / " + len + " đã hoàn thành";

    $("session-meter").style.width =
      (len ? ((current ? state.index : len) / len) * 100 : 0) + "%";

    $("nav").hidden = !current;

    // Hoàn thành bộ câu hoặc không có câu cần ôn.

    if (!current) {
      const correct = Object.entries(state.attempts).filter(
        ([id, a]) => a.checked && a.choice === byId[id].type,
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
          ? "Các câu phân loại sai hoặc cần luyện dịch lại sẽ xuất hiện ở đây."
          : "Bạn đã hoàn thành " +
            done +
            " / " +
            len +
            " câu.<br>Phân loại đúng: " +
            correct +
            " / " +
            classified +
            ".") +
        '</p><div class="empty-buttons">' +
        '<button id="wl-again" class="secondary">' +
        (len ? "Luyện lại bộ câu" : "Luyện tổng hợp") +
        '</button><button id="wl-finish-review" class="primary" ' +
        (QUESTIONS.some((q) => needsReview(q.id)) ? "" : "disabled") +
        ">Ôn câu sai</button></div></div>";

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

    const correct = a.choice === current.type;

    const choices = Object.entries(TYPES)
      .map(
        ([v, t]) =>
          '<button type="button" class="choice ' +
          (a.checked
            ? v === current.type
              ? "correct"
              : v === a.choice
                ? "wrong"
                : ""
            : a.choice === v
              ? "selected"
              : "") +
          '" data-choice="' +
          v +
          '" aria-pressed="' +
          (a.choice === v) +
          '" ' +
          (a.checked ? "disabled" : "") +
          '><span class="symbol">' +
          t.symbol +
          '</span><span><span class="choice-name">' +
          t.name +
          "</span><small>" +
          t.english +
          "</small></span></button>",
      )
      .join("");

    const explanation =
      current.note ||
      current.meaning ||
      (current.type === "C"
        ? "Danh từ chính có thể đếm được trong ngữ cảnh này."
        : current.type === "U"
          ? "Danh từ chính được dùng với nghĩa không đếm được trong ngữ cảnh này."
          : "Đây là cách dùng tập hợp hoặc cấu trúc đặc biệt.");

    const feedback = a.checked
      ? '<div class="feedback ' +
        (correct ? "" : "wrong") +
        '" role="status"><div class="feedback-head"><span>' +
        (correct ? "✓ Chính xác!" : "Đáp án: " + TYPES[current.type].name) +
        "</span>" +
        (correct ? " · " + TYPES[current.type].name : "") +
        '</div><p>Từ khóa: <span class="word">' +
        esc(current.lemma) +
        "</span></p><p>" +
        esc(explanation) +
        "</p></div>"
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
      ? '<div class="model"><div class="model-label">Đáp án mẫu ' +
        (exact ? "· Trùng khớp ✓" : "") +
        '</div><div class="model-sentence">' +
        rich(current.answer) +
        '</div><span class="article">' +
        esc(articleLabel(current.article)) +
        '</span><span class="article">' +
        TYPES[current.type].symbol +
        " · " +
        TYPES[current.type].name +
        "</span>" +
        (reviewBox ||
          "<p>" +
            (exact
              ? "Câu của bạn khớp với đáp án mẫu."
              : "Có thể có nhiều bản dịch đúng. Hãy kiểm tra ngữ pháp, nghĩa, mạo từ và dạng danh từ của câu bạn viết.") +
            "</p>") +
        '</div><div class="assessment">' +
        "<span>Bạn tự đánh giá bản dịch:</span>" +
        '<div class="assess-buttons">' +
        '<button class="secondary ' +
        (a.self === "correct" ? "selected" : "") +
        '" data-self="correct">✓ Đúng / tương đương</button>' +
        '<button class="secondary ' +
        (a.self === "review" ? "review-selected" : "") +
        '" data-self="review">Cần luyện lại</button>' +
        "</div></div>"
      : "";

    $("exercise").innerHTML =
      '<article class="exercise-card">' +
      '<div class="prompt">' +
      '<div class="eyebrow">' +
      '<span class="flag">VI</span> Câu tiếng Việt ' +
      '<span style="margin-left:auto;font-weight:600;color:var(--muted);letter-spacing:0;text-transform:none">' +
      esc(current.group) +
      '</span></div><p class="sentence">' +
      rich(current.vi) +
      '</p></div><section class="step">' +
      '<div class="step-heading">' +
      '<div class="step-badge">1</div>' +
      "<div><h3>Danh từ thuộc loại nào?</h3>" +
      "<p>Xét phần được tô màu trong câu.</p>" +
      '</div></div><div class="choices">' +
      choices +
      "</div>" +
      (!a.checked
        ? '<div class="actions">' +
          '<button class="primary" id="wl-check-type" ' +
          (!a.choice ? "disabled" : "") +
          ">Kiểm tra đáp án</button></div>"
        : "") +
      feedback +
      '</section><section class="step ' +
      (!a.checked ? "locked" : "") +
      '"><div class="step-heading">' +
      '<div class="step-badge">2</div>' +
      "<div><h3>Dịch câu sang tiếng Anh</h3><p>" +
      (a.checked
        ? "Sử dụng từ khóa và dạng danh từ phù hợp."
        : "Hoàn thành bước 1 để mở phần dịch câu.") +
      "</p></div>" +
      (!a.checked ? '<div class="locked-label">🔒 Chưa mở</div>' : "") +
      "</div>" +
      (a.checked
        ? '<label class="textarea-label" for="wl-translation">' +
          "<span>Bản dịch của bạn</span><span>EN</span>" +
          "</label>" +
          '<textarea id="wl-translation" placeholder="Write your English sentence here…" ' +
          (a.revealed ? "readonly" : "") +
          ">" +
          esc(a.draft) +
          "</textarea>" +
          (!a.revealed
            ? '<div class="actions">' +
              '<button class="primary" id="wl-check-translation" ' +
              (!a.draft.trim() ? "disabled" : "") +
              ">Kiểm tra</button></div>"
            : "") +
          model
        : "") +
      "</section></article>";

    // ==============================
    // EVENT HANDLERS
    // ==============================

    root.querySelectorAll("[data-choice]").forEach(
      (btn) =>
        (btn.onclick = () => {
          a.choice = btn.dataset.choice;

          persist();
          render();

          root.querySelector('[data-choice="' + a.choice + '"]')?.focus();
        }),
    );

    if ($("check-type")) {
      $("check-type").onclick = () => {
        if (!a.choice) return;

        a.checked = true;

        setRecord(current, a);
        render();

        $("translation")?.focus({
          preventScroll: true,
        });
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

          toast(
            a.self === "correct"
              ? "Đã ghi nhận câu hoàn thành."
              : "Đã thêm câu vào danh sách ôn lại.",
          );
        }),
    );

    $("prev").disabled = state.index === 0;
    $("next").disabled = !a.self;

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

    if (innerWidth < 650) {
      root.querySelector(".workspace-heading").scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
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
