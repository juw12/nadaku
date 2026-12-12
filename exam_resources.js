// Nadaku syllabus and resources page (#exam/resources): for every HSK level the exam in numbers, the syllabus in
// numbers (syllabus_data.js), how much of the word list Nadaku's decks cover and which words are still missing, the
// free material of chinesemocktest.com (syllabus PDF, printable mock exam, online mock exams, flashcards, workbooks),
// the test dates, the official sources and other sites. The PDFs, mock exams and courses are linked, never copied; every address
// below answered when this page was written (12 December 2026).
// The lists themselves are in the syllabus browser and the syllabus flashcards (exam_syllabus.js), which open from here.
// Loaded on demand by exam_ui.js together with syllabus_data.js.

const RES_SITE = "https://chinesemocktest.com";
const RES_LEVELS = ["1", "2", "3", "4", "5", "6", "7-9"];

// Written paper of each level on the official sample cover: items per section, items and minutes in all (levels 1-6
// include 5 minutes for personal information), full score and pass mark (cnhsk.org).
const RES_EXAM = {
  "1": { parts: [["L", 20], ["R", 20]], items: 40, minutes: 40, score: 200, pass: 120 },
  "2": { parts: [["L", 25], ["R", 25], ["W", 10]], items: 60, minutes: 60, score: 300, pass: 180 },
  "3": { parts: [["L", 30], ["R", 30], ["W", 10]], items: 70, minutes: 83, score: 300, pass: 180 },
  "4": { parts: [["L", 32], ["R", 32], ["W", 6]], items: 70, minutes: 85, score: 300, pass: 180 },
  "5": { parts: [["L", 35], ["R", 35], ["W", 2]], items: 72, minutes: 110, score: 300, pass: 180 },
  "6": { parts: [["L", 40], ["R", 40], ["W", 2]], items: 82, minutes: 125, score: 300, pass: 180 },
  "7-9": { parts: [["L", 40], ["R", 40], ["W", 2], ["T", 4], ["S", 5]], items: 91, minutes: 200 },
};

// chinesemocktest.com per level: online mock exams, questions in each, pages of the printable mock exam.
const RES_MOCK = {
  "1": { exams: 6, questions: 40, pages: 18 }, "2": { exams: 6, questions: 60, pages: 25 },
  "3": { exams: 8, questions: 70, pages: 26 }, "4": { exams: 10, questions: 70, pages: 29 },
  "5": { exams: 10, questions: 72, pages: 31 }, "6": { exams: 10, questions: 82, pages: 38 },
  "7-9": { exams: 15, questions: 98, pages: 68 },
};
const RES_WORKBOOKS = { "1": ["new-hsk1-course"], "2": ["new-hsk2-course"], "3": ["new-hsk3-course"], "4": ["new-hsk4a-course", "new-hsk4b-course"] };
// The course workbooks as the site's PDF page describes them: [file, level, volume, lessons, questions, pages].
const RES_WORKBOOK_INFO = [
  ["new-hsk1-course", "1", "", 15, 360, 257], ["new-hsk2-course", "2", "", 15, 668, 371], ["new-hsk3-course", "3", "", 18, 1010, 539],
  ["new-hsk4a-course", "4", "A", 10, 568, 307], ["new-hsk4b-course", "4", "B", 10, 590, 320],
];

// HSK test dates of 2026 (levels 1-6 with the speaking test, and levels 7-9), as published by CTI.
const RES_DATES = {
  main: ["2026-01-24", "2026-03-22", "2026-04-11", "2026-05-16", "2026-06-28", "2026-07-18", "2026-08-23", "2026-09-13", "2026-10-17", "2026-11-07", "2026-12-13"],
  high: ["2026-05-09", "2026-11-22"],
  source: "https://admin.chinesetest.cn/gonewcontent.do?id=50278989",
  launch: "2026-12-13",
};

const RES_LINKS = {
  official: [
    ["https://www.chinesetest.cn/HSK", "offCti"],
    ["https://www.chinesetest.cn/notice", "offNotice"],
    ["https://m-hsk3demo-intl.chinesetest.cn/", "offDemo"],
    ["https://hsk-sample-1409982902.cos.ap-beijing.myqcloud.com/HSK3.0.zip", "offZip"],
    ["https://admin.chinesetest.cn/newhsk/godownload.do", "offDownload"],
    ["https://www.cnhsk.org/hsk", "offCnhsk"],
    ["https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202103/W020210329527301787356.pdf", "offStandard"],
  ],
  other: [
    ["https://hskmock.com/", "othHskmock"],
    ["https://www.confuciusgroningen.nl/hskhskk-test/sample-test-papers", "othGroningen"],
    ["https://chinesecopilot.app/blog/hsk-3-0-by-the-numbers", "othNumbers"],
    ["https://chinesecopilot.app/blog/hsk-3-0-speaking-test", "othSpeaking"],
    ["https://github.com/drkameleon/complete-hsk-vocabulary", "othVocab"],
    ["https://github.com/krmanik/HSK-3.0", "othLists"],
    ["https://studycli.org/wp-content/uploads/2026/04/xinban-hsk-v3-kaoshi-dagang-1219.pdf", "othSyllabusPdf"],
  ],
};

const RES_TEXT = {
  en: {
    title: "Syllabus and resources", jump: "Syllabus + resources",
    lead: "What each HSK 3.0 level asks for, how much of it Nadaku covers, and where to get the syllabus, more mock exams and the official samples. The PDFs, mock exams and courses of other sites are linked, not copied; the lists of the syllabus itself (words, characters, grammar points, topics) are inside Nadaku.",
    back: "Exams", level: "Level",
    exam: "The exam in numbers", part: "Section", items: "items", L: "Listening", R: "Reading", W: "Writing", T: "Translation", S: "Speaking",
    total: "Total", minutes: "about {n} minutes", score: "Full score {score}, pass {pass}.",
    scoreHigh: "One paper for three levels: the score decides whether the result is level 7, 8 or 9.",
    examNote: "Items and minutes are those on the cover of the official sample paper; levels 1 to 6 count 5 minutes for personal information.",
    highNote: "The sample cover of HSK 7–9 counts 91 items in about 200 minutes. The English level page of chinesetest.cn and the mock exams of chinesemocktest.com count 98 items (47 in reading) in about 210 minutes.",
    speakNone: "Speaking: no speaking test at this level.",
    speak: "Speaking: a separate paper, HSK口语（{n}级）, with {items} items in about {minutes} minutes. 100 points, 60 to pass (cnhsk.org). In the trial sitting of 20 September 2026 it had to be booked together with the written paper.",
    speakHigh: "Speaking: inside the same paper, 5 items in about 20 minutes (应用读说, three questions on what you hear, 观点表达).",
    speakMock: "Speaking mock", speakCourse: "Speaking course", toMock: "Mock exam of this level",
    syllabus: "The syllabus in numbers", newAt: "New at this level", upTo: "Up to this level",
    words: "words", chars: "characters to recognise", write: "of them, also to write by hand", grammar: "grammar points", topics: "topics", tasks: "tasks",
    syllabusNote: "Counted from the level syllabus compiled by chinesemocktest.com (2026 edition); the character numbers were compared with the official HSK syllabus of November 2025. A word that is listed twice with two meanings counts twice. HSK 1 and 2 share one handwriting list of 100 characters.",
    areas: "Topic areas", groups: "Grammar by category",
    grammar6: "The 50 grammar points of HSK 6", grammar6Sub: "The points and their category are those of the syllabus. The short explanations are Nadaku's own; the examples are in the syllabus PDF.",
    cover: "Nadaku and the word list", coverLine: "{have} of {all} words of this level are in Nadaku's decks ({pct}%).",
    coverAll: "Every word of this level is in Nadaku's decks.",
    missing: "Words of the syllabus that are not in Nadaku yet ({n})",
    missingNote: "Word and pinyin as printed in the syllabus. These words are not in Nadaku's decks, quizzes or examples; the syllabus flashcards and the syllabus browser below have every one of them with a meaning.",
    coverHigh: "Nadaku's decks stop at HSK 6. HSK 7–9 adds {n} words; Nadaku has one HSK 7–9 mock paper, no word decks. The syllabus browser lists them all; only the words that are also in the decks have a meaning.",
    toCards: "Flashcards of HSK {n}", toSyllabus: "Browse the syllabus of HSK {n}",
    pdfs: "The {n} PDFs of chinesemocktest.com", pdfsSub: "Everything on the site's PDF page, for every level. Free; the files open on the site.",
    pdfsSyllabus: "Syllabus: vocabulary, characters, topics, tasks, grammar", pdfsMock: "Mock exams for printing", pdfsWorkbook: "Course workbooks",
    pdfSyllabus: "HSK {n}: {words} words, {chars} characters, {grammar} grammar points", pdfMock: "HSK {n}: {pages} pages",
    pdfWorkbook: "HSK {n}: {lessons} lessons, {questions} questions, {pages} pages", pdfsOnline: "The same courses online:",
    mock: "chinesemocktest.com", mockSub: "An independent site, not the exam board. Free, no sign-in needed for the PDFs. Its mock exams are written by the site in the new format; they are not past papers.",
    mSyllabus: "Syllabus of HSK {n} (PDF): vocabulary, characters, topics, tasks, grammar",
    mPaper: "Printable mock exam of HSK {n} (PDF, {pages} pages)",
    mOnline: "Online mock exams of HSK {n}: {exams} exams of {questions} questions",
    mList: "All mock exams (65 exams, 4,870 questions)",
    mVocab: "Word list of HSK {n} on the web", mFlash: "Flashcards of HSK {n}",
    mWorkbook: "Course workbook of HSK {n} (PDF)", mWorkbookAb: "Course workbook of HSK {n}, volume {v} (PDF)",
    mAllPdf: "All PDFs: workbooks, word lists, syllabuses, mock exams", mCourses: "Courses", mReading: "Graded reading",
    mPodcast: "10-minute HSK podcast (Apple Podcasts)",
    dates: "Test dates", datesMain: "HSK 1 to 6 and speaking, 2026", datesHigh: "HSK 7–9, 2026",
    datesNext: "Next: {date}.", datesPast: "Every 2026 date has passed. The 2027 calendar is on chinesetest.cn.",
    datesLaunch: "{date} is the first sitting in the HSK 3.0 format worldwide, according to the launch notice on chinesetest.cn. Ask your test centre which format it runs.",
    datesSource: "2026 calendar of CTI", datesMock: "The same calendar with registration deadlines",
    official: "Official sources", sample: "Official sample paper of HSK {n}",
    offCti: "chinesetest.cn: the exam board's level pages and registration", offNotice: "chinesetest.cn: notices (trial sittings, launch)",
    offDemo: "Try the HSK 3.0 computer test (official demo)", offZip: "Official HSK 3.0 sample papers, all levels (ZIP, about 395 MB)",
    offDownload: "CTI resource centre: syllabuses and sample papers", offCnhsk: "cnhsk.org: sections, scores and pass marks per level",
    offStandard: "Chinese Proficiency Grading Standards GF 0025-2021 (PDF, Ministry of Education)",
    other: "Other sites",
    othHskmock: "HSK Mock: past papers online; says it is made with the exam board (HSK 2.0 papers)",
    othGroningen: "Groningen Confucius Institute: sample papers of every level",
    othNumbers: "Chinese Copilot: HSK 3.0 by the numbers, one source per count", othSpeaking: "Chinese Copilot: the HSK 3.0 speaking papers part by part",
    othVocab: "complete-hsk-vocabulary: HSK 2.0 and 3.0 word lists as JSON (GitHub)", othLists: "HSK-3.0: characters, words and grammar lists with Anki decks (GitHub)",
    othSyllabusPdf: "The official HSK syllabus of November 2025 as one PDF (406 pages, in Chinese; a copy kept by CLI)",
    limits: "Numbers and dates were read on 12 December 2026 and can change: the exam board's own pages decide. The links open other sites, which need a connection; Nadaku itself works offline.",
  },
  id: {
    title: "Silabus dan sumber", jump: "Silabus + sumber",
    lead: "Apa yang diminta tiap tingkat HSK 3.0, seberapa banyak yang sudah ada di Nadaku, dan di mana mendapat silabus, simulasi tambahan dan contoh soal resmi. PDF, simulasi dan kursus situs lain ditautkan, tidak disalin; daftar silabusnya sendiri (kata, aksara, butir tata bahasa, topik) ada di dalam Nadaku.",
    back: "Ujian", level: "Tingkat",
    exam: "Ujian dalam angka", part: "Bagian", items: "soal", L: "Mendengar", R: "Membaca", W: "Menulis", T: "Menerjemahkan", S: "Lisan",
    total: "Total", minutes: "sekitar {n} menit", score: "Nilai penuh {score}, lulus {pass}.",
    scoreHigh: "Satu soal untuk tiga tingkat: nilainya menentukan hasilnya tingkat 7, 8 atau 9.",
    examNote: "Jumlah soal dan menit sesuai sampul contoh soal resmi; tingkat 1 sampai 6 menghitung 5 menit untuk data diri.",
    highNote: "Sampul contoh soal HSK 7–9 menghitung 91 soal dalam sekitar 200 menit. Halaman tingkat berbahasa Inggris di chinesetest.cn dan simulasi chinesemocktest.com menghitung 98 soal (47 di membaca) dalam sekitar 210 menit.",
    speakNone: "Lisan: tidak ada ujian lisan di tingkat ini.",
    speak: "Lisan: soal terpisah, HSK口语（{n}级）, {items} soal dalam sekitar {minutes} menit. 100 poin, lulus 60 (cnhsk.org). Pada ujian percobaan 20 September 2026 ujian ini wajib didaftarkan bersama ujian tertulis.",
    speakHigh: "Lisan: di dalam soal yang sama, 5 soal dalam sekitar 20 menit (应用读说, tiga pertanyaan tentang yang didengar, 观点表达).",
    speakMock: "Simulasi lisan", speakCourse: "Kursus lisan", toMock: "Simulasi ujian tingkat ini",
    syllabus: "Silabus dalam angka", newAt: "Baru di tingkat ini", upTo: "Sampai tingkat ini",
    words: "kata", chars: "aksara untuk dikenali", write: "di antaranya, juga untuk ditulis tangan", grammar: "butir tata bahasa", topics: "topik", tasks: "tugas",
    syllabusNote: "Dihitung dari silabus per tingkat yang disusun chinesemocktest.com (edisi 2026); jumlah aksaranya sudah dibandingkan dengan silabus resmi HSK November 2025. Kata yang terdaftar dua kali dengan dua arti dihitung dua kali. HSK 1 dan 2 memakai satu daftar tulis tangan berisi 100 aksara.",
    areas: "Bidang topik", groups: "Tata bahasa per kategori",
    grammar6: "50 butir tata bahasa HSK 6", grammar6Sub: "Butir dan kategorinya sesuai silabus. Penjelasan singkatnya dari Nadaku sendiri; contohnya ada di PDF silabus.",
    cover: "Nadaku dan daftar kata", coverLine: "{have} dari {all} kata tingkat ini ada di dek Nadaku ({pct}%).",
    coverAll: "Semua kata tingkat ini ada di dek Nadaku.",
    missing: "Kata silabus yang belum ada di Nadaku ({n})",
    missingNote: "Kata dan pinyin seperti tercetak di silabus. Kata-kata ini tidak ada di dek, kuis atau contoh Nadaku; kartu kata silabus dan daftar silabus di bawah memuat semuanya beserta artinya.",
    coverHigh: "Dek Nadaku berhenti di HSK 6. HSK 7–9 menambah {n} kata; Nadaku punya satu simulasi HSK 7–9, tanpa dek kata. Daftar silabus memuat semuanya; hanya kata yang juga ada di dek yang punya arti.",
    toCards: "Kartu kata HSK {n}", toSyllabus: "Lihat silabus HSK {n}",
    pdfs: "{n} PDF dari chinesemocktest.com", pdfsSub: "Semua yang ada di halaman PDF situs itu, untuk semua tingkat. Gratis; berkasnya dibuka di situs itu.",
    pdfsSyllabus: "Silabus: kosakata, aksara, topik, tugas, tata bahasa", pdfsMock: "Simulasi untuk dicetak", pdfsWorkbook: "Buku latihan kursus",
    pdfSyllabus: "HSK {n}: {words} kata, {chars} aksara, {grammar} butir tata bahasa", pdfMock: "HSK {n}: {pages} halaman",
    pdfWorkbook: "HSK {n}: {lessons} pelajaran, {questions} soal, {pages} halaman", pdfsOnline: "Kursus yang sama secara daring:",
    mock: "chinesemocktest.com", mockSub: "Situs independen, bukan badan penyelenggara ujian. Gratis, PDF-nya tanpa perlu masuk akun. Simulasinya ditulis situs itu dalam format baru; bukan soal ujian lama.",
    mSyllabus: "Silabus HSK {n} (PDF): kosakata, aksara, topik, tugas, tata bahasa",
    mPaper: "Simulasi HSK {n} untuk dicetak (PDF, {pages} halaman)",
    mOnline: "Simulasi daring HSK {n}: {exams} ujian berisi {questions} soal",
    mList: "Semua simulasi (65 ujian, 4.870 soal)",
    mVocab: "Daftar kata HSK {n} di web", mFlash: "Kartu kata HSK {n}",
    mWorkbook: "Buku latihan kursus HSK {n} (PDF)", mWorkbookAb: "Buku latihan kursus HSK {n}, jilid {v} (PDF)",
    mAllPdf: "Semua PDF: buku latihan, daftar kata, silabus, simulasi", mCourses: "Kursus", mReading: "Bacaan berjenjang",
    mPodcast: "Podcast HSK 10 menit (Apple Podcasts)",
    dates: "Tanggal ujian", datesMain: "HSK 1 sampai 6 dan lisan, 2026", datesHigh: "HSK 7–9, 2026",
    datesNext: "Berikutnya: {date}.", datesPast: "Semua tanggal 2026 sudah lewat. Kalender 2027 ada di chinesetest.cn.",
    datesLaunch: "{date} adalah ujian pertama dalam format HSK 3.0 di seluruh dunia, menurut pengumuman peluncuran di chinesetest.cn. Tanyakan ke pusat ujianmu format mana yang dipakai.",
    datesSource: "Kalender 2026 dari CTI", datesMock: "Kalender yang sama dengan batas pendaftaran",
    official: "Sumber resmi", sample: "Contoh soal resmi HSK {n}",
    offCti: "chinesetest.cn: halaman tingkat dan pendaftaran dari penyelenggara", offNotice: "chinesetest.cn: pengumuman (ujian percobaan, peluncuran)",
    offDemo: "Coba ujian komputer HSK 3.0 (demo resmi)", offZip: "Contoh soal resmi HSK 3.0, semua tingkat (ZIP, sekitar 395 MB)",
    offDownload: "Pusat sumber CTI: silabus dan contoh soal", offCnhsk: "cnhsk.org: bagian, nilai dan batas lulus per tingkat",
    offStandard: "Standar Tingkat Kemahiran Bahasa Mandarin GF 0025-2021 (PDF, Kementerian Pendidikan)",
    other: "Situs lain",
    othHskmock: "HSK Mock: soal ujian lama secara daring; menyebut dirinya dibuat bersama penyelenggara (soal HSK 2.0)",
    othGroningen: "Institut Konfusius Groningen: contoh soal semua tingkat",
    othNumbers: "Chinese Copilot: HSK 3.0 dalam angka, satu sumber per angka", othSpeaking: "Chinese Copilot: soal lisan HSK 3.0 bagian demi bagian",
    othVocab: "complete-hsk-vocabulary: daftar kata HSK 2.0 dan 3.0 dalam JSON (GitHub)", othLists: "HSK-3.0: daftar aksara, kata dan tata bahasa dengan dek Anki (GitHub)",
    othSyllabusPdf: "Silabus resmi HSK November 2025 dalam satu PDF (406 halaman, bahasa Mandarin; salinan yang disimpan CLI)",
    limits: "Angka dan tanggal dibaca pada 12 Desember 2026 dan bisa berubah: halaman penyelenggara yang menentukan. Tautan membuka situs lain yang butuh koneksi; Nadaku sendiri tetap bisa dipakai luring.",
  },
};

function resLang() {
  return state.lang === "id" ? "id" : "en";
}

function rt(key, fill = {}) {
  let value = RES_TEXT[resLang()][key] ?? RES_TEXT.en[key] ?? key;
  for (const [name, replacement] of Object.entries(fill)) {
    value = value.split(`{${name}}`).join(replacement);
  }
  return value;
}

function resLevelName(key) {
  return key === "7-9" ? "7–9" : key;
}

// The level in the addresses of the site's web pages: /syllabus/HSK7_9 (its PDFs are named new-hsk7-9-…).
function resSiteLevel(key) {
  return key === "7-9" ? "7_9" : key;
}

// The level of the page: the one in the address, else the level of the Exam page, else the learner's level.
function resLevelKey(arg) {
  if (RES_LEVELS.includes(arg)) {
    return arg;
  }
  const level = Number(state.examLevel || state.level) || 1;
  return level >= 7 ? "7-9" : String(Math.min(6, Math.max(1, level)));
}

function resNumber(n) {
  return Number(n).toLocaleString(resLang() === "id" ? "id-ID" : "en-GB");
}

function resDate(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(resLang() === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function resLink(href, label) {
  return `<li><a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a></li>`;
}

// Every outside address the page can show, for the checks.
function resAllLinks() {
  const links = [...RES_LINKS.official, ...RES_LINKS.other].map(([href]) => href);
  links.push(RES_DATES.source, `${RES_SITE}/schedule-2026`, `${RES_SITE}/exam/list`, `${RES_SITE}/resources`, `${RES_SITE}/course/list`, `${RES_SITE}/reading`,
    "https://podcasts.apple.com/us/podcast/10-minute-hsk-chinese-podcast/id6799639522");
  for (const key of RES_LEVELS) {
    links.push(...resMockLinks(key).map(([href]) => href));
  }
  links.push(...resPdfLinks().map(([href]) => href), ...Object.keys(RES_WORKBOOKS).map((level) => resCourseLink(level)));
  return [...new Set(links)];
}

// The links of chinesemocktest.com for one level: [address, label].
function resMockLinks(key) {
  const n = resLevelName(key);
  const mock = RES_MOCK[key];
  const links = [
    [`${RES_SITE}/public/pdf/new-hsk${key}-syllabus.pdf`, rt("mSyllabus", { n })],
    [`${RES_SITE}/public/pdf/new-hsk${key}-test1.pdf`, rt("mPaper", { n, pages: mock.pages })],
    [`${RES_SITE}/exam/new-hsk/hsk${key}/1/`, rt("mOnline", { n, exams: mock.exams, questions: mock.questions })],
    [`${RES_SITE}/syllabus/HSK${resSiteLevel(key)}`, rt("mVocab", { n })],
    [`${RES_SITE}/flashcards/HSK${resSiteLevel(key)}`, rt("mFlash", { n })],
  ];
  const books = RES_WORKBOOKS[key] || [];
  books.forEach((name, index) => {
    links.push([`${RES_SITE}/public/pdf/${name}.pdf`, books.length > 1 ? rt("mWorkbookAb", { n, v: "AB"[index] }) : rt("mWorkbook", { n })]);
  });
  return links;
}

function resName(zh) {
  const names = SYLLABUS.names[zh];
  return names ? names[resLang() === "id" ? 0 : 1] : "";
}

function resExamHtml(key) {
  const exam = RES_EXAM[key];
  const n = resLevelName(key);
  const hskk = typeof HSKK_META !== "undefined" ? HSKK_META[`h${key}`] : null;
  const speaking = key === "7-9" ? rt("speakHigh")
    : hskk ? rt("speak", { n: "一二三四五六"[Number(key) - 1], items: hskk.items, minutes: hskk.minutes }) : rt("speakNone");
  const examLevel = key === "7-9" ? 7 : Number(key);
  return `<section class="card res-exam">
    <h2 class="h3">${rt("exam")}</h2>
    <table class="paper-table">
      <thead><tr><th>${rt("part")}</th><th class="num">${rt("items")}</th></tr></thead>
      <tbody>${exam.parts.map(([id, count]) => `<tr><td>${rt(id)}</td><td class="num">${count}</td></tr>`).join("")}</tbody>
      <tfoot><tr><td>${rt("total")} · ${rt("minutes", { n: exam.minutes })}</td><td class="num" id="res-items">${exam.items}</td></tr></tfoot>
    </table>
    <p class="small tight">${exam.score ? rt("score", { score: exam.score, pass: exam.pass }) : rt("scoreHigh")}</p>
    <p class="small tight" id="res-speaking">${speaking}</p>
    <p class="small muted tight">${key === "7-9" ? rt("highNote") : rt("examNote")}</p>
    <div class="row res-actions">
      <a class="btn ghost small" id="res-to-mock" href="#exam" data-res-exam="${examLevel}">${rt("toMock")}</a>
      ${hskk ? `<a class="btn ghost small" id="res-to-speak" href="#exam/hskk-h${key}">${rt("speakMock")}</a>
      <a class="btn ghost small" id="res-to-course" href="#exam/hskk-course/h${key}">${rt("speakCourse")}</a>` : ""}
    </div>
  </section>`;
}

function resSyllabusHtml(key) {
  const data = SYLLABUS.levels[key];
  const upTo = RES_LEVELS.slice(0, RES_LEVELS.indexOf(key) + 1).map((id) => SYLLABUS.levels[id]);
  const sum = (field) => upTo.reduce((total, level) => total + level[field], 0);
  const rows = ["words", "chars", "write", "grammar", "topics", "tasks"];
  return `<section class="card res-syllabus">
    <h2 class="h3">${rt("syllabus")}</h2>
    <table class="paper-table">
      <thead><tr><th></th><th class="num">${rt("newAt")}</th><th class="num">${rt("upTo")}</th></tr></thead>
      <tbody>${rows.map((field) => `<tr><td>${rt(field)}</td><td class="num" data-res-new="${field}">${resNumber(data[field])}</td><td class="num">${resNumber(sum(field))}</td></tr>`).join("")}</tbody>
    </table>
    <p class="small muted tight">${rt("syllabusNote")}</p>
    <details class="c3-answer res-areas">
      <summary>${rt("areas")} (${data.areas.length})</summary>
      <ul class="guide-list small">${data.areas.map(([first, seconds]) => `<li><b lang="zh-CN">${esc(first)}</b> ${esc(resName(first))}
        <span class="block muted">${seconds.map((name) => `<span lang="zh-CN">${esc(name)}</span> ${esc(resName(name))}`).join(" · ")}</span></li>`).join("")}</ul>
    </details>
    <details class="c3-answer res-groups">
      <summary>${rt("groups")} (${data.grammar})</summary>
      <ul class="guide-list small">${data.groups.map(([name, count]) => `<li><span lang="zh-CN">${esc(name)}</span> ${esc(resName(name))}: <b>${count}</b></li>`).join("")}</ul>
    </details>
    ${key === "6" ? `<details class="c3-answer res-grammar6" open>
      <summary>${rt("grammar6")}</summary>
      <p class="small muted tight">${rt("grammar6Sub")}</p>
      <ol class="guide-list small">${SYLLABUS.grammar6.map(([group, points, en, id]) => `<li><b lang="zh-CN">${esc(points)}</b>
        <span class="pill tiny" lang="zh-CN">${esc(group)}</span><span class="block">${typeof hskkCourseRich === "function" ? hskkCourseRich(resLang() === "id" ? id : en) : esc(resLang() === "id" ? id : en)}</span></li>`).join("")}</ol>
    </details>` : ""}
  </section>`;
}

function resCoverHtml(key) {
  const data = SYLLABUS.levels[key];
  if (key === "7-9") {
    return `<section class="card res-cover"><h2 class="h3">${rt("cover")}</h2><p class="small">${rt("coverHigh", { n: resNumber(data.words) })}</p>${resListActions(key)}</section>`;
  }
  const pct = Math.floor((data.have / data.unique) * 100);
  return `<section class="card res-cover">
    <h2 class="h3">${rt("cover")}</h2>
    <p class="small" id="res-cover-line">${data.missing.length ? rt("coverLine", { have: resNumber(data.have), all: resNumber(data.unique), pct }) : rt("coverAll")}</p>
    <div class="res-bar" role="img" aria-label="${pct}%"><span style="width:${pct}%"></span></div>
    ${data.missing.length ? `<details class="c3-answer res-missing">
      <summary>${rt("missing", { n: resNumber(data.missing.length) })}</summary>
      <p class="small muted tight">${rt("missingNote")}</p>
      <ul class="res-words">${data.missing.map(([word, pinyin]) => `<li><span lang="zh-CN">${esc(word)}</span> <span class="muted">${esc(pinyin)}</span></li>`).join("")}</ul>
    </details>` : ""}
    ${resListActions(key)}
  </section>`;
}

// The ways into the lists of a level: the syllabus browser and the syllabus flashcards.
function resListActions(key) {
  const n = resLevelName(key);
  return `<div class="row res-actions">
    <a class="btn small" id="res-to-cards" href="#exam/cards/${key}">${rt("toCards", { n })}</a>
    <a class="btn ghost small" id="res-to-syllabus" href="#exam/syllabus/${key}">${rt("toSyllabus", { n })}</a>
  </div>`;
}

// The 19 PDFs of the site's PDF page: [address, label, kind].
function resPdfLinks() {
  const links = [];
  for (const key of RES_LEVELS) {
    const data = SYLLABUS.levels[key];
    links.push([`${RES_SITE}/public/pdf/new-hsk${key}-syllabus.pdf`,
      rt("pdfSyllabus", { n: resLevelName(key), words: resNumber(data.words), chars: resNumber(data.chars), grammar: resNumber(data.grammar) }), "syllabus"]);
  }
  for (const key of RES_LEVELS) {
    links.push([`${RES_SITE}/public/pdf/new-hsk${key}-test1.pdf`, rt("pdfMock", { n: resLevelName(key), pages: RES_MOCK[key].pages }), "mock"]);
  }
  for (const [file, level, volume, lessons, questions, pages] of RES_WORKBOOK_INFO) {
    links.push([`${RES_SITE}/public/pdf/${file}.pdf`, rt("pdfWorkbook", { n: `${level}${volume}`, lessons, questions: resNumber(questions), pages }), "workbook"]);
  }
  return links;
}

function resCourseLink(level) {
  return `${RES_SITE}/course/list#hsk-course-list-hsk${level}-title`;
}

function resPdfsHtml() {
  const links = resPdfLinks();
  const group = (kind) => links.filter(([, , is]) => is === kind);
  const list = (kind) => `<ul class="papers-list" data-res-pdfs="${kind}">${group(kind).map(([href, label]) => resLink(href, label)).join("")}</ul>`;
  return `<section class="card res-pdfs">
    <h2 class="h3">${rt("pdfs", { n: links.length })}</h2>
    <p class="small muted tight">${rt("pdfsSub")}</p>
    <details class="c3-answer"><summary>${rt("pdfsSyllabus")} (${group("syllabus").length})</summary>${list("syllabus")}</details>
    <details class="c3-answer"><summary>${rt("pdfsMock")} (${group("mock").length})</summary>${list("mock")}</details>
    <details class="c3-answer"><summary>${rt("pdfsWorkbook")} (${group("workbook").length})</summary>${list("workbook")}
      <p class="small tight">${rt("pdfsOnline")} ${Object.keys(RES_WORKBOOKS).map((level) => `<a href="${resCourseLink(level)}" target="_blank" rel="noopener noreferrer">HSK ${level}</a>`).join(" · ")}</p>
    </details>
  </section>`;
}

function resMockHtml(key) {
  return `<section class="card res-mock">
    <h2 class="h3">${rt("mock")}</h2>
    <p class="small muted tight">${rt("mockSub")}</p>
    <ul class="papers-list" id="res-mock-links">
      ${resMockLinks(key).map(([href, label]) => resLink(href, label)).join("")}
      ${resLink(`${RES_SITE}/exam/list`, rt("mList"))}
      ${resLink(`${RES_SITE}/resources`, rt("mAllPdf"))}
      ${resLink(`${RES_SITE}/course/list`, rt("mCourses"))}
      ${resLink(`${RES_SITE}/reading`, rt("mReading"))}
      ${resLink("https://podcasts.apple.com/us/podcast/10-minute-hsk-chinese-podcast/id6799639522", rt("mPodcast"))}
    </ul>
  </section>`;
}

// The dates of one calendar; the next one that has not passed is marked.
function resDatesHtml(key, now = Date.now()) {
  const high = key === "7-9";
  const list = high ? RES_DATES.high : RES_DATES.main;
  const next = list.find((iso) => new Date(`${iso}T23:59:59`).getTime() >= now);
  return `<section class="card res-dates">
    <h2 class="h3">${rt("dates")}</h2>
    <p class="small tight"><b>${rt(high ? "datesHigh" : "datesMain")}</b></p>
    <ul class="res-date-list">${list.map((iso) => `<li class="${iso === next ? "next" : new Date(`${iso}T23:59:59`).getTime() < now ? "past" : ""}">${resDate(iso)}</li>`).join("")}</ul>
    <p class="small" id="res-next">${next ? rt("datesNext", { date: resDate(next) }) : rt("datesPast")}</p>
    <p class="small muted tight">${rt("datesLaunch", { date: resDate(RES_DATES.launch) })}</p>
    <ul class="papers-list">${resLink(RES_DATES.source, rt("datesSource"))}${resLink(`${RES_SITE}/schedule-2026`, rt("datesMock"))}</ul>
  </section>`;
}

function resOfficialHtml(key) {
  const drive = typeof H3_DRIVE !== "undefined" && key !== "7-9" ? H3_DRIVE[Number(key)] : null;
  const files = drive ? [["paper", "papersH3Paper"], ["audio", "papersH3Audio"], ["key", "papersH3Key"], ["oralPaper", "papersH3OralPaper"], ["oralAudio", "papersH3OralAudio"]]
    .filter(([file]) => drive[file]).map(([file, label]) => resLink(driveFile(drive[file]), et(label).replace("{n}", key))).join("") : "";
  return `<section class="card res-official">
    <h2 class="h3">${rt("official")}</h2>
    <ul class="papers-list">${files}${RES_LINKS.official.map(([href, label]) => resLink(href, rt(label))).join("")}</ul>
  </section>
  <section class="card res-other">
    <h2 class="h3">${rt("other")}</h2>
    <ul class="papers-list">${RES_LINKS.other.map(([href, label]) => resLink(href, rt(label))).join("")}</ul>
  </section>`;
}

function renderExamResources(arg) {
  document.body.classList.remove("exam-focus", "hskk-on");
  const key = resLevelKey(arg);
  view.innerHTML = `
    <a class="back-link" href="#exam">${icon("back", 16)} ${rt("back")}</a>
    <h1>${rt("title")}</h1>
    <p class="muted lead">${rt("lead")}</p>
    <div class="seg res-levels" role="radiogroup" aria-label="${rt("level")}">
      ${RES_LEVELS.map((id) => `<button class="seg-btn ${id === key ? "on" : ""}" role="radio" aria-checked="${id === key}" data-res-level="${id}">HSK ${resLevelName(id)}</button>`).join("")}
    </div>
    ${resExamHtml(key)}
    ${resSyllabusHtml(key)}
    ${resCoverHtml(key)}
    ${resMockHtml(key)}
    ${resPdfsHtml()}
    ${resDatesHtml(key)}
    ${resOfficialHtml(key)}
    <p class="small muted res-limits">${rt("limits")}</p>`;
  bind("[data-res-level]", (el) => {
    location.hash = `#exam/resources/${el.dataset.resLevel}`;
  });
  // "Mock exam of this level" opens the Exam page on that level.
  bind("[data-res-exam]", (el) => {
    state.examLevel = Number(el.dataset.resExam);
    state.examFormat = "3";
    saveState();
  });
}
