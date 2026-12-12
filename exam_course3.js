/* HSK 3.0 strategy course and the forecast of the real result. Loaded with the Exam pages, after exam_guide.js.

   The course (#exam/course, #exam/course/3): one lesson for every part of the 3.0 paper of a level. The method,
   the traps and the pace come from the lessons of exam_guide.js; this file adds worked examples with their
   answers, a drill on exactly that part and the progress. A lesson is passed when a drill of it reaches 60 %.
   Progress lives in state.course3[level][lessonId], where the id is the section and its parts ("L1", "R23").

   The forecast: every first answer to a 3.0 question of the level (mock, partial mock, practice, lesson drill)
   is evidence for the part of the paper it belongs to. From that evidence the whole paper is sat 2000 times
   with random draws; the card shows the middle result, the range that holds 8 of 10 sittings and how often the
   total reaches the working line of 60 %. It is an estimate from the learner's own answers, not an official score. */

const COURSE3_PASS = 60;
const FORECAST_RUNS = 2000;
// How many questions the average of the whole section weighs inside each of its parts (small samples lean on it).
const FORECAST_PRIOR = 4;
// An answer given in practice (no clock, answers shown) counts half of an answer given under the clock.
const FORECAST_OPEN_WEIGHT = 0.5;
// A section needs this many first answers before it gets a forecast (or all its questions, when it has fewer).
const FORECAST_MIN_ANSWERS = 5;
// The what-if rows: the score when every lesson is at least this many percent right.
const FORECAST_TARGETS = [60, 70, 80, 90];

const COURSE3_TEXT = {
  id: {
    title: "Kursus strategi HSK 3.0",
    lead: "Satu pelajaran untuk tiap bagian kertas: cara mengerjakan, contoh soal dengan jawaban, lalu latihan. Hasilmu dipakai untuk memperkirakan nilaimu di ujian asli.",
    card: "Kursus strategi {level} · 3.0",
    cardSub: "Untuk tiap bagian kertas 3.0: cara mengerjakan, contoh dengan jawaban, lalu latihan. Pelajaran lulus pada {pass} %.",
    lessons: "pelajaran", open: "Buka kursus", partLink: "Pelajaran + contoh", jump: "Kursus 3.0", back: "Kursus", backExam: "Ujian",
    lessonOf: "{level} · Pelajaran {n} dari {all}", range: "soal {range} · {n} soal · {min} menit",
    s1: "1. Cara mengerjakan", s2: "2. Contoh dengan jawaban", s3: "3. Latihan",
    s2Sub: "Jawab dulu dalam hati, baru buka jawabannya. Contoh ini diambil dari kertas tetap 3.0.",
    drillSub: "{n} soal dari bagian ini. Jawaban dan alasannya langsung terlihat. Pelajaran lulus pada {pass} %.",
    drillNew: "Soalnya diambil baru dari bank soal setiap kali.", drillFixed: "Soalnya dari kertas tetap; level ini belum punya bank soal yang lebih besar.",
    start: "Mulai latihan", again: "Latihan lagi",
    showAnswer: "Lihat jawaban dan alasannya", answer: "Jawaban", transcript: "Teks rekaman", example: "Contoh {n} · soal {q}", gap: "rumpang",
    stNew: "Belum", stPass: "Lulus · {pct} %", stRetry: "Ulangi · {pct} %",
    lastBest: "Latihan terakhir {last} % · terbaik {best} % · {n} kali",
    prev: "Sebelumnya", next: "Berikutnya",
    progress: "{done} dari {all} pelajaran lulus", continueWith: "Lanjut: {name}",
    allDone: "Semua pelajaran lulus. Sekarang kerjakan simulasi penuh dengan soal baru.", toMock: "Ke simulasi penuh",
    rulesLink: "Aturan umum, urutan belajar dan hari ujian", notFound: "Pelajaran tidak ditemukan.",
    resultTitle: "Pelajaran: {name}", resultPass: "Lulus dengan {pct} %.",
    resultRetry: "{pct} %. Pelajaran lulus pada {pass} %: baca lagi jebakannya, lalu ulangi dengan soal baru.",
    backLesson: "Kembali ke pelajaran", nextLesson: "Pelajaran berikutnya",
    fcTitle: "Perkiraan hasil ujian asli", fcChance: "peluang mencapai {pass}: {pct} %",
    fcRange: "Dari 10 kali ujian, 8 jatuh di antara {low} dan {high}.",
    fcFrom: "Dihitung dari {answers} jawaban pertamamu pada soal 3.0 ({timed} dengan waktu); kertasnya disimulasikan {runs} kali.",
    fcRough: "Datanya masih sedikit, jadi rentangnya lebar.", fcFair: "Datanya cukup untuk gambaran kasar.",
    fcGood: "Datanya sudah setara satu kertas penuh dengan waktu.",
    fcNone: "Belum ada data. Untuk mendapat perkiraan nilaimu, jawab ini di tiap bagian (latihan satu pelajaran sudah cukup), atau kerjakan satu simulasi penuh:",
    fcPartial: "Total belum bisa dihitung. Yang masih kurang:",
    fcNeed: "perlu {n} jawaban lagi", fcNeedTasks: "perlu {n} tugas menulis lagi", fcDo: "Kerjakan",
    fcWays: "Dua jalur ke hasil simulasimu", fcStep: "Pelajaran {n}",
    fcShort: "Jalur singkat", fcShortMeta: "{n} latihan · {q} soal · {min} menit",
    fcShortGet: "Cukup untuk memunculkan angka total dan peluang lulus, dengan rentang lebar.",
    fcShortGo: "Mulai: pelajaran {n}", fcShortDone: "Selesai: total dan peluangmu sudah muncul di atas.",
    fcFull: "Jalur lengkap", fcFullMeta: "1 simulasi penuh dengan waktu · {q} soal · {min} menit",
    fcFullGet: "Perkiraan paling tepat: seluruh kertas, dengan jam seperti di ujian asli.",
    fcFullGo: "Mulai simulasi penuh", fcFullHave: "Jawaban dengan waktu sejauh ini: {n} dari {q}.",
    fcFullDone: "Selesai: datamu sudah setara satu kertas penuh dengan waktu.",
    fcIfTitle: "Kalau kursus selesai: perkiraan nilaimu", fcIfCol: "Tiap pelajaran minimal", fcIfScore: "Nilai", fcIfChance: "Peluang {pass}",
    fcIfNow: "Sekarang", fcIfPass: "{pct} % (lulus kursus)", fcIfRow: "{pct} %", fcIfRaise: "{n} pelajaran masih di bawah angka ini",
    fcIfSub: "Pelajaran yang masih di bawah angka itu dinaikkan ke angka itu; yang sudah di atasnya dihitung apa adanya. Rentang di sebelah nilai: 8 dari 10 kali ujian.",
    fcIfNote: "Berlaku kalau persentase itu kamu capai di ujian asli: dengan waktu, tanpa jawaban terlihat. Nilai latihan dengan jawaban terlihat bisa lebih tinggi daripada di ujian.",
    fcLost: "Nilai paling banyak hilang di", fcLostRow: "sekitar {n} poin", fcHow: "Cara menghitung dan batasnya",
    fcHowList: [
      "Jawaban pertamamu pada tiap soal 3.0 dihitung sekali. Mengulang soal yang sama tidak menaikkan perkiraan.",
      "Jawaban saat latihan (tanpa waktu, jawaban terlihat) dihitung setengah; jawaban di simulasi dengan waktu dihitung penuh.",
      "Untuk tiap bagian soal dihitung peluangmu menjawab benar, lalu seluruh kertas dikerjakan {runs} kali secara acak. Angka besar adalah hasil di tengah.",
      "Menulis dinilai otomatis dari panjang dan isi yang diminta. Penilai asli juga melihat tata bahasa dan pilihan kata, jadi nilai menulis asli bisa lebih rendah.",
      "Rekaman ujian asli memakai penutur asli; suara di Nadaku adalah suara perangkatmu.",
      "CTI belum mengumumkan batas lulus HSK 3.0; {pass} adalah patokan 60 %.",
      "Ukuran terakhir tetap kertas contoh resmi yang dikerjakan dengan waktu.",
    ],
  },
  en: {
    title: "HSK 3.0 strategy course",
    lead: "One lesson for every part of the paper: how to work it, worked examples with answers, then a drill. Your results feed the forecast of your real exam score.",
    card: "{level} strategy course · 3.0",
    cardSub: "For every part of the 3.0 paper: how to work it, examples with answers, then a drill. A lesson is passed at {pass} %.",
    lessons: "lessons", open: "Open the course", partLink: "Lesson + examples", jump: "3.0 course", back: "Course", backExam: "Exam",
    lessonOf: "{level} · Lesson {n} of {all}", range: "questions {range} · {n} questions · {min} min",
    s1: "1. How to work it", s2: "2. Examples with answers", s3: "3. Drill",
    s2Sub: "Answer in your head first, then open the answer. These examples come from the fixed 3.0 paper.",
    drillSub: "{n} questions of this part. The answer and the reason show at once. The lesson is passed at {pass} %.",
    drillNew: "The questions are drawn fresh from the question bank each time.", drillFixed: "The questions are those of the fixed paper; this level has no larger bank yet.",
    start: "Start the drill", again: "Drill again",
    showAnswer: "Show the answer and the reason", answer: "Answer", transcript: "Recording script", example: "Example {n} · question {q}", gap: "gap",
    stNew: "Not yet", stPass: "Passed · {pct} %", stRetry: "Again · {pct} %",
    lastBest: "Last drill {last} % · best {best} % · {n} runs",
    prev: "Previous", next: "Next",
    progress: "{done} of {all} lessons passed", continueWith: "Next up: {name}",
    allDone: "Every lesson is passed. Now sit a full mock with new questions.", toMock: "To the full mock",
    rulesLink: "General rules, the study loop and exam day", notFound: "Lesson not found.",
    resultTitle: "Lesson: {name}", resultPass: "Passed with {pct} %.",
    resultRetry: "{pct} %. The lesson is passed at {pass} %: read the traps again, then repeat with new questions.",
    backLesson: "Back to the lesson", nextLesson: "Next lesson",
    fcTitle: "Forecast of the real exam", fcChance: "chance of reaching {pass}: {pct} %",
    fcRange: "Out of 10 sittings, 8 land between {low} and {high}.",
    fcFrom: "From {answers} first answers of yours to 3.0 questions ({timed} under the clock); the paper was simulated {runs} times.",
    fcRough: "There is little data yet, so the range is wide.", fcFair: "Enough data for a rough picture.",
    fcGood: "The data equals a whole paper sat under the clock.",
    fcNone: "No data yet. To get your forecast, answer this in every section (the drill of one lesson is enough), or sit one full mock:",
    fcPartial: "No total yet. Still missing:",
    fcNeed: "answers still needed: {n}", fcNeedTasks: "written tasks still needed: {n}", fcDo: "Do it",
    fcWays: "Two ways to your simulated result", fcStep: "Lesson {n}",
    fcShort: "Shortest way", fcShortMeta: "{n} drills · {q} questions · {min} minutes",
    fcShortGet: "Enough for a total and a chance of passing to appear, with a wide range.",
    fcShortGo: "Start: lesson {n}", fcShortDone: "Done: your total and chance are shown above.",
    fcFull: "Complete way", fcFullMeta: "1 full timed mock · {q} questions · {min} minutes",
    fcFullGet: "The closest forecast: the whole paper, under the clock as in the real exam.",
    fcFullGo: "Start the full mock", fcFullHave: "Timed answers so far: {n} of {q}.",
    fcFullDone: "Done: your data equals a whole paper sat under the clock.",
    fcIfTitle: "If you finish the course: your likely score", fcIfCol: "Every lesson at least", fcIfScore: "Score", fcIfChance: "Chance of {pass}",
    fcIfNow: "Now", fcIfPass: "{pct} % (course passed)", fcIfRow: "{pct} %", fcIfRaise: "{n} lessons are still below this figure",
    fcIfSub: "Lessons still below the figure are raised to it; lessons already above it count as they are. The range next to a score: 8 sittings out of 10.",
    fcIfNote: "This holds if you reach that rate in the real exam: under the clock, with no answers shown. A practice mark with the answers shown can be higher than the exam.",
    fcLost: "Most marks are lost in", fcLostRow: "about {n} points", fcHow: "How it is worked out, and its limits",
    fcHowList: [
      "Your first answer to each 3.0 question counts once. Repeating the same question does not raise the forecast.",
      "An answer in practice (no clock, answers shown) counts half; an answer in a timed mock counts in full.",
      "For every part your chance of a right answer is worked out, then the whole paper is sat {runs} times at random. The large number is the middle result.",
      "Writing is marked automatically from length and the points asked for. A real marker also judges grammar and word choice, so real writing marks can be lower.",
      "The real recordings use native speakers; Nadaku uses the voice of your device.",
      "CTI has published no pass mark for HSK 3.0; {pass} is the 60 % working line.",
      "The last measure remains the official sample paper sat under the clock.",
    ],
  },
};

function c3t(key, fill = {}) {
  let text = (COURSE3_TEXT[state.lang] || COURSE3_TEXT.en)[key] ?? COURSE3_TEXT.en[key] ?? key;
  for (const [name, value] of Object.entries(fill)) {
    text = text.replace(`{${name}}`, value);
  }
  return text;
}

// ---------- the course ----------
function course3Level() {
  const levels = guideLevels();
  return levels.includes(state.examLevel) ? state.examLevel : levels.includes(state.level) ? state.level : levels[levels.length - 1];
}

function course3Id(lesson) {
  return `${lesson.sec}${lesson.parts.join("")}`;
}

// The lessons of a level with the learner's mark on each.
function course3Lessons(level) {
  const store = (state.course3 && state.course3[level]) || {};
  const lang = GUIDE_LESSONS["L.dialogue"][state.lang] ? state.lang : "en";
  return guideLessons(level).map((lesson, index) => {
    const id = course3Id(lesson);
    const mark = store[id] && typeof store[id] === "object" ? store[id] : null;
    return { ...lesson, id, index, mark, done: Boolean(mark && mark.best >= COURSE3_PASS), text: GUIDE_LESSONS[lesson.type][lang] };
  });
}

function course3LessonName(lesson) {
  return `${sectionName(lesson.sec)} ${lesson.parts.map((p) => PART_ZH[p]).join(" + ")}`;
}

// A finished drill of a lesson: its score in percent is kept (runs, best, last).
function course3Note(level, lessonId, questions, responses, now = Date.now()) {
  let earned = 0;
  let possible = 0;
  for (const q of questions) {
    const w = questionWeight(q);
    earned += w * scoreExamQuestion(q, responses[q.key]);
    possible += w;
  }
  if (!possible) {
    return null;
  }
  const pct = Math.round((100 * earned) / possible);
  state.course3 = state.course3 && typeof state.course3 === "object" ? state.course3 : {};
  state.course3[level] = state.course3[level] && typeof state.course3[level] === "object" ? state.course3[level] : {};
  const old = state.course3[level][lessonId] || { n: 0, best: 0 };
  state.course3[level][lessonId] = { n: (old.n || 0) + 1, best: Math.max(old.best || 0, pct), last: pct, at: now };
  return state.course3[level][lessonId];
}

function course3StatusHtml(lesson) {
  if (!lesson.mark) {
    return `<span class="pill c3-new">${c3t("stNew")}</span>`;
  }
  return lesson.done ? `<span class="pill green">${c3t("stPass", { pct: lesson.mark.best })}</span>` : `<span class="pill red">${c3t("stRetry", { pct: lesson.mark.best })}</span>`;
}

function course3StartDrill(level, lesson) {
  const paper = flattenPaper(level, EXAM_H3);
  const count = paper.sections.reduce((sum, s) => sum + s.questions.length, 0);
  // A drill draws new questions whenever the bank holds more than the fixed paper, so that paper stays unseen for a mock.
  const parts = { [lesson.sec]: lesson.parts };
  const mix = typeof nextMix === "function" && mixBankSize(level).total > count ? nextMix(level, parts) : null;
  startExam(level, "practice", [lesson.sec], EXAM_H3, null, { parts, mix, lesson: lesson.id });
}

// A worked example: the question as the paper shows it, the answer and the reason behind a tap.
function course3ExampleHtml(q, number) {
  const it = q.item;
  const listening = isListening(q);
  const script = listening ? listeningScript(q) : null;
  const group = q.kind === "mc_group" || q.kind === "cloze" || q.kind === "sentence_insert" ? q.block : null;
  const subjective = EXAM_SUBJECTIVE.has(q.kind);
  // A text with several gaps: which gap this question is.
  const gap = q.kind === "cloze" ? "①②③④⑤"[q.index] : q.kind === "sentence_insert" ? `(${q.index + 1})` : "";
  const chartLine = it.chart ? `${it.chart.title}：${it.chart.rows.map(([label, value]) => `${label} ${value}%`).join("；")}` : null;
  const printed = listening ? (q.kind === "mc_group" && (q.block.printed || it.accept) ? [it.q] : [])
    : [it.passage || (group && group.passage), it.zh, it.stmt ? `★ ${it.stmt}` : null, it.q, q.kind === "compose" ? it.prompt : null, chartLine].flat().filter(Boolean);
  const options = it.opts || (q.kind === "sentence_insert" ? q.block.sents : q.kind === "fill_bank" ? q.block.bank : q.kind === "match_qa" ? q.block.opts : null);
  const translation = examTranslation(group || it);
  const why = state.lang === "id" ? it.ex_id : it.ex_en;
  const sample = subjective ? (q.kind === "compose" ? zhLines(it.sample.split("\n")) : `<span lang="zh-CN">${esc(it.samples ? it.samples.join(" / ") : it.sample || "")}</span>`) : "";
  return `<div class="c3-example">
    <p class="small muted tight"><b>${c3t("example", { n: number, q: q.n })}${gap ? ` · ${c3t("gap")} ${gap}` : ""}</b></p>
    ${listening ? `<button class="btn ghost small" type="button" data-play='${esc(JSON.stringify(script))}'>${icon("sound", 16)} ${t("listen")}</button>` : ""}
    ${it.pic ? `<div class="ex-pic-solo small">${pictureSvg(it.pic, 56)}</div>` : ""}
    ${it.pics ? `<div class="ex-pic-row">${it.pics.map((p, i) => `<figure><span class="ex-letter">${EXAM_LETTERS[i]}</span>${pictureSvg(p, 40)}</figure>`).join("")}</div>` : ""}
    ${q.kind === "pic_match" ? `<div class="ex-pic-row">${q.block.pics.map((p, i) => `<figure><span class="ex-letter">${EXAM_LETTERS[i]}</span>${pictureSvg(p, 40)}</figure>`).join("")}</div>` : ""}
    ${printed.length ? `<div class="review-stim">${zhLines(printed.slice(0, 12))}</div>` : ""}
    ${it.source_id ? `<p class="small"><span class="muted">${et("sourceText")}:</span> <span lang="${state.lang === "id" ? "id" : "en"}">${esc(sourceText(it))}</span></p>` : ""}
    ${options ? `<ol class="c3-opts" type="A" lang="zh-CN">${options.map((option) => `<li>${esc(String(option))}</li>`).join("")}</ol>` : ""}
    <details class="c3-answer">
      <summary>${c3t("showAnswer")}</summary>
      ${listening ? `<p class="small muted tight">${c3t("transcript")}</p><div class="review-stim">${zhLines(script.slice(0, 14))}</div>` : ""}
      ${subjective ? `<div class="small"><span class="muted">${et("sample")}:</span> ${sample}</div>`
        : `<p class="small">${c3t("answer")}: <b>${keyLabel(q)}</b></p>`}
      ${translation ? `<p class="small"><span class="muted">${et(q.block.gist ? "gist" : "translation")}:</span> ${translation}</p>` : ""}
      ${why ? `<p class="small"><span class="muted">${et("why")}:</span> ${esc(why)}</p>` : ""}
    </details>
  </div>`;
}

// Two examples of a lesson: its first question and one from a later text.
function course3Examples(lesson) {
  const first = lesson.questions[0];
  const later = lesson.questions.slice(Math.floor(lesson.questions.length / 2)).find((q) => q.block !== first.block)
    || lesson.questions.find((q) => q.block !== first.block);
  return later ? [first, later] : [first];
}

// The course card of the Exam page (3.0 format).
function course3CardHtml(level) {
  const lessons = course3Lessons(level);
  if (!lessons.length) {
    return "";
  }
  const rows = [...new Set(lessons.map((lesson) => lesson.sec))].map((sec) => {
    const own = lessons.filter((lesson) => lesson.sec === sec);
    const target = own.find((lesson) => !lesson.done) || own[0];
    return `<div class="ready-row"><span><b>${sectionName(sec)}</b> <span class="muted small">${own.filter((lesson) => lesson.done).length} / ${own.length} ${c3t("lessons")}</span></span>
      <a class="btn small ghost" data-course3-part="${sec}" href="#exam/course/${target.index + 1}">${c3t("partLink")}</a></div>`;
  }).join("");
  return `<section class="card course-card course3-card" aria-label="${c3t("card", { level: hskName(level) })}">
    <div class="paper-head"><h2 class="h3">${c3t("card", { level: hskName(level) })}</h2>
      <span class="pill">${lessons.filter((lesson) => lesson.done).length} / ${lessons.length} ${c3t("lessons")}</span></div>
    <p class="small muted tight">${c3t("cardSub", { pass: COURSE3_PASS })}</p>
    <div class="course-parts">${rows}</div>
    <a class="btn ghost block" id="course3-open" href="#exam/course">${icon("book", 18)} ${c3t("open")}</a>
  </section>`;
}

// The card on the result page after a lesson drill.
function course3ResultHtml(attempt) {
  if (!attempt.lesson) {
    return "";
  }
  const lessons = course3Lessons(attempt.level);
  const lesson = lessons.find((item) => item.id === attempt.lesson);
  if (!lesson) {
    return "";
  }
  const pct = attempt.scores[lesson.sec];
  const next = lessons[lesson.index + 1];
  return `<section class="card course3-result">
    <h2 class="h3">${c3t("resultTitle", { name: `${course3LessonName(lesson)} · ${esc(lesson.text.name)}` })}</h2>
    <p class="small">${pct >= COURSE3_PASS ? c3t("resultPass", { pct }) : c3t("resultRetry", { pct, pass: COURSE3_PASS })}</p>
    <div class="stack">
      ${pct >= COURSE3_PASS && next ? `<a class="btn block" id="c3-next" href="#exam/course/${next.index + 1}">${c3t("nextLesson")} ${icon("arrow", 16)}</a>` : ""}
      <a class="btn ghost block" id="c3-back" href="#exam/course/${lesson.index + 1}">${c3t("backLesson")}</a>
    </div>
  </section>`;
}

function renderCourse3(arg) {
  document.body.classList.remove("exam-focus");
  const level = course3Level();
  const lessons = course3Lessons(level);
  const number = Number((arg || "").split("/")[1]);
  if (number) {
    renderCourse3Lesson(level, lessons, number - 1);
    return;
  }
  const done = lessons.filter((lesson) => lesson.done).length;
  const target = lessons.find((lesson) => !lesson.done);
  const levels = guideLevels();
  view.innerHTML = `
    <a class="back-link" href="#exam">${icon("back", 16)} ${c3t("backExam")}</a>
    <h1>${c3t("title")}</h1>
    <p class="muted lead">${c3t("lead")}</p>
    <div class="seg" role="radiogroup" aria-label="HSK">
      ${levels.map((lv) => `<button class="seg-btn ${lv === level ? "on" : ""}" role="radio" aria-checked="${lv === level}" data-level="${lv}">${hskName(lv)}</button>`).join("")}
    </div>
    <section class="card c3-progress">
      <div class="paper-head"><h2 class="h3" id="c3-count">${c3t("progress", { done, all: lessons.length })}</h2></div>
      ${target ? `<a class="btn block" id="c3-continue" href="#exam/course/${target.index + 1}">${c3t("continueWith", { name: `${course3LessonName(target)}` })}</a>`
        : `<p class="small">${c3t("allDone")}</p><a class="btn block" href="#exam">${c3t("toMock")}</a>`}
    </section>
    ${forecastCardHtml(level)}
    ${[...new Set(lessons.map((lesson) => lesson.sec))].map((sec) => `<section class="card c3-section">
      <h2 class="h3">${sectionName(sec)}</h2>
      ${lessons.filter((lesson) => lesson.sec === sec).map((lesson) => `<a class="c3-row" href="#exam/course/${lesson.index + 1}" data-lesson-id="${lesson.id}">
        <span class="c3-num">${lesson.index + 1}</span>
        <span class="c3-name"><b lang="zh-CN">${lesson.parts.map((p) => PART_ZH[p]).join(" + ")}</b> <span>${esc(lesson.text.name)}</span>
          <span class="small muted block">${lesson.questions.length} ${gdt("items")} · ${lesson.minutes} ${gdt("min")}</span></span>
        ${course3StatusHtml(lesson)}</a>`).join("")}
    </section>`).join("")}
    <a class="btn ghost block" href="#exam/guide">${c3t("rulesLink")}</a>`;
  bind(".seg-btn[data-level]", (el) => {
    state.examLevel = Number(el.dataset.level);
    saveState();
    renderCourse3("course");
  });
}

function renderCourse3Lesson(level, lessons, index) {
  const lesson = lessons[index];
  if (!lesson) {
    view.innerHTML = `<a class="back-link" href="#exam/course">${icon("back", 16)} ${c3t("back")}</a><h1>${c3t("title")}</h1><div class="card"><p>${c3t("notFound")}</p></div>`;
    return;
  }
  const list = (lines) => lines.map((line) => `<li>${esc(line)}</li>`).join("");
  const text = lesson.text;
  const first = lesson.questions[0].n;
  const last = lesson.questions[lesson.questions.length - 1].n;
  const paperCount = flattenPaper(level, EXAM_H3).sections.reduce((sum, s) => sum + s.questions.length, 0);
  const fresh = typeof mixBankSize === "function" && mixBankSize(level).total > paperCount;
  const prev = lessons[index - 1];
  const next = lessons[index + 1];
  view.innerHTML = `
    <a class="back-link" href="#exam/course">${icon("back", 16)} ${c3t("back")}</a>
    <p class="small muted tight">${c3t("lessonOf", { level: hskName(level), n: index + 1, all: lessons.length })}</p>
    <h1>${sectionName(lesson.sec)} <span lang="zh-CN">${lesson.parts.map((p) => PART_ZH[p]).join(" + ")}</span>: ${esc(text.name)}</h1>
    <p class="small muted">${c3t("range", { range: first === last ? first : `${first}–${last}`, n: lesson.questions.length, min: lesson.minutes })} ${course3StatusHtml(lesson)}</p>
    <section class="card c3-method">
      <h2 class="h3">${c3t("s1")}</h2>
      <p class="small"><b>${gdt("what")}.</b> ${esc(text.what)}</p>
      <p class="small tight"><b>${gdt("steps")}</b></p><ol class="guide-list small">${list(text.steps)}</ol>
      <p class="small tight"><b>${gdt("traps")}</b></p><ul class="guide-list small">${list(text.traps)}</ul>
      <p class="small"><b>${gdt("pace")}.</b> ${esc(text.pace)}</p>
    </section>
    <section class="card c3-examples">
      <h2 class="h3">${c3t("s2")}</h2>
      <p class="small muted tight">${c3t("s2Sub")}</p>
      ${course3Examples(lesson).map((q, i) => course3ExampleHtml(q, i + 1)).join("")}
    </section>
    <section class="card c3-drill">
      <h2 class="h3">${c3t("s3")}</h2>
      <p class="small">${c3t("drillSub", { n: lesson.questions.length, pass: COURSE3_PASS })} ${c3t(fresh ? "drillNew" : "drillFixed")}</p>
      ${lesson.mark ? `<p class="small muted tight" id="c3-mark">${c3t("lastBest", { last: lesson.mark.last, best: lesson.mark.best, n: lesson.mark.n })}</p>` : ""}
      <button class="btn block" type="button" id="c3-start">${c3t(lesson.mark ? "again" : "start")}</button>
    </section>
    <div class="row between c3-nav">
      ${prev ? `<a class="btn ghost small" href="#exam/course/${index}">${icon("back", 16)} ${c3t("prev")}</a>` : "<span></span>"}
      ${next ? `<a class="btn ghost small" href="#exam/course/${index + 2}">${c3t("next")} ${icon("arrow", 16)}</a>` : "<span></span>"}
    </div>`;
  document.getElementById("c3-start").onclick = () => course3StartDrill(level, lesson);
  view.querySelectorAll("[data-play]").forEach((el) => {
    el.onclick = () => {
      stopAudio();
      examPlayToken += 1;
      speakExamLines(JSON.parse(el.dataset.play), level, examPlayToken, () => {});
    };
  });
  window.scrollTo(0, 0);
}

// ---------- the forecast ----------
// A small seeded generator (mulberry32): the same evidence gives the same forecast on every render.
function forecastRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let x = a;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

// Marsaglia and Tsang's draw from a gamma distribution; two of them make a beta draw.
function forecastGamma(shape, random) {
  if (shape < 1) {
    return forecastGamma(shape + 1, random) * Math.pow(random() || 1e-12, 1 / shape);
  }
  const d = shape - 1 / 3;
  const c = 1 / Math.sqrt(9 * d);
  for (;;) {
    const normal = Math.sqrt(-2 * Math.log(random() || 1e-12)) * Math.cos(2 * Math.PI * random());
    const v = (1 + c * normal) ** 3;
    if (v <= 0) {
      continue;
    }
    const u = random() || 1e-12;
    if (u < 1 - 0.0331 * normal ** 4 || Math.log(u) < 0.5 * normal * normal + d * (1 - v + Math.log(v))) {
      return d * v;
    }
  }
}

function forecastBeta(a, b, random) {
  const x = forecastGamma(a, random);
  const y = forecastGamma(b, random);
  return x + y > 0 ? x / (x + y) : 0.5;
}

// What the learner's answers say about each lesson: the weighted score and the weighted number of questions.
// An objective question counts once, at its first answer; a writing task counts every time it is written.
function forecastEvidence(level) {
  const rows = {};
  const seen = new Set();
  const lessonOf = new Map();
  for (const lesson of guideLessons(level)) {
    for (const part of lesson.parts) {
      lessonOf.set(`${lesson.sec}:${part}`, course3Id(lesson));
    }
  }
  let answers = 0;
  let timed = 0;
  const attempts = (state.examAttempts || []).filter((a) => a.level === level && a.set === EXAM_H3 && a.responses && Array.isArray(a.sections))
    .sort((a, b) => a.date - b.date);
  for (const attempt of attempts) {
    if (attempt.mix && (typeof mixUsable !== "function" || !mixUsable(level, attempt.mix))) {
      continue;
    }
    const paper = cutPaper(flattenPaper(level, EXAM_H3, attempt.mix || null), attempt.parts || null);
    const underClock = attempt.mode !== "practice";
    for (const section of paper.sections) {
      if (!attempt.sections.includes(section.id)) {
        continue;
      }
      for (const q of section.questions) {
        const response = attempt.responses[q.key];
        const blank = response === undefined || response === null || response === "";
        const lessonId = lessonOf.get(`${q.sec}:${q.part}`);
        // A blank under the clock is a lost mark; a blank in practice is a question that was not reached.
        if (!lessonId || (blank && !underClock)) {
          continue;
        }
        if (!EXAM_SUBJECTIVE.has(q.kind)) {
          const id = q.origin || (attempt.mix ? `mix${attempt.mix.round}|${q.key}` : `${EXAM_H3}|${q.key}`);
          if (seen.has(id)) {
            continue;
          }
          seen.add(id);
        }
        const weight = underClock ? 1 : FORECAST_OPEN_WEIGHT;
        const row = rows[lessonId] || (rows[lessonId] = { score: 0, count: 0, answers: 0 });
        row.score += weight * scoreExamQuestion(q, response);
        row.count += weight;
        row.answers += 1;
        answers += 1;
        timed += underClock ? 1 : 0;
      }
    }
  }
  return { rows, answers, timed };
}

function forecastQuantile(sorted, share) {
  return sorted[Math.min(sorted.length - 1, Math.max(0, Math.round(share * (sorted.length - 1))))];
}

// What is known per lesson of a level: for every section its lessons with the two numbers (a, b) of the Beta
// estimate of the rate of right answers.
function forecastParts(level) {
  const paper = flattenPaper(level, EXAM_H3);
  const lessons = course3Lessons(level);
  const evidence = forecastEvidence(level);
  const sum = (values) => values.reduce((total, value) => total + value, 0);
  const sections = paper.sections.map((section) => {
    const own = lessons.filter((lesson) => lesson.sec === section.id);
    const row = (lesson) => evidence.rows[lesson.id] || { score: 0, count: 0, answers: 0 };
    const score = sum(own.map((lesson) => row(lesson).score));
    const count = sum(own.map((lesson) => row(lesson).count));
    const answers = sum(own.map((lesson) => row(lesson).answers));
    const mean = (score + 1) / (count + 2);
    const weight = sum(section.questions.map(questionWeight));
    return {
      id: section.id, answers, known: answers >= Math.min(FORECAST_MIN_ANSWERS, section.questions.length), weight,
      // What a total still needs from this section, and the lesson to do for it: the first one without an answer yet.
      need: Math.max(0, Math.min(FORECAST_MIN_ANSWERS, section.questions.length) - answers),
      tasks: section.questions.every((q) => EXAM_SUBJECTIVE.has(q.kind)),
      next: own.find((lesson) => !evidence.rows[lesson.id]) || own[0],
      lessons: own.map((lesson) => ({
        lesson,
        a: FORECAST_PRIOR * mean + row(lesson).score,
        b: FORECAST_PRIOR * (1 - mean) + (row(lesson).count - row(lesson).score),
      })),
      draws: [],
    };
  });
  return { paper, evidence, sections, seed: level * 7919 + evidence.answers * 31 + Math.round(sum(Object.values(evidence.rows).map((row) => row.score)) * 2) };
}

// Sits the paper `runs` times; returns the totals and fills the draws of every section.
function forecastSit(sections, random, runs) {
  const totals = [];
  for (let run = 0; run < runs; run += 1) {
    let total = 0;
    for (const section of sections) {
      let earned = 0;
      for (const { lesson, a, b } of section.lessons) {
        const chance = forecastBeta(a, b, random);
        for (const q of lesson.questions) {
          // A written task is marked in shares, so each task draws its own share; an objective question is right or wrong.
          earned += questionWeight(q) * (EXAM_SUBJECTIVE.has(q.kind) ? forecastBeta(a, b, random) : random() < chance ? 1 : 0);
        }
      }
      const score = Math.round((100 * earned) / Math.max(1, section.weight));
      section.draws.push(score);
      total += score;
    }
    totals.push(total);
  }
  return totals;
}

function forecastSpread(draws) {
  const sorted = [...draws].sort((x, y) => x - y);
  return { mid: forecastQuantile(sorted, 0.5), low: forecastQuantile(sorted, 0.1), high: forecastQuantile(sorted, 0.9) };
}

// The forecast of a level, or null when no 3.0 question of it was answered yet.
function examForecast(level, runs = FORECAST_RUNS) {
  const { paper, evidence, sections, seed } = forecastParts(level);
  if (!evidence.answers) {
    return null;
  }
  const sum = (values) => values.reduce((total, value) => total + value, 0);
  const totals = forecastSit(sections, forecastRandom(seed), runs);
  const spread = forecastSpread;
  const known = sections.every((section) => section.known);
  const count = paper.sections.reduce((total, section) => total + section.questions.length, 0);
  const gains = sections.filter((section) => section.known).flatMap((section) => section.lessons.map(({ lesson, a, b }) => ({
    lesson, lost: Math.round((100 * (1 - a / (a + b)) * sum(lesson.questions.map(questionWeight))) / Math.max(1, section.weight)),
  }))).filter((gain) => gain.lost >= 1).sort((x, y) => y.lost - x.lost).slice(0, 3);
  return {
    level, runs, known, pass: paper.pass, max: paper.total, answers: evidence.answers, timed: evidence.timed,
    strength: evidence.timed >= count ? "good" : evidence.answers >= count / 2 ? "fair" : "rough",
    sections: sections.map((section) => ({ id: section.id, known: section.known, answers: section.answers, ...spread(section.draws), need: section.need, tasks: section.tasks, next: section.next })),
    total: known ? spread(totals) : null,
    chance: known ? totals.filter((total) => total >= paper.pass).length / runs : null,
    gains,
  };
}

// What if: the paper sat with every lesson at `target` percent right or more. A lesson that is below the target is
// raised to it, with the weight of one drill of that lesson behind it; a lesson above the target stays as it is.
// Without any answer yet every lesson sits at the target, so the rows show what the course is worth from the start.
let forecastIfCache = { key: "", rows: null };

function examScenarios(level, runs = FORECAST_RUNS / 2) {
  const base = forecastParts(level);
  const key = `${level}|${runs}|${JSON.stringify(base.evidence.rows)}`;
  if (forecastIfCache.key === key) {
    return forecastIfCache.rows;
  }
  const rows = FORECAST_TARGETS.map((target) => {
    let raise = 0;
    const sections = base.sections.map((section) => ({
      ...section,
      draws: [],
      lessons: section.lessons.map(({ lesson, a, b }) => {
        if (a / (a + b) >= target / 100) {
          return { lesson, a, b };
        }
        raise += 1;
        const size = Math.max(a + b, FORECAST_PRIOR + FORECAST_OPEN_WEIGHT * lesson.questions.length);
        return { lesson, a: (size * target) / 100, b: size * (1 - target / 100) };
      }),
    }));
    const totals = forecastSit(sections, forecastRandom(base.seed + target * 104729), runs);
    return { target, raise, max: base.paper.total, pass: base.paper.pass, total: forecastSpread(totals), chance: totals.filter((total) => total >= base.paper.pass).length / runs };
  });
  forecastIfCache = { key, rows };
  return rows;
}

function forecastPercent(chance) {
  return chance > 0.99 ? "> 99" : chance < 0.01 ? "< 1" : String(Math.round(chance * 100));
}

// The what-if table of the forecast card: now (when there is a total) and one row per target.
function forecastIfHtml(level, forecast) {
  const rows = examScenarios(level);
  const cells = (name, total, chance, note = "") => `<td>${name}${note}</td><td><b>${total.mid}</b> <span class="muted fc-span">${total.low}–${total.high}</span></td>
    <td><span class="pill ${chance >= 0.5 ? "green" : "red"}">${forecastPercent(chance)} %</span></td>`;
  return `<div class="fc-if">
    <p class="small tight"><b id="fc-if-title">${c3t("fcIfTitle")}</b></p>
    <table class="fc-table small">
      <thead><tr><th>${c3t("fcIfCol")}</th><th>${c3t("fcIfScore")}</th><th>${c3t("fcIfChance", { pass: rows[0].pass })}</th></tr></thead>
      <tbody>
        ${forecast && forecast.total ? `<tr data-scenario="now">${cells(c3t("fcIfNow"), forecast.total, forecast.chance)}</tr>` : ""}
        ${rows.map((row) => `<tr data-scenario="${row.target}">${cells(c3t(row.target === COURSE3_PASS ? "fcIfPass" : "fcIfRow", { pct: row.target }), row.total, row.chance,
          forecast && row.raise ? `<span class="muted block fc-raise">${c3t("fcIfRaise", { n: row.raise })}</span>` : "")}</tr>`).join("")}
      </tbody>
    </table>
    <p class="small muted tight">${c3t("fcIfSub")} ${c3t("fcIfNote")}</p>
  </div>`;
}

// A section the forecast has too few answers from: how many it still needs and the lesson whose drill gives them.
function forecastNeedHtml(section) {
  const lesson = section.next;
  return `<div class="ready-row fc-missing"><span>${sectionName(section.id)}: <span class="muted">${c3t(section.tasks ? "fcNeedTasks" : "fcNeed", { n: section.need })}</span>
      <span class="muted small block"><span lang="zh-CN">${lesson.parts.map((p) => PART_ZH[p]).join(" + ")}</span> ${esc(lesson.text.name)} · ${lesson.questions.length} ${gdt("items")} · ${lesson.minutes} ${gdt("min")}</span></span>
    <a class="btn small ghost" data-forecast-need="${section.id}" href="#exam/course/${lesson.index + 1}">${c3t("fcDo")}</a></div>`;
}

// The two ways to a forecast. Shortest: per section that has too few answers, the lessons whose drills fill the
// gap (the ones without an answer first). Complete: the whole 3.0 paper under the clock, which is what makes the
// forecast "good" (every question answered with the time limit on).
function forecastWays(level) {
  const { paper, evidence, sections } = forecastParts(level);
  const sum = (values) => values.reduce((total, value) => total + value, 0);
  const lessons = [];
  for (const section of sections) {
    let need = section.need;
    const own = section.lessons.map((entry) => entry.lesson);
    for (const lesson of [...own.filter((l) => !evidence.rows[l.id]), ...own.filter((l) => evidence.rows[l.id])]) {
      if (need <= 0) {
        break;
      }
      lessons.push(lesson);
      need -= lesson.questions.length;
    }
  }
  const questions = sum(paper.sections.map((section) => section.questions.length));
  return {
    short: { lessons, questions: sum(lessons.map((lesson) => lesson.questions.length)), minutes: sum(lessons.map((lesson) => lesson.minutes)), done: sections.every((section) => section.known) },
    full: { sections: paper.sections.map((section) => ({ id: section.id, questions: section.questions.length, minutes: section.minutes })),
      questions, minutes: sum(paper.sections.map((section) => section.minutes)), timed: Math.min(evidence.timed, questions), done: evidence.timed >= questions },
  };
}

function forecastWaysHtml(level) {
  const { short, full } = forecastWays(level);
  const first = short.lessons[0];
  if (short.done && full.done) {
    return ""; // both walked: the total above and the line under the table already say so
  }
  return `<div class="fc-ways" id="fc-ways">
    <p class="small tight"><b>${c3t("fcWays")}</b></p>
    <div class="fc-way" data-way="short">
      <p class="tight"><b>${c3t("fcShort")}</b>${short.done ? "" : ` <span class="muted small">${c3t("fcShortMeta", { n: short.lessons.length, q: short.questions, min: short.minutes })}</span>`}</p>
      ${short.done ? `<p class="small tight"><span class="pill green">${icon("check", 14)}</span> ${c3t("fcShortDone")}</p>`
        : `<p class="small tight" data-way-steps="${short.lessons.map((lesson) => lesson.index + 1).join(",")}">${c3t("fcStep", { n: short.lessons.map((lesson) => lesson.index + 1).join(", ") })}</p>
      <p class="small muted tight">${c3t("fcShortGet")}</p>
      <a class="btn small" data-way-go="short" href="#exam/course/${first.index + 1}">${c3t("fcShortGo", { n: first.index + 1 })}</a>`}
    </div>
    <div class="fc-way" data-way="full">
      <p class="tight"><b>${c3t("fcFull")}</b>${full.done ? "" : ` <span class="muted small">${c3t("fcFullMeta", { q: full.questions, min: full.minutes })}</span>`}</p>
      ${full.done ? `<p class="small tight"><span class="pill green">${icon("check", 14)}</span> ${c3t("fcFullDone")}</p>`
        : `<p class="small tight">${full.sections.map((section) => `${sectionName(section.id)} ${section.questions} ${gdt("items")} · ${section.minutes} ${gdt("min")}`).join(`<span class="muted" aria-hidden="true"> → </span>`)}</p>
      <p class="small muted tight">${c3t("fcFullGet")} ${c3t("fcFullHave", { n: full.timed, q: full.questions })}</p>
      <button class="btn small ghost" type="button" data-way-go="full" data-level="${level}">${c3t("fcFullGo")}</button>`}
    </div>
  </div>`;
}

// The whole 3.0 paper of a level under the clock, on the fixed paper (the drills draw from the rest of the bank).
// An exam that is still open is not thrown away: the exam page shows it first.
function forecastStartFull(level) {
  if (loadExamProgress()) {
    location.hash = "#exam";
    return;
  }
  startExam(level, "full", flattenPaper(level, EXAM_H3).sections.map((section) => section.id), EXAM_H3);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest ? event.target.closest('[data-way-go="full"]') : null;
  if (button) {
    forecastStartFull(Number(button.dataset.level));
  }
});

function forecastCardHtml(level) {
  const forecast = examForecast(level);
  const how = `<details class="fc-how small"><summary>${c3t("fcHow")}</summary>
    <ul class="guide-list small">${c3t("fcHowList").map((line) => `<li>${esc(line.replace("{runs}", FORECAST_RUNS).replace("{pass}", flattenPaper(level, EXAM_H3).pass))}</li>`).join("")}</ul></details>`;
  if (!forecast) {
    return `<section class="card forecast-card" aria-labelledby="fc-title">
      <h2 class="h3" id="fc-title">${c3t("fcTitle")} · ${hskName(level)}</h2>
      <p class="small tight" id="fc-none">${c3t("fcNone")}</p>
      <div class="result-sections fc-sections" id="fc-steps">${forecastParts(level).sections.map(forecastNeedHtml).join("")}</div>
      ${forecastWaysHtml(level)}
      ${forecastIfHtml(level, null)}${how}</section>`;
  }
  const percent = forecast.chance === null ? "" : forecastPercent(forecast.chance);
  return `<section class="card forecast-card" aria-labelledby="fc-title">
    <h2 class="h3" id="fc-title">${c3t("fcTitle")} · ${hskName(level)}</h2>
    ${forecast.total ? `<p class="ready-score"><span class="big" id="fc-total">${forecast.total.mid}</span><span class="muted"> / ${forecast.max}</span>
        <span class="pill ${forecast.chance >= 0.5 ? "green" : "red"}" id="fc-chance">${c3t("fcChance", { pass: forecast.pass, pct: percent })}</span></p>
      <p class="small tight" id="fc-range">${c3t("fcRange", { low: forecast.total.low, high: forecast.total.high })}</p>`
      : `<p class="small tight" id="fc-partial">${c3t("fcPartial")}</p>`}
    <div class="result-sections fc-sections">${forecast.sections.map((section) => (section.known
      ? `<div class="rs-row fc-row"><span>${sectionName(section.id)}</span><span class="rs-bar"><span style="width:${section.mid}%"></span></span><b>${section.mid} <span class="muted fc-span">${section.low}–${section.high}</span></b></div>`
      : forecastNeedHtml(section))).join("")}</div>
    ${forecast.gains.length ? `<p class="small tight"><b>${c3t("fcLost")}</b></p>
      <ul class="fc-gains">${forecast.gains.map((gain) => `<li><a href="#exam/course/${gain.lesson.index + 1}">${course3LessonName(gain.lesson)}</a> <span class="muted small">${c3t("fcLostRow", { n: gain.lost })}</span></li>`).join("")}</ul>` : ""}
    ${forecastWaysHtml(level)}
    ${forecastIfHtml(level, forecast)}
    <p class="small muted tight" id="fc-from">${c3t("fcFrom", { answers: forecast.answers, timed: forecast.timed, runs: forecast.runs })} ${c3t(forecast.strength === "good" ? "fcGood" : forecast.strength === "fair" ? "fcFair" : "fcRough")}</p>
    ${how}
  </section>`;
}
