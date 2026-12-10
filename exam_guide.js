/* Nadaku guide to the HSK 3.0 paper: how to pass, and one lesson for every question type of the level.
   The numbers (questions, minutes, the 60 % line) are read from the paper itself, so they cannot drift from it.
   A lesson says what the part asks, how to work through it, the usual traps and the pace, and opens practice of
   exactly that part. Page: #exam/guide. Loaded after exam_ui.js and exam_bank.js. */
"use strict";

const PASS_GUIDE_TEXT = {
  id: {
    title: "Cara lulus HSK 3.0", lead: "Isi kertasnya, cara mengerjakan tiap jenis soal, lalu latihan langsung pada bagian itu.",
    back: "Kembali ke Ujian", facts: "Angka yang perlu kamu tahu", need: "Benar minimal", of: "dari", perItem: "per soal",
    line: "Patokan 60 %: {pass} dari {total}. CTI belum mengumumkan batas lulus HSK 3.0, juga tidak ada batas per bagian yang diumumkan; angka ini patokan latihan, bukan aturan resmi.",
    rules: "Enam aturan yang berlaku di semua level", loop: "Urutan belajar yang dipakai Nadaku", day: "Hari ujian (ujian komputer)",
    lessons: "Pelajaran per jenis soal", lessonsSub: "Satu pelajaran untuk tiap bagian kertas {level}. Ketuk untuk membuka.",
    what: "Apa yang diminta", steps: "Cara mengerjakan", traps: "Jebakan", pace: "Waktu", practise: "Latih bagian ini",
    items: "soal", min: "menit", written: "dinilai dengan perkiraan",
    unofficial: "Nadaku bukan aplikasi resmi. Kertas contoh resmi CTI ada di halaman Ujian; pakai itu sebagai ukuran terakhir sebelum ujian.",
  },
  en: {
    title: "How to pass HSK 3.0", lead: "What the paper holds, how to work each question type, then practice on exactly that part.",
    back: "Back to Exam", facts: "The numbers to know", need: "Right at least", of: "of", perItem: "per question",
    line: "Working line of 60 %: {pass} of {total}. CTI has published no pass mark for HSK 3.0 and no minimum per section; this is a practice line, not an official rule.",
    rules: "Six rules that hold at every level", loop: "The study loop Nadaku uses", day: "Exam day (computer test)",
    lessons: "A lesson for every question type", lessonsSub: "One lesson for each part of the {level} paper. Tap to open.",
    what: "What it asks", steps: "How to work it", traps: "Traps", pace: "Time", practise: "Practise this part",
    items: "questions", min: "min", written: "marked by estimate",
    unofficial: "Nadaku is not an official app. The official CTI sample papers are on the Exam page; use them as the last measure before the exam.",
  },
};

const GUIDE_RULES = {
  id: [
    "Jawaban salah tidak mengurangi nilai. Jangan pernah mengosongkan soal pilihan: tebak, tandai, lanjut.",
    "Mendengar tidak bisa diulang. Pakai jeda sebelum rekaman untuk membaca pilihan, bukan untuk memikirkan soal sebelumnya.",
    "Baca pertanyaannya dulu, baru teksnya. Kamu mencari jawaban, bukan menikmati bacaan.",
    "Satu soal sulit nilainya sama dengan satu soal mudah. Lewati dulu, kumpulkan yang mudah, kembali kalau ada waktu.",
    "Menulis: jawab SEMUA yang diminta dan capai jumlah karakter minimal. Kalimat sederhana yang benar mengalahkan kalimat sulit yang salah.",
    "Sisakan tiga menit terakhir tiap bagian untuk memeriksa: soal kosong, 的/得/地, tanda baca, karakter yang salah ketik.",
  ],
  en: [
    "A wrong answer costs nothing. Never leave a choice question empty: guess, flag it, move on.",
    "Listening cannot be replayed. Use the pause before a recording to read the options, not to think about the last question.",
    "Read the question first, then the text. You are hunting for an answer, not enjoying a read.",
    "A hard question is worth the same as an easy one. Skip it, collect the easy ones, come back if time is left.",
    "Writing: answer EVERYTHING the task asks and reach the minimum length. Plain correct sentences beat ambitious wrong ones.",
    "Keep the last three minutes of each section to check: empty questions, 的/得/地, punctuation, mistyped characters.",
  ],
};

const GUIDE_LOOP = {
  id: [
    "Kerjakan satu simulasi penuh dengan waktu, tanpa berhenti. Itu ukuran awalmu.",
    "Lihat hasilnya per bagian: bagian dengan persentase terendah adalah tempat nilai paling murah untuk dinaikkan.",
    "Baca pelajaran bagian itu di bawah, lalu ketuk “Latih bagian ini”. Latihan menunjukkan jawaban dan alasannya setelah tiap soal.",
    "Buka Buku salah dan kerjakan ulang sampai benar dua kali.",
    "Ulangi simulasi dengan “Soal baru setiap kali”. Nilai yang naik di soal yang belum pernah kamu lihat adalah kemajuan yang sebenarnya.",
  ],
  en: [
    "Sit one full timed mock without stopping. That is your starting measure.",
    "Read the result by section: the part with the lowest percentage is where points are cheapest to win.",
    "Read that part's lesson below, then tap “Practise this part”. Practice shows the answer and the reason after each question.",
    "Open the mistake notebook and redo until each one is right twice.",
    "Sit the mock again with “New questions every time”. A score that rises on questions you have never seen is real progress.",
  ],
};

const GUIDE_DAY = {
  id: [
    "Bawa kartu ujian (准考证) dan identitas yang sama dengan yang dipakai saat mendaftar. Tanpa keduanya kamu tidak boleh masuk.",
    "Datang 30 menit lebih awal. Setelah mendengar dimulai, peserta yang terlambat harus menunggu atau tidak boleh masuk.",
    "Coba headset dan volume saat uji suara, sebelum ujian mulai. Angkat tangan kalau ada masalah; jangan menunggu sampai soal pertama.",
    "Menulis diketik dengan keyboard pinyin. Biasakan dari sekarang: ketik, pilih karakter, periksa karakter yang bunyinya sama (在/再, 做/作, 的/得/地).",
    "Waktu tiap bagian berjalan sendiri dan tidak bisa dipinjam ke bagian lain. Setelah bagian ditutup kamu tidak bisa kembali.",
    "Makan dulu dan bawa air. Ujian tulis lalu ujian lisan pada hari yang sama menguras tenaga lebih dari yang dikira.",
  ],
  en: [
    "Bring your admission ticket (准考证) and the same ID you registered with. Without both you are not let in.",
    "Arrive 30 minutes early. Once listening has started, latecomers wait or are refused.",
    "Test the headset and volume during the sound check, before the exam starts. Raise your hand at once if something is wrong.",
    "Writing is typed with a pinyin keyboard. Get used to it now: type, pick the character, check same-sound characters (在/再, 做/作, 的/得/地).",
    "Each section has its own clock; time cannot be carried over, and a closed section cannot be reopened.",
    "Eat first and bring water. A written test and an oral test on one day drain more than you expect.",
  ],
};

// One lesson per question type. steps: how to work it; traps: what costs points; pace: the time to allow.
const GUIDE_LESSONS = {
  "L.picture": {
    id: { name: "Dengar kalimat, pilih gambar", what: "Satu kalimat pendek dibacakan; pilih satu dari tiga gambar.",
      steps: ["Sebelum audio, lihat ketiga gambar dan sebutkan dalam hati kata Mandarin tiap gambar.", "Dengarkan kata benda atau kata kerja utamanya; satu kata biasanya sudah cukup.", "Putaran kedua dipakai untuk memastikan, bukan untuk mulai mendengar."],
      traps: ["Dua gambar mirip (apel dan jeruk, pagi dan malam): bedanya ada pada satu kata.", "Memilih gambar dari kata pertama yang kamu kenal, padahal kalimatnya menyangkal (不、没)."], pace: "Mengikuti rekaman; jawab sebelum soal berikutnya dibacakan." },
    en: { name: "Hear a sentence, choose the picture", what: "One short sentence is read; choose one of three pictures.",
      steps: ["Before the audio, look at the three pictures and say the Chinese word for each in your head.", "Listen for the main noun or verb; one word is usually enough.", "Use the second play to confirm, not to start listening."],
      traps: ["Two pictures look alike (apple and orange, morning and night): one word tells them apart.", "Picking from the first word you know when the sentence negates it (不、没)."], pace: "Set by the recording; answer before the next one is read." },
  },
  "L.picmatch": {
    id: { name: "Dengar percakapan, pilih gambarnya", what: "Lima percakapan pendek dan satu set gambar; tiap percakapan punya satu gambar.",
      steps: ["Lihat semua gambar dulu dan beri tiap gambar satu kata kunci (tempat, benda, kegiatan).", "Tiap percakapan: tangkap topiknya dari baris kedua, di situ biasanya jawabannya.", "Coret gambar yang sudah dipakai; soal terakhir jadi lebih mudah."],
      traps: ["Satu gambar memang tersisa; jangan memaksakan semua terpakai.", "Kata dari gambar lain disebut sekilas sebagai pengecoh."], pace: "Mengikuti rekaman. Kalau ragu, pilih, lalu perbaiki saat putaran kedua." },
    en: { name: "Hear a dialogue, choose its picture", what: "Five short dialogues and one set of pictures; each dialogue has one picture.",
      steps: ["Look at all pictures first and give each one key word (place, thing, activity).", "For each dialogue, catch the topic from the second line; the answer usually sits there.", "Cross out pictures already used; the last question becomes easier."],
      traps: ["One picture is left over on purpose; do not force every picture in.", "A word from another picture is mentioned in passing as a decoy."], pace: "Set by the recording. If unsure, choose, then correct on the second play." },
  },
  "L.reply": {
    id: { name: "Dengar pertanyaan, pilih jawaban", what: "Satu pertanyaan dibacakan; pilih jawaban yang cocok dari tiga pilihan.",
      steps: ["Baca tiga pilihan dulu: apakah itu waktu, tempat, orang, atau ya/tidak?", "Dengarkan kata tanyanya (谁、哪儿、几、什么时候、怎么样); kata itu menentukan jenis jawabannya.", "Pilih jawaban yang jenisnya cocok, walau tidak semua kata kamu tangkap."],
      traps: ["Pilihan yang mengulang kata dari pertanyaan tetapi menjawab hal lain.", "几 (jumlah kecil) dan 多少, 哪 (yang mana) dan 那 (itu): dengarkan nadanya."], pace: "Mengikuti rekaman." },
    en: { name: "Hear a question, choose the reply", what: "One question is read; choose the fitting reply out of three.",
      steps: ["Read the three options first: are they times, places, people, or yes/no?", "Listen for the question word (谁、哪儿、几、什么时候、怎么样); it decides the kind of answer.", "Choose the reply of the right kind, even if you did not catch every word."],
      traps: ["An option that repeats a word of the question but answers something else.", "几 (small number) and 多少, 哪 (which) and 那 (that): listen for the tone."], pace: "Set by the recording." },
  },
  "L.mono": {
    id: { name: "Kalimat pendek dan satu pertanyaan", what: "Satu orang berbicara satu atau dua kalimat, lalu ada satu pertanyaan dengan tiga pilihan.",
      steps: ["Baca pilihan sebelum audio; perkirakan pertanyaannya (kapan? di mana? apa?).", "Dengarkan sambil mencocokkan pilihan dengan yang disebut.", "Dengarkan pertanyaannya sampai habis sebelum menjawab."],
      traps: ["Dua pilihan sama-sama disebut; hanya satu yang ditanyakan.", "Waktu dan angka: 明天/昨天, 六/九 mudah tertukar."], pace: "Mengikuti rekaman." },
    en: { name: "A short statement and one question", what: "One person says a sentence or two, then one question follows with three options.",
      steps: ["Read the options before the audio; guess the question (when? where? what?).", "Listen while matching the options with what is said.", "Hear the question to its end before answering."],
      traps: ["Two options are both mentioned; only one is asked about.", "Times and numbers: 明天/昨天, 六/九 are easy to mix up."], pace: "Set by the recording." },
  },
  "L.dialogue": {
    id: { name: "Percakapan pendek", what: "Dua orang berbicara (dua sampai empat baris), lalu satu pertanyaan.",
      steps: ["Baca pilihan dulu dan tebak pertanyaannya: tempat, hubungan, rencana, sikap?", "Jawaban hampir selalu ada di baris orang kedua. Perhatikan kata pembalik: 不过、但是、其实、还是.", "Kalau pertanyaannya 男的/女的, pastikan kamu menjawab orang yang benar."],
      traps: ["Pilihan yang memakai kata persis dari rekaman sering salah; jawaban benar biasanya memakai kata lain yang maknanya sama.", "Usul yang ditolak (“去看电影吧” “我想在家”): yang ditanya adalah keputusan akhirnya."], pace: "Mengikuti rekaman; jangan tertinggal memikirkan soal yang lewat." },
    en: { name: "Short dialogues", what: "Two people speak (two to four lines), then one question.",
      steps: ["Read the options first and guess the question: place, relationship, plan, attitude?", "The answer nearly always sits in the second speaker's line. Watch the turning words: 不过、但是、其实、还是.", "If the question says 男的/女的, make sure you answer for the right person."],
      traps: ["An option using the exact words of the recording is often wrong; the key usually says the same thing in other words.", "A refused suggestion (“去看电影吧” “我想在家”): the final decision is what is asked."], pace: "Set by the recording; do not fall behind thinking about a past question." },
  },
  "L.passage": {
    id: { name: "Rekaman panjang dengan beberapa soal", what: "Satu percakapan panjang atau monolog, lalu dua sampai empat pertanyaan.",
      steps: ["Dalam jeda, baca pilihan SEMUA soal rekaman itu dan garis bawahi bedanya dalam kepala.", "Soal mengikuti urutan rekaman: soal pertama dari awal, soal terakhir dari akhir atau dari intinya.", "Jawab sambil mendengar; jangan menunggu rekaman selesai.", "Kalimat pertama dan terakhir biasanya memuat topik dan kesimpulan."],
      traps: ["Sibuk menjawab soal pertama sampai bagian soal kedua terlewat.", "Soal “主要讲什么” dijawab dengan satu rincian, bukan dengan keseluruhan."], pace: "Mengikuti rekaman. Kehilangan satu soal: lepaskan, siapkan soal berikutnya." },
    en: { name: "A long recording with several questions", what: "One long dialogue or monologue, then two to four questions.",
      steps: ["In the pause, read the options of ALL its questions and note how they differ.", "Questions follow the order of the recording: the first from the start, the last from the end or the gist.", "Answer while listening; do not wait for the recording to finish.", "The first and last sentences usually carry the topic and the conclusion."],
      traps: ["Being busy with question one while the part for question two passes.", "Answering “主要讲什么” with one detail instead of the whole."], pace: "Set by the recording. Lost one question: let it go and set up the next." },
  },
  "L.statement": {
    id: { name: "Pilih pernyataan yang sesuai rekaman", what: "Satu rekaman pendek, tanpa pertanyaan; pilih satu dari empat pernyataan yang sesuai isinya.",
      steps: ["Baca cepat empat pernyataan sebelum audio dan tandai kata kuncinya.", "Sambil mendengar, coret pernyataan yang bertentangan atau tidak disebut.", "Jawaban benar biasanya merangkum kalimat inti dengan kata lain."],
      traps: ["Kata mutlak (都、只、一定、从来不) sering membuat pernyataan salah.", "Pernyataan yang masuk akal menurut pengetahuan umum tetapi tidak dikatakan rekaman."], pace: "Sekitar 15 detik per soal untuk membaca empat pernyataan; di sinilah kecepatan membaca menentukan." },
    en: { name: "Choose the statement that matches", what: "One short recording, no question; choose the one statement out of four that matches it.",
      steps: ["Skim the four statements before the audio and mark their key words.", "While listening, strike out statements that contradict it or are never mentioned.", "The key usually sums up the main sentence in other words."],
      traps: ["Absolute words (都、只、一定、从来不) often make a statement wrong.", "A statement that is sensible general knowledge but is not said in the recording."], pace: "About 15 seconds per question to read four statements; reading speed decides this part." },
  },
  "L.interview": {
    id: { name: "Wawancara", what: "Wawancara panjang dengan seorang tokoh, lalu empat pertanyaan.",
      steps: ["Baca keempat soal dulu; tiap soal biasanya sejajar dengan satu pertanyaan pewawancara.", "Dengarkan pertanyaan pewawancara: itu penanda soal mana yang sedang dijawab.", "Catat dalam kepala: latar tokoh, pendapatnya, alasannya, sarannya.", "Soal terakhir sering tentang sikap atau pandangan tokoh secara keseluruhan."],
      traps: ["Pendapat pewawancara atau orang lain dikira pendapat tokoh.", "Tokoh menyebut hal yang DULU ia pikirkan lalu membantahnya (以前……后来……)."], pace: "Mengikuti rekaman; empat soal tersebar sepanjang wawancara." },
    en: { name: "Interviews", what: "A long interview with one guest, then four questions.",
      steps: ["Read the four questions first; each usually lines up with one question of the interviewer.", "Listen to the interviewer's questions: they signal which question is being answered.", "Keep in mind: the guest's background, view, reasons, advice.", "The last question is often about the guest's overall attitude."],
      traps: ["Taking the interviewer's or someone else's view for the guest's.", "The guest states what they USED to think and then turns it around (以前……后来……)."], pace: "Set by the recording; the four questions are spread over the interview." },
  },
  "L.news": {
    id: { name: "Berita: sesuai, tidak sesuai, tidak disebut", what: "Sebuah berita dibacakan; kalimat-kalimatnya tercetak dan tiap kalimat dinilai √, × atau 〇.",
      steps: ["Baca kalimat tercetak sebelum audio dan tandai angka, nama, dan kata pembanding.", "√ hanya kalau isinya sama; × kalau rekaman mengatakan hal yang berlawanan.", "〇 kalau rekaman tidak membicarakannya sama sekali, sekalipun terdengar masuk akal."],
      traps: ["Memilih × untuk hal yang sebenarnya tidak disebut: × butuh bukti yang berlawanan.", "Angka dan satuan (万/亿, 增长/下降) diubah sedikit."], pace: "Mengikuti rekaman; kalimat mengikuti urutan berita." },
    en: { name: "News: matches, does not match, not mentioned", what: "A news item is read; printed statements are each judged √, × or 〇.",
      steps: ["Read the printed statements before the audio and mark numbers, names and comparing words.", "√ only if it says the same; × if the recording says the opposite.", "〇 if the recording does not deal with it at all, however plausible it sounds."],
      traps: ["Choosing × for something that is simply not mentioned: × needs contrary evidence.", "Numbers and units (万/亿, 增长/下降) changed slightly."], pace: "Set by the recording; the statements follow the order of the news." },
  },
  "L.gapfill": {
    id: { name: "Rekaman panjang: pilih jawaban dan isi kata", what: "Rekaman panjang; sebagian soal pilihan ganda, sebagian mengisi kata yang hilang dari kalimat tercetak.",
      steps: ["Baca kalimat berlubang dulu dan perkirakan jenis katanya (angka, kata benda, kata kerja).", "Saat mendengar, ketik pinyin kata itu segera; perbaiki karakternya setelah rekaman.", "Soal pilihan dibacakan: dengarkan pertanyaannya sampai habis."],
      traps: ["Menulis sinonim: yang diminta kata yang diucapkan, dengan karakter yang benar.", "Terlalu lama mengetik satu kata sampai soal berikutnya terlewat."], pace: "Mengikuti rekaman; pakai jeda antar-rekaman untuk merapikan karakter." },
    en: { name: "Long recordings: choose and fill in words", what: "Long recordings; some questions are multiple choice, some ask for the word missing from a printed sentence.",
      steps: ["Read the sentence with the gap first and guess the kind of word (number, noun, verb).", "While listening, type the pinyin at once; fix the characters after the recording.", "Choice questions are read out: hear the question to its end."],
      traps: ["Writing a synonym: the spoken word is wanted, in the right characters.", "Typing one word for so long that the next question passes."], pace: "Set by the recording; use the pause between recordings to tidy the characters." },
  },
  "R.picmatch": {
    id: { name: "Kalimat ke gambar", what: "Lima kalimat dan satu set gambar; pilih gambar untuk tiap kalimat.",
      steps: ["Lihat gambar dulu, beri tiap gambar satu kata.", "Cari kata itu di kalimat; mulai dari kalimat yang paling jelas.", "Sisa kalimat dicocokkan dengan gambar yang belum terpakai."],
      traps: ["Satu gambar tidak dipakai.", "Kalimat menyebut dua benda; gambar hanya menunjukkan yang utama."], pace: "Sekitar 40 detik per soal." },
    en: { name: "Sentence to picture", what: "Five sentences and one set of pictures; choose the picture for each sentence.",
      steps: ["Look at the pictures first and give each one word.", "Find that word in a sentence; start with the clearest sentence.", "Match what is left with the pictures not yet used."],
      traps: ["One picture is not used.", "A sentence names two things; the picture shows only the main one."], pace: "About 40 seconds per question." },
  },
  "R.match": {
    id: { name: "Memasangkan kalimat", what: "Lima kalimat dan lima pasangan; pilih kalimat yang menjawab atau melanjutkan tiap kalimat.",
      steps: ["Baca semua pilihan dulu dan kenali jenisnya: jawaban ya/tidak, waktu, tempat, alasan.", "Pasangkan dari kata tanya: 谁→orang, 哪儿→tempat, 为什么→因为.", "Kerjakan yang pasti dulu; sisanya tinggal sedikit pilihan."],
      traps: ["Kata yang sama di dua kalimat belum tentu pasangannya; periksa maknanya.", "Kata ganti (他、那儿、这个) harus punya rujukan di kalimat pasangannya."], pace: "Sekitar 45 detik per soal." },
    en: { name: "Matching sentences", what: "Five lines and five partners; choose the line that answers or continues each one.",
      steps: ["Read all options first and sort them: yes/no reply, time, place, reason.", "Match by question word: 谁→a person, 哪儿→a place, 为什么→因为.", "Do the sure ones first; few options are left for the rest."],
      traps: ["The same word in two lines does not prove a match; check the meaning.", "A pronoun (他、那儿、这个) must have something to point to in its partner."], pace: "About 45 seconds per question." },
  },
  "R.bank": {
    id: { name: "Isi kata dari kotak", what: "Kalimat atau percakapan berlubang dan satu kotak kata; pilih kata untuk tiap lubang.",
      steps: ["Tentukan jenis kata tiap pilihan: kata benda, kata kerja, kata sifat, kata bantu bilangan, kata keterangan.", "Lihat kata sebelum dan sesudah lubang: 很+sifat, 一+kata bantu bilangan, 把+benda+kerja.", "Isi yang pasti dulu, coret, lalu sisanya."],
      traps: ["Dari level 4 satu kata di kotak tidak dipakai.", "Maknanya cocok tetapi tata bahasanya tidak (kata sifat di tempat kata kerja)."], pace: "Sekitar 40 detik per soal." },
    en: { name: "Fill in from the word box", what: "Sentences or dialogues with a gap and one box of words; choose the word for each gap.",
      steps: ["Decide the word class of each option: noun, verb, adjective, measure word, adverb.", "Look at the words around the gap: 很+adjective, 一+measure word, 把+object+verb.", "Fill the sure ones first, cross them out, then the rest."],
      traps: ["From level 4 on, one word in the box is not used.", "The meaning fits but the grammar does not (an adjective where a verb is needed)."], pace: "About 40 seconds per question." },
  },
  "R.short": {
    id: { name: "Teks pendek dengan pertanyaan ★", what: "Teks pendek, lalu satu pertanyaan atau lebih yang diawali ★.",
      steps: ["Baca kalimat ★ dulu; itu memberi tahu apa yang dicari.", "Cari kata kunci ★ di dalam teks, baca kalimat itu dan kalimat sesudahnya.", "Pilih jawaban yang maknanya sama, walau katanya berbeda.", "Teks dengan dua soal: jawabannya mengikuti urutan teks."],
      traps: ["Pilihan yang menyalin kata dari teks tetapi mengubah siapa, kapan, atau berapa.", "Kata penyangkal dan pembatas (不、没、只、才) mengubah seluruh makna."], pace: "Sekitar satu menit per soal." },
    en: { name: "Short texts with a ★ question", what: "A short text, then one or more questions that start with ★.",
      steps: ["Read the ★ line first; it tells you what to look for.", "Find the ★ key word in the text, read that sentence and the one after.", "Choose the option with the same meaning, even in other words.", "A text with two questions: the answers follow the order of the text."],
      traps: ["An option that copies words from the text but changes who, when or how many.", "Negating and limiting words (不、没、只、才) turn the whole meaning."], pace: "About one minute per question." },
  },
  "R.cloze": {
    id: { name: "Isi rumpang dalam teks", what: "Teks dengan nomor; tiap nomor punya empat pilihan kata (di HSK 5 juga kalimat).",
      steps: ["Baca seluruh teks sekali dengan cepat untuk menangkap topik dan nadanya.", "Tiap nomor: lihat kata tepat sebelum dan sesudahnya. Kebanyakan soal adalah pasangan kata tetap (追求规模、功能齐全、焕发活力).", "Empat pilihan biasanya berbagi satu karakter atau satu makna: tanyakan “kata ini dipakai dengan objek apa?”", "Ragu di antara dua: masukkan ke kalimat dan baca dalam hati; yang janggal terdengar janggal."],
      traps: ["Memilih kata yang maknanya benar dalam bahasa Indonesia tetapi tidak berpasangan dalam bahasa Mandarin.", "Lupa nada kalimat: kata bernada buruk (遭受、忍受) tidak dipakai untuk hal baik."], pace: "Sekitar satu menit per nomor; jangan lebih, bagian sesudahnya lebih panjang." },
    en: { name: "Cloze in a passage", what: "A passage with numbers; each number has four words to choose from (at HSK 5 also sentences).",
      steps: ["Read the whole passage once, fast, for the topic and the tone.", "For each number, look at the words right before and after. Most items are fixed pairings (追求规模、功能齐全、焕发活力).", "The four options usually share a character or a meaning: ask “what object does this word take?”", "Torn between two: put each into the sentence and read it silently; the odd one sounds odd."],
      traps: ["Choosing a word that is right in translation but does not pair in Chinese.", "Forgetting the tone of the sentence: negative words (遭受、忍受) are not used for good things."], pace: "About one minute per number; no more, the parts after it are longer." },
  },
  "R.insert": {
    id: { name: "Isi kalimat ke dalam teks", what: "Teks dengan beberapa celah dan daftar kalimat; pilih kalimat untuk tiap celah. Di HSK 6 satu kalimat adalah pengecoh.",
      steps: ["Baca daftar kalimat dulu dan tandai penghubungnya: 但是、因此、此外、这、他们.", "Tiap celah: baca kalimat sebelum DAN sesudahnya. Kalimat yang benar menyambung keduanya.", "Kata ganti dan kata penunjuk harus punya rujukan tepat sebelum celah.", "Isi yang paling jelas dulu; periksa ulang dengan membaca paragrafnya utuh."],
      traps: ["Kalimat yang topiknya cocok tetapi logikanya tidak (sebab ditaruh di tempat akibat).", "Pengecoh memakai kata dari teks tetapi tidak menyambung ke kalimat sesudah celah."], pace: "Sekitar 1,5 menit per celah." },
    en: { name: "Sentences into a text", what: "A text with gaps and a list of sentences; choose the sentence for each gap. At HSK 6 one sentence is a distractor.",
      steps: ["Read the list first and mark the connectors: 但是、因此、此外、这、他们.", "For each gap, read the sentence before AND after. The right sentence joins both.", "Pronouns and pointing words must refer to something right before the gap.", "Fill the clearest first; check by reading the paragraph whole."],
      traps: ["A sentence on the right topic but with the wrong logic (a cause where an effect belongs).", "The distractor uses words from the text but does not connect to the sentence after the gap."], pace: "About 1.5 minutes per gap." },
  },
  "R.order": {
    id: { name: "Menyusun paragraf", what: "Paragraf-paragraf sebuah teks diacak; pilih paragraf untuk tiap posisi. Di HSK 7–9 satu paragraf adalah pengecoh.",
      steps: ["Cari paragraf pembuka: memperkenalkan topik, tanpa kata ganti yang merujuk ke belakang.", "Cari paragraf penutup: 总之、可见、因此, atau saran dan harapan.", "Sambungkan sisanya lewat rantai kata: kata baru di akhir satu paragraf muncul lagi di awal paragraf berikutnya.", "Urutan waktu (起初、后来、如今) dan urutan logika (masalah → sebab → jalan keluar) adalah petunjuk terkuat."],
      traps: ["Paragraf berawalan 然而/此外/这种 tidak mungkin menjadi pembuka.", "Menyusun dari perasaan tanpa membaca kalimat pertama dan terakhir tiap paragraf."], pace: "Sekitar 6–7 menit per teks." },
    en: { name: "Ordering paragraphs", what: "The paragraphs of a text are shuffled; choose the paragraph for each position. At HSK 7–9 one paragraph is a distractor.",
      steps: ["Find the opener: it introduces the topic and has no pronoun pointing backwards.", "Find the closer: 总之、可见、因此, or advice and a hope.", "Link the rest by word chains: a new word at the end of one paragraph returns at the start of the next.", "Time order (起初、后来、如今) and logic order (problem → cause → way out) are the strongest clues."],
      traps: ["A paragraph starting with 然而/此外/这种 cannot be the opener.", "Ordering by feel without reading the first and last sentence of each paragraph."], pace: "About 6–7 minutes per text." },
  },
  "R.long": {
    id: { name: "Bacaan panjang", what: "Teks panjang dengan beberapa soal pilihan ganda.",
      steps: ["Baca soal-soalnya dulu (bukan pilihannya) dan tandai kata kuncinya.", "Baca teks satu kali; berhenti menjawab tiap kali bertemu kata kunci. Soal mengikuti urutan teks.", "Soal rincian: kembali ke kalimatnya dan bandingkan kata per kata.", "Soal judul atau gagasan utama dikerjakan terakhir; lihat paragraf pertama dan terakhir."],
      traps: ["Soal “下列哪项不正确”: kamu mencari yang SALAH; tiga lainnya ada di teks.", "Pilihan yang benar menurut akal sehat tetapi tidak dikatakan teks."], pace: "Sekitar satu menit per soal termasuk membaca; teks yang terlalu sulit ditinggal dulu." },
    en: { name: "Long reading", what: "A long text with several multiple-choice questions.",
      steps: ["Read the questions first (not the options) and mark their key words.", "Read the text once; stop to answer each time you meet a key word. Questions follow the order of the text.", "Detail questions: go back to the sentence and compare word by word.", "Title and main-idea questions come last; look at the first and last paragraph."],
      traps: ["“下列哪项不正确”: you are looking for the WRONG one; the other three are in the text.", "An option that is common sense but is not said in the text."], pace: "About one minute per question including reading; leave a text that is too hard for later." },
  },
  "R.shortanswer": {
    id: { name: "Jawaban singkat dari teks", what: "Teks panjang; jawab tiap pertanyaan dengan paling banyak sepuluh karakter yang diambil dari teks.",
      steps: ["Baca pertanyaan dulu dan tentukan yang diminta: sebab, cara, angka, nama.", "Temukan kalimatnya, lalu ambil frasa intinya saja, tanpa kata pembuka.", "Hitung karakternya; soal membatasi jawaban sampai sepuluh karakter."],
      traps: ["Menjawab dengan kata sendiri, padahal diminta kata dari teks.", "Menyalin satu kalimat penuh sehingga melewati batas sepuluh karakter."], pace: "Sekitar 1,5 menit per soal." },
    en: { name: "Short answers from the text", what: "A long text; answer each question in at most ten characters taken from the text.",
      steps: ["Read the question first and decide what is wanted: a reason, a way, a number, a name.", "Find the sentence, then take only the core phrase, without the lead-in.", "Count the characters; the task limits the answer to ten."],
      traps: ["Answering in your own words when words from the text are asked for.", "Copying a full sentence and going over ten characters."], pace: "About 1.5 minutes per question." },
  },
  "W.component": {
    id: { name: "Bagian karakter", what: "Sebuah karakter kehilangan satu bagian; pilih bagian yang melengkapinya sesuai pinyin.",
      steps: ["Baca pinyin dan kalimatnya: kata apa yang dimaksud?", "Bayangkan karakter utuhnya, lalu cari bagian yang hilang.", "Bagian makna sering memberi petunjuk: 氵air, 讠ucapan, 女 perempuan, 口 mulut."],
      traps: ["Dua bagian mirip bentuknya (日/目, 木/禾).", "Memilih dari bentuk saja tanpa memeriksa pinyin."], pace: "Sekitar 45 detik per soal." },
    en: { name: "Character components", what: "A character lacks one component; choose the one that completes it for the given pinyin.",
      steps: ["Read the pinyin and the sentence: which word is meant?", "Picture the whole character, then find the missing part.", "The meaning part often helps: 氵water, 讠speech, 女 woman, 口 mouth."],
      traps: ["Two components look alike (日/目, 木/禾).", "Choosing by shape alone without checking the pinyin."], pace: "About 45 seconds per question." },
  },
  "W.char": {
    id: { name: "Menulis karakter dari pinyin", what: "Satu karakter dalam kalimat diganti pinyin; ketik karakternya.",
      steps: ["Baca seluruh kalimat; karakter itu hampir selalu bagian dari kata dua karakter (天气、朋友、打算).", "Ketik pinyin KATA lengkapnya, bukan satu suku kata: pilihan karakternya langsung benar.", "Hapus karakter yang sudah tercetak, sisakan satu karakter yang diminta."],
      traps: ["Karakter berbunyi sama: 在/再, 做/作, 近/进, 他/她. Maknanya yang menentukan.", "Mengetik dua karakter padahal yang diminta satu."], pace: "Sekitar satu menit per soal." },
    en: { name: "Writing a character from pinyin", what: "One character of a sentence is replaced by pinyin; type the character.",
      steps: ["Read the whole sentence; the character is nearly always part of a two-character word (天气、朋友、打算).", "Type the pinyin of the WHOLE word, not one syllable: the right character comes up at once.", "Delete the character that is already printed and keep the one asked for."],
      traps: ["Same-sound characters: 在/再, 做/作, 近/进, 他/她. The meaning decides.", "Typing two characters when one is asked."], pace: "About one minute per question." },
  },
  "W.sentence": {
    id: { name: "Kalimat dari gambar dan kata", what: "Satu gambar dan satu kata; tulis satu kalimat yang memakai kata itu dan cocok dengan gambar.",
      steps: ["Tentukan jenis katanya: kata benda, kata kerja, atau kata sifat.", "Pakai pola aman: siapa + kapan/di mana + kata kerja + objek (她正在厨房做饭。) atau benda + 很/非常 + sifat.", "Tambah satu rincian dari gambar (tempat, waktu, perasaan) supaya kalimat lebih dari lima kata.", "Akhiri dengan 。 atau ？ dan periksa kata yang diberikan tertulis persis."],
      traps: ["Kata yang diberikan tidak dipakai atau diubah bentuknya.", "Kalimat benar tetapi tidak berhubungan dengan gambar."], pace: "Sekitar dua menit per kalimat. Nilainya perkiraan: bandingkan dengan contoh jawaban." },
    en: { name: "A sentence from a picture and a word", what: "One picture and one word; write one sentence that uses the word and fits the picture.",
      steps: ["Decide the word class: noun, verb or adjective.", "Use a safe pattern: who + when/where + verb + object (她正在厨房做饭。) or thing + 很/非常 + adjective.", "Add one detail from the picture (place, time, feeling) so the sentence has more than five words.", "End with 。 or ？ and check that the given word is written exactly."],
      traps: ["The given word is left out or changed.", "A correct sentence that has nothing to do with the picture."], pace: "About two minutes per sentence. The mark is an estimate: compare with the sample answers." },
  },
  "W.short": {
    id: { name: "Teks pendek (80 karakter)", what: "Tulis teks pendek minimal 80 karakter tentang topik sehari-hari.",
      steps: ["Dua menit merencanakan empat langkah: jawab langsung → alasan → satu contoh → penutup.", "Satu langkah, dua kalimat. Empat langkah sudah lebih dari 80 karakter.", "Pakai tiga penghubung: 因为……所以……、虽然……但是……、另外.", "Dua menit terakhir: hitung karakter, periksa 的/得/地 dan tanda baca."],
      traps: ["Berhenti di 60–70 karakter: di bawah minimal nilainya turun jauh.", "Menulis hal umum tanpa satu contoh nyata dari hidupmu."], pace: "Sekitar 12 menit dari waktu Menulis." },
    en: { name: "A short text (80 characters)", what: "Write a short text of at least 80 characters on an everyday topic.",
      steps: ["Two minutes to plan four steps: answer at once → reason → one example → close.", "One step, two sentences. Four steps already pass 80 characters.", "Use three connectors: 因为……所以……、虽然……但是……、另外.", "Last two minutes: count characters, check 的/得/地 and punctuation."],
      traps: ["Stopping at 60–70 characters: below the minimum the mark drops sharply.", "Writing general statements without one real example from your life."], pace: "About 12 minutes of the Writing time." },
  },
  "W.story": {
    id: { name: "Cerita dari empat gambar", what: "Empat gambar berurutan; tulis satu cerita minimal 100 karakter.",
      steps: ["Beri tokohnya nama dan tentukan waktunya; itu kalimat pertamamu.", "Satu gambar, dua kalimat: apa yang terjadi + apa yang dirasakan atau dikatakan.", "Sambungkan gambar dengan 首先/然后/没想到/最后.", "Tutup dengan satu kalimat pelajaran atau perasaan."],
      traps: ["Mendeskripsikan gambar satu per satu (“图一有……”) alih-alih bercerita.", "Melewatkan satu gambar; keempatnya harus muncul dalam cerita."], pace: "Sekitar 15 menit." },
    en: { name: "A story from four pictures", what: "Four pictures in order; write one story of at least 100 characters.",
      steps: ["Give the person a name and set the time; that is your first sentence.", "One picture, two sentences: what happens + what is felt or said.", "Link the pictures with 首先/然后/没想到/最后.", "Close with one sentence of lesson or feeling."],
      traps: ["Describing the pictures one by one (“图一有……”) instead of telling a story.", "Skipping a picture; all four must appear in the story."], pace: "About 15 minutes." },
  },
  "W.practical": {
    id: { name: "Teks praktis 应用文 (150 karakter)", what: "Tulis teks untuk keperluan nyata: pengumuman, surel izin, keluhan, undangan, ucapan terima kasih.",
      steps: ["Garis bawahi SETIAP hal yang diminta soal (waktu, tempat, alasan, tuntutan). Itu daftar periksamu.", "Pakai rangka tetap: judul → sapaan (尊敬的……：您好！) → tujuan satu kalimat → butir bernomor → penutup sopan → nama dan tanggal.", "Bahasa resmi dan ringkas: 现将……通知如下、因此、敬请谅解、此致 敬礼.", "Periksa daftar: semua butir sudah dijawab? Format lengkap?"],
      traps: ["Satu butir soal terlewat: itu mengurangi nilai lebih banyak daripada kalimat sederhana.", "Nada terlalu santai (你好啊、哈哈) atau lupa nama pengirim dan tanggal."], pace: "Sekitar 12–15 menit; sisanya untuk karangan." },
    en: { name: "Practical text 应用文 (150 characters)", what: "Write a text for a real purpose: a notice, a leave request, a complaint, an invitation, a thank-you letter.",
      steps: ["Underline EVERY point the task asks for (time, place, reason, demand). That is your checklist.", "Use the fixed frame: title → greeting (尊敬的……：您好！) → purpose in one sentence → numbered points → polite close → name and date.", "Formal and brief wording: 现将……通知如下、因此、敬请谅解、此致 敬礼.", "Run the checklist: every point answered? Format complete?"],
      traps: ["One point of the task left out: it costs more than plain sentences do.", "Too casual a tone (你好啊、哈哈), or no sender and date."], pace: "About 12–15 minutes; the rest is for the essay." },
  },
  "W.essay": {
    id: { name: "Karangan topik", what: "Sampaikan pendapat atau ceritakan pengalaman tentang satu topik; jumlah karakter minimal tertulis di soal.",
      steps: ["Tiga menit membuat rangka: pendapatmu dalam satu kalimat, dua alasan, satu contoh tiap alasan, satu batasan.", "Lima paragraf: pembuka + pendapat → 首先 → 其次 → 当然/不过 → 总之.", "Tiap alasan diberi contoh nyata (pekerjaanmu, temanmu, pengalamanmu); contoh menambah panjang dan nilai sekaligus.", "Pakai kata yang kamu yakin benar. Tiga menit terakhir untuk memeriksa karakter salah ketik."],
      traps: ["Tidak menjawab pertanyaan “你怎么看”: pendapat harus tertulis jelas di paragraf pertama.", "Mengulang satu alasan dengan kata lain supaya panjang; penilai melihat isi, bukan panjang."], pace: "Sekitar 25–30 menit (HSK 7–9: 40 menit)." },
    en: { name: "Topic essay", what: "Give your view or tell an experience on one topic; the minimum length is stated in the task.",
      steps: ["Three minutes for an outline: your view in one sentence, two reasons, one example each, one limit.", "Five paragraphs: opening + view → 首先 → 其次 → 当然/不过 → 总之.", "Give each reason a real example (your job, a friend, your own experience); examples add length and marks at once.", "Use words you are sure of. Keep the last three minutes to check mistyped characters."],
      traps: ["Not answering “你怎么看”: your view must stand clearly in paragraph one.", "Repeating one reason in other words for length; markers look at content, not length."], pace: "About 25–30 minutes (HSK 7–9: 40 minutes)." },
  },
  "W.chart": {
    id: { name: "Uraian grafik", what: "Uraikan dan analisis sebuah grafik atau tabel, minimal 200 karakter.",
      steps: ["Kalimat pertama: grafik ini menunjukkan apa, kapan, tentang siapa (这张图表显示了……).", "Sebutkan gambaran besar dulu (naik, turun, terbesar, terkecil), baru dua atau tiga angka penting.", "Bandingkan: 与……相比、是……的两倍、占……%、从……增长到…….", "Tutup dengan satu atau dua kalimat sebab atau makna dari angka itu."],
      traps: ["Menyalin semua angka tanpa menyebut kecenderungannya.", "Memberi pendapat panjang lebar; ini uraian data, bukan karangan argumentasi."], pace: "Sekitar 15 menit." },
    en: { name: "Describing a chart", what: "Describe and analyse a chart or table, at least 200 characters.",
      steps: ["First sentence: what the chart shows, when, about whom (这张图表显示了……).", "State the big picture first (rise, fall, largest, smallest), then two or three key figures.", "Compare: 与……相比、是……的两倍、占……%、从……增长到…….", "Close with one or two sentences on the cause or meaning of the figures."],
      traps: ["Copying every number without naming the trend.", "Long opinions; this is a data report, not an argumentative essay."], pace: "About 15 minutes." },
  },
  "T.translate": {
    id: { name: "Penerjemahan tertulis", what: "Terjemahkan sebuah teks dari bahasamu ke dalam bahasa Mandarin.",
      steps: ["Baca seluruh teks dulu: jenis teksnya apa, nadanya resmi atau santai?", "Terjemahkan makna per kalimat, bukan kata per kata; pecah kalimat panjang menjadi dua.", "Susun ulang menurut urutan Mandarin: waktu dan tempat di depan kata kerja, keterangan sebelum yang diterangkan.", "Baca hasilnya tanpa melihat teks asal: apakah terdengar seperti bahasa Mandarin?"],
      traps: ["Melewatkan satu kalimat atau satu rincian (angka, nama, syarat).", "Mengikuti urutan kata bahasa asal sehingga kalimat Mandarinnya janggal."], pace: "Sekitar 15–20 menit per teks." },
    en: { name: "Written translation", what: "Translate a text from your language into Chinese.",
      steps: ["Read the whole text first: what kind is it, formal or casual?", "Translate meaning sentence by sentence, not word by word; split a long sentence in two.", "Reorder the Chinese way: time and place before the verb, the modifier before what it modifies.", "Read your version without the source: does it sound like Chinese?"],
      traps: ["Dropping a sentence or a detail (a number, a name, a condition).", "Keeping the source word order so the Chinese reads awkwardly."], pace: "About 15–20 minutes per text." },
  },
};

function gdt(key) {
  return (PASS_GUIDE_TEXT[state.lang] || PASS_GUIDE_TEXT.en)[key] ?? PASS_GUIDE_TEXT.en[key] ?? key;
}

// The lesson a question belongs to.
function guideTypeOf(level, q) {
  const block = q.block;
  const stim = block.stim || block.mode || "";
  const typed = (block.items || []).some((item) => item.accept);
  if (q.sec === "T") {
    return "T.translate";
  }
  if (q.sec === "L") {
    return q.kind === "pic_choose" ? "L.picture" : q.kind === "pic_match" ? "L.picmatch" : block.printed ? "L.news" : typed ? "L.gapfill"
      : stim === "question" ? "L.reply" : stim === "monologue" ? "L.mono" : stim === "listen_consistent" ? "L.statement"
        : stim === "interview" ? "L.interview" : stim === "listen_passage" ? "L.passage" : "L.dialogue";
  }
  if (q.sec === "R") {
    return q.kind === "pic_match" ? "R.picmatch" : q.kind === "match_qa" ? "R.match" : q.kind === "fill_bank" ? "R.bank" : q.kind === "cloze" ? "R.cloze"
      : q.kind === "sentence_insert" ? (level === 5 || level >= 7 ? "R.order" : "R.insert") : typed ? "R.shortanswer" : stim === "read_long" ? "R.long" : "R.short";
  }
  if (q.kind === "compose") {
    const item = q.item;
    return item.pics ? "W.story" : item.chart ? "W.chart" : item.min >= 200 ? "W.essay" : item.min >= 150 ? "W.practical" : "W.short";
  }
  return q.kind === "fill_bank" ? "W.component" : q.kind === "char_write" ? "W.char" : "W.sentence";
}

// The lessons of a level, in paper order: neighbouring parts of one section with the same type share a lesson.
function guideLessons(level) {
  const paper = flattenPaper(level, EXAM_H3);
  const lessons = [];
  for (const section of paper.sections) {
    for (const part of paperParts(paper)[section.id]) {
      const questions = section.questions.filter((q) => q.part === part);
      const counts = new Map();
      for (const q of questions) {
        const type = guideTypeOf(level, q);
        counts.set(type, (counts.get(type) || 0) + 1);
      }
      const type = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
      const last = lessons[lessons.length - 1];
      if (last && last.sec === section.id && last.type === type) {
        last.parts.push(part);
        last.questions.push(...questions);
      } else {
        lessons.push({ sec: section.id, type, parts: [part], questions: [...questions] });
      }
    }
  }
  for (const lesson of lessons) {
    lesson.minutes = cutPaper(paper, { [lesson.sec]: lesson.parts }).sections[0].minutes;
  }
  return lessons;
}

function guideLevels() {
  return examLevels().filter((level) => examSetAvailable(level, EXAM_H3));
}

function renderExamGuide() {
  document.body.classList.remove("exam-focus");
  const levels = guideLevels();
  const level = levels.includes(state.examLevel) ? state.examLevel : levels.includes(state.level) ? state.level : levels[levels.length - 1];
  const paper = flattenPaper(level, EXAM_H3);
  const lang = GUIDE_LESSONS["L.dialogue"][state.lang] ? state.lang : "en";
  const lessons = guideLessons(level);
  const list = (lines) => lines.map((line) => `<li>${esc(line)}</li>`).join("");
  const range = (questions) => `${questions[0].n}${questions.length > 1 ? `–${questions[questions.length - 1].n}` : ""}`;
  view.innerHTML = `
    <h1>${gdt("title")}</h1>
    <p class="muted lead">${gdt("lead")}</p>
    <div class="seg" role="radiogroup" aria-label="HSK">
      ${levels.map((lv) => `<button class="seg-btn ${lv === level ? "on" : ""}" role="radio" aria-checked="${lv === level}" data-level="${lv}">${hskName(lv)}</button>`).join("")}
    </div>
    <section class="card guide-facts">
      <h2 class="h3">${gdt("facts")}</h2>
      <table class="paper-table">
        <thead><tr><th>${et("sections")}</th><th class="num">${et("items")}</th><th class="num">${et("min")}</th><th class="num">${gdt("need")}</th></tr></thead>
        <tbody>${paper.sections.map((s) => {
    const objective = s.questions.filter((q) => !EXAM_SUBJECTIVE.has(q.kind)).length;
    return `<tr><td>${sectionName(s.id)}</td><td class="num">${s.questions.length}</td><td class="num">${s.minutes}</td>
            <td class="num">${objective === s.questions.length ? `${Math.ceil(objective * 0.6)} ${gdt("of")} ${objective}` : `<span class="small muted">${gdt("written")}</span>`}</td></tr>`;
  }).join("")}</tbody>
      </table>
      <p class="small muted">${gdt("line").replace("{pass}", paper.pass).replace("{total}", paper.total)}</p>
      <ul class="papers-list">${list(h3Points(level))}</ul>
    </section>
    <section class="card guide-rules">
      <h2 class="h3">${gdt("rules")}</h2>
      <ol class="guide-list">${list(GUIDE_RULES[lang])}</ol>
    </section>
    <section class="card guide-loop">
      <h2 class="h3">${gdt("loop")}</h2>
      <ol class="guide-list">${list(GUIDE_LOOP[lang])}</ol>
    </section>
    <section class="card guide-lessons">
      <h2 class="h3">${gdt("lessons")}</h2>
      <p class="small muted tight">${gdt("lessonsSub").replace("{level}", hskName(level))}</p>
      ${lessons.map((lesson, i) => {
    const text = GUIDE_LESSONS[lesson.type][lang];
    return `<details class="lesson" data-lesson="${lesson.type}">
        <summary><span><b>${sectionName(lesson.sec)} · <span lang="zh-CN">${lesson.parts.map((p) => PART_ZH[p]).join(" + ")}</span></b>
          <span class="block">${esc(text.name)}</span>
          <span class="small muted block">${range(lesson.questions)} · ${lesson.questions.length} ${gdt("items")} · ${lesson.minutes} ${gdt("min")}</span></span></summary>
        <p class="small"><b>${gdt("what")}.</b> ${esc(text.what)}</p>
        <p class="small tight"><b>${gdt("steps")}</b></p><ol class="guide-list small">${list(text.steps)}</ol>
        <p class="small tight"><b>${gdt("traps")}</b></p><ul class="guide-list small">${list(text.traps)}</ul>
        <p class="small"><b>${gdt("pace")}.</b> ${esc(text.pace)}</p>
        <button class="btn small block" type="button" data-lesson-go="${i}">${gdt("practise")}</button>
      </details>`;
  }).join("")}
    </section>
    <section class="card guide-day">
      <h2 class="h3">${gdt("day")}</h2>
      <ul class="guide-list">${list(GUIDE_DAY[lang])}</ul>
      <p class="small muted">${gdt("unofficial")}</p>
    </section>
    <a class="btn ghost block" href="#exam">${icon("back", 18)} ${gdt("back")}</a>`;
  bind(".seg-btn[data-level]", (el) => {
    state.examLevel = Number(el.dataset.level);
    saveState();
    renderExamGuide();
  });
  bind("[data-lesson-go]", (el) => {
    const lesson = lessons[Number(el.dataset.lessonGo)];
    const mix = state.examMix && typeof nextMix === "function" && mixBankSize(level).total > paper.sections.reduce((sum, s) => sum + s.questions.length, 0)
      ? nextMix(level) : null;
    // The guide speaks about the 3.0 paper, so its practice opens that paper whatever format the Exam page shows.
    startExam(level, "practice", [lesson.sec], EXAM_H3, null, { parts: { [lesson.sec]: lesson.parts }, mix });
  });
}
