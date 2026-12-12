/* Nadaku HSK mock exam: full papers in the HSK 2.0 paper format, levels 1-6, and one paper per level in the
   HSK 3.0 format (the format used from 13 December 2026), chosen on the Exam page.
   Data: exam.js (EXAM_PAPERS), exam_b.js, exam_h3.js (EXAM_PAPERS_H3, level 6), exam_h3_low.js (EXAM_PAPERS_H3_LOW,
   levels 1-5), exam_h3_high.js (EXAM_PAPERS_H3_HIGH, HSK 7-9, a paper that exists only in the 3.0 format)
   + pictures.js (PICTURES), loaded on first use.
   Loaded before app.js; everything here runs only after app.js has defined its globals. */
"use strict";

const EXAM_PROGRESS_KEY = "nadaku.exam.progress";
const EXAM_LETTERS = "ABCDEF";
const EXAM_SUBJECTIVE = new Set(["sentence_write", "essay", "summary", "compose"]);
// The set id of the HSK 3.0 paper. Sets "A" and "B" are the HSK 2.0 papers.
const EXAM_H3 = "H3";
// The set id of the extra HSK 3.0 texts (exam_h3_more.js). It is not a paper of its own: a mixed paper draws from it.
const EXAM_MORE = "M";
const EXAM_LISTEN_KINDS = new Set(["pic_tf", "pic_choose", "pic_match", "mc", "mc_group", "tf_statement"]);

const EXAM_TEXT = {
  id: {
    fmt3More: "teks tambahan 3.0", partialMode: "Simulasi sebagian", mixTag: "soal acak",
    skipSection: "Lewati bagian ini", skipSectionSub: "Bagian yang dilewati tidak dihitung. Hasilnya menjadi simulasi sebagian, tanpa lulus atau tidak lulus.",
    skipSectionAsk: "Lewati {name}? Bagian ini tidak dihitung dan tidak bisa dibuka lagi di ujian ini.", skipYes: "Ya, lewati",
    skipPart: "Lewati sisa {part}", skipPartSub: "Soal di bagian soal ini tidak dihitung, termasuk yang sudah kamu jawab.",
    skipPartAsk: "Lewati {part}? Semua soalnya tidak dihitung, termasuk yang sudah dijawab.", skipNothing: "Tidak ada bagian yang dikerjakan, jadi tidak ada hasil.",
    skipDone: "{part} dilewati", partialNote: "{n} dari {all} soal kertas ini. Tidak ada lulus atau tidak lulus, dan tidak masuk riwayat atau perkiraan kesiapan.",
    mixResult: "Kertas soal acak: tiap bagian diambil dari bank soal.", mixStale: "Bank soal sudah diperbarui sejak ujian ini, jadi pembahasan per soal tidak bisa dibuka lagi. Nilainya tetap tersimpan.",
    mixOn: "Soal baru setiap kali", mixSub: "Susunan dan jumlah soal tetap sama dengan format 3.0, isinya diambil dari bank {n} soal (kertas tetap ini memuat {fixed}). Simulasi ke-{round}.",
    mixSubMade: "Termasuk {made} soal yang dibuat otomatis dari bank kalimat.",
    mixSeen: "Belum pernah kamu jawab: {fresh} · sudah benar: {right} · perlu diulang: {wrong}. Soal yang belum pernah dijawab keluar lebih dulu, lalu yang salah; yang sudah benar baru kembali setelah yang lain habis.",
    pickTitle: "Pilih sendiri bagian soalnya", pickSub: "Centang yang ingin dikerjakan. Waktu dihitung sesuai bagian yang dipilih.",
    pickNone: "Kosongkan", pickAll: "Pilih semua", pickTimed: "Mulai berwaktu", pickPractice: "Latihan (jawaban langsung terlihat)",
    pickSum: "{n} soal · {min} menit", pickEmpty: "Pilih paling sedikit satu bagian soal.",
    jumpGuide: "Cara lulus + pelajaran", guideLink: "Cara lulus HSK 3.0 dan pelajaran tiap jenis soal",
    mbTitle: "Buku salah", mbLead: "Soal yang kamu jawab salah di simulasi dan latihan per bagian masuk ke sini sendiri. Jawab benar dua kali, soalnya keluar dari daftar.",
    mbOpen: "soal belum beres", mbFixed: "sudah beres", mbEmpty: "Belum ada soal salah. Kerjakan simulasi atau latihan per bagian; jawaban yang salah tersimpan di sini.",
    mbRedo: "Kerjakan ulang", mbRedoSub: "Paling banyak 20 soal sekali jalan, yang paling sering salah dulu.", mbWeak: "Jenis soal paling lemah",
    mbTimes: "× salah", mbRight: "× benar", mbRedoMode: "Ulang soal salah", mbDone: "{right} dari {count} benar", mbList: "Daftar soal",
    mbOpenBook: "Buka Buku salah", mbReplace: "Ada ujian yang belum selesai. Tekan sekali lagi untuk membuangnya dan mulai.", mbBack: "Kembali ke Ujian",
    readyTitle: "Kesiapan", readyEstimate: "Perkiraan nilai", readyFrom: "rata-rata {n} simulasi terakhir", readyNone: "Kerjakan satu simulasi penuh untuk melihat perkiraan nilaimu.",
    readyAbove: "{n} di atas batas lulus", readyBelow: "kurang {n} dari batas lulus", readyWeak: "Paling lemah", readyPractise: "Latih",
    readyNotOfficial: "Perkiraan dari latihanmu sendiri, bukan nilai resmi.", daysLeft: "hari lagi ke ujian", examToday: "Ujianmu hari ini", setDate: "Atur tanggal ujian", examDay: "Tanggal ujian",
    pace: "{n} kata baru per hari sampai ujian", paceDone: "Semua kata level ini sudah dipelajari",
    fmtLabel: "Format ujian", fmt2: "HSK 2.0 (lama)", fmt3: "HSK 3.0 (baru)", fmt3Short: "format 3.0",
    fmt3Sub: "HSK 3.0 dipakai di semua tempat ujian mulai 13 Desember 2026. Riwayat, kesiapan dan Buku salah dihitung terpisah untuk tiap format; format lama tetap ada di sini.",
    pass3Note: "CTI belum mengumumkan batas lulus HSK 3.0. {pass} (60%) dipakai di sini sebagai patokan latihan.",
    note3: "Soal latihan orisinal yang mengikuti susunan kertas contoh resmi HSK 3.0 level {n} ({count} soal), bukan soal ujian asli. Audio memakai suara Mandarin di perangkatmu, bukan rekaman ujian: untuk suara asli, kerjakan juga kertas contoh resmi di bawah.",
    gist: "Inti teks", minChars: "minimal", task: "Tugas",
    estimated3: "Nilai menulis adalah perkiraan otomatis dari panjang teks dan kerangka (butir yang diminta, kata penghubung). Isi dan tata bahasa tidak dinilai: bandingkan sendiri dengan contoh jawaban.",
    h3Title: "HSK 3.0 level {n}: apa yang berubah",
    h3Points: [
      "Mendengar 40 soal, sekitar 30 menit, diputar sekali. Bagian 1 (8 soal) tanpa pertanyaan: pilih pernyataan yang sesuai dengan rekaman. Baca empat pilihan SEBELUM audio mulai.",
      "Bagian 2 dan 3: satu rekaman untuk 3-4 soal. Urutan soal mengikuti urutan rekaman; tandai jawaban sambil mendengar.",
      "Membaca 40 soal dalam 40 menit: rata-rata 1 menit per soal. Isi kata (10) paling cepat: kerjakan dalam 7 menit, sisanya untuk teks panjang.",
      "Isi kalimat (10): 6 kalimat untuk 5 celah, satu pengecoh. Lihat kata penghubung dan kata ganti di sebelum dan sesudah celah (因为, 而, 也, 这).",
      "Menulis 45 menit, dua tugas: teks praktis 150+ karakter (sekitar 12 menit) dan karangan topik 300+ karakter (sekitar 30 menit). Tidak ada lagi ringkasan 400 karakter.",
      "Tidak diujikan lagi: kalimat salah (语病) dan ringkasan (缩写). Pelajaran pilihan kata dan isi kalimat di Kursus HSK 6 masih berguna.",
    ],
    h3Course: "Buka Kursus HSK 6 (format 2.0)",
    papersH3Trial: "Coba tampilan ujian komputer HSK 3.0 yang asli (CTI, perlu nama dan e-mail)", papersH3Sample: "Kertas contoh resmi HSK 3.0 semua level + audio (ZIP 395 MB, CTI)", papersH3Mock: "Simulasi HSK 6 format 3.0 lain, gratis (chine.in)",
    title: "Ujian HSK", lead: "Simulasi ujian lengkap dengan format kertas HSK yang berlaku sekarang: bagian, jumlah soal, waktu dan nilai.",
    paper: "Paket A", sections: "Bagian", items: "soal", min: "menit", total: "Total", passLine: "Batas lulus",
    paperSet: "Paket", setNote: "Dua kertas latihan per level dengan format yang sama; Paket B memakai teks dan soal yang berbeda.",
    L: "Mendengar", R: "Membaca", W: "Menulis", T: "Menerjemahkan",
    sourceText: "Teks sumber", typeGap: "Ketik kata yang hilang…", typeShort: "Ketik jawaban, maksimal {n} karakter…",
    tooLong: "Jawabanmu lebih dari {n} karakter.", h3Title7: "HSK 7–9: isi kertasnya",
    note7: "Kertas resmi HSK 7–9 berisi 91 soal dalam lima bagian (sekitar 200 menit). Simulasi ini memuat 84 soal tertulisnya; terjemahan lisan (2 soal) dan berbicara (5 soal) belum ada di sini: latih dengan simulasi HSKK tingkat lanjut di bawah dan kertas contoh resmi. Di ujian resmi, nilaimu menentukan level 7, 8 atau 9.",
    startFull: "Mulai simulasi penuh", startFullSub: "Berwaktu, audio diputar sesuai aturan, nilai di akhir",
    practice: "Latihan per bagian", practiceSub: "Tanpa batas waktu: jam menunjukkan waktumu dibanding waktu ujian. Jawaban dan penjelasan langsung terlihat",
    resume: "Lanjutkan ujian", discard: "Buang", quick: "Kuis kosakata cepat (10 soal)",
    jump: "Di halaman ini", jumpSim: "Simulasi", jumpPractice: "Per bagian", jumpCourse: "Kursus HSK 6", jumpSpeak: "Ujian lisan", jumpResources: "Silabus + sumber", jumpCards: "Kartu kata silabus", jumpLevel: "Skor kataku", jumpGrammar: "Tata bahasa HSK 6", jumpDictation: "Dikte", jumpOfficial: "Soal contoh resmi", papersInApp: "Kerjakan soal contoh resmi HSK {n} di dalam Nadaku",
    resourcesFail: "Halaman ini belum bisa dimuat. Periksa sambungan, lalu buka lagi.",
    history: "Riwayat", noHistory: "Belum ada simulasi. Nilai, bagian lemah dan pembahasan akan muncul di sini.",
    note: "Soal latihan orisinal yang mengikuti format resmi HSK 2.0, bukan soal ujian asli. Kosakata dibatasi pada daftar HSK Nadaku sampai level ini. Audio memakai suara Mandarin di perangkatmu; tanpa suara itu, rekaman kata penutur asli dirangkai.",
    papersTitle: "Contoh soal resmi", papersSub: "Kertas contoh dari penyelenggara HSK dan Institut Konfusius, untuk latihan setelah simulasi di sini. Perlu internet; dibuka di tab baru.",
    papersLevel: "Kertas contoh HSK {n} + kunci jawaban (PDF, CTI)", papersAudio: "Pusat unduhan resmi CTI: audio menyimak, HSK 1-6, HSK 7-9 dan HSKK",
    papersLse: "Institut Konfusius LSE: soal + audio HSK 1-6 dan HSKK", papersGroningen: "Institut Konfusius Groningen: HSK 2.0, HSK 3.0, HSKK, dengan audio",
    papersShared: "Semua contoh soal resmi HSK 3.0 dan ujian lisan 3.0, per level (Google Drive)",
    papersH3Folder: "HSK {n} format baru 3.0: kertas contoh resmi, audio menyimak dan kunci (Google Drive)",
    papersH3Paper: "Kertas contoh resmi HSK {n} format 3.0 (PDF, Google Drive)", papersH3Audio: "Audio menyimak kertas contoh itu: suara ujian asli (MP3)", papersH3Key: "Kunci jawaban kertas contoh itu (PDF)",
    papersH3OralPaper: "Contoh ujian lisan HSK {n} format 3.0 (PDF)", papersH3OralAudio: "Audio contoh ujian lisan itu (MP3)",
    papersNote: "Soal resmi milik Chinese Testing International. Nadaku hanya menautkan dan tidak menyalin isinya.",
    loading: "Memuat soal…", part: "Bagian", question: "Soal", of: "dari", next: "Lanjut", prev: "Sebelumnya",
    flag: "Tandai", flagged: "Ditandai", sheet: "Lembar jawaban", finishSection: "Selesaikan bagian", finishExam: "Selesaikan ujian",
    unanswered: "soal belum dijawab. Tetap selesaikan bagian ini?", confirm: "Ya, selesaikan", cancel: "Kembali ke soal",
    timeUp: "Waktu habis, bagian ini otomatis dikumpulkan.", nextSection: "Berikutnya", begin: "Mulai",
    sectionDone: "Bagian selesai", playing: "Audio diputar", played: "Selesai diputar", playN: "Putaran",
    replay: "Putar lagi", listenOnly: "Dengarkan audio, lalu jawab. Di simulasi, audio tidak bisa diputar ulang.",
    noBack: "Bagian mendengar berjalan maju seperti ujian sebenarnya.",
    trueLbl: "Benar", falseLbl: "Salah", yourAnswer: "Jawabanmu", correctAnswer: "Kunci", none: "kosong",
    result: "Hasil", pass: "Lulus", fail: "Belum lulus", perSection: "Nilai per bagian", perPart: "Per bagian soal",
    review: "Pembahasan", onlyWrong: "Hanya yang salah", showMore: "Tampilkan 10 lagi", tapOpen: "Ketuk soal untuk melihat pembahasan.", addWords: "Tambahkan kosakata dari soal yang salah ke review",
    wordsAdded: "kata ditambahkan ke review", retry: "Ulangi simulasi", backExam: "Kembali ke Ujian",
    estimated: "Nilai menulis adalah perkiraan otomatis (panjang teks dan kata wajib). Bandingkan dengan contoh jawaban.",
    sample: "Contoh jawaban", chars: "karakter", target: "target", reading: "Waktu membaca", writing: "Waktu menulis",
    startWriting: "Mulai menulis", storyHidden: "Cerita disembunyikan. Tulis ringkasanmu.", useWord: "Gunakan kata",
    useWords: "Gunakan semua kata ini", typeHere: "Ketik dengan keyboard pinyin…", tapTiles: "Ketuk kata sesuai urutan",
    tapOrder: "Ketuk A, B, C sesuai urutan", clear: "Hapus", correctNow: "Benar", wrongNow: "Belum tepat",
    transcript: "Transkrip", translation: "Terjemahan", why: "Penjelasan", practiceMode: "Latihan", simMode: "Simulasi", check: "Cek jawaban",
    elapsed: "Waktu", score: "Nilai", scoreMax: "Nilai maks", passedAt: "Lulus pada", exitConfirm: "Keluar? Progres disimpan dan bisa dilanjutkan.",
    exit: "Keluar", sectionScore: "Nilai bagian", choose: "Pilih bagian latihan", picture: "Gambar",
  },
  en: {
    fmt3More: "extra 3.0 texts", partialMode: "Partial mock", mixTag: "mixed questions",
    skipSection: "Skip this section", skipSectionSub: "A skipped section does not count. The result becomes a partial mock, with no pass or fail.",
    skipSectionAsk: "Skip {name}? It will not count and cannot be opened again in this exam.", skipYes: "Yes, skip",
    skipPart: "Skip the rest of {part}", skipPartSub: "The questions of this part will not count, the ones you answered included.",
    skipPartAsk: "Skip {part}? None of its questions will count, the answered ones included.", skipNothing: "No section was sat, so there is no result.",
    skipDone: "{part} skipped", partialNote: "{n} of the {all} questions of this paper. No pass or fail, and it stays out of the history and the readiness estimate.",
    mixResult: "A mixed paper: each part was drawn from the question bank.", mixStale: "The question bank has been updated since this exam, so its questions cannot be opened again. The score is kept.",
    mixOn: "New questions every time", mixSub: "Same layout and counts as the 3.0 format, drawn from a bank of {n} questions (this fixed paper holds {fixed}). Mock no. {round}.",
    mixSubMade: "{made} of them are made automatically from the sentence bank.",
    mixSeen: "Not answered yet: {fresh} · answered right: {right} · to repeat: {wrong}. Questions you have not answered come first, then the ones you got wrong; the ones you got right come back only when nothing else is left.",
    pickTitle: "Choose the parts yourself", pickSub: "Tick what you want to sit. The time follows the parts you pick.",
    pickNone: "Clear", pickAll: "Select all", pickTimed: "Start timed", pickPractice: "Practise (answers shown at once)",
    pickSum: "{n} questions · {min} min", pickEmpty: "Pick at least one part.",
    jumpGuide: "How to pass + lessons", guideLink: "How to pass HSK 3.0 and a lesson for every question type",
    mbTitle: "Mistake notebook", mbLead: "Questions you get wrong in mock exams and section practice land here by themselves. Answer one right twice and it leaves the list.",
    mbOpen: "questions to fix", mbFixed: "fixed", mbEmpty: "No mistakes yet. Take a mock exam or practise a section; wrong answers are saved here.",
    mbRedo: "Redo", mbRedoSub: "Up to 20 questions at a time, the ones you miss most first.", mbWeak: "Weakest question types",
    mbTimes: "× wrong", mbRight: "× right", mbRedoMode: "Mistake redo", mbDone: "{right} of {count} right", mbList: "Questions",
    mbOpenBook: "Open the notebook", mbReplace: "You have an unfinished exam. Press once more to discard it and start.", mbBack: "Back to Exam",
    readyTitle: "Readiness", readyEstimate: "Estimated score", readyFrom: "average of your last {n} mock exams", readyNone: "Take one full mock exam to see your estimated score.",
    readyAbove: "{n} above the pass line", readyBelow: "{n} below the pass line", readyWeak: "Weakest", readyPractise: "Practise",
    readyNotOfficial: "An estimate from your own practice, not an official score.", daysLeft: "days to your exam", examToday: "Your exam is today", setDate: "Set your exam date", examDay: "Exam date",
    pace: "{n} new words a day until the exam", paceDone: "Every word of this level is learned",
    fmtLabel: "Exam format", fmt2: "HSK 2.0 (old)", fmt3: "HSK 3.0 (new)", fmt3Short: "3.0 format",
    fmt3Sub: "HSK 3.0 is used at every test centre from 13 December 2026. History, readiness and the mistake notebook are kept apart for each format; the old format stays here.",
    pass3Note: "CTI has not published a pass mark for HSK 3.0. {pass} (60%) is used here as a working line.",
    note3: "Original practice items that follow the layout of the official HSK 3.0 level {n} sample paper ({count} questions), not real exam papers. Audio uses your device's Mandarin voice, not exam recordings: for real voices, also sit the official sample paper below.",
    gist: "Gist", minChars: "at least", task: "Task",
    estimated3: "The writing score is an automatic estimate from length and frame (the points asked for, linking words). Content and grammar are not marked: compare with the model answer yourself.",
    h3Title: "HSK 3.0 level {n}: what changed",
    h3Points: [
      "Listening: 40 questions, about 30 minutes, played once. Part 1 (8 questions) has no question: choose the statement that matches the recording. Read the four options BEFORE the audio starts.",
      "Parts 2 and 3: one recording for 3-4 questions. The questions follow the order of the recording; mark answers while you listen.",
      "Reading: 40 questions in 40 minutes, so 1 minute each on average. Word blanks (10) are the fastest: do them in 7 minutes and keep the rest for the long texts.",
      "Sentence gaps (10): 6 sentences for 5 gaps, one is a distractor. Look at the linking words and pronouns before and after the gap (因为, 而, 也, 这).",
      "Writing: 45 minutes, two tasks: a practical text of 150+ characters (about 12 minutes) and a topic essay of 300+ characters (about 30 minutes). The 400-character summary is gone.",
      "No longer tested: faulty sentences (语病) and the summary (缩写). The word choice and sentence gap lessons of the HSK 6 course still help.",
    ],
    h3Course: "Open the HSK 6 course (2.0 format)",
    papersH3Trial: "Try the real HSK 3.0 computer test screen (CTI, asks for name and e-mail)", papersH3Sample: "Official HSK 3.0 sample papers, all levels + audio (ZIP 395 MB, CTI)", papersH3Mock: "Another free HSK 6 mock in the 3.0 format (chine.in)",
    title: "HSK Exam", lead: "A full mock exam in the current HSK paper format: same sections, item counts, timing and scoring.",
    paper: "Paper A", sections: "Sections", items: "items", min: "min", total: "Total", passLine: "Pass mark",
    paperSet: "Set", setNote: "Two practice papers per level in the same format; Set B uses different texts and questions.",
    L: "Listening", R: "Reading", W: "Writing", T: "Translation",
    sourceText: "Source text", typeGap: "Type the missing words…", typeShort: "Type the answer, at most {n} characters…",
    tooLong: "Your answer is longer than {n} characters.", h3Title7: "HSK 7–9: what the paper asks",
    note7: "The official HSK 7–9 paper has 91 questions in five parts (about 200 minutes). This mock holds its 84 written questions; the oral translation (2 questions) and speaking (5 questions) tasks are not here yet: practise them with the advanced HSKK mock below and the official sample paper. In the official test your score decides level 7, 8 or 9.",
    startFull: "Start full mock exam", startFullSub: "Timed, audio plays by the exam rules, score at the end",
    practice: "Practise one section", practiceSub: "No time limit: the clock shows your time against the exam time. You see the answer and explanation right away",
    resume: "Resume exam", discard: "Discard", quick: "Quick vocabulary quiz (10 questions)",
    jump: "On this page", jumpSim: "Mock exam", jumpPractice: "One section", jumpCourse: "HSK 6 course", jumpSpeak: "Speaking", jumpResources: "Syllabus + resources", jumpCards: "Syllabus flashcards", jumpLevel: "My word score", jumpGrammar: "HSK 6 grammar", jumpDictation: "Dictation", jumpOfficial: "Official sample papers", papersInApp: "Do the official HSK {n} sample paper inside Nadaku",
    resourcesFail: "This page could not load. Check the connection, then open it again.",
    history: "History", noHistory: "No mock exams yet. Scores, weak parts and explanations will appear here.",
    note: "Original practice items that follow the official HSK 2.0 format, not real exam papers. Vocabulary stays within Nadaku's HSK lists up to this level. Audio uses your device's Mandarin voice; without one, native word recordings are chained.",
    papersTitle: "Official sample papers", papersSub: "Sample papers from the HSK organiser and Confucius Institutes, to practise after the mocks here. Needs internet; opens in a new tab.",
    papersLevel: "HSK {n} sample paper + answer key (PDF, CTI)", papersAudio: "Official CTI download centre: listening audio, HSK 1-6, HSK 7-9 and HSKK",
    papersLse: "LSE Confucius Institute: HSK 1-6 and HSKK papers + audio", papersGroningen: "Groningen Confucius Institute: HSK 2.0, HSK 3.0, HSKK, with audio",
    papersShared: "All official HSK 3.0 and speaking 3.0 samples, by level (Google Drive)",
    papersH3Folder: "HSK {n} in the new 3.0 format: official sample paper, listening audio and key (Google Drive)",
    papersH3Paper: "Official HSK {n} sample paper, 3.0 format (PDF, Google Drive)", papersH3Audio: "Listening audio of that sample paper: real exam voices (MP3)", papersH3Key: "Answer key of that sample paper (PDF)",
    papersH3OralPaper: "HSK {n} speaking sample, 3.0 format (PDF)", papersH3OralAudio: "Audio of that speaking sample (MP3)",
    papersNote: "Official papers belong to Chinese Testing International. Nadaku only links to them and does not copy their content.",
    loading: "Loading the paper…", part: "Part", question: "Question", of: "of", next: "Next", prev: "Previous",
    flag: "Flag", flagged: "Flagged", sheet: "Answer sheet", finishSection: "Finish section", finishExam: "Finish exam",
    unanswered: "questions unanswered. Finish this section anyway?", confirm: "Yes, finish", cancel: "Back to questions",
    timeUp: "Time is up; this section was handed in.", nextSection: "Next", begin: "Begin",
    sectionDone: "Section complete", playing: "Audio playing", played: "Finished playing", playN: "Play",
    replay: "Play again", listenOnly: "Listen, then answer. In the mock exam the audio cannot be replayed.",
    noBack: "The listening section only moves forward, like the real exam.",
    trueLbl: "True", falseLbl: "False", yourAnswer: "Your answer", correctAnswer: "Key", none: "blank",
    result: "Result", pass: "Pass", fail: "Not yet", perSection: "Score per section", perPart: "By part",
    review: "Review", onlyWrong: "Only wrong answers", showMore: "Show 10 more", tapOpen: "Tap a question to see the explanation.", addWords: "Add words from missed questions to review",
    wordsAdded: "words added to review", retry: "Retake mock exam", backExam: "Back to Exam",
    estimated: "The writing score is an automatic estimate (length and required words). Compare with the model answer.",
    sample: "Model answer", chars: "characters", target: "target", reading: "Reading time", writing: "Writing time",
    startWriting: "Start writing", storyHidden: "The story is hidden now. Write your summary.", useWord: "Use the word",
    useWords: "Use all of these words", typeHere: "Type with a pinyin keyboard…", tapTiles: "Tap the words in order",
    tapOrder: "Tap A, B, C in order", clear: "Clear", correctNow: "Correct", wrongNow: "Not quite",
    transcript: "Transcript", translation: "Translation", why: "Explanation", practiceMode: "Practice", simMode: "Mock exam", check: "Check answer",
    elapsed: "Time", score: "Score", scoreMax: "Max score", passedAt: "Pass mark", exitConfirm: "Leave? Your progress is saved and can be resumed.",
    exit: "Leave", sectionScore: "Section score", choose: "Choose a section to practise", picture: "Picture",
  },
};

const PART_ZH = ["", "第一部分", "第二部分", "第三部分", "第四部分"];

// Official and community sample papers: linked, never copied (the papers are (c) Chinese Testing International).
const OFFICIAL_PAPERS = {
  level: (n) => `http://download.chinesetest.cn/newhsk-site/model/HSK${n}_yj.pdf`,
  cti: "https://admin.chinesetest.cn/newhsk/godownload.do",
  lse: "https://www.lse.ac.uk/cibl/qualifications/test-resources",
  groningen: "https://www.confuciusgroningen.nl/hskhskk-test/sample-test-papers",
  shared: "https://bit.ly/ContohSoalHSKdanHSKK",
  h3trial: "https://hsk3demo-intl.chinesetest.cn",
  h3sample: "https://hsk-sample-1409982902.cos.ap-beijing.myqcloud.com/HSK3.0.zip",
  h3mock: "https://chine.in/hsk/mock-test-hsk-6-1/",
};

// The official HSK 3.0 sample set, one folder per level, in the Google Drive folder behind bit.ly/ContohSoalHSKdanHSKK
// (read on 2026-12-10: 26 files; the HSK 6 answer key there has the same 80 answers as the one in CTI's own package).
// Per level: the sample paper, its listening audio and its key; levels 3-6 also have the speaking sample and its audio.
const H3_DRIVE = {
  1: { folder: "1WjzY_dEtEch4rO_t_e7o5UiKjUcw69jg", paper: "13sVij-6Oc5lITjiCAUd-F6WuplBJVz5M", audio: "1WMgo0eUHhFFNI_oI8GyY0Y7auOpkh_bA", key: "1n4O88sNx18vwfVYVlcsXxPGK1iTBLjL3" },
  2: { folder: "1ko-vzU7ySCwQw42QLlPCEQ9saFLarDlw", paper: "1rHXBoQEipzzc8gpjxdzpPEawQLqpaOjr", audio: "1fWSpHakyMfD7UwoSi8oEaSxNleC1IxTc", key: "1uQAPVqppoKbq6KLhkt3Ntzzj1QjSoMbL" },
  3: { folder: "1LNCLN_LXuvnaZmKpFZV1fkTHI7JbeMs0", paper: "1EaqFZatmbGFV9hebYGVJUyX44b7V_-wg", audio: "1RrG3TEm0Pfdt3DT0Gr5vyCnbto06e1vX", key: "1aWXrrEReaX1-EOffNCz15ok2yuua07uU", oralPaper: "1e3caKqRjSsyNyTxoWm1PW0bh73StvRuV", oralAudio: "1RGp92DVeoUIfuTRxejMK5rFVb7WFMZfi" },
  4: { folder: "1SGqyNoBzuQd8trQYBPOPTJM1eUAGB3x7", paper: "1IL7fZjqSABGUbvI6NTG0ObtvbmqncCDT", audio: "1iU8Y_yCO0r8NCge8TgKZ6UIqHTS0lOoX", key: "1bBCT2ba861j8oEbUi6xn3FU8FPDubLYv", oralPaper: "1egDjE6GYKIJfAx5H6tvOM3G_GnsmGk6e", oralAudio: "1vFfDEdmXo_A01gKOMEQ1O1PJfkEpdAnv" },
  5: { folder: "1NAYgvoGJ7zWRsalsvsc_OQKZebzccq4A", paper: "1TbeFpOSk0theXRHoqor_hgvP6qc6Bpk-", audio: "1k6twMuzD1xPNKHJ5g78x83a-I1BiE3Gh", key: "1_QUY5vJbjhgxLxCNzmNXnpkq_Z78ZZao", oralPaper: "1nhfHx1JWKu9rhUSAd5CsEL0FQOcZZttb", oralAudio: "1uyli1KAerUV9J-VHvzQCC0nLcF0hd3q7" },
  6: { folder: "1p0itEL_1ZUSV4rl-dcNWphoC1a3dwE0b", paper: "1uqMuuHOyZgrUdUYnwL9JdjxSywiGGWUZ", audio: "1s7CsvMknfajIhPjKb9WH9G0OpTrpwCij", key: "1ZwHETVU8ZFR7vR_UO6_B8cmnkuLItdbY", oralPaper: "1tkKrdsb8BQecjzIsLcsfpLrrD0ywfRg-", oralAudio: "1Y6o4phftwGNayRPvvg4NU9UM0TYE2Ip9" },
};
const driveFile = (id) => `https://drive.google.com/file/d/${id}/view`;
const driveFolder = (id) => `https://drive.google.com/drive/folders/${id}`;

function officialPapersHtml(level, set = "A") {
  const link = (href, label) => `<li><a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a></li>`;
  const drive = H3_DRIVE[level];
  // In the 3.0 format: the sample paper of this level file by file, so the audio opens without the 395 MB package.
  const driveLinks = drive ? [["paper", "papersH3Paper"], ["audio", "papersH3Audio"], ["key", "papersH3Key"], ["oralPaper", "papersH3OralPaper"], ["oralAudio", "papersH3OralAudio"]]
    .filter(([file]) => drive[file]).map(([file, key]) => link(driveFile(drive[file]), et(key).replace("{n}", level))).join("") : "";
  return `<section class="card papers-card">
    <details${set === EXAM_H3 ? " open" : ""}>
      <summary><h2 class="h3">${et("papersTitle")}</h2></summary>
      <p class="small muted tight">${et("papersSub")}</p>
      <ul class="papers-list">
        ${set === EXAM_H3 ? link(OFFICIAL_PAPERS.h3trial, et("papersH3Trial")) + driveLinks + link(OFFICIAL_PAPERS.h3sample, et("papersH3Sample")) + (level === 6 ? link(OFFICIAL_PAPERS.h3mock, et("papersH3Mock")) : "")
    : link(OFFICIAL_PAPERS.level(level), et("papersLevel").replace("{n}", level)) + (drive ? link(driveFolder(drive.folder), et("papersH3Folder").replace("{n}", level)) : "")}
        ${link(OFFICIAL_PAPERS.cti, et("papersAudio"))}
        ${link(OFFICIAL_PAPERS.lse, et("papersLse"))}
        ${link(OFFICIAL_PAPERS.groningen, et("papersGroningen"))}
        ${link(OFFICIAL_PAPERS.shared, et("papersShared"))}
      </ul>
      ${set === EXAM_H3 ? `<p class="tight papers-inapp"><a class="btn small" id="papers-inapp" href="#exam/official/${level >= 7 ? "7-9" : level}">${et("papersInApp").replace("{n}", level >= 7 ? "7–9" : level)}</a></p>` : ""}
      <p class="tiny muted">${et("papersNote")}</p>
    </details>
  </section>`;
}

// What the HSK 3.0 paper of each level asks, next to the 2.0 paper of the same level. Level 6 is in EXAM_TEXT (h3Points).
const H3_POINTS = {
  id: {
    1: [
      "40 soal seperti format lama: Mendengar 20 (sekitar 12 menit, tiap audio diputar dua kali) dan Membaca 20 (20 menit). Tidak ada bagian menulis; semua teks memakai pinyin.",
      "Soal benar/salah dengan gambar tidak ada lagi. Mendengar: pilih gambar untuk kalimat, pilih jawaban untuk pertanyaan, pilih gambar untuk percakapan, lalu kalimat pendek dengan satu pertanyaan.",
      "Membaca: kalimat ke gambar, pasangan tanya-jawab, isi kata dari kotak, lalu teks pendek dengan pertanyaan ★. Baca pertanyaan ★ dulu, baru teksnya.",
    ],
    2: [
      "60 soal: Mendengar 25 (sekitar 17 menit, diputar dua kali), Membaca 25 (25 menit) dan, baru di level ini, Menulis 10 (10 menit).",
      "Menulis: 5 soal memilih bagian karakter (misalnya 女 + 马 = 妈) dan 5 soal menulis satu karakter dari pinyin. Mulai biasakan mengetik karakter dengan keyboard pinyin.",
      "Soal benar/salah tidak ada lagi. Membaca ditutup dengan teks pendek dan pertanyaan ★: cari kata kunci pertanyaan di dalam teks.",
    ],
    3: [
      "70 soal (format lama 80): Mendengar 30 (sekitar 23 menit, diputar dua kali), Membaca 30 (30 menit), Menulis 10 (20 menit).",
      "Menulis: 5 karakter dari pinyin, lalu 5 kalimat dari gambar dengan kata yang diberikan. Menyusun kata menjadi kalimat tidak ada lagi.",
      "Kalimat dari gambar: tulis kalimat lengkap yang memakai kata itu, cocok dengan gambar, dan diakhiri 。 atau ？. Satu kalimat benar lebih aman daripada kalimat panjang.",
      "Membaca bagian 3: sebagian teks punya dua pertanyaan. Jawaban mengikuti urutan teks.",
    ],
    4: [
      "70 soal (format lama 100): Mendengar 32 (sekitar 20 menit, diputar sekali), Membaca 32 (30 menit), Menulis 6 (25 menit).",
      "Mendengar: 14 percakapan pendek, lalu percakapan panjang dan monolog dengan beberapa soal untuk satu rekaman. Baca pilihan sebelum audio mulai.",
      "Membaca: isi kata (10), teks pendek dengan pertanyaan ★ (15), lalu isi kalimat ke dalam teks (7). Soal menyusun kalimat A-B-C tidak ada lagi.",
      "Menulis: 5 kalimat dari gambar, lalu satu teks pendek minimal 80 karakter (pesan, catatan, e-mail). Jawab setiap butir yang diminta tugasnya.",
    ],
    5: [
      "72 soal (format lama 100): Mendengar 35 (sekitar 25 menit, diputar sekali), Membaca 35 (35 menit), Menulis 2 (40 menit).",
      "Membaca: isi kata atau kalimat (10), menyusun lima paragraf menjadi satu teks (10), lalu teks panjang (15). Untuk urutan paragraf, cari paragraf pembuka dulu, lalu ikuti kata penghubung dan kata ganti.",
      "Menulis: cerita dari empat gambar minimal 100 karakter dan karangan topik minimal 200 karakter; sisihkan sekitar 15 dan 25 menit. Menyusun kata menjadi kalimat tidak ada lagi.",
      "Mendengar bagian 2: satu rekaman untuk 2-3 soal. Urutan soal mengikuti urutan rekaman.",
    ],
    7: [
      "84 soal tertulis: Mendengar 40 (sekitar 33 menit, diputar sekali), Membaca 40 (50 menit), Menulis 2 (55 menit), Menerjemahkan 2 (35 menit). Kertas resmi masih punya terjemahan lisan dan berbicara (7 soal) yang belum ada di simulasi ini.",
      "Mendengar bagian 1: lima pernyataan tercetak per berita, ditandai √ (sesuai), × (tidak sesuai) atau 〇 (tidak disebut). Baca dulu sebelum audio mulai. Bagian 2 dan 3: soal pilihan hanya terdengar; kalimat rumpang tercetak, dan kata yang hilang diambil dari rekaman.",
      "Membaca: teks panjang (21), lima paragraf untuk diurutkan dengan satu paragraf pengecoh dan satu yang sudah ditempatkan (5), lalu jawaban singkat maksimal 10 karakter dari isi teks (14).",
      "Menulis: uraikan dan analisis sebuah grafik dalam 200+ karakter (15 menit), lalu karangan argumentatif 600+ karakter (40 menit). Menerjemahkan: dua teks dari bahasamu ke bahasa Mandarin; utamakan makna yang lengkap sebelum memperindah gaya.",
    ],
  },
  en: {
    1: [
      "40 questions as before: Listening 20 (about 12 minutes, each recording played twice) and Reading 20 (20 minutes). No writing section; every text has pinyin.",
      "The true/false picture questions are gone. Listening: choose the picture for a sentence, the reply to a question, the picture for a dialogue, then a short sentence with one question.",
      "Reading: sentence to picture, question and reply pairs, a word bank, then short texts with a ★ question. Read the ★ question first, then the text.",
    ],
    2: [
      "60 questions: Listening 25 (about 17 minutes, played twice), Reading 25 (25 minutes) and, new at this level, Writing 10 (10 minutes).",
      "Writing: 5 questions on character components (for example 女 + 马 = 妈) and 5 on writing one character from its pinyin. Get used to typing characters with a pinyin keyboard.",
      "True/false questions are gone. Reading ends with short texts and a ★ question: look for the key word of the question in the text.",
    ],
    3: [
      "70 questions (80 in the old format): Listening 30 (about 23 minutes, played twice), Reading 30 (30 minutes), Writing 10 (20 minutes).",
      "Writing: 5 characters from pinyin, then 5 sentences about a picture with a given word. Putting words in order is gone.",
      "Picture sentences: write one full sentence that uses the word, fits the picture and ends with 。 or ？. One correct sentence is safer than a long one.",
      "Reading part 3: some texts carry two questions. The answers follow the order of the text.",
    ],
    4: [
      "70 questions (100 in the old format): Listening 32 (about 20 minutes, played once), Reading 32 (30 minutes), Writing 6 (25 minutes).",
      "Listening: 14 short dialogues, then longer dialogues and talks with several questions for one recording. Read the options before the audio starts.",
      "Reading: word blanks (10), short texts with a ★ question (15), then sentences to put back into a text (7). Ordering sentences A-B-C is gone.",
      "Writing: 5 picture sentences, then one short text of at least 80 characters (a message, a note, an e-mail). Answer every point the task asks for.",
    ],
    5: [
      "72 questions (100 in the old format): Listening 35 (about 25 minutes, played once), Reading 35 (35 minutes), Writing 2 (40 minutes).",
      "Reading: word or sentence blanks (10), five paragraphs to put in order (10), then long texts (15). For paragraph order, find the opening paragraph first, then follow the linking words and pronouns.",
      "Writing: a story from four pictures of at least 100 characters and a topic essay of at least 200 characters; plan about 15 and 25 minutes. Putting words in order is gone.",
      "Listening part 2: one recording for 2-3 questions. The questions follow the order of the recording.",
    ],
    7: [
      "84 written questions: Listening 40 (about 33 minutes, played once), Reading 40 (50 minutes), Writing 2 (55 minutes), Translation 2 (35 minutes). The official paper also has oral translation and speaking (7 questions), which this mock does not have yet.",
      "Listening part 1: five printed statements per news item, marked √ (matches), × (does not match) or 〇 (not mentioned). Read them before the recording starts. Parts 2 and 3: choice questions are only heard; sentences with a gap are printed, and the missing words come from the recording.",
      "Reading: long texts (21), five paragraphs to put in order with one paragraph that does not belong and one already placed (5), then short answers of at most 10 characters from the text (14).",
      "Writing: describe and analyse a chart in 200+ characters (15 minutes), then an argumentative essay of 600+ characters (40 minutes). Translation: two texts from your language into Chinese; get the whole meaning across before polishing the style.",
    ],
  },
};

function h3Points(level) {
  return (H3_POINTS[state.lang] || H3_POINTS.en)[level] || et("h3Points");
}

function et(key) {
  return EXAM_TEXT[state.lang][key] ?? EXAM_TEXT.en[key] ?? key;
}

// ---------- data loading ----------
let examLoading = null;

function loadScriptOnce(src, globalName) {
  if (typeof window[globalName] !== "undefined" || (globalName === "EXAM_PAPERS" && typeof EXAM_PAPERS !== "undefined")
    || (globalName === "EXAM_PAPERS_B" && typeof EXAM_PAPERS_B !== "undefined") || (globalName === "EXAM_PAPERS_H3" && typeof EXAM_PAPERS_H3 !== "undefined")
    || (globalName === "EXAM_PAPERS_H3_LOW" && typeof EXAM_PAPERS_H3_LOW !== "undefined")
    || (globalName === "EXAM_PAPERS_H3_HIGH" && typeof EXAM_PAPERS_H3_HIGH !== "undefined")
    || (globalName === "PICTURES" && typeof PICTURES !== "undefined")) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`could not load ${src}`));
    document.head.appendChild(script);
  });
}

// The syllabus + resources page: two files that load only when the page is opened.
// SYLLABUS is a const, so it is not on window; the promise is kept instead.
let resourcesLoading = null;

function loadResources() {
  if (!resourcesLoading) {
    resourcesLoading = Promise.all([
      typeof SYLLABUS !== "undefined" ? Promise.resolve() : loadScriptOnce("syllabus_data.js", "SYLLABUS"),
      loadScriptOnce("exam_resources.js", "renderExamResources")
    ]).catch((error) => {
      resourcesLoading = null;
      throw error;
    });
  }
  return resourcesLoading;
}

// The syllabus browser and the syllabus flashcards build on the resources page (level names, numbers, links).
// The promise is kept, so a page drawn twice in a row does not load the file twice.
let syllabusPagesLoading = null;

function loadSyllabusPages() {
  if (!syllabusPagesLoading) {
    syllabusPagesLoading = loadResources().then(() => loadScriptOnce("exam_syllabus.js", "renderSyllabusBrowser"))
      .then(() => loadScriptOnce("exam_level.js", "renderMyLevel")).catch((error) => {
      syllabusPagesLoading = null;
      throw error;
    });
  }
  return syllabusPagesLoading;
}

function loadExamData() {
  if (!examLoading) {
    examLoading = Promise.all([
      loadScriptOnce("pictures.js", "PICTURES"),
      loadScriptOnce("exam.js", "EXAM_PAPERS"),
      loadScriptOnce("exam_b.js", "EXAM_PAPERS_B").catch(() => null),
      loadScriptOnce("exam_h3.js", "EXAM_PAPERS_H3").catch(() => null),
      loadScriptOnce("exam_h3_low.js", "EXAM_PAPERS_H3_LOW").catch(() => null),
      loadScriptOnce("exam_h3_high.js", "EXAM_PAPERS_H3_HIGH").catch(() => null),
      loadScriptOnce("exam_h3_more.js", "EXAM_PAPERS_H3_MORE").catch(() => null),
      // The question bank of the mixed 3.0 paper and the guide to passing: only the Exam pages need them.
      loadScriptOnce("exam_bank.js", "mixPaperData").catch(() => null),
      loadScriptOnce("exam_guide.js", "renderExamGuide").catch(() => null),
      // The 3.0 strategy course and the forecast of the real result.
      loadScriptOnce("exam_course3.js", "renderCourse3").catch(() => null),
      // The answer book: every question with its answer already written.
      loadScriptOnce("exam_answers.js", "renderAnswerBook").catch(() => null),
    ]);
  }
  return examLoading;
}

// ---------- paper model ----------
// Two original papers per level in the HSK 2.0 format: Set A (exam.js) and Set B (exam_b.js, different texts,
// same format). Every level also has a paper in the HSK 3.0 format (exam_h3.js for level 6, exam_h3_low.js for
// levels 1-5), kept as a third set, "H3", so that progress, attempts and the mistake notebook tell the two formats
// apart the same way they tell A from B. HSK 7-9 (exam_h3_high.js) is one paper for three levels and has no 2.0
// paper: it is kept as level 7, with the set "H3" only.
const EXAM_HIGH = 7;

function h3PaperData(level) {
  return (typeof EXAM_PAPERS_H3 !== "undefined" && EXAM_PAPERS_H3[level])
    || (typeof EXAM_PAPERS_H3_LOW !== "undefined" && EXAM_PAPERS_H3_LOW[level])
    || (typeof EXAM_PAPERS_H3_HIGH !== "undefined" && EXAM_PAPERS_H3_HIGH[level]) || null;
}

function hasOldPaper(level) {
  return typeof EXAM_PAPERS !== "undefined" && !!EXAM_PAPERS[level];
}

// The levels of the Exam page: the six of the app, and HSK 7-9 once its paper is loaded.
function examLevels() {
  return h3PaperData(EXAM_HIGH) ? [...LEVELS, EXAM_HIGH] : [...LEVELS];
}

function levelName(level) {
  return Number(level) === EXAM_HIGH ? "7–9" : String(level);
}

function hskName(level) {
  return `HSK ${levelName(level)}`;
}

function examSetAvailable(level, set) {
  if (set === EXAM_H3) {
    return !!h3PaperData(level);
  }
  if (set === EXAM_MORE) {
    return typeof EXAM_PAPERS_H3_MORE !== "undefined" && !!EXAM_PAPERS_H3_MORE[level];
  }
  return set === "B" ? typeof EXAM_PAPERS_B !== "undefined" && !!EXAM_PAPERS_B[level] : true;
}

// The format picked on the Exam page: "3" (HSK 3.0) where that paper exists, otherwise "2".
function examFormatFor(level) {
  if (!examSetAvailable(level, EXAM_H3)) {
    return "2";
  }
  return state.examFormat === "3" || !hasOldPaper(level) ? "3" : "2";
}

function examSetFor(level) {
  if (examFormatFor(level) === "3") {
    return EXAM_H3;
  }
  return state.examSet === "B" && examSetAvailable(level, "B") ? "B" : "A";
}

// "Set A", "Set B" or "3.0 format", for the places that name a paper.
function examSetLabel(set) {
  return set === EXAM_H3 ? et("fmt3Short") : set === EXAM_MORE ? et("fmt3More") : `${et("paperSet")} ${set || "A"}`;
}

// mix ({ round, v, pick }) asks for the 3.0 paper with its parts drawn from the question bank (exam_bank.js) instead
// of the fixed paper: the same sections, parts and counts, other questions.
function flattenPaper(level, set = examSetFor(level), mix = null) {
  const wanted = (set === "B" || set === EXAM_H3 || set === EXAM_MORE) && examSetAvailable(level, set) ? set : "A";
  const used = wanted === "A" && !hasOldPaper(level) && examSetAvailable(level, EXAM_H3) ? EXAM_H3 : wanted;
  const mixed = mix && used === EXAM_H3 && typeof mixPaperData === "function" ? mixPaperData(level, mix) : null;
  const paper = mixed || (used === EXAM_H3 ? h3PaperData(level) : used === EXAM_MORE ? EXAM_PAPERS_H3_MORE[level]
    : used === "B" ? EXAM_PAPERS_B[level] : EXAM_PAPERS[level]);
  let n = 0;
  const sections = paper.sections.map((section) => {
    const questions = [];
    section.parts.forEach((part) => {
      part.blocks.forEach((block, b) => {
        const items = EXAM_SUBJECTIVE.has(block.kind) && !block.items ? [block] : block.items;
        items.forEach((item, i) => {
          n += 1;
          questions.push({
            key: `${section.id}${part.part}-${b}-${i}`, n, sec: section.id, part: part.part, kind: block.kind,
            ins: block.ins || part.ins, block, item, index: i, first: i === 0,
            // A question of a mixed paper remembers the paper it comes from ("A|L2-1-3"), for the mistake notebook,
            // and its id in the question bank, for the history of what was answered.
            ...(block.origin && block.origin[i] ? { origin: block.origin[i] } : {}),
            ...(block.bid && block.bid[i] ? { bid: block.bid[i] } : {}),
          });
        });
      });
    });
    return { id: section.id, minutes: section.minutes, questions };
  });
  return { level, set: used, total: paper.total, pass: paper.pass, plays: paper.plays, sections, ...(mixed ? { mix } : {}) };
}

// ---------- picking parts ----------
// A choice of parts is a map of section id to the part numbers kept: { L: [1, 3], W: [2] }. A section that is
// not in the map is left out.
function paperParts(paper) {
  return Object.fromEntries(paper.sections.map((s) => [s.id, [...new Set(s.questions.map((q) => q.part))]]));
}

function partsAreAll(paper, parts) {
  const all = paperParts(paper);
  return !parts || Object.keys(all).every((id) => all[id].every((part) => (parts[id] || []).includes(part)));
}

// The paper cut down to the chosen parts. Question numbers stay those of the whole paper. Each section keeps the
// share of its time that its kept questions weigh (a 300-character essay weighs more than a 150-character note).
function cutPaper(paper, parts) {
  if (!parts) {
    return paper;
  }
  const sections = [];
  for (const section of paper.sections) {
    const keep = new Set(parts[section.id] || []);
    const kept = section.questions.filter((q) => keep.has(q.part));
    if (!kept.length) {
      continue;
    }
    const weight = (list) => list.reduce((sum, q) => sum + questionWeight(q), 0);
    const share = kept.length === section.questions.length ? 1 : weight(kept) / Math.max(1e-9, weight(section.questions));
    sections.push({
      ...section,
      minutes: Math.max(1, Math.ceil(section.minutes * share - 1e-9)),
      questions: kept.map((q, i) => ({ ...q, first: q.first || i === 0 || kept[i - 1].block !== q.block })),
    });
  }
  return { ...paper, sections };
}

// "Simulation", "Partial mock", "Practice" or "Redo": what a run is called.
// The attempts that are kept: the last 20 of any kind, and the last 6 full mocks even when drills came after them
// (the history and the readiness estimate are read from the full mocks).
function keepExamAttempts(attempts) {
  const recent = new Set(attempts.slice(-20));
  const mocks = new Set(attempts.filter((a) => a.mode === "full").slice(-6));
  return attempts.filter((a) => recent.has(a) || mocks.has(a));
}

function examModeLabel(run) {
  return run.only ? et("mbRedoMode") : run.mode === "practice" ? et("practiceMode") : run.mode === "custom" ? et("partialMode") : et("simMode");
}

function examKey(q) {
  return q.item.ans;
}

function normalizeZh(text) {
  return String(text || "").replace(/[。！？，、\s.!?,]/g, "");
}

// A typed answer of HSK 7-9 (the missing words of a sentence, a short answer of at most ten characters) is right
// when it is short enough, holds no piece the key rules out and holds every piece of one accepted wording.
function typedNorm(text) {
  return String(text || "").replace(/[。！？，、；：\s.!?,;:]/g, "");
}

function typedTooLong(item, response) {
  return [...typedNorm(response)].length > (item.max || 10);
}

function typedRight(item, response) {
  const answer = typedNorm(response);
  if (!answer || typedTooLong(item, response)) {
    return false;
  }
  if ((item.reject || []).some((piece) => answer.includes(typedNorm(piece)))) {
    return false;
  }
  return item.accept.some((pieces) => pieces.every((piece) => answer.includes(typedNorm(piece))));
}

function charCount(text) {
  return [...String(text || "").replace(/\s/g, "")].length;
}

// Writing tasks need a real attempt: under 20% of the target length earns no
// length credit, so a one-character "essay" cannot collect points.
function lengthFactor(length, target) {
  if (length >= target * 0.8) {
    return 1;
  }
  if (length >= target * 0.5) {
    return 0.6;
  }
  return length >= target * 0.2 ? 0.3 : 0;
}

// Returns a score 0..1 for one question.
function scoreExamQuestion(q, response) {
  if (response === undefined || response === null || response === "") {
    return 0;
  }
  const key = examKey(q);
  switch (q.kind) {
    case "arrange":
      return key.map(normalizeZh).includes(normalizeZh(response)) ? 1 : 0;
    case "char_write":
      return String(response).trim() === key ? 1 : 0;
    case "order":
      return String(response).toUpperCase() === String(key).toUpperCase() ? 1 : 0;
    case "sentence_write": {
      const text = String(response);
      if (!text.includes(q.item.word)) {
        return 0;
      }
      return charCount(text) >= 6 && /[。！？]$/.test(text.trim()) ? 1 : 0.5;
    }
    case "essay": {
      const text = String(response);
      const lengthPart = lengthFactor(charCount(text), 80);
      if (q.item.words) {
        const used = q.item.words.filter((w) => text.includes(w)).length / q.item.words.length;
        return Math.round(lengthPart * (0.4 + 0.6 * used) * 100) / 100;
      }
      return lengthPart;
    }
    case "compose": {
      // HSK 3.0 writing: a stated minimum length and a frame (the points the task asks for, linking words).
      const text = String(response);
      const length = charCount(text);
      const min = q.item.min;
      const lengthPart = length >= min ? 1 : length >= min * 0.8 ? 0.8 : length >= min * 0.5 ? 0.5 : length >= min * 0.2 ? 0.25 : 0;
      const points = q.item.points || [];
      const covered = points.length ? points.filter((group) => group.some((w) => text.includes(w))).length / points.length : 1;
      return Math.round(lengthPart * (0.5 + 0.5 * covered) * 100) / 100;
    }
    case "summary": {
      const text = String(response);
      const length = charCount(text);
      const lengthPart = length > 520 ? 0.7 : lengthFactor(length, 400);
      const sampleBigrams = new Set();
      const sample = normalizeZh(q.item.sample);
      for (let i = 0; i < sample.length - 1; i += 1) {
        sampleBigrams.add(sample.slice(i, i + 2));
      }
      const mine = normalizeZh(text);
      let hits = 0;
      const seen = new Set();
      for (let i = 0; i < mine.length - 1; i += 1) {
        const bigram = mine.slice(i, i + 2);
        if (sampleBigrams.has(bigram) && !seen.has(bigram)) {
          seen.add(bigram);
          hits += 1;
        }
      }
      const coverage = Math.min(1, hits / Math.max(1, sampleBigrams.size * 0.3));
      return Math.round(lengthPart * (0.3 + 0.7 * coverage) * 100) / 100;
    }
    default:
      if (q.item.accept) {
        return typedRight(q.item, response) ? 1 : 0;
      }
      return response === key ? 1 : 0;
  }
}

function questionWeight(q) {
  // The 300-character essay of HSK 3.0 counts twice the 150-character practical text. A task can state its own
  // weight (the 80-character text of HSK 4 next to five one-sentence questions).
  return q.item.weight || (q.kind === "essay" ? 3 : q.kind === "compose" ? q.item.min / 150 : 1);
}

function sectionScore(section, responses) {
  let earned = 0;
  let possible = 0;
  for (const q of section.questions) {
    const w = questionWeight(q);
    earned += w * scoreExamQuestion(q, responses[q.key]);
    possible += w;
  }
  return Math.round((100 * earned) / Math.max(1, possible));
}

function examTotals(paper, responses) {
  const bySection = {};
  let total = 0;
  for (const section of paper.sections) {
    bySection[section.id] = sectionScore(section, responses);
    total += bySection[section.id];
  }
  return { bySection, total, passed: total >= paper.pass };
}

function partBreakdown(paper, responses) {
  const rows = [];
  for (const section of paper.sections) {
    const parts = new Map();
    for (const q of section.questions) {
      const row = parts.get(q.part) || { sec: section.id, part: q.part, kind: q.kind, right: 0, count: 0 };
      row.count += 1;
      row.right += scoreExamQuestion(q, responses[q.key]) >= 1 ? 1 : 0;
      parts.set(q.part, row);
    }
    rows.push(...parts.values());
  }
  return rows;
}

// ---------- mistake notebook ----------
// Every objective question answered wrong (mock exam or section practice) is kept in state.mistakes under
// "level|set|key". Two right answers clear it; a cleared entry stays as a record so that a merge with another
// device cannot bring it back.
const MISTAKE_CLEAR = 2;
const MISTAKE_REDO_MAX = 20;

function mistakeId(level, set, key) {
  return `${level}|${set}|${key}`;
}

function noteExamAnswer(level, set, q, response, now = Date.now()) {
  if (EXAM_SUBJECTIVE.has(q.kind) || response === undefined || response === null || response === "") {
    return null;
  }
  if (q.origin) {
    const [fromSet, fromKey] = q.origin.split("|");
    return noteExamAnswer(level, fromSet, { ...q, key: fromKey, origin: null }, response, now);
  }
  if (q.item && q.item.made) {
    // A question made on the spot from the sentence bank has no fixed place to come back to.
    return null;
  }
  if (!state.mistakes || typeof state.mistakes !== "object") {
    state.mistakes = {};
  }
  const id = mistakeId(level, set, q.key);
  const entry = state.mistakes[id];
  if (scoreExamQuestion(q, response) < 1) {
    state.mistakes[id] = { n: (entry ? entry.n : 0) + 1, ok: 0, r: response, at: now };
    return "wrong";
  }
  if (entry && entry.ok < MISTAKE_CLEAR) {
    state.mistakes[id] = { ...entry, ok: entry.ok + 1, at: now };
    return state.mistakes[id].ok >= MISTAKE_CLEAR ? "cleared" : "right";
  }
  return null;
}

function mistakeCounts() {
  const entries = Object.values(state.mistakes || {});
  const open = entries.filter((entry) => entry.ok < MISTAKE_CLEAR).length;
  return { open, fixed: entries.length - open };
}

// Open entries joined to their questions, grouped per paper ("6|A"), most missed first.
function mistakeGroups() {
  const groups = new Map();
  for (const [id, entry] of Object.entries(state.mistakes || {})) {
    if (entry.ok >= MISTAKE_CLEAR) {
      continue;
    }
    const [levelText, set, key] = id.split("|");
    const level = Number(levelText);
    if (!(hasOldPaper(level) || h3PaperData(level)) || !examSetAvailable(level, set)) {
      continue;
    }
    const groupId = `${level}|${set}`;
    if (!groups.has(groupId)) {
      const paper = flattenPaper(level, set);
      groups.set(groupId, { id: groupId, level, set, paper, byKey: new Map(paper.sections.flatMap((s) => s.questions).map((q) => [q.key, q])), rows: [] });
    }
    const group = groups.get(groupId);
    const q = group.byKey.get(key);
    if (q) {
      group.rows.push({ q, entry });
    }
  }
  const list = [...groups.values()].filter((group) => group.rows.length);
  for (const group of list) {
    group.rows.sort((a, b) => b.entry.n - a.entry.n || b.entry.at - a.entry.at);
  }
  return list.sort((a, b) => b.level - a.level || a.set.localeCompare(b.set));
}

// ---------- readiness: an estimate from the learner's own full mocks ----------
function examReadiness(level) {
  const h3 = examSetFor(level) === EXAM_H3;
  const attempts = (state.examAttempts || []).filter((a) => a.level === level && a.mode === "full" && a.scores && (a.set === EXAM_H3) === h3).slice(-3);
  if (!attempts.length) {
    return null;
  }
  const mean = (values) => Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
  const bySection = {};
  for (const id of Object.keys(attempts[attempts.length - 1].scores)) {
    bySection[id] = mean(attempts.map((a) => a.scores[id]).filter((value) => typeof value === "number"));
  }
  const weakest = Object.keys(bySection).sort((a, b) => bySection[a] - bySection[b])[0];
  return { count: attempts.length, total: mean(attempts.map((a) => a.total)), bySection, weakest };
}

// Whole days from today to state.examDate ("YYYY-MM-DD"); null when no date is set or it has passed.
function examDaysLeft(now = Date.now()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(state.examDate || "")) {
    return null;
  }
  const [year, month, day] = state.examDate.split("-").map(Number);
  const today = new Date(now);
  const days = Math.round((new Date(year, month - 1, day).getTime() - new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()) / 86400000);
  return days >= 0 ? days : null;
}

// ---------- progress persistence ----------
function loadExamProgress() {
  try {
    return JSON.parse(localStorage.getItem(EXAM_PROGRESS_KEY) || "null");
  } catch (err) {
    return null;
  }
}

function saveExamProgress(progress) {
  try {
    if (progress) {
      localStorage.setItem(EXAM_PROGRESS_KEY, JSON.stringify(progress));
    } else {
      localStorage.removeItem(EXAM_PROGRESS_KEY);
    }
  } catch (err) {
    /* storage full or blocked: the exam still runs in memory */
  }
}

// ---------- audio ----------
let examPlayToken = 0;
let examVoicesSettled = false;

// Chrome fills getVoices() only after "voiceschanged"; deciding before that dropped devices that do have a
// Chinese voice onto the word-by-word recordings. Wait for the list once (max 1.2 s), then decide.
function whenVoicesReady(callback) {
  if (examVoicesSettled || !("speechSynthesis" in window) || speechSynthesis.getVoices().length) {
    examVoicesSettled = true;
    callback();
    return;
  }
  let done = false;
  const finish = () => {
    if (done) {
      return;
    }
    done = true;
    examVoicesSettled = true;
    if (speechSynthesis.removeEventListener) {
      speechSynthesis.removeEventListener("voiceschanged", finish);
    }
    callback();
  };
  if (speechSynthesis.addEventListener) {
    speechSynthesis.addEventListener("voiceschanged", finish);
  }
  setTimeout(finish, 1200);
}

function examVoices() {
  const voices = "speechSynthesis" in window ? speechSynthesis.getVoices().filter((v) => /^zh/i.test(v.lang)) : [];
  const mainland = voices.filter((v) => /zh[-_]CN/i.test(v.lang));
  const pool = mainland.length ? mainland : voices;
  const female = pool.find((v) => /female|xiaoxiao|xiaoyi|huihui|yaoyao|ting|mei|xiaohan|xiaomo/i.test(v.name)) || pool[0];
  const male = pool.find((v) => /yunxi|yunyang|yunjian|kangkang|male|li-mu|yu-shu/i.test(v.name) && !/female/i.test(v.name)) || null;
  return { any: pool.length > 0, female, male };
}

function splitSpeaker(line) {
  const match = /^\s*([男女问])\s*[：:]\s*/.exec(line);
  return match ? { who: match[1], text: line.slice(match[0].length) } : { who: "", text: line };
}

// Per-character fallback for the recorded-word path: a character that is not a word on its own (今, 午, 符...)
// borrows its syllable from a word that contains it, instead of being skipped (which left holes in the
// sentence). Single-character recordings win over syllables cut from longer words; neutral-tone parts are skipped.
let examCharClips = null;

function charClipFor(ch) {
  if (!examCharClips) {
    examCharClips = new Map();
    const words = [...BY_HANZI.values()];
    for (const w of words) {
      if ([...w.hanzi].length === 1 && w.audio) {
        examCharClips.set(w.hanzi, audioClips(w.audio, w.hanzi)[0]);
      }
    }
    for (const w of words) {
      const chars = [...w.hanzi];
      if (chars.length < 2 || typeof w.audio !== "string") {
        continue;
      }
      const parts = audioClips(w.audio, w.hanzi);
      if (parts.length !== chars.length) {
        continue;
      }
      chars.forEach((c, k) => {
        if (!examCharClips.has(c) && !parts[k].light) {
          examCharClips.set(c, parts[k]);
        }
      });
    }
    // Last resort (今 in 今天, 李 in 行李): the word was recorded whole, but its pinyin says how this
    // character sounds, and a native recording of that syllable+tone usually exists.
    if (typeof SYLLABLE_SOURCES === "object") {
      for (const w of words) {
        const chars = [...w.hanzi];
        const syllables = typeof w.pinyin === "string" ? syllablesOf(w) : [];
        if (chars.length < 2 || syllables.length !== chars.length) {
          continue;
        }
        chars.forEach((c, k) => {
          const tone = toneOf(syllables[k]);
          const key = `${stripTone(syllables[k]).toLowerCase().replace("ü", "v")}${tone}`;
          if (!examCharClips.has(c) && tone >= 1 && tone <= 4 && SYLLABLE_SOURCES[key]) {
            examCharClips.set(c, audioClips(SYLLABLE_SOURCES[key], c)[0]);
          }
        });
      }
    }
  }
  return examCharClips.get(ch) || null;
}

function wordClipsFor(text) {
  const clips = [];
  const chars = [...text.replace(/[^\u4e00-\u9fff]/g, "")];
  let i = 0;
  while (i < chars.length) {
    let found = null;
    for (let len = Math.min(4, chars.length - i); len >= 1; len -= 1) {
      const candidate = BY_HANZI.get(chars.slice(i, i + len).join(""));
      if (candidate && candidate.audio) {
        found = candidate;
        break;
      }
    }
    if (found) {
      // the first clip of each word gets the between-word pause; syllables inside a word stay joined
      audioClips(found.audio, found.hanzi).forEach((clip, k) => clips.push({ ...clip, wordStart: k === 0 }));
      i += [...found.hanzi].length;
    } else {
      // 儿 after another character is the erhua suffix: it merges into the previous syllable, so it is not spoken alone
      const erhua = chars[i] === "儿" && i > 0;
      const single = erhua ? null : charClipFor(chars[i]);
      if (single) {
        clips.push({ ...single, wordStart: true });
      }
      i += 1;
    }
  }
  return clips;
}

// ---------- recorded-word fallback: gapless playback ----------
// The word recordings carry about 0.25 s of silence at each end, and playing them one <audio> element at a
// time adds a fetch + decode + start delay per word: a 7-word line took 19 s for 5 s of speech. So the clips
// are fetched and decoded in parallel, trimmed to the spoken part and scheduled back to back on one
// AudioContext timeline, with a short natural pause between words.
const EXAM_WORD_GAP = 0.08;
const EXAM_SYLLABLE_GAP = 0.015;
const EXAM_KEEP_BEFORE = 0.02;
const EXAM_KEEP_AFTER = 0.05;
const EXAM_FADE = 0.008;
const EXAM_CLIP_CACHE_MAX = 160;
const examClipCache = new Map();
let examAudioCtx = null;

function examAudioContext() {
  if (!examAudioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) {
      return null;
    }
    try {
      examAudioCtx = new Ctx();
    } catch (err) {
      return null;
    }
  }
  return examAudioCtx;
}

// Start and end (seconds) of the spoken part of a clip, from 10 ms RMS frames against the loudest frame.
function speechBounds(buffer) {
  const data = buffer.getChannelData(0);
  const frame = Math.max(1, Math.round(buffer.sampleRate * 0.01));
  const levels = [];
  for (let start = 0; start < data.length; start += frame) {
    let sum = 0;
    const end = Math.min(data.length, start + frame);
    for (let i = start; i < end; i += 1) {
      sum += data[i] * data[i];
    }
    levels.push(Math.sqrt(sum / (end - start)));
  }
  const loudest = Math.max(0, ...levels);
  if (!loudest) {
    return { start: 0, end: buffer.duration };
  }
  const threshold = loudest * 0.06;
  let first = levels.findIndex((level) => level >= threshold);
  let last = levels.length - 1;
  while (last > first && levels[last] < threshold) {
    last -= 1;
  }
  first = Math.max(0, first);
  return {
    start: Math.max(0, (first * frame) / buffer.sampleRate - EXAM_KEEP_BEFORE),
    end: Math.min(buffer.duration, ((last + 1) * frame) / buffer.sampleRate + EXAM_KEEP_AFTER),
  };
}

// Resolves to {buffer, start, end} or null (missing file, file:// page, decode error). Cached per file.
function loadExamClip(src) {
  const ctx = examAudioContext();
  if (!ctx) {
    return Promise.resolve(null);
  }
  if (!examClipCache.has(src)) {
    if (examClipCache.size >= EXAM_CLIP_CACHE_MAX) {
      examClipCache.delete(examClipCache.keys().next().value);
    }
    const job = fetch(src)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.arrayBuffer();
      })
      .then((bytes) => new Promise((resolve, reject) => ctx.decodeAudioData(bytes, resolve, reject)))
      .then((buffer) => ({ buffer, ...speechBounds(buffer) }))
      .catch(() => null);
    examClipCache.set(src, job);
  }
  return examClipCache.get(src);
}

// Lays decoded clips on one timeline: [{clip, at, offset, length, level}] plus the total length in seconds.
function planClipTimeline(loaded, clips) {
  const parts = [];
  let at = 0;
  loaded.forEach((clip, index) => {
    if (index > 0) {
      at += clips[index].wordStart === false ? EXAM_SYLLABLE_GAP : EXAM_WORD_GAP;
    }
    const length = clip.end - clip.start;
    parts.push({ clip, at, offset: clip.start, length, level: clips[index].light ? 0.55 : 1 });
    at += length;
  });
  return { parts, total: at };
}

function prefetchListening(lines) {
  if (examVoices().any || !examAudioContext()) {
    return;
  }
  lines.forEach((line) => wordClipsFor(splitSpeaker(line).text).forEach((clip) => loadExamClip(clip.src)));
}

function playClipList(clips, token, onDone) {
  const ctx = examAudioContext();
  if (!ctx || !clips.length) {
    playClipElements(clips, token, onDone);
    return;
  }
  const unlocked = ctx.state === "running"
    ? Promise.resolve()
    : Promise.race([ctx.resume().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 800))]);
  Promise.all([unlocked, ...clips.map((clip) => loadExamClip(clip.src))]).then(([, ...loaded]) => {
    if (token !== examPlayToken) {
      return;
    }
    if (ctx.state !== "running" || loaded.some((clip) => !clip)) {
      playClipElements(clips, token, onDone);
      return;
    }
    const { parts, total } = planClipTimeline(loaded, clips);
    const begin = ctx.currentTime + 0.05;
    const sources = [];
    let finished = false;
    const finish = () => {
      if (finished) {
        return;
      }
      finished = true;
      if (token === examPlayToken) {
        onDone();
      }
    };
    for (const part of parts) {
      const source = ctx.createBufferSource();
      source.buffer = part.clip.buffer;
      const gain = ctx.createGain();
      const start = begin + part.at;
      const fade = Math.min(EXAM_FADE, part.length / 4);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(part.level, start + fade);
      gain.gain.setValueAtTime(part.level, start + part.length - fade);
      gain.gain.linearRampToValueAtTime(0, start + part.length);
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(start, part.offset, part.length);
      sources.push(source);
    }
    sources[sources.length - 1].onended = finish;
    // safety net if onended never fires (tab suspended, old WebKit)
    setTimeout(finish, (total + 1.5) * 1000);
    // stopAudio() pauses everything in currentAudio; give it a handle that silences the whole line
    currentAudio.push({
      pause() {
        finished = true;
        sources.forEach((source) => {
          try {
            source.stop();
          } catch (err) {
            /* already stopped */
          }
        });
      },
    });
  });
}

// Old path, kept for browsers without Web Audio or when files cannot be fetched (e.g. index.html opened as a file).
function playClipElements(clips, token, onDone) {
  let index = 0;
  const next = () => {
    if (token !== examPlayToken) {
      return;
    }
    if (index >= clips.length) {
      onDone();
      return;
    }
    const clip = clips[index];
    index += 1;
    const audio = new Audio(clip.src);
    audio.volume = clip.light ? 0.55 : 1;
    audio.onended = next;
    audio.onerror = next;
    currentAudio.push(audio);
    const promise = audio.play();
    if (promise && promise.catch) {
      promise.catch(() => setTimeout(next, 50));
    }
  };
  next();
}

// ---------- spoken lines without dead air ----------
// Measured in the Windows app on 2026-12-11 (WebView2 158, Microsoft Huihui and Kangkang, 47 exam lines): the
// voice adds 0.78 to 0.84 s of silence after the last word of every line, the app waited another 0.45 s, and the
// next line needed 0.1 to 0.5 s to start, so two speakers were 1.5 to 2 s apart. The silence cannot be switched
// off, but it can be skipped: the voice reports each word as it speaks it, so once the last word is out the line
// is stopped and the next one starts. After the last word was reported, speech went on for 0.13 to 0.31 s per
// one-character word and 0.35 to 0.53 s per two-character word; EXAM_WORD_MS and EXAM_TAIL_KEEP leave at least
// 0.2 s on top of the longest of them.
const EXAM_LINE_GAP = 20; // ms between two lines of one recording (was 450)
const EXAM_QUESTION_GAP = 350; // ms before the question that follows a recording
const EXAM_START_DELAY = 200; // ms from the question being shown to its recording (was 500)
const EXAM_WORD_MS = 270; // per character of the last word, at rate 1
const EXAM_TAIL_KEEP = 260; // ms kept after the last word before the line is stopped
const EXAM_TAIL_MIN = 410; // a voice is only cut when it leaves at least this much silence...
const EXAM_TAIL_MAX = 1300; // ...and no more than this: more means its word reports do not follow the sound
const EXAM_TAIL_MARKS = 6; // word reports a line needs before its silence is taken as a measurement
const EXAM_WARM_TEXT = "我们明天一起去看电影吧";
const examVoiceTail = new Map(); // voice name -> ms of silence after its last word; 0 = never cut this voice

// The last word of a line when `mark` (a word report: {index, length}) is that word and it is plain Chinese:
// figures and Latin letters are spoken longer than they are written ("50%"), so those lines end by themselves.
function examLastWord(text, mark) {
  if (!mark || !mark.length) {
    return "";
  }
  const word = text.slice(mark.index, mark.index + mark.length);
  const rest = text.slice(mark.index + mark.length);
  return /^[\u4e00-\u9fff]+$/.test(word) && !/[\p{L}\p{N}]/u.test(rest) ? word : "";
}

// How long the last word takes to say, in ms.
function examWordMs(word, rate) {
  return ([...word].length * EXAM_WORD_MS) / Math.max(0.5, rate || 1);
}

// ms after the last word was reported at which the line may be stopped, or null: let the voice finish by itself.
// `tail` is the measured silence of the voice (undefined = not measured yet), `first` and `last` are word
// reports {at, index, length}. Reports that came faster than speech (all at once) never lead to a cut.
function examTailCut(text, rate, tail, first, last) {
  const word = examLastWord(text, last);
  if (!word || !(tail >= EXAM_TAIL_MIN)) {
    return null;
  }
  const chars = last.index - first.index;
  if (chars >= 3 && last.at - first.at < chars * 100) {
    return null;
  }
  return Math.round(examWordMs(word, rate) + EXAM_TAIL_KEEP);
}

// Takes the silence of a voice from a line that ended by itself. A value outside the plausible range switches the
// cut off for that voice for good (0), and the smallest value seen is the one that counts.
function noteExamTail(name, text, rate, last, endAt, marks) {
  const word = examLastWord(text, last);
  if (!word || marks < EXAM_TAIL_MARKS || examVoiceTail.get(name) === 0) {
    return;
  }
  const tail = Math.round(endAt - last.at - examWordMs(word, rate));
  if (tail < EXAM_TAIL_MIN || tail > EXAM_TAIL_MAX) {
    examVoiceTail.set(name, 0);
    return;
  }
  examVoiceTail.set(name, Math.min(tail, examVoiceTail.get(name) || tail));
}

// Speaks one utterance and calls onDone once: when it ended, failed, or was stopped after its last word.
function speakExamUtterance(utterance, token, onDone, cut = true) {
  const text = utterance.text;
  const name = utterance.voice ? utterance.voice.name : "";
  let first = null;
  let last = null;
  let marks = 0;
  let settled = false;
  let cutTimer = null;
  const settle = () => {
    if (settled) {
      return;
    }
    settled = true;
    clearTimeout(cutTimer);
    onDone();
  };
  utterance.onboundary = (event) => {
    if (event.name && event.name !== "word") {
      return;
    }
    const mark = { at: performance.now(), index: event.charIndex, length: event.charLength || 0 };
    first = first || mark;
    last = mark;
    marks += 1;
    clearTimeout(cutTimer);
    const wait = cut ? examTailCut(text, utterance.rate, examVoiceTail.get(name), first, last) : null;
    if (wait !== null) {
      cutTimer = setTimeout(() => {
        if (settled || token !== examPlayToken) {
          return;
        }
        // settled first: the stop below reports "interrupted" on this utterance, which must not count twice
        settled = true;
        speechSynthesis.cancel();
        onDone();
      }, wait);
    }
  };
  utterance.onend = () => {
    if (!settled && last) {
      noteExamTail(name, text, utterance.rate, last, performance.now(), marks);
    }
    settle();
  };
  utterance.onerror = settle;
  speechSynthesis.speak(utterance);
}

// Loads the Chinese voices before the first recording (the first line of a voice needed 1.1 to 1.3 s to start,
// later ones 0.1 to 0.5 s) and measures their silence, with a sentence nobody hears (volume 0).
let examVoicesWarm = false;
let examWarmLeft = 0; // silent sentences still waiting in the voice's queue

function warmExamVoices() {
  if (examVoicesWarm || !("speechSynthesis" in window)) {
    return;
  }
  whenVoicesReady(() => {
    const voices = examVoices();
    if (examVoicesWarm || !voices.any) {
      return;
    }
    examVoicesWarm = true;
    [...new Set([voices.female, voices.male].filter(Boolean))].forEach((voice) => {
      const utterance = new SpeechSynthesisUtterance(EXAM_WARM_TEXT);
      utterance.lang = "zh-CN";
      utterance.voice = voice;
      utterance.volume = 0;
      examWarmLeft += 1;
      speakExamUtterance(utterance, examPlayToken, () => {
        examWarmLeft -= 1;
      }, false);
    });
  });
}

// Speaks lines like "男：……" with different voices; calls onDone when finished (unless cancelled).
function speakExamLines(lines, level, token, onDone) {
  const rate = level <= 2 ? 0.82 : level <= 4 ? 0.9 : 0.98;
  let index = 0;
  let voices = null;
  const next = () => {
    if (token !== examPlayToken) {
      return;
    }
    if (index >= lines.length) {
      onDone();
      return;
    }
    const { who, text } = splitSpeaker(lines[index]);
    index += 1;
    if (!voices.any) {
      playClipList(wordClipsFor(text), token, () => setTimeout(next, 450));
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = rate;
    if (who === "男") {
      utterance.voice = voices.male || voices.female;
      utterance.pitch = voices.male ? 1 : 0.72;
    } else {
      utterance.voice = voices.female;
      utterance.pitch = who === "问" ? 0.95 : 1.05;
    }
    speakExamUtterance(utterance, token, () => setTimeout(next, index < lines.length && /^\s*问/.test(lines[index]) ? EXAM_QUESTION_GAP : EXAM_LINE_GAP));
  };
  whenVoicesReady(() => {
    voices = examVoices();
    if (examWarmLeft > 0) {
      // a real line never waits behind the silent warm-up sentences
      speechSynthesis.cancel();
    }
    next();
  });
}

function listeningScript(q) {
  const src = q.kind === "mc_group" ? q.block : q.item;
  let lines = [];
  if (q.kind === "mc_group") {
    lines = q.first ? [...(Array.isArray(src.audio) ? src.audio : [src.audio])] : [];
    // HSK 7-9 prints the statements to judge and the sentences to complete: those are read, not heard.
    if (!src.printed && !q.item.accept) {
      lines.push(`问：${q.item.q}`);
    }
    return lines;
  }
  if (q.kind === "pic_match" || q.kind === "pic_tf" || q.kind === "pic_choose") {
    return Array.isArray(q.item.zh) ? q.item.zh : [q.item.zh];
  }
  lines = Array.isArray(src.audio) ? [...src.audio] : [src.audio];
  if (q.item.q && q.kind === "mc") {
    lines.push(`问：${q.item.q}`);
  }
  return lines;
}

function isListening(q) {
  return q.sec === "L" && EXAM_LISTEN_KINDS.has(q.kind);
}

// ---------- shared rendering helpers ----------
function pictureSvg(id, size = 72) {
  const picture = typeof PICTURES !== "undefined" ? PICTURES[id] : null;
  if (!picture) {
    return "";
  }
  return `<svg class="pic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${et("picture")}">${picture.svg}</svg>`;
}

// The bar chart of the HSK 7-9 chart-writing task: rows of [label, percentage].
function chartHtml(chart) {
  const top = Math.max(1, ...chart.rows.map((row) => row[1]));
  return `<figure class="ex-chart" lang="zh-CN"><figcaption>${esc(chart.title)}</figcaption>
    ${chart.rows.map(([label, value]) => `<div class="ex-chart-row"><span>${esc(label)}</span><span class="ex-chart-track"><span class="ex-chart-bar" style="width:${Math.round((value / top) * 100)}%"></span></span><b>${value}%</b></div>`).join("")}
  </figure>`;
}

// The source text of a translation task, in the language of the interface.
function sourceText(item) {
  return state.lang === "id" ? item.source_id : item.source_en;
}

function zhLines(value) {
  const lines = Array.isArray(value) ? value : [value];
  return lines.map((line) => `<p class="ex-line" lang="zh-CN">${esc(line)}</p>`).join("");
}

function withPinyin(text, py, level) {
  if (level <= 2 && py) {
    return `<span class="ex-py">${esc(py)}</span><span lang="zh-CN">${esc(text)}</span>`;
  }
  return `<span lang="zh-CN">${esc(text)}</span>`;
}

function examTranslation(obj) {
  const primary = state.lang === "id" ? obj.id : obj.en;
  return primary ? esc(primary) : "";
}

function formatClock(seconds) {
  const s = Math.max(0, Math.round(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function sectionName(id) {
  return et(id);
}

// ---------- exam home ----------
function renderExamScreen(arg) {
  if (arg === "quick") {
    renderQuickQuiz();
    return;
  }
  if (arg && arg.startsWith("hskk") && typeof renderHskkScreen === "function") {
    renderHskkScreen(arg);
    return;
  }
  view.innerHTML = `<h1>${et("title")}</h1><p class="muted">${et("loading")}</p>`;
  if (arg === "resources") {
    // The router hands over the first part of the address only; the level comes after it.
    loadResources()
      .then(() => {
        if (location.hash.startsWith("#exam/resources")) {
          renderExamResources(location.hash.split("/")[2] || "");
        }
      })
      .catch(() => {
        view.innerHTML = `<h1>${et("title")}</h1><div class="card"><p id="res-fail">${et("resourcesFail")}</p></div>`;
      });
    return;
  }
  if (arg === "official") {
    // #exam/official/<level>/<page>: the official sample papers; the page reads the rest of the address itself.
    loadScriptOnce("exam_official.js", "renderOfficial")
      .then(() => {
        if (location.hash.startsWith("#exam/official")) {
          renderOfficial();
        }
      })
      .catch(() => {
        view.innerHTML = `<h1>${et("title")}</h1><div class="card"><p id="res-fail">${et("resourcesFail")}</p></div>`;
      });
    return;
  }
  if (arg === "grammar") {
    // #exam/grammar/<point or "quiz">: grammar practice for HSK 6; it reads the HSK 6 list of the syllabus pages.
    loadSyllabusPages()
      .then(() => loadSyllabusLists("6"))
      .then(() => loadScriptOnce("exam_grammar.js", "renderGrammar"))
      .then(() => {
        if (location.hash.startsWith("#exam/grammar")) {
          renderGrammar();
        }
      })
      .catch(() => {
        view.innerHTML = `<h1>${et("title")}</h1><div class="card"><p id="res-fail">${et("resourcesFail")}</p></div>`;
      });
    return;
  }
  if (arg === "dictation") {
    loadScriptOnce("dictation.js", "renderDictation")
      .then(() => {
        if (location.hash.startsWith("#exam/dictation")) {
          renderDictation();
        }
      })
      .catch(() => {
        view.innerHTML = `<h1>${et("title")}</h1><div class="card"><p id="res-fail">${et("resourcesFail")}</p></div>`;
      });
    return;
  }
  if (arg === "syllabus" || arg === "cards" || arg === "level") {
    // #exam/syllabus/<level>/<list>/<page>, #exam/cards/<level> and #exam/level: the pages read the rest of the address themselves.
    loadSyllabusPages()
      .then(() => {
        if (location.hash.startsWith(`#exam/${arg}`)) {
          (arg === "cards" ? renderSyllabusCards : arg === "level" ? renderMyLevel : renderSyllabusBrowser)();
        }
      })
      .catch(() => {
        view.innerHTML = `<h1>${et("title")}</h1><div class="card"><p id="res-fail">${et("resourcesFail")}</p></div>`;
      });
    return;
  }
  loadExamData()
    .then(() => {
      if (!location.hash.startsWith("#exam")) {
        return;
      }
      if (arg === "go") {
        runExamSession();
      } else if (arg === "result") {
        renderExamResult();
      } else if (arg === "mistakes") {
        renderMistakes();
      } else if (arg === "guide" && typeof renderExamGuide === "function") {
        renderExamGuide();
      } else if (arg === "answers" && typeof renderAnswerBook === "function") {
        renderAnswerBook();
      } else if (arg && arg.startsWith("course") && typeof renderCourse3 === "function" && typeof renderExamGuide === "function") {
        // The router hands over the first part of the address only; a lesson has its number after it.
        renderCourse3(location.hash.slice("#exam/".length));
      } else {
        renderExamHome();
      }
    })
    .catch(() => {
      view.innerHTML = `<h1>${et("title")}</h1><div class="card"><p>${esc(t("noAudio"))}</p></div>`;
    });
}

// Which part Nada's exam step points at on a given day. The speaking mock (HSKK, "S") takes its turn
// in the rotation, so listening, reading, writing and speaking all come up.
function examPickFor(paper, dayIndex) {
  const ids = paper.sections.map((s) => s.id).concat(typeof hskkHomeCardHtml === "function" ? ["S"] : []);
  return ids[((dayIndex % ids.length) + ids.length) % ids.length];
}

function renderExamHome(currentPanel) {
  const level = examLevels().includes(state.examLevel) ? state.examLevel : state.level;
  const paper = flattenPaper(level);
  const progress = loadExamProgress();
  const totalItems = paper.sections.reduce((sum, s) => sum + s.questions.length, 0);
  const totalMinutes = paper.sections.reduce((sum, s) => sum + s.minutes, 0);
  const h3 = paper.set === EXAM_H3;
  const attempts = (state.examAttempts || []).filter((a) => a.level === level && a.mode === "full" && (a.set === EXAM_H3) === h3).slice(-5).reverse();
  // When Nada's next step is "practise one exam section" or "practise your weakest part", that section becomes the one filled button
  // and the full mock exam steps back, so the page offers a single next action.
  const nadaNext = typeof guideSummary === "function" ? guideSummary().next : null;
  // With an exam date the step is the learner's weakest part; a full mock keeps "Start full mock" as the filled button.
  const nadaHere = nadaNext && level === state.level && !progress;
  const nadaSection = !nadaHere ? null
    : nadaNext.id === "weak" && paper.sections.some((s) => s.id === nadaNext.section) ? nadaNext.section
      : nadaNext.id === "exam" && !nadaNext.full ? examPickFor(paper, Math.floor(Date.now() / DAY)) : null;
  // When the next step is the mistake notebook, its button on the readiness card is the filled one.
  const nadaBook = Boolean(nadaHere) && nadaNext.id === "mistakes";
  // When the next step is a course lesson, the row of that lesson on the course card is the filled one.
  // The HSK 6 course follows the 2.0 paper, so in the 3.0 format its card gives way to the 3.0 guide.
  const nadaLesson = Boolean(nadaHere) && nadaNext.id === "lesson" && !h3;
  const nextTag = nadaSection && typeof gt === "function" ? `<small class="tile-next inline">${gt("next")}</small>` : "";
  // A mixed 3.0 paper: the switch shows only where the bank holds more than the fixed paper.
  const bank = h3 && typeof mixBankSize === "function" ? mixBankSize(level) : null;
  const mixReady = Boolean(bank) && bank.total > totalItems;
  // New questions are the rule; the fixed paper is what the learner has to ask for.
  const mixOn = mixReady && state.examFixed !== true;
  const allParts = paperParts(paper);
  // parts: the parts that will be sat ({ L: [1, 3] }), null for the whole paper.
  const mixNow = (parts = null) => (mixOn ? nextMix(level, parts) : null);
  const mixOfSection = (id) => mixNow({ [id]: allParts[id] });
  const seenCounts = mixReady && typeof mixSeenCounts === "function" ? mixSeenCounts(level) : null;
  view.innerHTML = `
    <h1>${et("title")}</h1>

    <div class="seg" role="radiogroup" aria-label="HSK">
      ${examLevels().map((lv) => `<button class="seg-btn ${lv === level ? "on" : ""}" role="radio" aria-checked="${lv === level}" data-level="${lv}">HSK <span>${levelName(lv)}</span></button>`).join("")}
    </div>
    ${level === 6 ? sixLinks() : ""}
    ${progress ? `
      <div class="card resume-card">
        <div><b>${et("resume")}: ${hskName(progress.level)} · ${examSetLabel(progress.set)}</b>
          <div class="muted small">${examModeLabel(progress)} · ${sectionName(progress.sections[progress.sectionIndex])} · ${et("question")} ${progress.qIndex + 1}</div></div>
        <div class="row"><button class="btn ghost small" id="discard">${et("discard")}</button><a class="btn small" href="#exam/go">${et("resume")}</a></div>
      </div>` : ""}
    ${examSetAvailable(level, EXAM_H3) && hasOldPaper(level) ? `<div class="seg format-seg" role="radiogroup" aria-label="${et("fmtLabel")}">
        ${[["2", "fmt2"], ["3", "fmt3"]].map(([format, key]) => `<button class="seg-btn ${(h3 ? "3" : "2") === format ? "on" : ""}" role="radio" aria-checked="${(h3 ? "3" : "2") === format}" data-format="${format}">${et(key)}</button>`).join("")}
      </div>
      <details class="format-info"><summary>${sprintText("Apa bedanya?", "What's the difference?")}</summary>
        <p class="small muted tight">${et("fmt3Sub")}</p></details>` : ""}
    <div class="jump-row">
      <nav class="exam-modes" aria-label="${et("jump")}">
        <button data-jump=".study-panel" type="button">${sprintText("Belajar", "Study")}</button>
        <button data-jump=".practice-card" type="button">${et("jumpPractice")}</button>
        <button data-jump=".paper-card" type="button">${et("jumpSim")}</button>
        ${typeof hskkHomeCardHtml === "function" ? `<button data-jump=".hskk-card" type="button">${et("jumpSpeak")}</button>` : ""}
      </nav>
      <div class="study-panel exam-panel">
      <nav class="study-tools" aria-label="${et("jumpResources")}">
      ${level === 6 && !h3 && typeof COURSE !== "undefined" ? `<a class="jump go" href="#course">${et("jumpCourse")} ${icon("arrow", 16)}</a>` : ""}
      ${h3 && typeof renderCourse3 === "function" && typeof renderExamGuide === "function" ? `<a class="jump go" id="jump-course3" href="#exam/course">${c3t("jump")} ${icon("arrow", 16)}</a>` : ""}
      ${h3 && typeof renderExamGuide === "function" ? `<a class="jump go" id="jump-guide" href="#exam/guide">${et("jumpGuide")} ${icon("arrow", 16)}</a>` : ""}
      ${mistakeCounts().open ? `<a class="jump go" href="#exam/mistakes">${et("mbTitle")} (${mistakeCounts().open}) ${icon("arrow", 16)}</a>` : ""}
      <a class="jump go" id="jump-grammar" href="#exam/grammar">${et("jumpGrammar")} ${icon("arrow", 16)}</a>
      <a class="jump go" id="jump-dictation" href="#exam/dictation">${et("jumpDictation")} ${icon("arrow", 16)}</a>
      </nav>
      <details class="hub-fold"><summary>${sprintText("Sumber & soal resmi", "Resources & official papers")}</summary>
        <nav class="study-tools" aria-label="${et("jumpResources")}">
      <a class="jump go" id="jump-official" href="#exam/official">${et("jumpOfficial")} ${icon("arrow", 16)}</a>
      ${typeof renderAnswerBook === "function" ? `<a class="jump go" id="jump-answers" href="#exam/answers">${abt("jump")} ${icon("arrow", 16)}</a>` : ""}
      <a class="jump go" id="jump-resources" href="#exam/resources">${et("jumpResources")} ${icon("arrow", 16)}</a>
      <a class="jump go" id="jump-cards" href="#exam/cards">${et("jumpCards")} ${icon("arrow", 16)}</a>
      <a class="jump go" id="jump-level" href="#exam/level">${et("jumpLevel")} ${icon("arrow", 16)}</a>
        </nav>
      </details>
    ${readinessCardHtml(level, paper, nadaBook)}
    ${h3 && typeof forecastCardHtml === "function" && typeof renderExamGuide === "function" ? forecastCardHtml(level) : ""}
    ${h3 ? `<section class="card h3-card">
      <details>
        <summary><h2 class="h3">${level === EXAM_HIGH ? et("h3Title7") : et("h3Title").replace("{n}", level)}</h2></summary>
        <ul class="papers-list">${h3Points(level).map((line) => `<li>${esc(line)}</li>`).join("")}</ul>
        ${typeof renderExamGuide === "function" ? `<p class="tight"><a class="small" href="#exam/guide">${et("guideLink")}</a></p>` : ""}
        ${level === 6 && typeof COURSE !== "undefined" ? `<a class="small" href="#course">${et("h3Course")}</a>` : ""}
      </details>
    </section>` : typeof courseHomeCardHtml === "function" ? courseHomeCardHtml(level, nadaLesson ? nadaNext.href : "") : ""}
    ${h3 && typeof course3CardHtml === "function" && typeof renderExamGuide === "function" ? course3CardHtml(level) : ""}
      </div>
      <div class="exam-panel">
    <section class="card paper-card" aria-label="${hskName(level)} ${et("paper")}">
      <div class="paper-head"><h2>${hskName(level)} <span class="muted">· ${examSetLabel(paper.set)}</span></h2>
        <span class="pill">${totalItems} ${et("items")} · ${totalMinutes} ${et("min")}</span></div>
      ${!h3 && examSetAvailable(level, "B") ? `<div class="seg seg-small set-seg" role="radiogroup" aria-label="${et("paperSet")}">
        ${["A", "B"].map((set) => `<button class="seg-btn ${set === paper.set ? "on" : ""}" role="radio" aria-checked="${set === paper.set}" data-set="${set}">${et("paperSet")} ${set}</button>`).join("")}
      </div>
      <p class="small muted tight">${et("setNote")}</p>` : ""}
      <table class="paper-table">
        <thead><tr><th>${et("sections")}</th><th class="num">${et("items")}</th><th class="num">${et("min")}</th><th class="num">${et("scoreMax")}</th></tr></thead>
        <tbody>${paper.sections.map((s) => `<tr><td>${sectionName(s.id)}</td><td class="num">${s.questions.length}</td><td class="num">${s.minutes}</td><td class="num">100</td></tr>`).join("")}</tbody>
        <tfoot><tr><td>${et("total")}</td><td class="num">${totalItems}</td><td class="num">${totalMinutes}</td><td class="num">${paper.total}</td></tr></tfoot>
      </table>
      <p class="small muted">${et("passLine")}: <b>${paper.pass}</b> / ${paper.total}${h3 ? ` · <span class="tiny">${et("pass3Note").replace("{pass}", paper.pass)}</span>` : ""}</p>
      ${level <= 2 && !h3 && typeof ht === "function" ? `<p class="small muted tight">${ht("hsk12Write")}</p>` : ""}
      ${level === EXAM_HIGH ? `<p class="small muted tight" id="note7">${et("note7")}</p>` : ""}
      ${mixReady ? `<label class="check-row mix-row"><input type="checkbox" id="mix-on" ${mixOn ? "checked" : ""}>
        <span><b>${et("mixOn")}</b><span class="small muted block">${et("mixSub").replace("{n}", bank.total).replace("{fixed}", totalItems).replace("{round}", ((state.mixRound || {})[level] || 0) + 1)}${bank.made ? ` ${et("mixSubMade").replace("{made}", bank.made)}` : ""}</span>${seenCounts ? `<span class="small muted block" id="mix-seen">${et("mixSeen").replace("{fresh}", `<b>${seenCounts.fresh}</b>`).replace("{right}", seenCounts.right).replace("{wrong}", seenCounts.wrong)}</span>` : ""}</span></label>` : ""}
      <button class="btn block${nadaSection || nadaBook || nadaLesson ? " ghost" : ""}" id="start-full">${icon("exam", 18)} ${et("startFull")}</button>
      <p class="small muted center tight">${et("startFullSub")}</p>
      ${typeof renderAnswerBook === "function" ? `<a class="btn ghost block" id="open-answers" href="#exam/answers">${icon("book", 18)} ${abt("open")}</a>` : ""}
    </section>
    ${officialPapersHtml(level, paper.set)}
    ${attempts.length ? `<section class="card">
      <h2 class="h3">${et("history")}</h2>
      <ul class="history">${attempts.map((a) => `
        <li><span>${new Date(a.date).toLocaleDateString(state.lang === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "short" })}</span>
          <span class="hist-bar"><span style="width:${Math.round((a.total / paper.total) * 100)}%" class="${a.passed ? "ok" : ""}"></span></span>
          <b>${a.total}</b><span class="pill tiny ${a.passed ? "green" : ""}">${a.passed ? et("pass") : et("fail")}</span></li>`).join("")}</ul>
    </section>` : ""}
    <p class="small muted note">${h3 ? et("note3").replace("{n}", levelName(level)).replace("{count}", totalItems) : et("note")}</p>
    </div>
    <div class="exam-panel">
    <section class="card practice-card" aria-label="${et("choose")}">
      <h2 class="h3">${et("practice")}</h2>
      <p class="small muted tight">${et("practiceSub")}</p>
      <div class="practice-row" role="group" aria-label="${et("choose")}">
        ${paper.sections.map((s) => `<button class="btn small${s.id === nadaSection ? " nada-pick" : " ghost"}" data-practice="${s.id}">${sectionName(s.id)}${s.id === nadaSection ? nextTag : ""}</button>`).join("")}
      </div>
      <details class="pick" id="pick">
        <summary><b>${et("pickTitle")}</b></summary>
        <p class="small muted tight">${et("pickSub")}</p>
        ${paper.sections.map((s) => `<fieldset class="pick-sec">
          <legend><label class="check-row"><input type="checkbox" data-pick-sec="${s.id}" checked> <b>${sectionName(s.id)}</b></label></legend>
          ${allParts[s.id].map((p) => {
            const list = s.questions.filter((q) => q.part === p);
            return `<label class="check-row pick-part"><input type="checkbox" data-pick="${s.id}:${p}" checked>
              <span><span lang="zh-CN">${PART_ZH[p]}</span> <span class="muted">${list[0].n}${list.length > 1 ? `–${list[list.length - 1].n}` : ""} · ${list.length} ${et("items")}</span>
              <span class="small muted block">${esc(list[0].ins[state.lang === "id" ? 0 : 1])}</span></span></label>`;
          }).join("")}
        </fieldset>`).join("")}
        <div class="row"><button class="btn ghost small" type="button" id="pick-all">${et("pickAll")}</button><button class="btn ghost small" type="button" id="pick-none">${et("pickNone")}</button></div>
        <p class="small tight" id="pick-sum" aria-live="polite"></p>
        <button class="btn block" type="button" id="pick-timed">${et("pickTimed")}</button>
        <button class="btn ghost block" type="button" id="pick-practice">${et("pickPractice")}</button>
      </details>
    </section>
    <a class="btn ghost block" href="#exam/quick">${icon("review", 18)} ${et("quick")}</a>
    </div>
    <div class="exam-panel">
    ${typeof hskkHomeCardHtml === "function" ? hskkHomeCardHtml(level, nadaSection === "S" ? nextTag : "") : ""}
    </div>
    </div>`;
  // Keep the selected task across changes of level, format, question bank or speaking set.
  // Panels stay mounted so choosing another task doesn't throw away part selections.
  let selected = currentPanel || (nadaSection ? ".practice-card" : nadaHere && nadaNext.full ? ".paper-card" : ".study-panel");
  const selectPanel = target => {
    selected = target;
    const panel = view.querySelector(target).closest(".exam-panel");
    view.querySelectorAll(".exam-panel").forEach(el => { el.hidden = el !== panel; });
    view.querySelectorAll("[data-jump]").forEach(el => el.setAttribute("aria-pressed", String(el.dataset.jump === target)));
  };
  bind("[data-jump]", el => selectPanel(el.dataset.jump));
  selectPanel(selected);
  bind("[data-set]", (el) => {
    state.examSet = el.dataset.set;
    saveState();
    renderExamHome(selected);
  });
  bind("[data-format]", (el) => {
    state.examFormat = el.dataset.format;
    saveState();
    renderExamHome(selected);
  });
  bind(".seg-btn[data-level]", (el) => {
    state.examLevel = Number(el.dataset.level);
    saveState();
    renderExamHome(selected);
  });
  const discard = document.getElementById("discard");
  if (discard) {
    discard.onclick = () => {
      saveExamProgress(null);
      renderExamHome(selected);
    };
  }
  bind("[data-ready-practice]", (el) => startExam(level, "practice", [el.dataset.readyPractice], paper.set, null, { mix: mixOfSection(el.dataset.readyPractice) }));
  document.getElementById("start-full").onclick = () => startExam(level, "full", paper.sections.map((s) => s.id), paper.set, null, { mix: mixNow() });
  bind("[data-practice]", (el) => startExam(level, "practice", [el.dataset.practice], paper.set, null, { mix: mixOfSection(el.dataset.practice) }));
  const mixSwitch = document.getElementById("mix-on");
  if (mixSwitch) {
    mixSwitch.onchange = () => {
      state.examFixed = !mixSwitch.checked;
      saveState();
      renderExamHome(selected);
    };
  }
  // The part picker: any set of parts, as a timed partial mock or as practice with the answers shown.
  const pickBoxes = () => [...view.querySelectorAll("[data-pick]")];
  const pickedParts = () => {
    const parts = {};
    for (const box of pickBoxes().filter((el) => el.checked)) {
      const [sec, part] = box.dataset.pick.split(":");
      (parts[sec] = parts[sec] || []).push(Number(part));
    }
    return parts;
  };
  const pickRefresh = () => {
    const parts = pickedParts();
    const cut = cutPaper(paper, parts);
    const count = cut.sections.reduce((sum, s) => sum + s.questions.length, 0);
    view.querySelectorAll("[data-pick-sec]").forEach((box) => {
      const mine = pickBoxes().filter((el) => el.dataset.pick.startsWith(`${box.dataset.pickSec}:`));
      box.checked = mine.some((el) => el.checked);
      box.indeterminate = box.checked && !mine.every((el) => el.checked);
    });
    document.getElementById("pick-sum").textContent = count
      ? et("pickSum").replace("{n}", count).replace("{min}", cut.sections.reduce((sum, s) => sum + s.minutes, 0)) : et("pickEmpty");
    document.getElementById("pick-timed").disabled = !count;
    document.getElementById("pick-practice").disabled = !count;
  };
  pickBoxes().forEach((box) => {
    box.onchange = pickRefresh;
  });
  view.querySelectorAll("[data-pick-sec]").forEach((el) => {
    el.onchange = () => {
      pickBoxes().filter((box) => box.dataset.pick.startsWith(`${el.dataset.pickSec}:`)).forEach((box) => {
        box.checked = el.checked;
      });
      pickRefresh();
    };
  });
  const pickSetAll = (on) => {
    pickBoxes().forEach((box) => {
      box.checked = on;
    });
    pickRefresh();
  };
  document.getElementById("pick-all").onclick = () => pickSetAll(true);
  document.getElementById("pick-none").onclick = () => pickSetAll(false);
  const pickStart = (timed) => {
    const parts = pickedParts();
    const whole = partsAreAll(paper, parts);
    const ids = paper.sections.map((s) => s.id).filter((id) => (parts[id] || []).length);
    startExam(level, !timed ? "practice" : whole ? "full" : "custom", ids, paper.set, null, { parts: whole ? null : parts, mix: mixNow(whole ? null : parts) });
  };
  document.getElementById("pick-timed").onclick = () => pickStart(true);
  document.getElementById("pick-practice").onclick = () => pickStart(false);
  pickRefresh();
  if (typeof hskkBindHome === "function") {
    hskkBindHome(() => renderExamHome(selected));
  }
}

// extra.parts: a choice of parts ({ L: [1, 3] }); extra.mix: a mixed 3.0 paper ({ round, v, pick }).
function startExam(level, mode, sectionIds, set = examSetFor(level), only = null, extra = {}) {
  saveExamProgress({
    level, set, mode, sections: sectionIds, sectionIndex: 0, qIndex: 0, responses: {}, flags: [],
    started: Date.now(), sectionStarted: null, spent: {}, played: {}, intro: true, noted: [],
    ...(only ? { only } : {}),
    ...(extra.parts ? { parts: extra.parts } : {}),
    ...(extra.mix ? { mix: extra.mix } : {}),
    // A drill started from a lesson of the 3.0 course carries the lesson it belongs to.
    ...(extra.lesson ? { lesson: extra.lesson } : {}),
  });
  if (location.hash === "#exam/go") {
    runExamSession();
  } else {
    location.hash = "#exam/go";
  }
}

// ---------- exam session ----------
let examTimer = null;

function runExamSession() {
  const progress = loadExamProgress();
  if (!progress) {
    renderExamHome();
    return;
  }
  if (progress.mix && (typeof mixUsable !== "function" || !mixUsable(progress.level, progress.mix))) {
    // The question bank changed since this mixed paper was drawn: its questions cannot be rebuilt.
    saveExamProgress(null);
    renderExamHome();
    return;
  }
  const whole = flattenPaper(progress.level, progress.set || "A", progress.mix || null);
  const paper = cutPaper(whole, progress.parts || null);
  const redo = Array.isArray(progress.only);
  if (redo) {
    // A redo of the mistake notebook: the same paper, cut down to the listed questions. A question taken out of
    // its group becomes the first of it, so the group's recording still plays.
    const keep = new Set(progress.only);
    for (const sec of paper.sections) {
      const kept = sec.questions.filter((q) => keep.has(q.key));
      sec.questions = kept.map((q, i) => ({ ...q, first: q.first || i === 0 || kept[i - 1].block !== q.block }));
    }
  }
  const sectionsById = Object.fromEntries(paper.sections.map((s) => [s.id, s]));
  if (redo || progress.parts) {
    progress.sections = progress.sections.filter((id) => sectionsById[id] && sectionsById[id].questions.length);
    if (!progress.sections.length) {
      saveExamProgress(null);
      location.hash = redo ? "#exam/mistakes" : "#exam";
      return;
    }
    progress.sectionIndex = Math.min(progress.sectionIndex, progress.sections.length - 1);
  }
  const practice = progress.mode === "practice";
  const noteAnswer = (q, persist) => {
    progress.noted = progress.noted || [];
    progress.counted = progress.counted || [];
    if (typeof noteExamSeen === "function") {
      // The question bank remembers every answered question, so the next draw brings other ones first.
      noteExamSeen(progress.level, paper.set, q, progress.responses[q.key]);
      if (persist) {
        saveState();
      }
    }
    if (persist && typeof guideActivity === "function" && !progress.counted.includes(q.key)) {
      // Nada's plan counts each checked question once: a redo towards the notebook step, section practice
      // towards "practise your weakest part".
      progress.counted.push(q.key);
      const today = guideActivity();
      const area = redo ? "redo" : `drill${q.sec}`;
      today[area] = (today[area] || 0) + 1;
      saveState();
    }
    if (!progress.noted.includes(q.key) && noteExamAnswer(progress.level, progress.set || "A", q, progress.responses[q.key])) {
      progress.noted.push(q.key);
      if (persist) {
        saveState();
      }
    }
  };
  let feedbackShown = false;

  const section = () => sectionsById[progress.sections[progress.sectionIndex]];
  const question = () => section().questions[progress.qIndex];
  const save = () => saveExamProgress(progress);

  function clearTimer() {
    if (examTimer) {
      clearInterval(examTimer);
      examTimer = null;
    }
  }

  function remainingSeconds() {
    const sec = section();
    const spent = (progress.spent[sec.id] || 0) + (progress.sectionStarted ? (Date.now() - progress.sectionStarted) / 1000 : 0);
    return sec.minutes * 60 - spent;
  }

  function pauseClock() {
    const sec = section();
    if (progress.sectionStarted) {
      progress.spent[sec.id] = (progress.spent[sec.id] || 0) + (Date.now() - progress.sectionStarted) / 1000;
      progress.sectionStarted = null;
    }
  }

  function tick() {
    const clock = document.getElementById("ex-clock");
    if (!clock || !location.hash.startsWith("#exam/go")) {
      clearTimer();
      return;
    }
    if (practice && state.timerOff) {
      clock.textContent = kt("paceOff");
      clock.classList.remove("low");
      return;
    }
    if (practice) {
      const spent = (progress.spent[section().id] || 0) + (progress.sectionStarted ? (Date.now() - progress.sectionStarted) / 1000 : 0);
      // Practice has no time limit: the clock shows the time used against the exam time and turns red past it.
      // A mistake redo holds only a few questions of the section, so it shows the time used alone.
      const limit = section().minutes * 60;
      clock.textContent = redo ? formatClock(spent) : `${formatClock(spent)} / ${formatClock(limit)}`;
      clock.classList.toggle("low", !redo && spent > limit);
      return;
    }
    const left = remainingSeconds();
    clock.textContent = formatClock(left);
    clock.classList.toggle("low", left < 300);
    if (left <= 0) {
      clearTimer();
      toast(et("timeUp"));
      finishSection();
    }
  }

  function sectionIntro() {
    clearTimer();
    stopAudio();
    document.body.classList.add("exam-focus");
    const sec = section();
    view.innerHTML = `
      <div class="ex-intro card">
        <p class="eyebrow">${hskName(progress.level)}${paper.set === EXAM_H3 ? ` · ${et("fmt3Short")}` : ""} · ${examModeLabel(progress)}${paper.mix ? ` · ${et("mixTag")}` : ""}</p>
        <h1>${sectionName(sec.id)}</h1>
        <p class="ex-intro-meta">${sec.questions.length} ${et("items")} · ${practice ? "" : `${sec.minutes} ${et("min")}`}</p>
        <ol class="ex-parts">${[...new Set(sec.questions.map((q) => q.part))].map((p) => {
          const q = sec.questions.find((x) => x.part === p);
          const nums = sec.questions.filter((x) => x.part === p).map((x) => x.n);
          return `<li><b lang="zh-CN">${PART_ZH[p]}</b> <span class="muted">${nums[0]}–${nums[nums.length - 1]}</span><br><span class="small">${esc(q.ins[state.lang === "id" ? 0 : 1])}</span></li>`;
        }).join("")}</ol>
        ${sec.id === "L" && !practice ? `<p class="small muted">${et("noBack")} ${progress.level <= 3 ? (state.lang === "id" ? "Setiap audio diputar dua kali." : "Each recording is played twice.") : (state.lang === "id" ? "Setiap audio diputar sekali." : "Each recording is played once.")}</p>` : ""}
        <button class="btn block" id="begin">${et("begin")}</button>
        ${redo ? "" : `<button class="btn ghost block small" id="skip-section" type="button">${et("skipSection")}</button>
        <p class="small muted center tight">${et("skipSectionSub")}</p>`}
        ${typeof guideAfterExamHtml === "function" ? guideAfterExamHtml() : ""}
      </div>`;
    const skipSection = document.getElementById("skip-section");
    if (skipSection) {
      skipSection.onclick = () => confirmDialog(et("skipSectionAsk").replace("{name}", sectionName(sec.id)), () => dropSection(sec.id), et("skipYes"));
    }
    if (sec.id === "L") {
      warmExamVoices();
    }
    document.getElementById("begin").onclick = () => {
      progress.intro = false;
      progress.sectionStarted = Date.now();
      save();
      showQuestion();
    };
    keyHandler = (e) => {
      if (e.key === "Enter") {
        document.getElementById("begin").click();
      }
    };
  }

  function answered(q) {
    const r = progress.responses[q.key];
    return r !== undefined && r !== null && r !== "";
  }

  function setResponse(q, value) {
    progress.responses[q.key] = value;
    save();
  }

  function headerHtml(q) {
    const sec = section();
    const pos = progress.qIndex + 1;
    return `
      <div class="ex-bar">
        <div class="ex-bar-left"><b>${hskName(progress.level)} · ${sectionName(sec.id)}</b><span class="muted small" lang="zh-CN">${PART_ZH[q.part]}</span></div>
        <div class="ex-bar-mid small">${et("question")} <b>${q.n}</b> <span class="muted">(${pos}/${sec.questions.length})</span></div>
        <div class="ex-bar-right">
          ${practice ? `<button type="button" class="ex-clock practice" id="ex-clock" title="${kt("paceToggle")}">--:--</button>`
    : `<span class="ex-clock" id="ex-clock" aria-label="${et("min")}">--:--</span>`}
          <button class="icon-btn" id="ex-sheet" aria-label="${et("sheet")}">${icon("chart", 18)}</button>
          <button class="icon-btn" id="ex-exit" aria-label="${et("exit")}">${icon("close", 18)}</button>
        </div>
      </div>
      <div class="progress thin" role="progressbar" aria-valuemin="0" aria-valuemax="${sec.questions.length}" aria-valuenow="${pos}"><div style="width:${(pos / sec.questions.length) * 100}%"></div></div>
      ${q.first || progress.qIndex === 0 || sec.questions[progress.qIndex - 1].part !== q.part ? `<p class="ex-ins">${esc(q.ins[state.lang === "id" ? 0 : 1])}</p>` : ""}`;
  }

  function choiceButtons(q, labels, opts = {}) {
    const current = progress.responses[q.key];
    return `<div class="ex-choices ${opts.grid ? "grid" : ""} ${opts.compact ? "compact" : ""}" role="radiogroup" aria-label="${et("question")} ${q.n}">
      ${labels.map((label, i) => {
        const value = opts.values ? opts.values[i] : i;
        const selected = current === value;
        return `<button class="ex-choice ${selected ? "on" : ""}" role="radio" aria-checked="${selected}" data-v="${i}">
          ${opts.noLetter ? "" : `<span class="ex-letter" aria-hidden="true">${opts.letters ? opts.letters[i] : EXAM_LETTERS[i]}</span>`}<span class="ex-choice-body">${label}</span></button>`;
      }).join("")}
    </div>`;
  }

  function tfButtons(q) {
    return choiceButtons(q, [`${icon("check", 18)} ${et("trueLbl")}`, `${icon("close", 18)} ${et("falseLbl")}`],
      { values: [true, false], noLetter: true, grid: true });
  }

  function audioPanel(q) {
    return `<div class="ex-audio" id="ex-audio" aria-live="polite">
      <span class="ex-audio-ic">${icon("listen", 22)}</span>
      <span id="ex-audio-state" class="small">${et("playing")}</span>
      ${practice ? `<button class="btn ghost small" id="ex-replay">${icon("sound", 16)} ${et("replay")}</button>` : ""}
    </div>`;
  }

  function bodyHtml(q) {
    const level = progress.level;
    const it = q.item;
    const block = q.block;
    const listen = isListening(q);
    const showStimulus = !listen || feedbackShown;
    switch (q.kind) {
      case "pic_tf":
        return `<div class="ex-pic-solo">${pictureSvg(it.pic, 120)}</div>
          ${listen ? audioPanel(q) : `<p class="ex-word">${withPinyin(it.zh, it.py, level)}</p>`}
          ${tfButtons(q)}`;
      case "pic_choose":
        return `${audioPanel(q)}${choiceButtons(q, it.pics.map((p) => pictureSvg(p, 72)), { grid: true })}`;
      case "pic_match": {
        const pics = `<div class="ex-pic-grid">${block.pics.map((p, i) => `<figure><span class="ex-letter">${EXAM_LETTERS[i]}</span>${pictureSvg(p, 56)}</figure>`).join("")}</div>`;
        const stem = listen ? audioPanel(q) : `<p class="ex-stem">${withPinyin(it.zh, it.py, level)}</p>`;
        return `${pics}${stem}${choiceButtons(q, block.pics.map((_, i) => EXAM_LETTERS[i]), { grid: true, compact: true, noLetter: true })}`;
      }
      case "mc": {
        // The HSK 3.0 papers of levels 1-2 print pinyin over the text, the question and the options.
        const passage = () => (it.passage_py && level <= 2
          ? (Array.isArray(it.passage) ? it.passage : [it.passage]).map((line, i) => `<p class="ex-line with-py">${withPinyin(line, it.passage_py[i], level)}</p>`).join("")
          : zhLines(it.passage));
        const stem = listen ? audioPanel(q) : `<div class="ex-passage">${passage()}</div>`;
        const ask = !listen || practice || level <= 3 || feedbackShown ? (it.q ? `<p class="ex-q with-py">${withPinyin(it.q, it.q_py, level)}</p>` : "") : "";
        return `${stem}${ask}${choiceButtons(q, it.opts.map((o, i) => `<span class="with-py">${withPinyin(o, it.opts_py && it.opts_py[i], level)}</span>`))}`;
      }
      case "mc_group": {
        const stem = listen ? audioPanel(q) : `<div class="ex-passage">${zhLines(block.passage)}</div>`;
        // HSK 7-9 listening prints the statements to judge and the sentences to complete (the list marks the one
        // being answered); every other listening question is only heard.
        const printed = listen ? printedHtml(q) : "";
        const inList = listen && (block.printed || it.accept);
        const ask = !inList && (!listen || practice || feedbackShown) ? `<p class="ex-q" lang="zh-CN">${esc(it.q)}</p>` : "";
        return `${stem}${printed}${ask}${it.accept ? shortAnswerHtml(q) : choiceButtons(q, it.opts.map((o) => `<span lang="zh-CN">${esc(o)}</span>`))}`;
      }
      case "tf_statement": {
        const stem = listen ? audioPanel(q) : `<div class="ex-passage">${zhLines(it.passage)}</div>`;
        return `${stem}<p class="ex-stmt"><span aria-hidden="true">★</span> <span lang="zh-CN">${esc(it.stmt)}</span></p>${tfButtons(q)}`;
      }
      case "match_qa":
        return `<ol class="ex-bank" type="A">${block.opts.map((o, i) => `<li><span class="ex-letter">${EXAM_LETTERS[i]}</span> ${withPinyin(o, block.opts_py && block.opts_py[i], level)}</li>`).join("")}</ol>
          <p class="ex-stem">${withPinyin(it.zh, it.py, level)}</p>
          ${choiceButtons(q, block.opts.map((_, i) => EXAM_LETTERS[i]), { grid: true, compact: true, noLetter: true })}`;
      case "fill_bank":
        return `<div class="ex-chips">${block.bank.map((w, i) => `<span class="ex-chip"><span class="ex-letter">${EXAM_LETTERS[i]}</span> ${withPinyin(w, block.bank_py && block.bank_py[i], level)}</span>`).join("")}</div>
          <p class="ex-stem">${withPinyin(it.zh, it.py, level)}</p>
          ${choiceButtons(q, block.bank.map((_, i) => EXAM_LETTERS[i]), { grid: true, compact: true, noLetter: true })}`;
      case "cloze": {
        const marks = "①②③④⑤";
        return `<div class="ex-passage">${zhLines(block.passage)}</div>
          <p class="ex-q">${marks[q.index]}</p>${choiceButtons(q, it.opts.map((o) => `<span lang="zh-CN">${esc(o)}</span>`))}`;
      }
      case "cloze_multi":
      case "error_sentence":
        return `${it.passage ? `<div class="ex-passage">${zhLines(it.passage)}</div>` : ""}${choiceButtons(q, it.opts.map((o) => `<span lang="zh-CN">${esc(o)}</span>`))}`;
      case "sentence_insert":
        return `<div class="ex-passage">${zhLines(block.passage)}</div>
          <p class="ex-q">(${q.index + 1})</p>
          ${choiceButtons(q, block.sents.map((s) => `<span lang="zh-CN">${esc(s)}</span>`))}`;
      case "order": {
        const current = String(progress.responses[q.key] || "");
        return `<p class="small muted">${et("tapOrder")}</p>
          <div class="ex-order">${it.segs.map((s, i) => {
            const pos = current.indexOf(EXAM_LETTERS[i]);
            return `<button class="ex-seg ${pos >= 0 ? "used" : ""}" data-seg="${i}"><span class="ex-letter">${pos >= 0 ? pos + 1 : EXAM_LETTERS[i]}</span><span lang="zh-CN">${esc(s)}</span></button>`;
          }).join("")}</div>
          <div class="ex-built"><span>${current.split("").join(" → ") || "—"}</span><button class="btn ghost small" id="ex-clear">${et("clear")}</button></div>`;
      }
      case "arrange": {
        const current = progress.responses[q.key] ? JSON.parse(progress.responsesTiles?.[q.key] || "[]") : [];
        const used = new Set(current);
        return `<p class="small muted">${et("tapTiles")}</p>
          <div class="ex-built tall" lang="zh-CN">${current.map((i) => `<button class="ex-tile on" data-untile="${i}">${esc(it.tiles[i])}</button>`).join("") || `<span class="muted">—</span>`}</div>
          <div class="ex-tiles">${it.tiles.map((tile, i) => `<button class="ex-tile ${used.has(i) ? "used" : ""}" data-tile="${i}" ${used.has(i) ? "disabled" : ""} lang="zh-CN">${esc(tile)}</button>`).join("")}</div>`;
      }
      case "char_write":
        return `<p class="ex-stem" lang="zh-CN">${esc(it.zh).replace(/（\s*）|\(\s*\)/, `<span class="ex-blank"><span class="ex-py">${esc(it.py)}</span><input class="ex-char" id="ex-input" maxlength="2" autocomplete="off" aria-label="${esc(it.py)}" value="${esc(progress.responses[q.key] || "")}"></span>`)}</p>`;
      case "sentence_write":
        return `<div class="ex-pic-solo">${pictureSvg(it.pic, 110)}</div>
          <p class="ex-word">${et("useWord")}: <b lang="zh-CN">${esc(it.word)}</b></p>
          ${textAreaHtml(q, 2, 0)}`;
      case "essay":
        return `${it.words ? `<p class="small muted">${et("useWords")}</p><div class="ex-chips">${it.words.map((w) => `<span class="ex-chip" lang="zh-CN">${esc(w)}</span>`).join("")}</div>`
          : `<div class="ex-pic-solo">${pictureSvg(it.pic, 110)}</div><p class="small muted">${examTranslation({ id: it.topic_id, en: it.topic_en })}</p>`}
          ${textAreaHtml(q, 6, 80)}`;
      case "compose":
        return `<p class="small muted">${et("task")} · ${et(q.sec === "T" ? "target" : "minChars")} ${it.min}${q.sec === "T" ? "+" : ""} ${et("chars")}</p>
          <div class="ex-passage"><p class="ex-line" lang="zh-CN">${esc(it.prompt)}</p></div>
          ${it.chart ? chartHtml(it.chart) : ""}
          ${it.source_id ? `<div class="ex-passage ex-source"><p class="small muted tight">${et("sourceText")}</p><p class="ex-line" lang="${state.lang === "id" ? "id" : "en"}">${esc(sourceText(it))}</p></div>` : ""}
          ${it.pics ? `<div class="ex-pic-row story">${it.pics.map((p, i) => `<figure><span class="ex-letter">${i + 1}</span>${pictureSvg(p, 64)}</figure>`).join("")}</div>` : ""}
          ${practice ? `<p class="small muted">${examTranslation(it)}</p>` : ""}
          ${textAreaHtml(q, it.min >= 300 ? 16 : 10, it.min, et(q.sec === "T" ? "target" : "minChars"))}`;
      case "summary":
        return summaryHtml(q);
      default:
        return `<p>${esc(q.kind)}</p>`;
    }
  }

  function printedHtml(q) {
    const rows = q.block.items.map((item, i) => ({ item, n: q.n - q.index + i })).filter((row) => q.block.printed || row.item.accept);
    if (!rows.length) {
      return "";
    }
    return `<ol class="ex-printed">${rows.map((row) => `<li class="${row.item === q.item ? "here" : ""}"${row.item === q.item ? ` aria-current="true"` : ""}>
      <span class="ex-letter">${row.n}</span><span lang="zh-CN">${esc(row.item.q)}</span></li>`).join("")}</ol>`;
  }

  // One line of text: the missing words of a listening sentence, or a short answer about a reading text.
  function shortAnswerHtml(q) {
    const value = progress.responses[q.key] || "";
    const max = q.item.max || 10;
    return `<input class="ex-text ex-short" id="ex-input" type="text" lang="zh-CN" autocomplete="off" autocapitalize="off" spellcheck="false"
        aria-label="${et("question")} ${q.n}" placeholder="${q.sec === "L" ? et("typeGap") : et("typeShort").replace("{n}", max)}" value="${esc(value)}">
      <p class="small muted right"><span id="ex-count">${charCount(value)}</span> / ${max} ${et("chars")}</p>`;
  }

  function textAreaHtml(q, rows, target, targetLabel = et("target")) {
    const value = progress.responses[q.key] || "";
    return `<textarea class="ex-text" id="ex-input" rows="${rows}" lang="zh-CN" placeholder="${et("typeHere")}">${esc(value)}</textarea>
      <p class="small muted right"><span id="ex-count">${charCount(value)}</span> ${et("chars")}${target ? ` · ${targetLabel} ${target}` : ""}</p>`;
  }

  function summaryHtml(q) {
    const it = q.item;
    const phase = progress.summaryPhase || "read";
    if (phase === "read") {
      return `<div class="ex-readbar"><b>${et("reading")}</b> <span id="ex-read-clock">10:00</span>
          <button class="btn small" id="ex-start-writing">${et("startWriting")}</button></div>
        <h2 class="h3" lang="zh-CN">${esc(it.title || "")}</h2><div class="ex-passage long">${zhLines(it.story.split(/\n+/))}</div>`;
    }
    return `<p class="small muted">${et("storyHidden")}</p>${textAreaHtml(q, 14, 400)}`;
  }

  function feedbackHtml(q) {
    const score = scoreExamQuestion(q, progress.responses[q.key]);
    const it = q.item;
    const subjective = EXAM_SUBJECTIVE.has(q.kind);
    const key = keyLabel(q);
    // A typed or printed question of HSK 7-9 can sit far from the start of its recording: show the whole transcript.
    const whole = q.kind === "mc_group" && (q.block.printed || it.accept);
    const transcript = isListening(q) ? listeningScript(whole ? { ...q, first: true } : q).filter((l) => !l.startsWith("问：") || q.kind !== "mc_group") : null;
    const translation = examTranslation(q.kind === "mc_group" || q.kind === "cloze" || q.kind === "sentence_insert" ? q.block : it);
    const why = state.lang === "id" ? it.ex_id : it.ex_en;
    return `<div class="ex-feedback ${subjective ? "neutral" : score >= 1 ? "ok" : "bad"}" role="status">
      <b>${subjective ? et("sample") : score >= 1 ? et("correctNow") : et("wrongNow")}</b>
      ${!subjective ? `<span class="small">${et("correctAnswer")}: <b>${key}</b></span>` : ""}
      ${it.accept && typedTooLong(it, progress.responses[q.key]) ? `<p class="small">${et("tooLong").replace("{n}", it.max || 10)}</p>` : ""}
      ${subjective ? (q.kind === "compose" ? `<div>${zhLines(it.sample.split("\n"))}</div>` : `<p lang="zh-CN">${esc(it.samples ? it.samples.join(" / ") : it.sample)}</p>`) : ""}
      ${transcript && transcript.length ? `<div class="small"><span class="muted">${et("transcript")}:</span>${zhLines(transcript)}</div>` : ""}
      ${translation ? `<p class="small"><span class="muted">${et(q.block.gist ? "gist" : "translation")}:</span> ${translation}</p>` : ""}
      ${why ? `<p class="small"><span class="muted">${et("why")}:</span> ${esc(why)}</p>` : ""}
    </div>`;
  }

  function footerHtml(q) {
    const sec = section();
    const last = progress.qIndex === sec.questions.length - 1;
    const lastSection = progress.sectionIndex === progress.sections.length - 1;
    const flagged = progress.flags.includes(q.key);
    // In a listening section there is no way back, except among the printed questions of one recording (HSK 7-9),
    // which the paper shows side by side.
    const prev = progress.qIndex > 0 ? sec.questions[progress.qIndex - 1] : null;
    const sameSheet = Boolean(prev) && q.kind === "mc_group" && prev.block === q.block && (q.block.printed || q.block.items.some((item) => item.accept));
    const canBack = progress.qIndex > 0 && (practice || !isListening(q) || sameSheet);
    return `<div class="ex-foot">
      <button class="btn ghost small" id="ex-prev" ${canBack ? "" : "disabled"}>${icon("back", 16)} ${et("prev")}</button>
      <button class="btn ghost small ${flagged ? "on" : ""}" id="ex-flag" aria-pressed="${flagged}">${flagged ? et("flagged") : et("flag")}</button>
      ${practice && !feedbackShown ? `<button class="btn small" id="ex-check" ${answered(q) ? "" : "disabled"}>${EXAM_SUBJECTIVE.has(q.kind) ? et("sample") : et("check")}</button>`
        : `<button class="btn small" id="ex-next">${last ? (lastSection ? et("finishExam") : et("finishSection")) : et("next")} ${icon("arrow", 16)}</button>`}
    </div>`;
  }

  function showQuestion() {
    if (progress.intro) {
      sectionIntro();
      return;
    }
    stopAudio();
    examPlayToken += 1;
    const q = question();
    document.body.classList.add("exam-focus");
    if (!progress.sectionStarted) {
      progress.sectionStarted = Date.now();
      save();
    }
    view.innerHTML = `<div class="exam-run">${headerHtml(q)}<div class="ex-body">${bodyHtml(q)}</div>
      ${feedbackShown ? feedbackHtml(q) : ""}${footerHtml(q)}</div>`;
    wireQuestion(q);
    clearTimer();
    examTimer = setInterval(tick, 1000);
    tick();
    if (practice) {
      document.getElementById("ex-clock").onclick = () => {
        timerToggle();
        tick();
      };
    }
    if (isListening(q) && !feedbackShown) {
      startListening(q);
    }
    const focusTarget = document.getElementById("ex-input");
    if (focusTarget && !("ontouchstart" in window)) {
      focusTarget.focus();
    }
  }

  function startListening(q) {
    const plays = practice ? 1 : (progress.level <= 3 ? 2 : 1);
    const token = examPlayToken;
    const stateEl = () => document.getElementById("ex-audio-state");
    if (!practice && progress.played[q.key] >= plays) {
      if (stateEl()) {
        stateEl().textContent = et("played");
      }
      return;
    }
    let round = 0;
    const lines = listeningScript(q);
    prefetchListening(lines);
    const playRound = () => {
      if (token !== examPlayToken) {
        return;
      }
      round += 1;
      if (stateEl()) {
        stateEl().textContent = `${et("playing")} · ${et("playN")} ${round}/${plays}`;
      }
      speakExamLines(lines, progress.level, token, () => {
        progress.played[q.key] = round;
        save();
        if (round < plays) {
          setTimeout(playRound, 1800);
        } else if (stateEl()) {
          stateEl().textContent = et("played");
        }
      });
    };
    setTimeout(playRound, EXAM_START_DELAY);
  }

  function wireQuestion(q) {
    bind(".ex-choice", (el) => {
      if (feedbackShown) {
        return;
      }
      const i = Number(el.dataset.v);
      const value = q.kind === "pic_tf" || q.kind === "tf_statement" ? i === 0 : i;
      setResponse(q, value);
      view.querySelectorAll(".ex-choice").forEach((b) => {
        const on = b === el;
        b.classList.toggle("on", on);
        b.setAttribute("aria-checked", String(on));
      });
      const check = document.getElementById("ex-check");
      if (check) {
        check.disabled = false;
      }
    });
    bind("[data-seg]", (el) => {
      const letter = EXAM_LETTERS[Number(el.dataset.seg)];
      let current = String(progress.responses[q.key] || "");
      current = current.includes(letter) ? current : current + letter;
      setResponse(q, current.slice(0, 3));
      showQuestion();
    });
    bind("[data-tile]", (el) => {
      progress.responsesTiles = progress.responsesTiles || {};
      const order = JSON.parse(progress.responsesTiles[q.key] || "[]");
      order.push(Number(el.dataset.tile));
      progress.responsesTiles[q.key] = JSON.stringify(order);
      setResponse(q, order.map((i) => q.item.tiles[i]).join(""));
      showQuestion();
    });
    bind("[data-untile]", (el) => {
      const order = JSON.parse(progress.responsesTiles[q.key] || "[]").filter((i) => i !== Number(el.dataset.untile));
      progress.responsesTiles[q.key] = JSON.stringify(order);
      setResponse(q, order.length ? order.map((i) => q.item.tiles[i]).join("") : "");
      showQuestion();
    });
    const clear = document.getElementById("ex-clear");
    if (clear) {
      clear.onclick = () => {
        setResponse(q, "");
        showQuestion();
      };
    }
    const input = document.getElementById("ex-input");
    if (input) {
      input.addEventListener("input", () => {
        setResponse(q, input.value);
        const count = document.getElementById("ex-count");
        if (count) {
          count.textContent = charCount(input.value);
        }
        const checkBtn = document.getElementById("ex-check");
        if (checkBtn) {
          checkBtn.disabled = !input.value.trim();
        }
      });
    }
    const startWriting = document.getElementById("ex-start-writing");
    if (startWriting) {
      const readUntil = progress.readUntil || (progress.readUntil = Date.now() + 10 * MINUTE);
      save();
      const readTick = setInterval(() => {
        const el = document.getElementById("ex-read-clock");
        if (!el) {
          clearInterval(readTick);
          return;
        }
        const left = (readUntil - Date.now()) / 1000;
        el.textContent = formatClock(left);
        if (left <= 0) {
          clearInterval(readTick);
          progress.summaryPhase = "write";
          save();
          showQuestion();
        }
      }, 1000);
      startWriting.onclick = () => {
        clearInterval(readTick);
        progress.summaryPhase = "write";
        save();
        showQuestion();
      };
    }
    const replay = document.getElementById("ex-replay");
    if (replay) {
      replay.onclick = () => {
        stopAudio();
        examPlayToken += 1;
        // A question in the middle of a recording replays the whole recording, not only its own line.
        startListening(q.kind === "mc_group" ? { ...q, first: true } : q);
      };
    }
    document.getElementById("ex-prev").onclick = () => {
      feedbackShown = false;
      progress.qIndex -= 1;
      save();
      showQuestion();
    };
    document.getElementById("ex-flag").onclick = () => {
      progress.flags = progress.flags.includes(q.key) ? progress.flags.filter((k) => k !== q.key) : [...progress.flags, q.key];
      save();
      const btn = document.getElementById("ex-flag");
      const on = progress.flags.includes(q.key);
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", String(on));
      btn.textContent = on ? et("flagged") : et("flag");
    };
    const check = document.getElementById("ex-check");
    if (check) {
      check.onclick = () => {
        feedbackShown = true;
        stopAudio();
        examPlayToken += 1;
        noteAnswer(q, true);
        save();
        showQuestion();
        announce(scoreExamQuestion(q, progress.responses[q.key]) >= 1 ? et("correctNow") : et("wrongNow"));
      };
    }
    const next = document.getElementById("ex-next");
    if (next) {
      next.onclick = goNext;
    }
    document.getElementById("ex-sheet").onclick = openSheet;
    document.getElementById("ex-exit").onclick = () => {
      confirmDialog(et("exitConfirm"), () => {
        pauseClock();
        save();
        clearTimer();
        stopAudio();
        location.hash = "#exam";
      }, et("exit"));
    };
    keyHandler = (e) => {
      const choices = view.querySelectorAll(".ex-choice");
      const n = Number(e.key);
      if (n >= 1 && n <= choices.length) {
        choices[n - 1].click();
      } else if (/^[a-f]$/i.test(e.key) && choices.length && !q.kind.startsWith("pic_tf")) {
        const i = EXAM_LETTERS.indexOf(e.key.toUpperCase());
        if (choices[i]) {
          choices[i].click();
        }
      } else if (e.key === "Enter") {
        (document.getElementById("ex-check") || document.getElementById("ex-next")).click();
      }
    };
  }

  function goNext() {
    feedbackShown = false;
    const sec = section();
    if (progress.qIndex < sec.questions.length - 1) {
      progress.qIndex += 1;
      save();
      showQuestion();
      return;
    }
    const open = sec.questions.filter((q) => !answered(q)).length;
    if (open && !practice) {
      confirmDialog(`${open} ${et("unanswered")}`, finishSection);
      return;
    }
    finishSection();
  }

  function confirmDialog(message, onYes, yesLabel = et("confirm")) {
    const dialog = document.createElement("div");
    dialog.className = "ex-dialog";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.innerHTML = `<div class="card"><p>${esc(message)}</p><div class="row end">
      <button class="btn ghost small" data-no>${et("cancel")}</button><button class="btn small" data-yes>${yesLabel}</button></div></div>`;
    document.body.appendChild(dialog);
    dialog.querySelector("[data-yes]").focus();
    dialog.querySelector("[data-no]").onclick = () => dialog.remove();
    dialog.querySelector("[data-yes]").onclick = () => {
      dialog.remove();
      onYes();
    };
  }

  function openSheet() {
    const sec = section();
    const listeningLocked = !practice && sec.id === "L";
    const dialog = document.createElement("div");
    dialog.className = "ex-dialog";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-label", et("sheet"));
    dialog.innerHTML = `<div class="card sheet"><div class="row between"><h2 class="h3">${et("sheet")} · ${sectionName(sec.id)}</h2>
      <button class="icon-btn" data-close aria-label="${et("cancel")}">${icon("close", 18)}</button></div>
      <div class="sheet-grid">${sec.questions.map((q, i) => `<button class="sheet-cell ${answered(q) ? "done" : ""} ${progress.flags.includes(q.key) ? "flag" : ""} ${i === progress.qIndex ? "here" : ""}" data-go="${i}" ${listeningLocked ? "disabled" : ""}>${q.n}</button>`).join("")}</div>
      <p class="small muted">${sec.questions.filter(answered).length}/${sec.questions.length} · ${listeningLocked ? et("noBack") : ""}</p>
      ${redo ? "" : `<button class="btn ghost small block" type="button" data-skip-part>${et("skipPart").replace("{part}", PART_ZH[question().part])}</button>
      <p class="small muted center tight">${et("skipPartSub")}</p>`}</div>`;
    document.body.appendChild(dialog);
    const close = () => dialog.remove();
    const skipPart = dialog.querySelector("[data-skip-part]");
    if (skipPart) {
      skipPart.onclick = () => {
        const part = question().part;
        close();
        confirmDialog(et("skipPartAsk").replace("{part}", PART_ZH[part]), () => dropPart(sec.id, part), et("skipYes"));
      };
    }
    dialog.querySelector("[data-close]").onclick = close;
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) {
        close();
      }
    });
    dialog.querySelectorAll("[data-go]").forEach((el) => {
      el.onclick = () => {
        progress.qIndex = Number(el.dataset.go);
        feedbackShown = false;
        save();
        close();
        showQuestion();
      };
    });
  }

  // Leaving parts out while the exam runs. The choice is kept as progress.parts, the same map the part picker of
  // the Exam page writes, so a resumed exam and its result page see the same cut paper.
  function chosenParts() {
    return progress.parts || paperParts(paper);
  }

  function dropSection(secId) {
    clearTimer();
    stopAudio();
    examPlayToken += 1;
    pauseClock();
    feedbackShown = false;
    const parts = chosenParts();
    delete parts[secId];
    progress.parts = parts;
    for (const q of sectionsById[secId].questions) {
      delete progress.responses[q.key];
    }
    delete progress.spent[secId];
    progress.sections = progress.sections.filter((id) => id !== secId);
    if (!progress.sections.length) {
      // Nothing was sat: there is no result to show.
      saveExamProgress(null);
      toast(et("skipNothing"));
      location.hash = "#exam";
      return;
    }
    if (progress.sectionIndex > progress.sections.length - 1) {
      progress.sectionIndex = progress.sections.length - 1;
      endExam();
      return;
    }
    progress.qIndex = 0;
    progress.intro = true;
    save();
    sectionIntro();
  }

  function dropPart(secId, partNo) {
    const sec = sectionsById[secId];
    if (sec.questions.every((q) => q.part === partNo)) {
      dropSection(secId);
      return;
    }
    stopAudio();
    examPlayToken += 1;
    feedbackShown = false;
    const parts = chosenParts();
    parts[secId] = (parts[secId] || []).filter((part) => part !== partNo);
    progress.parts = parts;
    const gone = new Set(sec.questions.filter((q) => q.part === partNo).map((q) => q.key));
    for (const key of gone) {
      delete progress.responses[key];
    }
    progress.flags = progress.flags.filter((key) => !gone.has(key));
    const cut = cutPaper(whole, parts).sections.find((s) => s.id === secId);
    sec.questions = cut.questions;
    sec.minutes = cut.minutes;
    const nextIndex = sec.questions.findIndex((q) => q.part > partNo);
    toast(et("skipDone").replace("{part}", PART_ZH[partNo]));
    if (nextIndex < 0) {
      // The part left out was the last of the section.
      progress.qIndex = sec.questions.length - 1;
      save();
      finishSection();
      return;
    }
    progress.qIndex = nextIndex;
    save();
    showQuestion();
  }

  function finishSection() {
    clearTimer();
    stopAudio();
    examPlayToken += 1;
    pauseClock();
    if (progress.sectionIndex < progress.sections.length - 1) {
      progress.sectionIndex += 1;
      progress.qIndex = 0;
      progress.intro = true;
      save();
      sectionIntro();
      return;
    }
    endExam();
  }

  function endExam() {
    const asked = progress.sections.flatMap((id) => sectionsById[id].questions);
    if (!practice) {
      asked.forEach((q) => noteAnswer(q, false));
    }
    if (redo) {
      // A redo is not an exam attempt: it only moves the notebook.
      const right = asked.filter((q) => scoreExamQuestion(q, progress.responses[q.key]) >= 1).length;
      addXP(right);
      saveState();
      saveExamProgress(null);
      toast(et("mbDone").replace("{right}", right).replace("{count}", asked.length));
      location.hash = "#exam/mistakes";
      return;
    }
    const totals = examTotals({ ...paper, sections: progress.sections.map((id) => sectionsById[id]) }, progress.responses);
    // Only the whole paper under the clock is a mock exam with a pass line. Anything less (parts picked on the Exam
    // page, a section or part left out on the way) is a partial mock: it has a score, but no pass or fail, and it
    // stays out of the history, the readiness estimate and the best score.
    const wholePaper = partsAreAll(whole, progress.parts || null) && whole.sections.every((s) => progress.sections.includes(s.id));
    const mode = practice ? "practice" : wholePaper ? "full" : "custom";
    const attempt = {
      level: progress.level, set: progress.set || "A", mode, sections: progress.sections, date: Date.now(),
      scores: totals.bySection, total: totals.total, passed: mode === "full" && totals.passed,
      seconds: Math.round(Object.values(progress.spent).reduce((a, b) => a + b, 0)),
      responses: progress.responses,
      ...(progress.parts && !partsAreAll(whole, progress.parts) ? { parts: progress.parts } : {}),
      ...(progress.mix ? { mix: progress.mix } : {}),
      ...(progress.lesson ? { lesson: progress.lesson } : {}),
    };
    if (progress.lesson && typeof course3Note === "function") {
      course3Note(progress.level, progress.lesson, asked, progress.responses, attempt.date);
    }
    state.examAttempts = keepExamAttempts([...(state.examAttempts || []), attempt]);
    state.examBest[progress.level] = Math.max(state.examBest[progress.level] || 0, mode === "full" ? totals.total : 0);
    addXP(Math.round(totals.total / 10));
    saveState();
    saveExamProgress(null);
    location.hash = "#exam/result";
  }

  showQuestion();
}

function keyLabel(q) {
  const key = examKey(q);
  if (q.kind === "pic_tf" || q.kind === "tf_statement") {
    return key ? et("trueLbl") : et("falseLbl");
  }
  if (q.kind === "arrange") {
    return `<span lang="zh-CN">${esc(key[0])}</span>`;
  }
  if (q.kind === "char_write" || q.kind === "order" || q.item.accept) {
    return `<span lang="zh-CN">${esc(key)}</span>`;
  }
  if (typeof key === "number") {
    const opts = q.item.opts || (q.kind === "sentence_insert" ? q.block.sents : null);
    const bank = q.kind === "fill_bank" ? q.block.bank : q.kind === "match_qa" ? q.block.opts : null;
    const text = bank ? bank[key] : opts ? opts[key] : "";
    return `${EXAM_LETTERS[key]}${text ? ` · <span lang="zh-CN">${esc(text)}</span>` : ""}`;
  }
  return esc(String(key));
}

function responseLabel(q, response) {
  if (response === undefined || response === null || response === "") {
    return `<span class="muted">${et("none")}</span>`;
  }
  if (typeof response === "boolean") {
    return response ? et("trueLbl") : et("falseLbl");
  }
  if (typeof response === "number") {
    return EXAM_LETTERS[response];
  }
  return `<span lang="zh-CN">${esc(String(response))}</span>`;
}

// ---------- results & review ----------
function renderExamResult() {
  document.body.classList.remove("exam-focus");
  const attempt = (state.examAttempts || [])[(state.examAttempts || []).length - 1];
  if (!attempt) {
    renderExamHome();
    return;
  }
  // A mixed paper is rebuilt from its draw; after an update of the question bank it cannot be, and only the
  // scores remain.
  const stale = Boolean(attempt.mix) && (typeof mixUsable !== "function" || !mixUsable(attempt.level, attempt.mix));
  const whole = flattenPaper(attempt.level, attempt.set || "A", stale ? null : attempt.mix || null);
  const full = cutPaper(whole, attempt.parts || null);
  const paper = { ...full, sections: stale ? [] : full.sections.filter((s) => attempt.sections.includes(s.id)) };
  const maxTotal = attempt.sections.length * 100;
  const rows = partBreakdown(paper, attempt.responses);
  const hasWriting = attempt.sections.includes("W") || attempt.sections.includes("T");
  const isFull = attempt.mode === "full";
  const askedCount = paper.sections.reduce((sum, s) => sum + s.questions.length, 0);
  const wholeCount = whole.sections.reduce((sum, s) => sum + s.questions.length, 0);
  view.innerHTML = `
    <h1>${et("result")} · ${hskName(attempt.level)}${full.set === EXAM_H3 ? ` <span class="muted">· ${et("fmt3Short")}</span>` : ""}</h1>
    <section class="card result-hero">
      <div class="result-score"><span class="big">${attempt.total}</span><span class="muted"> / ${maxTotal}</span></div>
      ${isFull ? `<span class="pill ${attempt.passed ? "green" : "red"}">${attempt.passed ? et("pass") : et("fail")}</span>
        <p class="small muted">${et("passedAt")} ${full.pass} / ${full.total} · ${et("elapsed")} ${formatClock(attempt.seconds)}</p>`
        : `<p class="small muted">${examModeLabel(attempt)} · ${et("elapsed")} ${formatClock(attempt.seconds)}</p>
        ${attempt.mode === "custom" && !stale ? `<p class="small muted tight" id="partial-note">${et("partialNote").replace("{n}", askedCount).replace("{all}", wholeCount)}</p>` : ""}`}
      ${attempt.mix ? `<p class="small muted tight">${et(stale ? "mixStale" : "mixResult")}</p>` : ""}
      <div class="result-sections">${attempt.sections.filter((id) => typeof attempt.scores[id] === "number").map((id) => ({ id })).map((s) => `
        <div class="rs-row"><span>${sectionName(s.id)}</span><span class="rs-bar"><span style="width:${attempt.scores[s.id]}%"></span></span><b>${attempt.scores[s.id]}</b></div>`).join("")}</div>
      ${hasWriting ? `<p class="small muted">${et(full.set === EXAM_H3 ? "estimated3" : "estimated")}</p>` : ""}
    </section>
    ${attempt.lesson && typeof course3ResultHtml === "function" && typeof renderExamGuide === "function" ? course3ResultHtml(attempt) : ""}
    ${typeof guideNextHtml === "function" ? guideNextHtml() : ""}
    <section class="card">
      <h2 class="h3">${et("perPart")}</h2>
      <table class="paper-table"><tbody>${rows.map((r) => {
        const pct = Math.round((r.right / r.count) * 100);
        return `<tr class="${pct < 60 ? "weak" : ""}"><td>${sectionName(r.sec)} <span lang="zh-CN" class="muted">${PART_ZH[r.part]}</span></td><td class="num">${r.right}/${r.count}</td><td class="num">${pct}%</td></tr>`;
      }).join("")}</tbody></table>
    </section>
    <div class="stack">
      <button class="btn block" id="add-words">${icon("plus", 18)} ${et("addWords")}</button>
      ${mistakeCounts().open ? `<a class="btn ghost block" id="open-mistakes" href="#exam/mistakes">${icon("review", 18)} ${et("mbOpenBook")} (${mistakeCounts().open})</a>` : ""}
      <a class="btn ghost block" href="#exam">${icon("restart", 18)} ${et("backExam")}</a>
    </div>
    <section class="review-wrap">
      <div class="row between"><h2>${et("review")}</h2>
        <label class="small"><input type="checkbox" id="only-wrong" checked> ${et("onlyWrong")}</label></div>
      <div id="review-list"></div>
    </section>`;
  const list = document.getElementById("review-list");
  const pageSize = 10;
  let shown = pageSize;
  const draw = () => {
    const onlyWrong = document.getElementById("only-wrong").checked;
    const items = paper.sections.flatMap((s) => s.questions).filter((q) => !onlyWrong || EXAM_SUBJECTIVE.has(q.kind) || scoreExamQuestion(q, attempt.responses[q.key]) < 1);
    const more = items.length - shown;
    list.innerHTML = items.length
      ? `<p class="small muted">${et("tapOpen")}</p>${items.slice(0, shown).map((q) => reviewCard(q, attempt)).join("")}
        ${more > 0 ? `<button class="btn ghost block" id="review-more">${et("showMore")} <span class="muted">(${more})</span></button>` : ""}`
      : `<p class="muted">${et("correctNow")}</p>`;
    list.querySelectorAll("[data-play]").forEach((el) => {
      el.onclick = (event) => {
        event.preventDefault();
        stopAudio();
        examPlayToken += 1;
        speakExamLines(JSON.parse(el.dataset.play), attempt.level, examPlayToken, () => {});
      };
    });
    const moreButton = document.getElementById("review-more");
    if (moreButton) {
      moreButton.onclick = () => {
        shown += pageSize;
        draw();
      };
    }
  };
  document.getElementById("only-wrong").onchange = () => {
    shown = pageSize;
    draw();
  };
  draw();
  document.getElementById("add-words").onclick = (e) => {
    const missed = paper.sections.flatMap((s) => s.questions).filter((q) => !EXAM_SUBJECTIVE.has(q.kind) && scoreExamQuestion(q, attempt.responses[q.key]) < 1);
    const words = new Set();
    for (const q of missed) {
      const text = [q.item.zh, q.item.q, q.item.stmt, ...(q.item.opts || [])].flat().filter(Boolean).join("");
      for (const w of VOCAB) {
        if (w.level === attempt.level && [...w.hanzi].length >= 2 && text.includes(w.hanzi)) {
          words.add(w.hanzi);
        }
      }
    }
    const now = Date.now();
    for (const hanzi of words) {
      state.cards[hanzi] = state.cards[hanzi] ? { ...state.cards[hanzi], due: now } : schedule(null, 1, now - 10 * MINUTE);
    }
    saveState();
    toast(`${words.size} ${et("wordsAdded")}`);
    e.currentTarget.disabled = true;
  };
}

function reviewCard(q, attempt) {
  const response = attempt.responses[q.key];
  const subjective = EXAM_SUBJECTIVE.has(q.kind);
  const score = scoreExamQuestion(q, response);
  const it = q.item;
  const listening = isListening(q);
  const script = listening ? listeningScript(q) : null;
  const groupText = q.kind === "mc_group" || q.kind === "cloze" || q.kind === "sentence_insert" ? q.block : null;
  const chartLine = it.chart ? `${it.chart.title}：${it.chart.rows.map(([label, value]) => `${label} ${value}%`).join("；")}` : null;
  const stimulus = listening ? script.filter((l) => !(q.kind === "mc_group" && l.startsWith("问："))).concat(q.kind === "mc_group" && (q.block.printed || it.accept) ? [it.q] : []) :
    [it.passage || (groupText && groupText.passage), it.zh, it.stmt ? `★ ${it.stmt}` : null, it.q, q.kind === "compose" ? it.prompt : null, chartLine].flat().filter(Boolean);
  const translation = examTranslation(groupText || it);
  const why = state.lang === "id" ? it.ex_id : it.ex_en;
  const status = subjective ? "est" : score >= 1 ? "ok" : "bad";
  const shortLabel = (label) => {
    const head = String(label).split(" · ")[0].replace(/<[^>]+>/g, "");
    return [...head].length > 8 ? `${[...head].slice(0, 8).join("")}…` : head;
  };
  const statusLabel = subjective ? "" : `${shortLabel(responseLabel(q, response))} → ${shortLabel(keyLabel(q))}`;
  return `<details class="card review-card ${status}">
    <summary><span class="rv-num">${q.n}</span><span class="rv-title">${sectionName(q.sec)} <span lang="zh-CN" class="muted">${PART_ZH[q.part]}</span></span>
      <span class="rv-ans small">${subjective ? "" : statusLabel}</span><span class="rv-caret">${icon("arrow", 16)}</span></summary>
    <div class="rv-body">
    ${listening ? `<button class="btn ghost small" data-play='${esc(JSON.stringify(script))}'>${icon("sound", 16)} ${t("listen")}</button>` : ""}
    ${it.pic ? `<div class="ex-pic-solo small">${pictureSvg(it.pic, 56)}</div>` : ""}
    ${it.pics ? `<div class="ex-pic-row">${it.pics.map((p, i) => `<figure><span class="ex-letter">${EXAM_LETTERS[i]}</span>${pictureSvg(p, 40)}</figure>`).join("")}</div>` : ""}
    ${q.kind === "pic_match" ? `<div class="ex-pic-row">${q.block.pics.map((p, i) => `<figure><span class="ex-letter">${EXAM_LETTERS[i]}</span>${pictureSvg(p, 40)}</figure>`).join("")}</div>` : ""}
    <div class="review-stim">${zhLines(q.kind === "summary" ? [it.title || ""] : stimulus.slice(0, 12))}</div>
    ${it.source_id ? `<p class="small"><span class="muted">${et("sourceText")}:</span> <span lang="${state.lang === "id" ? "id" : "en"}">${esc(sourceText(it))}</span></p>` : ""}
    ${!subjective ? `<p class="small">${et("yourAnswer")}: <b>${responseLabel(q, response)}</b> · ${et("correctAnswer")}: <b>${keyLabel(q)}</b></p>`
      : `<p class="small">${et("yourAnswer")}: ${responseLabel(q, response)}</p>${q.kind === "compose" ? `<p class="small muted">${charCount(response)} ${et("chars")} · ${et("minChars")} ${it.min}</p><div class="small"><span class="muted">${et("sample")}:</span>${zhLines(it.sample.split("\n"))}</div>`
        : `<p class="small"><span class="muted">${et("sample")}:</span> <span lang="zh-CN">${esc(it.samples ? it.samples.join(" / ") : it.sample || "")}</span></p>`}`}
    ${translation ? `<p class="small"><span class="muted">${et(q.block.gist ? "gist" : "translation")}:</span> ${translation}</p>` : ""}
    ${why ? `<p class="small"><span class="muted">${et("why")}:</span> ${esc(why)}</p>` : ""}
    </div>
  </details>`;
}

// The card at the top of the Exam page: how far the pass line is, what to practise, how long is left.
function readinessCardHtml(level, paper, bookNext = false) {
  const ready = examReadiness(level);
  const open = mistakeCounts().open;
  const days = level === state.level ? examDaysLeft() : null;
  const gap = ready ? ready.total - paper.pass : 0;
  const fill = (key, n) => et(key).replace("{n}", n);
  return `<section class="card ready-card" aria-labelledby="ready-title">
    <h2 class="h3" id="ready-title">${et("readyTitle")} ${hskName(level)}</h2>
    ${ready ? `<p class="ready-score"><span class="big">${ready.total}</span><span class="muted"> / ${paper.total}</span>
        <span class="pill ${gap >= 0 ? "green" : "red"}">${gap >= 0 ? fill("readyAbove", gap) : fill("readyBelow", -gap)}</span></p>
      <p class="small muted tight">${et("readyEstimate")}: ${fill("readyFrom", ready.count)}. ${et("readyNotOfficial")}</p>
      <div class="ready-row"><span>${et("readyWeak")}: <b>${sectionName(ready.weakest)}</b> <span class="muted">${ready.bySection[ready.weakest]} / 100</span></span>
        <button class="btn small ghost" type="button" data-ready-practice="${ready.weakest}">${et("readyPractise")} ${sectionName(ready.weakest)}</button></div>`
      : `<p class="small muted tight">${et("readyNone")}</p>`}
    ${open ? `<div class="ready-row"><span><b>${open}</b> ${et("mbOpen")}</span><a class="btn small${bookNext ? "" : " ghost"}" href="#exam/mistakes">${et("mbOpenBook")}</a></div>` : ""}
    <div class="ready-row"><span id="ready-days">${days === null ? et("examDay") : days === 0 ? et("examToday") : `<b>${days}</b> ${et("daysLeft")}`}</span>
      <a class="small" href="#me">${et("setDate")}</a></div>
  </section>`;
}

// ---------- mistake notebook page (#exam/mistakes) ----------
let mistakeGroupShown = null;

function renderMistakes() {
  document.body.classList.remove("exam-focus");
  const groups = mistakeGroups();
  const counts = mistakeCounts();
  const wanted = state.examLevel || state.level;
  const group = groups.find((g) => g.id === mistakeGroupShown) || groups.find((g) => g.level === wanted) || groups[0];
  const head = `<h1>${et("mbTitle")}</h1><p class="muted lead">${et("mbLead")}</p>`;
  if (!group) {
    view.innerHTML = `${head}
      <section class="card"><p class="muted">${et("mbEmpty")}</p>
        ${counts.fixed ? `<p class="small muted tight"><b>${counts.fixed}</b> ${et("mbFixed")}</p>` : ""}</section>
      <a class="btn ghost block" href="#exam">${icon("back", 18)} ${et("mbBack")}</a>`;
    return;
  }
  const redoRows = group.rows.slice(0, MISTAKE_REDO_MAX);
  const redoKeys = redoRows.map((row) => row.q.key);
  const redoSections = group.paper.sections.map((s) => s.id).filter((id) => redoRows.some((row) => row.q.sec === id));
  const types = new Map();
  for (const row of group.rows) {
    const typeId = `${row.q.sec}${row.q.part}`;
    const type = types.get(typeId) || { sec: row.q.sec, part: row.q.part, count: 0 };
    type.count += 1;
    types.set(typeId, type);
  }
  const weakest = [...types.values()].sort((a, b) => b.count - a.count).slice(0, 5);
  const pageSize = 10;
  let shown = pageSize;
  let armed = false;
  view.innerHTML = `${head}
    ${groups.length > 1 ? `<div class="seg seg-small" role="radiogroup" aria-label="${et("paperSet")}">
      ${groups.map((g) => `<button class="seg-btn ${g === group ? "on" : ""}" role="radio" aria-checked="${g === group}" data-group="${g.id}">${hskName(g.level)} · ${g.set === EXAM_H3 ? "3.0" : g.set === EXAM_MORE ? "3.0+" : g.set} (${g.rows.length})</button>`).join("")}
    </div>` : ""}
    <section class="card mb-head">
      <p class="mb-count"><span class="big">${group.rows.length}</span> ${et("mbOpen")} <span class="muted">· ${hskName(group.level)} · ${examSetLabel(group.set)}${counts.fixed ? ` · ${counts.fixed} ${et("mbFixed")}` : ""}</span></p>
      <button class="btn block" type="button" id="mb-redo">${icon("restart", 18)} ${et("mbRedo")} (${redoRows.length})</button>
      <p class="small muted center tight" id="mb-note">${et("mbRedoSub")}</p>
    </section>
    <section class="card">
      <h2 class="h3">${et("mbWeak")}</h2>
      <table class="paper-table"><tbody>${weakest.map((type) => `<tr><td>${sectionName(type.sec)} <span lang="zh-CN" class="muted">${PART_ZH[type.part]}</span></td><td class="num">${type.count}</td></tr>`).join("")}</tbody></table>
    </section>
    <section class="review-wrap">
      <h2>${et("mbList")}</h2>
      <div id="mb-list"></div>
    </section>
    <a class="btn ghost block" href="#exam">${icon("back", 18)} ${et("mbBack")}</a>`;
  const list = document.getElementById("mb-list");
  const draw = () => {
    const more = group.rows.length - shown;
    list.innerHTML = `<p class="small muted">${et("tapOpen")}</p>${group.rows.slice(0, shown).map(({ q, entry }) => `<div class="mb-item" data-key="${q.key}">
        <p class="small muted mb-meta">${entry.n}${et("mbTimes")}${entry.ok ? ` · ${entry.ok}${et("mbRight")}` : ""}</p>
        ${reviewCard(q, { level: group.level, responses: { [q.key]: entry.r } })}</div>`).join("")}
      ${more > 0 ? `<button class="btn ghost block" id="mb-more">${et("showMore")} <span class="muted">(${more})</span></button>` : ""}`;
    list.querySelectorAll("[data-play]").forEach((el) => {
      el.onclick = (event) => {
        event.preventDefault();
        stopAudio();
        examPlayToken += 1;
        speakExamLines(JSON.parse(el.dataset.play), group.level, examPlayToken, () => {});
      };
    });
    const moreButton = document.getElementById("mb-more");
    if (moreButton) {
      moreButton.onclick = () => {
        shown += pageSize;
        draw();
      };
    }
  };
  draw();
  bind("[data-group]", (el) => {
    mistakeGroupShown = el.dataset.group;
    renderMistakes();
  });
  document.getElementById("mb-redo").onclick = () => {
    const pending = loadExamProgress();
    if (pending && !pending.only && !armed) {
      // Starting a redo replaces the saved exam; say so and wait for a second press.
      armed = true;
      const note = document.getElementById("mb-note");
      note.textContent = et("mbReplace");
      note.setAttribute("role", "alert");
      return;
    }
    startExam(group.level, "practice", redoSections, group.set, redoKeys);
  };
}
