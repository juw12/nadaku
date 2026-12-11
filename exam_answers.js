"use strict";

/* Nadaku — answer book (#exam/answers).
   Every question of a paper with its answer already written: the transcript of a recording, the right option
   marked, the model answer of a writing task, the translation and the explanation. Nothing is asked, timed, scored
   or saved; the page is for reading. Papers: the 3.0 paper, the extra 3.0 texts, Set A and Set B of every level.
   Loaded after exam_ui.js. */

const ANSWERS_TEXT = {
  id: {
    title: "Buku jawaban", jump: "Buku jawaban", open: "Baca semua soal + jawabannya",
    lead: "Semua soal dengan jawabannya sudah tertulis. Gulir dan baca saja: tidak ada yang dijawab, dinilai, atau disimpan.",
    back: "Ujian", all: "Semua", paper: "Kertas", section: "Bagian", count: "{n} soal",
    answer: "Jawaban", also: "Juga benar", fullText: "Urutan lengkap", bank: "Pilihan", story: "Cerita",
    top: "Ke atas", none: "Kertas ini belum tersedia untuk level ini.",
  },
  en: {
    title: "Answer book", jump: "Answer book", open: "Read every question with its answer",
    lead: "Every question with its answer already written. Just scroll and read: nothing is answered, scored or saved.",
    back: "Exam", all: "All", paper: "Paper", section: "Section", count: "{n} questions",
    answer: "Answer", also: "Also right", fullText: "In order", bank: "Options", story: "Story",
    top: "Back to top", none: "This paper is not available for this level yet.",
  },
};

const ANSWER_SETS = [EXAM_H3, EXAM_MORE, "A", "B"];
const ANSWER_MARKS = "①②③④⑤⑥⑦⑧⑨⑩";

// What the page shows. The level is the one of the Exam page; the paper and the section are kept only while the
// app is open.
let answerBookSet = {};
let answerBookSec = "all";

function abt(key, vars = {}) {
  const text = (ANSWERS_TEXT[state.lang === "id" ? "id" : "en"] || ANSWERS_TEXT.en)[key] || key;
  return text.replace(/\{(\w+)\}/g, (whole, name) => (name in vars ? vars[name] : whole));
}

// The papers a level has, in the order of the buttons.
function answerBookSets(level) {
  return ANSWER_SETS.filter((set) => (set === "A" ? hasOldPaper(level) : examSetAvailable(level, set) && (set !== "B" || hasOldPaper(level))));
}

function answerSetShort(set) {
  return set === EXAM_H3 ? "3.0" : set === EXAM_MORE ? "3.0+" : `2.0 ${set}`;
}

function answerOptionsHtml(labels, key, extraClass = "") {
  return `<ol class="ab-opts ${extraClass}">${labels.map((label, i) => `<li class="${i === key ? "ab-right" : ""}"${i === key ? ` data-right="1"` : ""}>
    <span class="ex-letter">${EXAM_LETTERS[i]}</span><span class="ab-opt">${label}</span>${i === key ? `<span class="ab-tick">${icon("check", 16)}<span class="sr-only">${abt("answer")}</span></span>` : ""}</li>`).join("")}</ol>`;
}

// A text with gaps, the answers written into them: mark is the gap as printed ("①", "(1)"), answer what goes there.
function answerFilledLines(value, gaps) {
  const lines = Array.isArray(value) ? value : [value];
  return lines.map((line) => {
    let html = esc(line);
    for (const [mark, answer] of gaps) {
      html = html.replace(mark, () => `${mark}<b class="ab-fill">${esc(answer)}</b>`);
    }
    return `<p class="ex-line" lang="zh-CN">${html}</p>`;
  }).join("");
}

function answerKeyLine(html, label = abt("answer")) {
  return `<p class="ab-key"><span class="muted">${label}:</span> <b>${html}</b></p>`;
}

// One question, open: what is read or heard, what is asked, and the answer.
function answerCardHtml(q, level) {
  const it = q.item;
  const block = q.block;
  const key = examKey(q);
  const listen = isListening(q);
  const blank = /（\s*）|\(\s*\)/;
  const zh = (text) => `<span lang="zh-CN">${esc(text)}</span>`;
  const parts = [];
  if (listen && (q.kind !== "mc_group" || q.first)) {
    const script = listeningScript(q.kind === "mc_group" ? { ...q, first: true } : q).filter((line) => !(q.kind === "mc_group" && line.startsWith("问：")));
    if (script.length) {
      parts.push(`<div class="ab-script"><div class="row between"><span class="small muted">${et("transcript")}</span>
        <button class="btn ghost small" type="button" data-ab-play='${esc(JSON.stringify(script))}'>${icon("sound", 16)} ${t("listen")}</button></div>${zhLines(script)}</div>`);
    }
  }
  let answer = "";
  switch (q.kind) {
    case "pic_tf":
      parts.push(`<div class="ex-pic-solo small">${pictureSvg(it.pic, 56)}</div>`);
      if (!listen) {
        parts.push(`<p class="ab-stem with-py">${withPinyin(it.zh, it.py, level)}</p>`);
      }
      answer = answerKeyLine(keyLabel(q));
      break;
    case "pic_choose":
      parts.push(`<div class="ex-pic-row ab-pics">${it.pics.map((p, i) => `<figure class="${i === key ? "ab-right" : ""}"><span class="ex-letter">${EXAM_LETTERS[i]}</span>${pictureSvg(p, 44)}</figure>`).join("")}</div>`);
      answer = answerKeyLine(EXAM_LETTERS[key]);
      break;
    case "pic_match":
      if (q.first) {
        parts.push(`<div class="ex-pic-row ab-pics">${block.pics.map((p, i) => `<figure><span class="ex-letter">${EXAM_LETTERS[i]}</span>${pictureSvg(p, 44)}</figure>`).join("")}</div>`);
      }
      if (!listen) {
        parts.push(`<p class="ab-stem with-py">${withPinyin(it.zh, it.py, level)}</p>`);
      }
      answer = `<p class="ab-key ab-key-pic"><span class="muted">${abt("answer")}:</span> <b>${EXAM_LETTERS[key]}</b> ${pictureSvg(block.pics[key], 32)}</p>`;
      break;
    case "mc":
      if (!listen) {
        const lines = Array.isArray(it.passage) ? it.passage : it.passage ? [it.passage] : [];
        parts.push(`<div class="ab-text">${it.passage_py && level <= 2 ? lines.map((line, i) => `<p class="ex-line with-py">${withPinyin(line, it.passage_py[i], level)}</p>`).join("") : zhLines(lines)}</div>`);
        if (it.q) {
          parts.push(`<p class="ab-q with-py">${withPinyin(it.q, it.q_py, level)}</p>`);
        }
      }
      answer = answerOptionsHtml(it.opts.map((o, i) => `<span class="with-py">${withPinyin(o, it.opts_py && it.opts_py[i], level)}</span>`), key);
      break;
    case "mc_group":
      if (q.first && !listen) {
        parts.push(`<div class="ab-text">${zhLines(block.passage)}</div>`);
      }
      parts.push(`<p class="ab-q">${zh(it.q)}</p>`);
      answer = it.accept ? answerKeyLine(keyLabel(q)) : answerOptionsHtml(it.opts.map(zh), key);
      break;
    case "tf_statement":
      if (!listen) {
        parts.push(`<div class="ab-text">${zhLines(it.passage)}</div>`);
      }
      parts.push(`<p class="ab-q"><span aria-hidden="true">★</span> ${zh(String(it.stmt).replace(/^★\s*/, ""))}</p>`);
      answer = answerKeyLine(keyLabel(q));
      break;
    case "match_qa":
      if (q.first) {
        parts.push(`<ol class="ab-bank">${block.opts.map((o, i) => `<li><span class="ex-letter">${EXAM_LETTERS[i]}</span> <span class="with-py">${withPinyin(o, block.opts_py && block.opts_py[i], level)}</span></li>`).join("")}</ol>`);
      }
      parts.push(`<p class="ab-stem with-py">${withPinyin(it.zh, it.py, level)}</p>`);
      answer = answerKeyLine(keyLabel(q));
      break;
    case "fill_bank":
      if (q.first) {
        parts.push(`<div class="ex-chips">${block.bank.map((w, i) => `<span class="ex-chip"><span class="ex-letter">${EXAM_LETTERS[i]}</span> <span class="with-py">${withPinyin(w, block.bank_py && block.bank_py[i], level)}</span></span>`).join("")}</div>`);
      }
      parts.push(`<p class="ab-stem with-py">${level <= 2 && it.py ? `<span class="ex-py">${esc(it.py)}</span>` : ""}<span lang="zh-CN">${esc(it.zh).replace(blank, () => `<b class="ab-fill">${esc(block.bank[key])}</b>`)}</span></p>`);
      answer = answerKeyLine(keyLabel(q));
      break;
    case "cloze":
      if (q.first) {
        parts.push(`<div class="ab-text">${answerFilledLines(block.passage, block.items.map((item, i) => [ANSWER_MARKS[i], item.opts[item.ans]]))}</div>`);
      }
      parts.push(`<p class="ab-q">${ANSWER_MARKS[q.index] || q.index + 1}</p>`);
      answer = answerOptionsHtml(it.opts.map(zh), key, "inline");
      break;
    case "cloze_multi":
    case "error_sentence":
      if (it.passage) {
        // A set of words for all the gaps ("电器 / 升级 / 定价"): each goes into its own gap.
        const words = q.kind === "cloze_multi" ? String(it.opts[key]).split(" / ") : [];
        parts.push(`<div class="ab-text">${answerFilledLines(it.passage, words.map((word, i) => [ANSWER_MARKS[i], word]))}</div>`);
      }
      answer = answerOptionsHtml(it.opts.map(zh), key);
      break;
    case "sentence_insert":
      if (q.first) {
        parts.push(`<div class="ab-text">${answerFilledLines(block.passage, block.items.map((item, i) => [`(${i + 1})`, block.sents[item.ans]]))}</div>
          <ol class="ab-bank">${block.sents.map((s, i) => `<li><span class="ex-letter">${EXAM_LETTERS[i]}</span> ${zh(s)}</li>`).join("")}</ol>`);
      }
      parts.push(`<p class="ab-q">(${q.index + 1})</p>`);
      answer = answerKeyLine(keyLabel(q));
      break;
    case "order": {
      parts.push(`<ol class="ab-bank">${it.segs.map((s, i) => `<li><span class="ex-letter">${EXAM_LETTERS[i]}</span> ${zh(s)}</li>`).join("")}</ol>`);
      const ordered = String(key).split("").map((letter) => it.segs[EXAM_LETTERS.indexOf(letter)] || "").join("，");
      answer = `${answerKeyLine(esc(String(key).split("").join(" → ")))}<p class="ab-full"><span class="muted small">${abt("fullText")}:</span> ${zh(ordered)}</p>`;
      break;
    }
    case "arrange":
      parts.push(`<div class="ex-chips">${it.tiles.map((tile) => `<span class="ex-chip" lang="zh-CN">${esc(tile)}</span>`).join("")}</div>`);
      answer = `${answerKeyLine(zh(key[0]))}${key.length > 1 ? `<p class="small"><span class="muted">${abt("also")}:</span> ${key.slice(1).map(zh).join(" / ")}</p>` : ""}`;
      break;
    case "char_write":
      parts.push(`<p class="ab-stem" lang="zh-CN">${esc(it.zh).replace(blank, () => `<b class="ab-fill">${esc(String(key))}</b>`)} <span class="ex-py">${esc(it.py || "")}</span></p>`);
      answer = answerKeyLine(keyLabel(q));
      break;
    case "sentence_write":
      parts.push(`<div class="ex-pic-solo small">${pictureSvg(it.pic, 56)}</div><p class="ab-stem">${et("useWord")}: <b lang="zh-CN">${esc(it.word)}</b></p>`);
      answer = `<div class="ab-sample"><span class="small muted">${et("sample")}</span>${zhLines(it.samples || [it.sample || ""])}</div>`;
      break;
    case "essay":
      parts.push(it.words ? `<div class="ex-chips">${it.words.map((w) => `<span class="ex-chip" lang="zh-CN">${esc(w)}</span>`).join("")}</div>`
        : `<div class="ex-pic-solo small">${pictureSvg(it.pic, 56)}</div><p class="small muted">${examTranslation({ id: it.topic_id, en: it.topic_en })}</p>`);
      answer = `<div class="ab-sample"><span class="small muted">${et("sample")}</span>${zhLines(it.sample.split("\n"))}</div>`;
      break;
    case "compose":
      parts.push(`<p class="small muted">${et("task")} · ${et(q.sec === "T" ? "target" : "minChars")} ${it.min}${q.sec === "T" ? "+" : ""} ${et("chars")}</p>
        <div class="ab-text"><p class="ex-line" lang="zh-CN">${esc(it.prompt)}</p></div>
        ${it.chart ? chartHtml(it.chart) : ""}
        ${it.source_id ? `<div class="ab-text"><p class="small muted tight">${et("sourceText")}</p><p class="ex-line" lang="${state.lang === "id" ? "id" : "en"}">${esc(sourceText(it))}</p></div>` : ""}
        ${it.pics ? `<div class="ex-pic-row story">${it.pics.map((p, i) => `<figure><span class="ex-letter">${i + 1}</span>${pictureSvg(p, 44)}</figure>`).join("")}</div>` : ""}`);
      answer = `<div class="ab-sample"><span class="small muted">${et("sample")} · ${charCount(it.sample)} ${et("chars")}</span>${zhLines(it.sample.split("\n"))}</div>`;
      break;
    case "summary":
      parts.push(`<p class="ab-q" lang="zh-CN">${esc(it.title || "")}</p><div class="ab-text"><p class="small muted tight">${abt("story")}</p>${zhLines(it.story.split(/\n+/))}</div>`);
      answer = `<div class="ab-sample"><span class="small muted">${et("sample")} · ${charCount(it.sample)} ${et("chars")}</span>${zhLines(it.sample.split(/\n+/))}</div>`;
      break;
    default:
      answer = key === undefined || key === null ? "" : answerKeyLine(keyLabel(q));
  }
  // The translation of a shared text goes with its first question; a question of its own carries its own.
  const groupText = q.kind === "mc_group" || q.kind === "cloze" || q.kind === "sentence_insert" ? block : null;
  const translation = groupText ? (q.first ? examTranslation(groupText) : "") : examTranslation(it);
  const why = state.lang === "id" ? it.ex_id : it.ex_en;
  return `<article class="card ab-card" id="ab-q${q.n}" data-ab-key="${q.key}" data-ab-kind="${q.kind}">
    <p class="ab-num"><b>${q.n}</b></p>
    ${parts.join("")}
    ${answer}
    ${translation ? `<p class="small ab-note"><span class="muted">${et(groupText && block.gist ? "gist" : "translation")}:</span> ${translation}</p>` : ""}
    ${why ? `<p class="small ab-note"><span class="muted">${et("why")}:</span> ${esc(why)}</p>` : ""}
  </article>`;
}

// A whole section: its heading, then every part with its instruction and its questions.
function answerSectionHtml(section, level) {
  const out = [`<h2 class="ab-sec" id="ab-sec-${section.id}">${sectionName(section.id)} <span class="muted small">${abt("count", { n: section.questions.length })}</span></h2>`];
  let part = null;
  for (const q of section.questions) {
    if (q.part !== part) {
      part = q.part;
      out.push(`<h3 class="ab-part"><span lang="zh-CN">${PART_ZH[q.part] || q.part}</span> <span class="small muted">${esc(q.ins ? q.ins[state.lang === "id" ? 0 : 1] : "")}</span></h3>`);
    }
    out.push(answerCardHtml(q, level));
  }
  return out.join("");
}

function renderAnswerBook() {
  document.body.classList.remove("exam-focus");
  const level = examLevels().includes(state.examLevel) ? state.examLevel : state.level;
  const sets = answerBookSets(level);
  const wanted = answerBookSet[level] || examSetFor(level);
  const set = sets.includes(wanted) ? wanted : sets[0];
  const head = `<a class="back-link" href="#exam">${icon("back", 16)} ${abt("back")}</a><h1>${abt("title")}</h1><p class="muted lead">${abt("lead")}</p>`;
  if (!set) {
    view.innerHTML = `${head}<div class="card"><p class="muted">${abt("none")}</p></div>`;
    return;
  }
  const paper = flattenPaper(level, set);
  const total = paper.sections.reduce((sum, s) => sum + s.questions.length, 0);
  const sec = paper.sections.some((s) => s.id === answerBookSec) ? answerBookSec : "all";
  const shown = paper.sections.filter((s) => sec === "all" || s.id === sec);
  view.innerHTML = `${head}
    <div class="seg" role="radiogroup" aria-label="HSK">
      ${examLevels().map((lv) => `<button class="seg-btn ${lv === level ? "on" : ""}" role="radio" aria-checked="${lv === level}" data-ab-level="${lv}">${hskName(lv)}</button>`).join("")}
    </div>
    ${sets.length > 1 ? `<div class="seg seg-small" role="radiogroup" aria-label="${abt("paper")}">
      ${sets.map((s) => `<button class="seg-btn ${s === set ? "on" : ""}" role="radio" aria-checked="${s === set}" data-ab-set="${s}" title="${esc(examSetLabel(s))}">${answerSetShort(s)}</button>`).join("")}
    </div>` : ""}
    <div class="seg seg-small ab-secs" role="radiogroup" aria-label="${abt("section")}">
      <button class="seg-btn ${sec === "all" ? "on" : ""}" role="radio" aria-checked="${sec === "all"}" data-ab-sec="all">${abt("all")} (${total})</button>
      ${paper.sections.map((s) => `<button class="seg-btn ${s.id === sec ? "on" : ""}" role="radio" aria-checked="${s.id === sec}" data-ab-sec="${s.id}">${sectionName(s.id)} (${s.questions.length})</button>`).join("")}
    </div>
    <p class="small muted tight" id="ab-what">${hskName(level)} · ${examSetLabel(paper.set)} · ${abt("count", { n: shown.reduce((sum, s) => sum + s.questions.length, 0) })}</p>
    <div id="ab-list">${shown.map((s) => answerSectionHtml(s, level)).join("")}</div>
    <div class="stack">
      <button class="btn ghost block" type="button" id="ab-top">${abt("top")}</button>
      <a class="btn ghost block" href="#exam">${icon("back", 18)} ${abt("back")}</a>
    </div>`;
  bind("[data-ab-level]", (el) => {
    state.examLevel = Number(el.dataset.abLevel);
    saveState();
    renderAnswerBook();
  });
  bind("[data-ab-set]", (el) => {
    answerBookSet[level] = el.dataset.abSet;
    renderAnswerBook();
  });
  bind("[data-ab-sec]", (el) => {
    answerBookSec = el.dataset.abSec;
    renderAnswerBook();
  });
  bind("[data-ab-play]", (el) => {
    stopAudio();
    examPlayToken += 1;
    speakExamLines(JSON.parse(el.dataset.abPlay), level, examPlayToken, () => {});
  });
  document.getElementById("ab-top").onclick = () => window.scrollTo({ top: 0 });
}
