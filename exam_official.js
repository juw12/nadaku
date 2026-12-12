// Nadaku "Official sample papers" (#exam/official): the official HSK 3.0 sample papers of CTI, done inside the app.
// The papers and their audio are (c) Chinese Testing International, so they are not part of Nadaku. The learner
// downloads CTI's own package (HSK3.0.zip, 395 MB) and picks it here once; the PDF and MP3 files are then kept on
// this device only (IndexedDB), never uploaded and never synced. What this file does hold: the layout of each answer
// sheet and the answers of CTI's own answer keys, read from the package on 2026-12-12.
// Loaded on demand by exam_ui.js.

// The answer sheets, from the cover page and the answer key of each sample paper. `parts`: [section, first question,
// last question, what it asks for]: the letters to choose from, "judge" (√ × 〇), "char" (one character, checked),
// "sentence" and "short" (checked when equal to the reference, else the learner decides), "essay" (not counted).
// `key`: one letter per question (Y N O for √ × 〇, "." where the key gives words); `text`: the reference answers.
// `total` and `minutes` are the minutes printed on the cover. CTI's HSK 2 key numbers its writing answers 54 to 63;
// the paper numbers those questions 51 to 60, which is what is used here.
const OFFICIAL_SHEETS = {
  "1": {
    items: 40, total: 40, fill: 3, minutes: {listening: 12, reading: 20},
    parts: [["listening", 1, 5, "ABC"], ["listening", 6, 10, "ABC"], ["listening", 11, 15, "ABCDEF"], ["listening", 16, 20, "ABC"], ["reading", 21, 25, "ABCDEF"], ["reading", 26, 30, "ABCDEF"], ["reading", 31, 35, "ABCDEF"], ["reading", 36, 40, "ABC"]],
    key: "CABACCAABCEFBDAABCACFADBCDECBAFABCEBBCCA",
    text: {},
  },
  "2": {
    items: 60, total: 60, fill: 3, minutes: {listening: 17, reading: 25, writing: 10},
    parts: [["listening", 1, 5, "ABC"], ["listening", 6, 10, "ABCDEF"], ["listening", 11, 15, "ABCDE"], ["listening", 16, 25, "ABC"], ["reading", 26, 30, "ABCDEF"], ["reading", 31, 35, "ABCDEF"], ["reading", 36, 40, "ABCDEF"], ["reading", 41, 45, "ABCDE"], ["reading", 46, 50, "ABC"], ["writing", 51, 55, "ABCDEF"], ["writing", 56, 60, "char"]],
    key: "BBCACEACBFCDBEAACCABCACACBEACFCADBFDBAFCCDEABCABBCBDCAF",
    text: {"56": "的", "57": "可", "58": "好", "59": "学", "60": "洗"},
  },
  "3": {
    items: 70, total: 83, fill: 5, minutes: {listening: 23, reading: 30, writing: 20},
    parts: [["listening", 1, 5, "ABCDEF"], ["listening", 6, 10, "ABCDE"], ["listening", 11, 20, "ABC"], ["listening", 21, 30, "ABC"], ["reading", 31, 35, "ABCDEF"], ["reading", 36, 40, "ABCDE"], ["reading", 41, 45, "ABCDEF"], ["reading", 46, 50, "ABCDEF"], ["reading", 51, 60, "ABC"], ["writing", 61, 65, "char"], ["writing", 66, 70, "sentence"]],
    key: "BCAEFBAECDBABCABBCBACCAACCAACBAFBCDEACDBDBCAFFAEBCCBBCACABBA",
    text: {"61": "方", "62": "该", "63": "毛", "64": "成", "65": "法", "66": "姐姐羽毛球打得很好。", "67": "我已经饱了，不吃了。", "68": "我周末常常去爬山。", "69": "他们两个今天结婚了。", "70": "根据地图，我们应该向那边走。"},
  },
  "4": {
    items: 70, total: 85, fill: 5, minutes: {listening: 20, reading: 30, writing: 25},
    parts: [["listening", 1, 14, "ABCD"], ["listening", 15, 32, "ABCD"], ["reading", 33, 37, "ABCDEF"], ["reading", 38, 42, "ABCDEF"], ["reading", 43, 57, "ABCD"], ["reading", 58, 60, "ABC"], ["reading", 61, 64, "ABCD"], ["writing", 65, 69, "sentence"], ["writing", 70, 70, "essay"]],
    key: "ABBDCCACDACACACBAADACDAAACBABBDBBCADEFDAEBCDCBDCCAABDBDDBCABBADC",
    text: {"65": "您好，请问能用信用卡结账吗？", "66": "他画了一幅美丽的风景画。", "67": "小张，去把这些文件复印一下。", "68": "我的妹妹是一个活泼可爱的小姑娘。", "69": "她今天要拍工作照，所以穿得很正式。"},
  },
  "5": {
    items: 72, total: 110, fill: 5, minutes: {listening: 25, reading: 35, writing: 40},
    parts: [["listening", 1, 19, "ABCD"], ["listening", 20, 35, "ABCD"], ["reading", 36, 45, "ABCD"], ["reading", 46, 50, "ABCDE"], ["reading", 51, 55, "ABCDE"], ["reading", 56, 70, "ABCD"], ["writing", 71, 72, "essay"]],
    key: "BDABCBCADCBBACDCADBCACCBADDCDBDCAABBACCBDCBDACBEDACAEDBABBADACADDCCDDB",
    text: {},
  },
  "6": {
    items: 82, total: 125, fill: 5, minutes: {listening: 30, reading: 40, writing: 45},
    parts: [["listening", 1, 8, "ABCD"], ["listening", 9, 28, "ABCD"], ["listening", 29, 40, "ABCD"], ["reading", 41, 50, "ABCD"], ["reading", 51, 55, "ABCDEF"], ["reading", 56, 60, "ABCDEF"], ["reading", 61, 80, "ABCD"], ["writing", 81, 82, "essay"]],
    key: "DBABADCDADACACCCACBCCDDCABADDCCCBBDBAADBBCDBCBABCDBFECDFADBEABDDABCBBCACABDDCDAA",
    text: {},
  },
  "7-9": {
    items: 91, total: 200, fill: 0, minutes: {listening: 33, reading: 50, writing: 55, translation: 42, speaking: 20},
    parts: [["listening", 1, 10, "judge"], ["listening", 11, 22, "ABCD"], ["listening", 23, 40, "ABCD"], ["reading", 41, 61, "ABCD"], ["reading", 62, 66, "ABCDEFG"], ["reading", 67, 80, "short"], ["writing", 81, 82, "essay"], ["translation", 83, 84, "essay"]],
    key: "NYOYNYOYNNADB.A.AB.BCBCD.BDABCDCA.CB.BCAADCBDBACBCDAADCADDCDCDAFGC",
    text: {"14": "激光", "16": "缺陷", "19": "三辆卡车", "25": "相当稳固", "34": "好奇心和想象力", "37": "传承", "67": "黄河中下游/中原地区", "68": "语言和风俗", "69": "客家人聚族而居的原因", "70": "圆形土楼的结构与功能", "71": "防卫性极强", "72": "仓库", "73": "不小于0.9米", "74": "棉绒短", "75": "盐业", "76": "出棉率高", "77": "众多商人聚集", "78": "44个月", "79": "中国纺织高等教育", "80": "对联"},
  },
};

// The speaking samples of HSK 3 to 6 (their cover pages): [task, how many, seconds each] or [task, how many, minutes to prepare, minutes to speak].
const OFFICIAL_SPEAKING = {
  "3": { items: 15, total: 15, prep: 6, parts: [["repeat", 8, 10], ["picture", 5, 15], ["answer", 2, 3, 1.5]] },
  "4": { items: 5, total: 20, prep: 10, parts: [["retell", 2, 40], ["story", 1, 3, 2], ["answer", 2, 3.5, 2]] },
  "5": { items: 5, total: 23, prep: 10, parts: [["retell", 2, 90], ["story", 1, 3, 2], ["answer", 2, 3.5, 2.5]] },
  "6": { items: 5, total: 23, prep: 10, parts: [["retell", 2, 90], ["story", 1, 3, 2], ["answer", 2, 3.5, 2.5]] },
};

const OFF_LEVELS = ["1", "2", "3", "4", "5", "6", "7-9"];
const OFF_KINDS = ["paper", "audio", "key", "speakPaper", "speakAudio", "oralAudio"];
const OFF_RUNS_MAX = 12;
// The page as wide as its frame. Edge and WebView2 (the Windows app) follow this; with "view=FitH" they push the page
// to the right and cut it off. A viewer that does not know the word keeps its own fit.
const OFF_PDF_FIT = "#zoom=page-width";
const OFF_JUDGE = [["Y", "√"], ["N", "×"], ["O", "〇"]];

const OFF_TEXT = {
  en: {
    title: "Official sample papers", back: "Exam", backList: "Official sample papers",
    lead: "The official HSK 3.0 sample papers, done here: the real paper, the real audio, an answer sheet, a clock, and your answers checked against the official key.",
    loading: "Loading…",
    files: "The files", none: "No files on this device yet.",
    have: "{n} files on this device ({mb} MB).",
    step1: "Download HSK3.0.zip from the official site (395 MB, all levels).",
    step2: "Choose that file here. Nadaku takes the papers and the audio out of it.",
    step3: "Start a paper below.",
    download: "Download HSK3.0.zip", choose: "Choose the file", remove: "Remove the files", removeSure: "Remove: sure?",
    loose: "Single PDF and MP3 files of one level work too. Their names must keep the level, as in “HSK（六级）样卷.pdf”.",
    device: "The files stay on this device. They are not uploaded and not synced: load them once on each device. Your answers and results do sync with your account.",
    reading: "Reading {name}…", saving: "Saving file {done} of {total}: {name}",
    saved: "Saved {n} files.", removed: "The files are removed from this device.",
    errNone: "No sample paper was found in that file. Choose HSK3.0.zip, or PDF and MP3 files with the level in their names.",
    errZip: "That file could not be read as a ZIP file. Download it again, then choose it here.",
    errInflate: "This browser cannot open ZIP files. Unzip the file, then choose the PDF and MP3 files of your level.",
    errRoom: "The files could not be saved. This device may have too little free space.",
    errStore: "This browser does not let Nadaku keep files. The answer sheets still work with your own copy of the paper.",
    ready: "paper and audio on this device", partly: "some files on this device", missing: "not on this device",
    cover: "{items} questions · about {total} minutes", min: "{n} min",
    start: "Start the paper", cont: "Continue ({n} of {total} answered)", last: "Last result: {right} of {total} ({pct}%)",
    speak: "Speaking sample", keyPdf: "Answer key (PDF)",
    source: "Source: the HSK 3.0 sample package of Chinese Testing International (CTI). The papers belong to CTI; Nadaku does not hold or share them.",
    paperTitle: "HSK {n} · official sample paper", resultTitle: "HSK {n} · result", speakTitle: "HSK {n} · official speaking sample", fileTitle: "HSK {n} · {what}",
    kindPaper: "Paper", kindKey: "Answer key", kindSpeakPaper: "Speaking paper",
    noPaper: "The paper is not on this device.", noPaperHow: "Load HSK3.0.zip on the page before this one. The answer sheet also works with your own copy of the paper, printed or in another window.",
    load: "Load the files", drivePaper: "Open the paper (Google Drive)", driveAudio: "Open the audio (Google Drive)",
    outside: "This browser shows PDF files outside the page.", open: "Open the PDF", save: "Save a copy",
    greyPaper: "Paper still grey after a few seconds?", freshFrame: "Load it again",
    audio: "Listening audio", noAudio: "The audio is not on this device.",
    oral: "Speaking part: questions 85 to 91", oralLead: "These questions are spoken. Play the audio and answer in the pauses. Nadaku does not score them.",
    clockIdle: "The clock is not running. Start it at the section you begin.", clockStart: "Start the clock", clockStop: "Stop",
    clockLeft: "{section}: {time} left", clockOver: "{section}: time is up, {time} over",
    listening: "Listening", reading_: "Reading", writing: "Writing", translation: "Translation", speaking: "Speaking",
    part: "Part {n}", range: "{from} to {to}", question: "Question {n}",
    doLetters: "choose one", doJudge: "√ true, × false, 〇 not said", doChar: "write one character", doSentence: "write the sentence",
    doShort: "write a short answer", doEssay: "write here or on paper; it is not scored",
    chars: "{n} characters",
    count: "{n} of {total} answered", finish: "Finish and check", sure: "Check now? You cannot change the answers afterwards.",
    sureOpen: "{n} questions have no answer. Check now? You cannot change the answers afterwards.",
    yes: "Check now", no: "Keep going", clear: "Clear the sheet", clearSure: "Clear: sure?",
    score: "{right} of {total} right ({pct}%)", scoreNote: "Counted: every question with one fixed answer. Writing tasks are not counted.",
    pass: "The real exam is passed at 60% of the full score. The package gives no points per question, so this is the number right, not an official score.",
    when: "Done on {date}", used: "Time used", noTime: "The clock was not used.",
    bySection: "By section", wrong: "To go over", wrongNone: "Every counted answer is right.", yours: "you", key: "key", blank: "no answer",
    self: "Check these yourself", selfLead: "Compare your answer with the reference answer. Other wording can be right too.",
    ref: "Reference", countRight: "Count as right", counted: "Counted as right",
    essays: "Writing tasks", essaysLead: "Not scored here. Compare with the level's writing criteria, or ask a teacher.", essayNone: "Nothing written here.",
    again: "Do it again", earlier: "Earlier results", noRun: "There is no result for this level yet.",
    spAudio: "Speaking audio", spAudioLead: "The whole test with its pauses. Play it and answer in the pauses, as in the test room.",
    spCover: "{items} tasks · about {total} minutes, {prep} of them to prepare",
    spRepeat: "Listen and repeat", spRetell: "Listen and retell", spPicture: "Say what the picture shows", spStory: "Talk about the picture", spAnswer: "Answer the question",
    spTasks: "{n} tasks", spTask: "1 task", spEachSec: "{n} seconds each", spEachMin: "{n} minutes each", spPrep: "{prep} minutes to prepare, {speak} minutes to speak",
    rec: "Record yourself", recLead: "Start the recording, then play the audio. The recording stays on this page and is gone when you leave it.",
    recStart: "Start recording", recStop: "Stop recording", recFail: "The microphone could not be used. Allow it for this page, then try again.",
    practice: "Speaking practice in Nadaku",
  },
  id: {
    title: "Soal contoh resmi", back: "Ujian", backList: "Soal contoh resmi",
    lead: "Soal contoh resmi HSK 3.0, dikerjakan di sini: kertas soal asli, audio asli, lembar jawaban, jam, dan jawabanmu diperiksa dengan kunci resmi.",
    loading: "Memuat…",
    files: "Berkasnya", none: "Belum ada berkas di perangkat ini.",
    have: "{n} berkas di perangkat ini ({mb} MB).",
    step1: "Unduh HSK3.0.zip dari situs resmi (395 MB, semua tingkat).",
    step2: "Pilih berkas itu di sini. Nadaku mengambil kertas soal dan audionya.",
    step3: "Mulai satu kertas soal di bawah.",
    download: "Unduh HSK3.0.zip", choose: "Pilih berkas", remove: "Hapus berkasnya", removeSure: "Hapus: yakin?",
    loose: "Berkas PDF dan MP3 satu tingkat juga bisa. Namanya harus tetap memuat tingkatnya, seperti “HSK（六级）样卷.pdf”.",
    device: "Berkasnya tetap di perangkat ini. Tidak diunggah dan tidak disinkronkan: muat sekali di tiap perangkat. Jawaban dan hasilmu ikut tersinkron dengan akunmu.",
    reading: "Membaca {name}…", saving: "Menyimpan berkas {done} dari {total}: {name}",
    saved: "{n} berkas tersimpan.", removed: "Berkasnya sudah dihapus dari perangkat ini.",
    errNone: "Tidak ada soal contoh di berkas itu. Pilih HSK3.0.zip, atau berkas PDF dan MP3 yang namanya memuat tingkatnya.",
    errZip: "Berkas itu tidak terbaca sebagai ZIP. Unduh lagi, lalu pilih di sini.",
    errInflate: "Peramban ini tidak bisa membuka berkas ZIP. Ekstrak dulu, lalu pilih berkas PDF dan MP3 tingkatmu.",
    errRoom: "Berkasnya tidak bisa disimpan. Mungkin ruang kosong di perangkat ini kurang.",
    errStore: "Peramban ini tidak mengizinkan Nadaku menyimpan berkas. Lembar jawabannya tetap bisa dipakai dengan kertas soalmu sendiri.",
    ready: "kertas soal dan audio ada di perangkat ini", partly: "sebagian berkas ada di perangkat ini", missing: "belum ada di perangkat ini",
    cover: "{items} soal · sekitar {total} menit", min: "{n} mnt",
    start: "Mulai kertas soal", cont: "Lanjutkan ({n} dari {total} terjawab)", last: "Hasil terakhir: {right} dari {total} ({pct}%)",
    speak: "Contoh ujian lisan", keyPdf: "Kunci jawaban (PDF)",
    source: "Sumber: paket soal contoh HSK 3.0 dari Chinese Testing International (CTI). Soalnya milik CTI; Nadaku tidak menyimpan dan tidak membagikannya.",
    paperTitle: "HSK {n} · soal contoh resmi", resultTitle: "HSK {n} · hasil", speakTitle: "HSK {n} · contoh ujian lisan resmi", fileTitle: "HSK {n} · {what}",
    kindPaper: "Kertas soal", kindKey: "Kunci jawaban", kindSpeakPaper: "Kertas soal lisan",
    noPaper: "Kertas soalnya belum ada di perangkat ini.", noPaperHow: "Muat HSK3.0.zip di halaman sebelum ini. Lembar jawaban juga bisa dipakai dengan kertas soalmu sendiri, dicetak atau di jendela lain.",
    load: "Muat berkasnya", drivePaper: "Buka kertas soal (Google Drive)", driveAudio: "Buka audio (Google Drive)",
    outside: "Peramban ini menampilkan PDF di luar halaman.", open: "Buka PDF", save: "Simpan salinan",
    greyPaper: "Kertasnya masih abu-abu setelah beberapa detik?", freshFrame: "Muat lagi",
    audio: "Audio menyimak", noAudio: "Audionya belum ada di perangkat ini.",
    oral: "Bagian lisan: soal 85 sampai 91", oralLead: "Soal ini dijawab dengan berbicara. Putar audionya dan jawab di jedanya. Nadaku tidak menilainya.",
    clockIdle: "Jam belum berjalan. Jalankan di bagian yang kamu mulai.", clockStart: "Jalankan jam", clockStop: "Hentikan",
    clockLeft: "{section}: sisa {time}", clockOver: "{section}: waktu habis, lewat {time}",
    listening: "Menyimak", reading_: "Membaca", writing: "Menulis", translation: "Menerjemahkan", speaking: "Berbicara",
    part: "Bagian {n}", range: "{from} sampai {to}", question: "Soal {n}",
    doLetters: "pilih satu", doJudge: "√ benar, × salah, 〇 tidak disebut", doChar: "tulis satu aksara", doSentence: "tulis kalimatnya",
    doShort: "tulis jawaban singkat", doEssay: "tulis di sini atau di kertas; tidak dinilai",
    chars: "{n} aksara",
    count: "{n} dari {total} terjawab", finish: "Selesai dan periksa", sure: "Periksa sekarang? Sesudah itu jawaban tidak bisa diubah.",
    sureOpen: "{n} soal belum dijawab. Periksa sekarang? Sesudah itu jawaban tidak bisa diubah.",
    yes: "Periksa sekarang", no: "Lanjut mengerjakan", clear: "Kosongkan lembar", clearSure: "Kosongkan: yakin?",
    score: "{right} dari {total} benar ({pct}%)", scoreNote: "Yang dihitung: semua soal dengan satu jawaban pasti. Tugas menulis tidak dihitung.",
    pass: "Ujian aslinya lulus pada 60% dari nilai penuh. Paketnya tidak memberi nilai per soal, jadi ini jumlah yang benar, bukan nilai resmi.",
    when: "Dikerjakan pada {date}", used: "Waktu terpakai", noTime: "Jamnya tidak dipakai.",
    bySection: "Per bagian", wrong: "Yang perlu dilihat lagi", wrongNone: "Semua jawaban yang dihitung benar.", yours: "kamu", key: "kunci", blank: "kosong",
    self: "Periksa sendiri yang ini", selfLead: "Bandingkan jawabanmu dengan jawaban acuan. Susunan kata lain juga bisa benar.",
    ref: "Acuan", countRight: "Hitung benar", counted: "Dihitung benar",
    essays: "Tugas menulis", essaysLead: "Tidak dinilai di sini. Bandingkan dengan kriteria menulis tingkat ini, atau minta guru memeriksa.", essayNone: "Belum ada tulisan di sini.",
    again: "Kerjakan lagi", earlier: "Hasil sebelumnya", noRun: "Belum ada hasil untuk tingkat ini.",
    spAudio: "Audio ujian lisan", spAudioLead: "Seluruh ujian dengan jedanya. Putar dan jawab di jedanya, seperti di ruang ujian.",
    spCover: "{items} tugas · sekitar {total} menit, {prep} menit di antaranya untuk bersiap",
    spRepeat: "Dengar lalu ulangi", spRetell: "Dengar lalu ceritakan lagi", spPicture: "Katakan isi gambarnya", spStory: "Bercerita tentang gambar", spAnswer: "Jawab pertanyaan",
    spTasks: "{n} tugas", spTask: "1 tugas", spEachSec: "masing-masing {n} detik", spEachMin: "masing-masing {n} menit", spPrep: "{prep} menit bersiap, {speak} menit berbicara",
    rec: "Rekam dirimu", recLead: "Mulai merekam, lalu putar audionya. Rekaman hanya ada di halaman ini dan hilang kalau kamu keluar.",
    recStart: "Mulai merekam", recStop: "Berhenti merekam", recFail: "Mikrofon tidak bisa dipakai. Izinkan untuk halaman ini, lalu coba lagi.",
    practice: "Latihan berbicara di Nadaku",
  },
};

function offLang() {
  return state.lang === "id" ? "id" : "en";
}

function ot(key, fill = {}) {
  let value = OFF_TEXT[offLang()][key] ?? OFF_TEXT.en[key] ?? key;
  for (const [name, replacement] of Object.entries(fill)) {
    value = value.split(`{${name}}`).join(replacement);
  }
  return value;
}

function offLevelName(level) {
  return level === "7-9" ? "7–9" : level;
}

function offNumber(n) {
  return Number(n).toLocaleString(offLang() === "id" ? "id-ID" : "en-GB");
}

function offSectionName(section) {
  return ot(section === "reading" ? "reading_" : section);
}

// ---------- the files on this device (IndexedDB) ----------
let offDbName = "nadaku-official";
let offDbOpen = null;
let offFiles = null; // { "<level>/<kind>": { id, level, kind, name, size, blob } }, read once per visit
let offNotice = "";

function offDb() {
  if (!offDbOpen) {
    offDbOpen = new Promise((resolve, reject) => {
      const request = indexedDB.open(offDbName, 1);
      request.onupgradeneeded = () => request.result.createObjectStore("files", { keyPath: "id" });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error("blocked"));
    }).catch((error) => {
      offDbOpen = null;
      throw error;
    });
  }
  return offDbOpen;
}

function offStore(mode, work) {
  return offDb().then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction("files", mode);
    const request = work(tx.objectStore("files"));
    tx.oncomplete = () => resolve(request.result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  }));
}

async function offLoadFiles() {
  if (!offFiles) {
    try {
      const rows = await offStore("readonly", (store) => store.getAll());
      offFiles = Object.fromEntries(rows.map((row) => [row.id, row]));
    } catch (error) {
      offFiles = {};
      offFiles.failed = true;
    }
  }
  return offFiles;
}

function offFile(level, kind) {
  const row = offFiles && offFiles[`${level}/${kind}`];
  return row && row.blob ? row : null;
}

// One blob address per file, kept while the file is on the device. Edge and WebView2 (the Windows app) show every
// later PDF as an empty frame once the address of a paper is given back while its viewer is still on the page. So an
// address is only given back when its file is removed or replaced, and a few seconds later.
let offFileUrls = {};
const OFF_URL_GRACE = 5000;
// Blob addresses made on the page that is open (a recording); given back when the page is left.
let offUrls = [];

function offUrl(level, kind) {
  const row = offFile(level, kind);
  if (!row) {
    return "";
  }
  if (!offFileUrls[row.id]) {
    offFileUrls[row.id] = URL.createObjectURL(row.blob);
  }
  return offFileUrls[row.id];
}

function offForgetUrls() {
  const old = Object.values(offFileUrls);
  offFileUrls = {};
  if (old.length) {
    setTimeout(() => old.forEach((url) => URL.revokeObjectURL(url)), OFF_URL_GRACE);
  }
}

// ---------- reading the package ----------
// Level and kind of a file from its name: "HSK（六级）样卷.pdf", "HSK（六级）样卷答案.pdf", "HSK（六级）口语样卷.mp3",
// "HSK（七—九级）样卷口试.mp3". Null for anything else.
function offClassify(path) {
  const name = String(path).split(/[\\/]/).pop();
  const ext = ((name.match(/\.(pdf|mp3)$/i) || [])[1] || "").toLowerCase();
  if (!ext) {
    return null;
  }
  let level = "";
  if (/七\s*[—–－\-~_至到]+\s*九|7\s*[—–－\-~_]+\s*9/.test(name)) {
    level = "7-9";
  } else {
    const word = name.match(/([一二三四五六])\s*级/);
    const digit = name.match(/HSK\s*[（(]?\s*([1-6])(?![\d.])/i);
    level = word ? String("一二三四五六".indexOf(word[1]) + 1) : digit ? digit[1] : "";
  }
  if (!level) {
    return null;
  }
  const pdf = ext === "pdf";
  let kind = pdf ? "paper" : "audio";
  if (/口语|speaking/i.test(name)) {
    kind = pdf ? "speakPaper" : "speakAudio";
  } else if (/答案|answer/i.test(name)) {
    kind = pdf ? "key" : "";
  } else if (/口试|oral/i.test(name)) {
    kind = pdf ? "" : "oralAudio";
  }
  return kind ? { level, kind, name, type: pdf ? "application/pdf" : "audio/mpeg" } : null;
}

// The name of a ZIP entry. CTI's package stores the names in GBK and repeats them in UTF-8 in the extra field 0x7075.
function offZipName(raw, extra, flags) {
  const view = new DataView(extra.buffer, extra.byteOffset, extra.byteLength);
  for (let at = 0; at + 4 <= extra.length;) {
    const id = view.getUint16(at, true);
    const size = view.getUint16(at + 2, true);
    if (id === 0x7075 && size > 5 && at + 4 + size <= extra.length) {
      return new TextDecoder().decode(extra.subarray(at + 9, at + 4 + size));
    }
    at += 4 + size;
  }
  if (flags & 0x800) {
    return new TextDecoder().decode(raw);
  }
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(raw);
  } catch (error) {
    try {
      return new TextDecoder("gbk").decode(raw);
    } catch (missing) {
      return new TextDecoder().decode(raw);
    }
  }
}

// The list of files in a ZIP, read from its end without loading the whole file.
async function offZipEntries(file) {
  const tailSize = Math.min(file.size, 65557);
  const tail = new DataView(await file.slice(file.size - tailSize).arrayBuffer());
  let end = -1;
  for (let at = tail.byteLength - 22; at >= 0; at -= 1) {
    if (tail.getUint32(at, true) === 0x06054b50) {
      end = at;
      break;
    }
  }
  if (end < 0) {
    throw new Error("zip");
  }
  const dirSize = tail.getUint32(end + 12, true);
  const dirOffset = tail.getUint32(end + 16, true);
  if (dirOffset === 0xffffffff || dirOffset + dirSize > file.size) {
    throw new Error("zip");
  }
  const bytes = new Uint8Array(await file.slice(dirOffset, dirOffset + dirSize).arrayBuffer());
  const dir = new DataView(bytes.buffer);
  const entries = [];
  for (let at = 0; at + 46 <= bytes.length && dir.getUint32(at, true) === 0x02014b50;) {
    const nameSize = dir.getUint16(at + 28, true);
    const extraSize = dir.getUint16(at + 30, true);
    const flags = dir.getUint16(at + 8, true);
    const name = offZipName(bytes.subarray(at + 46, at + 46 + nameSize), bytes.subarray(at + 46 + nameSize, at + 46 + nameSize + extraSize), flags);
    entries.push({ name, flags, method: dir.getUint16(at + 10, true), packed: dir.getUint32(at + 20, true), size: dir.getUint32(at + 24, true), offset: dir.getUint32(at + 42, true) });
    at += 46 + nameSize + extraSize + dir.getUint16(at + 32, true);
  }
  return entries;
}

// One file out of the ZIP, as a blob of its own.
async function offZipBlob(file, entry, type) {
  const head = new DataView(await file.slice(entry.offset, entry.offset + 30).arrayBuffer());
  if (head.byteLength < 30 || head.getUint32(0, true) !== 0x04034b50 || (entry.flags & 1)) {
    throw new Error("zip");
  }
  const start = entry.offset + 30 + head.getUint16(26, true) + head.getUint16(28, true);
  const packed = file.slice(start, start + entry.packed);
  let blob = null;
  if (entry.method === 0) {
    blob = new Blob([await packed.arrayBuffer()], { type });
  } else if (entry.method === 8) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("inflate");
    }
    let plain = null;
    try {
      plain = await new Response(packed.stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer();
    } catch (error) {
      throw new Error("zip");
    }
    blob = new Blob([plain], { type });
  }
  if (!blob || blob.size !== entry.size) {
    throw new Error("zip");
  }
  return blob;
}

// Takes the sample papers out of the chosen files (the ZIP, or single PDF and MP3 files) and keeps them on this device.
async function offImport(files, progress = () => {}) {
  const found = [];
  for (const file of files) {
    if (/\.zip$/i.test(file.name)) {
      progress("reading", { name: file.name });
      for (const entry of await offZipEntries(file)) {
        const what = entry.name.endsWith("/") ? null : offClassify(entry.name);
        if (what) {
          found.push({ ...what, load: () => offZipBlob(file, entry, what.type) });
        }
      }
    } else {
      const what = offClassify(file.name);
      if (what) {
        found.push({ ...what, load: async () => file.slice(0, file.size, what.type) });
      }
    }
  }
  if (!found.length) {
    throw new Error("none");
  }
  for (let index = 0; index < found.length; index += 1) {
    const item = found[index];
    progress("saving", { done: index + 1, total: found.length, name: item.name });
    const blob = await item.load();
    try {
      await offStore("readwrite", (store) => store.put({ id: `${item.level}/${item.kind}`, level: item.level, kind: item.kind, name: item.name, size: blob.size, blob, at: Date.now() }));
    } catch (error) {
      throw new Error("room");
    }
  }
  offFiles = null;
  offForgetUrls();
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => {});
  }
  return found.length;
}

async function offRemoveFiles() {
  await offStore("readwrite", (store) => store.clear());
  offFiles = null;
  offForgetUrls();
}

// ---------- answers, marks, results ----------
// What a question asks for: { kind: "choice" | "judge" | "char" | "short" | "sentence" | "essay", options }.
function offQuestion(level, n) {
  const sheet = OFFICIAL_SHEETS[level];
  const part = sheet.parts.find(([, from, to]) => n >= from && n <= to);
  if (!part) {
    return null;
  }
  const [section, , , type] = part;
  const reference = sheet.text[n] || "";
  const letter = sheet.key[n - 1] && sheet.key[n - 1] !== "." ? sheet.key[n - 1] : "";
  if (type === "judge") {
    return { section, kind: "judge", options: OFF_JUDGE.map(([value]) => value), key: letter };
  }
  if (["char", "short", "sentence", "essay"].includes(type)) {
    return { section, kind: type, key: reference };
  }
  // A question inside a multiple-choice part that the key answers in words (HSK 7-9, listening).
  return letter ? { section, kind: "choice", options: type.split(""), key: letter } : { section, kind: "short", key: reference };
}

function offPlain(text) {
  return String(text || "").replace(/[\s，。、．.,！!？?；;：:“”"'‘’（）()《》〈〉·]/g, "").toLowerCase();
}

// "right", "wrong", "blank", "self" (the learner compares it with the reference answer) or "open" (not counted).
function offMark(level, n, answer, self = {}) {
  const question = offQuestion(level, n);
  const given = String(answer || "").trim();
  if (question.kind === "essay") {
    return "open";
  }
  if (!given) {
    return "blank";
  }
  if (question.kind === "choice" || question.kind === "judge") {
    return given === question.key ? "right" : "wrong";
  }
  if (question.key.split("/").some((one) => offPlain(one) === offPlain(given))) {
    return "right";
  }
  if (question.kind === "char") {
    return "wrong";
  }
  return self[n] ? "right" : "self";
}

function offScore(level, answers = {}, self = {}) {
  const sheet = OFFICIAL_SHEETS[level];
  const sections = {};
  const rows = [];
  let right = 0;
  let total = 0;
  for (const [section, from, to] of sheet.parts) {
    sections[section] = sections[section] || { right: 0, total: 0 };
    for (let n = from; n <= to; n += 1) {
      const mark = offMark(level, n, answers[n], self);
      rows.push({ n, section, mark, answer: answers[n] || "", question: offQuestion(level, n) });
      if (mark !== "open") {
        total += 1;
        sections[section].total += 1;
        if (mark === "right") {
          right += 1;
          sections[section].right += 1;
        }
      }
    }
  }
  return { right, total, pct: total ? Math.round((right / total) * 100) : 0, sections, rows };
}

// The sheet in progress of a level, always read from `state` (a sync can replace the whole object).
function offDraft(level, create = false) {
  if (!state.officialDrafts || !state.officialDrafts[level]) {
    if (!create) {
      return null;
    }
    state.officialDrafts = state.officialDrafts || {};
    state.officialDrafts[level] = { at: Date.now(), answers: {}, times: {} };
  }
  const draft = state.officialDrafts[level];
  draft.answers = draft.answers || {};
  draft.times = draft.times || {};
  return draft;
}

function offRuns(level) {
  return (state.officialRuns || []).filter((run) => run.level === level).sort((a, b) => b.date - a.date);
}

function offAnswered(level, answers = {}) {
  return Object.keys(answers).filter((n) => offQuestion(level, Number(n)) && String(answers[n]).trim()).length;
}

let offSaveTimer = null;

function offSaveSoon() {
  clearTimeout(offSaveTimer);
  offSaveTimer = setTimeout(offSaveNow, 700);
}

function offSaveNow() {
  if (offSaveTimer) {
    clearTimeout(offSaveTimer);
    offSaveTimer = null;
    saveState();
  }
}

function offSetAnswer(level, n, value) {
  const draft = offDraft(level, true);
  if (String(value).trim()) {
    draft.answers[n] = value;
  } else {
    delete draft.answers[n];
  }
  draft.saved = Date.now();
  offSaveSoon();
}

// ---------- the clock of a section ----------
let offTick = null;

function offClockSeconds(level, section) {
  const draft = offDraft(level);
  if (!draft) {
    return 0;
  }
  const running = draft.clock && draft.clock.section === section ? (Date.now() - draft.clock.started) / 1000 : 0;
  return (draft.times[section] || 0) + Math.max(0, running);
}

function offClockStop(level) {
  const draft = offDraft(level);
  if (draft && draft.clock) {
    draft.times[draft.clock.section] = Math.round(offClockSeconds(level, draft.clock.section));
    delete draft.clock;
    draft.saved = Date.now();
    saveState();
  }
}

function offClockStart(level, section) {
  offClockStop(level);
  const draft = offDraft(level, true);
  draft.clock = { section, started: Date.now() };
  draft.saved = Date.now();
  saveState();
}

function offClockDraw(level) {
  const el = document.getElementById("off-clock");
  if (!el) {
    return;
  }
  const draft = offDraft(level);
  const section = draft && draft.clock ? draft.clock.section : "";
  const left = section ? OFFICIAL_SHEETS[level].minutes[section] * 60 - offClockSeconds(level, section) : 0;
  el.classList.toggle("over", Boolean(section) && left < 0);
  el.dataset.offRunning = section;
  el.querySelector("span").textContent = !section ? ot("clockIdle")
    : ot(left < 0 ? "clockOver" : "clockLeft", { section: offSectionName(section), time: formatClock(Math.abs(left)) });
  el.querySelector("button").hidden = !section;
}

// ---------- recording (speaking) ----------
let offRec = null;

function offRecorderHtml() {
  return `<section class="card off-rec">
    <h2 class="h3">${ot("rec")}</h2>
    <p class="small muted tight">${ot("recLead")}</p>
    <div class="row wrap"><button class="btn small" type="button" id="off-rec" aria-pressed="false">${icon("mic", 16)} <span>${ot("recStart")}</span></button></div>
    <p class="small" id="off-rec-note" role="status"></p>
    <audio id="off-rec-play" controls hidden></audio>
  </section>`;
}

function offRecorderStop() {
  if (offRec) {
    if (offRec.recorder.state !== "inactive") {
      offRec.recorder.stop();
    }
    offRec.stream.getTracks().forEach((track) => track.stop());
    offRec = null;
  }
}

function offRecorderBind() {
  const button = document.getElementById("off-rec");
  if (!button) {
    return;
  }
  const label = (on) => {
    button.setAttribute("aria-pressed", String(on));
    button.querySelector("span").textContent = ot(on ? "recStop" : "recStart");
  };
  button.addEventListener("click", async () => {
    if (offRec) {
      offRecorderStop();
      label(false);
      return;
    }
    const note = document.getElementById("off-rec-note");
    note.textContent = "";
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];
      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size) {
          chunks.push(event.data);
        }
      };
      recorder.onstop = () => {
        const player = document.getElementById("off-rec-play");
        if (player && chunks.length) {
          const url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || "audio/webm" }));
          offUrls.push(url);
          player.src = url;
          player.hidden = false;
        }
      };
      recorder.start();
      offRec = { recorder, stream };
      label(true);
    } catch (error) {
      note.textContent = ot("recFail");
    }
  });
}

// ---------- leaving a page ----------
// Called by the router before every page change: sound off, clock tick off, the recording given back, answers saved.
// The addresses of the files stay (see offFileUrls).
function officialLeave() {
  document.body.classList.remove("official-wide", "official-page");
  view.querySelectorAll("audio").forEach((player) => player.pause());
  clearInterval(offTick);
  offTick = null;
  offRecorderStop();
  offSaveNow();
  offUrls.forEach((url) => URL.revokeObjectURL(url));
  offUrls = [];
}

// ---------- pages ----------
let offPage = 0;

function renderOfficial() {
  const [, , level = "", sub = "", kind = ""] = location.hash.split("/");
  const page = (offPage += 1);
  view.innerHTML = `<h1>${ot("title")}</h1><p class="muted">${ot("loading")}</p>`;
  offLoadFiles().then(() => {
    if (page !== offPage || !location.hash.startsWith("#exam/official")) {
      return;
    }
    // The pages with a paper and a sheet: the helper's round button would lie over the answers.
    document.body.classList.toggle("official-page", Boolean(OFFICIAL_SHEETS[level]));
    if (!OFFICIAL_SHEETS[level]) {
      offHome();
    } else if (sub === "result") {
      offResult(level);
    } else if (sub === "speaking" && OFFICIAL_SPEAKING[level]) {
      offSpeaking(level);
    } else if (sub === "file" && OFF_KINDS.includes(kind) && offFile(level, kind)) {
      offFileView(level, kind);
    } else {
      offSit(level);
    }
  });
}

function offLevelRowHtml(level) {
  const sheet = OFFICIAL_SHEETS[level];
  const have = OFF_KINDS.filter((kind) => offFile(level, kind));
  const status = offFile(level, "paper") && offFile(level, "audio") ? "ready" : have.length ? "partly" : "missing";
  const draft = offDraft(level);
  const answered = draft ? offAnswered(level, draft.answers) : 0;
  const last = offRuns(level)[0];
  const lastScore = last ? offScore(level, last.answers, last.self) : null;
  const minutes = Object.entries(sheet.minutes).map(([section, n]) => `${offSectionName(section).toLowerCase()} ${n}`).join(", ");
  return `<li class="off-row" data-off-row="${level}">
    <div class="off-head"><b>HSK ${offLevelName(level)}</b> <span class="pill tiny ${status === "ready" ? "green" : status === "partly" ? "blue" : ""}" data-off-state="${status}">${ot(status)}</span></div>
    <p class="small muted tight">${ot("cover", { items: sheet.items, total: sheet.total })} (${minutes})</p>
    <div class="row off-actions">
      <a class="btn small" data-off-sit href="#exam/official/${level}">${answered ? ot("cont", { n: answered, total: sheet.items }) : ot("start")}</a>
      ${lastScore ? `<a class="btn ghost small" data-off-last href="#exam/official/${level}/result">${ot("last", { right: lastScore.right, total: lastScore.total, pct: lastScore.pct })}</a>` : ""}
      ${OFFICIAL_SPEAKING[level] ? `<a class="btn ghost small" data-off-speak href="#exam/official/${level}/speaking">${ot("speak")}</a>` : ""}
      ${offFile(level, "key") ? `<a class="btn ghost small" data-off-key href="#exam/official/${level}/file/key">${ot("keyPdf")}</a>` : ""}
    </div>
  </li>`;
}

function offHome() {
  const rows = Object.values(offFiles).filter((row) => row && row.blob);
  const bytes = rows.reduce((sum, row) => sum + (row.size || 0), 0);
  const notice = offNotice;
  offNotice = "";
  view.innerHTML = `
    <a class="back-link" href="#exam">${icon("back", 16)} ${ot("back")}</a>
    <h1>${ot("title")}</h1>
    <p class="muted lead">${ot("lead")}</p>
    <section class="card off-pack">
      <h2 class="h3">${ot("files")}</h2>
      <p class="tight" id="off-status" data-off-files="${rows.length}">${offFiles.failed ? ot("errStore") : rows.length ? ot("have", { n: rows.length, mb: offNumber(Math.round(bytes / 1e6)) }) : ot("none")}</p>
      <ol class="off-steps small"><li>${ot("step1")}</li><li>${ot("step2")}</li><li>${ot("step3")}</li></ol>
      <div class="row wrap off-actions">
        <a class="btn ghost small" id="off-download" href="${OFFICIAL_PAPERS.h3sample}" target="_blank" rel="noopener noreferrer">${ot("download")}</a>
        <button class="btn small" type="button" id="off-pick">${ot("choose")}</button>
        <input class="off-hidden" type="file" id="off-file" accept=".zip,.pdf,.mp3" multiple tabindex="-1" aria-hidden="true">
        ${rows.length ? `<button class="btn ghost small" type="button" id="off-remove">${ot("remove")}</button>` : ""}
      </div>
      <p class="small off-progress" id="off-progress" role="status">${esc(notice)}</p>
      <p class="small muted tight">${ot("loose")}</p>
      <p class="small muted tight">${ot("device")}</p>
    </section>
    <ul class="off-list" id="off-list">${OFF_LEVELS.map(offLevelRowHtml).join("")}</ul>
    <p class="small muted">${ot("source")}</p>`;
  const input = document.getElementById("off-file");
  const line = document.getElementById("off-progress");
  document.getElementById("off-pick").addEventListener("click", () => input.click());
  input.addEventListener("change", async () => {
    const files = [...input.files];
    if (!files.length) {
      return;
    }
    const page = offPage;
    const buttons = [...view.querySelectorAll(".off-pack button")];
    buttons.forEach((button) => { button.disabled = true; });
    try {
      const saved = await offImport(files, (key, fill) => {
        if (page === offPage) {
          line.textContent = ot(key, fill);
        }
      });
      offNotice = ot("saved", { n: saved });
    } catch (error) {
      offFiles = null;
      offForgetUrls();
      offNotice = ot({ none: "errNone", inflate: "errInflate", room: "errRoom" }[error.message] || "errZip");
    }
    if (page === offPage && location.hash === "#exam/official") {
      renderOfficial();
    }
  });
  const remove = document.getElementById("off-remove");
  if (remove) {
    remove.addEventListener("click", async () => {
      if (remove.dataset.sure !== "1") {
        remove.dataset.sure = "1";
        remove.textContent = ot("removeSure");
        return;
      }
      await offRemoveFiles().catch(() => {});
      offNotice = ot("removed");
      renderOfficial();
    });
  }
}

// The paper next to the sheet: inside the page where the browser can show a PDF there, as links where it cannot.
function offPaperHtml(level, kinds) {
  const have = kinds.filter((kind) => offFile(level, kind));
  const names = { paper: ot("kindPaper"), key: ot("kindKey"), speakPaper: ot("kindSpeakPaper") };
  if (!have.length) {
    const drive = typeof H3_DRIVE !== "undefined" ? H3_DRIVE[level] : null;
    const driveId = drive ? drive[kinds[0] === "speakPaper" ? "oralPaper" : "paper"] : "";
    return `<section class="card off-nopaper" id="off-nopaper">
      <p class="tight"><b>${ot("noPaper")}</b></p>
      <p class="small muted">${ot("noPaperHow")}</p>
      <div class="row wrap off-actions">
        <a class="btn small" href="#exam/official">${ot("load")}</a>
        ${driveId ? `<a class="btn ghost small" href="${driveFile(driveId)}" target="_blank" rel="noopener noreferrer">${ot("drivePaper")}</a>` : ""}
      </div>
    </section>`;
  }
  const urls = have.map((kind) => offUrl(level, kind));
  if (!navigator.pdfViewerEnabled) {
    return `<section class="card off-nopaper" id="off-outside">
      <p class="small muted tight">${ot("outside")}</p>
      ${have.map((kind, index) => `<div class="row wrap off-actions"><b>${names[kind]}</b>
        <a class="btn small" href="${urls[index]}" target="_blank" rel="noopener">${ot("open")}</a>
        <a class="btn ghost small" href="${urls[index]}" download="${esc(offFile(level, kind).name)}">${ot("save")}</a></div>`).join("")}
    </section>`;
  }
  document.body.classList.add("official-wide");
  return `${have.length > 1 ? `<div class="seg off-tabs" role="tablist">${have.map((kind, index) => `<button class="seg-btn${index ? "" : " on"}" type="button" role="tab" aria-selected="${!index}" data-off-tab="${urls[index]}">${names[kind]}</button>`).join("")}</div>` : ""}
    <iframe class="off-frame" id="off-frame" title="${names[have[0]]}" src="${urls[0]}${OFF_PDF_FIT}"></iframe>
    <p class="small muted off-again">${ot("greyPaper")} <button class="off-again-btn" type="button" data-off-again>${ot("freshFrame")}</button></p>`;
}

function offPaperBind() {
  bind("[data-off-tab]", (el) => {
    view.querySelectorAll("[data-off-tab]").forEach((tab) => {
      tab.classList.toggle("on", tab === el);
      tab.setAttribute("aria-selected", String(tab === el));
    });
    const frame = document.getElementById("off-frame");
    frame.src = `${el.dataset.offTab}${OFF_PDF_FIT}`;
    frame.title = el.textContent;
  });
  // The PDF viewer of Edge sometimes needs 20 seconds or more to start (seen in the Windows app).
  // A new frame gives it a new start.
  bind("[data-off-again]", () => {
    const frame = document.getElementById("off-frame");
    frame.replaceWith(frame.cloneNode());
  });
}

function offAudioHtml(level, kind, title, lead = "") {
  const url = offUrl(level, kind);
  const drive = typeof H3_DRIVE !== "undefined" && kind === "audio" ? H3_DRIVE[level] : null;
  return `<section class="card off-audio-card">
    <h2 class="h3">${title}</h2>
    ${lead ? `<p class="small muted tight">${lead}</p>` : ""}
    ${url ? `<audio id="off-${kind === "oralAudio" ? "oral" : "audio"}" controls preload="metadata" src="${url}"></audio>`
    : `<p class="small muted tight" id="off-noaudio">${ot("noAudio")} ${drive && drive.audio ? `<a href="${driveFile(drive.audio)}" target="_blank" rel="noopener noreferrer">${ot("driveAudio")}</a>` : ""}</p>`}
  </section>`;
}

function offQuestionHtml(level, n, answer = "") {
  const question = offQuestion(level, n);
  const label = ot("question", { n });
  if (question.kind === "choice" || question.kind === "judge") {
    const shown = question.kind === "judge" ? Object.fromEntries(OFF_JUDGE) : {};
    return `<div class="off-q" role="group" aria-label="${label}"><span class="off-n">${n}</span>${question.options.map((value) => `<button class="off-o${answer === value ? " on" : ""}" type="button" data-n="${n}" data-v="${value}" aria-pressed="${answer === value}">${shown[value] || value}</button>`).join("")}</div>`;
  }
  if (question.kind === "essay") {
    return `<div class="off-q col"><label class="off-n" for="off-a-${n}">${n}</label><span class="small muted off-chars" data-off-chars="${n}"></span>
      <textarea class="off-in off-essay" id="off-a-${n}" data-n="${n}" lang="zh-CN" rows="8" autocomplete="off" spellcheck="false">${esc(answer)}</textarea></div>`;
  }
  return `<div class="off-q${question.kind === "char" ? "" : " line"}"><label class="off-n" for="off-a-${n}">${n}</label>
    <input class="off-in${question.kind === "char" ? " off-char" : ""}" id="off-a-${n}" data-n="${n}" type="text" lang="zh-CN" autocomplete="off" spellcheck="false"${question.kind === "char" ? ' maxlength="2"' : ""} value="${esc(answer)}"></div>`;
}

function offSheetHtml(level, answers) {
  const sheet = OFFICIAL_SHEETS[level];
  const doing = { judge: "doJudge", char: "doChar", sentence: "doSentence", short: "doShort", essay: "doEssay" };
  const partNo = {};
  let html = "";
  for (const [section, from, to, type] of sheet.parts) {
    if (!partNo[section]) {
      partNo[section] = 0;
      html += `<div class="off-sec" data-off-sec="${section}"><h2 class="h3">${offSectionName(section)}</h2><span class="small muted">${ot("min", { n: sheet.minutes[section] })}</span>
        <button class="btn ghost small" type="button" data-off-clock="${section}">${ot("clockStart")}</button></div>`;
    }
    partNo[section] += 1;
    const numbers = Array.from({ length: to - from + 1 }, (unused, index) => from + index);
    const wide = !doing[type] && type.length > 4;
    html += `<div class="off-part"><p class="off-part-name small">${ot("part", { n: partNo[section] })} · ${from === to ? from : ot("range", { from, to })} · ${ot(doing[type] || "doLetters")}${doing[type] || type.length < 3 ? "" : ` (${type[0]}–${type[type.length - 1]})`}</p>
      <div class="off-grid${["sentence", "short", "essay"].includes(type) || wide ? " one" : ""}">${numbers.map((n) => offQuestionHtml(level, n, answers[n])).join("")}</div></div>`;
  }
  return html;
}

function offHan(text) {
  return (String(text || "").match(/[\u3400-\u9fff]/g) || []).length;
}

function offSit(level) {
  const sheet = OFFICIAL_SHEETS[level];
  const draft = offDraft(level);
  const answers = draft ? draft.answers : {};
  view.innerHTML = `
    <a class="back-link" href="#exam/official">${icon("back", 16)} ${ot("backList")}</a>
    <h1>${ot("paperTitle", { n: offLevelName(level) })}</h1>
    <p class="small muted tight">${ot("cover", { items: sheet.items, total: sheet.total })}</p>
    <div class="off-layout">
      <div class="off-paper" id="off-paper">${offPaperHtml(level, ["paper"])}</div>
      <div class="off-side">
        ${offAudioHtml(level, "audio", ot("audio"))}
        <div class="off-clock" id="off-clock" role="timer"><span></span><button class="btn ghost small" type="button" id="off-clock-stop" hidden>${ot("clockStop")}</button></div>
        <section class="card off-sheet" id="off-sheet" data-off-items="${sheet.items}">${offSheetHtml(level, answers)}</section>
        ${sheet.minutes.speaking ? `${offAudioHtml(level, "oralAudio", ot("oral"), ot("oralLead"))}${offRecorderHtml()}` : ""}
        <section class="card off-finish">
          <p class="tight" id="off-count"></p>
          <div class="row wrap off-actions" id="off-finish-row">
            <button class="btn" type="button" id="off-check">${ot("finish")}</button>
            <button class="btn ghost small" type="button" id="off-clear">${ot("clear")}</button>
          </div>
          <div id="off-confirm" hidden>
            <p class="tight" id="off-confirm-text"></p>
            <div class="row wrap off-actions"><button class="btn" type="button" id="off-yes">${ot("yes")}</button><button class="btn ghost" type="button" id="off-no">${ot("no")}</button></div>
          </div>
          <p class="small muted">${ot("pass")}</p>
        </section>
      </div>
    </div>`;
  offPaperBind();
  offRecorderBind();
  const sheetEl = document.getElementById("off-sheet");
  const count = () => {
    const now = offDraft(level);
    document.getElementById("off-count").textContent = ot("count", { n: now ? offAnswered(level, now.answers) : 0, total: sheet.items });
  };
  const chars = (n, text) => {
    const el = sheetEl.querySelector(`[data-off-chars="${n}"]`);
    if (el) {
      el.textContent = ot("chars", { n: offHan(text) });
    }
  };
  sheetEl.querySelectorAll("textarea").forEach((area) => chars(area.dataset.n, area.value));
  count();
  sheetEl.addEventListener("click", (event) => {
    const option = event.target.closest(".off-o");
    const clock = event.target.closest("[data-off-clock]");
    if (option) {
      const n = Number(option.dataset.n);
      const picked = option.classList.contains("on") ? "" : option.dataset.v;
      offSetAnswer(level, n, picked);
      sheetEl.querySelectorAll(`.off-o[data-n="${n}"]`).forEach((other) => {
        other.classList.toggle("on", other.dataset.v === picked);
        other.setAttribute("aria-pressed", String(other.dataset.v === picked));
      });
      count();
    } else if (clock) {
      offClockStart(level, clock.dataset.offClock);
      offClockDraw(level);
    }
  });
  sheetEl.addEventListener("input", (event) => {
    const field = event.target.closest(".off-in");
    if (field) {
      offSetAnswer(level, Number(field.dataset.n), field.value);
      chars(field.dataset.n, field.value);
      count();
    }
  });
  document.getElementById("off-clock-stop").addEventListener("click", () => {
    offClockStop(level);
    offClockDraw(level);
  });
  // The listening section runs with its audio: the first play starts its clock when no clock was started by hand.
  const player = document.getElementById("off-audio");
  if (player) {
    player.addEventListener("play", () => {
      const now = offDraft(level);
      if (!now || (!now.clock && !Object.keys(now.times).length)) {
        offClockStart(level, "listening");
        offClockDraw(level);
      }
    });
  }
  offClockDraw(level);
  offTick = setInterval(() => offClockDraw(level), 1000);
  const confirmBox = document.getElementById("off-confirm");
  document.getElementById("off-check").addEventListener("click", () => {
    const now = offDraft(level);
    const open = sheet.parts.reduce((sum, [, from, to]) => sum + (to - from + 1), 0) - (now ? offAnswered(level, now.answers) : 0);
    document.getElementById("off-confirm-text").textContent = open ? ot("sureOpen", { n: open }) : ot("sure");
    confirmBox.hidden = false;
    document.getElementById("off-finish-row").hidden = true;
  });
  document.getElementById("off-no").addEventListener("click", () => {
    confirmBox.hidden = true;
    document.getElementById("off-finish-row").hidden = false;
  });
  document.getElementById("off-yes").addEventListener("click", () => {
    offClockStop(level);
    clearTimeout(offSaveTimer);
    offSaveTimer = null;
    const now = offDraft(level, true);
    const run = { level, date: Date.now(), started: now.at, answers: now.answers, self: {}, times: now.times };
    state.officialRuns = [...(state.officialRuns || []), run].sort((a, b) => a.date - b.date).slice(-OFF_RUNS_MAX);
    delete state.officialDrafts[level];
    saveState();
    location.hash = `#exam/official/${level}/result`;
  });
  const clear = document.getElementById("off-clear");
  clear.addEventListener("click", () => {
    if (clear.dataset.sure !== "1") {
      clear.dataset.sure = "1";
      clear.textContent = ot("clearSure");
      return;
    }
    clearTimeout(offSaveTimer);
    offSaveTimer = null;
    if (state.officialDrafts) {
      delete state.officialDrafts[level];
      saveState();
    }
    renderOfficial();
  });
}

function offShown(question, value) {
  if (!value) {
    return ot("blank");
  }
  return question.kind === "judge" ? Object.fromEntries(OFF_JUDGE)[value] || value : value;
}

function offResultHtml(level, run) {
  const score = offScore(level, run.answers, run.self);
  const zh = (text) => `<span lang="zh-CN">${esc(text)}</span>`;
  const wrong = score.rows.filter((row) => row.mark === "wrong" || row.mark === "blank");
  const selfRows = score.rows.filter((row) => row.mark === "self" || (run.self || {})[row.n]);
  const essays = score.rows.filter((row) => row.mark === "open");
  const times = Object.entries(run.times || {}).filter(([, seconds]) => seconds > 0);
  const date = new Date(run.date).toLocaleDateString(offLang() === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  return `
    <section class="card off-score">
      <p class="lvl-big" id="off-score" data-right="${score.right}" data-total="${score.total}">${ot("score", { right: score.right, total: score.total, pct: score.pct })}</p>
      <p class="small tight">${ot("when", { date })}. ${ot("scoreNote")}</p>
      <p class="small muted">${ot("pass")}</p>
    </section>
    <section class="card">
      <h2 class="h3">${ot("bySection")}</h2>
      <ul class="off-sections" id="off-sections">${Object.entries(score.sections).filter(([, sum]) => sum.total).map(([section, sum]) => `<li data-off-section="${section}"><span>${offSectionName(section)}</span>
        <span class="res-bar" role="img" aria-label="${Math.round((sum.right / sum.total) * 100)}%"><span style="width:${Math.round((sum.right / sum.total) * 100)}%"></span></span>
        <b>${sum.right} / ${sum.total}</b></li>`).join("")}</ul>
      <p class="small tight"><b>${ot("used")}:</b> ${times.length ? times.map(([section, seconds]) => `${offSectionName(section).toLowerCase()} ${formatClock(seconds)} (${ot("min", { n: OFFICIAL_SHEETS[level].minutes[section] })})`).join(", ") : ot("noTime")}</p>
    </section>
    <section class="card">
      <h2 class="h3">${ot("wrong")} (${wrong.length})</h2>
      ${wrong.length ? `<ul class="off-wrong" id="off-wrong">${wrong.map((row) => `<li data-off-wrong="${row.n}"><b>${row.n}</b> <span class="off-yours">${ot("yours")}: ${zh(offShown(row.question, row.answer))}</span> <span class="off-key">${ot("key")}: ${zh(offShown(row.question, row.question.key))}</span></li>`).join("")}</ul>`
    : `<p class="tight">${ot("wrongNone")}</p>`}
    </section>
    ${selfRows.length ? `<section class="card">
      <h2 class="h3">${ot("self")}</h2>
      <p class="small muted tight">${ot("selfLead")}</p>
      <ul class="off-self" id="off-self">${selfRows.map((row) => `<li><b>${row.n}</b> <span>${ot("yours")}: ${zh(row.answer)}</span><span>${ot("ref")}: ${zh(row.question.key)}</span>
        <button class="btn ${row.mark === "right" ? "" : "ghost "}small" type="button" data-off-self="${row.n}" aria-pressed="${row.mark === "right"}">${ot(row.mark === "right" ? "counted" : "countRight")}</button></li>`).join("")}</ul>
    </section>` : ""}
    ${essays.length ? `<section class="card">
      <h2 class="h3">${ot("essays")}</h2>
      <p class="small muted tight">${ot("essaysLead")}</p>
      ${essays.map((row) => `<p class="tight"><b>${row.n}</b> <span class="small muted">${row.answer ? ot("chars", { n: offHan(row.answer) }) : ot("essayNone")}</span></p>${row.answer ? `<p class="off-essay-text" lang="zh-CN">${esc(row.answer)}</p>` : ""}`).join("")}
    </section>` : ""}`;
}

function offResult(level) {
  const runs = offRuns(level);
  const run = runs[0];
  const title = ot("resultTitle", { n: offLevelName(level) });
  const back = `<a class="back-link" href="#exam/official">${icon("back", 16)} ${ot("backList")}</a>`;
  if (!run) {
    view.innerHTML = `${back}<h1>${title}</h1><div class="card"><p id="off-norun">${ot("noRun")}</p><a class="btn small" href="#exam/official/${level}">${ot("start")}</a></div>`;
    return;
  }
  const earlier = runs.slice(1, 6).map((old) => {
    const score = offScore(level, old.answers, old.self);
    return `<li>${new Date(old.date).toLocaleDateString(offLang() === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "short", year: "numeric" })}: ${ot("score", { right: score.right, total: score.total, pct: score.pct })}</li>`;
  }).join("");
  view.innerHTML = `${back}
    <h1>${title}</h1>
    <div class="off-layout">
      <div class="off-paper" id="off-paper">${offPaperHtml(level, ["paper", "key"])}</div>
      <div class="off-side">
        <div id="off-result">${offResultHtml(level, run)}</div>
        ${earlier ? `<section class="card"><h2 class="h3">${ot("earlier")}</h2><ul class="off-earlier small" id="off-earlier">${earlier}</ul></section>` : ""}
        <div class="row wrap off-actions"><a class="btn" id="off-again" href="#exam/official/${level}">${ot("again")}</a><a class="btn ghost" href="#exam/official">${ot("backList")}</a></div>
      </div>
    </div>`;
  offPaperBind();
  // The self-marks change the result in place, so the paper on the left stays where the learner was reading.
  document.getElementById("off-result").addEventListener("click", (event) => {
    const button = event.target.closest("[data-off-self]");
    const saved = button ? offRuns(level)[0] : null;
    if (saved) {
      saved.self = saved.self || {};
      if (saved.self[button.dataset.offSelf]) {
        delete saved.self[button.dataset.offSelf];
      } else {
        saved.self[button.dataset.offSelf] = 1;
      }
      saved.saved = Date.now();
      saveState();
      document.getElementById("off-result").innerHTML = offResultHtml(level, saved);
    }
  });
}

function offSpeaking(level) {
  const info = OFFICIAL_SPEAKING[level];
  const amount = (n) => offNumber(n);
  const parts = info.parts.map(([task, count, first, speak], index) => {
    const timing = speak ? ot("spPrep", { prep: amount(first), speak: amount(speak) }) : first >= 60 && first % 30 === 0 ? ot("spEachMin", { n: amount(first / 60) }) : ot("spEachSec", { n: first });
    return `<li>${ot("part", { n: index + 1 })}: ${ot(`sp${task[0].toUpperCase()}${task.slice(1)}`)} · ${count === 1 ? ot("spTask") : ot("spTasks", { n: count })} · ${timing}</li>`;
  }).join("");
  view.innerHTML = `
    <a class="back-link" href="#exam/official">${icon("back", 16)} ${ot("backList")}</a>
    <h1>${ot("speakTitle", { n: offLevelName(level) })}</h1>
    <p class="small muted tight" id="off-speak-cover">${ot("spCover", { items: info.items, total: info.total, prep: info.prep })}</p>
    <div class="off-layout">
      <div class="off-paper" id="off-paper">${offPaperHtml(level, ["speakPaper"])}</div>
      <div class="off-side">
        ${offAudioHtml(level, "speakAudio", ot("spAudio"), ot("spAudioLead")).replace('id="off-audio"', 'id="off-speak-audio"')}
        <section class="card"><ul class="off-parts small" id="off-speak-parts">${parts}</ul></section>
        ${offRecorderHtml()}
        <div class="row wrap off-actions"><a class="btn ghost small" href="#exam/hskk-h${level}">${ot("practice")}</a></div>
      </div>
    </div>`;
  offPaperBind();
  offRecorderBind();
}

function offFileView(level, kind) {
  const what = { paper: ot("kindPaper"), key: ot("kindKey"), speakPaper: ot("kindSpeakPaper") }[kind] || offFile(level, kind).name;
  const pdf = /pdf/.test(offFile(level, kind).blob.type);
  view.innerHTML = `
    <a class="back-link" href="#exam/official">${icon("back", 16)} ${ot("backList")}</a>
    <h1>${ot("fileTitle", { n: offLevelName(level), what })}</h1>
    <div class="off-paper off-alone" id="off-paper">${pdf ? offPaperHtml(level, [kind]) : `<audio controls src="${offUrl(level, kind)}"></audio>`}</div>`;
}
