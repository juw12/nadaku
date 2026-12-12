// Nadaku HSKK speaking course: one lesson per part of the speaking test (what is asked, what the rater listens for,
// steps, traps, pace, useful sentences, a worked example), a recorded drill of that part only, and the tips that hold
// in every part (preparation-time plan, rules of the recording, the day itself, a practice routine).
// The method is general speaking-test practice matched to the HSKK format; the official marking scale per part is not
// published in detail, and every score here comes from the learner's own ratings.
// Loaded on demand by the Exam pages (hskk_ui.js runs the drill; papers come from hskk.js).

const HSKK_COURSE_PASS = 60;
// Parts whose material is printed, so the real test gives preparation time for them.
const HSKK_PREPARED = ["picture", "open", "read"];

const HSKK_COURSE_TEXT = {
  en: {
    title: "HSKK speaking course",
    lead: "One lesson for each part of the speaking test: what is asked, what the rater listens for, how to answer, then a recorded drill of that part only.",
    backExam: "Exams", back: "Speaking course",
    progress: "{done} / {all} lessons passed", continueWith: "Continue: {name}",
    allDone: "Every lesson of this level is passed. Sit the full speaking mock next.", toMock: "Start the full speaking mock",
    numbers: "The test in numbers", colPoints: "points (est.)",
    numbersNote: "{items} items, about {minutes} minutes with {prep} minutes of preparation. 60 of 100 passes.",
    lessons: "Lessons", lessonsWord: "lessons",
    prepPlan: "Plan for the {n} minutes of preparation", rules: "Rules that hold in every part", day: "On the day",
    loop: "Practice routine",
    limits: "This is general speaking-test method matched to the HSKK format, not an official marking scale: the scale per part is not published in detail and trained raters give the real mark. The points per part are an estimate from the time each part takes. Scores in Nadaku come from your own ratings.",
    lessonOf: "HSKK {level} · lesson {n} of {all}", range: "{n} {items} · {min} min in the test · about {points} of 100 points",
    s1: "How to do it", what: "The task", rated: "What the rater listens for", steps: "Steps", traps: "Traps", pace: "Pace",
    home: "Practise at home",
    s2: "Useful sentences", s2Sub: "Frames you can reuse for almost any question. Say each one aloud until it comes without thinking.",
    s2Repeat: "Patterns to hear as one chunk", s2RepeatSub: "Sentences in this part are built from patterns like these. Hear the pattern and the sentence is half remembered.",
    s2Read: "Characters with two readings", s2ReadSub: "These decide most slips in a read-aloud. Check each one in the passage during preparation.",
    s3: "Worked example", s3Sub: "From Set A. Answer it aloud first, then open the answer and compare.",
    showAnswer: "Show the answer", transcript: "Transcript", modelAnswer: "Model answer", pinyin: "Pinyin", meaning: "Meaning",
    listen: "Listen", listenModel: "Listen to the model",
    s4: "Drill",
    drillSub: "{n} {items} of this part only, recorded and rated like the mock. {pass}% passes the lesson. Each drill takes the items you practised longest ago from Set A and Set B.",
    drillPrep: "With {n} minutes of preparation, as this part gets in the real test.", drillNoPrep: "No preparation: in the real test this part is only heard.",
    lastBest: "Last {last}% · best {best}% · {n} drills", start: "Start the drill", again: "Drill again",
    stNew: "New", stPass: "Passed {pct}%", stRetry: "{pct}% · retry",
    prev: "Previous", next: "Next", notFound: "This lesson does not exist.",
    drillTag: "Drill", prepLead: "Prepare this part as you would in the real test. Key words only, no full sentences.",
    resultTitle: "Lesson: {name}", resultPass: "{pct}%: the lesson is passed.",
    resultRetry: "{pct}%: {pass}% passes. Read the steps once more, then drill again.",
    nextLesson: "Next lesson", backLesson: "Back to the lesson", drillAgain: "Drill again, new items",
    tipsTitle: "Tips for this part", lessonLink: "Open the lesson for this part",
    cardLink: "Speaking course",
  },
  id: {
    title: "Kursus lisan HSKK",
    lead: "Satu pelajaran untuk tiap bagian ujian lisan: apa yang diminta, apa yang didengar penilai, cara menjawab, lalu latihan rekaman khusus bagian itu.",
    backExam: "Ujian", back: "Kursus lisan",
    progress: "{done} / {all} pelajaran lulus", continueWith: "Lanjutkan: {name}",
    allDone: "Semua pelajaran tingkat ini sudah lulus. Berikutnya kerjakan simulasi lisan penuh.", toMock: "Mulai simulasi lisan penuh",
    numbers: "Ujian dalam angka", colPoints: "poin (perkiraan)",
    numbersNote: "{items} soal, sekitar {minutes} menit termasuk {prep} menit persiapan. Lulus dengan 60 dari 100.",
    lessons: "Pelajaran", lessonsWord: "pelajaran",
    prepPlan: "Rencana untuk {n} menit persiapan", rules: "Aturan yang berlaku di semua bagian", day: "Pada hari ujian",
    loop: "Rutinitas latihan",
    limits: "Ini metode umum ujian lisan yang disesuaikan dengan format HSKK, bukan skala penilaian resmi: skala per bagian tidak diterbitkan secara rinci dan nilai asli diberikan penilai terlatih. Poin per bagian adalah perkiraan dari lamanya tiap bagian. Nilai di Nadaku berasal dari penilaianmu sendiri.",
    lessonOf: "HSKK {level} · pelajaran {n} dari {all}", range: "{n} {items} · {min} menit di ujian · sekitar {points} dari 100 poin",
    s1: "Cara mengerjakan", what: "Tugasnya", rated: "Yang didengar penilai", steps: "Langkah", traps: "Jebakan", pace: "Tempo",
    home: "Latihan di rumah",
    s2: "Kalimat yang berguna", s2Sub: "Pola yang bisa dipakai untuk hampir semua pertanyaan. Ucapkan tiap pola sampai keluar tanpa berpikir.",
    s2Repeat: "Pola yang didengar sebagai satu potongan", s2RepeatSub: "Kalimat di bagian ini dibangun dari pola seperti ini. Kenali polanya dan separuh kalimat sudah teringat.",
    s2Read: "Aksara dengan dua bacaan", s2ReadSub: "Inilah sumber sebagian besar salah baca. Periksa satu per satu di teks saat persiapan.",
    s3: "Contoh yang dibahas", s3Sub: "Dari Paket A. Jawab dulu dengan suara keras, lalu buka jawabannya dan bandingkan.",
    showAnswer: "Lihat jawaban", transcript: "Transkrip", modelAnswer: "Contoh jawaban", pinyin: "Pinyin", meaning: "Arti",
    listen: "Dengarkan", listenModel: "Dengarkan contohnya",
    s4: "Latihan",
    drillSub: "{n} {items} khusus bagian ini, direkam dan dinilai seperti simulasi. Pelajaran lulus dengan {pass}%. Tiap latihan mengambil soal yang paling lama tidak kamu latih dari Paket A dan Paket B.",
    drillPrep: "Dengan {n} menit persiapan, seperti jatah bagian ini di ujian asli.", drillNoPrep: "Tanpa persiapan: di ujian asli bagian ini hanya didengar.",
    lastBest: "Terakhir {last}% · terbaik {best}% · {n} latihan", start: "Mulai latihan", again: "Latihan lagi",
    stNew: "Baru", stPass: "Lulus {pct}%", stRetry: "{pct}% · ulangi",
    prev: "Sebelumnya", next: "Berikutnya", notFound: "Pelajaran ini tidak ada.",
    drillTag: "Latihan", prepLead: "Siapkan bagian ini seperti di ujian asli. Cukup kata kunci, bukan kalimat lengkap.",
    resultTitle: "Pelajaran: {name}", resultPass: "{pct}%: pelajaran ini lulus.",
    resultRetry: "{pct}%: lulus dengan {pass}%. Baca langkahnya sekali lagi, lalu latihan lagi.",
    nextLesson: "Pelajaran berikutnya", backLesson: "Kembali ke pelajaran", drillAgain: "Latihan lagi, soal baru",
    tipsTitle: "Tips untuk bagian ini", lessonLink: "Buka pelajaran bagian ini",
    cardLink: "Kursus lisan",
  },
};

// The lessons. "open" differs by level (length of the answer and what it must contain), the other kinds are shared.
const HSKK_LESSONS = {
  en: {
    repeat: {
      what: "You hear one sentence, once, and say the same sentence back after the beep. Nothing is printed.",
      rated: "Whether the sentence is complete and the words are the same, then tones and flow. A complete sentence with one small slip scores better than a perfect half.",
      steps: [
        "Before the sentence starts, breathe out and stop reading the screen: this part is ears only.",
        "Listen for the meaning, not the sounds: who, does what, when or where. A meaning stays in your head far longer than a string of syllables.",
        "While it plays, cut the sentence into two or three chunks: subject | time or place | verb and object.",
        "Start right after the beep, at the speaker's speed. Waiting lets the sentence fade.",
        "If a word is gone, say the rest of the sentence anyway and keep its frame. Never stop in the middle.",
        "Let each item go when it is over. Only the next sentence counts.",
      ],
      traps: [
        "Whispering along while the audio plays: you miss the end of the sentence.",
        "Repairing one word three times: the time runs out and the sentence stays unfinished.",
        "Changing the word order or using another word with the same meaning: the task is the same sentence.",
        "Dropping the small words: 了, 的, 过, 把, 被 and measure words.",
      ],
      pace: "A sentence takes 3 to 6 seconds to say and the gap is longer than that. There is time: do not rush and do not restart.",
      home: "Speak tab, Hold & repeat. Or shadow any listening sentence: play, pause, repeat without looking, then check the text. Add one chunk of length each week.",
    },
    answer: {
      what: "You hear a short question, once, and answer it in one or two sentences.",
      rated: "That the answer fits the question, is a full sentence and can be understood. Any answer is fine, true or invented: nobody checks facts.",
      steps: [
        "Catch the question word: 什么, 谁, 哪儿, 几, 多少, 什么时候, 怎么, 为什么, or 吗 and 还是.",
        "Reuse the words of the question and put your answer where the question word was: 你几点起床？ becomes 我七点起床。",
        "For a 吗 question answer with the verb, not only 是 or 对: 你喜欢喝茶吗？ becomes 喜欢，我很喜欢喝茶。",
        "If there is time, add one short detail with 因为 or 也.",
        "Did not understand? Still say a full sentence about the word you caught. Only silence scores nothing.",
      ],
      traps: [
        "One-word answers such as 好, 是 or 七点.",
        "Searching for the true answer. Invent a simple one.",
        "Mixing up 几 and 多少, 哪 and 那, 什么时候 and 多长时间.",
        "Starting a long story and being cut off in the middle of a sentence.",
      ],
      pace: "Begin within two seconds of the beep. One sentence of 6 to 12 characters plus one detail fits the time.",
      home: "Take ten questions from any dialogue you studied and answer each aloud in under ten seconds. Record yourself and check that every answer is a full sentence.",
    },
    open_beginner: {
      what: "Two printed questions with pinyin about your daily life. You see them in the preparation time and speak for up to a minute and a half on each.",
      rated: "That you answer the question, say several connected sentences and can be understood. Simple and correct beats ambitious and broken.",
      steps: [
        "In the preparation time write key words only, four to six per question, in the order you will say them.",
        "Open by turning the question into a statement: 请介绍一下你的家人 becomes 我来介绍一下我的家人。",
        "Give the facts in a fixed order: who or what, where or when, what you do, how you feel about it.",
        "Join the sentences with 和, 也, 还, 因为…所以… and 但是.",
        "Close with a feeling: 我很喜欢…。 or 我觉得…很有意思。",
        "Time left? Add an example with 比如, or what you did last weekend.",
      ],
      traps: [
        "Stopping after three sentences: an unused minute cannot score.",
        "Reciting a memorised text that does not answer the question.",
        "Trying grammar you are not sure of. Use sentences you can say correctly.",
        "Speaking fast with flat tones.",
      ],
      pace: "Eight to ten short sentences fill the time. One sentence every eight to ten seconds is enough.",
      home: "Pick one everyday topic a day (family, a day of yours, food, a friend, your city). Speak for 90 seconds with a timer, listen back once, then say it again.",
    },
    picture: {
      what: "Two pictures. For each one you tell what you see, or a short story about it, for up to two minutes. You see them in the preparation time.",
      rated: "Content that fits the picture, enough of it, told in a clear order, in understandable Chinese. A story with a beginning and an end scores better than a list of objects.",
      steps: [
        "Preparation: note who, where, when, doing what and one feeling for each picture, plus two words you must not forget.",
        "The first sentence sets the scene: 这张图片上有… or 图片里的人正在…",
        "Say what is happening with 正在 and 着, from the middle of the picture outwards.",
        "Make it a story: what came before (可能…), what happens now, what comes after (然后…最后…). Give the people a role: 妈妈, 服务员, 同事.",
        "Add what they feel or think and why: 看起来…, 因为…",
        "End with your own view or experience: 我觉得…, 我也…过。",
      ],
      traps: [
        "Listing objects: 有苹果，有车，有钱。",
        "Stopping after a minute.",
        "Freezing on a word you do not know. Describe it (一种…的东西) or leave that detail out.",
        "Description only, with no feeling, opinion or ending.",
      ],
      pace: "Two minutes is twelve to fifteen sentences. Scene 20 seconds, what happens 50, feelings and reasons 30, your view 20.",
      home: "Open any photo on your phone and talk about it for two minutes with the frame: scene, action, before and after, feeling, your view.",
    },
    open_intermediate: {
      what: "Two printed questions that ask for your opinion or experience. You see them in the preparation time and speak for up to two minutes on each.",
      rated: "A clear answer to the question, reasons and an example, sentences that are linked, understandable pronunciation and mostly correct grammar.",
      steps: [
        "Preparation: one line per question in key words: view, reason 1, reason 2, example, closing.",
        "Give your view in the first sentence, with the words of the question: 我觉得学习汉语最难的是…",
        "Give two reasons: 首先…, 其次…",
        "Tell one real example from your life: 比如… or 有一次…",
        "Close by coming back to the view: 所以我认为…",
        "Time left? Add the other side: 当然，也有人觉得…，不过…",
      ],
      traps: [
        "Answering another question than the printed one, for example describing when it asks why.",
        "No example: an opinion without a story runs dry after forty seconds.",
        "Long pauses while you hunt for the perfect word. Take a simpler one.",
        "Being cut off in the middle of a sentence. With ten seconds left, say the closing sentence.",
      ],
      pace: "View 15 seconds, two reasons 50, example 35, closing 15.",
      home: "Collect five personal stories (study, work, travel, family, a difficulty you solved). Most questions can use one of them as the example.",
    },
    retell: {
      what: "You hear a short passage, once: a story or a short explanation. Then you tell it again in your own words. Nothing is printed and nothing can be prepared.",
      rated: "How much of the content comes back, in the right order, in connected sentences; then pronunciation and flow. Your own words are fine, the exact wording is not asked for.",
      steps: [
        "While listening, catch the skeleton, not the sentences: who, when and where, what happens first, the turn, the ending or the point.",
        "Hold four to six key words: names, numbers and the main verb of each step. Count them on your fingers.",
        "Begin at once with the setting: 这段话讲的是… or 古时候，有…",
        "Tell the events in order with 一开始, 后来, 于是, 结果, 最后. Short sentences of your own are safer than copying long ones.",
        "A word or idiom you cannot repeat: say it another way. 他很得意 can be 他觉得自己很厉害。",
        "Finish with the ending and, if the passage has one, its lesson: 这个故事告诉我们…",
      ],
      traps: [
        "Trying to keep the first sentences word for word and losing the rest.",
        "Stopping when a detail is missing. Skip it and go on: the order and the ending matter more.",
        "Mixing up who did what. Use the name or the role, not only 他.",
        "Getting tangled in direct speech. Report it: 他说…",
        "A long opinion of your own. The task is the passage; one closing line is enough.",
      ],
      pace: "Speak for 60 to 90 seconds per passage. Six to eight sentences that cover the start, the turn and the end are enough.",
      home: "Play a short text of the Listening part once, retell it into the recorder, then read the text and mark what was missing. Do the same text again the next day.",
    },
    read: {
      what: "One printed passage without pinyin. You see it in the preparation time and read it aloud in two minutes.",
      rated: "Correct sounds and tones, natural pauses at the punctuation, a steady flow. Finishing matters: text you did not read cannot score.",
      steps: [
        "Preparation: read the passage silently once. Mark a short pause at each comma and a breath at each full stop.",
        "Find the characters with two readings and decide each one: 还, 得, 长, 行, 着, 重, 为, 了.",
        "Check the tone changes: 不 before a fourth tone is bú; 一 is yí before a fourth tone and yì before the others; of two third tones the first one rises.",
        "Mouth the whole passage once, quietly, at the speed you will use.",
        "In the test read at a steady middle speed and stress the words that carry a contrast: 不是…而是…, 不仅…还…, 与其…不如…",
        "A character you do not know: say your best guess without stopping. Its sound part is often close.",
      ],
      traps: [
        "Racing. Speed is not rated, mistakes are.",
        "Going back to read a sentence again. Correct the one word, once, and go on.",
        "Tones going flat at the end of a long sentence because the air ran out.",
        "Skipping a line.",
      ],
      pace: "A passage of 200 to 250 characters at two characters a second is finished with about twenty seconds to spare. Give it three of the preparation minutes.",
      home: "Read one paragraph of the Reading part aloud every day and record it. Listen back with the pinyin open and count the tone slips; read it again until the count is zero.",
    },
    open_advanced: {
      what: "Two printed questions: usually one about your own experience or choice and one about a saying or a topic in society. You see them in the preparation time and speak for up to two and a half minutes on each.",
      rated: "A clear position, reasons that are developed, a concrete example, a logical order with linking words, accurate and varied language, pronunciation and flow. Length counts: an answer under a minute cannot show these.",
      steps: [
        "Preparation: about three minutes per question. Write five lines of key words: position, reason 1, reason 2, example, other side and closing.",
        "Open with your position in the words of the question: 我基本同意这个观点。 or 我认为…利大于弊。",
        "Reason 1 with 首先 and a because-so chain, reason 2 with 其次 or 另外.",
        "One example with detail (who, when, what happened, the result): 拿我自己来说… or 举个例子…",
        "Give the other side one or two sentences: 当然，…也有一定的道理，不过…",
        "Close with 总之，我认为… and, if time is left, a suggestion: 我建议…",
      ],
      traps: [
        "Sitting on the fence for two minutes. Choose a side; mostly agreeing is a side.",
        "Reciting a memorised essay that only half fits the question.",
        "Showy idioms used wrongly. One correct 成语 is plenty.",
        "Running dry at seventy seconds because no example was prepared.",
        "Being cut off at the beep. With fifteen seconds left go to 总之.",
      ],
      pace: "Position 15 seconds, reason one 35, reason two 35, example 40, other side 15, closing 10.",
      home: "Twice a week take a new topic (work and life, technology, the environment, education, city or countryside), plan it in three minutes and speak for two and a half with a timer.",
    },
  },
  id: {
    repeat: {
      what: "Kamu mendengar satu kalimat, satu kali, lalu mengucapkan kalimat yang sama setelah bunyi bip. Tidak ada yang tercetak.",
      rated: "Apakah kalimatnya lengkap dan kata-katanya sama, lalu nada dan kelancaran. Kalimat lengkap dengan satu salah kecil dinilai lebih baik daripada setengah kalimat yang sempurna.",
      steps: [
        "Sebelum kalimat mulai, buang napas dan berhenti membaca layar: bagian ini hanya memakai telinga.",
        "Dengarkan maknanya, bukan bunyinya: siapa, melakukan apa, kapan atau di mana. Makna bertahan di kepala jauh lebih lama daripada deretan suku kata.",
        "Selagi diputar, potong kalimat menjadi dua atau tiga bagian: subjek | waktu atau tempat | kata kerja dan objek.",
        "Mulai tepat setelah bip, dengan kecepatan penutur. Menunggu membuat kalimatnya memudar.",
        "Kalau ada kata yang hilang, tetap ucapkan sisa kalimatnya dan jaga kerangkanya. Jangan berhenti di tengah.",
        "Lepaskan tiap soal begitu selesai. Yang penting hanya kalimat berikutnya.",
      ],
      traps: [
        "Ikut berbisik saat audio diputar: akhir kalimatnya terlewat.",
        "Memperbaiki satu kata tiga kali: waktu habis dan kalimatnya tidak selesai.",
        "Mengubah urutan kata atau memakai kata lain yang artinya sama: tugasnya adalah kalimat yang sama.",
        "Menghilangkan kata kecil: 了, 的, 过, 把, 被 dan kata bilangan penggolong.",
      ],
      pace: "Satu kalimat butuh 3 sampai 6 detik untuk diucapkan dan jedanya lebih panjang dari itu. Waktunya cukup: jangan terburu-buru dan jangan mengulang dari awal.",
      home: "Tab Bicara, Tahan & ulangi. Atau tirukan kalimat menyimak apa saja: putar, jeda, ulangi tanpa melihat, lalu cocokkan dengan teksnya. Tambah satu potongan panjang tiap minggu.",
    },
    answer: {
      what: "Kamu mendengar satu pertanyaan pendek, satu kali, lalu menjawabnya dengan satu atau dua kalimat.",
      rated: "Jawabannya cocok dengan pertanyaan, berupa kalimat lengkap dan bisa dipahami. Jawaban apa pun boleh, benar atau karangan: tidak ada yang memeriksa faktanya.",
      steps: [
        "Tangkap kata tanyanya: 什么, 谁, 哪儿, 几, 多少, 什么时候, 怎么, 为什么, atau 吗 dan 还是.",
        "Pakai lagi kata-kata pertanyaannya dan taruh jawabanmu di tempat kata tanya: 你几点起床？ menjadi 我七点起床。",
        "Untuk pertanyaan 吗 jawab dengan kata kerjanya, bukan hanya 是 atau 对: 你喜欢喝茶吗？ menjadi 喜欢，我很喜欢喝茶。",
        "Kalau masih ada waktu, tambah satu keterangan pendek dengan 因为 atau 也.",
        "Tidak mengerti? Tetap ucapkan satu kalimat lengkap tentang kata yang kamu tangkap. Hanya diam yang bernilai nol.",
      ],
      traps: [
        "Jawaban satu kata seperti 好, 是 atau 七点.",
        "Mencari jawaban yang sebenarnya. Karang saja jawaban sederhana.",
        "Tertukar antara 几 dan 多少, 哪 dan 那, 什么时候 dan 多长时间.",
        "Memulai cerita panjang lalu terpotong di tengah kalimat.",
      ],
      pace: "Mulai dalam dua detik setelah bip. Satu kalimat 6 sampai 12 aksara ditambah satu keterangan pas dengan waktunya.",
      home: "Ambil sepuluh pertanyaan dari dialog yang sudah kamu pelajari dan jawab tiap pertanyaan dengan suara keras dalam kurang dari sepuluh detik. Rekam dan periksa apakah semua jawaban berupa kalimat lengkap.",
    },
    open_beginner: {
      what: "Dua pertanyaan tercetak dengan pinyin tentang kehidupan sehari-hari. Kamu melihatnya saat waktu persiapan dan berbicara sampai satu setengah menit untuk tiap pertanyaan.",
      rated: "Kamu menjawab pertanyaannya, mengucapkan beberapa kalimat yang bersambung dan bisa dipahami. Sederhana dan benar lebih baik daripada rumit dan berantakan.",
      steps: [
        "Saat persiapan tulis kata kunci saja, empat sampai enam per pertanyaan, sesuai urutan yang akan kamu ucapkan.",
        "Buka dengan mengubah pertanyaan menjadi pernyataan: 请介绍一下你的家人 menjadi 我来介绍一下我的家人。",
        "Sampaikan fakta dengan urutan tetap: siapa atau apa, di mana atau kapan, apa yang kamu lakukan, bagaimana perasaanmu.",
        "Sambungkan kalimat dengan 和, 也, 还, 因为…所以… dan 但是.",
        "Tutup dengan perasaan: 我很喜欢…。 atau 我觉得…很有意思。",
        "Masih ada waktu? Tambah contoh dengan 比如, atau apa yang kamu lakukan akhir pekan lalu.",
      ],
      traps: [
        "Berhenti setelah tiga kalimat: satu menit yang tidak dipakai tidak bisa dinilai.",
        "Menghafal teks yang tidak menjawab pertanyaannya.",
        "Mencoba tata bahasa yang belum kamu kuasai. Pakai kalimat yang bisa kamu ucapkan dengan benar.",
        "Berbicara cepat dengan nada datar.",
      ],
      pace: "Delapan sampai sepuluh kalimat pendek cukup mengisi waktunya. Satu kalimat tiap delapan sampai sepuluh detik sudah cukup.",
      home: "Pilih satu topik sehari-hari tiap hari (keluarga, satu harimu, makanan, teman, kotamu). Bicara 90 detik dengan timer, dengarkan sekali, lalu ucapkan lagi.",
    },
    picture: {
      what: "Dua gambar. Untuk tiap gambar kamu menceritakan apa yang terlihat, atau cerita pendek tentangnya, sampai dua menit. Kamu melihatnya saat waktu persiapan.",
      rated: "Isi yang cocok dengan gambar, cukup banyak, diceritakan dengan urutan jelas, dalam bahasa Mandarin yang bisa dipahami. Cerita dengan awal dan akhir dinilai lebih baik daripada daftar benda.",
      steps: [
        "Persiapan: catat siapa, di mana, kapan, sedang apa dan satu perasaan untuk tiap gambar, ditambah dua kata yang tidak boleh lupa.",
        "Kalimat pertama membuka suasana: 这张图片上有… atau 图片里的人正在…",
        "Ceritakan yang sedang terjadi dengan 正在 dan 着, dari tengah gambar ke luar.",
        "Jadikan cerita: apa yang terjadi sebelumnya (可能…), apa yang terjadi sekarang, apa sesudahnya (然后…最后…). Beri peran pada orangnya: 妈妈, 服务员, 同事.",
        "Tambahkan apa yang mereka rasakan atau pikirkan dan alasannya: 看起来…, 因为…",
        "Tutup dengan pendapat atau pengalamanmu sendiri: 我觉得…, 我也…过。",
      ],
      traps: [
        "Menyebut daftar benda: 有苹果，有车，有钱。",
        "Berhenti setelah satu menit.",
        "Macet pada kata yang tidak kamu tahu. Jelaskan saja (一种…的东西) atau lewati rincian itu.",
        "Hanya deskripsi, tanpa perasaan, pendapat atau penutup.",
      ],
      pace: "Dua menit berarti dua belas sampai lima belas kalimat. Suasana 20 detik, kejadian 50, perasaan dan alasan 30, pendapatmu 20.",
      home: "Buka foto apa saja di ponselmu dan ceritakan selama dua menit dengan kerangka: suasana, kejadian, sebelum dan sesudah, perasaan, pendapatmu.",
    },
    open_intermediate: {
      what: "Dua pertanyaan tercetak yang meminta pendapat atau pengalamanmu. Kamu melihatnya saat waktu persiapan dan berbicara sampai dua menit untuk tiap pertanyaan.",
      rated: "Jawaban yang jelas atas pertanyaannya, alasan dan satu contoh, kalimat yang bersambung, pelafalan yang bisa dipahami dan tata bahasa yang sebagian besar benar.",
      steps: [
        "Persiapan: satu baris kata kunci per pertanyaan: pendapat, alasan 1, alasan 2, contoh, penutup.",
        "Sampaikan pendapatmu di kalimat pertama, dengan kata-kata pertanyaannya: 我觉得学习汉语最难的是…",
        "Beri dua alasan: 首先…, 其次…",
        "Ceritakan satu contoh nyata dari hidupmu: 比如… atau 有一次…",
        "Tutup dengan kembali ke pendapat: 所以我认为…",
        "Masih ada waktu? Tambahkan sisi lainnya: 当然，也有人觉得…，不过…",
      ],
      traps: [
        "Menjawab pertanyaan lain dari yang tercetak, misalnya mendeskripsikan padahal ditanya mengapa.",
        "Tanpa contoh: pendapat tanpa cerita habis setelah empat puluh detik.",
        "Jeda panjang karena mencari kata yang sempurna. Ambil kata yang lebih sederhana.",
        "Terpotong di tengah kalimat. Saat tersisa sepuluh detik, ucapkan kalimat penutup.",
      ],
      pace: "Pendapat 15 detik, dua alasan 50, contoh 35, penutup 15.",
      home: "Kumpulkan lima cerita pribadi (belajar, kerja, perjalanan, keluarga, kesulitan yang kamu atasi). Hampir semua pertanyaan bisa memakai salah satunya sebagai contoh.",
    },
    retell: {
      what: "Kamu mendengar satu teks pendek, satu kali: sebuah cerita atau penjelasan singkat. Lalu kamu menceritakannya lagi dengan kata-katamu sendiri. Tidak ada yang tercetak dan tidak ada yang bisa disiapkan.",
      rated: "Seberapa banyak isi yang tersampaikan, dalam urutan yang benar, dengan kalimat yang bersambung; lalu pelafalan dan kelancaran. Kata-katamu sendiri boleh, susunan kata yang persis tidak diminta.",
      steps: [
        "Saat mendengar, tangkap kerangkanya, bukan kalimatnya: siapa, kapan dan di mana, apa yang terjadi lebih dulu, titik baliknya, akhir atau intinya.",
        "Pegang empat sampai enam kata kunci: nama, angka dan kata kerja utama tiap langkah. Hitung dengan jari.",
        "Langsung mulai dengan latarnya: 这段话讲的是… atau 古时候，有…",
        "Ceritakan kejadian secara berurutan dengan 一开始, 后来, 于是, 结果, 最后. Kalimat pendek buatanmu lebih aman daripada meniru kalimat panjang.",
        "Kata atau idiom yang tidak bisa kamu ulangi: ucapkan dengan cara lain. 他很得意 bisa menjadi 他觉得自己很厉害。",
        "Akhiri dengan penutup cerita dan, kalau ada, pelajarannya: 这个故事告诉我们…",
      ],
      traps: [
        "Berusaha mengingat kalimat pertama kata demi kata lalu kehilangan sisanya.",
        "Berhenti karena ada rincian yang hilang. Lewati dan lanjutkan: urutan dan akhir cerita lebih penting.",
        "Tertukar siapa melakukan apa. Sebut nama atau perannya, jangan hanya 他.",
        "Terbelit kalimat langsung. Jadikan kalimat tidak langsung: 他说…",
        "Pendapat sendiri yang panjang. Tugasnya adalah teksnya; satu kalimat penutup sudah cukup.",
      ],
      pace: "Bicara 60 sampai 90 detik per teks. Enam sampai delapan kalimat yang mencakup awal, titik balik dan akhir sudah cukup.",
      home: "Putar satu teks pendek dari bagian Menyimak sekali, ceritakan ulang ke perekam, lalu baca teksnya dan tandai yang terlewat. Ulangi teks yang sama keesokan harinya.",
    },
    read: {
      what: "Satu teks tercetak tanpa pinyin. Kamu melihatnya saat waktu persiapan dan membacanya dengan nyaring dalam dua menit.",
      rated: "Bunyi dan nada yang benar, jeda alami pada tanda baca, alur yang stabil. Menyelesaikan teks itu penting: teks yang tidak terbaca tidak bisa dinilai.",
      steps: [
        "Persiapan: baca teksnya dalam hati sekali. Tandai jeda pendek di tiap koma dan tarikan napas di tiap titik.",
        "Cari aksara dengan dua bacaan dan putuskan satu per satu: 还, 得, 长, 行, 着, 重, 为, 了.",
        "Periksa perubahan nada: 不 sebelum nada keempat menjadi bú; 一 menjadi yí sebelum nada keempat dan yì sebelum nada lainnya; dari dua nada ketiga yang pertama naik.",
        "Gumamkan seluruh teks sekali, pelan, dengan kecepatan yang akan kamu pakai.",
        "Di ujian baca dengan kecepatan sedang yang stabil dan tekankan kata yang membawa perbandingan: 不是…而是…, 不仅…还…, 与其…不如…",
        "Aksara yang tidak kamu kenal: ucapkan tebakan terbaikmu tanpa berhenti. Unsur bunyinya sering mendekati.",
      ],
      traps: [
        "Mengebut. Kecepatan tidak dinilai, kesalahan dinilai.",
        "Mundur untuk membaca ulang satu kalimat. Perbaiki satu kata itu, sekali, lalu lanjut.",
        "Nada menjadi datar di akhir kalimat panjang karena kehabisan napas.",
        "Melompati satu baris.",
      ],
      pace: "Teks 200 sampai 250 aksara dengan dua aksara per detik selesai dengan sisa sekitar dua puluh detik. Beri teks ini tiga menit dari waktu persiapan.",
      home: "Baca nyaring satu paragraf dari bagian Membaca tiap hari dan rekam. Dengarkan sambil membuka pinyinnya dan hitung salah nadanya; baca lagi sampai hitungannya nol.",
    },
    open_advanced: {
      what: "Dua pertanyaan tercetak: biasanya satu tentang pengalaman atau pilihanmu sendiri dan satu tentang sebuah pepatah atau topik masyarakat. Kamu melihatnya saat waktu persiapan dan berbicara sampai dua setengah menit untuk tiap pertanyaan.",
      rated: "Sikap yang jelas, alasan yang dikembangkan, contoh konkret, urutan logis dengan kata penghubung, bahasa yang tepat dan beragam, pelafalan dan kelancaran. Panjang jawaban ikut dihitung: jawaban di bawah satu menit tidak bisa menunjukkan semua itu.",
      steps: [
        "Persiapan: sekitar tiga menit per pertanyaan. Tulis lima baris kata kunci: sikap, alasan 1, alasan 2, contoh, sisi lain dan penutup.",
        "Buka dengan sikapmu memakai kata-kata pertanyaannya: 我基本同意这个观点。 atau 我认为…利大于弊。",
        "Alasan 1 dengan 首先 dan rangkaian karena-maka, alasan 2 dengan 其次 atau 另外.",
        "Satu contoh dengan rincian (siapa, kapan, apa yang terjadi, hasilnya): 拿我自己来说… atau 举个例子…",
        "Beri sisi lainnya satu atau dua kalimat: 当然，…也有一定的道理，不过…",
        "Tutup dengan 总之，我认为… dan, kalau masih ada waktu, satu saran: 我建议…",
      ],
      traps: [
        "Tidak memihak selama dua menit. Pilih satu sisi; sebagian besar setuju juga sebuah sisi.",
        "Menghafal esai yang hanya separuh cocok dengan pertanyaannya.",
        "Idiom mentereng yang dipakai keliru. Satu 成语 yang tepat sudah cukup.",
        "Kehabisan bahan di detik ketujuh puluh karena tidak menyiapkan contoh.",
        "Terpotong oleh bip. Saat tersisa lima belas detik langsung ke 总之.",
      ],
      pace: "Sikap 15 detik, alasan satu 35, alasan dua 35, contoh 40, sisi lain 15, penutup 10.",
      home: "Dua kali seminggu ambil topik baru (kerja dan hidup, teknologi, lingkungan, pendidikan, kota atau desa), rencanakan tiga menit lalu bicara dua setengah menit dengan timer.",
    },
  },
};

// Sentences and patterns of each lesson (the same for both languages; id / en are the glosses).
const HSKK_PHRASES = {
  repeat: [
    { zh: "因为……，所以……", py: "yīnwèi …, suǒyǐ …", en: "because …, so …", id: "karena …, jadi …" },
    { zh: "虽然……，但是……", py: "suīrán …, dànshì …", en: "although …, (still) …", id: "walaupun …, tetapi …" },
    { zh: "一边……，一边……", py: "yìbiān …, yìbiān …", en: "doing … while doing …", id: "sambil … sambil …" },
    { zh: "请把门关上。", py: "Qǐng bǎ mén guānshang.", en: "Please close the door. (把 + object + verb)", id: "Tolong tutup pintunya. (把 + objek + kata kerja)" },
    { zh: "他比我高一点儿。", py: "Tā bǐ wǒ gāo yìdiǎnr.", en: "He is a little taller than me. (A 比 B …)", id: "Dia sedikit lebih tinggi dari saya. (A 比 B …)" },
    { zh: "我是坐火车来的。", py: "Wǒ shì zuò huǒchē lái de.", en: "I came by train. (是 … 的)", id: "Saya datang naik kereta. (是 … 的)" },
    { zh: "天气越来越冷了。", py: "Tiānqì yuè lái yuè lěng le.", en: "The weather is getting colder and colder.", id: "Cuaca makin lama makin dingin." },
  ],
  answer: [
    { zh: "你叫什么名字？ → 我叫……。", py: "Nǐ jiào shénme míngzi? → Wǒ jiào …", en: "What is your name? → My name is …", id: "Siapa namamu? → Nama saya …" },
    { zh: "你几点起床？ → 我七点起床。", py: "Nǐ jǐ diǎn qǐchuáng? → Wǒ qī diǎn qǐchuáng.", en: "What time do you get up? → I get up at seven.", id: "Jam berapa kamu bangun? → Saya bangun jam tujuh." },
    { zh: "你怎么去学校？ → 我坐公共汽车去学校。", py: "Nǐ zěnme qù xuéxiào? → Wǒ zuò gōnggòng qìchē qù xuéxiào.", en: "How do you get to school? → I go to school by bus.", id: "Naik apa kamu ke sekolah? → Saya naik bus ke sekolah." },
    { zh: "这个多少钱？ → 这个二十块钱。", py: "Zhège duōshao qián? → Zhège èrshí kuài qián.", en: "How much is this? → This is twenty yuan.", id: "Ini berapa harganya? → Ini dua puluh yuan." },
    { zh: "你喜欢喝茶吗？ → 喜欢，我很喜欢喝茶。", py: "Nǐ xǐhuan hē chá ma? → Xǐhuan, wǒ hěn xǐhuan hē chá.", en: "Do you like tea? → Yes, I like tea a lot.", id: "Kamu suka minum teh? → Suka, saya sangat suka minum teh." },
    { zh: "你为什么学汉语？ → 因为我想去中国工作。", py: "Nǐ wèishénme xué Hànyǔ? → Yīnwèi wǒ xiǎng qù Zhōngguó gōngzuò.", en: "Why do you study Chinese? → Because I want to work in China.", id: "Kenapa kamu belajar Mandarin? → Karena saya ingin bekerja di Tiongkok." },
    { zh: "你想喝茶还是咖啡？ → 我想喝咖啡。", py: "Nǐ xiǎng hē chá háishi kāfēi? → Wǒ xiǎng hē kāfēi.", en: "Would you like tea or coffee? → I would like coffee.", id: "Kamu mau teh atau kopi? → Saya mau kopi." },
  ],
  open_beginner: [
    { zh: "我来介绍一下……。", py: "Wǒ lái jièshào yíxià …", en: "Let me introduce …", id: "Saya perkenalkan …" },
    { zh: "我家有四口人。", py: "Wǒ jiā yǒu sì kǒu rén.", en: "There are four people in my family.", id: "Keluarga saya ada empat orang." },
    { zh: "我每天七点起床。", py: "Wǒ měitiān qī diǎn qǐchuáng.", en: "I get up at seven every day.", id: "Saya bangun jam tujuh setiap hari." },
    { zh: "我最喜欢……，因为……。", py: "Wǒ zuì xǐhuan …, yīnwèi …", en: "I like … most, because …", id: "Saya paling suka …, karena …" },
    { zh: "周末我常常和朋友一起……。", py: "Zhōumò wǒ chángcháng hé péngyou yìqǐ …", en: "At weekends I often … with friends.", id: "Akhir pekan saya sering … bersama teman." },
    { zh: "我觉得……很有意思。", py: "Wǒ juéde … hěn yǒu yìsi.", en: "I think … is very interesting.", id: "Menurut saya … sangat menarik." },
  ],
  picture: [
    { zh: "这张图片上有……", py: "Zhè zhāng túpiàn shang yǒu …", en: "In this picture there is …", id: "Di gambar ini ada …" },
    { zh: "从图片上可以看出……", py: "Cóng túpiàn shang kěyǐ kànchū …", en: "From the picture you can see that …", id: "Dari gambar terlihat bahwa …" },
    { zh: "他们正在……", py: "Tāmen zhèngzài …", en: "They are (doing) …", id: "Mereka sedang …" },
    { zh: "他看起来很高兴。", py: "Tā kàn qǐlai hěn gāoxìng.", en: "He looks very happy.", id: "Dia terlihat sangat senang." },
    { zh: "先……，然后……，最后……", py: "xiān …, ránhòu …, zuìhòu …", en: "first …, then …, finally …", id: "pertama …, lalu …, terakhir …" },
    { zh: "我猜他们可能……", py: "Wǒ cāi tāmen kěnéng …", en: "I guess they may …", id: "Saya kira mereka mungkin …" },
    { zh: "这让我想起……", py: "Zhè ràng wǒ xiǎngqǐ …", en: "This reminds me of …", id: "Ini mengingatkan saya pada …" },
  ],
  open_intermediate: [
    { zh: "我觉得…… / 我认为……", py: "Wǒ juéde … / Wǒ rènwéi …", en: "I think …", id: "Menurut saya …" },
    { zh: "首先……，其次……", py: "shǒuxiān …, qícì …", en: "first …, second …", id: "pertama …, kedua …" },
    { zh: "比如……", py: "bǐrú …", en: "for example …", id: "misalnya …" },
    { zh: "有一次……", py: "yǒu yí cì …", en: "once …", id: "suatu kali …" },
    { zh: "对我来说……", py: "duì wǒ lái shuō …", en: "for me …", id: "bagi saya …" },
    { zh: "虽然……，但是……", py: "suīrán …, dànshì …", en: "although …, (still) …", id: "walaupun …, tetapi …" },
    { zh: "所以我认为……", py: "suǒyǐ wǒ rènwéi …", en: "so I think …", id: "jadi menurut saya …" },
  ],
  retell: [
    { zh: "这段话主要讲的是……", py: "Zhè duàn huà zhǔyào jiǎng de shì …", en: "This passage is mainly about …", id: "Teks ini terutama bercerita tentang …" },
    { zh: "古时候，有一个……", py: "Gǔ shíhou, yǒu yí gè …", en: "In ancient times there was a …", id: "Zaman dahulu, ada seorang …" },
    { zh: "一开始……", py: "yì kāishǐ …", en: "at first …", id: "awalnya …" },
    { zh: "后来……", py: "hòulái …", en: "later …", id: "kemudian …" },
    { zh: "于是……", py: "yúshì …", en: "so, thereupon …", id: "maka …" },
    { zh: "没想到……", py: "méi xiǎngdào …", en: "unexpectedly …", id: "tak disangka …" },
    { zh: "结果……", py: "jiéguǒ …", en: "as a result …", id: "hasilnya …" },
    { zh: "最后……", py: "zuìhòu …", en: "in the end …", id: "pada akhirnya …" },
    { zh: "这个故事告诉我们……", py: "Zhège gùshi gàosu wǒmen …", en: "This story tells us …", id: "Cerita ini mengajarkan kita …" },
  ],
  read: [
    { zh: "还是 · 还书", py: "háishi · huán shū", en: "still, or · return a book", id: "masih, atau · mengembalikan buku" },
    { zh: "跑得快 · 得去 · 得到", py: "pǎo de kuài · děi qù · dédào", en: "runs fast · must go · to get", id: "lari cepat · harus pergi · mendapat" },
    { zh: "很长 · 长大", py: "hěn cháng · zhǎngdà", en: "very long · to grow up", id: "sangat panjang · tumbuh besar" },
    { zh: "不行 · 银行", py: "bùxíng · yínháng", en: "not possible · bank", id: "tidak bisa · bank" },
    { zh: "看着 · 睡着 · 着急", py: "kànzhe · shuìzháo · zháojí", en: "looking at · fall asleep · anxious", id: "sambil melihat · tertidur · cemas" },
    { zh: "重要 · 重新", py: "zhòngyào · chóngxīn", en: "important · again, anew", id: "penting · ulang, dari awal" },
    { zh: "因为 · 成为", py: "yīnwèi · chéngwéi", en: "because · to become", id: "karena · menjadi" },
    { zh: "吃了 · 了解", py: "chī le · liǎojiě", en: "ate · to understand", id: "sudah makan · memahami" },
    { zh: "觉得 · 睡觉", py: "juéde · shuìjiào", en: "to feel, think · to sleep", id: "merasa · tidur" },
    { zh: "快乐 · 音乐", py: "kuàilè · yīnyuè", en: "happy · music", id: "bahagia · musik" },
    { zh: "方便 · 便宜", py: "fāngbiàn · piányi", en: "convenient · cheap", id: "praktis · murah" },
    { zh: "当时 · 当成", py: "dāngshí · dàngchéng", en: "at that time · to treat as", id: "saat itu · menganggap sebagai" },
    { zh: "教书 · 教育", py: "jiāoshū · jiàoyù", en: "to teach · education", id: "mengajar · pendidikan" },
    { zh: "不是 · 不好", py: "bú shì · bù hǎo", en: "不 is bú before a fourth tone", id: "不 menjadi bú sebelum nada keempat" },
    { zh: "一个 · 一起", py: "yí gè · yìqǐ", en: "一 is yí before a fourth tone, yì before the others", id: "一 menjadi yí sebelum nada keempat, yì sebelum nada lain" },
  ],
  open_advanced: [
    { zh: "我基本同意这个观点。", py: "Wǒ jīběn tóngyì zhège guāndiǎn.", en: "I basically agree with this view.", id: "Pada dasarnya saya setuju dengan pandangan ini." },
    { zh: "在我看来……", py: "zài wǒ kànlái …", en: "in my view …", id: "menurut pandangan saya …" },
    { zh: "首先……，其次……，最后……", py: "shǒuxiān …, qícì …, zuìhòu …", en: "first …, second …, finally …", id: "pertama …, kedua …, terakhir …" },
    { zh: "拿我自己来说……", py: "ná wǒ zìjǐ lái shuō …", en: "take myself as an example …", id: "ambil contoh diri saya …" },
    { zh: "举个例子……", py: "jǔ gè lìzi …", en: "to give an example …", id: "sebagai contoh …" },
    { zh: "不仅……，而且……", py: "bùjǐn …, érqiě …", en: "not only … but also …", id: "tidak hanya … tetapi juga …" },
    { zh: "当然，……也有一定的道理，不过……", py: "dāngrán, … yě yǒu yídìng de dàolǐ, búguò …", en: "of course … has a point too, but …", id: "tentu saja … ada benarnya juga, tetapi …" },
    { zh: "从长远来看……", py: "cóng chángyuǎn lái kàn …", en: "in the long run …", id: "dalam jangka panjang …" },
    { zh: "与其……，不如……", py: "yǔqí …, bùrú …", en: "rather than …, better to …", id: "daripada …, lebih baik …" },
    { zh: "总之，我认为……", py: "zǒngzhī, wǒ rènwéi …", en: "in short, I think …", id: "singkatnya, menurut saya …" },
  ],
};

// What holds in every part: the plan for the preparation time, the rules of the recording, the day, a routine.
const HSKK_TIPS = {
  en: {
    prep: {
      beginner: [
        "0:00 to 0:30. Read both questions of part 3 and make sure you understand them (pinyin is printed).",
        "0:30 to 3:30. Question 1: key words in the order you will say them: who or what, when or where, what you do, how you feel.",
        "3:30 to 6:30. Question 2: the same.",
        "6:30 to 7:00. Say the first sentence of each answer in your head.",
        "Parts 1 and 2 cannot be prepared: their sentences and questions are only heard.",
      ],
      intermediate: [
        "0:00 to 1:00. Look at both pictures and both questions once.",
        "1:00 to 5:00. The pictures, two minutes each: who, where, doing what, before and after, a feeling.",
        "5:00 to 9:00. The questions, two minutes each: view, two reasons, one example, closing.",
        "9:00 to 10:00. Say the first sentence of all four answers in your head.",
        "Part 1 cannot be prepared: its sentences are only heard.",
      ],
      advanced: [
        "0:00 to 3:00. The reading passage: read it silently, mark the pauses and the characters with two readings, mouth it once.",
        "3:00 to 6:00. Question 1: position, reason 1, reason 2, example, other side and closing, in key words.",
        "6:00 to 9:00. Question 2: the same.",
        "9:00 to 10:00. The opening sentence of each answer, then one more look at the hard characters.",
        "Part 1 cannot be prepared: its passages are only heard.",
      ],
    },
    rules: [
      "One take. Every answer is recorded once; nothing is replayed and nothing can be said again.",
      "Silence scores nothing. A simple sentence always beats a pause.",
      "Sentences, questions and passages are played once. Be listening before the item starts.",
      "Wait for the beep, start straight away and stop when the time is up.",
      "Speak at an even, clear volume close to the microphone. Other candidates speak in the same room: do not listen to them.",
      "A slip of the tongue: correct that one word, once, and go on. Do not start the sentence again.",
      "Use the time of the long answers. An answer that stops after thirty seconds gives the rater little to mark.",
      "Simple and correct beats complicated and wrong.",
    ],
    day: [
      "Before part 1 the recording asks three questions that identify you: 你叫什么名字？ 你是哪国人？ 你的序号是多少？ Practise your name, your nationality and your candidate number in Chinese digits.",
      "Bring the admission ticket and the same ID you registered with, and arrive half an hour early.",
      "In the sound check set the volume and place the microphone, then say a test sentence at the volume you will really use.",
      "Warm up your voice on the way: read a paragraph aloud for five minutes.",
      "Ask the test centre beforehand how notes are taken in the preparation time. Paper and computer sittings differ.",
    ],
    loop: [
      "Every day, ten minutes: one drill here (change the part each day) and five minutes of repeating after a recording.",
      "Listen back the same day, write down two things to fix, and say the answer once more.",
      "Twice a week: one long answer on a new topic with the frame of the lesson, timed.",
      "Once a week: the full mock, Set A and Set B in turn. Compare the part scores with last week.",
      "Keep your own list of ten linking phrases and five personal stories that fit many questions.",
    ],
  },
  id: {
    prep: {
      beginner: [
        "0:00 sampai 0:30. Baca kedua pertanyaan bagian 3 dan pastikan kamu mengerti (pinyin tercetak).",
        "0:30 sampai 3:30. Pertanyaan 1: kata kunci sesuai urutan yang akan diucapkan: siapa atau apa, kapan atau di mana, apa yang kamu lakukan, perasaanmu.",
        "3:30 sampai 6:30. Pertanyaan 2: sama.",
        "6:30 sampai 7:00. Ucapkan kalimat pertama tiap jawaban dalam hati.",
        "Bagian 1 dan 2 tidak bisa disiapkan: kalimat dan pertanyaannya hanya didengar.",
      ],
      intermediate: [
        "0:00 sampai 1:00. Lihat kedua gambar dan kedua pertanyaan sekali.",
        "1:00 sampai 5:00. Gambar, masing-masing dua menit: siapa, di mana, sedang apa, sebelum dan sesudah, satu perasaan.",
        "5:00 sampai 9:00. Pertanyaan, masing-masing dua menit: pendapat, dua alasan, satu contoh, penutup.",
        "9:00 sampai 10:00. Ucapkan kalimat pertama keempat jawaban dalam hati.",
        "Bagian 1 tidak bisa disiapkan: kalimatnya hanya didengar.",
      ],
      advanced: [
        "0:00 sampai 3:00. Teks bacaan: baca dalam hati, tandai jeda dan aksara dengan dua bacaan, gumamkan sekali.",
        "3:00 sampai 6:00. Pertanyaan 1: sikap, alasan 1, alasan 2, contoh, sisi lain dan penutup, dalam kata kunci.",
        "6:00 sampai 9:00. Pertanyaan 2: sama.",
        "9:00 sampai 10:00. Kalimat pembuka tiap jawaban, lalu lihat sekali lagi aksara yang sulit.",
        "Bagian 1 tidak bisa disiapkan: teksnya hanya didengar.",
      ],
    },
    rules: [
      "Satu kali rekam. Tiap jawaban direkam sekali; tidak ada yang diputar ulang dan tidak ada yang bisa diulang.",
      "Diam tidak bernilai. Kalimat sederhana selalu lebih baik daripada jeda.",
      "Kalimat, pertanyaan dan teks diputar satu kali. Sudah siap mendengar sebelum soal mulai.",
      "Tunggu bunyi bip, langsung mulai dan berhenti saat waktunya habis.",
      "Bicara dengan volume yang rata dan jelas, dekat mikrofon. Peserta lain berbicara di ruangan yang sama: jangan dengarkan mereka.",
      "Salah ucap: perbaiki satu kata itu, sekali, lalu lanjut. Jangan mengulang kalimat dari awal.",
      "Pakai waktu jawaban panjang. Jawaban yang berhenti setelah tiga puluh detik hampir tidak memberi bahan untuk dinilai.",
      "Sederhana dan benar lebih baik daripada rumit dan salah.",
    ],
    day: [
      "Sebelum bagian 1 rekaman menanyakan tiga hal untuk mengenalimu: 你叫什么名字？ 你是哪国人？ 你的序号是多少？ Latih nama, kewarganegaraan dan nomor pesertamu dalam angka Mandarin.",
      "Bawa kartu ujian dan identitas yang sama dengan saat mendaftar, dan datang setengah jam lebih awal.",
      "Saat uji suara atur volume dan posisi mikrofon, lalu ucapkan satu kalimat dengan volume yang benar-benar akan kamu pakai.",
      "Panaskan suaramu di perjalanan: baca nyaring satu paragraf selama lima menit.",
      "Tanyakan dulu ke pusat ujian bagaimana cara mencatat saat waktu persiapan. Ujian kertas dan komputer berbeda.",
    ],
    loop: [
      "Tiap hari, sepuluh menit: satu latihan di sini (ganti bagiannya tiap hari) dan lima menit menirukan rekaman.",
      "Dengarkan rekamanmu di hari yang sama, catat dua hal untuk diperbaiki, dan ucapkan jawabannya sekali lagi.",
      "Dua kali seminggu: satu jawaban panjang dengan topik baru memakai kerangka pelajarannya, dengan timer.",
      "Seminggu sekali: simulasi penuh, Paket A dan Paket B bergantian. Bandingkan nilai per bagian dengan minggu lalu.",
      "Simpan daftarmu sendiri: sepuluh kata penghubung dan lima cerita pribadi yang cocok untuk banyak pertanyaan.",
    ],
  },
};

function hskkCourseLang() {
  return state.lang === "id" ? "id" : "en";
}

function hct(key, fill = {}) {
  let value = HSKK_COURSE_TEXT[hskkCourseLang()][key] ?? HSKK_COURSE_TEXT.en[key] ?? key;
  for (const [name, replacement] of Object.entries(fill)) {
    value = value.split(`{${name}}`).join(replacement);
  }
  return value;
}

function hskkLessonKey(levelId, kind) {
  return kind === "open" ? `open_${levelId}` : kind;
}

function hskkCourseLesson(levelId, kind) {
  return HSKK_LESSONS[hskkCourseLang()][hskkLessonKey(levelId, kind)] || null;
}

// The lessons of a level: one per part of the test, with the learner's mark.
function hskkCourseLessons(levelId) {
  const all = state.hskkCourse && typeof state.hskkCourse === "object" ? state.hskkCourse : {};
  const marks = all[levelId] && typeof all[levelId] === "object" ? all[levelId] : {};
  const paper = typeof HSKK_PAPERS !== "undefined" ? HSKK_PAPERS[levelId] : null;
  return HSKK_META[levelId].parts.map(([kind, items, minutes], index) => {
    const mark = marks[kind] || null;
    return {
      index, n: index + 1, kind, items, minutes, mark,
      points: paper ? paper.parts[index].points : null,
      done: Boolean(mark && mark.best >= HSKK_COURSE_PASS),
      text: hskkCourseLesson(levelId, kind),
      phrases: HSKK_PHRASES[hskkLessonKey(levelId, kind)] || [],
    };
  });
}

function hskkCourseStatusHtml(lesson) {
  if (!lesson.mark) {
    return `<span class="pill c3-new">${hct("stNew")}</span>`;
  }
  return lesson.done ? `<span class="pill green">${hct("stPass", { pct: lesson.mark.best })}</span>`
    : `<span class="pill red">${hct("stRetry", { pct: lesson.mark.best })}</span>`;
}

// ---------- the drill ----------
// Every item of one part from Set A and Set B, interleaved (A1, B1, A2, ...), each with a stable id.
function hskkCoursePool(levelId, partIndex) {
  const sets = [
    ["A", typeof HSKK_PAPERS !== "undefined" ? HSKK_PAPERS : null],
    ["B", typeof HSKK_PAPERS_B !== "undefined" ? HSKK_PAPERS_B : null],
  ].filter(([, papers]) => papers && papers[levelId]);
  const lists = sets.map(([set, papers]) => {
    const part = papers[levelId].parts[partIndex];
    return part.items.map((item, i) => ({ id: `${levelId}|${part.kind}|${set}|${i}`, item }));
  });
  const pool = [];
  const longest = Math.max(0, ...lists.map((list) => list.length));
  for (let i = 0; i < longest; i += 1) {
    for (const list of lists) {
      if (list[i]) {
        pool.push(list[i]);
      }
    }
  }
  return pool;
}

// The next items of a drill: the ones practised longest ago (never practised first), in pool order.
function hskkCourseDraw(levelId, partIndex, count) {
  const seen = state.hskkSeen && typeof state.hskkSeen === "object" ? state.hskkSeen : {};
  return hskkCoursePool(levelId, partIndex)
    .map((entry, order) => ({ ...entry, order }))
    .sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0) || a.order - b.order)
    .slice(0, count);
}

// Preparation minutes of a drill: this part's share of the level's preparation time; none for a part that is only heard.
function hskkCoursePrep(levelId, kind) {
  if (!HSKK_PREPARED.includes(kind)) {
    return 0;
  }
  const meta = HSKK_META[levelId];
  const prepared = meta.parts.filter(([partKind]) => HSKK_PREPARED.includes(partKind)).reduce((sum, [, items]) => sum + items, 0);
  const own = meta.parts.find(([partKind]) => partKind === kind)[1];
  return Math.max(1, Math.round((meta.prep * own) / prepared));
}

// A paper of one part, worth 100 points, that the speaking mock can run as it is.
function hskkCourseDrillPaper(levelId, number) {
  const base = HSKK_PAPERS[levelId];
  const part = base.parts[number - 1];
  const drawn = hskkCourseDraw(levelId, number - 1, part.items.length);
  const prep = hskkCoursePrep(levelId, part.kind);
  return {
    ...base, drill: part.kind, drillIds: drawn.map((entry) => entry.id), label: hct("drillTag"), prep,
    prepLead: hct("prepLead"), minutes: part.minutes + prep,
    parts: [{ ...part, points: 100, items: drawn.map((entry) => entry.item) }],
  };
}

function hskkCourseStartDrill(levelId, number, opts = {}) {
  return hskkRun(levelId, { ...opts, paper: hskkCourseDrillPaper(levelId, number), route: `#exam/hskk-course/${levelId}/${number}/go` });
}

function hskkCourseStamp(ids, now) {
  state.hskkSeen = state.hskkSeen && typeof state.hskkSeen === "object" ? state.hskkSeen : {};
  for (const id of ids) {
    state.hskkSeen[id] = now;
  }
}

// A full mock counts as practice of its items too, so the next drills start with the other set.
function hskkCourseSeenPaper(levelId, paperSet, paper, now = Date.now()) {
  hskkCourseStamp(paper.parts.flatMap((part) => part.items.map((_item, i) => `${levelId}|${part.kind}|${paperSet}|${i}`)), now);
}

// Stores the mark of a drill (best and last result, number of drills) and when its items were practised.
function hskkCourseNote(levelId, paper, pct, now = Date.now()) {
  state.hskkCourse = state.hskkCourse && typeof state.hskkCourse === "object" ? state.hskkCourse : {};
  state.hskkCourse[levelId] = state.hskkCourse[levelId] && typeof state.hskkCourse[levelId] === "object" ? state.hskkCourse[levelId] : {};
  const old = state.hskkCourse[levelId][paper.drill] || { n: 0, best: 0 };
  state.hskkCourse[levelId][paper.drill] = { n: (old.n || 0) + 1, best: Math.max(old.best || 0, pct), last: pct, at: now };
  hskkCourseStamp(paper.drillIds || [], now);
  return state.hskkCourse[levelId][paper.drill];
}

// The steps of a part, folded, for the review page of the mock and of a drill.
function hskkCourseTipsHtml(levelId, kind) {
  const lesson = hskkCourseLesson(levelId, kind);
  if (!lesson) {
    return "";
  }
  return `<details class="hk-rubric hk-tips"><summary class="small">${hct("tipsTitle")}</summary>
    <p class="small muted tight">${hct("rated")}: ${hskkCourseRich(lesson.rated)}</p>
    ${hskkCourseList(lesson.steps, true)}</details>`;
}

// The result page of a drill.
function hskkCourseResultHtml(levelId, paper, score) {
  const lessons = hskkCourseLessons(levelId);
  const lesson = lessons.find((item) => item.kind === paper.drill);
  const next = lessons[lesson.index + 1];
  const passed = score.total >= HSKK_COURSE_PASS;
  const name = `<span lang="zh-CN">${HSKK_PART_ZH[lesson.n]}</span> · ${ht(lesson.kind)}`;
  return `
    <div class="card center hk-result hkc-result">
      ${typeof mascotSvg === "function" ? mascotSvg(passed ? "cheer" : "encourage", 72) : ""}
      <p class="eyebrow">HSKK ${ht(levelId)} · ${hct("drillTag")}</p>
      <h1>${hct("resultTitle", { name })}</h1>
      <div class="hk-score"><b>${score.total}</b><span>%</span></div>
      <span class="pill ${passed ? "green" : ""}">${passed ? ht("pass") : ht("fail")} · ${ht("passLine")} ${HSKK_COURSE_PASS}%</span>
      <p class="small">${passed ? hct("resultPass", { pct: score.total }) : hct("resultRetry", { pct: score.total, pass: HSKK_COURSE_PASS })}</p>
      <p class="small muted">${ht("resultNote")}</p>
    </div>
    <div class="stack">
      ${passed && next ? `<a class="btn block" id="hkc-next" href="#exam/hskk-course/${levelId}/${next.n}">${hct("nextLesson")} ${icon("arrow", 16)}</a>` : ""}
      ${passed && !next ? `<a class="btn block" id="hkc-mock" href="#exam/hskk-${levelId}">${icon("mic", 18)} ${hct("toMock")}</a>` : ""}
      <a class="btn ghost block" id="hkc-back" href="#exam/hskk-course/${levelId}/${lesson.n}">${hct("backLesson")}</a>
    </div>
    <div class="row hk-result-actions">
      <a class="btn-text" href="#exam/hskk-course/${levelId}" id="hk-back">${hct("back")}</a>
      <button class="btn-text" id="hk-again">${icon("restart", 14)} ${hct("drillAgain")}</button>
    </div>`;
}

// ---------- pages ----------
// A line of lesson text: escaped, with the Chinese inside it tagged (font and screen reader voice).
function hskkCourseRich(line) {
  return esc(line).replace(/[\u4e00-\u9fff][\u4e00-\u9fff，。？！…]*/g, (zh) => `<span lang="zh-CN">${zh}</span>`);
}

function hskkCourseList(lines, ordered = false) {
  const tag = ordered ? "ol" : "ul";
  return `<${tag} class="guide-list small">${lines.map((line) => `<li>${hskkCourseRich(line)}</li>`).join("")}</${tag}>`;
}

function renderHskkCourse(rest) {
  document.body.classList.remove("exam-focus", "hskk-on");
  const [levelArg, numberArg, action] = String(rest || "").split("/").filter(Boolean);
  if (levelArg && !HSKK_LEVELS.includes(levelArg)) {
    location.hash = "#exam/hskk-course";
    return;
  }
  const levelId = levelArg || (HSKK_LEVELS.includes(state.hskkLevel) ? state.hskkLevel
    : hskkLevelFor(typeof examLevels === "function" && examLevels().includes(state.examLevel) ? state.examLevel : state.level));
  const lessons = hskkCourseLessons(levelId);
  if (numberArg) {
    const lesson = lessons[Number(numberArg) - 1];
    if (lesson && action === "go") {
      hskkCourseStartDrill(levelId, lesson.n);
    } else {
      renderHskkLesson(levelId, lessons, lesson);
    }
    return;
  }
  const meta = HSKK_META[levelId];
  const tips = HSKK_TIPS[hskkCourseLang()];
  const done = lessons.filter((lesson) => lesson.done).length;
  const target = lessons.find((lesson) => !lesson.done);
  const testMinutes = meta.parts.reduce((sum, part) => sum + part[2], 0);
  view.innerHTML = `
    <a class="back-link" href="#exam">${icon("back", 16)} ${hct("backExam")}</a>
    <h1>${hct("title")}</h1>
    <p class="muted lead">${hct("lead")}</p>
    <div class="seg" role="radiogroup" aria-label="HSKK">
      ${HSKK_LEVELS.map((id) => `<button class="seg-btn ${id === levelId ? "on" : ""}" role="radio" aria-checked="${id === levelId}" data-hkc-level="${id}">${ht(id)}</button>`).join("")}
    </div>
    <section class="card c3-progress hkc-progress">
      <div class="paper-head"><h2 class="h3" id="hkc-count">${hct("progress", { done, all: lessons.length })}</h2>
        <span class="pill">${ht("forHsk")} ${meta.hsk}</span></div>
      ${target ? `<a class="btn block" id="hkc-continue" href="#exam/hskk-course/${levelId}/${target.n}">${hct("continueWith", { name: `${ht("part")} ${target.n} · ${ht(target.kind)}` })}</a>`
        : `<p class="small">${hct("allDone")}</p><a class="btn block" id="hkc-continue" href="#exam/hskk-${levelId}">${icon("mic", 18)} ${hct("toMock")}</a>`}
    </section>
    <section class="card c3-section hkc-lessons">
      <h2 class="h3">${hct("lessons")}</h2>
      ${lessons.map((lesson) => `<a class="c3-row" href="#exam/hskk-course/${levelId}/${lesson.n}" data-hkc-lesson="${lesson.kind}">
        <span class="c3-num">${lesson.n}</span>
        <span class="c3-name"><b lang="zh-CN">${HSKK_PART_ZH[lesson.n]}</b> <span>${ht(lesson.kind)}</span>
          <span class="small muted block">${lesson.items} ${ht("items")} · ${lesson.minutes} ${ht("min")}</span></span>
        ${hskkCourseStatusHtml(lesson)}</a>`).join("")}
    </section>
    <section class="card hkc-numbers">
      <h2 class="h3">${hct("numbers")}</h2>
      <table class="paper-table">
        <thead><tr><th>${ht("part")}</th><th class="num">${ht("items")}</th><th class="num">${ht("min")}</th><th class="num">${hct("colPoints")}</th></tr></thead>
        <tbody>${lessons.map((lesson) => `<tr><td><span lang="zh-CN">${HSKK_PART_ZH[lesson.n]}</span> · ${ht(lesson.kind)}</td><td class="num">${lesson.items}</td><td class="num">${lesson.minutes}</td><td class="num">${lesson.points ?? ""}</td></tr>`).join("")}
          <tr><td>${ht("prep")}</td><td class="num"></td><td class="num">${meta.prep}</td><td class="num"></td></tr></tbody>
        <tfoot><tr><td>${ht("total")}</td><td class="num">${meta.items}</td><td class="num">${testMinutes + meta.prep}</td><td class="num">100</td></tr></tfoot>
      </table>
      <p class="small muted tight">${hct("numbersNote", { items: meta.items, minutes: testMinutes + meta.prep, prep: meta.prep })}</p>
    </section>
    <section class="card c3-method hkc-prep">
      <h2 class="h3">${hct("prepPlan", { n: meta.prep })}</h2>
      ${hskkCourseList(tips.prep[levelId], true)}
    </section>
    <section class="card c3-method hkc-rules">
      <h2 class="h3">${hct("rules")}</h2>
      ${hskkCourseList(tips.rules, true)}
    </section>
    <section class="card c3-method hkc-day">
      <h2 class="h3">${hct("day")}</h2>
      ${hskkCourseList(tips.day)}
    </section>
    <section class="card c3-method hkc-loop">
      <h2 class="h3">${hct("loop")}</h2>
      ${hskkCourseList(tips.loop)}
    </section>
    <p class="small muted hkc-limits">${hct("limits")}</p>
    <a class="btn ghost block" id="hkc-mock" href="#exam/hskk-${levelId}">${icon("mic", 18)} ${hct("toMock")}</a>`;
  bind("[data-hkc-level]", (el) => {
    state.hskkLevel = el.dataset.hkcLevel;
    saveState();
    if (location.hash === "#exam/hskk-course") {
      renderHskkCourse("");
    } else {
      location.hash = `#exam/hskk-course/${el.dataset.hkcLevel}`;
    }
  });
}

// One line of Chinese with its pinyin above and its meaning below.
function hskkCourseLineHtml(zh, py, meaning) {
  return `<p class="hk-rev-text">${py ? `<span class="ex-py">${esc(py)}</span>` : ""}<span lang="zh-CN">${esc(zh)}</span>${meaning ? `<span class="muted small">${hskkCourseRich(meaning)}</span>` : ""}</p>`;
}

// The worked example: the first Set A item of the part, shown as the test shows it, with the answer folded.
function hskkCourseExampleHtml(levelId, lesson) {
  const lang = hskkCourseLang();
  const it = HSKK_PAPERS[levelId].parts[lesson.index].items[0];
  const kind = lesson.kind;
  const heard = ["repeat", "answer", "retell"].includes(kind);
  const play = (what, label) => `<button class="btn ghost small" type="button" data-hkc-play="${what}">${icon("sound", 16)} ${label}</button>`;
  const pinyin = levelId === "beginner" ? it.py : "";
  const shown = kind === "picture" ? `<div class="hk-scene" role="img" aria-label="${esc(it[lang])}">${it.pics.map((pic) => pictureSvg(pic, 52)).join("")}</div>${hskkCourseLineHtml(it.zh, pinyin, "")}`
    : kind === "read" ? `<p class="hk-passage" lang="zh-CN">${esc(it.zh)}</p>`
      : kind === "open" ? hskkCourseLineHtml(it.zh, pinyin, "") : "";
  const answer = heard
    ? `<p class="small muted tight">${hct("transcript")}</p>${hskkCourseLineHtml(it.zh, it.py, it[lang])}
       ${it.model ? `<p class="small muted tight">${hct("modelAnswer")}</p>${hskkCourseLineHtml(it.model, it.model_py, "")}` : ""}`
    : kind === "read"
      ? `<p class="small muted tight">${hct("pinyin")}</p><p class="small hkc-py">${esc(it.py)}</p>
         <p class="small"><span class="muted">${hct("meaning")}:</span> ${esc(it[lang])}</p>${play("q", hct("listenModel"))}`
      : `<p class="small"><span class="muted">${hct("meaning")}:</span> ${esc(it[lang])}</p>
         <p class="small muted tight">${hct("modelAnswer")}</p>${hskkCourseLineHtml(it.model, it.model_py, "")}${play("model", hct("listenModel"))}`;
  return `<div class="c3-example hkc-example">
    ${heard ? play("q", hct("listen")) : ""}
    ${shown}
    <details class="c3-answer">
      <summary>${hct("showAnswer")}</summary>
      ${answer}
    </details>
  </div>`;
}

function renderHskkLesson(levelId, lessons, lesson) {
  if (!lesson) {
    view.innerHTML = `<a class="back-link" href="#exam/hskk-course/${levelId}">${icon("back", 16)} ${hct("back")}</a><h1>${hct("title")}</h1><div class="card"><p>${hct("notFound")}</p></div>`;
    return;
  }
  const lessonText = lesson.text;
  const prev = lessons[lesson.index - 1];
  const next = lessons[lesson.index + 1];
  const prep = hskkCoursePrep(levelId, lesson.kind);
  const lang = hskkCourseLang();
  const itemsWord = lesson.items === 1 && lang === "en" ? "item" : ht("items");
  const phraseTitle = lesson.kind === "read" ? "s2Read" : lesson.kind === "repeat" ? "s2Repeat" : "s2";
  view.innerHTML = `
    <a class="back-link" href="#exam/hskk-course/${levelId}">${icon("back", 16)} ${hct("back")}</a>
    <p class="small muted tight">${hct("lessonOf", { level: ht(levelId), n: lesson.n, all: lessons.length })}</p>
    <h1><span lang="zh-CN">${HSKK_PART_ZH[lesson.n]}</span>: ${ht(lesson.kind)}</h1>
    <p class="small muted">${hct("range", { n: lesson.items, items: itemsWord, min: lesson.minutes, points: lesson.points })} ${hskkCourseStatusHtml(lesson)}</p>
    <section class="card c3-method hkc-method">
      <h2 class="h3">${hct("s1")}</h2>
      <p class="small"><b>${hct("what")}.</b> ${hskkCourseRich(lessonText.what)}</p>
      <p class="small"><b>${hct("rated")}.</b> ${hskkCourseRich(lessonText.rated)}</p>
      <p class="small tight"><b>${hct("steps")}</b></p>${hskkCourseList(lessonText.steps, true)}
      <p class="small tight"><b>${hct("traps")}</b></p>${hskkCourseList(lessonText.traps)}
      <p class="small"><b>${hct("pace")}.</b> ${hskkCourseRich(lessonText.pace)}</p>
      <p class="small"><b>${hct("home")}.</b> ${hskkCourseRich(lessonText.home)}</p>
    </section>
    <section class="card hkc-phrases">
      <h2 class="h3">${hct(phraseTitle)}</h2>
      <p class="small muted tight">${hct(`${phraseTitle}Sub`)}</p>
      <ul class="hkc-phrase-list">${lesson.phrases.map((phrase) => `<li>${hskkCourseLineHtml(phrase.zh, phrase.py, phrase[lang])}</li>`).join("")}</ul>
    </section>
    <section class="card c3-examples hkc-examples">
      <h2 class="h3">${hct("s3")}</h2>
      <p class="small muted tight">${hct("s3Sub")}</p>
      ${hskkCourseExampleHtml(levelId, lesson)}
    </section>
    <section class="card c3-drill hkc-drill">
      <h2 class="h3">${hct("s4")}</h2>
      <p class="small">${hct("drillSub", { n: lesson.items, items: itemsWord, pass: HSKK_COURSE_PASS })} ${prep ? hct("drillPrep", { n: prep }) : hct("drillNoPrep")}</p>
      ${lesson.mark ? `<p class="small muted tight" id="hkc-mark">${hct("lastBest", { last: lesson.mark.last, best: lesson.mark.best, n: lesson.mark.n })}</p>` : ""}
      <a class="btn block" id="hkc-start" href="#exam/hskk-course/${levelId}/${lesson.n}/go">${icon("mic", 18)} ${hct(lesson.mark ? "again" : "start")}</a>
    </section>
    <div class="row between c3-nav">
      ${prev ? `<a class="btn ghost small" href="#exam/hskk-course/${levelId}/${prev.n}">${icon("back", 16)} ${hct("prev")}</a>` : "<span></span>"}
      ${next ? `<a class="btn ghost small" href="#exam/hskk-course/${levelId}/${next.n}">${hct("next")} ${icon("arrow", 16)}</a>` : "<span></span>"}
    </div>`;
  const example = HSKK_PAPERS[levelId].parts[lesson.index].items[0];
  bind("[data-hkc-play]", (el) => {
    stopAudio();
    examPlayToken += 1;
    speakExamLines([el.dataset.hkcPlay === "model" ? example.model : example.zh], HSKK_VOICE_LEVEL[levelId], examPlayToken, () => {});
  });
  window.scrollTo(0, 0);
}
