/* Nadaku HSK 6 strategy course: screens for the lessons and drills in course.js.
   Routes: #course (lesson list), #course/l5 (lesson), #course/l5.d1 (drill), #course/l5.d1.x (retry the missed items).
   A lesson page shows notes, then worked examples (answer and thinking closed until asked), then drills.
   Drills marked optional (the typing ones) do not count towards finishing a lesson.
   A lesson can also have one "endless" drill (#course/l1.g1): course_gen.js builds new items for every round.
   Progress lives in state.course. The summary (缩写) score is an automatic estimate from key points, length and title. */
"use strict";

const COURSE_TEXT = {
  id: {
    title: "Kursus strategi HSK 6",
    lead: "Satu pelajaran untuk setiap bagian ujian: catatan singkat, contoh soal dengan jawaban dan cara berpikirnya, lalu latihan pendek. Bagian menulis bisa diselesaikan tanpa mengetik.",
    card: "Kursus strategi HSK 6",
    cardSub: "Untuk setiap bagian ujian: pelajaran, contoh soal dengan jawaban, lalu latihan pendek. Menulis bisa dipelajari tanpa mengetik.",
    open: "Buka kursus",
    lessons: "pelajaran",
    lesson: "Pelajaran",
    of: "dari",
    doneCount: "selesai",
    resume: "Lanjutkan",
    start: "Mulai",
    again: "Ulangi",
    done: "Selesai",
    best: "terbaik",
    notStarted: "Belum mulai",
    notes: "Catatan",
    drills: "Latihan",
    items: "soal",
    retryMissed: "Ulangi yang salah",
    endless: "Soal baru setiap ronde",
    endlessNote: "Setiap ronde disusun baru dari {p} pola kesalahan dan {n} kalimat berbeda, jadi kalimat yang sama lama tidak muncul lagi. Tidak dihitung untuk menyelesaikan pelajaran.",
    endlessWordNote: "Setiap ronde mengambil soal baru dari {n} soal dalam {p} kelompok kata yang mirip; soal yang sama baru muncul lagi sesudah semuanya lewat. Satu rumpang per soal (di ujian 3-5 rumpang sekaligus). Tidak dihitung untuk menyelesaikan pelajaran.",
    endlessTag: "soal baru setiap ronde",
    newRound: "Ronde baru",
    lastScore: "terakhir",
    check: "Periksa",
    next: "Lanjut",
    finish: "Lihat hasil",
    correct: "Benar",
    wrong: "Belum tepat",
    answer: "Jawaban",
    why: "Alasan",
    fix: "Perbaikan",
    type: "Jenis",
    judgeAsk: "Apakah kalimat ini benar?",
    judgeOk: "Benar",
    judgeBad: "Ada kesalahan",
    judgeFine: "Kalimat ini benar.",
    insertIns: "Pilih kalimat yang cocok untuk setiap nomor.",
    blank: "Nomor",
    play: "Putar",
    playAgain: "Putar lagi",
    playing: "Sedang diputar",
    listenIns: "Dengarkan, lalu pilih pernyataan yang sesuai. Di ujian audio hanya diputar sekali.",
    transcript: "Teks audio",
    readTime: "Waktu baca",
    readIns: "Baca ceritanya tanpa mencatat. Saat kamu mulai menulis, teks disembunyikan.",
    lengthGoal: "Panjang ringkasan",
    writeNow: "Mulai menulis",
    writeIns: "Tulis ringkasannya dengan kata-katamu sendiri. Beri judul. Jangan menambah pendapat.",
    titleLabel: "Judul",
    bodyLabel: "Ringkasan",
    chars: "karakter",
    target: "target",
    estimate: "Perkiraan",
    estimateNote: "Perkiraan otomatis dari isi, panjang dan judul. Tata bahasa dan gaya tidak diperiksa, jadi bandingkan sendiri dengan contoh jawaban.",
    points: "Poin isi",
    length: "Panjang",
    hasTitle: "Judul ada",
    noTitle: "Judul belum ada",
    yours: "Tulisanmu",
    model: "Contoh jawaban",
    original: "Teks asli",
    result: "Hasil",
    scoreLine: "poin",
    resultGood: "Bagian ini sudah kuat. Lanjut ke pelajaran berikutnya.",
    resultMid: "Hampir. Ulangi soal yang salah sampai alasannya jelas.",
    resultLow: "Baca lagi catatannya, lalu ulangi latihan ini.",
    backLesson: "Kembali ke pelajaran",
    nextLesson: "Pelajaran berikutnya",
    prevLesson: "Sebelumnya",
    byPart: "Hasil per bagian",
    part: "Bagian",
    startWith: "Dahulukan",
    noWeak: "Tes singkat ini tidak menunjukkan bagian yang lemah. Lanjut ke simulasi berwaktu.",
    openMock: "Buka simulasi HSK 6",
    mockDone: "Simulasi penuh terakhir",
    mockNone: "Belum ada simulasi penuh HSK 6 yang selesai.",
    honest: "Semua soal di kursus ini adalah soal latihan asli Nadaku dan bukan soal resmi. Nilai ringkasan adalah perkiraan otomatis. Audio memakai suara perangkat.",
    notFound: "Pelajaran tidak ditemukan.",
    examples: "Contoh soal dan jawaban",
    examplesSub: "Coba jawab dulu di kepala, lalu buka jawabannya. Tidak ada yang perlu diketik.",
    example: "Contoh",
    reveal: "Lihat jawaban dan cara berpikir",
    optional: "Opsional",
    optionalNote: "Latihan mengetik bersifat opsional: pelajaran ini selesai tanpa itu. Ujian asli tetap meminta sekitar 400 karakter tulisan, jadi tulis paling sedikit dua ringkasan penuh sebelum hari ujian.",
    listenAsk: "Dengarkan, lalu jawab pertanyaannya. Di ujian audio hanya diputar sekali.",
    sameAudio: "Audio yang sama dengan soal sebelumnya. Putar lagi hanya kalau perlu.",
    transcriptLater: "Teks audio muncul sesudah soal terakhir untuk audio ini.",
    partListen: "Menyimak",
    partRead: "Membaca",
    partWrite: "Menulis",
    partLink: "Pelajaran + contoh",
    exam: "Ujian",
    pace: "Sisa waktu menurut tempo ujian",
    timeUsed: "Waktu",
    examPace: "tempo ujian",
    overTime: "soal melewati tempo ujian",
    onPace: "semua soal dalam tempo ujian",
    paceOff: "Jam mati",
    paceToggle: "Ketuk untuk menyalakan atau mematikan jam",
  },
  en: {
    title: "HSK 6 strategy course",
    lead: "One lesson for every part of the paper: short notes, worked examples with the answer and the thinking, then a short drill. The writing part can be finished without typing.",
    card: "HSK 6 strategy course",
    cardSub: "For every part of the paper: a lesson, worked examples with answers, then a short drill. Writing can be learned without typing.",
    open: "Open the course",
    lessons: "lessons",
    lesson: "Lesson",
    of: "of",
    doneCount: "done",
    resume: "Continue",
    start: "Start",
    again: "Redo",
    done: "Done",
    best: "best",
    notStarted: "Not started",
    notes: "Notes",
    drills: "Drills",
    items: "items",
    retryMissed: "Retry the missed ones",
    endless: "New questions every round",
    endlessNote: "Every round is built fresh from {p} fault patterns and {n} different sentences, so the same sentence does not come back for a long time. It does not count towards finishing the lesson.",
    endlessWordNote: "Every round takes new questions from {n} questions in {p} groups of look-alike words; a question only comes back after all the others. One blank per question (the exam asks 3-5 blanks at once). It does not count towards finishing the lesson.",
    endlessTag: "new questions every round",
    newRound: "New round",
    lastScore: "last",
    check: "Check",
    next: "Next",
    finish: "See result",
    correct: "Correct",
    wrong: "Not quite",
    answer: "Answer",
    why: "Why",
    fix: "Fix",
    type: "Type",
    judgeAsk: "Is this sentence correct?",
    judgeOk: "Correct",
    judgeBad: "Has a fault",
    judgeFine: "This sentence is correct.",
    insertIns: "Choose the sentence that fits each number.",
    blank: "Blank",
    play: "Play",
    playAgain: "Play again",
    playing: "Playing",
    listenIns: "Listen, then choose the statement that matches. In the exam the audio plays once.",
    transcript: "Audio text",
    readTime: "Reading time",
    readIns: "Read the story without taking notes. When you start writing, the text is hidden.",
    lengthGoal: "Summary length",
    writeNow: "Start writing",
    writeIns: "Write the summary in your own words. Give it a title. Add no opinion.",
    titleLabel: "Title",
    bodyLabel: "Summary",
    chars: "characters",
    target: "target",
    estimate: "Estimate",
    estimateNote: "An automatic estimate from content, length and title. Grammar and style are not checked, so compare your text with the model answer yourself.",
    points: "Key points",
    length: "Length",
    hasTitle: "Title present",
    noTitle: "No title yet",
    yours: "Your text",
    model: "Model answer",
    original: "Original text",
    result: "Result",
    scoreLine: "points",
    resultGood: "This part is solid. Move on to the next lesson.",
    resultMid: "Close. Retry the missed items until the reason is clear.",
    resultLow: "Read the notes again, then redo this drill.",
    backLesson: "Back to the lesson",
    nextLesson: "Next lesson",
    prevLesson: "Previous",
    byPart: "Result by part",
    part: "Part",
    startWith: "Take first",
    noWeak: "This short test showed no weak part. Go on to the timed mock.",
    openMock: "Open the HSK 6 mock",
    mockDone: "Latest full mock",
    mockNone: "No full HSK 6 mock finished yet.",
    honest: "Every item in this course is an original Nadaku practice item, not an official one. The summary score is an automatic estimate. Audio uses the device voice.",
    notFound: "Lesson not found.",
    examples: "Worked examples",
    examplesSub: "Try it in your head first, then open the answer. Nothing to type.",
    example: "Example",
    reveal: "Show the answer and the thinking",
    optional: "Optional",
    optionalNote: "The typing drills are optional: this lesson is finished without them. The real exam still asks for about 400 written characters, so write at least two full summaries before exam day.",
    listenAsk: "Listen, then answer the question. In the exam the audio plays once.",
    sameAudio: "The same audio as the question before. Play it again only if you need to.",
    transcriptLater: "The audio text appears after the last question for this audio.",
    partListen: "Listening",
    partRead: "Reading",
    partWrite: "Writing",
    partLink: "Lesson + examples",
    exam: "Exam",
    pace: "Time left at exam pace",
    timeUsed: "Time",
    examPace: "exam pace",
    overTime: "questions over exam pace",
    onPace: "every question inside exam pace",
    paceOff: "Clock off",
    paceToggle: "Tap to switch the clock on or off",
  },
};

function kt(key) {
  return COURSE_TEXT[state.lang][key] ?? COURSE_TEXT.en[key] ?? key;
}

// Course text is either a plain string (Chinese) or an { id, en } pair.
function cl(value) {
  return typeof value === "string" ? value : value[state.lang] ?? value.en;
}

// Escaped text with every Chinese run tagged so it gets the Chinese font and voice.
function cz(value) {
  return esc(cl(value)).replace(/[\u3400-\u9fff][\u3000-\u303f\u3400-\u9fff\uff00-\uffef“”…—·]*/g, (run) => `<span lang="zh-CN">${run}</span>`);
}

// ---------- progress ----------
function courseState() {
  if (!state.course || typeof state.course !== "object") {
    state.course = {};
  }
  const store = state.course;
  for (const key of ["best", "lastPct", "missed", "texts", "gen", "genRun"]) {
    if (!store[key] || typeof store[key] !== "object") {
      store[key] = {};
    }
  }
  return store;
}

function courseLesson(id) {
  return COURSE.lessons.find((lesson) => lesson.id === id) || null;
}

// One drill of a lesson: a fixed one, or the lesson's "new questions every round" drill.
function courseLessonDrill(lesson, id) {
  return lesson.drills.find((d) => d.id === id) || (lesson.endless && lesson.endless.id === id ? lesson.endless : null);
}

function courseDrill(id) {
  for (const lesson of COURSE.lessons) {
    const drill = courseLessonDrill(lesson, id);
    if (drill) {
      return { lesson, drill };
    }
  }
  return null;
}

function courseLessonNumber(lesson) {
  return COURSE.lessons.indexOf(lesson);
}

function courseMockAttempt() {
  return (state.examAttempts || []).filter((a) => a.level === 6 && a.mode === "full").slice(-1)[0] || null;
}

// Drills that count towards finishing a lesson. Typing drills are marked optional and are left out.
function courseRequiredDrills(lesson) {
  const required = lesson.drills.filter((drill) => !drill.optional);
  return required.length ? required : lesson.drills;
}

// { done, attempted, total, best } for one lesson. The mock lesson is done once a full HSK 6 mock is finished.
function courseLessonStatus(lesson) {
  if (lesson.mock) {
    const attempt = courseMockAttempt();
    return { done: Boolean(attempt), attempted: attempt ? 1 : 0, total: 1, best: null };
  }
  const store = courseState();
  const required = courseRequiredDrills(lesson);
  const bests = required.map((drill) => store.best[drill.id]).filter((value) => typeof value === "number");
  return {
    done: bests.length === required.length,
    attempted: bests.length,
    total: required.length,
    best: bests.length ? Math.min(...bests) : null,
  };
}

// The lesson to continue with: the one last opened if it is unfinished, otherwise the next unfinished one.
function courseNextLesson() {
  const lessons = COURSE.lessons;
  const lastIndex = Math.max(0, lessons.findIndex((lesson) => lesson.id === courseState().last));
  const ordered = lessons.slice(lastIndex).concat(lessons.slice(0, lastIndex));
  return ordered.find((lesson) => !courseLessonStatus(lesson).done) || null;
}

// ---------- scoring ----------
function courseItemWeight(item) {
  return item.k === "insert" ? item.a.length : item.k === "summary" ? 5 : 1;
}

// Summary estimate: 70% key-point coverage, 20% length inside the target range, 10% a title. Under 10 characters scores 0.
function courseSummaryScore(item, title, body) {
  const text = String(body || "");
  const chars = charCount(text);
  const real = chars >= 10;
  const hits = item.points.map((point) => real && point.need.every((group) => group.some((variant) => text.includes(variant))));
  const coverage = hits.filter(Boolean).length / item.points.length;
  let lengthFactor = 0;
  if (real) {
    lengthFactor = chars < item.min ? chars / item.min : chars > item.max ? Math.max(0, 1 - (chars - item.max) / item.max) : 1;
  }
  const hasTitle = real && charCount(title) > 0;
  const score = real ? 0.7 * coverage + 0.2 * lengthFactor + (hasTitle ? 0.1 : 0) : 0;
  return { score, chars, hits, coverage, lengthFactor, hasTitle };
}

// Score between 0 and 1. Responses: judge → boolean, mc → option index, insert → option index per blank, summary → { title, body }.
function courseScoreItem(item, response) {
  if (item.k === "judge") {
    return response === item.ok ? 1 : 0;
  }
  if (item.k === "mc") {
    return response === item.a ? 1 : 0;
  }
  if (item.k === "insert") {
    const chosen = Array.isArray(response) ? response : [];
    return item.a.filter((option, blank) => chosen[blank] === option).length / item.a.length;
  }
  if (item.k === "summary") {
    return courseSummaryScore(item, response && response.title, response && response.body).score;
  }
  return 0;
}

function coursePercent(items, scores) {
  const total = items.reduce((sum, item) => sum + courseItemWeight(item), 0);
  const got = items.reduce((sum, item, index) => sum + courseItemWeight(item) * (scores[index] || 0), 0);
  return total ? Math.round((100 * got) / total) : 0;
}

// Which lesson an item belongs to, used for the starting-test breakdown.
function courseItemArea(item) {
  if (item.k === "summary") {
    return "l5";
  }
  if (item.k === "insert" || item.passage) {
    return "l4";
  }
  if (item.audio) {
    return "l7";
  }
  if (item.k === "judge" || item.ask === ASK_FLAW) {
    return "l1";
  }
  return "l3";
}

// ---------- drill run ----------
let courseRun = null;
let courseTimer = null;

function courseStopTimer() {
  if (courseTimer) {
    clearInterval(courseTimer);
    courseTimer = null;
  }
}

// Pace clock: the seconds the real HSK 6 paper leaves for one item of this kind (the figures of the lesson notes).
// It only shows the pace: at zero it turns red and counts up, it never ends the question.
function courseItemSeconds(item) {
  if (item.k === "summary") {
    return Math.round(item.max * 5.25); // writing: 35 minutes for 400 characters
  }
  if (item.k === "insert") {
    return item.a.length * 48; // 4 minutes for five blanks
  }
  if (item.k === "judge" || item.audio) {
    return 15; // one sentence; or the pause after a recording
  }
  if (item.passage) {
    return 75; // 20 questions in 25 minutes, reading included
  }
  if (item.ask === ASK_FLAW) {
    return 40;
  }
  const blanks = item.stem ? (item.stem.match(/_{2,}/g) || []).length : 0;
  return blanks > 1 ? 45 : blanks === 1 ? 20 : 30;
}

// "0:12" while time is left, "+0:07" once the exam pace is passed.
function coursePaceText(budget, spent) {
  return spent <= budget ? courseClock(budget - spent) : `+${courseClock(spent - budget)}`;
}

// The clock of drills, section practice and the vocabulary quiz can be switched off: in Profile, or by a tap on
// the clock itself. The full mock exam and the speaking mock always keep their countdown.
function timerToggle() {
  state.timerOff = !state.timerOff;
  saveState();
}

// Time of a finished run: seconds used, seconds the exam would give, and how many items went over.
function courseTimeTotals(times) {
  const rows = times.filter(Boolean);
  return {
    count: rows.length,
    used: rows.reduce((sum, row) => sum + row.used, 0),
    budget: rows.reduce((sum, row) => sum + row.budget, 0),
    over: rows.filter((row) => row.used > row.budget).length,
  };
}

// Fills a "new every round" drill. fresh: build new items (course_gen.js) and keep how they were built in
// state.course.genRun, so "retry the missed ones" and a restart show that same round. Otherwise rebuild the kept round.
function courseGenFill(drill, fresh) {
  const store = courseState();
  let specs = fresh ? null : store.genRun[drill.id];
  let items = Array.isArray(specs) ? specs.map(genItem) : [];
  if (!items.length || items.includes(null)) {
    specs = genRoundSpecs(drill.gen.kind, drill.gen.n, store.gen);
    items = specs.map(genItem);
    store.genRun[drill.id] = specs;
    store.missed[drill.id] = [];
    saveState();
  }
  drill.items = items;
}

// The order of a full run. A fixed drill of separate questions comes in a new order every time; questions on the
// same audio stay together and in their own order. Drills that walk through a text, a summary or a starting test
// keep the order they were written in, and so do the "new every round" drills (their round is already mixed).
const courseLastOrder = {};

function courseRunOrder(drill, rng = Math.random) {
  const plain = drill.items.map((_, index) => index);
  if (drill.gen || drill.items.some((item) => item.passage || item.k === "insert" || item.k === "summary")) {
    return plain;
  }
  const groups = [];
  drill.items.forEach((item, index) => {
    const before = drill.items[index - 1];
    if (before && item.audio && before.audio === item.audio) {
      groups[groups.length - 1].push(index);
    } else {
      groups.push([index]);
    }
  });
  if (groups.length < 2) {
    return plain;
  }
  // Never the order of the run before (or, the first time, the order it was written in).
  const mixed = shuffle(groups, rng);
  let order = mixed.flat();
  if (order.join() === (courseLastOrder[drill.id] || plain).join()) {
    order = mixed.slice(1).concat(mixed.slice(0, 1)).flat();
  }
  courseLastOrder[drill.id] = order;
  return order;
}

function courseStartRun(lesson, drill, retry) {
  if (drill.gen) {
    courseGenFill(drill, !retry);
  }
  const missed = (courseState().missed[drill.id] || []).filter((index) => drill.items[index]);
  const useRetry = retry && missed.length > 0;
  courseRun = {
    lessonId: lesson.id,
    drillId: drill.id,
    wantRetry: Boolean(retry),
    retry: useRetry,
    order: useRetry ? missed : courseRunOrder(drill),
    pos: 0,
    scores: {},
    response: null,
    checked: false,
    phase: null,
    readLeft: 0,
    spent: 0,
    paceOn: false,
    times: {},
    done: false,
    pct: 0,
  };
  return courseRun;
}

// Stores the result of the finished run: best and latest percent, and which objective items were missed.
function courseFinishRun() {
  const run = courseRun;
  const { lesson, drill } = courseDrill(run.drillId);
  const store = courseState();
  const items = run.order.map((index) => drill.items[index]);
  run.pct = coursePercent(items, run.order.map((index) => run.scores[index]));
  const missedNow = run.order.filter((index) => drill.items[index].k !== "summary" && (run.scores[index] || 0) < 1).sort((a, b) => a - b);
  if (run.retry) {
    store.missed[drill.id] = (store.missed[drill.id] || []).filter((index) => !run.order.includes(index) || missedNow.includes(index));
  } else {
    store.missed[drill.id] = missedNow;
    store.lastPct[drill.id] = run.pct;
    store.best[drill.id] = Math.max(store.best[drill.id] ?? 0, run.pct);
    if (typeof guideNoteLesson === "function") {
      guideNoteLesson();
    }
  }
  store.last = lesson.id;
  run.done = true;
  addXP(run.retry ? 5 : 10);
  return run.pct;
}

// ---------- shared html ----------
function courseNotesHtml(notes) {
  return notes.map((block) => {
    if (block.h) {
      return `<h3 class="cr-h">${cz(block.h)}</h3>`;
    }
    if (block.p) {
      return `<p>${cz(block.p)}</p>`;
    }
    if (block.ul || block.ol) {
      const tag = block.ul ? "ul" : "ol";
      return `<${tag} class="cr-list">${(block.ul || block.ol).map((line) => `<li>${cz(line)}</li>`).join("")}</${tag}>`;
    }
    if (block.zh) {
      const zhText = Array.isArray(block.zh) ? block.zh : [block.zh];
      if (block.title) {
        return zhText.map((line) => `<p class="cr-zh center" lang="zh-CN"><b>${esc(line)}</b></p>`).join("");
      }
      return `<div class="cr-model">${zhText.map((line) => `<p class="cr-zh" lang="zh-CN">${esc(line)}</p>`).join("")}
        ${zhText.length > 1 ? `<p class="small muted tight">${charCount(zhText.join(""))} ${kt("chars")}</p>` : ""}</div>`;
    }
    if (block.table) {
      return `<div class="cr-table-wrap"><table class="paper-table cr-table">
        <thead><tr>${block.table.head.map((cell) => `<th>${cz(cell)}</th>`).join("")}</tr></thead>
        <tbody>${block.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${cz(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>`;
    }
    return "";
  }).join("");
}

function courseStatusPill(lesson) {
  const status = courseLessonStatus(lesson);
  if (status.done) {
    return `<span class="pill green">${kt("done")}${status.best === null ? "" : ` · ${status.best}%`}</span>`;
  }
  if (status.attempted) {
    return `<span class="pill">${status.attempted} / ${status.total}</span>`;
  }
  return "";
}

function courseDoneCount() {
  return COURSE.lessons.filter((lesson) => courseLessonStatus(lesson).done).length;
}

// ---------- worked examples ----------
// The answer line(s) of an example, built from its key so that text and key cannot drift apart.
function courseExampleAnswerHtml(example) {
  const questions = example.qs || [];
  const rows = questions.map((question, index) => `<p class="cr-answer">${questions.length > 1 ? `${index + 1}. ` : ""}<span class="muted small">${kt("answer")}:</span>
    <b>${EXAM_LETTERS[question.a]}</b> <span lang="zh-CN">${esc(question.opts[question.a])}</span></p>`);
  if (example.insert) {
    rows.push(`<p class="cr-answer"><span class="muted small">${kt("answer")}:</span>
      <b>${example.insert.a.map((option, blank) => `(${blank + 1}) ${EXAM_LETTERS[option]}`).join(" · ")}</b></p>`);
  }
  return rows.join("");
}

function courseBankHtml(options) {
  return `<ol class="ex-bank">${options.map((option, index) => `<li><span class="ex-letter" aria-hidden="true">${EXAM_LETTERS[index]}</span> <span lang="zh-CN">${esc(option)}</span></li>`).join("")}</ol>`;
}

// One example: the question as it looks in the exam, then the answer and the thinking steps inside a closed <details>.
function courseExampleHtml(example, index, total) {
  const questions = example.qs || [];
  const audio = example.audio ? `<div class="ex-audio"><span class="ex-audio-ic">${icon("listen", 22)}</span>
      <span class="small" data-ex-state aria-live="polite"></span>
      <button class="btn small ghost" type="button" data-ex-audio="${index}">${icon("play", 16)} ${kt("play")}</button></div>` : "";
  const passage = example.passage ? `<div class="ex-passage long">${zhLines(example.passage.split(/\n+/))}</div>` : "";
  const story = example.story ? `<div class="ex-passage long cr-story">${zhLines(example.story)}</div>` : "";
  const bank = example.insert ? courseBankHtml(example.insert.opts) : "";
  const asked = questions.map((question, number) => `<div class="cr-ex-q">
      ${question.ask ? `<p class="ex-q" lang="zh-CN">${questions.length > 1 ? `${number + 1}. ` : ""}${esc(question.ask)}</p>` : ""}
      ${question.stem ? `<p class="ex-stem" lang="zh-CN">${esc(question.stem)}</p>` : ""}
      ${courseBankHtml(question.opts)}</div>`).join("");
  return `<article class="cr-ex">
    <h3 class="cr-h">${kt("example")}${total > 1 ? ` ${index + 1}` : ""} · ${cz(example.label)}</h3>
    ${example.task ? `<p class="small muted">${cz(example.task)}</p>` : ""}
    ${audio}${passage}${story}${bank}${asked}
    <details class="cr-reveal"><summary>${kt("reveal")}</summary>
      <div class="cr-reveal-body">
        ${courseExampleAnswerHtml(example)}
        ${example.audio ? `<div class="small cr-transcript"><span class="muted">${kt("transcript")}:</span>${zhLines(example.audio)}</div>` : ""}
        ${courseNotesHtml(example.steps)}
      </div>
    </details>
  </article>`;
}

function courseExamplesHtml(lesson) {
  const examples = lesson.examples || [];
  if (!examples.length) {
    return "";
  }
  return `<section class="card cr-examples" aria-label="${kt("examples")}">
    <h2 class="h3">${kt("examples")}</h2>
    <p class="small muted tight">${kt("examplesSub")}</p>
    ${examples.map((example, index) => courseExampleHtml(example, index, examples.length)).join("")}
  </section>`;
}

// The lessons for one skill of the paper: "L" listening, "R" reading, "W" writing.
function coursePartLessons(letter) {
  return COURSE.lessons.filter((lesson) => (lesson.covers || []).some((code) => code.startsWith(letter)));
}

// Card on the exam home, shown for HSK 6 only: one row per skill, each leading to its first unfinished lesson.
// nextHref is the lesson of Nada's next step, if that step is a lesson: its row gets the filled button.
function courseHomeCardHtml(level, nextHref = "") {
  if (level !== 6 || typeof COURSE === "undefined") {
    return "";
  }
  const rows = [["L", kt("partListen")], ["R", kt("partRead")], ["W", kt("partWrite")]].map(([letter, name]) => {
    const lessons = coursePartLessons(letter);
    if (!lessons.length) {
      return "";
    }
    const target = lessons.find((lesson) => !courseLessonStatus(lesson).done) || lessons[0];
    const done = lessons.filter((lesson) => courseLessonStatus(lesson).done).length;
    return `<div class="ready-row"><span><b>${name}</b> <span class="muted small">${done} / ${lessons.length} ${kt("lessons")}</span></span>
      <a class="btn small${nextHref === `#course/${target.id}` ? " course-pick" : " ghost"}" data-course-part="${letter}" href="#course/${target.id}">${kt("partLink")}</a></div>`;
  }).join("");
  return `<section class="card course-card" aria-label="${kt("card")}">
    <div class="paper-head"><h2 class="h3">${kt("card")}</h2>
      <span class="pill">${courseDoneCount()} / ${COURSE.lessons.length} ${kt("lessons")}</span></div>
    <p class="small muted tight">${cz(kt("cardSub"))}</p>
    <div class="course-parts">${rows}</div>
    <a class="btn ghost block" id="course-open" href="#course">${icon("book", 18)} ${kt("open")}</a>
  </section>`;
}

// ---------- screens ----------
function renderCourseScreen(arg) {
  courseStopTimer();
  examPlayToken += 1;
  if (!arg) {
    renderCourseHome();
    return;
  }
  const parts = arg.split(".");
  const lesson = courseLesson(parts[0]);
  if (!lesson) {
    view.innerHTML = `<a class="back-link" href="#course">${icon("back", 16)} ${kt("title")}</a><h1>${kt("title")}</h1><div class="card"><p>${kt("notFound")}</p></div>`;
    return;
  }
  if (parts.length === 1) {
    renderCourseLesson(lesson);
    return;
  }
  const drill = courseLessonDrill(lesson, `${parts[0]}.${parts[1]}`);
  if (!drill) {
    renderCourseLesson(lesson);
    return;
  }
  const wantRetry = parts[2] === "x";
  if (!courseRun || courseRun.drillId !== drill.id || courseRun.wantRetry !== wantRetry) {
    courseStartRun(lesson, drill, wantRetry);
  }
  renderCourseRun();
}

function renderCourseHome() {
  const next = courseNextLesson();
  const done = courseDoneCount();
  view.innerHTML = `
    <a class="back-link" href="#exam">${icon("back", 16)} ${kt("exam")}</a>
    <h1>${kt("title")}</h1>
    <p class="muted lead">${cz(kt("lead"))}</p>
    ${next ? `<div class="card resume-card">
      <div><b>${kt("lesson")} ${courseLessonNumber(next)} · ${cz(next.title)}</b>
        <div class="muted small">${done} ${kt("of")} ${COURSE.lessons.length} ${kt("lessons")} ${kt("doneCount")}</div></div>
      <a class="btn small" id="cr-resume" href="#course/${next.id}">${done || courseState().last ? kt("resume") : kt("start")}</a>
    </div>` : ""}
    <ol class="cr-lessons">
      ${COURSE.lessons.map((lesson) => `<li><a class="cr-lesson${next && lesson.id === next.id ? " current" : ""}" href="#course/${lesson.id}">
        <span class="cr-num" aria-hidden="true">${courseLessonNumber(lesson)}</span>
        <span class="cr-main"><b>${cz(lesson.title)}</b><span class="small muted">${lesson.part ? `<span class="cr-part">${esc(cl(lesson.part))}</span> · ` : ""}<span lang="zh-CN">${esc(lesson.zh)}</span>${lesson.endless ? ` · ${kt("endlessTag")}` : ""}</span></span>
        ${courseStatusPill(lesson)}
      </a></li>`).join("")}
    </ol>
    <p class="small muted note">${kt("honest")}</p>`;
}

// The "new questions every round" card of a lesson. Its button is the filled one once the fixed drills are done.
function courseEndlessHtml(lesson, primary) {
  const store = courseState();
  const drill = lesson.endless;
  const last = store.lastPct[drill.id];
  const missed = (store.missed[drill.id] || []).length;
  const totals = genTotals();
  const word = drill.gen.kind === "word";
  const note = kt(word ? "endlessWordNote" : "endlessNote").replace("{p}", word ? totals.wordSets : totals.patterns)
    .replace("{n}", (word ? totals.words : totals.all).toLocaleString(state.lang === "en" ? "en-GB" : "id-ID"));
  return `<section class="card cr-endless" aria-label="${kt("endless")}">
      <h2 class="h3">${kt("endless")}</h2>
      <p class="small muted tight">${note}</p>
      <div class="cr-endless-row">
        <div class="cr-main"><b>${cz(drill.title)}</b>
          <span class="small muted">${typeof last === "number" ? `${kt("lastScore")} ${last}%` : kt("notStarted")}</span></div>
        <div class="row wrap">
          ${missed ? `<a class="btn ghost small" data-run href="#course/${drill.id}.x">${kt("retryMissed")} (${missed})</a>` : ""}
          <a class="btn small${primary ? "" : " ghost"}" data-run href="#course/${drill.id}">${kt("newRound")}</a>
        </div>
      </div>
    </section>`;
}

function renderCourseLesson(lesson) {
  const store = courseState();
  store.last = lesson.id;
  saveState();
  const number = courseLessonNumber(lesson);
  const previous = COURSE.lessons[number - 1];
  const following = COURSE.lessons[number + 1];
  // The filled button is the first required drill not done yet; optional (typing) drills never take it.
  const firstOpen = courseRequiredDrills(lesson).find((drill) => typeof store.best[drill.id] !== "number");
  const hasOptional = lesson.drills.some((drill) => drill.optional);
  const mock = courseMockAttempt();
  const drillRows = lesson.drills.map((drill) => {
    const best = store.best[drill.id];
    const missed = (store.missed[drill.id] || []).length;
    const primary = firstOpen && drill.id === firstOpen.id;
    return `<li>
      <div class="cr-main"><b>${cz(drill.title)}${drill.optional ? ` <span class="pill tiny cr-optional">${kt("optional")}</span>` : ""}</b>
        <span class="small muted">${typeof best === "number" ? `${kt("best")} ${best}%` : kt("notStarted")}</span></div>
      <div class="row wrap">
        ${missed ? `<a class="btn ghost small" data-run href="#course/${drill.id}.x">${kt("retryMissed")} (${missed})</a>` : ""}
        <a class="btn small${primary ? "" : " ghost"}" data-run href="#course/${drill.id}">${typeof best === "number" ? kt("again") : kt("start")}</a>
      </div>
    </li>`;
  }).join("");
  view.innerHTML = `
    <a class="back-link" href="#course">${icon("back", 16)} ${kt("title")}</a>
    <p class="cr-kicker">${kt("lesson")} ${number} · <span lang="zh-CN">${esc(lesson.zh)}</span>${lesson.part ? ` · ${esc(cl(lesson.part))}` : ""}</p>
    <h1>${cz(lesson.title)}</h1>
    <p class="muted lead">${cz(lesson.goal)}</p>
    <section class="card cr-notes" aria-label="${kt("notes")}">${courseNotesHtml(lesson.notes)}</section>
    ${courseExamplesHtml(lesson)}
    ${lesson.mock ? `<section class="card">
      <p class="small muted tight">${mock ? `${kt("mockDone")}: <b>${mock.total}</b> / 300` : kt("mockNone")}</p>
      <button class="btn block" id="cr-mock">${icon("exam", 18)} ${kt("openMock")}</button>
    </section>` : `<section class="card" aria-label="${kt("drills")}">
      <h2 class="h3">${kt("drills")}</h2>
      <ul class="cr-drills">${drillRows}</ul>
      ${hasOptional ? `<p class="small muted tight cr-optional-note">${kt("optionalNote")}</p>` : ""}
    </section>${lesson.endless ? courseEndlessHtml(lesson, !firstOpen) : ""}`}
    <div class="cr-nav">
      ${previous ? `<a class="btn ghost small" href="#course/${previous.id}">${icon("back", 16)} ${kt("prevLesson")}</a>` : "<span></span>"}
      ${following ? `<a class="btn ghost small" href="#course/${following.id}">${kt("nextLesson")} ${icon("arrow", 16)}</a>` : ""}
    </div>`;
  // A drill button always starts a fresh run, even if the same drill was left half-way.
  bind("[data-run]", () => {
    courseRun = null;
  });
  // Example audio: one plays at a time; starting another (or leaving the page) stops the first.
  bind("[data-ex-audio]", (button) => {
    const example = lesson.examples[Number(button.dataset.exAudio)];
    examPlayToken += 1;
    stopAudio();
    const token = examPlayToken;
    view.querySelectorAll("[data-ex-audio]").forEach((other) => {
      other.disabled = false;
      other.parentElement.querySelector("[data-ex-state]").textContent = "";
    });
    const stateLabel = button.parentElement.querySelector("[data-ex-state]");
    stateLabel.textContent = kt("playing");
    button.disabled = true;
    speakExamLines(example.audio, 6, token, () => {
      stateLabel.textContent = "";
      button.disabled = false;
      button.innerHTML = `${icon("play", 16)} ${kt("playAgain")}`;
    });
  });
  const mockButton = document.getElementById("cr-mock");
  if (mockButton) {
    mockButton.onclick = () => {
      state.examLevel = 6;
      saveState();
      location.hash = "exam";
    };
  }
}

function courseChoiceHtml(labels, options = {}) {
  return `<div class="ex-choices ${options.grid ? "grid" : ""}" role="radiogroup" aria-label="${kt("answer")}">
    ${labels.map((label, index) => `<button class="ex-choice" role="radio" aria-checked="false" data-v="${index}">
      ${options.noLetter ? "" : `<span class="ex-letter" aria-hidden="true">${EXAM_LETTERS[index]}</span>`}<span class="ex-choice-body">${label}</span></button>`).join("")}
  </div>`;
}

function courseItemHtml(item, run) {
  if (item.k === "judge") {
    return `<p class="ex-ins">${kt("judgeAsk")}</p>
      <p class="ex-stmt cr-zh" lang="zh-CN">${esc(item.zh)}</p>
      ${courseChoiceHtml([kt("judgeOk"), kt("judgeBad")], { grid: true, noLetter: true })}`;
  }
  if (item.k === "mc") {
    const audio = item.audio ? `<p class="ex-ins">${run.sameAudio ? kt("sameAudio") : item.ask ? kt("listenAsk") : kt("listenIns")}</p>
      <div class="ex-audio"><span class="ex-audio-ic">${icon("listen", 22)}</span>
        <span id="cr-audio-state" class="small" aria-live="polite"></span>
        <button class="btn small" id="cr-play">${icon("play", 16)} ${kt("play")}</button></div>` : "";
    return `${audio}
      ${item.passage ? `<div class="ex-passage long">${zhLines(item.passage.split(/\n+/))}</div>` : ""}
      ${item.ask ? `<p class="ex-q" lang="zh-CN">${esc(item.ask)}</p>` : ""}
      ${item.stem ? `<p class="ex-stem" lang="zh-CN">${esc(item.stem)}</p>` : ""}
      ${courseChoiceHtml(item.opts.map((option) => `<span lang="zh-CN">${esc(option)}</span>`))}`;
  }
  if (item.k === "insert") {
    const passage = esc(item.passage).replace(/\((\d)\)/g, (_, n) => `<span class="cr-blank" data-blank="${Number(n) - 1}">(${n})</span>`);
    return `<p class="ex-ins">${kt("insertIns")}</p>
      <div class="ex-passage long"><p class="ex-line" lang="zh-CN">${passage}</p></div>
      <ol class="ex-bank">${item.opts.map((option, index) => `<li><span class="ex-letter">${EXAM_LETTERS[index]}</span> <span lang="zh-CN">${esc(option)}</span></li>`).join("")}</ol>
      <div class="cr-rows">${item.a.map((_, blank) => `<div class="cr-row" data-row="${blank}">
        <span class="cr-row-label">(${blank + 1})</span>
        <div class="ex-choices" role="radiogroup" aria-label="${kt("blank")} ${blank + 1}">
          ${item.opts.map((_, option) => `<button class="ex-choice" role="radio" aria-checked="false" data-blank="${blank}" data-v="${option}">${EXAM_LETTERS[option]}</button>`).join("")}
        </div></div>`).join("")}</div>`;
  }
  if (item.k === "summary") {
    const range = `${item.min}–${item.max} ${kt("chars")}`;
    if (run.phase === "read") {
      return `<div class="ex-readbar"><b>${kt("readTime")}</b> <span id="cr-clock"></span>
          <button class="btn small" id="cr-write">${kt("writeNow")}</button></div>
        <p class="ex-ins">${kt("readIns")} ${kt("lengthGoal")}: ${range}.</p>
        <div class="ex-passage long">${zhLines(item.story)}</div>`;
    }
    const draft = run.response || { title: "", body: "" };
    return `<p class="ex-ins">${kt("writeIns")}</p>
      <label class="cr-label" for="cr-title">${kt("titleLabel")}</label>
      <input class="cr-input" id="cr-title" lang="zh-CN" autocomplete="off" maxlength="40" value="${esc(draft.title)}">
      <label class="cr-label" for="cr-body">${kt("bodyLabel")}</label>
      <textarea class="ex-text" id="cr-body" rows="8" lang="zh-CN">${esc(draft.body)}</textarea>
      <p class="small muted right"><span id="cr-count">${charCount(draft.body)}</span> ${kt("chars")} · ${kt("target")} ${range}</p>`;
  }
  return "";
}

// holdTranscript: more questions on the same audio follow, so its text is kept back until the last of them.
function courseFeedbackHtml(item, response, score, holdTranscript = false) {
  if (item.k === "summary") {
    const detail = courseSummaryScore(item, response.title, response.body);
    const inRange = detail.chars >= item.min && detail.chars <= item.max;
    const mark = (ok) => (ok ? icon("check", 18) : icon("close", 18));
    return `<div class="ex-feedback" role="status">
        <b>${kt("estimate")}: ${Math.round(score * 100)}%</b>
        <p class="small">${kt("estimateNote")}</p>
      </div>
      <section class="card">
        <h2 class="h3">${kt("points")} · ${detail.hits.filter(Boolean).length} / ${item.points.length}</h2>
        <ul class="cr-check">
          ${item.points.map((point, index) => `<li class="${detail.hits[index] ? "hit" : "miss"}">${mark(detail.hits[index])}<span>${cz(point.label)}</span></li>`).join("")}
          <li class="${inRange ? "hit" : "miss"}">${mark(inRange)}<span>${kt("length")}: ${detail.chars} ${kt("chars")} (${kt("target")} ${item.min}–${item.max})</span></li>
          <li class="${detail.hasTitle ? "hit" : "miss"}">${mark(detail.hasTitle)}<span>${detail.hasTitle ? kt("hasTitle") : kt("noTitle")}</span></li>
        </ul>
        <p class="small muted tight">${cz(item.why)}</p>
      </section>
      <section class="card">
        <h2 class="h3">${kt("yours")}</h2>
        ${response.title ? `<p class="cr-zh center" lang="zh-CN"><b>${esc(response.title)}</b></p>` : ""}
        ${String(response.body).split(/\n+/).map((line) => `<p class="cr-zh" lang="zh-CN">${esc(line)}</p>`).join("")}
      </section>
      <section class="card">
        <h2 class="h3">${kt("model")}</h2>
        <p class="cr-zh center" lang="zh-CN"><b>${esc(item.model.title)}</b></p>
        ${item.model.text.split(/\n+/).map((line) => `<p class="cr-zh" lang="zh-CN">${esc(line)}</p>`).join("")}
        <p class="small muted tight">${charCount(item.model.text)} ${kt("chars")}</p>
      </section>
      <details class="card cr-original"><summary>${kt("original")}</summary><div class="cr-original-body">${zhLines(item.story)}</div></details>`;
  }
  const right = score >= 1;
  let answer = "";
  const flaw = item.type ? COURSE_FLAW_TYPES[item.type] : null;
  const flawLines = `${flaw ? `<p class="small"><span class="muted">${kt("type")}:</span> <b lang="zh-CN">${esc(flaw.zh)}</b> · ${esc(cl(flaw.label))}</p>` : ""}
         ${item.fix ? `<p><span class="muted small">${kt("fix")}:</span> <span lang="zh-CN">${esc(item.fix)}</span></p>` : ""}`;
  if (item.k === "judge") {
    answer = item.ok ? `<p class="small">${kt("judgeFine")}</p>` : flawLines;
  } else if (item.k === "mc") {
    answer = `<p class="small"><span class="muted">${kt("answer")}:</span> <b>${EXAM_LETTERS[item.a]}</b> <span lang="zh-CN">${esc(item.opts[item.a])}</span></p>${flawLines}`;
  } else if (item.k === "insert") {
    answer = `<p class="small"><span class="muted">${kt("answer")}:</span> <b>${item.a.map((option, blank) => `(${blank + 1}) ${EXAM_LETTERS[option]}`).join(" · ")}</b></p>`;
  }
  return `<div class="ex-feedback ${right ? "ok" : "bad"}" role="status">
    <b>${right ? kt("correct") : kt("wrong")}${item.k === "insert" ? ` · ${Math.round(score * item.a.length)} / ${item.a.length}` : ""}</b>
    ${answer}
    ${!item.audio ? "" : holdTranscript ? `<p class="small muted">${kt("transcriptLater")}</p>`
      : `<div class="small"><span class="muted">${kt("transcript")}:</span>${zhLines(item.audio)}</div>`}
    <p class="small"><span class="muted">${kt("why")}:</span> ${cz(item.why)}</p>
  </div>`;
}

function courseClock(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function renderCourseRun() {
  const run = courseRun;
  const { lesson, drill } = courseDrill(run.drillId);
  courseStopTimer();
  if (run.done) {
    renderCourseResult(lesson, drill);
    return;
  }
  const itemIndex = run.order[run.pos];
  const item = drill.items[itemIndex];
  if (item.k === "summary" && !run.phase) {
    run.phase = "read";
    run.readLeft = item.readSec;
  }
  const last = run.pos === run.order.length - 1;
  const reading = item.k === "summary" && run.phase === "read";
  const audioOf = (position) => (position >= 0 && position < run.order.length ? drill.items[run.order[position]].audio : null);
  run.sameAudio = Boolean(item.audio) && audioOf(run.pos - 1) === item.audio;
  const holdTranscript = Boolean(item.audio) && audioOf(run.pos + 1) === item.audio;
  const budget = courseItemSeconds(item);
  view.innerHTML = `
    <div class="cr-bar"><a class="back-link" href="#course/${lesson.id}">${icon("back", 16)} ${cz(lesson.title)}</a>
      <span class="cr-bar-right">${reading ? "" : `<button class="cr-pace" id="cr-pace" type="button" title="${kt("paceToggle")}"></button>`}
        <span class="pill">${run.pos + 1} / ${run.order.length}</span></span></div>
    <h1 class="sr-only">${cz(drill.title)}</h1>
    <div class="cr-progress" aria-hidden="true"><span style="width:${Math.round((run.pos / run.order.length) * 100)}%"></span></div>
    <div id="cr-item">${courseItemHtml(item, run)}</div>
    <div id="cr-feedback"></div>
    ${reading ? "" : `<div class="cr-foot"><button class="btn" id="cr-check" disabled>${kt("check")}</button>
      <button class="btn" id="cr-next" hidden>${last ? kt("finish") : kt("next")} ${icon("arrow", 16)}</button></div>`}`;

  const checkButton = document.getElementById("cr-check");
  const nextButton = document.getElementById("cr-next");
  const ready = () => {
    if (item.k === "insert") {
      return Array.isArray(run.response) && item.a.every((_, blank) => Number.isInteger(run.response[blank]));
    }
    if (item.k === "summary") {
      return charCount(run.response ? run.response.body : "") >= 10;
    }
    return run.response !== null;
  };
  const refreshCheck = () => {
    if (checkButton) {
      checkButton.disabled = !ready();
    }
  };

  const doCheck = () => {
    if (run.checked || !ready()) {
      return;
    }
    run.checked = true;
    courseStopTimer();
    if (!state.timerOff) {
      run.times[itemIndex] = { used: run.spent, budget };
    }
    const score = courseScoreItem(item, run.response);
    run.scores[itemIndex] = score;
    view.querySelectorAll("#cr-item .ex-choice").forEach((button) => {
      button.disabled = true;
      const value = Number(button.dataset.v);
      const correctValue = item.k === "judge" ? (item.ok ? 0 : 1) : item.k === "insert" ? item.a[Number(button.dataset.blank)] : item.a;
      if (value === correctValue) {
        button.classList.add("cr-right");
      } else if (button.classList.contains("on")) {
        button.classList.add("cr-wrong");
      }
    });
    if (item.k === "insert") {
      view.querySelectorAll(".cr-blank").forEach((span) => {
        const blank = Number(span.dataset.blank);
        span.textContent = `(${blank + 1}) ${EXAM_LETTERS[item.a[blank]]}`;
        span.classList.add(run.response[blank] === item.a[blank] ? "cr-right" : "cr-wrong");
      });
    }
    if (item.k === "summary") {
      courseState().texts[drill.id] = { title: run.response.title, body: run.response.body };
      saveState();
      document.getElementById("cr-item").innerHTML = "";
    }
    document.getElementById("cr-feedback").innerHTML = courseFeedbackHtml(item, run.response, score, holdTranscript);
    checkButton.hidden = true;
    nextButton.hidden = false;
    announce(item.k === "summary" ? `${kt("estimate")}: ${Math.round(score * 100)}%` : score >= 1 ? kt("correct") : kt("wrong"));
    if (item.k !== "summary") {
      nextButton.focus({ preventScroll: true });
    }
  };

  const doNext = () => {
    if (!run.checked) {
      return;
    }
    examPlayToken += 1;
    stopAudio();
    run.pos += 1;
    run.response = null;
    run.checked = false;
    run.phase = null;
    run.spent = 0;
    run.paceOn = false;
    if (run.pos >= run.order.length) {
      courseFinishRun();
    }
    renderCourseRun();
    window.scrollTo(0, 0);
  };

  if (checkButton) {
    checkButton.onclick = doCheck;
    nextButton.onclick = doNext;
  }

  if (item.k === "judge" || item.k === "mc") {
    bind("#cr-item .ex-choice", (button) => {
      if (run.checked) {
        return;
      }
      const value = Number(button.dataset.v);
      run.response = item.k === "judge" ? value === 0 : value;
      view.querySelectorAll("#cr-item .ex-choice").forEach((other) => {
        other.classList.toggle("on", other === button);
        other.setAttribute("aria-checked", String(other === button));
      });
      refreshCheck();
    });
  }

  if (item.k === "insert") {
    run.response = run.response || [];
    bind("#cr-item .ex-choice", (button) => {
      if (run.checked) {
        return;
      }
      const blank = Number(button.dataset.blank);
      const value = Number(button.dataset.v);
      run.response[blank] = value;
      view.querySelectorAll(`.cr-row[data-row="${blank}"] .ex-choice`).forEach((other) => {
        other.classList.toggle("on", other === button);
        other.setAttribute("aria-checked", String(other === button));
      });
      view.querySelector(`.cr-blank[data-blank="${blank}"]`).textContent = `(${blank + 1}) ${EXAM_LETTERS[value]}`;
      refreshCheck();
    });
  }

  if (item.audio) {
    const playButton = document.getElementById("cr-play");
    const stateLabel = document.getElementById("cr-audio-state");
    playButton.onclick = () => {
      examPlayToken += 1;
      stopAudio();
      const token = examPlayToken;
      stateLabel.textContent = kt("playing");
      playButton.disabled = true;
      speakExamLines(item.audio, 6, token, () => {
        stateLabel.textContent = "";
        playButton.disabled = false;
        playButton.innerHTML = `${icon("play", 16)} ${kt("playAgain")}`;
        run.paceOn = true;
      });
    };
  }

  // Pace clock. With a new recording the answer time starts when the recording ends.
  const paceClock = document.getElementById("cr-pace");
  if (paceClock) {
    run.paceOn = run.paceOn || !item.audio || run.sameAudio;
    const paint = () => {
      const off = Boolean(state.timerOff);
      const shown = off ? kt("paceOff") : coursePaceText(budget, run.spent);
      paceClock.textContent = shown;
      paceClock.setAttribute("aria-label", `${off ? "" : `${kt("pace")} `}${shown}. ${kt("paceToggle")}`);
      paceClock.classList.toggle("over", !off && run.spent > budget);
      paceClock.classList.toggle("wait", off || !run.paceOn);
    };
    paint();
    paceClock.onclick = () => {
      timerToggle();
      paint();
    };
    courseTimer = setInterval(() => {
      if (!location.hash.startsWith(`#course/${drill.id}`) || courseRun !== run || run.checked) {
        courseStopTimer();
        return;
      }
      if (run.paceOn && !state.timerOff) {
        run.spent += 1;
        paint();
      }
    }, 1000);
  }

  if (item.k === "summary" && run.phase === "read") {
    const clock = document.getElementById("cr-clock");
    const startWriting = () => {
      courseStopTimer();
      run.phase = "write";
      renderCourseRun();
      const titleInput = document.getElementById("cr-title");
      if (titleInput) {
        titleInput.focus();
      }
    };
    clock.textContent = courseClock(run.readLeft);
    document.getElementById("cr-write").onclick = startWriting;
    courseTimer = setInterval(() => {
      if (!location.hash.startsWith(`#course/${drill.id}`) || courseRun !== run) {
        courseStopTimer();
        return;
      }
      run.readLeft -= 1;
      clock.textContent = courseClock(Math.max(0, run.readLeft));
      if (run.readLeft <= 0) {
        startWriting();
      }
    }, 1000);
  }

  if (item.k === "summary" && run.phase === "write") {
    const titleInput = document.getElementById("cr-title");
    const bodyInput = document.getElementById("cr-body");
    const sync = () => {
      run.response = { title: titleInput.value.trim(), body: bodyInput.value.trim() };
      document.getElementById("cr-count").textContent = charCount(bodyInput.value);
      refreshCheck();
    };
    titleInput.oninput = sync;
    bodyInput.oninput = sync;
    sync();
  }

  keyHandler = (event) => {
    if (event.key === "Enter") {
      if (run.checked) {
        doNext();
      } else {
        doCheck();
      }
      event.preventDefault();
      return;
    }
    if (item.k === "judge" || item.k === "mc") {
      const index = "1234".includes(event.key) ? Number(event.key) - 1 : "abcd".indexOf(event.key.toLowerCase());
      const button = event.key.length === 1 ? view.querySelectorAll("#cr-item .ex-choice")[index] : null;
      if (button) {
        button.click();
      }
    }
  };
  refreshCheck();
}

function renderCourseResult(lesson, drill) {
  const run = courseRun;
  const store = courseState();
  const items = run.order.map((index) => drill.items[index]);
  const total = items.reduce((sum, item) => sum + courseItemWeight(item), 0);
  const got = items.reduce((sum, item, position) => sum + courseItemWeight(item) * (run.scores[run.order[position]] || 0), 0);
  const missed = (store.missed[drill.id] || []).length;
  const endless = Boolean(drill.gen);
  const nextDrill = endless ? null : lesson.drills.slice(lesson.drills.indexOf(drill) + 1).find((later) => !later.optional);
  const following = COURSE.lessons[courseLessonNumber(lesson) + 1];
  const verdict = lesson.id === "l0" ? "" : run.pct >= 80 ? kt("resultGood") : run.pct >= 60 ? kt("resultMid") : kt("resultLow");
  const time = courseTimeTotals(run.order.map((index) => run.times[index]));
  const timeLine = !time.count ? "" : `${kt("timeUsed")} ${courseClock(time.used)} · ${kt("examPace")} ${courseClock(time.budget)} · ${time.over ? `${time.over} ${kt("of")} ${time.count} ${kt("overTime")}` : kt("onPace")}`;

  // Starting test: break the result down by part and point at the weakest lesson.
  let breakdown = "";
  let weakestLesson = null;
  if (lesson.id === "l0" && !run.retry) {
    const areas = new Map();
    items.forEach((item, position) => {
      const area = courseItemArea(item);
      const row = areas.get(area) || { got: 0, total: 0 };
      row.got += courseItemWeight(item) * (run.scores[run.order[position]] || 0);
      row.total += courseItemWeight(item);
      areas.set(area, row);
    });
    const rows = [...areas.entries()];
    const weakest = rows.filter(([, row]) => row.got < row.total).sort((x, y) => x[1].got / x[1].total - y[1].got / y[1].total)[0];
    weakestLesson = weakest ? courseLesson(weakest[0]) : COURSE.lessons[COURSE.lessons.length - 1];
    breakdown = `<section class="card">
      <h2 class="h3">${kt("byPart")}</h2>
      <table class="paper-table">
        <thead><tr><th>${kt("part")}</th><th class="num">${kt("scoreLine")}</th></tr></thead>
        <tbody>${rows.map(([area, row]) => `<tr class="${weakest && weakest[0] === area ? "weak" : ""}"><td><a class="cr-link" href="#course/${area}">${cz(courseLesson(area).title)}</a></td>
          <td class="num">${Math.round(row.got * 10) / 10} / ${row.total}</td></tr>`).join("")}</tbody>
      </table>
      <p class="small tight">${weakest ? `${kt("startWith")}: <a class="cr-link" href="#course/${weakest[0]}"><b>${kt("lesson")} ${courseLessonNumber(courseLesson(weakest[0]))} · ${cz(courseLesson(weakest[0]).title)}</b></a>` : kt("noWeak")}</p>
    </section>`;
  }

  // One filled button: retry the misses while the score is under 80%, otherwise move forward.
  const retryFirst = missed > 0 && run.pct < 80 && !weakestLesson;
  const forwardClass = `btn block${retryFirst ? " ghost" : ""}`;
  const forward = weakestLesson ? `<a class="${forwardClass}" href="#course/${weakestLesson.id}">${kt("lesson")} ${courseLessonNumber(weakestLesson)} · ${cz(weakestLesson.title)} ${icon("arrow", 16)}</a>`
    : endless ? `<a class="${forwardClass}" data-run href="#course/${drill.id}">${kt("newRound")} ${icon("arrow", 16)}</a>`
    : nextDrill ? `<a class="${forwardClass}" data-run href="#course/${nextDrill.id}">${cz(nextDrill.title)} ${icon("arrow", 16)}</a>`
    : following ? `<a class="${forwardClass}" href="#course/${following.id}">${kt("nextLesson")} ${icon("arrow", 16)}</a>` : "";
  const retryLink = missed ? `<a class="btn block${retryFirst ? "" : " ghost"}" data-run href="#course/${drill.id}.x">${kt("retryMissed")} (${missed})</a>` : "";
  view.innerHTML = `
    <a class="back-link" href="#course/${lesson.id}">${icon("back", 16)} ${cz(lesson.title)}</a>
    <h1>${kt("result")}</h1>
    <section class="card cr-result" role="status">
      <div class="cr-score">${run.pct}%</div>
      <p class="muted tight">${cz(drill.title)} · ${Math.round(got * 10) / 10} / ${total} ${kt("scoreLine")}${run.retry || endless ? "" : ` · ${kt("best")} ${store.best[drill.id]}%`}</p>
      ${timeLine ? `<p class="small muted tight cr-time">${timeLine}</p>` : ""}
      ${verdict ? `<p class="tight">${verdict}</p>` : ""}
    </section>
    ${breakdown}
    <div class="cr-actions">
      ${retryFirst ? retryLink + forward : forward + retryLink}
      ${endless ? "" : `<a class="btn ghost block" data-run href="#course/${drill.id}">${kt("again")}</a>`}
      ${!endless && lesson.endless ? `<a class="btn ghost block" data-run href="#course/${lesson.endless.id}">${kt("endless")}</a>` : ""}
      <a class="btn ghost block" href="#course/${lesson.id}">${kt("backLesson")}</a>
    </div>`;
  bind("[data-run]", () => {
    courseRun = null;
  });
}
