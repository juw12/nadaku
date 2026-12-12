// Nada, the study guide.
// Rule-based and fully offline: Nada reads your progress on this device (and your exam date, if set), builds today's queue, always shows
// the single next step with the reason for it, and moves you to the next step after each session until the
// queue is empty. No cloud model is involved.
"use strict";

const GUIDE_TEXT = {
  id: {
    role: "pemandu belajarmu",
    planTitle: "Rencana hari ini",
    of: "dari",
    stepsDone: "langkah selesai",
    doneLabel: "selesai",
    next: "Berikutnya",
    why: "Kenapa",
    start: "Mulai",
    allDoneTitle: "Semua langkah hari ini selesai",
    allDoneMore: "Antrean baru siap besok. Masih semangat? Pilih tambahan di bawah.",
    allDoneLine: "Kerja bagus hari ini! Ingatanmu paling kuat kalau besok kamu kembali sebentar.",
    extraLearn: "Tambah 5 kata lagi",
    extraStats: "Lihat statistik",
    openGuide: "Buka panduan Nada",
    allDoneShort: "Antrean hari ini beres",
    afterThis: "Setelah ini",
    afterThisDone: "Setelah ini, rencana hari ini selesai.",
    close: "Tutup",
    honest: "Nada menyusun rencana dari progres di perangkat ini. Aturannya tetap dan offline, tanpa AI di server.",
    tipTitle: "Tips untuk layar ini",
    stepReview: "Ulang {n} kartu yang jatuh tempo",
    whyReview: "Kartu ini hampir terlupa. Mengulang sekarang paling hemat waktu.",
    stepLearn: "Pelajari 5 kata baru HSK {lv}",
    whyLearn: "Kata baru sedikit demi sedikit setiap hari lebih awet daripada banyak sekaligus.",
    stepTones: "Latih titik lemah: {tone}",
    stepTonesAny: "Latih 10 nada",
    whyTones: "Nada ini paling sering salah di catatanmu.",
    whyTonesAny: "Telinga yang terlatih membuat kosakata lebih mudah diingat.",
    stepWrite: "Tulis 1 karakter",
    whyWrite: "Menulis urutan goresan memperkuat ingatan bentuk karakter.",
    stepTalk: "Satu percakapan singkat",
    whyTalk: "Kata yang dipakai dalam kalimat lebih cepat keluar saat bicara.",
    stepExam: "Latihan 1 bagian ujian HSK {lv}",
    whyExam: "Latihan format ujian seminggu sekali membuat hari ujian terasa biasa.",
    stepMistakes: "Ulang {n} soal ujian yang salah",
    whyMistakes: "Soal yang pernah salah paling mungkin salah lagi. Dua kali benar, soal itu keluar dari buku.",
    stepWeak: "Latih bagian terlemahmu: {section}",
    whyWeak: "Rata-rata {section} kamu {score} dari 100 di simulasi terakhir, paling rendah dari semua bagian.",
    stepLesson: "Pelajaran {n}: {part}",
    stepLessonToday: "Pelajaran kursus HSK 6 hari ini",
    whyLesson: "Catatan singkat, contoh soal dengan cara berpikirnya, lalu latihan pilih jawaban. Tanpa mengetik. Pelajaran selesai: {done} dari {total}.",
    stepLearnPace: "Pelajari {n} kata baru HSK {lv}",
    stepLearnMore: "Pelajari {n} kata baru HSK {lv} lagi",
    whyLearnPace: "Sisa hari ke ujian: {days}. Kata yang belum dipelajari: {left}. Itu berarti {pace} kata per hari.",
    whyLearnEasy: "Sisa hari ke ujian: {days}. Kata yang belum dipelajari: {left}. Lima kata sehari sudah cukup untuk selesai tepat waktu.",
    whyLearnCap: "Sisa hari ke ujian: {days}. Kata yang belum dipelajari: {left}. Itu {pace} kata per hari, terlalu banyak untuk diingat. Nada membatasi {cap} per hari dan mendahulukan latihan soal.",
    stepMock: "Simulasi penuh HSK {lv}",
    whyMock: "Simulasi penuh terakhirmu {n} hari lalu. Sisa hari ke ujian: {days}, jadi satu simulasi setiap {every} hari menjaga perkiraan nilaimu tetap baru.",
    whyMockFirst: "Belum ada simulasi penuh. Satu simulasi menunjukkan bagian terlemahmu, lalu Nada melatih bagian itu.",
    lineExam: "{days} hari lagi ke ujian HSK {lv}. Hari ini {left} langkah, sekitar {min} menit.",
    lineExamTomorrow: "Ujian HSK {lv} kamu besok. Hari ini {left} langkah ringan, sekitar {min} menit.",
    lineExamToday: "Hari ini ujianmu. Cukup ulang sebentar, lalu berangkat dengan tenang. Semoga sukses!",
    lineFirst: "Halo, aku Nada. Aku akan memandu kamu langkah demi langkah. Mulai dari langkah pertama di bawah.",
    lineMany: "Hari ini agak padat: {n} kartu jatuh tempo. Rencananya {left} langkah, sekitar {min} menit.",
    lineProgress: "Bagus, {done} langkah selesai. Tinggal {left} lagi.",
    lineStart: "Rencana hari ini sudah siap: {left} langkah, sekitar {min} menit.",
    afterTitle: "Nada: langkah berikutnya",
    afterDone: "Itu langkah terakhir hari ini. Antrian kosong, kerja bagus.",
    minutes: "menit",
    tips: {
      vocab: "Ketuk sebuah kata untuk mendengar suaranya. Pilih level HSK di atas untuk melihat daftar lain.",
      learn: "Dengarkan dulu, baru lihat arti. Tekan spasi atau Enter untuk lanjut.",
      review: "Jawab jujur. Kartu yang kamu tandai sulit akan muncul lagi lebih cepat.",
      tones: "Nada 3 turun lalu naik. Kalau ragu, ucapkan pelan dan lihat kurva suaramu.",
      write: "Ikuti urutan goresan: atas ke bawah, kiri ke kanan. Goresan yang benar akan terkunci.",
      talk: "Pilih jawaban, lalu tahan tombol mikrofon untuk menirukan. Semua offline.",
      exam: "Mulai dari latihan per bagian. Simulasi penuh paling berguna seminggu sekali.",
      me: "Ganti level HSK atau target harian di sini. Rencana Nada ikut menyesuaikan.",
      practice: "Nada dulu kalau ragu mau mulai dari mana: lima menit sehari sudah terasa.",
      stats: "Garis diagonal berarti ramalan ingatan tepat. Semakin dekat titik ke garis, semakin akurat.",
      indo: "Mulai dari kata yang sudah kamu kenal, lalu hindari jebakan pinyin di bagian bawah.",
    },
  },
  en: {
    role: "your study guide",
    planTitle: "Today's plan",
    of: "of",
    stepsDone: "steps done",
    doneLabel: "done",
    next: "Next",
    why: "Why",
    start: "Start",
    allDoneTitle: "Every step for today is done",
    allDoneMore: "A new queue is ready tomorrow. Still keen? Pick an extra below.",
    allDoneLine: "Great work today! Memory sticks best if you come back briefly tomorrow.",
    extraLearn: "Learn 5 more words",
    extraStats: "View stats",
    openGuide: "Open Nada's guide",
    allDoneShort: "Today's queue is done",
    afterThis: "After this",
    afterThisDone: "After this, today's plan is complete.",
    close: "Close",
    honest: "Nada builds the plan from progress stored on this device. The rules are fixed and offline, with no AI server.",
    tipTitle: "Tip for this screen",
    stepReview: "Review {n} due cards",
    whyReview: "These cards are close to being forgotten. Reviewing now saves the most time.",
    stepLearn: "Learn 5 new HSK {lv} words",
    whyLearn: "A few new words every day last longer than many at once.",
    stepTones: "Practise your weak spot: {tone}",
    stepTonesAny: "Practise 10 tones",
    whyTones: "This tone is the one you miss most often.",
    whyTonesAny: "A trained ear makes vocabulary easier to remember.",
    stepWrite: "Write 1 character",
    whyWrite: "Writing the stroke order strengthens memory of the character's shape.",
    stepTalk: "One short conversation",
    whyTalk: "Words you use in sentences come out faster when you speak.",
    stepExam: "Practise 1 HSK {lv} exam section",
    whyExam: "Practising the exam format once a week makes test day feel normal.",
    stepMistakes: "Redo {n} missed exam questions",
    whyMistakes: "A question you missed once is the one you are most likely to miss again. Two right answers clear it from the notebook.",
    stepWeak: "Practise your weakest part: {section}",
    whyWeak: "Your {section} average is {score} out of 100 in your latest mocks, the lowest of all parts.",
    stepLesson: "Lesson {n}: {part}",
    stepLessonToday: "Today's HSK 6 course lesson",
    whyLesson: "Short notes, a solved example with the thinking, then a tap drill. No typing. Lessons done: {done} of {total}.",
    stepLearnPace: "Learn {n} new HSK {lv} words",
    stepLearnMore: "Learn {n} more new HSK {lv} words",
    whyLearnPace: "Days to the exam: {days}. Words still new: {left}. That needs {pace} words a day.",
    whyLearnEasy: "Days to the exam: {days}. Words still new: {left}. Five a day finishes the list in time.",
    whyLearnCap: "Days to the exam: {days}. Words still new: {left}. That would be {pace} a day, too many to remember. Nada caps it at {cap} a day and puts exam practice first.",
    stepMock: "Full HSK {lv} mock exam",
    whyMock: "Your last full mock was {n} days ago. Days to the exam: {days}, so one mock every {every} days keeps your score estimate fresh.",
    whyMockFirst: "No full mock yet. One mock shows your weakest part, and Nada then drills that part.",
    lineExam: "{days} days to your HSK {lv} exam. Today: {left} steps, about {min} minutes.",
    lineExamTomorrow: "Your HSK {lv} exam is tomorrow. Today: {left} light steps, about {min} minutes.",
    lineExamToday: "Your exam is today. A short review is enough, then go in calm. Good luck!",
    lineFirst: "Hi, I'm Nada. I'll guide you step by step. Start with the first step below.",
    lineMany: "A busy day: {n} cards are due. The plan is {left} steps, about {min} minutes.",
    lineProgress: "Nice, {done} steps done. {left} to go.",
    lineStart: "Today's plan is ready: {left} steps, about {min} minutes.",
    afterTitle: "Nada: next step",
    afterDone: "That was the last step for today. The queue is empty, well done.",
    minutes: "min",
    tips: {
      vocab: "Tap a word to hear it. Pick an HSK level above to see another list.",
      learn: "Listen first, then check the meaning. Press Space or Enter to continue.",
      review: "Answer honestly. Cards you mark as hard come back sooner.",
      tones: "Tone 3 dips then rises. If unsure, say it slowly and watch your pitch curve.",
      write: "Follow the stroke order: top to bottom, left to right. Correct strokes lock in place.",
      talk: "Pick a reply, then hold the mic button to repeat it. Everything works offline.",
      exam: "Start with practice by section. A full mock is most useful once a week.",
      me: "Change your HSK level or daily goal here. Nada's plan adjusts to it.",
      practice: "Start with tones if you are not sure where to begin: five minutes a day already shows.",
      stats: "The diagonal means perfect memory forecasts. Dots close to the line mean accurate forecasts.",
      indo: "Start with words you already know, then avoid the pinyin traps further down.",
    },
  },
};

// Minimum activity (XP earned in that area today) that counts a step as done.
const GUIDE_DONE_XP = { review: 1, learn: 5, tones: 5, write: 2, talk: 5, exam: 1 };
const GUIDE_MINUTES = { review: 6, learn: 5, tones: 3, write: 3, talk: 3, exam: 10, mistakes: 8, weak: 10, lesson: 10 };
// The plan once an exam date is set in Profile.
const GUIDE_REDO_DONE = 5; // notebook questions redone today that tick the step
const GUIDE_DRILL_DONE = 5; // checked questions of the weakest part that tick the step
const GUIDE_REDO_SHOWN = 20; // one redo round holds at most this many questions
const GUIDE_LEARN_CAP = 30; // most new words a day Nada asks for
const GUIDE_EXAM_NEAR = 14; // the last two weeks: a mock every 3 days, no tone drill
const GUIDE_EXAM_WINDOW = 60; // inside this window a mock every 7 days, before it every 14
const GUIDE_MOCK_MINUTES = { 1: 32, 2: 47, 3: 80, 4: 95, 5: 115, 6: 130 };
const GUIDE_HUB_ROUTES = ["vocab", "practice", "talk", "exam", "stats", "indo"];

const GUIDE_ICONS = { review: "review", learn: "plus", tones: "tone", write: "pen", talk: "chat", exam: "exam", mistakes: "review", weak: "exam", lesson: "book" };
const GUIDE_AREAS = ["review", "learn", "tones", "write", "talk", "exam"];

function gt(key) {
  const table = GUIDE_TEXT[state.lang] || GUIDE_TEXT.id;
  return table[key] ?? GUIDE_TEXT.id[key] ?? key;
}

function fill(text, values) {
  return String(text).replace(/\{(\w+)\}/g, (_, name) => (values[name] ?? ""));
}

function guideActivity(day = dateKey(Date.now())) {
  if (!state.activity || typeof state.activity !== "object") {
    state.activity = {};
  }
  if (!state.activity[day]) {
    state.activity[day] = {};
  }
  return state.activity[day];
}

// Called from addXP: credits the XP to the area of the current screen.
function guideRecord(amount, now = Date.now()) {
  const area = (location.hash.slice(1) || "home").split("/")[0];
  if (!GUIDE_AREAS.includes(area) || !(amount > 0)) {
    return;
  }
  const today = guideActivity(dateKey(now));
  today[area] = (today[area] || 0) + amount;
  const keep = new Set(Array.from({ length: 14 }, (_, i) => dateKey(now - i * DAY)));
  for (const day of Object.keys(state.activity)) {
    if (!keep.has(day)) {
      delete state.activity[day];
    }
  }
}

// Called when a learn session ends: the exam plan asks for a number of new words a day, not for one session.
function guideNoteWords(count, now = Date.now()) {
  const today = guideActivity(dateKey(now));
  today.words = (today.words || 0) + Math.max(0, count);
  return today.words;
}

// Called when a course drill is finished (not a redo of missed items): one drill a day ticks the lesson step.
function guideNoteLesson(now = Date.now()) {
  const today = guideActivity(dateKey(now));
  today.lesson = (today.lesson || 0) + 1;
  return today.lesson;
}

// HSK 6 only: the next unfinished course lesson that teaches an exam part, in course order.
// The starting test and the mock lesson are left out: the first has a typed item, the second is the mock step itself.
function guideLessonStep(today, add) {
  if (state.level !== 6 || typeof COURSE === "undefined" || typeof courseLessonStatus !== "function") {
    return;
  }
  const doneToday = (today.lesson || 0) >= 1;
  const lessons = COURSE.lessons.filter((lesson) => (lesson.covers || []).length);
  const open = lessons.filter((lesson) => !courseLessonStatus(lesson).done);
  if (!open.length && !doneToday) {
    return;
  }
  // The same lesson as the course's own Continue button: the one last opened if it is an unfinished exam-part lesson,
  // otherwise the first unfinished one. Home and the course list never name two different lessons.
  const resumed = typeof courseNextLesson === "function" ? courseNextLesson() : null;
  const lesson = (resumed && open.includes(resumed) ? resumed : open[0]) || null;
  const name = (value) => (typeof value === "string" ? value : value[state.lang] ?? value.en);
  const title = lesson && !doneToday
    ? fill(gt("stepLesson"), { n: COURSE.lessons.indexOf(lesson), part: name(lesson.part) })
    : gt("stepLessonToday");
  // Counted like the course list and the Continue card (every course lesson), so one screen never shows two totals.
  const doneCount = typeof courseDoneCount === "function" ? courseDoneCount() : lessons.length - open.length;
  const totalCount = typeof courseDoneCount === "function" ? COURSE.lessons.length : lessons.length;
  add("lesson", title, fill(gt("whyLesson"), { done: doneCount, total: totalCount }),
    lesson ? `#course/${lesson.id}` : "#course", { done: doneToday, lesson: lesson ? lesson.id : null });
}

function daysSinceExam(now) {
  const dates = (state.examAttempts || []).map((a) => a.date || a.at || 0).filter(Boolean);
  if (!dates.length) {
    return Infinity;
  }
  return (now - Math.max(...dates)) / DAY;
}

// Builds today's ordered queue. Each step: {id, title, why, href, icon, minutes, done}.
// Without an exam date: review, missed exam questions, one HSK 6 course lesson, new words, tones, writing, then talk or a weekly exam section.
// With an exam date (Profile): the plan is built for the exam, see guideExamSteps.
function guidePlan(now = Date.now()) {
  const today = guideActivity(dateKey(now));
  const due = dueWords(now).length;
  const learned = Object.keys(state.cards || {}).length;
  const levelLeft = wordsAtLevel(state.level).filter((w) => !(state.cards || {})[w.hanzi]).length;
  const weakest = typeof weakestTone === "function" ? weakestTone() : null;
  const daysLeft = typeof examDaysLeft === "function" ? examDaysLeft(now) : null;
  const steps = [];
  const add = (id, title, why, href, extra = {}) => {
    steps.push({
      id, title, why, href, icon: GUIDE_ICONS[id], minutes: GUIDE_MINUTES[id],
      done: (today[id] || 0) >= GUIDE_DONE_XP[id], ...extra,
    });
  };
  const addTones = () => {
    if (weakest) {
      add("tones", fill(gt("stepTones"), { tone: weakest }), gt("whyTones"), "#tones");
    } else {
      add("tones", gt("stepTonesAny"), gt("whyTonesAny"), "#tones");
    }
  };
  if (due > 0 || today.review) {
    add("review", fill(gt("stepReview"), { n: Math.max(due, 1) }), gt("whyReview"), "#review");
    if (due === 0) {
      steps[steps.length - 1].done = true;
    }
  }
  if (daysLeft === 0) {
    // Exam day: nothing new, only the cards that are due.
    return steps;
  }
  const open = typeof mistakeCounts === "function" ? mistakeCounts().open : 0;
  if (open > 0 || today.redo) {
    add("mistakes", fill(gt("stepMistakes"), { n: Math.min(Math.max(open, 1), GUIDE_REDO_SHOWN) }), gt("whyMistakes"), "#exam/mistakes",
      { done: open === 0 || (today.redo || 0) >= GUIDE_REDO_DONE });
  }
  if (daysLeft !== null) {
    guideExamSteps({ now, today, daysLeft, learned, levelLeft, add, addTones, steps });
    return steps;
  }
  guideLessonStep(today, add);
  if (levelLeft > 0 || today.learn) {
    add("learn", fill(gt("stepLearn"), { lv: state.level }), gt("whyLearn"), "#learn");
  }
  addTones();
  if (learned > 0) {
    add("write", gt("stepWrite"), gt("whyWrite"), "#write");
  }
  if (learned >= 20 && (daysSinceExam(now) >= 7 || today.exam)) {
    add("exam", fill(gt("stepExam"), { lv: state.level }), gt("whyExam"), "#exam");
  } else if (learned > 0) {
    add("talk", gt("stepTalk"), gt("whyTalk"), "#talk");
  }
  return steps;
}

// The exam plan: the weakest part of the learner's own mocks, new words at the pace the exam date asks for
// (capped), and a full mock at a rhythm that tightens as the date comes closer. Writing strokes and talk
// step aside; the tone drill goes too in the last two weeks.
function guideExamSteps({ now, today, daysLeft, learned, levelLeft, add, addTones, steps }) {
  const level = state.level;
  const todayKey = dateKey(now);
  const attempts = (state.examAttempts || []).filter((a) => a.level === level);
  const mocks = attempts.filter((a) => a.mode === "full");
  const lastMock = mocks.length ? Math.max(...mocks.map((a) => a.date || 0)) : 0;
  const mockToday = mocks.some((a) => dateKey(a.date || 0) === todayKey);
  const every = daysLeft <= GUIDE_EXAM_NEAR ? 3 : daysLeft <= GUIDE_EXAM_WINDOW ? 7 : 14;
  const sinceMock = lastMock ? Math.floor((now - lastMock) / DAY) : Infinity;
  // No mock on the day before the exam, and none for a learner with almost no words yet.
  const mockDue = learned >= 20 && daysLeft > 1 && sinceMock >= every;
  const ready = typeof examReadiness === "function" ? examReadiness(level) : null;

  // One course lesson a day (HSK 6), except on a mock day and on the day before the exam.
  if ((!mockDue && !mockToday && daysLeft > 1) || today.lesson) {
    guideLessonStep(today, add);
  }

  if (ready && ready.weakest && !mockDue && !mockToday) {
    const part = ready.weakest;
    const drilled = (today[`drill${part}`] || 0) >= GUIDE_DRILL_DONE
      || attempts.some((a) => a.mode === "practice" && (a.sections || []).includes(part) && dateKey(a.date || 0) === todayKey);
    add("weak", fill(gt("stepWeak"), { section: sectionName(part) }),
      fill(gt("whyWeak"), { section: sectionName(part), score: ready.bySection[part] }), "#exam", { done: drilled, section: part });
  }

  const wordsToday = today.words || 0;
  if (levelLeft > 0 || wordsToday) {
    const pace = Math.ceil((levelLeft + wordsToday) / Math.max(daysLeft, 1));
    const target = Math.min(GUIDE_LEARN_CAP, Math.max(5, Math.ceil(pace / 5) * 5));
    const done = wordsToday >= target || levelLeft === 0;
    const remaining = Math.max(target - wordsToday, 0);
    const why = pace > GUIDE_LEARN_CAP ? "whyLearnCap" : pace < 5 ? "whyLearnEasy" : "whyLearnPace";
    add("learn", fill(gt(wordsToday > 0 && !done ? "stepLearnMore" : "stepLearnPace"), { n: done ? target : remaining, lv: level }),
      fill(gt(why), { days: daysLeft, left: levelLeft, pace, cap: GUIDE_LEARN_CAP }), "#learn",
      { done, target, minutes: Math.max(5, remaining) });
  }

  if (daysLeft > GUIDE_EXAM_NEAR || steps.length < 2) {
    addTones();
  }

  if (mockDue || mockToday) {
    add("exam", fill(gt("stepMock"), { lv: level }),
      lastMock ? fill(gt("whyMock"), { n: sinceMock, days: daysLeft, every }) : gt("whyMockFirst"), "#exam",
      { done: mockToday, full: true, minutes: GUIDE_MOCK_MINUTES[level] || 90 });
  }
}

function guideSummary(now = Date.now()) {
  const steps = guidePlan(now);
  const done = steps.filter((s) => s.done).length;
  const left = steps.length - done;
  const next = steps.find((s) => !s.done) || null;
  const minutes = steps.filter((s) => !s.done).reduce((sum, s) => sum + s.minutes, 0);
  const due = dueWords(now).length;
  const daysLeft = typeof examDaysLeft === "function" ? examDaysLeft(now) : null;
  let line;
  let mood;
  if (daysLeft === 0) {
    line = gt("lineExamToday");
    mood = "cheer";
  } else if (!next) {
    line = gt("allDoneLine");
    mood = "cheer";
  } else if (!Object.keys(state.cards || {}).length) {
    line = gt("lineFirst");
    mood = "happy";
  } else if (next.id === "review" && due >= 15) {
    line = fill(gt("lineMany"), { n: due, left, min: minutes });
    mood = "think";
  } else if (done > 0) {
    line = fill(gt("lineProgress"), { done, left });
    mood = "encourage";
  } else if (daysLeft !== null) {
    line = fill(gt(daysLeft === 1 ? "lineExamTomorrow" : "lineExam"), { days: daysLeft, lv: state.level, left, min: minutes });
    mood = "happy";
  } else {
    line = fill(gt("lineStart"), { left, min: minutes });
    mood = "happy";
  }
  return { steps, done, left, next, minutes, line, mood };
}

function guideStepsHtml(summary, inSheet = false, justDone = -1) {
  // The current step is the primary button itself, so the next action appears once, not twice.
  const close = inSheet ? " data-close" : "";
  return `<ol class="guide-steps">${summary.steps.map((s, i) => {
    if (s === summary.next) {
      return `<li class="next merged"><a class="btn block guide-next" href="${s.href}"${close}>
        <span class="gs-mark" aria-hidden="true">${i + 1}</span>
        <span class="gn-title">${esc(s.title)}</span>
        <span class="gn-min">${s.minutes} ${gt("minutes")}</span></a>
        <p class="guide-why"><span>${gt("why")}:</span> ${esc(s.why)}</p></li>`;
    }
    const status = s.done ? (i === justDone ? "done just-done" : "done") : "todo";
    const marker = s.done ? icon("check", 14) : String(i + 1);
    return `<li class="${status}"><span class="gs-mark" aria-hidden="true">${marker}</span>
      <a href="${s.href}" class="gs-title">${esc(s.title)}</a>
      <span class="gs-min">${s.done ? "" : `${s.minutes} ${gt("minutes")}`}</span>
      <span class="sr-only">${s.done ? gt("doneLabel") : ""}</span></li>`;
  }).join("")}</ol>`;
}

// The plan card on the home screen.
function guideCardHtml(now = Date.now()) {
  const summary = guideSummary(now);
  // Remember how many steps were done when home was last drawn, so the step that just
  // got ticked off can pop once: the learner sees the queue move on.
  let justDone = -1;
  try {
    const key = `nada-done-${dateKey(now)}`;
    const before = Number(sessionStorage.getItem(key) || "0");
    if (summary.done > before) {
      summary.steps.forEach((s, i) => {
        if (s.done) {
          justDone = i;
        }
      });
    }
    sessionStorage.setItem(key, String(summary.done));
  } catch (error) {
    justDone = -1;
  }
  const next = summary.next;
  return `<section class="card guide" aria-labelledby="guide-title">
    <div class="guide-head">
      ${mascotSvg(summary.mood, 84)}
      <div class="guide-say">
        <p class="guide-name"><b id="guide-title">Nada</b> <span>${gt("role")}</span></p>
        <p class="guide-line">${esc(summary.line)}</p>
      </div>
    </div>
    ${next ? ""
      : `<div class="guide-done" role="status">
        <span class="gd-check" aria-hidden="true">${icon("check", 22)}</span>
        <div><b>${gt("allDoneTitle")}</b><p>${gt("allDoneMore")}</p></div>
      </div>
      <div class="row guide-extra"><a class="btn ghost small" href="#learn">${icon("plus", 16)} ${gt("extraLearn")}</a>
        <a class="btn ghost small" href="#stats">${icon("chart", 16)} ${gt("extraStats")}</a></div>`}
    <div class="guide-plan">
      <div class="row guide-plan-head"><span>${gt("planTitle")}</span><span class="spacer"></span>
        <span class="muted">${summary.done} ${gt("of")} ${summary.steps.length} ${gt("stepsDone")}</span></div>
      ${guideStepsHtml(summary, false, justDone)}
    </div>
  </section>`;
}

// Shown on every session-complete screen: hands the learner straight to the next queued step.
function guideNextHtml(now = Date.now()) {
  const summary = guideSummary(now);
  const next = summary.next;
  return `<div class="guide-after">
    ${mascotSvg(next ? "encourage" : "cheer", 44)}
    <div class="guide-after-body">
      <p class="guide-after-title">${next ? gt("afterTitle") : gt("allDoneTitle")}</p>
      <p class="muted small">${next ? esc(next.title) : gt("afterDone")}</p>
    </div>
    ${next ? `<a class="btn small guide-after-go" href="${next.href}">${gt("start")} ${icon("arrow", 16)}</a>`
      : `<a class="btn ghost small" href="#home">${icon("home", 16)}</a>`}
  </div>`;
}

// Quiet line on the exam section intro: the learner sees where Nada goes after the exam,
// without anything moving or competing while the timer runs.
function guideAfterExamHtml(now = Date.now()) {
  const summary = guideSummary(now);
  const after = summary.steps.find((s) => !s.done && !["exam", "weak", "mistakes"].includes(s.id));
  const text = after ? `${gt("afterThis")}: <b>${esc(after.title)}</b>` : esc(gt("afterThisDone"));
  return `<p class="ex-after-nada">${mascotSvg(after ? "happy" : "cheer", 32)}<span>${text}</span></p>`;
}

// Floating Nada button on the other screens: opens a sheet with a tip for this screen and today's queue.
function guideMountFab(routeName, force = false) {
  const old = document.getElementById("nada-fab");
  if (old) {
    old.remove();
  }
  const sheet = document.getElementById("nada-sheet");
  if (sheet) {
    sheet.remove();
  }
  // The Profile page is a form; the floating button sat on top of its controls, so it stays away there.
  const hidden = ["home", "", "onboarding", "me", "sprint", "skills"].includes(routeName) || !state.onboarded || document.body.classList.contains("exam-focus")
    || (!force && location.search.includes("test=1"));
  if (hidden) {
    return;
  }
  const fab = document.createElement("button");
  fab.id = "nada-fab";
  fab.className = "nada-fab";
  fab.type = "button";
  fab.setAttribute("aria-label", gt("openGuide"));
  const summary = guideSummary();
  // On hub screens (not mid-session) Nada shows the next step as a label, so it is visible without a tap.
  const hash = location.hash.slice(1);
  const hub = GUIDE_HUB_ROUTES.includes(routeName) && !hash.includes("/");
  // No label when this screen already offers the same step as a visible link: one action, one wording.
  const sameLinkOnScreen = summary.next && !!document.querySelector(`#view a[href="${summary.next.href}"]`);
  const showLabel = hub && summary.next && summary.next.href !== `#${routeName}` && !sameLinkOnScreen;
  const label = showLabel
    ? `<span class="nada-pill-text"><small>${gt("next")}</small><b>${esc(summary.next.title)}</b></span>`
    : (hub && !summary.next ? `<span class="nada-pill-text"><small>Nada</small><b>${gt("allDoneShort")}</b></span>` : "");
  if (label) {
    fab.classList.add("nada-pill");
    fab.setAttribute("aria-label", `${gt("openGuide")}. ${summary.next ? `${gt("next")}: ${summary.next.title}` : gt("allDoneShort")}`);
  }
  fab.innerHTML = `${mascotSvg(summary.next ? "happy" : "cheer", 40)}${label}${summary.left ? `<span class="nada-badge">${summary.left}</span>` : ""}`;
  fab.addEventListener("click", () => guideOpenSheet(routeName));
  document.body.appendChild(fab);
  guideBindScroll();
}

// While the learner scrolls down, the pill tucks to just Nada so it never covers content;
// scrolling up, the top of the page or the page end brings the label back.
let guideScrollBound = false;
let guideLastY = 0;
function guideBindScroll() {
  if (guideScrollBound) {
    return;
  }
  guideScrollBound = true;
  guideLastY = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const fab = document.getElementById("nada-fab");
    if (fab && fab.classList.contains("nada-pill")) {
      const nearEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 24;
      if (y <= 80 || nearEnd || y < guideLastY - 4) {
        fab.classList.remove("tucked");
      } else if (y > guideLastY + 4) {
        fab.classList.add("tucked");
      }
    }
    guideLastY = y;
  }, { passive: true });
}

function guideOpenSheet(routeName) {
  const summary = guideSummary();
  const tip = (gt("tips") || {})[routeName];
  const sheet = document.createElement("div");
  sheet.id = "nada-sheet";
  sheet.className = "nada-sheet";
  sheet.innerHTML = `<div class="nada-sheet-card" role="dialog" aria-modal="true" aria-labelledby="nada-sheet-title">
    <div class="guide-head">
      ${mascotSvg(summary.mood, 76)}
      <div class="guide-say">
        <p class="guide-name"><b id="nada-sheet-title">Nada</b> <span>${gt("role")}</span></p>
        <p class="guide-line">${esc(summary.line)}</p>
      </div>
      <button class="icon-btn" type="button" data-close aria-label="${gt("close")}">${icon("close", 18)}</button>
    </div>
    ${tip ? `<div class="guide-tip"><b>${gt("tipTitle")}</b><p>${esc(tip)}</p></div>` : ""}
    <div class="guide-plan">
      <div class="row guide-plan-head"><span>${gt("planTitle")}</span><span class="spacer"></span>
        <span class="muted">${summary.done} ${gt("of")} ${summary.steps.length} ${gt("stepsDone")}</span></div>
      ${guideStepsHtml(summary, true)}
    </div>
    <p class="muted small guide-honest">${gt("honest")}</p>
  </div>`;
  const close = () => {
    sheet.remove();
    document.removeEventListener("keydown", onKey);
    const fab = document.getElementById("nada-fab");
    if (fab) {
      fab.focus();
    }
  };
  const onKey = (event) => {
    if (event.key === "Escape") {
      close();
    }
  };
  sheet.addEventListener("click", (event) => {
    if (event.target === sheet || event.target.closest("[data-close]") || event.target.closest(".gs-title")) {
      close();
    }
  });
  document.addEventListener("keydown", onKey);
  document.body.appendChild(sheet);
  const first = sheet.querySelector(".guide-next, [data-close]");
  if (first) {
    first.focus();
  }
}
