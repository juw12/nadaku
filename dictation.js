// Nadaku dictation (#exam/dictation): listen to a sentence, type it in Chinese characters, and see which characters
// were missed. The sentences are the Tatoeba sentences (CC BY 2.0 FR) that the app already holds for the words of a
// level; the sound is the device's Mandarin voice (or the recorded syllables without one).
// Loaded on demand by exam_ui.js.

const DICT_ROUND = 5;
const DICT_MIN = 5;
const DICT_MAX = 22;
const DICT_SEEN_MAX = 400;

const DICT_TEXT = {
  en: {
    title: "Dictation", back: "Exam", jump: "Dictation",
    lead: "Listen, type the sentence in Chinese characters, then check. Punctuation does not count.",
    level: "Sentences for the words of", count: "{n} sentences",
    pos: "Sentence {pos} of {n}", play: "Play", slow: "Slow", again: "Play again",
    hint: "Type what you hear", check: "Check", giveUp: "Show the answer",
    result: "{right} of {total} characters ({pct}%)", perfect: "Every character is right.",
    yours: "You typed", nothing: "nothing",
    next: "Next sentence", finish: "See the result",
    doneTitle: "Round finished", more: "{n} more sentences",
    total: "Sentences so far: {n} · {pct}% of the characters right.",
    note: "The voice is your device's Mandarin voice, not a recording of a person. You need a Chinese keyboard (pinyin input) to type. Sentences: Tatoeba, CC BY 2.0 FR.",
    none: "There are no sentences for this level on this device.",
  },
  id: {
    title: "Dikte", back: "Ujian", jump: "Dikte",
    lead: "Dengarkan, ketik kalimatnya dengan aksara Mandarin, lalu periksa. Tanda baca tidak dihitung.",
    level: "Kalimat untuk kata-kata", count: "{n} kalimat",
    pos: "Kalimat {pos} dari {n}", play: "Putar", slow: "Pelan", again: "Putar lagi",
    hint: "Ketik yang kamu dengar", check: "Periksa", giveUp: "Tunjukkan jawabannya",
    result: "{right} dari {total} aksara ({pct}%)", perfect: "Semua aksara benar.",
    yours: "Kamu mengetik", nothing: "kosong",
    next: "Kalimat berikutnya", finish: "Lihat hasilnya",
    doneTitle: "Ronde selesai", more: "{n} kalimat lagi",
    total: "Kalimat sejauh ini: {n} · {pct}% aksaranya benar.",
    note: "Suaranya suara Mandarin perangkatmu, bukan rekaman orang. Kamu perlu papan ketik Mandarin (input pinyin) untuk mengetik. Kalimat: Tatoeba, CC BY 2.0 FR.",
    none: "Tidak ada kalimat untuk tingkat ini di perangkat ini.",
  },
};

function dt(key, fill = {}) {
  let value = DICT_TEXT[state.lang === "id" ? "id" : "en"][key] ?? DICT_TEXT.en[key] ?? key;
  for (const [name, replacement] of Object.entries(fill)) {
    value = value.split(`{${name}}`).join(replacement);
  }
  return value;
}

// The round in hand: { level, items: [{ row, typed, result }], pos }.
let dictRun = null;
const dictPools = {};

// Only letters and digits count: punctuation and spaces are dropped before the comparison.
function dictPlain(text) {
  return [...String(text)].filter((char) => /[\p{L}\p{N}]/u.test(char));
}

// The sentences of a level: those stored for its words, of a length that can be kept in mind, without digits or Latin letters
// (the voice reads "2005" as words, which cannot be typed back the same way).
function dictPool(level) {
  if (!dictPools[level]) {
    const seen = new Set();
    const rows = [];
    for (const word of VOCAB) {
      if (word.level !== level || typeof TATOEBA === "undefined") {
        continue;
      }
      for (const row of TATOEBA[word.hanzi] || []) {
        const length = dictPlain(row[0]).length;
        if (!seen.has(row[0]) && length >= DICT_MIN && length <= DICT_MAX && !/[A-Za-z0-9０-９]/.test(row[0])) {
          seen.add(row[0]);
          rows.push(row);
        }
      }
    }
    dictPools[level] = rows;
  }
  return dictPools[level];
}

// Which characters of the sentence are in what was typed, in order (longest common subsequence).
function dictCompare(sentence, typed) {
  const want = dictPlain(sentence);
  const got = dictPlain(typed);
  const table = Array.from({ length: want.length + 1 }, () => new Array(got.length + 1).fill(0));
  for (let i = want.length - 1; i >= 0; i -= 1) {
    for (let j = got.length - 1; j >= 0; j -= 1) {
      table[i][j] = want[i] === got[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const marks = new Array(want.length).fill(false);
  for (let i = 0, j = 0; i < want.length && j < got.length;) {
    if (want[i] === got[j]) {
      marks[i] = true;
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      i += 1;
    } else {
      j += 1;
    }
  }
  const right = marks.filter(Boolean).length;
  // Extra characters cost too: typing every character there is must not score 100%.
  const total = Math.max(want.length, got.length);
  return { marks, right, total, pct: total ? Math.floor((right / total) * 100) : 0 };
}

function dictLevel() {
  const level = Number((state.dict || {}).level) || state.level;
  return level >= 1 && level <= 6 ? level : 6;
}

// A round takes sentences that were not heard yet before any that were.
function dictStart(level = dictLevel()) {
  const seen = new Set((state.dict || {}).seen || []);
  const pool = shuffle(dictPool(level));
  const rows = [...pool.filter((row) => !seen.has(row[4])), ...pool.filter((row) => seen.has(row[4]))].slice(0, DICT_ROUND);
  dictRun = { level, items: rows.map((row) => ({ row, typed: null, result: null })), pos: 0 };
}

function dictCheck(typed) {
  const item = dictRun && dictRun.items[dictRun.pos];
  if (!item || item.result) {
    return;
  }
  item.typed = typed;
  item.result = dictCompare(item.row[0], typed);
  const old = state.dict || {};
  state.dict = {
    ...old,
    n: (old.n || 0) + 1,
    right: (old.right || 0) + item.result.right,
    total: (old.total || 0) + item.result.total,
    seen: [...(old.seen || []).filter((id) => id !== item.row[4]), item.row[4]].slice(-DICT_SEEN_MAX),
  };
  saveState();
  renderDictation();
}

function dictPlay(slow) {
  const item = dictRun && dictRun.items[dictRun.pos];
  if (!item) {
    return;
  }
  if (slow && hasChineseVoice()) {
    stopAudio();
    speakTts(item.row[0], 0.55);
  } else {
    playSentence(item.row[0]);
  }
}

// The translation in the learner's language; a few sentences have only one of the two.
function dictMeaning(row) {
  return state.lang === "id" ? row[2] || row[3] : row[3] || row[2];
}

function dictAnswerHtml(sentence, marks) {
  let at = 0;
  return [...sentence].map((char) => {
    if (!/[\p{L}\p{N}]/u.test(char)) {
      return esc(char);
    }
    const ok = marks[at];
    at += 1;
    return `<span class="${ok ? "dict-ok" : "dict-miss"}">${esc(char)}</span>`;
  }).join("");
}

function dictTotalHtml() {
  const kept = state.dict || {};
  return kept.n ? `<p class="small muted tight" id="dict-total">${dt("total", { n: kept.n, pct: kept.total ? Math.floor((kept.right / kept.total) * 100) : 0 })}</p>` : "";
}

function renderDictation() {
  document.body.classList.remove("exam-focus", "hskk-on");
  const level = dictLevel();
  if (!dictRun || dictRun.level !== level) {
    dictStart(level);
  }
  const run = dictRun;
  const levels = `<p class="small muted tight">${dt("level")}</p>
    <div class="row wrap dict-levels" id="dict-levels">${[1, 2, 3, 4, 5, 6].map((n) => `<button class="chip${n === level ? " on" : ""}" data-dict-level="${n}" aria-pressed="${n === level}">HSK ${n}</button>`).join("")}
      <span class="small muted" id="dict-count">${dt("count", { n: dictPool(level).length })}</span></div>`;
  const head = `<a class="back-link" href="#exam">${icon("back", 16)} ${dt("back")}</a>
    <h1>${dt("title")}</h1>
    <p class="muted lead">${dt("lead")}</p>`;
  const bindLevels = () => bind("[data-dict-level]", (el) => {
    state.dict = { ...(state.dict || {}), level: Number(el.dataset.dictLevel) };
    saveState();
    renderDictation();
  });
  if (!run.items.length) {
    view.innerHTML = `${head}<section class="card">${levels}<p id="dict-none">${dt("none")}</p></section>`;
    bindLevels();
    return;
  }
  if (run.pos >= run.items.length) {
    const right = run.items.reduce((sum, item) => sum + item.result.right, 0);
    const total = run.items.reduce((sum, item) => sum + item.result.total, 0);
    view.innerHTML = `${head}
      <section class="card">
        <h2 class="h3">${dt("doneTitle")}</h2>
        <p class="lvl-big" id="dict-score" data-right="${right}" data-total="${total}">${dt("result", { right, total, pct: total ? Math.floor((right / total) * 100) : 0 })}</p>
        <ul class="dict-list">${run.items.map((item) => `<li><button class="example" data-say="${esc(item.row[0])}"><div class="zh" lang="zh-CN">${dictAnswerHtml(item.row[0], item.result.marks)} <span class="say-ic">${icon("sound", 16)}</span></div>
          <div class="tr">${esc(dictMeaning(item.row))} · ${item.result.pct}%</div></button></li>`).join("")}</ul>
        <div class="row wrap gram-actions"><button class="btn" id="dict-more">${dt("more", { n: DICT_ROUND })}</button></div>
        ${dictTotalHtml()}
      </section>
      <p class="small muted syl-source">${dt("note")}</p>`;
    bindSay();
    bind("#dict-more", () => {
      dictStart(level);
      renderDictation();
    });
    return;
  }
  const item = run.items[run.pos];
  const done = Boolean(item.result);
  view.innerHTML = `${head}
    <section class="card dict-card">
      ${levels}
      <h2 class="h3 dict-pos" id="dict-pos">${dt("pos", { pos: run.pos + 1, n: run.items.length })}</h2>
      <div class="row wrap gram-actions">
        <button class="btn${done ? " ghost" : ""}" id="dict-play">${icon("sound", 18)} ${dt(done ? "again" : "play")}</button>
        <button class="btn ghost" id="dict-slow">${dt("slow")}</button>
      </div>
      ${done ? `<div class="gram-fb ${item.result.pct === 100 ? "gram-ok" : "gram-bad"}" id="dict-fb" role="status">
          <p class="dict-answer" lang="zh-CN" id="dict-answer">${dictAnswerHtml(item.row[0], item.result.marks)}</p>
          <p class="small muted tight">${esc(item.row[1])}</p>
          <p class="small tight">${esc(dictMeaning(item.row))}</p>
          <p class="tight" id="dict-result"><b>${item.result.pct === 100 ? dt("perfect") : dt("result", { right: item.result.right, total: item.result.total, pct: item.result.pct })}</b></p>
          <p class="small muted tight">${dt("yours")}: <span lang="zh-CN">${item.typed.trim() ? esc(item.typed) : dt("nothing")}</span></p>
        </div>
        <div class="row gram-actions"><button class="btn" id="dict-next">${dt(run.pos + 1 < run.items.length ? "next" : "finish")}</button></div>`
    : `<label class="sr-only" for="dict-input">${dt("hint")}</label>
        <input class="dict-input" id="dict-input" type="text" lang="zh-CN" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${dt("hint")}">
        <div class="row wrap gram-actions"><button class="btn" id="dict-check">${dt("check")}</button><button class="btn ghost" id="dict-giveup">${dt("giveUp")}</button></div>`}
      ${dictTotalHtml()}
    </section>
    <p class="small muted syl-source">${dt("note")}</p>`;
  bindLevels();
  bind("#dict-play", () => dictPlay(false));
  bind("#dict-slow", () => dictPlay(true));
  const next = () => {
    run.pos += 1;
    renderDictation();
    window.scrollTo(0, 0);
  };
  bind("#dict-next", next);
  const input = document.getElementById("dict-input");
  if (input) {
    bind("#dict-check", () => dictCheck(input.value));
    bind("#dict-giveup", () => dictCheck(""));
    // Enter checks, but not the Enter that confirms a word in the pinyin keyboard.
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.isComposing && input.value.trim()) {
        dictCheck(input.value);
      }
    });
  } else {
    keyHandler = (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        next();
      }
    };
  }
}
