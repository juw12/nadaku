// Nadaku HSKK speaking mock: the official HSKK format (Beginner / Intermediate / Advanced), run offline.
// Audio prompts use the device's Mandarin voice (or native word recordings), answers are recorded on the device
// with MediaRecorder and never leave it. The learner reviews each recording against the model and rates it with the
// rubric; the score is an estimate built from those ratings (plus speech-time and, when online recognition is on,
// a character match for repeat / read-aloud items). Real HSKK answers are rated by trained examiners.

const HSKK_META = {
  beginner: { hsk: "1-2", items: 27, prep: 7, minutes: 20, parts: [["repeat", 15, 6], ["answer", 10, 4], ["open", 2, 3]] },
  intermediate: { hsk: "3-4", items: 14, prep: 10, minutes: 23, parts: [["repeat", 10, 5], ["picture", 2, 4], ["open", 2, 4]] },
  advanced: { hsk: "5-6", items: 6, prep: 10, minutes: 25, parts: [["retell", 3, 8], ["read", 1, 2], ["open", 2, 5]] },
  // HSK 3.0 (format: 3): each of HSK 3 to 6 has its own speaking paper, "HSK Speaking (Level N)"; HSK 1 and 2 have none.
  // Numbers from the official sample papers; preparation is given right before the item it belongs to. Papers in hskk3.js.
  h3: { hsk: "3", format: 3, items: 15, prep: 6, minutes: 15, pictures: 1, parts: [["repeat", 8, 4], ["picture", 5, 2], ["open", 2, 3]] },
  h4: { hsk: "4", format: 3, items: 5, prep: 10, minutes: 20, pictures: 3, parts: [["retell", 2, 4], ["picture", 1, 2], ["open", 2, 4]] },
  h5: { hsk: "5", format: 3, items: 5, prep: 10, minutes: 23, pictures: 3, parts: [["retell", 2, 6], ["picture", 1, 2], ["open", 2, 5]] },
  h6: { hsk: "6", format: 3, items: 5, prep: 10, minutes: 23, pictures: 4, parts: [["retell", 2, 6], ["picture", 1, 2], ["open", 2, 5]] },
};
const HSKK_LEVELS = ["beginner", "intermediate", "advanced"];
const HSKK3_LEVELS = ["h3", "h4", "h5", "h6"];
const HSKK_PART_ZH = { 1: "第一部分", 2: "第二部分", 3: "第三部分" };
const HSKK_VOICE_LEVEL = { beginner: 1, intermediate: 3, advanced: 5, h3: 3, h4: 4, h5: 5, h6: 6 };

function hskkKnownLevel(levelId) {
  return HSKK_LEVELS.includes(levelId) || HSKK3_LEVELS.includes(levelId);
}

function hskkIs3(levelId) {
  return HSKK_META[levelId].format === 3;
}

// The HSK level the learner sits (the one picked on the Exam page).
function hskkHskLevel() {
  return typeof examLevels === "function" && examLevels().includes(state.examLevel) ? state.examLevel : state.level;
}

// "3" = speaking as HSK 3.0 tests it, "2" = the separate HSKK. Until the learner picks one, the new format is shown
// where HSK 3.0 has a speaking paper (HSK 3 to 6).
function hskkFormat(hskLevel = hskkHskLevel()) {
  if (state.hskkFormat === "2" || state.hskkFormat === "3") {
    return state.hskkFormat;
  }
  return HSKK3_LEVELS.includes(`h${Number(hskLevel)}`) ? "3" : "2";
}

function hskkLevelIn(format, hskLevel = hskkHskLevel()) {
  if (format === "3") {
    if (HSKK3_LEVELS.includes(state.hskkLevel3)) {
      return state.hskkLevel3;
    }
    // The paper of the learner's own level; below HSK 3 the first paper there is, above HSK 6 the last.
    const own = `h${Number(hskLevel)}`;
    return HSKK3_LEVELS.includes(own) ? own : Number(hskLevel) < 3 ? HSKK3_LEVELS[0] : HSKK3_LEVELS[HSKK3_LEVELS.length - 1];
  }
  return HSKK_LEVELS.includes(state.hskkLevel) ? state.hskkLevel : hskkLevelFor(hskLevel);
}

// HSKK: Paket A = HSKK_PAPERS, Paket B = HSKK_PAPERS_B (both in hskk.js). HSK 3.0: every set under HSKK3_PAPERS[level].
function hskkSetsOf(levelId) {
  if (levelId && hskkIs3(levelId)) {
    return typeof HSKK3_PAPERS !== "undefined" && HSKK3_PAPERS[levelId] ? Object.keys(HSKK3_PAPERS[levelId]) : ["A", "B", "C", "D"];
  }
  return ["A", "B"];
}

function hskkSet(levelId) {
  if (levelId && hskkIs3(levelId)) {
    return hskkSetsOf(levelId).includes(state.hskkSet3) ? state.hskkSet3 : "A";
  }
  return state.hskkSet === "B" ? "B" : "A";
}

// The paper of a set, or null when that set is not loaded.
function hskkPaper(levelId, set) {
  if (hskkIs3(levelId)) {
    return (typeof HSKK3_PAPERS !== "undefined" && HSKK3_PAPERS[levelId] && HSKK3_PAPERS[levelId][set]) || null;
  }
  const papers = set === "B" ? (typeof HSKK_PAPERS_B !== "undefined" ? HSKK_PAPERS_B : null) : (typeof HSKK_PAPERS !== "undefined" ? HSKK_PAPERS : null);
  return (papers && papers[levelId]) || null;
}

function hskkLevelTitle(levelId) {
  return hskkIs3(levelId) ? ht(levelId) : `HSKK ${ht(levelId)}`;
}

// The picture part: one picture to describe in the HSKK; in HSK 3.0 a few sentences about each of five single pictures
// (HSK 3), or one story from three (HSK 4, 5) or four (HSK 6) pictures.
function hskkPictureKey(levelId) {
  return hskkIs3(levelId) ? `picture${HSKK_META[levelId].pictures}` : "picture";
}

function hskkKindName(levelId, kind) {
  return ht(kind === "picture" ? hskkPictureKey(levelId) : kind);
}

// The picture of an item: one scene of icons, or numbered panels. The real paper prints pictures only; Nadaku's are
// icon drawings, so a line that says what they show is kept folded under them for when a drawing is unclear.
function hskkSceneHtml(it, size, lang, small = false) {
  const caption = it.story ? it.story[lang] : it[lang];
  const fold = small || !it.story ? "" : `<details class="hk-panels-fold"><summary class="small muted">${ht("picturesShow")}</summary>
      <p class="small muted tight hk-panels-note">${esc(caption)}</p></details>`;
  if (it.panels) {
    return `<div class="hk-panels${it.panels.length === 3 ? " three" : ""}${small ? " small" : ""}" role="img" aria-label="${esc(caption)}">${it.panels.map((panel, i) => `<div class="hk-panel"><b class="hk-panel-n">${i + 1}</b>${panel.map((pic) => pictureSvg(pic, size)).join("")}</div>`).join("")}</div>
      ${fold}`;
  }
  return `<div class="hk-scene${small ? " small" : ""}" role="img" aria-label="${esc(caption)}">${it.pics.map((pic) => pictureSvg(pic, size)).join("")}</div>${fold}`;
}

// The points a 3.0 answer is checked against in the review (retell, pictures, questions): what was said, then how.
function hskkCheckPoints(kind, it) {
  let content;
  if (kind === "retell") {
    content = (it.zh.match(/[^。！？]+[。！？]+[”’]?/g) || [it.zh]).map((sentence) => ({ zh: sentence.trim() }));
  } else if (kind === "picture" && it.panels) {
    content = [...it.panels.map((_panel, i) => ({ text: `${ht("ckPicture")} ${i + 1}` })), { text: ht("ckLinked") }, { text: ht("ckEnding") }];
  } else if (kind === "picture") {
    content = ["ckWho", "ckDoing", "ckDetail"].map((name) => ({ text: ht(name) }));
  } else {
    content = ["ckDirect", "ckPoint1", "ckPoint2", "ckExample", "ckClose"].map((name) => ({ text: ht(name) }));
  }
  return { content, quality: [{ text: ht("ckPace") }, { text: ht("ckSound") }] };
}

// Rating 0 to 4 from the checklist: content counts 70 %, delivery 30 %. An answer that fills under a quarter of its
// time cannot pass 2, under half cannot pass 3 (take = the recording's speaking time, when there is one).
function hskkChecklistRating(contentShare, qualityShare, take) {
  let rating = Math.round(4 * (0.7 * contentShare + 0.3 * qualityShare));
  if (take && take.sec && typeof take.voiced === "number") {
    const filled = take.voiced / take.sec;
    rating = Math.min(rating, filled < 0.25 ? 2 : filled < 0.5 ? 3 : 4);
  }
  return rating;
}

// 180 -> "3", 210 -> "3.5" (minutes of preparation before an item).
function hskkPrepMinutes(seconds) {
  const minutes = String(Math.round(seconds / 6) / 10);
  return state.lang === "id" ? minutes.replace(".", ",") : minutes;
}

const HSKK_TEXT = {
  id: {
    paperSet: "Paket",
    card: "Ujian lisan (HSKK)", cardSub: "Kemampuan bicara diuji terpisah di HSKK. Pilih tingkat yang sesuai dengan level HSK-mu.",
    beginner: "Dasar", intermediate: "Menengah", advanced: "Lanjut", forHsk: "cocok untuk HSK",
    prep: "Persiapan", total: "Total", passLine: "Batas lulus", start: "Mulai simulasi lisan", last: "Terakhir",
    repeat: "Dengar lalu ulangi", answer: "Dengar lalu jawab", open: "Jawab pertanyaan", picture: "Ceritakan gambar",
    retell: "Dengar lalu ceritakan ulang", read: "Baca nyaring",
    insRepeat: "Dengarkan satu kalimat, lalu ucapkan ulang persis sama.",
    insAnswer: "Dengarkan pertanyaannya, lalu jawab dengan kalimat pendek.",
    insOpen: "Jawab pertanyaan dengan beberapa kalimat. Bicara sampai waktunya hampir habis.",
    insPicture: "Ceritakan apa yang terjadi di gambar: siapa, di mana, sedang apa.",
    insRetell: "Dengarkan cerita pendek (diputar sekali), lalu ceritakan ulang dengan kata-katamu sendiri.",
    insRead: "Baca teks ini dengan nyaring, jelas dan dengan nada yang benar.",
    introMic: "Mikrofon dipakai untuk merekam jawabanmu. Rekaman hanya disimpan di perangkat ini selama sesi.",
    introNoMic: "Mikrofon tidak tersedia. Kamu tetap bisa berlatih: ucapkan jawabanmu dengan suara keras, lalu nilai sendiri.",
    introStay: "Jangan tinggalkan halaman ini sampai selesai; rekaman tidak disimpan permanen.",
    begin: "Mulai", prepTitle: "Waktu persiapan", prepLead: "Seperti di ujian asli, siapkan jawaban untuk bagian 2 dan 3. Boleh mencatat di kertas.",
    prepReady: "Saya siap, mulai ujian", listening: "Dengarkan…", speakNow: "Bicara sekarang", getReady: "Bersiap…",
    next: "Selesai, lanjut", noMicTake: "Tanpa rekaman: ucapkan jawabanmu sekarang.",
    reviewTitle: "Periksa jawabanmu", reviewLead: "Dengarkan rekamanmu, bandingkan dengan contoh, lalu beri nilai dengan jujur. Nilai akhir dihitung dari penilaian ini.",
    yourTake: "Rekamanmu", model: "Contoh", modelAnswer: "Contoh jawaban", noTake: "Tidak ada rekaman",
    spoke: "Bicara", sec: "dtk", match: "Cocok", suggested: "saran otomatis", rated: "dinilai",
    fillAll: "Tandai semua", seeScore: "Lihat nilai", needRate: "Nilai semua jawaban dulu",
    r2: ["Belum", "Sebagian", "Tepat"], r4: ["0", "1", "2", "3", "4"],
    rubric2: "Tepat = semua kata dan nada benar · Sebagian = maksudnya tersampaikan dengan beberapa salah · Belum = tidak bisa.",
    rubric4: "4 = lengkap, lancar, hampir tanpa salah · 3 = jelas, sedikit salah · 2 = bisa dipahami tapi pendek/terputus · 1 = sangat terbatas · 0 = tidak menjawab.",
    resultTitle: "Nilai lisan (estimasi)", pass: "Lulus", fail: "Belum lulus", again: "Ulangi", back: "Kembali ke ujian",
    resultNote: "Nilai ini dihitung dari penilaianmu sendiri dengan rubrik di atas. Di HSKK asli, jawaban dinilai oleh penguji.",
    rubricHow: "Cara menilai", showText: "Lihat teks", partsDetail: "Bagian dan waktu",
    focusTitle: "Fokus berikutnya", practiceTalk: "Latihan bicara", again2: "Ulangi simulasi", back2: "Kembali ke ujian",
    focus_repeat: "Menirukan kalimat: dengar sekali, ulangi dengan nada dan jeda yang sama. Latih dengan Tahan & ulangi di tab Bicara.",
    focus_answer: "Jawab dengan kalimat lengkap, bukan satu kata: ulangi bagian pertanyaan lalu tambah jawabanmu.",
    focus_picture: "Gambarkan siapa, di mana, sedang apa, lalu tambah satu pendapat. Pakai 先…然后…最后 untuk urutan.",
    focus_open: "Pakai pola: pendapat, dua alasan, satu contoh, kesimpulan. Terus bicara sampai waktu hampir habis.",
    focus_retell: "Catat kata kunci saat mendengar, lalu ceritakan berurutan: awal, kejadian, akhir.",
    focus_read: "Baca pelan dan jelas; jaga nada tiap suku kata dan berhenti sejenak di koma.",
    part: "Bagian", of: "dari", leave: "Simulasi lisan dihentikan.", items: "soal", min: "menit",
    hsk12Write: "Format resmi HSK 1–2 hanya Mendengar dan Membaca; menulis mulai di HSK 3. Bicara diuji di HSKK di bawah.",
    course: "Kursus lisan", courseLessons: "pelajaran", courseLesson: "Buka pelajaran bagian ini",
    format: "Format", formatNew: "HSK 3.0 (baru)", formatOld: "HSKK (lama)",
    h3: "Lisan HSK 3 (3.0)", h4: "Lisan HSK 4 (3.0)", h5: "Lisan HSK 5 (3.0)", h6: "Lisan HSK 6 (3.0)",
    card3: "Ujian lisan (HSK 3.0)",
    cardSub3: "Di HSK 3.0, HSK 3 sampai 6 masing-masing punya kertas lisan sendiri (HSK 口语), diambil bersama levelnya. HSK 3: ulangi kalimat, bicara tentang gambar, jawab pertanyaan. HSK 4–6: ceritakan ulang, bercerita dari gambar, jawab pertanyaan.",
    levels3: "HSK 1 dan 2 tidak punya ujian lisan di 3.0. Di HSK 7–9 bicara ada di dalam kertas utamanya (belum ada di Nadaku). HSKK yang lama tetap ada di bawah HSKK (lama).",
    picture1: "Bicara tentang gambar", picture3: "Bercerita dari gambar", picture4: "Bercerita dari gambar",
    insPicture1: "Ucapkan dua atau tiga kalimat tentang gambar: siapa, sedang apa, dan satu hal lagi. Tidak ada waktu persiapan.",
    insPicture3: "Ceritakan satu cerita utuh yang menghubungkan ketiga gambar, sesuai urutannya.",
    insPicture4: "Ceritakan satu cerita utuh yang menghubungkan keempat gambar, sesuai urutannya.",
    focus_picture1: "Satu gambar, 15 detik: siapa, sedang apa, lalu satu hal lagi (di mana, kapan, kenapa, perasaannya). Dua atau tiga kalimat lengkap sudah cukup.",
    focus_picture3: "Jadikan ketiga gambar satu cerita: keadaan, kejadian yang mengubahnya, hasil. Sambungkan dengan 没想到, 于是, 后来, 结果 dan tutup dengan pelajarannya.",
    focus_picture4: "Jadikan keempat gambar satu cerita: keadaan, masalah, tindakan tokohnya, hasil. Sambungkan dengan 没想到, 于是, 后来, 结果 dan tutup dengan pelajarannya.",
    resultNote3: "Nilai ini dihitung dari penilaianmu sendiri (daftar periksa dan rubrik). Resminya: 100 poin, lulus 60 (menurut cnhsk.org). Contoh soal resmi tidak mencetak rubrik maupun poin per bagian, jadi Nadaku membobot tiap bagian menurut waktu jawab yang tercetak. Di ujian asli, jawaban dinilai oleh penguji.",
    prepEachNote: "Di 3.0 waktu persiapan diberikan tepat sebelum soalnya, bukan satu blok di awal.",
    prepPer: "mnt persiapan sebelum tiap soal",
    prepLeadEach: "Seperti di ujian asli, waktu persiapan ini hanya untuk soal ini. Catat kata kunci di kertas; saat waktunya habis, rekaman langsung mulai.",
    prepReadyEach: "Saya siap, jawab sekarang",
    picturesShow: "Isi gambarnya (bantuan)",
    ckTitle: "Daftar periksa", ckLead: "Centang yang ada di rekamanmu; Nadaku menyarankan nilainya. Kamu tetap bisa mengubahnya.",
    ckContent: "Isi", ckQuality: "Cara bicara", ckSuggest: "Saran dari daftar periksa",
    ckShort: "dibatasi karena waktu bicara pendek",
    ckPicture: "Gambar", ckLinked: "Gambar-gambarnya tersambung jadi satu cerita (于是, 后来, 结果…)", ckEnding: "Ada akhir cerita atau pelajarannya",
    ckWho: "Siapa atau apa yang ada di gambar", ckDoing: "Sedang apa", ckDetail: "Satu hal lagi (di mana, kapan, kenapa, perasaan)",
    ckDirect: "Kalimat pertama langsung menjawab pertanyaan", ckPoint1: "Poin atau alasan pertama", ckPoint2: "Poin atau alasan kedua",
    ckExample: "Satu contoh atau pengalaman", ckClose: "Kalimat penutup",
    ckPace: "Tempo rata, sedikit jeda panjang", ckSound: "Pelafalan dan nada sebagian besar benar",
  },
  en: {
    paperSet: "Set",
    card: "Speaking exam (HSKK)", cardSub: "Speaking is tested separately in the HSKK. Pick the level that matches your HSK level.",
    beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced", forHsk: "fits HSK",
    prep: "Preparation", total: "Total", passLine: "Pass line", start: "Start speaking mock", last: "Last",
    repeat: "Listen and repeat", answer: "Listen and answer", open: "Answer questions", picture: "Describe the picture",
    retell: "Listen and retell", read: "Read aloud",
    insRepeat: "Listen to one sentence, then say it back exactly.",
    insAnswer: "Listen to the question, then answer with a short sentence.",
    insOpen: "Answer the question in several sentences. Keep talking until the time is nearly up.",
    insPicture: "Describe what happens in the picture: who, where, doing what.",
    insRetell: "Listen to a short story (played once), then retell it in your own words.",
    insRead: "Read this text aloud, clearly and with the right tones.",
    introMic: "The microphone records your answers. Recordings stay on this device for this session only.",
    introNoMic: "No microphone available. You can still practise: say your answers out loud, then rate yourself.",
    introStay: "Stay on this page until you finish; recordings are not stored permanently.",
    begin: "Begin", prepTitle: "Preparation time", prepLead: "As in the real test, prepare your answers for parts 2 and 3. You may take notes on paper.",
    prepReady: "I'm ready, start the test", listening: "Listen…", speakNow: "Speak now", getReady: "Get ready…",
    next: "Done, next", noMicTake: "No recording: say your answer now.",
    reviewTitle: "Review your answers", reviewLead: "Play your recording, compare it with the model, then rate it honestly. Your score is built from these ratings.",
    yourTake: "Your recording", model: "Model", modelAnswer: "Model answer", noTake: "No recording",
    spoke: "Spoke", sec: "s", match: "Match", suggested: "auto suggestion", rated: "rated",
    fillAll: "Mark all", seeScore: "See score", needRate: "Rate every answer first",
    r2: ["Not yet", "Partly", "Correct"], r4: ["0", "1", "2", "3", "4"],
    rubric2: "Correct = every word and tone right · Partly = meaning comes across with some errors · Not yet = could not.",
    rubric4: "4 = complete, fluent, almost no errors · 3 = clear, few errors · 2 = understandable but short/halting · 1 = very limited · 0 = no answer.",
    resultTitle: "Speaking score (estimate)", pass: "Pass", fail: "Not yet", again: "Try again", back: "Back to exams",
    resultNote: "This score comes from your own ratings with the rubric above. In the real HSKK, answers are rated by examiners.",
    rubricHow: "How to rate", showText: "Show text", partsDetail: "Parts and timing",
    focusTitle: "Focus next", practiceTalk: "Speaking practice", again2: "Retake mock", back2: "Back to exams",
    focus_repeat: "Repeating: listen once, then copy the tones and pauses exactly. Practise with Hold & repeat in the Speak tab.",
    focus_answer: "Answer in a full sentence, not one word: echo part of the question, then add your answer.",
    focus_picture: "Say who, where and what is happening, then add one opinion. Use 先…然后…最后 for order.",
    focus_open: "Use a frame: opinion, two reasons, one example, conclusion. Keep talking until time is nearly up.",
    focus_retell: "Note key words while listening, then retell in order: start, events, ending.",
    focus_read: "Read slowly and clearly; hold each tone and pause briefly at commas.",
    part: "Part", of: "of", leave: "Speaking mock stopped.", items: "items", min: "min",
    hsk12Write: "The official HSK 1–2 papers have only Listening and Reading; writing starts at HSK 3. Speaking is tested in the HSKK below.",
    course: "Speaking course", courseLessons: "lessons", courseLesson: "Open the lesson for this part",
    format: "Format", formatNew: "HSK 3.0 (new)", formatOld: "HSKK (old)",
    h3: "HSK 3 speaking (3.0)", h4: "HSK 4 speaking (3.0)", h5: "HSK 5 speaking (3.0)", h6: "HSK 6 speaking (3.0)",
    card3: "Speaking exam (HSK 3.0)",
    cardSub3: "In HSK 3.0 each of HSK 3 to 6 has its own speaking paper (HSK 口语), taken with the level. HSK 3: repeat sentences, talk about pictures, answer questions. HSK 4–6: listen and retell, tell a story from pictures, answer questions.",
    levels3: "HSK 1 and 2 have no speaking test in 3.0. In HSK 7–9 speaking is inside the main paper (not in Nadaku yet). The old HSKK stays under HSKK (old).",
    picture1: "Talk about a picture", picture3: "Tell a story from pictures", picture4: "Tell a story from pictures",
    insPicture1: "Say two or three sentences about the picture: who, doing what, and one more thing. There is no preparation time.",
    insPicture3: "Tell one complete story that links the three pictures, in their order.",
    insPicture4: "Tell one complete story that links the four pictures, in their order.",
    focus_picture1: "One picture, 15 seconds: who, doing what, then one more thing (where, when, why, how they feel). Two or three full sentences are enough.",
    focus_picture3: "Make the three pictures one story: situation, the event that changes it, result. Join them with 没想到, 于是, 后来, 结果 and close with the lesson.",
    focus_picture4: "Make the four pictures one story: situation, problem, what the person does, result. Join them with 没想到, 于是, 后来, 结果 and close with the lesson.",
    resultNote3: "This score comes from your own ratings (checklist and rubric). Official: 100 points, 60 passes (as listed by cnhsk.org). The official sample paper prints no rubric and no points per part, so Nadaku weights each part by its printed answer time. In the real test, answers are rated by examiners.",
    prepEachNote: "In 3.0 the preparation time is given right before the item it belongs to, not as one block at the start.",
    prepPer: "min to prepare before each item",
    prepLeadEach: "As in the real test, this preparation time is for this item only. Note key words on paper; when it runs out, the recording starts.",
    prepReadyEach: "I'm ready, answer now",
    picturesShow: "What the pictures show (help)",
    ckTitle: "Checklist", ckLead: "Tick what your recording has; Nadaku suggests the rating. You can still change it.",
    ckContent: "Content", ckQuality: "Delivery", ckSuggest: "Suggested by the checklist",
    ckShort: "capped because the speaking time was short",
    ckPicture: "Picture", ckLinked: "The pictures are linked into one story (于是, 后来, 结果…)", ckEnding: "The story has an ending or a lesson",
    ckWho: "Who or what is in the picture", ckDoing: "What they are doing", ckDetail: "One more thing (where, when, why, feeling)",
    ckDirect: "The first sentence answers the question directly", ckPoint1: "First point or reason", ckPoint2: "Second point or reason",
    ckExample: "One example or experience", ckClose: "A closing sentence",
    ckPace: "Even pace, few long pauses", ckSound: "Pronunciation and tones mostly right",
  },
};

function ht(key) {
  return HSKK_TEXT[state.lang][key] ?? HSKK_TEXT.en[key] ?? key;
}

function hskkLevelFor(hskLevel) {
  return hskLevel <= 2 ? "beginner" : hskLevel <= 4 ? "intermediate" : "advanced";
}

function hskkMaxRating(kind) {
  return kind === "repeat" || kind === "answer" ? 2 : 4;
}

// Score out of 100 from the ratings: each part weighs its official time share; inside a part every item counts the same.
function hskkScore(paper, ratings) {
  const parts = paper.parts.map((part, p) => {
    const max = hskkMaxRating(part.kind);
    const got = part.items.reduce((sum, _item, i) => sum + Math.max(0, Math.min(max, Number(ratings[`${p}-${i}`]) || 0)), 0);
    return Math.round((part.points * got) / (max * part.items.length) * 10) / 10;
  });
  const total = Math.round(parts.reduce((a, b) => a + b, 0));
  return { parts, total, passed: total >= paper.pass };
}

// Share of the target characters that appear in order in the recognised text (longest common subsequence).
function hskkCharMatch(target, heard) {
  const a = [...String(target).replace(/[^\u4e00-\u9fff]/g, "")];
  const b = [...String(heard).replace(/[^\u4e00-\u9fff]/g, "")];
  if (!a.length) {
    return 0;
  }
  const row = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = 0;
    for (let j = 1; j <= b.length; j += 1) {
      const keep = row[j];
      row[j] = a[i - 1] === b[j - 1] ? prev + 1 : Math.max(row[j], row[j - 1]);
      prev = keep;
    }
  }
  return row[b.length] / a.length;
}

function hskkSuggestRating(kind, take) {
  if (!take) {
    return null;
  }
  if (take.voiced === 0) {
    return 0;
  }
  if (typeof take.match === "number") {
    if (kind === "repeat") {
      return take.match >= 0.9 ? 2 : take.match >= 0.5 ? 1 : 0;
    }
    if (kind === "read") {
      return take.match >= 0.95 ? 4 : take.match >= 0.85 ? 3 : take.match >= 0.7 ? 2 : take.match >= 0.4 ? 1 : 0;
    }
  }
  return null;
}

// One load per page: two screens asking at once (a route that renders twice) must not add the scripts twice.
let hskkLoading = null;

function loadHskkData() {
  if (hskkLoading) {
    return hskkLoading;
  }
  const pictures = typeof loadScriptOnce === "function" ? loadScriptOnce("pictures.js", "PICTURES") : Promise.resolve();
  const papers = typeof HSKK_PAPERS !== "undefined" ? Promise.resolve() : new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "hskk.js";
    script.onload = resolve;
    script.onerror = () => reject(new Error("could not load hskk.js"));
    document.head.appendChild(script);
  });
  // The speaking course (lessons, drills, tips in the review); the mock still runs without it.
  const course = typeof loadScriptOnce === "function" ? loadScriptOnce("hskk_course.js", "renderHskkCourse").catch(() => null) : Promise.resolve();
  const papers3 = typeof HSKK3_PAPERS !== "undefined" || typeof loadScriptOnce !== "function" ? Promise.resolve() : loadScriptOnce("hskk3.js", "HSKK3_PAPERS");
  hskkLoading = Promise.all([pictures, papers, course, papers3]).catch((error) => {
    hskkLoading = null;
    throw error;
  });
  return hskkLoading;
}

// Lessons of the speaking course passed at a level (a lesson is one part of the test; 60 % passes).
function hskkCourseDone(levelId) {
  const marks = ((state.hskkCourse && typeof state.hskkCourse === "object" ? state.hskkCourse : {})[levelId]) || {};
  return HSKK_META[levelId].parts.filter(([kind]) => marks[kind] && marks[kind].best >= 60).length;
}

// ---------- exam home card ----------
function hskkHomeCardHtml(hskLevel, nadaTag = "") {
  const format = hskkFormat(hskLevel);
  const levelId = hskkLevelIn(format, hskLevel);
  const levels = format === "3" ? HSKK3_LEVELS : HSKK_LEVELS;
  const meta = HSKK_META[levelId];
  const paperSet = hskkSet(levelId);
  const last = (state.hskkAttempts || []).filter((a) => a.level === levelId && (a.set || "A") === paperSet).slice(-1)[0];
  const testMinutes = meta.parts.reduce((sum, p) => sum + p[2], 0);
  const cardName = ht(format === "3" ? "card3" : "card");
  return `<section class="card hskk-card" aria-label="${cardName}">
    <div class="paper-head"><h2 class="h3">${cardName}</h2>
      <span class="pill">${meta.items} ${ht("items")} · ${meta.minutes} ${ht("min")}</span></div>
    <p class="small muted tight">${ht(format === "3" ? "cardSub3" : "cardSub")}</p>
    <div class="seg seg-small hk-format" role="radiogroup" aria-label="${ht("format")}">
      ${[["3", "formatNew"], ["2", "formatOld"]].map(([id, name]) => `<button class="seg-btn ${id === format ? "on" : ""}" role="radio" aria-checked="${id === format}" data-hskk-format="${id}">${ht(name)}</button>`).join("")}
    </div>
    <div class="seg seg-small set-seg" role="radiogroup" aria-label="${format === "3" ? "HSK 3.0" : "HSKK"}">
      ${levels.map((id) => `<button class="seg-btn ${id === levelId ? "on" : ""}" role="radio" aria-checked="${id === levelId}" data-hskk="${id}">${format === "3" ? `HSK ${HSKK_META[id].hsk}` : ht(id)}</button>`).join("")}
    </div>
    ${format === "3" ? `<p class="small muted tight" id="hskk-levels3">${ht("levels3")}</p>` : ""}
    <div class="seg seg-small set-seg" role="radiogroup" aria-label="${ht("paperSet")}">
      ${hskkSetsOf(levelId).map((set) => `<button class="seg-btn ${set === paperSet ? "on" : ""}" role="radio" aria-checked="${set === paperSet}" data-hskk-set="${set}" data-of="${levelId}">${ht("paperSet")} ${set}</button>`).join("")}
    </div>
    <details class="hk-parts-detail"><summary>${ht("partsDetail")}</summary>
    <table class="paper-table">
      <thead><tr><th>${ht("part")}</th><th class="num">${ht("items")}</th><th class="num">${ht("min")}</th></tr></thead>
      <tbody>${meta.parts.map(([kind, n, m], i) => `<tr><td><span lang="zh-CN">${HSKK_PART_ZH[i + 1]}</span> · ${hskkKindName(levelId, kind)}</td><td class="num">${n}</td><td class="num">${m}</td></tr>`).join("")}
        <tr><td>${ht("prep")}</td><td class="num"></td><td class="num">${meta.prep}</td></tr></tbody>
      <tfoot><tr><td>${ht("total")}</td><td class="num">${meta.items}</td><td class="num">${testMinutes + meta.prep}</td></tr></tfoot>
    </table>${format === "3" ? `<p class="small muted tight" id="hskk-prep-each">${ht("prepEachNote")}</p>` : ""}</details>
    <p class="small muted">${ht("passLine")}: <b>60</b> / 100 · ${ht("forHsk")} ${meta.hsk}${last ? ` · ${ht("last")}: <b>${last.total}</b>` : ""}</p>
    <a class="btn block${nadaTag ? " nada-pick" : " ghost"}" id="hskk-start" href="#exam/hskk-${levelId}">${icon("mic", 18)} ${ht("start")}${nadaTag}</a>
    <a class="btn ghost block" id="hskk-course-open" href="#exam/hskk-course/${levelId}">${icon("book", 18)} ${ht("course")} · ${hskkCourseDone(levelId)} / ${meta.parts.length} ${ht("courseLessons")}</a>
  </section>`;
}

function hskkBindHome(rerender) {
  document.querySelectorAll("[data-hskk-format]").forEach((el) => {
    el.onclick = () => {
      state.hskkFormat = el.dataset.hskkFormat;
      saveState();
      rerender();
    };
  });
  document.querySelectorAll("[data-hskk-set]").forEach((el) => {
    el.onclick = () => {
      state[hskkIs3(el.dataset.of) ? "hskkSet3" : "hskkSet"] = el.dataset.hskkSet;
      saveState();
      rerender();
    };
  });
  document.querySelectorAll("[data-hskk]").forEach((el) => {
    el.onclick = () => {
      state[hskkIs3(el.dataset.hskk) ? "hskkLevel3" : "hskkLevel"] = el.dataset.hskk;
      saveState();
      rerender();
    };
  });
}

// ---------- recording ----------
async function hskkOpenMic() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    return null;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    ctx.createMediaStreamSource(stream).connect(analyser);
    return { stream, ctx, analyser };
  } catch (error) {
    return null;
  }
}

function hskkCloseMic(mic) {
  if (!mic) {
    return;
  }
  mic.stream.getTracks().forEach((track) => track.stop());
  if (mic.ctx && mic.ctx.state !== "closed") {
    mic.ctx.close();
  }
}

// One answer: MediaRecorder for playback, an RMS meter for speaking time, optional online recognition for a match score.
function hskkStartTake(mic, target, onLevel) {
  const take = { voiced: 0, url: null, heard: "" };
  if (!mic) {
    return { stop: async () => null };
  }
  let recorder = null;
  const chunks = [];
  if (typeof MediaRecorder !== "undefined") {
    try {
      recorder = new MediaRecorder(mic.stream);
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size) {
          chunks.push(e.data);
        }
      };
      recorder.start();
    } catch (error) {
      recorder = null;
    }
  }
  const buffer = new Float32Array(mic.analyser.fftSize);
  let floor = 0.01;
  const meter = setInterval(() => {
    mic.analyser.getFloatTimeDomainData(buffer);
    let sum = 0;
    for (let i = 0; i < buffer.length; i += 1) {
      sum += buffer[i] * buffer[i];
    }
    const rms = Math.sqrt(sum / buffer.length);
    floor = Math.min(floor * 1.002, Math.max(0.004, rms));
    if (rms > Math.max(0.02, floor * 3)) {
      take.voiced += 0.1;
    }
    onLevel(Math.min(1, rms * 8));
  }, 100);
  let recognition = null;
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (target && state.onlineSpeech && navigator.onLine && Recognition) {
    try {
      recognition = new Recognition();
      recognition.lang = "zh-CN";
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.onresult = (event) => {
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          if (event.results[i].isFinal) {
            take.heard += event.results[i][0].transcript;
          }
        }
      };
      recognition.onerror = () => {};
      recognition.start();
    } catch (error) {
      recognition = null;
    }
  }
  return {
    stop: () => new Promise((resolve) => {
      clearInterval(meter);
      if (recognition) {
        try {
          recognition.stop();
        } catch (error) {
          /* already stopped */
        }
      }
      const finish = () => {
        take.voiced = Math.round(take.voiced);
        if (chunks.length) {
          take.url = URL.createObjectURL(new Blob(chunks, { type: chunks[0].type || "audio/webm" }));
        }
        // Recognition results arrive a moment after stop(); give them a short window.
        setTimeout(() => {
          if (target && take.heard) {
            take.match = Math.round(hskkCharMatch(target, take.heard) * 100) / 100;
          }
          resolve(take);
        }, recognition ? 600 : 0);
      };
      if (recorder && recorder.state !== "inactive") {
        recorder.onstop = finish;
        recorder.stop();
      } else {
        finish();
      }
    }),
  };
}

// ---------- session ----------
let hskkSession = null;

function renderHskkScreen(arg) {
  if (arg === "hskk-course") {
    // The router hands over the first part of the address only; level, lesson and drill follow it.
    const address = location.hash;
    view.innerHTML = `<h1>${ht("course")}</h1><p class="muted">${typeof et === "function" ? et("loading") : "…"}</p>`;
    loadHskkData()
      .then(() => {
        if (location.hash !== address) {
          return;
        }
        if (typeof renderHskkCourse === "function") {
          renderHskkCourse(address.slice("#exam/hskk-course".length));
        } else {
          location.hash = "#exam";
        }
      })
      .catch(() => {
        view.innerHTML = `<h1>${ht("course")}</h1><div class="card"><p>${esc(t("noAudio"))}</p></div>`;
      });
    return;
  }
  const levelId = String(arg).replace("hskk-", "");
  if (!hskkKnownLevel(levelId)) {
    location.hash = "#exam";
    return;
  }
  view.innerHTML = `<h1>${ht("card")}</h1><p class="muted">${typeof et === "function" ? et("loading") : "…"}</p>`;
  loadHskkData()
    .then(() => {
      if (location.hash === `#exam/hskk-${levelId}`) {
        hskkRun(levelId);
      }
    })
    .catch(() => {
      view.innerHTML = `<h1>${ht("card")}</h1><div class="card"><p>${esc(t("noAudio"))}</p></div>`;
    });
}

// opts.speed < 1 shortens every timer (tests); opts.noMic skips the microphone.
// opts.paper runs a given paper instead of the set (a course drill: one part, paper.drill names it); opts.route is its address.
function hskkRun(levelId, opts = {}) {
  if (hskkSession) {
    hskkSession.cleanup();
  }
  const paperSet = opts.set || hskkSet(levelId);
  const paper = opts.paper || hskkPaper(levelId, paperSet) || hskkPaper(levelId, "A");
  const speed = opts.speed || 1;
  const voiceLevel = HSKK_VOICE_LEVEL[levelId];
  const route = opts.route || `#exam/hskk-${levelId}`;
  const session = {
    levelId, paper, partIndex: 0, itemIndex: 0, takes: {}, ratings: {}, suggested: {}, phase: "intro",
    mic: null, timer: null, take: null, token: 0,
  };
  hskkSession = session;
  const lang = state.lang === "id" ? "id" : "en";
  const levelName = `${hskkLevelTitle(levelId)} · ${paper.drill ? paper.label : `${ht("paperSet")} ${paperSet}`}`;
  const itemCount = paper.parts.reduce((sum, p) => sum + p.items.length, 0);

  const onHashChange = () => {
    if (location.hash !== route && hskkSession === session) {
      session.cleanup();
    }
  };
  window.addEventListener("hashchange", onHashChange);

  session.cleanup = () => {
    clearInterval(session.timer);
    session.token += 1;
    examPlayToken += 1;
    stopAudio();
    if (session.take) {
      session.take.stop();
      session.take = null;
    }
    hskkCloseMic(session.mic);
    session.mic = null;
    window.removeEventListener("hashchange", onHashChange);
    view.onclick = null;
    document.body.classList.remove("exam-focus", "hskk-on");
    if (hskkSession === session) {
      hskkSession = null;
    }
  };

  function part() {
    return paper.parts[session.partIndex];
  }

  function item() {
    return part().items[session.itemIndex];
  }

  function key(p = session.partIndex, i = session.itemIndex) {
    return `${p}-${i}`;
  }

  function insFor(kind) {
    const name = kind === "picture" ? hskkPictureKey(levelId) : kind;
    return ht(`ins${name[0].toUpperCase()}${name.slice(1)}`);
  }

  function clock(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  function countdown(seconds, onTick, onEnd) {
    clearInterval(session.timer);
    const ends = Date.now() + seconds * 1000 * speed;
    const step = () => {
      const left = (ends - Date.now()) / 1000 / speed;
      onTick(left);
      if (left <= 0) {
        clearInterval(session.timer);
        onEnd();
      }
    };
    session.timer = setInterval(step, 250 * Math.min(1, speed * 4));
    step();
  }

  function play(text, onDone) {
    examPlayToken += 1;
    const token = examPlayToken;
    let done = false;
    const finish = () => {
      if (!done && token === examPlayToken) {
        done = true;
        onDone();
      }
    };
    // Safety net: never wait on audio longer than its plausible length.
    setTimeout(finish, Math.max(4000, [...text].length * 450) * speed);
    if (speed < 1) {
      setTimeout(finish, 30);
      return;
    }
    speakExamLines([text], voiceLevel, token, finish);
  }

  function intro() {
    session.phase = "intro";
    document.body.classList.add("exam-focus", "hskk-on");
    const hasMicApi = !opts.noMic && navigator.mediaDevices && navigator.mediaDevices.getUserMedia;
    view.innerHTML = `
      <div class="ex-intro card hk-intro">
        <p class="eyebrow">${levelName} · ${ht("forHsk")} ${HSKK_META[levelId].hsk}</p>
        <h1>${paper.drill ? hskkKindName(levelId, paper.drill) : ht(hskkIs3(levelId) ? "card3" : "card")}</h1>
        <p class="ex-intro-meta">${itemCount} ${ht("items")} · ${paper.minutes} ${ht("min")} · ${ht("passLine")} 60 / 100</p>
        <ol class="ex-parts">${paper.parts.map((p) => `<li><b lang="zh-CN">${HSKK_PART_ZH[p.part]}</b> <span class="muted">${hskkKindName(levelId, p.kind)} · ${p.items.length} ${ht("items")} · ${p.minutes} ${ht("min")}</span><br><span class="small">${insFor(p.kind)}</span>${paper.prepEach && p.items[0].prep ? `<br><span class="small muted hk-prep-per">${hskkPrepMinutes(p.items[0].prep)} ${ht("prepPer")}</span>` : ""}</li>`).join("")}</ol>
        <p class="small muted">${hasMicApi ? ht("introMic") : ht("introNoMic")} ${ht("introStay")}</p>
        <button class="btn block" id="hk-begin">${icon("mic", 18)} ${ht("begin")}</button>
      </div>`;
    warmExamVoices();
    document.getElementById("hk-begin").onclick = async () => {
      document.getElementById("hk-begin").disabled = true;
      session.mic = hasMicApi ? await hskkOpenMic() : null;
      if (hskkSession !== session) {
        hskkCloseMic(session.mic);
        return;
      }
      start();
    };
  }

  // A part that is only heard has no preparation time (a drill of it starts straight away).
  // HSK 3.0 papers (prepEach) give the preparation right before each item instead: showItem() opens it.
  function start() {
    if (paper.prep && !paper.prepEach) {
      prep();
    } else {
      showItem();
    }
  }

  // Preparation for one item (HSK 3.0): the item is shown with its own clock; the answer starts when it runs out.
  function prepItem() {
    clearInterval(session.timer);
    session.phase = "prep";
    const p = part();
    const it = item();
    const k = key();
    view.innerHTML = `
      <div class="card hk-prep hk-prep-item">
        <p class="eyebrow">${levelName} · ${ht("part")} ${p.part} · ${session.itemIndex + 1} ${ht("of")} ${p.items.length}</p>
        <div class="row hk-prep-head"><h1>${ht("prepTitle")}</h1><span class="spacer"></span><span class="hk-clock" id="hk-clock">${clock(it.prep)}</span></div>
        <p class="small muted">${ht("prepLeadEach")}</p>
        <div class="hk-prep-part"><p class="hk-part-label"><b lang="zh-CN">${HSKK_PART_ZH[p.part]}</b> · ${hskkKindName(levelId, p.kind)}</p>
          ${promptHtml(p.kind, it, true)}</div>
        <button class="btn block" id="hk-ready">${ht("prepReadyEach")}</button>
      </div>`;
    const done = () => {
      if (hskkSession !== session || session.phase !== "prep" || key() !== k) {
        return;
      }
      session.prepared = k;
      showItem();
    };
    session.prepDone = done;
    const clockEl = document.getElementById("hk-clock");
    if (!opts.holdPrep) {
      countdown(it.prep, (left) => {
        clockEl.textContent = clock(left);
      }, done);
    }
    document.getElementById("hk-ready").onclick = done;
  }

  function prepMaterials() {
    return (paper.drill ? paper.parts : paper.parts.slice(1)).map((p) => `
      <div class="hk-prep-part"><p class="hk-part-label"><b lang="zh-CN">${HSKK_PART_ZH[p.part]}</b> · ${hskkKindName(levelId, p.kind)}</p>
        ${p.items.map((it) => promptHtml(p.kind, it, true)).join("")}</div>`).join("");
  }

  function prep() {
    session.phase = "prep";
    view.innerHTML = `
      <div class="card hk-prep">
        <p class="eyebrow">${levelName}</p>
        <div class="row hk-prep-head"><h1>${ht("prepTitle")}</h1><span class="spacer"></span><span class="hk-clock" id="hk-clock">${clock(paper.prep * 60)}</span></div>
        <p class="small muted">${paper.prepLead || ht("prepLead")}</p>
        ${prepMaterials()}
        <button class="btn block" id="hk-ready">${ht("prepReady")}</button>
      </div>`;
    const clockEl = document.getElementById("hk-clock");
    countdown(paper.prep * 60, (left) => {
      clockEl.textContent = clock(left);
    }, () => showItem());
    document.getElementById("hk-ready").onclick = () => showItem();
  }

  // What the learner sees for an item. Listening items hide the text until the review.
  function promptHtml(kind, it, inPrep = false) {
    const pinyin = levelId === "beginner" ? `<span class="ex-py">${esc(it.py)}</span>` : "";
    if (kind === "picture") {
      return `${hskkSceneHtml(it, inPrep ? 52 : 64, lang)}
        <p class="hk-q">${pinyin}<span lang="zh-CN">${esc(it.zh)}</span></p>`;
    }
    if (kind === "read") {
      return `<p class="hk-passage" lang="zh-CN">${esc(it.zh)}</p>`;
    }
    if (kind === "open") {
      return `<p class="hk-q">${pinyin}<span lang="zh-CN">${esc(it.zh)}</span></p>`;
    }
    return `<div class="hk-listen">${icon("listen", 28)}<span>${ht("listening")}</span></div>`;
  }

  function showItem() {
    clearInterval(session.timer);
    const p = part();
    const it = item();
    if (paper.prepEach && it.prep && session.prepared !== key()) {
      prepItem();
      return;
    }
    session.phase = "item";
    const n = session.itemIndex + 1;
    view.innerHTML = `
      <div class="card hk-item">
        <p class="eyebrow">${levelName} · ${ht("part")} ${p.part} · ${n} ${ht("of")} ${p.items.length}</p>
        <h2 class="hk-part-title"><span lang="zh-CN">${HSKK_PART_ZH[p.part]}</span> · ${hskkKindName(levelId, p.kind)}</h2>
        <p class="small muted tight">${insFor(p.kind)}</p>
        <div class="hk-prompt" id="hk-prompt">${promptHtml(p.kind, it)}</div>
        <div class="hk-rec" id="hk-rec" aria-live="polite">
          <span class="hk-dot" aria-hidden="true"></span><span id="hk-status">${ht("listening")}</span>
          <span class="spacer"></span><span class="hk-clock" id="hk-clock">${clock(it.sec)}</span>
        </div>
        <div class="hk-meter" aria-hidden="true"><i id="hk-meter"></i></div>
        <button class="btn ghost block" id="hk-next" disabled>${ht("next")}</button>
      </div>`;
    const listenFirst = ["repeat", "answer", "retell"].includes(p.kind) || (p.kind === "open" && levelId === "beginner");
    if (listenFirst) {
      play(it.zh, () => speak());
    } else {
      document.getElementById("hk-status").textContent = ht("getReady");
      setTimeout(() => speak(), 1500 * speed);
    }
  }

  function speak() {
    if (hskkSession !== session || session.phase !== "item") {
      return;
    }
    const p = part();
    const it = item();
    const k = key();
    const rec = document.getElementById("hk-rec");
    const status = document.getElementById("hk-status");
    const clockEl = document.getElementById("hk-clock");
    const meterEl = document.getElementById("hk-meter");
    const nextBtn = document.getElementById("hk-next");
    if (!rec) {
      return;
    }
    rec.classList.add("on");
    status.textContent = session.mic ? ht("speakNow") : ht("noMicTake");
    nextBtn.disabled = false;
    const target = p.kind === "repeat" || p.kind === "read" ? it.zh : "";
    session.take = hskkStartTake(session.mic, target, (level) => {
      meterEl.style.width = `${Math.round(level * 100)}%`;
    });
    let finished = false;
    const done = async () => {
      if (finished) {
        return;
      }
      finished = true;
      clearInterval(session.timer);
      const take = session.take;
      session.take = null;
      const result = take ? await take.stop() : null;
      if (hskkSession !== session) {
        return;
      }
      if (result) {
        session.takes[k] = { ...result, sec: it.sec };
        const suggestion = hskkSuggestRating(p.kind, result);
        if (suggestion !== null) {
          session.ratings[k] = suggestion;
          session.suggested[k] = true;
        }
      }
      advance();
    };
    nextBtn.onclick = done;
    countdown(it.sec, (left) => {
      clockEl.textContent = clock(left);
    }, done);
  }

  function advance() {
    if (session.itemIndex < part().items.length - 1) {
      session.itemIndex += 1;
    } else if (session.partIndex < paper.parts.length - 1) {
      session.partIndex += 1;
      session.itemIndex = 0;
    } else {
      review();
      return;
    }
    showItem();
  }

  function ratingButtons(kind, k) {
    const labels = hskkMaxRating(kind) === 2 ? ht("r2") : ht("r4");
    return `<div class="seg seg-small hk-rate" role="radiogroup" aria-label="${ht("rated")}">${labels.map((label, v) => `<button class="seg-btn ${session.ratings[k] === v ? "on" : ""}" role="radio" aria-checked="${session.ratings[k] === v}" data-rate="${k}" data-v="${v}">${label}</button>`).join("")}</div>`;
  }

  function reviewItemHtml(p, partIdx, it, i) {
    const k = key(partIdx, i);
    const take = session.takes[k];
    const metrics = take ? [
      `<span class="pill tiny">${ht("spoke")} ${take.voiced}/${take.sec} ${ht("sec")}</span>`,
      typeof take.match === "number" ? `<span class="pill tiny">${ht("match")} ${Math.round(take.match * 100)}%</span>` : "",
      session.suggested[k] ? `<span class="muted tiny">${ht("suggested")}</span>` : "",
    ].join(" ") : "";
    const model = it.model ? `<details class="hk-model"><summary>${ht("modelAnswer")}</summary>
        <p><span class="ex-py">${esc(it.model_py)}</span><span lang="zh-CN">${esc(it.model)}</span></p></details>` : "";
    const scene = p.kind === "picture" ? hskkSceneHtml(it, 36, lang, true) : "";
    const points = hskkIs3(levelId) && hskkMaxRating(p.kind) === 4 ? hskkCheckPoints(p.kind, it) : null;
    const tick = (group) => (point) => `<label class="hk-tick"><input type="checkbox" data-tick="${k}" data-group="${group}"> ${point.zh ? `<span lang="zh-CN">${esc(point.zh)}</span>` : esc(point.text)}</label>`;
    const checklist = points ? `<div class="hk-check" id="hk-check-${k}">
        <p class="small tight"><b>${ht("ckTitle")}</b> <span class="muted">${ht("ckLead")}</span></p>
        <p class="tiny muted tight">${ht("ckContent")}</p>${points.content.map(tick("content")).join("")}
        <p class="tiny muted tight">${ht("ckQuality")}</p>${points.quality.map(tick("quality")).join("")}
        <p class="small muted tight hk-check-out" id="hk-check-out-${k}" aria-live="polite"></p>
      </div>` : "";
    return `<li class="hk-rev-item" id="hk-rev-${k}">
      ${scene}
      ${it.zh.length > 40
        ? `<details class="hk-rev-long"><summary><span lang="zh-CN">${esc(it.zh.slice(0, 14))}…</span> <span class="muted small">${ht("showText")}</span></summary>
            <p class="hk-rev-text"><span class="ex-py">${esc(it.py)}</span><span lang="zh-CN">${esc(it.zh)}</span><span class="muted small">${esc(it[lang])}</span></p></details>`
        : `<p class="hk-rev-text"><span class="ex-py">${esc(it.py)}</span><span lang="zh-CN">${esc(it.zh)}</span><span class="muted small">${esc(it[lang])}</span></p>`}
      ${model}
      ${checklist}
      <div class="row hk-rev-audio">
        <button class="btn ghost small" data-model="${k}">${icon("sound", 16)} ${ht("model")}</button>
        ${take && take.url ? `<audio controls preload="none" src="${take.url}" aria-label="${ht("yourTake")}"></audio>` : `<span class="muted small">${ht("noTake")}</span>`}
      </div>
      <div class="row hk-rev-foot">${metrics}<span class="spacer"></span>${ratingButtons(p.kind, k)}</div>
    </li>`;
  }

  function unrated() {
    let count = 0;
    paper.parts.forEach((p, partIdx) => p.items.forEach((_it, i) => {
      if (typeof session.ratings[key(partIdx, i)] !== "number") {
        count += 1;
      }
    }));
    return count;
  }

  function review() {
    clearInterval(session.timer);
    session.phase = "review";
    hskkCloseMic(session.mic);
    session.mic = null;
    document.body.classList.remove("exam-focus");
    const total = paper.parts.reduce((sum, p) => sum + p.items.length, 0);
    view.innerHTML = `
      <p class="eyebrow">${levelName}</p>
      <h1>${ht("reviewTitle")}</h1>
      <p class="muted lead">${ht("reviewLead")}</p>
      ${paper.parts.map((p, partIdx) => {
        const max = hskkMaxRating(p.kind);
        return `<section class="card hk-review-part">
          <div class="row"><h2 class="h3"><span lang="zh-CN">${HSKK_PART_ZH[p.part]}</span> · ${hskkKindName(levelId, p.kind)}</h2><span class="spacer"></span>
            <button class="btn ghost small" data-fill="${partIdx}" data-v="${max}">${ht("fillAll")}: ${(max === 2 ? ht("r2") : ht("r4"))[max]}</button></div>
          <details class="hk-rubric"><summary class="small">${ht("rubricHow")}</summary><p class="small muted tight">${max === 2 ? ht("rubric2") : ht("rubric4")}</p></details>
          ${typeof hskkCourseTipsHtml === "function" ? hskkCourseTipsHtml(levelId, p.kind) : ""}
          <ol class="hk-rev-list">${p.items.map((it, i) => reviewItemHtml(p, partIdx, it, i)).join("")}</ol>
        </section>`;
      }).join("")}
      <div class="card hk-review-foot">
        <span id="hk-rated">${total - unrated()} / ${total} ${ht("rated")}</span><span class="spacer"></span>
        <button class="btn" id="hk-score">${ht("seeScore")}</button>
      </div>`;
    const refresh = () => {
      const left = unrated();
      document.getElementById("hk-rated").textContent = `${total - left} / ${total} ${ht("rated")}`;
      const btn = document.getElementById("hk-score");
      btn.disabled = left > 0;
      btn.title = left > 0 ? ht("needRate") : "";
    };
    const showRating = (k) => {
      const group = document.querySelector(`#hk-rev-${k} .hk-rate`);
      if (group) {
        group.querySelectorAll(".seg-btn").forEach((b) => {
          const on = Number(b.dataset.v) === session.ratings[k];
          b.classList.toggle("on", on);
          b.setAttribute("aria-checked", String(on));
        });
      }
    };
    view.onclick = (event) => {
      const rate = event.target.closest("[data-rate]");
      const fill = event.target.closest("[data-fill]");
      const model = event.target.closest("[data-model]");
      const ticked = event.target.matches && event.target.matches("input[data-tick]") ? event.target : null;
      if (ticked) {
        // The checklist suggests the rating; a rating picked by hand afterwards still wins.
        const k = ticked.dataset.tick;
        const share = (group) => {
          const boxes = [...document.querySelectorAll(`#hk-check-${k} input[data-group="${group}"]`)];
          return boxes.filter((box) => box.checked).length / boxes.length;
        };
        const uncapped = hskkChecklistRating(share("content"), share("quality"), null);
        const rating = hskkChecklistRating(share("content"), share("quality"), session.takes[k]);
        session.ratings[k] = rating;
        session.suggested[k] = true;
        document.getElementById(`hk-check-out-${k}`).textContent = `${ht("ckSuggest")}: ${rating} / 4${rating < uncapped ? ` (${ht("ckShort")})` : ""}`;
        showRating(k);
        refresh();
      } else if (rate) {
        session.ratings[rate.dataset.rate] = Number(rate.dataset.v);
        delete session.suggested[rate.dataset.rate];
        rate.parentElement.querySelectorAll(".seg-btn").forEach((b) => {
          const on = b === rate;
          b.classList.toggle("on", on);
          b.setAttribute("aria-checked", String(on));
        });
        refresh();
      } else if (fill) {
        // Only fills the answers not rated yet, so a careful rating is never overwritten.
        const partIdx = Number(fill.dataset.fill);
        paper.parts[partIdx].items.forEach((_it, i) => {
          const k = key(partIdx, i);
          if (typeof session.ratings[k] !== "number") {
            session.ratings[k] = Number(fill.dataset.v);
            const group = document.querySelector(`#hk-rev-${k} .hk-rate`);
            if (group) {
              group.querySelectorAll(".seg-btn").forEach((b) => {
                const on = Number(b.dataset.v) === session.ratings[k];
                b.classList.toggle("on", on);
                b.setAttribute("aria-checked", String(on));
              });
            }
          }
        });
        refresh();
      } else if (model) {
        const [partIdx, i] = model.dataset.model.split("-").map(Number);
        const it = paper.parts[partIdx].items[i];
        stopAudio();
        play(it.model || it.zh, () => {});
      }
    };
    document.getElementById("hk-score").onclick = () => {
      if (unrated() === 0) {
        result();
      }
    };
    refresh();
  }

  function result() {
    view.onclick = null;
    session.phase = "result";
    const score = hskkScore(paper, session.ratings);
    if (paper.drill && typeof hskkCourseNote === "function") {
      // A drill of the speaking course: it marks its lesson and is not kept as a mock attempt.
      hskkCourseNote(levelId, paper, score.total);
      addXP(Math.max(1, Math.round(score.total / 20)));
      saveState();
      view.innerHTML = hskkCourseResultHtml(levelId, paper, score);
      document.getElementById("hk-again").onclick = () => hskkCourseStartDrill(levelId, paper.parts[0].part, opts);
      return;
    }
    // Weakest part by share of its points; ties go to the earlier part (it comes first in the test).
    const weakIndex = paper.parts.reduce((best, p, i) => (score.parts[i] / p.points < score.parts[best] / paper.parts[best].points ? i : best), 0);
    const weakPart = paper.parts[weakIndex];
    state.hskkAttempts = [...(state.hskkAttempts || []), {
      level: levelId, set: paperSet, date: Date.now(), total: score.total, passed: score.passed, parts: score.parts,
    }].slice(-20);
    addXP(Math.max(1, Math.round(score.total / 10)));
    if (typeof hskkCourseSeenPaper === "function") {
      hskkCourseSeenPaper(levelId, paperSet, paper);
    }
    saveState();
    view.innerHTML = `
      <div class="card center hk-result">
        ${typeof mascotSvg === "function" ? mascotSvg(score.passed ? "cheer" : "encourage", 72) : ""}
        <p class="eyebrow">${levelName}</p>
        <h1>${ht("resultTitle")}</h1>
        <div class="hk-score"><b>${score.total}</b><span>/ 100</span></div>
        <span class="pill ${score.passed ? "green" : ""}">${score.passed ? ht("pass") : ht("fail")} · ${ht("passLine")} 60</span>
        <ul class="hk-part-scores">${paper.parts.map((p, i) => `<li><span><span lang="zh-CN">${HSKK_PART_ZH[p.part]}</span> · ${hskkKindName(levelId, p.kind)}</span>
          <span class="hk-bar"><i style="width:${Math.round((score.parts[i] / p.points) * 100)}%"></i></span><b>${score.parts[i]}</b><span class="muted small">/ ${p.points}</span></li>`).join("")}</ul>
        <p class="small muted">${ht(hskkIs3(levelId) ? "resultNote3" : "resultNote")}</p>
      </div>
      <section class="card hk-focus">
        <p class="eyebrow">${ht("focusTitle")}</p>
        <h2 class="h3"><span lang="zh-CN">${HSKK_PART_ZH[weakPart.part]}</span> · ${hskkKindName(levelId, weakPart.kind)} <span class="muted small">${score.parts[weakIndex]} / ${weakPart.points}</span></h2>
        <p class="small">${ht(`focus_${weakPart.kind === "picture" ? hskkPictureKey(levelId) : weakPart.kind}`)}</p>
        ${typeof renderHskkCourse === "function" ? `<a class="btn small" id="hk-lesson" href="#exam/hskk-course/${levelId}/${weakPart.part}">${icon("book", 16)} ${ht("courseLesson")}</a>` : ""}
        <a class="btn ghost small" href="#talk">${icon("mic", 16)} ${ht("practiceTalk")}</a>
      </section>
      ${typeof guideNextHtml === "function" ? guideNextHtml() : ""}
      <div class="row hk-result-actions">
        <a class="btn-text" href="#exam" id="hk-back">${ht("back2")}</a>
        <button class="btn-text" id="hk-again">${icon("restart", 14)} ${ht("again2")}</button>
      </div>`;
    document.getElementById("hk-again").onclick = () => hskkRun(levelId, opts);
  }

  session.controls = {
    begin: () => {
      session.mic = null;
      start();
    },
    ready: () => {
      if (session.phase === "prep" && paper.prepEach && session.prepDone) {
        session.prepDone();
      } else {
        showItem();
      }
    },
    next: () => {
      const btn = document.getElementById("hk-next");
      if (btn && !btn.disabled) {
        btn.click();
      }
    },
    review: () => review(),
    rateAll: (value) => {
      paper.parts.forEach((p, partIdx) => p.items.forEach((_it, i) => {
        session.ratings[key(partIdx, i)] = Math.min(value, hskkMaxRating(p.kind));
      }));
    },
  };
  intro();
  return session;
}
