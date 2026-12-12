// Nadaku syllabus browser (#exam/syllabus/<level>/<list>/<page>) and syllabus flashcards (#exam/cards/<level>).
// The lists are those of the HSK 3.0 syllabus (2026 edition as compiled by chinesemocktest.com): words, characters
// (to recognise, and which of them to write by hand), grammar points, topics and task types of every level, in syllabus/hsk<level>.js (scripts/build_syllabus_lists.py).
// The flashcards go through the word list of a level with "Know" and "Don't know"; a word marked as known is not
// shown again, and the words marked "Don't know" make up "My word list". Marks are kept in state.syl.
// Loaded on demand by exam_ui.js after syllabus_data.js and exam_resources.js, which it uses.

const SYLLABUS_LISTS = {};
const SYL_KINDS = ["words", "chars", "grammar", "topics", "tasks"];
const SYL_PER_PAGE = { words: 50, chars: 120 };
const SYL_FILTERS = ["all", "new", "unknown", "known", "unseen"];
const SYL_POOLS = ["learn", "unseen", "unknown", "all"];
const SYL_KNOWN = 1;
const SYL_UNKNOWN = 2;

const SYL_TEXT = {
  en: {
    title: "HSK 3.0 syllabus", back: "Syllabus and resources", level: "Level", list: "List",
    lead: "Every list of the syllabus of this level: tap a word or a character to hear it, mark what you know, or go through the words as flashcards.",
    words: "Words", chars: "Characters", grammar: "Grammar", topics: "Topics", tasks: "Tasks",
    toCards: "Flashcards of HSK {n}", onSite: "This list on chinesemocktest.com", pdf: "Syllabus PDF",
    search: "Search: word, pinyin or meaning", filter: "Show",
    fAll: "All", fNew: "Not in the decks", fUnknown: "Don't know", fKnown: "Know", fUnseen: "Not marked",
    countWords: "{n} words · page {page} of {pages}", countWord: "1 word", countChars: "{n} characters · page {page} of {pages}", none: "Nothing matches.",
    prev: "Previous", next: "Next",
    deck: "HSK {n} deck", own: "new", noMeaning: "No meaning in Nadaku: see the syllabus PDF.",
    markNone: "{word}: not marked. Tap to mark as don't know.", markUnknown: "{word}: don't know. Tap to mark as known.", markKnown: "{word}: known. Tap to clear the mark.",
    wordsNote: "A to Z by pinyin. A word listed twice in the syllabus is shown once; its readings are joined with a slash. 'HSK n deck' is the level of the word in Nadaku's own decks, which follow the 2021 list; 'new' means the word is only here and in the flashcards.",
    wordsNoteHigh: "A to Z by pinyin. Nadaku has a meaning for {have} of these {all} words (those that are in its decks); the others show word and pinyin only.",
    charsNote: "The {n} characters this level adds to recognise, A to Z by pinyin, with the reading printed in the syllabus. {write} of them, marked 写, are also on the handwriting list: you must be able to write those by hand.",
    charsShared: "HSK 1 and 2 share one handwriting list of 100 characters: 95 are HSK 1 characters and 5 are HSK 2 characters.",
    charWrite: "also to write by hand", cAll: "To recognise", cWrite: "To write by hand", loading: "Loading the list…",
    grammarNote: "The points and their categories are those of the syllabus; the example sentences are in the syllabus PDF.",
    grammarNote6: "The points and their categories are those of the syllabus. The short explanations are Nadaku's own; the example sentences are in the syllabus PDF.",
    grammarPractise: "Practise these {n} points: lessons, examples and questions",
    topicsNote: "{n} topics in {areas} areas. The areas are translated; the topics are given as the syllabus names them.",
    tasksNote: "{n} tasks of {types} kinds. The number after each kind is how many tasks (can-do statements) the syllabus lists for it; their full wording is in the syllabus PDF.",
    source: "Source: the level syllabus compiled by chinesemocktest.com (2026 edition) from the official HSK syllabus of November 2025. Words and pinyin as printed there, with five misprints corrected; the character lists were compared with the official syllabus.",
    fail: "This list could not load. Check the connection, then open it again.",
    cardsTitle: "Syllabus flashcards",
    cardsLead: "The word list of the level, one word at a time. Say whether you know it: known words are not shown again, the others stay in your word list.",
    sUnknown: "Don't know", sKnown: "Know", sUnseen: "Not seen", sTotal: "Total",
    progress: "You know {known} of {total} words of HSK {n} ({pct}%).",
    pool: "Cards", pLearn: "To learn", pUnseen: "Not marked", pUnknown: "Don't know only", pAll: "All",
    order: "Order", oAz: "A to Z", oShuffle: "Shuffle",
    position: "Card {pos} of {all}", question: "Do you know this word?",
    show: "Show the answer", listen: "Listen", yes: "Know", no: "Don't know", nextCard: "Next card", prevCard: "Back one card",
    inReviews: "in your reviews",
    doneTitle: "End of the cards", done: "Cards: {all}. Known: {known}. Don't know: {unknown}.",
    again: "Go through the words I don't know ({n})", restart: "Start again",
    emptyLearn: "Every word of this level is marked as known.", emptyUnknown: "No word of this level is marked \"don't know\".", emptyUnseen: "Every word of this level has a mark.", emptyAll: "This level has no words.",
    mine: "My word list ({n})", browse: "Browse the syllabus", siteCards: "Flashcards on chinesemocktest.com",
    add: "Add {n} of them to my Nadaku reviews", added: "{n} words are due in your reviews now.", addNone: "None of the words you don't know is in Nadaku's decks.",
    reset: "Clear the marks of HSK {n}", resetSure: "Tap again to clear {n} marks", resetDone: "Marks of HSK {n} cleared.",
    keys: "Keys: Space shows the answer or goes on, ← or 1 = don't know, → or 2 = know.",
    cardsNote: "Meanings come from Nadaku's decks. Where the decks lack a word, or have it under another reading, the meaning was written for Nadaku and has not been checked by a teacher.",
    cardsNoteHigh: "HSK 7–9: only the words that are in Nadaku's decks have a meaning; the others show the pinyin, so the cards test reading. The meanings are in the syllabus PDF.",
    jump: "Syllabus flashcards", score: "My word score",
  },
  id: {
    title: "Silabus HSK 3.0", back: "Silabus dan sumber", level: "Tingkat", list: "Daftar",
    lead: "Semua daftar silabus tingkat ini: ketuk kata atau aksara untuk mendengarnya, tandai yang sudah kamu tahu, atau pelajari katanya sebagai kartu.",
    words: "Kata", chars: "Aksara", grammar: "Tata bahasa", topics: "Topik", tasks: "Tugas",
    toCards: "Kartu kata HSK {n}", onSite: "Daftar ini di chinesemocktest.com", pdf: "PDF silabus",
    search: "Cari: kata, pinyin atau arti", filter: "Tampilkan",
    fAll: "Semua", fNew: "Tidak ada di dek", fUnknown: "Belum tahu", fKnown: "Tahu", fUnseen: "Belum ditandai",
    countWords: "{n} kata · halaman {page} dari {pages}", countWord: "1 kata", countChars: "{n} aksara · halaman {page} dari {pages}", none: "Tidak ada yang cocok.",
    prev: "Sebelumnya", next: "Berikutnya",
    deck: "dek HSK {n}", own: "baru", noMeaning: "Belum ada arti di Nadaku: lihat PDF silabus.",
    markNone: "{word}: belum ditandai. Ketuk untuk menandai belum tahu.", markUnknown: "{word}: belum tahu. Ketuk untuk menandai tahu.", markKnown: "{word}: tahu. Ketuk untuk menghapus tanda.",
    wordsNote: "A sampai Z menurut pinyin. Kata yang terdaftar dua kali di silabus ditampilkan sekali; bacaannya digabung dengan garis miring. 'dek HSK n' adalah tingkat kata itu di dek Nadaku, yang mengikuti daftar 2021; 'baru' berarti kata itu hanya ada di sini dan di kartu kata.",
    wordsNoteHigh: "A sampai Z menurut pinyin. Nadaku punya arti untuk {have} dari {all} kata ini (yang ada di deknya); yang lain hanya menampilkan kata dan pinyin.",
    charsNote: "{n} aksara yang ditambahkan tingkat ini untuk dikenali, A sampai Z menurut pinyin, dengan bacaan yang tercetak di silabus. {write} di antaranya, bertanda 写, juga ada di daftar tulis tangan: aksara itu harus bisa kamu tulis dengan tangan.",
    charsShared: "HSK 1 dan 2 memakai satu daftar tulis tangan berisi 100 aksara: 95 aksara HSK 1 dan 5 aksara HSK 2.",
    charWrite: "juga harus bisa ditulis tangan", cAll: "Untuk dikenali", cWrite: "Untuk ditulis tangan", loading: "Memuat daftar…",
    grammarNote: "Butir dan kategorinya sesuai silabus; contoh kalimatnya ada di PDF silabus.",
    grammarNote6: "Butir dan kategorinya sesuai silabus. Penjelasan singkatnya dari Nadaku sendiri; contoh kalimatnya ada di PDF silabus.",
    grammarPractise: "Latih {n} butir ini: pelajaran, contoh, dan soal",
    topicsNote: "{n} topik dalam {areas} bidang. Bidangnya diterjemahkan; topiknya ditulis seperti di silabus.",
    tasksNote: "{n} tugas dalam {types} jenis. Angka di belakang tiap jenis adalah jumlah tugas (pernyataan kemampuan) yang didaftar silabus; rumusan lengkapnya ada di PDF silabus.",
    source: "Sumber: silabus per tingkat yang disusun chinesemocktest.com (edisi 2026) dari silabus resmi HSK November 2025. Kata dan pinyin seperti tercetak di sana, dengan lima salah cetak diperbaiki; daftar aksaranya sudah dibandingkan dengan silabus resmi.",
    fail: "Daftar ini belum bisa dimuat. Periksa sambungan, lalu buka lagi.",
    cardsTitle: "Kartu kata silabus",
    cardsLead: "Daftar kata tingkat ini, satu kata setiap kali. Jawab apakah kamu tahu: kata yang sudah kamu tahu tidak ditampilkan lagi, yang lain tetap di daftar katamu.",
    sUnknown: "Belum tahu", sKnown: "Tahu", sUnseen: "Belum dilihat", sTotal: "Total",
    progress: "Kamu tahu {known} dari {total} kata HSK {n} ({pct}%).",
    pool: "Kartu", pLearn: "Untuk dipelajari", pUnseen: "Belum ditandai", pUnknown: "Hanya yang belum tahu", pAll: "Semua",
    order: "Urutan", oAz: "A sampai Z", oShuffle: "Acak",
    position: "Kartu {pos} dari {all}", question: "Kamu tahu kata ini?",
    show: "Tampilkan jawaban", listen: "Dengarkan", yes: "Tahu", no: "Belum tahu", nextCard: "Kartu berikutnya", prevCard: "Mundur satu kartu",
    inReviews: "ada di ulanganmu",
    doneTitle: "Kartu habis", done: "Kartu: {all}. Tahu: {known}. Belum tahu: {unknown}.",
    again: "Ulangi kata yang belum kutahu ({n})", restart: "Mulai lagi",
    emptyLearn: "Semua kata tingkat ini sudah ditandai tahu.", emptyUnknown: "Belum ada kata tingkat ini yang ditandai \"belum tahu\".", emptyUnseen: "Semua kata tingkat ini sudah diberi tanda.", emptyAll: "Tingkat ini tidak punya kata.",
    mine: "Daftar kataku ({n})", browse: "Lihat silabus", siteCards: "Kartu kata di chinesemocktest.com",
    add: "Tambahkan {n} di antaranya ke ulangan Nadaku", added: "{n} kata sekarang jatuh tempo di ulanganmu.", addNone: "Tidak ada kata yang belum kamu tahu yang ada di dek Nadaku.",
    reset: "Hapus tanda HSK {n}", resetSure: "Ketuk lagi untuk menghapus {n} tanda", resetDone: "Tanda HSK {n} dihapus.",
    keys: "Tombol: Spasi menampilkan jawaban atau lanjut, ← atau 1 = belum tahu, → atau 2 = tahu.",
    cardsNote: "Arti diambil dari dek Nadaku. Kalau dek tidak punya katanya, atau punya dengan bacaan lain, artinya ditulis untuk Nadaku dan belum diperiksa guru.",
    cardsNoteHigh: "HSK 7–9: hanya kata yang ada di dek Nadaku yang punya arti; yang lain menampilkan pinyin, jadi kartunya menguji bacaan. Artinya ada di PDF silabus.",
    jump: "Kartu kata silabus", score: "Skor kataku",
  },
};

function st(key, fill = {}) {
  let value = SYL_TEXT[resLang()][key] ?? SYL_TEXT.en[key] ?? key;
  for (const [name, replacement] of Object.entries(fill)) {
    value = value.split(`{${name}}`).join(replacement);
  }
  return value;
}

// ---------- data ----------
const sylLoading = {};

function loadSyllabusLists(key) {
  if (SYLLABUS_LISTS[key]) {
    return Promise.resolve(SYLLABUS_LISTS[key]);
  }
  if (!sylLoading[key]) {
    sylLoading[key] = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `syllabus/hsk${key}.js`;
      script.onload = () => (SYLLABUS_LISTS[key] ? resolve(SYLLABUS_LISTS[key]) : reject(new Error(`no list for ${key}`)));
      script.onerror = () => reject(new Error(`could not load ${script.src}`));
      document.head.appendChild(script);
    }).catch((error) => {
      delete sylLoading[key];
      throw error;
    });
  }
  return sylLoading[key];
}

// The word of a row with its meaning: from the deck when the word is in Nadaku's decks, else the one written for it.
// Rows: [word, pinyin] the deck has the word; [word, pinyin, deckWord] the deck writes it another way;
// [word, pinyin, en, id] not in the decks, own meaning; [word, pinyin, en, id, deckWord] in the decks under another
// reading, so the meaning of this reading is given; [word, pinyin, 0] no meaning (HSK 7–9 words the decks lack).
function sylInDeck(row) {
  return row.length === 2 || row.length === 5 || (row.length === 3 && typeof row[2] === "string");
}

function sylInfo(row) {
  const deckWord = row.length === 2 ? row[0] : row.length === 5 ? row[4] : row.length === 3 && typeof row[2] === "string" ? row[2] : null;
  const deck = deckWord ? BY_HANZI.get(deckWord) || null : null;
  const own = row.length >= 4;
  const meaning = own ? row[resLang() === "id" ? 3 : 2] : deck ? gloss(deck) : "";
  return { word: row[0], pinyin: row[1], deck, own, fresh: !sylInDeck(row), meaning };
}

function sylPlain(value) {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[\s'’\-]/g, "");
}

// What the search looks in: the word, its pinyin without tones, and its meaning in both languages.
function sylSearchIndex(key) {
  const data = SYLLABUS_LISTS[key];
  if (!data.index) {
    data.index = data.words.map((row) => {
      const info = sylInfo(row);
      const meanings = info.own ? `${row[2]} ${row[3]}` : info.deck ? `${info.deck.en} ${info.deck.id}` : "";
      return `${row[0]} ${sylPlain(row[1])} ${sylPlain(meanings)}`;
    });
  }
  return data.index;
}

// ---------- marks: state.syl[level] = { known: "词 词", unknown: "词 词" } ----------
const sylMarkCache = { key: null, known: null, unknown: null, map: new Map() };

function sylMarks(key) {
  const saved = (state.syl || {})[key] || {};
  const known = saved.known || "";
  const unknown = saved.unknown || "";
  if (sylMarkCache.key !== key || sylMarkCache.known !== known || sylMarkCache.unknown !== unknown) {
    const map = new Map();
    known.split(" ").filter(Boolean).forEach((word) => map.set(word, SYL_KNOWN));
    unknown.split(" ").filter(Boolean).forEach((word) => map.set(word, SYL_UNKNOWN));
    Object.assign(sylMarkCache, { key, known, unknown, map });
  }
  return sylMarkCache.map;
}

function sylSetMark(key, word, mark) {
  const map = sylMarks(key);
  if (mark) {
    map.set(word, mark);
  } else {
    map.delete(word);
  }
  const known = [];
  const unknown = [];
  for (const [marked, value] of map) {
    (value === SYL_KNOWN ? known : unknown).push(marked);
  }
  state.syl = state.syl || {};
  state.syl[key] = { known: known.join(" "), unknown: unknown.join(" ") };
  Object.assign(sylMarkCache, { known: state.syl[key].known, unknown: state.syl[key].unknown });
  saveState();
}

function sylCounts(key) {
  const marks = sylMarks(key);
  const counts = { total: SYLLABUS_LISTS[key].words.length, known: 0, unknown: 0 };
  for (const row of SYLLABUS_LISTS[key].words) {
    const mark = marks.get(row[0]);
    if (mark === SYL_KNOWN) {
      counts.known += 1;
    } else if (mark === SYL_UNKNOWN) {
      counts.unknown += 1;
    }
  }
  counts.unseen = counts.total - counts.known - counts.unknown;
  return counts;
}

function sylSiteLevel(key) {
  return key === "7-9" ? "7_9" : key;
}

function sylLevelsHtml(key) {
  return `<div class="seg res-levels" role="radiogroup" aria-label="${st("level")}">
    ${RES_LEVELS.map((id) => `<button class="seg-btn ${id === key ? "on" : ""}" role="radio" aria-checked="${id === key}" data-syl-level="${id}">HSK ${resLevelName(id)}</button>`).join("")}
  </div>`;
}

function sylFailHtml(title) {
  return `<h1>${title}</h1><div class="card"><p id="syl-fail">${st("fail")}</p></div>`;
}

// ---------- the browser ----------
const sylView = { query: "", filter: "all", chars: "all" };

function sylFiltered(key) {
  const data = SYLLABUS_LISTS[key];
  const marks = sylMarks(key);
  const query = sylView.query.trim();
  const plain = sylPlain(query);
  const index = query ? sylSearchIndex(key) : null;
  const found = [];
  data.words.forEach((row, at) => {
    const mark = marks.get(row[0]) || 0;
    const inDeck = sylInDeck(row);
    const filterOk = sylView.filter === "all" || (sylView.filter === "new" && !inDeck) || (sylView.filter === "unknown" && mark === SYL_UNKNOWN)
      || (sylView.filter === "known" && mark === SYL_KNOWN) || (sylView.filter === "unseen" && !mark);
    if (filterOk && (!query || index[at].includes(query) || (plain && index[at].includes(plain)))) {
      found.push(at);
    }
  });
  return found;
}

function sylMarkButton(key, word) {
  const mark = sylMarks(key).get(word) || 0;
  const label = st(mark === SYL_KNOWN ? "markKnown" : mark === SYL_UNKNOWN ? "markUnknown" : "markNone", { word });
  return `<button class="syl-mark ${mark === SYL_KNOWN ? "known" : mark === SYL_UNKNOWN ? "unknown" : ""}" data-syl-mark="${esc(word)}" aria-label="${esc(label)}" title="${esc(label)}">${mark === SYL_KNOWN ? icon("check", 16) : mark === SYL_UNKNOWN ? "?" : "·"}</button>`;
}

function sylPagerHtml(key, kind, page, pages) {
  if (pages < 2) {
    return "";
  }
  const link = (to, label, id) => (to >= 1 && to <= pages
    ? `<a class="btn ghost small" id="${id}" href="#exam/syllabus/${key}/${kind}/${to}">${label}</a>` : `<span class="btn ghost small off" aria-hidden="true">${label}</span>`);
  return `<nav class="syl-pager" aria-label="${st("list")}">${link(page - 1, st("prev"), "syl-prev-page")}<span class="small muted">${page} / ${pages}</span>${link(page + 1, st("next"), "syl-next-page")}</nav>`;
}

function sylWordsHtml(key, page) {
  const data = SYLLABUS_LISTS[key];
  const found = sylFiltered(key);
  const pages = Math.max(1, Math.ceil(found.length / SYL_PER_PAGE.words));
  const at = Math.min(page, pages);
  const rows = found.slice((at - 1) * SYL_PER_PAGE.words, at * SYL_PER_PAGE.words).map((index) => {
    const info = sylInfo(data.words[index]);
    const pill = info.deck ? `<span class="pill tiny blue">${st("deck", { n: info.deck.level })}</span>` : info.fresh && info.own ? `<span class="pill tiny green">${st("own")}</span>` : "";
    return `<li><button class="syl-say" data-say="${esc(info.word)}" lang="zh-CN">${esc(info.word)}</button>
      <span class="syl-info"><span class="syl-py">${esc(info.pinyin)}</span> ${pill}<span class="syl-mean block">${info.meaning ? esc(info.meaning) : `<span class="muted">${st("noMeaning")}</span>`}</span></span>
      ${sylMarkButton(key, info.word)}</li>`;
  }).join("");
  return `<p class="small muted" id="syl-count">${found.length ? st(found.length === 1 ? "countWord" : "countWords", { n: resNumber(found.length), page: at, pages }) : st("none")}</p>
    <ul class="syl-words" id="syl-list">${rows}</ul>
    ${sylPagerHtml(key, "words", at, pages)}`;
}

// The characters to recognise at a level; those that are also on the handwriting list carry the mark 写.
function sylCharRows(key) {
  const chars = SYLLABUS_LISTS[key].chars;
  return sylView.chars === "write" ? chars.filter((row) => row[2] === 1) : chars;
}

function sylCharsHtml(key, page) {
  const all = SYLLABUS_LISTS[key].chars;
  const write = all.filter((row) => row[2] === 1).length;
  const chars = sylCharRows(key);
  const pages = Math.max(1, Math.ceil(chars.length / SYL_PER_PAGE.chars));
  const at = Math.min(page, pages);
  const shared = key === "1" || key === "2" ? ` ${st("charsShared")}` : "";
  return `<div class="seg syl-filters" role="radiogroup" aria-label="${st("filter")}">
      ${["all", "write"].map((id) => `<button class="seg-btn ${id === sylView.chars ? "on" : ""}" role="radio" aria-checked="${id === sylView.chars}" data-syl-chars="${id}">${st(id === "all" ? "cAll" : "cWrite")} <span class="syl-n">${resNumber(id === "all" ? all.length : write)}</span></button>`).join("")}
    </div>
    <p class="small muted" id="syl-count">${st("countChars", { n: resNumber(chars.length), page: at, pages })}</p>
    <ul class="syl-chars" id="syl-list">${chars.slice((at - 1) * SYL_PER_PAGE.chars, at * SYL_PER_PAGE.chars)
    .map(([char, pinyin, write1]) => `<li><button data-say="${esc(char)}"${write1 === 1 ? ` class="write" title="${st("charWrite")}"` : ""}><b lang="zh-CN">${esc(char)}</b><span>${esc(pinyin)}</span>${write1 === 1
      ? `<i aria-hidden="true" lang="zh-CN">写</i><span class="sr-only">${st("charWrite")}</span>` : ""}</button></li>`).join("")}</ul>
    ${sylPagerHtml(key, "chars", at, pages)}
    <p class="small muted" id="syl-chars-note">${st("charsNote", { n: resNumber(all.length), write: resNumber(write) })}${shared}</p>`;
}

// The grammar points under the headings of the syllabus table; HSK 6 adds Nadaku's own explanations.
function sylGrammarHtml(key) {
  const rows = SYLLABUS_LISTS[key].grammar;
  const explained = key === "6" && SYLLABUS.grammar6.length === rows.length ? SYLLABUS.grammar6 : null;
  const groups = [];
  rows.forEach((row, index) => {
    if (!groups.length || groups[groups.length - 1].type !== row[0]) {
      groups.push({ type: row[0], first: index + 1, items: [] });
    }
    const [, category, detail, content] = row;
    const point = content || detail || category;
    const under = [category, detail].filter((name) => name && name !== point).join(" › ");
    const note = explained ? explained[index][resLang() === "id" ? 3 : 2] : "";
    groups[groups.length - 1].items.push(`<li><b lang="zh-CN">${esc(point)}</b>${under ? ` <span class="pill tiny" lang="zh-CN">${esc(under)}</span>` : ""}${note
      ? `<span class="block">${typeof hskkCourseRich === "function" ? hskkCourseRich(note) : esc(note)}</span>` : ""}</li>`);
  });
  return `<p class="small muted">${st(explained ? "grammarNote6" : "grammarNote")}</p>
    ${explained ? `<p class="tight"><a class="btn small" id="syl-grammar-practise" href="#exam/grammar">${st("grammarPractise", { n: rows.length })}</a></p>` : ""}
    <div id="syl-list">${groups.map((group) => `<h2 class="h3 syl-head"><span lang="zh-CN">${esc(group.type)}</span> ${esc(resName(group.type))} <span class="muted">(${group.items.length})</span></h2>
      <ol class="guide-list small syl-grammar" start="${group.first}">${group.items.join("")}</ol>`).join("")}</div>`;
}

function sylTopicsHtml(key) {
  const rows = SYLLABUS_LISTS[key].topics;
  const areas = [];
  for (const [area, field, topic] of rows) {
    if (!areas.length || areas[areas.length - 1].area !== area) {
      areas.push({ area, fields: [] });
    }
    const fields = areas[areas.length - 1].fields;
    if (!fields.length || fields[fields.length - 1].field !== field) {
      fields.push({ field, topics: [] });
    }
    fields[fields.length - 1].topics.push(topic);
  }
  return `<p class="small muted">${st("topicsNote", { n: rows.length, areas: areas.length })}</p>
    <div id="syl-list">${areas.map(({ area, fields }) => `<h2 class="h3 syl-head"><span lang="zh-CN">${esc(area)}</span> ${esc(resName(area))}</h2>
      <ul class="guide-list small syl-topics">${fields.map(({ field, topics }) => `<li><b lang="zh-CN">${esc(field)}</b> ${esc(resName(field))}
        <span class="block" lang="zh-CN">${topics.map((topic) => `<span class="syl-topic">${esc(topic)}</span>`).join(" · ")}</span></li>`).join("")}</ul>`).join("")}</div>`;
}

function sylTasksHtml(key) {
  const rows = SYLLABUS_LISTS[key].tasks;
  const total = rows.reduce((sum, [, count]) => sum + count, 0);
  return `<p class="small muted">${st("tasksNote", { n: total, types: rows.length })}</p>
    <ol class="guide-list syl-tasks" id="syl-list">${rows.map(([name, count]) => `<li><span lang="zh-CN">${esc(name)}</span> <b class="muted">× ${count}</b></li>`).join("")}</ol>`;
}

function sylBodyHtml(key, kind, page) {
  if (kind === "words") {
    const data = SYLLABUS_LISTS[key];
    const have = data.words.filter((row) => row.length !== 3 || row[2] !== 0).length;
    return `<div class="syl-tools">
        <input type="search" class="syl-search" id="syl-search" placeholder="${st("search")}" aria-label="${st("search")}" value="${esc(sylView.query)}" autocomplete="off">
        <div class="seg syl-filters" role="radiogroup" aria-label="${st("filter")}">
          ${SYL_FILTERS.map((id) => `<button class="seg-btn ${id === sylView.filter ? "on" : ""}" role="radio" aria-checked="${id === sylView.filter}" data-syl-filter="${id}">${st(`f${id[0].toUpperCase()}${id.slice(1)}`)}</button>`).join("")}
        </div>
      </div>
      <div id="syl-results">${sylWordsHtml(key, page)}</div>
      <p class="small muted">${key === "7-9" ? st("wordsNoteHigh", { have: resNumber(have), all: resNumber(data.words.length) }) : st("wordsNote")}</p>`;
  }
  return kind === "chars" ? sylCharsHtml(key, page) : kind === "grammar" ? sylGrammarHtml(key) : kind === "topics" ? sylTopicsHtml(key) : sylTasksHtml(key);
}

function sylKindCount(key, kind) {
  const data = SYLLABUS_LISTS[key];
  return kind === "tasks" ? data.tasks.reduce((sum, [, count]) => sum + count, 0) : data[kind].length;
}

// Search and filter redraw the results only, on page 1, so the search box keeps the focus.
function sylRedrawWords(key) {
  const first = `#exam/syllabus/${key}/words`;
  if (location.hash !== first) {
    history.replaceState(null, "", first);
  }
  document.getElementById("syl-results").innerHTML = sylWordsHtml(key, 1);
  view.querySelectorAll("[data-syl-filter]").forEach((button) => {
    const on = button.dataset.sylFilter === sylView.filter;
    button.classList.toggle("on", on);
    button.setAttribute("aria-checked", String(on));
  });
}

function renderSyllabusBrowser() {
  document.body.classList.remove("exam-focus", "hskk-on");
  const parts = location.hash.split("/");
  const key = resLevelKey(parts[2]);
  const kind = SYL_KINDS.includes(parts[3]) ? parts[3] : "words";
  const page = Math.max(1, Math.floor(Number(parts[4])) || 1);
  if (!SYLLABUS_LISTS[key]) {
    view.innerHTML = `<h1>${st("title")}</h1><p class="muted">${st("loading")}</p>`;
    loadSyllabusLists(key).then(() => {
      if (location.hash.startsWith("#exam/syllabus")) {
        renderSyllabusBrowser();
      }
    }).catch(() => {
      view.innerHTML = sylFailHtml(st("title"));
    });
    return;
  }
  const n = resLevelName(key);
  const siteKind = { words: "vocabulary", chars: "character", grammar: "grammar", topics: "topic", tasks: "task" }[kind];
  view.innerHTML = `
    <a class="back-link" href="#exam/resources/${key}">${icon("back", 16)} ${st("back")}</a>
    <h1>${st("title")}</h1>
    <p class="muted lead">${st("lead")}</p>
    ${sylLevelsHtml(key)}
    <div class="seg syl-kinds" role="radiogroup" aria-label="${st("list")}">
      ${SYL_KINDS.map((id) => `<button class="seg-btn ${id === kind ? "on" : ""}" role="radio" aria-checked="${id === kind}" data-syl-kind="${id}">${st(id)} <span class="syl-n">${resNumber(sylKindCount(key, id))}</span></button>`).join("")}
    </div>
    <div class="row syl-actions">
      <a class="btn small" id="syl-to-cards" href="#exam/cards/${key}">${st("toCards", { n })}</a>
      <a class="btn ghost small" id="syl-on-site" href="${RES_SITE}/syllabus/HSK${sylSiteLevel(key)}#currentPage=1&amp;type=${siteKind}" target="_blank" rel="noopener noreferrer">${st("onSite")}</a>
      <a class="btn ghost small" id="syl-pdf" href="${RES_SITE}/public/pdf/new-hsk${key}-syllabus.pdf" target="_blank" rel="noopener noreferrer">${st("pdf")}</a>
    </div>
    <section class="card syl-body" id="syl-body">${sylBodyHtml(key, kind, page)}</section>
    <p class="small muted syl-source">${st("source")}</p>`;
  bind("[data-syl-level]", (el) => {
    location.hash = `#exam/syllabus/${el.dataset.sylLevel}/${kind}`;
  });
  bind("[data-syl-kind]", (el) => {
    location.hash = `#exam/syllabus/${key}/${el.dataset.sylKind}`;
  });
  if (kind === "words") {
    const results = document.getElementById("syl-results");
    // One listener on the results box: it outlives the redraws of search, filter and marks.
    results.addEventListener("click", (event) => {
      const say = event.target.closest("[data-say]");
      const mark = event.target.closest("[data-syl-mark]");
      if (say) {
        playAny(say.dataset.say);
      } else if (mark) {
        const word = mark.dataset.sylMark;
        const now = sylMarks(key).get(word) || 0;
        sylSetMark(key, word, now === 0 ? SYL_UNKNOWN : now === SYL_UNKNOWN ? SYL_KNOWN : 0);
        mark.outerHTML = sylMarkButton(key, word);
        const fresh = [...results.querySelectorAll("[data-syl-mark]")].find((button) => button.dataset.sylMark === word);
        if (fresh) {
          fresh.focus();
        }
      }
    });
    document.getElementById("syl-search").addEventListener("input", (event) => {
      sylView.query = event.target.value;
      sylRedrawWords(key);
    });
    bind("[data-syl-filter]", (el) => {
      sylView.filter = el.dataset.sylFilter;
      sylRedrawWords(key);
    });
  } else {
    bindSay();
    bind("[data-syl-chars]", (el) => {
      sylView.chars = el.dataset.sylChars;
      const first = `#exam/syllabus/${key}/chars`;
      if (location.hash !== first) {
        history.replaceState(null, "", first);
      }
      renderSyllabusBrowser();
    });
  }
}

// ---------- the flashcards ----------
let sylDeck = null;

function sylOptions() {
  const saved = state.sylOpt || {};
  return { pool: SYL_POOLS.includes(saved.pool) ? saved.pool : "learn", order: saved.order === "shuffle" ? "shuffle" : "az" };
}

// The cards of a run: indexes into the word list. "learn" leaves out what is marked as known, "unseen" holds the words without a mark.
function sylQueue(key, pool, order, random = Math.random) {
  const marks = sylMarks(key);
  const queue = [];
  SYLLABUS_LISTS[key].words.forEach((row, index) => {
    const mark = marks.get(row[0]) || 0;
    if (pool === "all" || (pool === "unknown" && mark === SYL_UNKNOWN) || (pool === "learn" && mark !== SYL_KNOWN) || (pool === "unseen" && !mark)) {
      queue.push(index);
    }
  });
  if (order === "shuffle") {
    for (let last = queue.length - 1; last > 0; last -= 1) {
      const pick = Math.floor(random() * (last + 1));
      [queue[last], queue[pick]] = [queue[pick], queue[last]];
    }
  }
  return queue;
}

function sylStartDeck(key) {
  const { pool, order } = sylOptions();
  sylDeck = { key, pool, order, queue: sylQueue(key, pool, order), pos: 0, shown: false, missed: false, answers: {}, sure: false };
  return sylDeck;
}

function sylAnswer(mark) {
  const deck = sylDeck;
  if (!deck || deck.pos >= deck.queue.length || deck.missed) {
    return;
  }
  const word = SYLLABUS_LISTS[deck.key].words[deck.queue[deck.pos]][0];
  sylSetMark(deck.key, word, mark);
  deck.answers[deck.pos] = mark;
  if (mark === SYL_UNKNOWN) {
    // The answer is shown before the next card, so a word that was not known is read once.
    deck.shown = true;
    deck.missed = true;
  } else {
    deck.pos += 1;
    deck.shown = false;
  }
  renderSyllabusCards();
}

function sylStep(by) {
  const deck = sylDeck;
  if (!deck) {
    return;
  }
  deck.pos = Math.max(0, Math.min(deck.queue.length, deck.pos + by));
  deck.shown = false;
  deck.missed = false;
  renderSyllabusCards();
}

function sylCardHtml(deck) {
  const data = SYLLABUS_LISTS[deck.key];
  if (!deck.queue.length) {
    return `<p id="syl-empty">${st(deck.pool === "learn" ? "emptyLearn" : deck.pool === "unknown" ? "emptyUnknown" : deck.pool === "unseen" ? "emptyUnseen" : "emptyAll")}</p>`;
  }
  if (deck.pos >= deck.queue.length) {
    const answers = Object.values(deck.answers);
    const unknownNow = sylCounts(deck.key).unknown;
    return `<h2 class="h3">${st("doneTitle")}</h2>
      <p id="syl-done">${st("done", { all: resNumber(deck.queue.length), known: resNumber(answers.filter((mark) => mark === SYL_KNOWN).length), unknown: resNumber(answers.filter((mark) => mark === SYL_UNKNOWN).length) })}</p>
      <div class="row syl-buttons">
        ${unknownNow ? `<button class="btn" id="syl-again">${st("again", { n: resNumber(unknownNow) })}</button>` : ""}
        <button class="btn ghost" id="syl-restart">${icon("restart", 18)} ${st("restart")}</button>
      </div>`;
  }
  const info = sylInfo(data.words[deck.queue[deck.pos]]);
  const pill = info.deck ? `<span class="pill tiny blue">${st("deck", { n: info.deck.level })}</span>${state.cards[info.deck.hanzi] ? ` <span class="pill tiny">${st("inReviews")}</span>` : ""}`
    : info.fresh && info.own ? `<span class="pill tiny green">${st("own")}</span>` : "";
  return `<p class="small muted" id="syl-pos">${st("position", { pos: resNumber(deck.pos + 1), all: resNumber(deck.queue.length) })}</p>
    <div class="syl-hanzi" id="syl-word" lang="zh-CN">${esc(info.word)}</div>
    ${deck.shown ? `<div class="syl-answer" id="syl-answer">
        <div class="syl-py">${esc(info.pinyin)}</div>
        <div class="syl-mean">${info.meaning ? esc(info.meaning) : `<span class="muted small">${st("noMeaning")}</span>`}</div>
        <div class="syl-pills">${pill}</div>
        <button class="btn ghost small" id="syl-listen" data-say="${esc(info.word)}">${icon("sound", 16)} ${st("listen")}</button>
      </div>` : `<p class="muted">${st("question")}</p><button class="btn ghost small" id="syl-show">${st("show")}</button>`}
    <div class="row syl-buttons">
      ${deck.missed ? `<button class="btn" id="syl-next">${st("nextCard")} ${icon("arrow", 16)}</button>`
    : `<button class="btn ghost" id="syl-no">${st("no")}</button><button class="btn" id="syl-yes">${st("yes")}</button>`}
    </div>
    ${deck.pos > 0 ? `<button class="btn ghost small" id="syl-back">${icon("back", 14)} ${st("prevCard")}</button>` : ""}`;
}

function renderSyllabusCards() {
  document.body.classList.remove("exam-focus", "hskk-on");
  const key = resLevelKey(location.hash.split("/")[2]);
  if (!SYLLABUS_LISTS[key]) {
    view.innerHTML = `<h1>${st("cardsTitle")}</h1><p class="muted">${st("loading")}</p>`;
    loadSyllabusLists(key).then(() => {
      if (location.hash.startsWith("#exam/cards")) {
        renderSyllabusCards();
      }
    }).catch(() => {
      view.innerHTML = sylFailHtml(st("cardsTitle"));
    });
    return;
  }
  const options = sylOptions();
  if (!sylDeck || sylDeck.key !== key || sylDeck.pool !== options.pool || sylDeck.order !== options.order) {
    sylStartDeck(key);
  }
  const deck = sylDeck;
  const n = resLevelName(key);
  const counts = sylCounts(key);
  const pct = counts.total ? Math.floor((counts.known / counts.total) * 100) : 0;
  const marks = sylMarks(key);
  const toAdd = SYLLABUS_LISTS[key].words.filter((row) => marks.get(row[0]) === SYL_UNKNOWN && sylInfo(row).deck).length;
  const marked = counts.known + counts.unknown;
  view.innerHTML = `
    <a class="back-link" href="#exam/resources/${key}">${icon("back", 16)} ${st("back")}</a>
    <h1>${st("cardsTitle")}</h1>
    <p class="muted lead">${st("cardsLead")}</p>
    ${sylLevelsHtml(key)}
    <section class="card syl-stats">
      <div class="syl-stat-row">
        <div><b id="syl-n-unknown">${resNumber(counts.unknown)}</b><span>${st("sUnknown")}</span></div>
        <div><b id="syl-n-known">${resNumber(counts.known)}</b><span>${st("sKnown")}</span></div>
        <div><b id="syl-n-unseen">${resNumber(counts.unseen)}</b><span>${st("sUnseen")}</span></div>
        <div><b id="syl-n-total">${resNumber(counts.total)}</b><span>${st("sTotal")}</span></div>
      </div>
      <div class="res-bar" role="img" aria-label="${pct}%"><span style="width:${pct}%"></span></div>
      <p class="small tight" id="syl-progress">${st("progress", { known: resNumber(counts.known), total: resNumber(counts.total), n, pct })}</p>
    </section>
    <div class="syl-options">
      <div class="seg syl-pools" role="radiogroup" aria-label="${st("pool")}">
        ${SYL_POOLS.map((id) => `<button class="seg-btn ${id === deck.pool ? "on" : ""}" role="radio" aria-checked="${id === deck.pool}" data-syl-pool="${id}">${st(`p${id[0].toUpperCase()}${id.slice(1)}`)}</button>`).join("")}
      </div>
      <div class="seg syl-orders" role="radiogroup" aria-label="${st("order")}">
        ${["az", "shuffle"].map((id) => `<button class="seg-btn ${id === deck.order ? "on" : ""}" role="radio" aria-checked="${id === deck.order}" data-syl-order="${id}">${st(id === "az" ? "oAz" : "oShuffle")}</button>`).join("")}
      </div>
    </div>
    <section class="card syl-card" id="syl-card">${sylCardHtml(deck)}</section>
    <div class="row syl-actions">
      <a class="btn ghost small" id="syl-mine" href="#exam/syllabus/${key}/words">${st("mine", { n: resNumber(counts.unknown) })}</a>
      <a class="btn ghost small" id="syl-browse" href="#exam/syllabus/${key}/words">${st("browse")}</a>
      <a class="btn ghost small" id="syl-score" href="#exam/level">${st("score")}</a>
      ${counts.unknown ? `<button class="btn ghost small" id="syl-add">${icon("plus", 14)} ${st("add", { n: resNumber(toAdd) })}</button>` : ""}
      ${marked ? `<button class="btn ghost small" id="syl-reset">${deck.sure ? st("resetSure", { n: resNumber(marked) }) : st("reset", { n })}</button>` : ""}
      <a class="btn ghost small" id="syl-site-cards" href="${RES_SITE}/flashcards/HSK${sylSiteLevel(key)}" target="_blank" rel="noopener noreferrer">${st("siteCards")}</a>
    </div>
    <p class="small muted">${st("keys")}</p>
    <p class="small muted syl-source">${key === "7-9" ? st("cardsNoteHigh") : st("cardsNote")} ${st("source")}</p>`;
  bindSay();
  bind("[data-syl-level]", (el) => {
    location.hash = `#exam/cards/${el.dataset.sylLevel}`;
  });
  bind("[data-syl-pool]", (el) => {
    state.sylOpt = { ...sylOptions(), pool: el.dataset.sylPool };
    saveState();
    renderSyllabusCards();
  });
  bind("[data-syl-order]", (el) => {
    state.sylOpt = { ...sylOptions(), order: el.dataset.sylOrder };
    saveState();
    renderSyllabusCards();
  });
  const on = (id, act) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", act);
    }
  };
  on("syl-show", () => {
    deck.shown = true;
    renderSyllabusCards();
  });
  on("syl-yes", () => sylAnswer(SYL_KNOWN));
  on("syl-no", () => sylAnswer(SYL_UNKNOWN));
  on("syl-next", () => sylStep(1));
  on("syl-back", () => sylStep(-1));
  on("syl-restart", () => {
    sylStartDeck(key);
    renderSyllabusCards();
  });
  on("syl-again", () => {
    state.sylOpt = { ...sylOptions(), pool: "unknown" };
    saveState();
    sylStartDeck(key);
    renderSyllabusCards();
  });
  // "My word list" is the browser showing the words marked "don't know".
  on("syl-mine", () => {
    sylView.query = "";
    sylView.filter = "unknown";
  });
  on("syl-browse", () => {
    sylView.query = "";
    sylView.filter = "all";
  });
  on("syl-add", () => {
    const now = Date.now();
    let added = 0;
    for (const row of SYLLABUS_LISTS[key].words) {
      const word = marks.get(row[0]) === SYL_UNKNOWN ? sylInfo(row).deck : null;
      if (word) {
        state.cards[word.hanzi] = state.cards[word.hanzi] ? { ...state.cards[word.hanzi], due: now } : schedule(null, 1, now - 10 * MINUTE);
        added += 1;
      }
    }
    saveState();
    toast(added ? st("added", { n: resNumber(added) }) : st("addNone"));
    renderSyllabusCards();
  });
  on("syl-reset", () => {
    if (!deck.sure) {
      deck.sure = true;
      renderSyllabusCards();
      return;
    }
    // An empty entry, not a deleted one: when two devices sync, the cleared level then wins over the older marks.
    state.syl = state.syl || {};
    state.syl[key] = { known: "", unknown: "" };
    saveState();
    sylStartDeck(key);
    toast(st("resetDone", { n }));
    renderSyllabusCards();
  });
}

// Keys of the flashcards. A focused button or link keeps its own Space and Enter.
document.addEventListener("keydown", (event) => {
  if (!location.hash.startsWith("#exam/cards") || !sylDeck || !document.getElementById("syl-card") || event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }
  const tag = event.target && event.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return;
  }
  const press = (...ids) => {
    const el = ids.map((id) => document.getElementById(id)).find(Boolean);
    if (el) {
      event.preventDefault();
      el.click();
    }
  };
  if (event.key === " " || event.key === "Enter") {
    if (tag !== "BUTTON" && tag !== "A") {
      press("syl-next", "syl-show");
    }
  } else if (event.key === "ArrowRight" || event.key === "2") {
    press("syl-yes", "syl-next");
  } else if (event.key === "ArrowLeft" || event.key === "1") {
    press("syl-no");
  }
});
