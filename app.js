const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fa = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
function getXP() {
  return +(localStorage.getItem("kodestanXP") || 0);
}
function addXP(n) {
  localStorage.setItem("kodestanXP", getXP() + n);
  updateXP();
}
function updateXP() {
  $$("#xpTop").forEach((e) => (e.textContent = fa(getXP())));
}
updateXP();
const menu = $(".menu-toggle");
if (menu) menu.onclick = () => $(".mainnav").classList.toggle("open");
const sound = $("#soundBtn");
if (sound)
  sound.onclick = () => {
    sound.textContent = sound.textContent === "♫" ? "♪" : "♫";
    sound.classList.toggle("active");
  };

// Learn page: symbol descriptions and stepper
const symbolInfo = $("#symbolInfo");
if (symbolInfo) {
  const desc = {
    terminal: "بیضی برای مشخص کردن نقطه شروع یا پایان الگوریتم استفاده می‌شود.",
    io: "متوازی‌الاضلاع برای دریافت داده از کاربر یا نمایش نتیجه به کار می‌رود.",
    process: "مستطیل نشان‌دهنده انجام یک پردازش، محاسبه یا انتساب مقدار است.",
    decision: "لوزی برای بررسی شرط است و معمولاً دو مسیر بله و خیر دارد.",
    arrow: "پیکان جهت حرکت و ترتیب اجرای مراحل را نشان می‌دهد.",
  };
  $$("[data-symbol]").forEach(
    (b) =>
      (b.onclick = () =>
        (symbolInfo.textContent = "✨ " + desc[b.dataset.symbol])),
  );
}
const steps = [
  ["🟢", "شروع", "الگوریتم آماده اجرای دستورهاست."],
  ["⌨️", "دریافت عدد", "یک عدد از کاربر می‌گیریم؛ مثلاً ۵."],
  ["✖️", "محاسبه", "عدد را در ۲ ضرب می‌کنیم: ۵ × ۲ = ۱۰."],
  [
    "📣",
    "نمایش و پایان",
    "نتیجه یعنی ۱۰ نمایش داده می‌شود و الگوریتم تمام می‌شود.",
  ],
];
let step = 0;
function renderStep() {
  if (!$("#stepVisual")) return;
  $("#stepVisual").textContent = steps[step][0];
  $("#stepTitle").textContent = steps[step][1];
  $("#stepDesc").textContent = steps[step][2];
  $("#stepCount").textContent = `مرحله ${fa(step + 1)} از ${fa(steps.length)}`;
  $("#prevStep").disabled = step === 0;
  $("#nextStep").textContent =
    step === steps.length - 1 ? "از اول ↻" : "مرحله بعد ←";
}
if ($("#stepVisual")) {
  renderStep();
  $("#nextStep").onclick = () => {
    step = (step + 1) % steps.length;
    renderStep();
  };
  $("#prevStep").onclick = () => {
    step = Math.max(0, step - 1);
    renderStep();
  };
}

// Flowchart builder
if ($("#flowCanvas")) {
  let blocks = [],
    selected = -1;
  const canvas = $("#flowCanvas"),
    input = $("#blockText");
  const labels = {
    start: "شروع",
    input: "دریافت عدد",
    process: "عدد = عدد × ۲",
    decision: "عدد > ۰ ؟",
    output: "نمایش نتیجه",
  };
  function render() {
    canvas.innerHTML = "";
    if (!blocks.length) {
      canvas.innerHTML =
        '<div class="empty-state"><span>🧩</span><b>اینجا قراره الگوریتمت ساخته بشه!</b><small>از جعبه ابزار یک بلوک انتخاب کن.</small></div>';
    }
    blocks.forEach((b, i) => {
      if (i) {
        const arrow = document.createElement("div");
        arrow.className = "flow-connector";
        arrow.textContent = "↓";
        canvas.append(arrow);
      }
      const el = document.createElement("button");
      el.className = `flow-block ${b.type} ${selected === i ? "selected" : ""}`;
      el.textContent = b.text;
      el.onclick = () => {
        selected = i;
        input.disabled = false;
        input.value = b.text;
        $("#deleteBlock").disabled = false;
        render();
      };
      canvas.append(el);
    });
    if (selected < 0 || selected >= blocks.length) {
      selected = -1;
      input.disabled = true;
      input.value = "";
      $("#deleteBlock").disabled = true;
    }
  }
  $$("[data-add]").forEach(
    (b) =>
      (b.onclick = () => {
        const type = b.dataset.add;
        blocks.push({ type, text: labels[type] });
        selected = blocks.length - 1;
        render();
        input.disabled = false;
        input.value = blocks[selected].text;
        $("#deleteBlock").disabled = false;
        input.focus();
      }),
  );
  input.oninput = () => {
    if (selected >= 0) {
      blocks[selected].text = input.value;
      const els = $$(".flow-block", canvas);
      if (els[selected]) els[selected].textContent = input.value;
    }
  };
  $("#deleteBlock").onclick = () => {
    if (selected >= 0) {
      blocks.splice(selected, 1);
      selected = -1;
      render();
    }
  };
  $("#clearFlow").onclick = () => {
    blocks = [];
    selected = -1;
    render();
    $("#runOutput").innerHTML =
      "<b>📟 پنجره اجرا</b><p>نمودار پاک شد. از نو بساز!</p>";
  };
  $("#loadExample").onclick = () => {
    blocks = [
      { type: "start", text: "شروع" },
      { type: "input", text: "دریافت a" },
      { type: "input", text: "دریافت b" },
      { type: "process", text: "sum = a + b" },
      { type: "output", text: "نمایش sum" },
      { type: "start", text: "پایان" },
    ];
    selected = -1;
    render();
    $("#runOutput").innerHTML =
      "<b>✨ نمونه آماده بارگذاری شد!</b><p>این الگوریتم دو مقدار می‌گیرد، جمع می‌کند و نمایش می‌دهد. برای دیدن اجرای واقعی، دکمه اجرا را بزن.</p>";
    addXP(5);
  };
  $("#runFlow").onclick = async () => {
    if (blocks.length < 2) {
      $("#runOutput").innerHTML =
        "<b>⚠️ نمودار ناقصه!</b><p>حداقل یک بلوک شروع و یک مرحله دیگر اضافه کن.</p>";
      return;
    }
    let vars = {},
      log = [],
      ok = true;
    const toAscii = (x) =>
      x
        .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
        .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
    for (const b of blocks) {
      let t = b.text.trim();
      if (b.type === "start") {
        log.push("🔹 " + t);
        continue;
      }
      if (b.type === "input") {
        let m = t.match(/^دریافت\s+([a-zA-Z_][\w]*)$/);
        let name = m ? m[1] : "x";
        let raw = prompt("مقدار ورودی برای " + name + " را وارد کن:");
        if (raw === null) {
          ok = false;
          log.push("⏸ اجرای الگوریتم لغو شد.");
          break;
        }
        let val = Number(toAscii(raw));
        vars[name] = Number.isFinite(val) ? val : raw;
        log.push("📥 " + name + " = " + raw);
        continue;
      }
      if (b.type === "process") {
        let m = t.match(/^([a-zA-Z_][\w]*)\s*=\s*(.+)$/);
        if (!m) {
          log.push("⚠️ دستور پردازش قابل تشخیص نیست: " + t);
          ok = false;
          break;
        }
        try {
          let keys = Object.keys(vars),
            values = keys.map((k) => vars[k]);
          let result = Function(...keys, "return (" + m[2] + ")")(...values);
          if (typeof result !== "number" || !Number.isFinite(result)) throw 0;
          vars[m[1]] = result;
          log.push("⚙️ " + m[1] + " = " + result);
        } catch (e) {
          log.push(
            "⚠️ عبارت محاسباتی نامعتبر است یا متغیر تعریف نشده: " + m[2],
          );
          ok = false;
          break;
        }
        continue;
      }
      if (b.type === "decision") {
        let m = t
          .replace(/[؟?]/g, "")
          .match(/^(.+?)\s*(>=|<=|==|!=|>|<)\s*(.+)$/);
        if (!m) {
          log.push("⚠️ شرط را به شکل x > 0 بنویس.");
          ok = false;
          break;
        }
        let left = Number(vars[m[1].trim()] ?? m[1]),
          right = Number(vars[m[3].trim()] ?? m[3]),
          op = m[2],
          res =
            op === ">"
              ? left > right
              : op === "<"
                ? left < right
                : op === ">="
                  ? left >= right
                  : op === "<="
                    ? left <= right
                    : op === "=="
                      ? left == right
                      : left != right;
        log.push("🔀 نتیجه شرط: " + (res ? "درست" : "نادرست"));
        continue;
      }
      if (b.type === "output") {
        let m = t.match(/^نمایش\s+(.+)$/);
        let key = m ? m[1].trim() : t.replace(/^نمایش\s*/, "");
        let value = Object.prototype.hasOwnProperty.call(vars, key)
          ? vars[key]
          : key;
        log.push("📣 خروجی: " + value);
        continue;
      }
    }
    $("#runOutput").innerHTML =
      "<b>" +
      (ok ? "✅ اجرای الگوریتم تمام شد" : "⚠️ اجرای الگوریتم متوقف شد") +
      "</b><p>" +
      log
        .map((x) => x.replace(/</g, "&lt;").replace(/>/g, "&gt;"))
        .join("<br>") +
      "</p><p>متغیرها: " +
      Object.entries(vars)
        .map(([k, v]) => k + " = " + v)
        .join("، ") +
      "</p>";
    if (ok) addXP(3);
  };
  render();
}

// Missions quiz
if ($("#questionText")) {
  const questions = [
    [
      "کدام نماد برای بررسی یک شرط به کار می‌رود؟",
      ["بیضی", "لوزی", "مستطیل", "متوازی‌الاضلاع"],
      1,
      "لوزی مسیر اجرای الگوریتم را بر اساس درست یا نادرست بودن شرط مشخص می‌کند.",
    ],
    [
      "در یک فلوچارت، پیکان چه چیزی را نشان می‌دهد؟",
      ["جهت جریان مراحل", "مقدار متغیر", "پایان برنامه", "نوع داده"],
      0,
      "پیکان ترتیب و جهت حرکت بین نمادها را مشخص می‌کند.",
    ],
    [
      "کدام گزینه تعریف مناسب‌تری برای الگوریتم است؟",
      [
        "یک زبان برنامه‌نویسی",
        "مجموعه دستورهای مرتب برای حل مسئله",
        "یک قطعه سخت‌افزاری",
        "یک نوع حافظه",
      ],
      1,
      "الگوریتم راه‌حل مرحله‌به‌مرحله و پایان‌پذیر یک مسئله است.",
    ],
    [
      "برای نمایش نتیجه به کاربر از کدام نوع نماد استفاده می‌کنیم؟",
      ["تصمیم", "پردازش", "ورودی/خروجی", "شروع/پایان"],
      2,
      "نماد ورودی/خروجی برای دریافت داده یا نمایش نتیجه استفاده می‌شود.",
    ],
    [
      "اگر عددی را ۳ واحد افزایش دهیم و سپس در ۲ ضرب کنیم، برای عدد ۴ چه خروجی داریم؟",
      ["۱۰", "۱۴", "۸", "۱۲"],
      1,
      "۴ + ۳ = ۷ و ۷ × ۲ = ۱۴.",
    ],
    [
      "کدام ویژگی برای الگوریتم ضروری است؟",
      ["بی‌نهایت بودن", "مبهم بودن", "پایان‌پذیر بودن", "نداشتن ترتیب"],
      2,
      "الگوریتم باید پس از تعداد محدودی مرحله پایان یابد.",
    ],
    [
      "اگر شرط x > 5 برای x=3 بررسی شود، نتیجه چیست؟",
      ["درست", "نادرست", "خطا", "پایان"],
      1,
      "۳ بزرگ‌تر از ۵ نیست؛ پس شرط نادرست است.",
    ],
    [
      "کدام ترتیب برای یک الگوریتم ساده منطقی‌تر است؟",
      [
        "پایان، ورودی، شروع",
        "شروع، ورودی، پردازش، خروجی، پایان",
        "پردازش، شروع، پایان",
        "خروجی، ورودی، شروع",
      ],
      1,
      "معمولاً الگوریتم با شروع آغاز می‌شود، داده می‌گیرد، پردازش می‌کند و نتیجه را نمایش می‌دهد.",
    ],
  ];
  let qi = 0,
    score = 0,
    answered = false;
  function showQ() {
    let q = questions[qi];
    $("#qIndex").textContent = fa(qi + 1);
    $("#qTag").textContent = `سؤال ${fa(qi + 1)}`;
    $("#questionText").textContent = q[0];
    $("#quizProgress").style.width = ((qi + 1) / questions.length) * 100 + "%";
    $("#feedback").textContent = "یکی از گزینه‌ها رو انتخاب کن 🌟";
    $("#feedback").className = "feedback";
    $("#nextQuestion").disabled = true;
    $("#nextQuestion").textContent =
      qi === questions.length - 1 ? "دیدن نتیجه 🏆" : "سؤال بعدی ←";
    answered = false;
    $("#answers").innerHTML = "";
    q[1].forEach((a, i) => {
      let b = document.createElement("button");
      b.className = "answer-option";
      b.textContent = a;
      b.onclick = () => {
        if (answered) return;
        answered = true;
        $$(".answer-option").forEach((x) => (x.disabled = true));
        if (i === q[2]) {
          score++;
          b.classList.add("correct");
          $("#feedback").textContent = "آفرین! جواب درست بود 🎉";
          addXP(3);
        } else {
          b.classList.add("incorrect");
          $$(".answer-option")[q[2]].classList.add("correct");
          $("#feedback").textContent = "این بار نشد؛ " + q[3];
        }
        $("#nextQuestion").disabled = false;
      };
      $("#answers").append(b);
    });
  }
  showQ();
  $("#nextQuestion").onclick = () => {
    if (qi < questions.length - 1) {
      qi++;
      showQ();
    } else {
      $("#questionText").textContent =
        `آزمون تموم شد! امتیازت ${fa(score)} از ${fa(questions.length)} شد.`;
      $("#answers").innerHTML = "";
      $("#feedback").textContent =
        score >= 6
          ? "تو یک کُدباز حرفه‌ای هستی! 🏆"
          : "تمرین بیشتر یعنی پیشرفت بیشتر 💜";
      $("#nextQuestion").textContent = "دوباره امتحان کن";
      $("#nextQuestion").disabled = false;
      $("#nextQuestion").onclick = () => {
        qi = 0;
        score = 0;
        showQ();
      };
    }
  };
  $("#restartQuiz").onclick = () => {
    qi = 0;
    score = 0;
    showQ();
  };
}
$$("[data-tab]").forEach(
  (b) =>
    (b.onclick = () => {
      $$("[data-tab]").forEach((x) => x.classList.toggle("active", x === b));
      $$(".mission-section").forEach((x) =>
        x.classList.toggle("active", x.id === b.dataset.tab + "Tab"),
      );
    }),
);
if ($("#checkTrace"))
  $("#checkTrace").onclick = () => {
    let v = Number($("#traceAnswer").value);
    $("#traceFeedback").textContent =
      v === 14
        ? "درست گفتی! ۴+۳=۷ و ۷×۲=۱۴. ⭐"
        : "یه بار دیگه خط به خط حساب کن: اول ۴+۳، بعد حاصل ×۲.";
    if (v === 14) addXP(5);
  };
$$("[data-debug]").forEach(
  (b) =>
    (b.onclick = () => {
      $("#debugFeedback").textContent =
        b.dataset.debug === "3"
          ? "آفرین! باید عدد را در ۲ ضرب کنیم، نه اینکه ۲ واحد به آن اضافه کنیم. 🐛"
          : "این خط درست است؛ به خط پردازش دقت کن.";
      if (b.dataset.debug === "3") addXP(5);
    }),
);

// Game navigation: switch between the three game panels
if ($$(".game-switch [data-game]").length) {
  $$(".game-switch [data-game]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const target = btn.dataset.game;
      $$(".game-switch [data-game]").forEach((x) =>
        x.classList.toggle("active", x === btn),
      );
      $$(".game-panel").forEach((panel) =>
        panel.classList.toggle(
          "active",
          panel.id ===
            (target === "order"
              ? "orderGame"
              : target === "number"
                ? "numberGame"
                : "memoryGame"),
        ),
      );
    }),
  );
}

// Games: order challenge
if ($("#orderCards")) {
  const sets = [
    ["شروع", "دریافت عدد", "بررسی زوج بودن", "نمایش نتیجه", "پایان"],
    ["شروع", "دریافت دو عدد", "محاسبه مجموع", "نمایش مجموع", "پایان"],
    ["شروع", "دریافت عدد", "محاسبه مربع عدد", "نمایش مربع", "پایان"],
  ];
  let setIndex = 0,
    orderStep = 0;
  function buildOrder() {
    orderStep = 0;
    let items = sets[setIndex]
      .map((t, i) => ({ t, i }))
      .sort(() => Math.random() - 0.5);
    $("#orderResult").textContent = "اولین مرحله رو انتخاب کن!";
    $("#orderCards").innerHTML = "";
    items.forEach((item) => {
      let b = document.createElement("button");
      b.className = "order-card";
      b.textContent = item.t;
      b.onclick = () => {
        if (b.classList.contains("chosen")) return;
        if (item.i === orderStep) {
          b.classList.add("chosen");
          b.textContent = fa(orderStep + 1) + " · " + item.t;
          orderStep++;
          $("#orderResult").textContent =
            orderStep === 5
              ? "🎉 عالی! الگوریتم رو درست مرتب کردی!"
              : "درسته! مرحله بعدی رو پیدا کن.";
          if (orderStep === 5) addXP(10);
        } else {
          $("#orderResult").textContent =
            "اوه! این مرحله هنوز نوبتش نیست. به ترتیب فکر کن 🙂";
        }
      };
      $("#orderCards").append(b);
    });
  }
  buildOrder();
  $("#newOrder").onclick = () => {
    setIndex = (setIndex + 1) % sets.length;
    buildOrder();
  };
}
// Number guessing game
if ($("#guessBtn")) {
  let secret = 1 + Math.floor(Math.random() * 20),
    tries = 0;
  function reset() {
    secret = 1 + Math.floor(Math.random() * 20);
    tries = 0;
    $("#guessInput").value = "";
    $("#numberHint").textContent = "یه عدد توی ذهنمه... حدس بزن!";
    $("#guessCount").textContent = "تعداد تلاش: ۰";
  }
  $("#guessBtn").onclick = () => {
    let v = Number($("#guessInput").value);
    if (v < 1 || v > 20 || !Number.isInteger(v)) {
      $("#numberHint").textContent = "یک عدد صحیح بین ۱ تا ۲۰ وارد کن!";
      return;
    }
    tries++;
    $("#guessCount").textContent = "تعداد تلاش: " + fa(tries);
    if (v === secret) {
      $("#numberHint").textContent = `درست حدس زدی! عدد ${fa(secret)} بود. 🎉`;
      addXP(Math.max(2, 10 - tries));
    } else
      $("#numberHint").textContent =
        v < secret ? "عدد من بزرگ‌تره ⬆️" : "عدد من کوچک‌تره ⬇️";
  };
  $("#resetGuess").onclick = reset;
  $("#guessInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("#guessBtn").click();
  });
}
// Hidden word game
if ($("#wordLetters")) {
  const words = [
    {
      answer: "الگوریتم",
      clues: [
        "مجموعه‌ای از دستورهای مرتب برای حل یک مسئله",
        "باید مرحله‌به‌مرحله و پایان‌پذیر باشد",
        "در فلوچارت هم می‌توان آن را نمایش داد",
      ],
      hint: "با «ا» شروع می‌شود.",
    },
    {
      answer: "فلوچارت",
      clues: [
        "نمایش تصویری مراحل یک الگوریتم",
        "از شکل‌هایی مثل بیضی، مستطیل و لوزی ساخته می‌شود",
        "پیکان‌ها ترتیب مراحل را نشان می‌دهند",
      ],
      hint: "با «ف» شروع می‌شود.",
    },
    {
      answer: "متغیر",
      clues: [
        "برای نگهداری یک مقدار در برنامه به کار می‌رود",
        "مقدارش می‌تواند تغییر کند",
        "مثلاً x می‌تواند نام آن باشد",
      ],
      hint: "با «م» شروع می‌شود.",
    },
    {
      answer: "پردازش",
      clues: [
        "یکی از مرحله‌های اصلی الگوریتم",
        "در فلوچارت معمولاً با مستطیل نشان داده می‌شود",
        "محاسبه یا انجام عملیات در این مرحله است",
      ],
      hint: "با «پ» شروع می‌شود.",
    },
    {
      answer: "خروجی",
      clues: [
        "نتیجه‌ای که برنامه به کاربر نشان می‌دهد",
        "در کنار ورودی قرار می‌گیرد",
        "مثلاً نمایش حاصل جمع دو عدد",
      ],
      hint: "با «خ» شروع می‌شود.",
    },
  ];
  let index = 0,
    selected = [],
    clueIndex = 0,
    completed = new Set();
  const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);
  function renderWord() {
    const w = words[index];
    selected = [];
    clueIndex = 0;
    $("#wordLevel").textContent =
      `مرحله ${fa(index + 1)} از ${fa(words.length)}`;
    $("#wordClue").textContent = "💡 " + w.clues[0];
    $("#wordFeedback").textContent = "حروف را به ترتیب انتخاب کن.";
    $("#wordSlots").innerHTML = "";
    for (let i = 0; i < w.answer.length; i++) {
      let slot = document.createElement("span");
      slot.className = "word-slot";
      slot.textContent = "؟";
      $("#wordSlots").append(slot);
    }
    $("#wordLetters").innerHTML = "";
    const letters = shuffle([...w.answer]);
    letters.forEach((letter, i) => {
      const b = document.createElement("button");
      b.className = "word-letter";
      b.textContent = letter;
      b.dataset.index = i;
      b.onclick = () => {
        if (b.disabled || selected.length >= w.answer.length) return;
        b.disabled = true;
        selected.push({ letter, index: i });
        renderSlots();
      };
      $("#wordLetters").append(b);
    });
    $("#wordCheck").textContent =
      index === words.length - 1 ? "بررسی جواب ✓" : "بررسی جواب ✓";
  }
  function renderSlots() {
    $$(".word-slot").forEach(
      (el, i) => (el.textContent = selected[i]?.letter || "؟"),
    );
  }
  $("#wordClear").onclick = () => {
    selected = [];
    $$(".word-letter").forEach((b) => (b.disabled = false));
    renderSlots();
    $("#wordFeedback").textContent = "حروف پاک شدند؛ دوباره امتحان کن.";
  };
  $("#wordHint").onclick = () => {
    const w = words[index];
    if (clueIndex < w.clues.length - 1) {
      clueIndex++;
      $("#wordClue").textContent = "💡 " + w.clues[clueIndex];
    } else $("#wordClue").textContent = "💡 " + w.hint;
  };
  $("#wordCheck").onclick = () => {
    const guess = selected.map((x) => x.letter).join("");
    const w = words[index];
    if (guess === w.answer) {
      if (!completed.has(index)) {
        completed.add(index);
        addXP(5);
      }
      $("#wordFeedback").textContent = "آفرین! کلمه رو پیدا کردی 🎉";
      if (index < words.length - 1) {
        $("#wordCheck").textContent = "مرحله بعدی ←";
        $("#wordCheck").onclick = () => {
          index++;
          renderWord();
          $("#wordCheck").onclick = checkWord;
        };
      } else {
        $("#wordFeedback").textContent =
          "🏆 همه کلمه‌ها رو پیدا کردی! عالی بود!";
        $("#wordCheck").textContent = "شروع دوباره ↻";
        $("#wordCheck").onclick = () => {
          index = 0;
          completed.clear();
          renderWord();
          $("#wordCheck").onclick = checkWord;
        };
      }
    } else
      $("#wordFeedback").textContent =
        "هنوز درست نیست؛ به راهنمایی‌ها دقت کن 🙂";
  };
  function checkWord() {
    const guess = selected.map((x) => x.letter).join("");
    const w = words[index];
    if (guess === w.answer) {
      if (!completed.has(index)) {
        completed.add(index);
        addXP(5);
      }
      $("#wordFeedback").textContent = "آفرین! کلمه رو پیدا کردی 🎉";
      if (index < words.length - 1) {
        $("#wordCheck").textContent = "مرحله بعدی ←";
        $("#wordCheck").onclick = () => {
          index++;
          renderWord();
          $("#wordCheck").onclick = checkWord;
        };
      } else {
        $("#wordFeedback").textContent =
          "🏆 همه کلمه‌ها رو پیدا کردی! عالی بود!";
        $("#wordCheck").textContent = "شروع دوباره ↻";
        $("#wordCheck").onclick = () => {
          index = 0;
          completed.clear();
          renderWord();
          $("#wordCheck").onclick = checkWord;
        };
      }
    } else
      $("#wordFeedback").textContent =
        "هنوز درست نیست؛ به راهنمایی‌ها دقت کن 🙂";
  }
  $("#wordCheck").onclick = checkWord;
  renderWord();
}
