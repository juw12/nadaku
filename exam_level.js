// Nadaku "My word score" (#exam/level): the words of every level of the HSK 3.0 syllabus against what the learner
// marked in the syllabus flashcards and the syllabus lists (state.syl), and the level those marks reach.
// A level counts as reached when LVL_PASS of its words, and of every level below it, are marked as known. Words
// without a mark are not counted as unknown: they give the range between "at least" and "at most".
// Loaded on demand by exam_ui.js after exam_syllabus.js, whose lists and marks it reads.

const LVL_PASS = 0.8;

const LVL_TEXT = {
  en: {
    title: "My word score", back: "Syllabus and resources",
    lead: "Every word of the HSK 3.0 syllabus against what you marked. Mark a word as known in the flashcards or in the lists and the score goes up.",
    verdict: "Level by your marks",
    exact: "HSK {n}",
    range: "At least {low}, at most {high}.", rangeNone: "Not settled yet: anything up to {high} is possible.",
    rangeWhy: "{n} words up to HSK {high} have no mark yet. Mark them to narrow this down.",
    sure: "Your marks reach {level}.", sureNone: "Your marks do not reach HSK 1 yet.",
    rule: "Nadaku's rule: a level is reached when you know {pct}% of its words and of every level below it. It is a rule of thumb for vocabulary only, not an exam result.",
    score: "Score", scoreLine: "{known} of {total} words known ({pct}%)",
    upTo6: "HSK 1 to 6", all: "All levels",
    known: "Know", unknown: "Don't know", unseen: "Not marked",
    rowLine: "Don't know {unknown} · Not marked {unseen}",
    reached: "reached", open: "possible", missed: "not reached",
    check: "Check the {n} not marked", again: "Go through the {n} I don't know", list: "List",
    next: "Next step", nextLine: "HSK {n}: {unseen} words are not marked. You need {need} more known words to reach it.",
    nextDone: "Every level is reached by your marks.",
    nextUnknown: "HSK {n}: every word is marked, and {need} more known words are needed to reach it. Learn the words you don't know.",
    note: "A word that the syllabus lists at two levels (with another reading) is counted at each of them.",
    loading: "Loading the lists…", fail: "The lists could not load. Check the connection, then open this page again.",
    jump: "My word score",
  },
  id: {
    title: "Skor kataku", back: "Silabus dan sumber",
    lead: "Semua kata silabus HSK 3.0 dibandingkan dengan tanda yang kamu beri. Tandai kata sebagai tahu di kartu kata atau di daftar, skornya naik.",
    verdict: "Tingkat menurut tandamu",
    exact: "HSK {n}",
    range: "Paling rendah {low}, paling tinggi {high}.", rangeNone: "Belum pasti: bisa sampai {high}.",
    rangeWhy: "{n} kata sampai HSK {high} belum diberi tanda. Tandai supaya rentangnya menyempit.",
    sure: "Tandamu mencapai {level}.", sureNone: "Tandamu belum mencapai HSK 1.",
    rule: "Aturan Nadaku: satu tingkat tercapai kalau kamu tahu {pct}% katanya dan kata semua tingkat di bawahnya. Ini patokan kasar untuk kosakata saja, bukan hasil ujian.",
    score: "Skor", scoreLine: "{known} dari {total} kata sudah tahu ({pct}%)",
    upTo6: "HSK 1 sampai 6", all: "Semua tingkat",
    known: "Tahu", unknown: "Belum tahu", unseen: "Belum ditandai",
    rowLine: "Belum tahu {unknown} · Belum ditandai {unseen}",
    reached: "tercapai", open: "mungkin", missed: "belum tercapai",
    check: "Periksa {n} yang belum ditandai", again: "Ulangi {n} yang belum tahu", list: "Daftar",
    next: "Langkah berikutnya", nextLine: "HSK {n}: {unseen} kata belum ditandai. Perlu {need} kata tahu lagi untuk mencapainya.",
    nextDone: "Semua tingkat tercapai menurut tandamu.",
    nextUnknown: "HSK {n}: semua kata sudah ditandai, dan perlu {need} kata tahu lagi untuk mencapainya. Pelajari kata yang belum tahu.",
    note: "Kata yang didaftar silabus di dua tingkat (dengan bacaan lain) dihitung di masing-masing tingkat.",
    loading: "Memuat daftar…", fail: "Daftarnya belum bisa dimuat. Periksa sambungan, lalu buka halaman ini lagi.",
    jump: "Skor kataku",
  },
};

function lt(key, fill = {}) {
  let value = LVL_TEXT[resLang()][key] ?? LVL_TEXT.en[key] ?? key;
  for (const [name, replacement] of Object.entries(fill)) {
    value = value.split(`{${name}}`).join(replacement);
  }
  return value;
}

// The marks of every level, and how far they reach: "sure" is the highest level whose words (and those of every
// level below) are known to LVL_PASS; "possible" is the same with the unmarked words counted as known.
function levelScore() {
  const rows = RES_LEVELS.map((key) => {
    const counts = sylCounts(key);
    const need = Math.ceil(counts.total * LVL_PASS);
    return { key, ...counts, need, reached: counts.known >= need, open: counts.known + counts.unseen >= need };
  });
  const run = (field) => {
    const stop = rows.findIndex((row) => !row[field]);
    return stop === -1 ? rows.length : stop;
  };
  const sum = (list, field) => list.reduce((total, row) => total + row[field], 0);
  const totals = (list) => ({ known: sum(list, "known"), unknown: sum(list, "unknown"), unseen: sum(list, "unseen"), total: sum(list, "total") });
  return { rows, sure: run("reached"), possible: run("open"), upTo6: totals(rows.slice(0, 6)), all: totals(rows) };
}

function levelName(count) {
  return count ? lt("exact", { n: resLevelName(RES_LEVELS[count - 1]) }) : "";
}

function levelPct(known, total) {
  return total ? Math.floor((known / total) * 100) : 0;
}

function levelRowHtml(row, status) {
  const n = resLevelName(row.key);
  const pct = levelPct(row.known, row.total);
  return `<li class="lvl-row" data-lvl-row="${row.key}">
    <div class="lvl-head"><b>HSK ${n}</b> <span class="pill tiny ${status === "reached" ? "green" : status === "open" ? "blue" : ""}" data-lvl-state="${status}">${lt(status)}</span>
      <span class="lvl-num"><b data-lvl-known>${resNumber(row.known)}</b> / ${resNumber(row.total)} · ${pct}%</span></div>
    <div class="res-bar lvl-bar" role="img" aria-label="${pct}%"><span style="width:${pct}%"></span><i style="left:${LVL_PASS * 100}%"></i></div>
    <p class="small muted tight">${lt("rowLine", { unknown: resNumber(row.unknown), unseen: resNumber(row.unseen) })}</p>
    <div class="row lvl-actions">
      ${row.unseen ? `<button class="btn small" data-lvl-check="${row.key}">${lt("check", { n: resNumber(row.unseen) })}</button>` : ""}
      ${row.unknown ? `<button class="btn ghost small" data-lvl-again="${row.key}">${lt("again", { n: resNumber(row.unknown) })}</button>` : ""}
      <a class="btn ghost small" href="#exam/syllabus/${row.key}/words">${lt("list")}</a>
    </div>
  </li>`;
}

function renderMyLevel() {
  if (!RES_LEVELS.every((key) => SYLLABUS_LISTS[key])) {
    view.innerHTML = `<h1>${lt("title")}</h1><p class="muted">${lt("loading")}</p>`;
    Promise.all(RES_LEVELS.map((key) => loadSyllabusLists(key))).then(() => {
      if (location.hash.startsWith("#exam/level")) {
        renderMyLevel();
      }
    }).catch(() => {
      view.innerHTML = `<h1>${lt("title")}</h1><div class="card"><p id="syl-fail">${lt("fail")}</p></div>`;
    });
    return;
  }
  const score = levelScore();
  const { rows, sure, possible } = score;
  const openWords = rows.slice(0, possible).reduce((total, row) => total + row.unseen, 0);
  const verdict = sure === possible ? (sure ? lt("sure", { level: levelName(sure) }) : lt("sureNone"))
    : lt(sure ? "range" : "rangeNone", { low: levelName(sure), high: levelName(possible) });
  const nextRow = rows[sure];
  const nextText = !nextRow ? lt("nextDone")
    : lt(nextRow.unseen ? "nextLine" : "nextUnknown", { n: resLevelName(nextRow.key), unseen: resNumber(nextRow.unseen), need: resNumber(nextRow.need - nextRow.known) });
  const totalLine = (label, sums, id) => `<p class="tight" id="${id}"><b>${label}:</b> ${lt("scoreLine", { known: resNumber(sums.known), total: resNumber(sums.total), pct: levelPct(sums.known, sums.total) })}</p>`;
  view.innerHTML = `
    <a class="back-link" href="#exam/resources">${icon("back", 16)} ${lt("back")}</a>
    <h1>${lt("title")}</h1>
    <p class="muted lead">${lt("lead")}</p>
    <section class="card lvl-verdict">
      <h2 class="h3">${lt("verdict")}</h2>
      <p class="lvl-big" id="lvl-verdict" data-sure="${sure}" data-possible="${possible}">${verdict}</p>
      ${sure === possible ? "" : `<p class="small tight" id="lvl-why">${lt("rangeWhy", { n: resNumber(openWords), high: resLevelName(RES_LEVELS[possible - 1]) })}</p>`}
      <p class="small muted">${lt("rule", { pct: LVL_PASS * 100 })}</p>
    </section>
    <section class="card lvl-score">
      <h2 class="h3">${lt("score")}</h2>
      ${totalLine(lt("upTo6"), score.upTo6, "lvl-six")}
      ${totalLine(lt("all"), score.all, "lvl-all")}
      <p class="small tight" id="lvl-next"><b>${lt("next")}:</b> ${nextText}</p>
    </section>
    <ul class="lvl-list" id="lvl-list">${rows.map((row, index) => levelRowHtml(row, index < sure ? "reached" : index < possible ? "open" : "missed")).join("")}</ul>
    <p class="small muted syl-source">${lt("note")} ${st("source")}</p>`;
  const toCards = (key, pool) => {
    state.sylOpt = { ...sylOptions(), pool };
    saveState();
    location.hash = `#exam/cards/${key}`;
  };
  bind("[data-lvl-check]", (el) => toCards(el.dataset.lvlCheck, "unseen"));
  bind("[data-lvl-again]", (el) => toCards(el.dataset.lvlAgain, "unknown"));
}
