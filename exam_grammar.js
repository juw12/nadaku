// Nadaku grammar practice for HSK 6 (3.0) (#exam/grammar): the 50 grammar points of the syllabus, each as a short
// lesson (the point, what it means, two example sentences) with fill-in questions: one written for the point and
// one made from each example, so a point is asked in a different way each round.
// The list of points is the syllabus's. The explanations, the example sentences and the questions are Nadaku's own
// (written with AI, not taken from the syllabus or from any other app).
// Loaded on demand by exam_ui.js after exam_syllabus.js, whose HSK 6 list it reads.

const GRAM_BLANK = "＿＿";
const GRAM_RIGHT = 1;
const GRAM_WRONG = 2;
const GRAM_ROUND = 10;

// One row per point, in the order of SYLLABUS_LISTS["6"].grammar.
// ex: two examples [chinese, english, indonesian]. why: why the answer of the first question is right [english, indonesian].
// qs: the questions [sentence with ＿＿, [right answer, three wrong ones], (the example the sentence comes from)];
// an answer for two blanks is written "A…B".
const GRAMMAR6 = [
  {"ex":[["他在这次比赛中超水平发挥，拿到了冠军。","He performed above his usual level in this competition and won the championship.","Dia tampil di atas kemampuan biasanya dalam pertandingan ini dan menjadi juara."],["这是一座多功能体育馆，可以打球，也可以开演唱会。","This is a multi-purpose gymnasium: you can play ball games or hold concerts in it.","Ini gedung olahraga serbaguna: bisa untuk bermain bola, bisa juga untuk konser."]],"qs":[["这种饮料一点儿糖都不加，是＿＿糖饮料。",["无","超","多","反"]],["他在这次比赛中＿＿水平发挥，拿到了冠军。",["超","无","多","反"],0],["这是一座＿＿功能体育馆，可以打球，也可以开演唱会。",["多","无","超","反"],1]],"why":["无 means 'without': 无糖 is sugar-free. 超 is 'above', 多 is 'many', 反 is 'against'.","无 berarti 'tanpa': 无糖 = tanpa gula. 超 berarti 'melebihi', 多 'banyak', 反 'melawan'."]},
  {"ex":[["工厂实现了自动化，工人比以前少了一半。","The factory has been automated, and it has half as many workers as before.","Pabrik itu sudah diotomatisasi, dan pekerjanya tinggal separuh dari sebelumnya."],["这种药有一定的危险性，必须按医生说的吃。","This medicine carries a certain risk; you must take it as the doctor says.","Obat ini punya risiko tertentu; harus diminum sesuai kata dokter."]],"qs":[["这个例子很有代表＿＿，值得我们认真研究。",["性","化","式","型"]],["工厂实现了自动＿＿，工人比以前少了一半。",["化","性","式","型"],0],["这种药有一定的危险＿＿，必须按医生说的吃。",["性","化","式","型"],1]],"why":["性 turns a word into the name of a quality: 代表性 is 'being representative'. 有 + …性 is the usual frame.","性 mengubah kata menjadi nama suatu sifat: 代表性 = sifat mewakili. Polanya 有 + …性."]},
  {"ex":[["人家都下班了，你怎么还不走？","Everyone else has finished work. Why are you still here?","Orang lain sudah pulang kerja semua. Kenapa kamu belum pergi?"],["你快把伞还给小王吧，人家明天要用。","Give the umbrella back to Xiao Wang soon; he needs it tomorrow.","Cepat kembalikan payung itu ke Xiao Wang; dia perlu besok."]],"qs":[["这本词典是小李的，用完了要还给＿＿。",["人家","咱们","自己","各自"]],["＿＿都下班了，你怎么还不走？",["人家","咱们","自己","各自"],0],["你快把伞还给小王吧，＿＿明天要用。",["人家","咱们","自己","各自"],1]],"why":["人家 points back to a person both speakers know, here Xiao Li. The dictionary is his, so it cannot go back to 'us' or 'oneself'.","人家 menunjuk orang yang sama-sama dikenal, di sini Xiao Li. Kamusnya milik dia, jadi tidak mungkin dikembalikan ke 'kita' atau 'diri sendiri'."]},
  {"ex":[["她在市场买了一串葡萄。","She bought a bunch of grapes at the market.","Dia membeli seuntai anggur di pasar."],["房间里只有一扇窗户，光线不太好。","The room has only one window, so the light is not very good.","Kamar itu hanya punya satu jendela, jadi cahayanya kurang."]],"qs":[["桌子上放着一＿＿钥匙。",["串","滴","扇","枝"]],["她在市场买了一＿＿葡萄。",["串","滴","扇","枝"],0],["房间里只有一＿＿窗户，光线不太好。",["扇","串","滴","枝"],1]],"why":["串 counts things strung together: keys, grapes. 滴 is for drops, 扇 for doors and windows, 枝 for flowers with a stem and for pens.","串 untuk benda yang terangkai: kunci, anggur. 滴 untuk tetes, 扇 untuk pintu dan jendela, 枝 untuk bunga bertangkai dan pena."]},
  {"ex":[["经过一番努力，他终于通过了考试。","After a good deal of effort, he finally passed the exam.","Setelah berusaha keras, dia akhirnya lulus ujian."],["老师把他好好表扬了一番。","The teacher gave him a good round of praise.","Guru memujinya panjang lebar."]],"qs":[["双方经过几＿＿讨论，才达成了一致。",["番","串","滴","扇"]],["经过一＿＿努力，他终于通过了考试。",["番","串","滴","扇"],0],["老师把他好好表扬了一＿＿。",["番","串","滴","扇"],1]],"why":["番 counts rounds of an action that takes time and effort (讨论, 努力, 解释), after 一 or 几. The other three count objects.","番 menghitung putaran tindakan yang makan waktu dan tenaga (讨论, 努力, 解释), setelah 一 atau 几. Tiga lainnya menghitung benda."]},
  {"ex":[["今天的天气异常寒冷，出门要多穿衣服。","It is unusually cold today; put on more clothes when you go out.","Hari ini dingin luar biasa; pakai baju lebih tebal kalau keluar."],["这个办法较为简单，大家都能学会。","This method is comparatively simple; everyone can learn it.","Cara ini relatif sederhana; semua orang bisa mempelajarinya."]],"qs":[["这家店的面条＿＿好吃，你一定要尝尝。",["特","未必","一再","不禁"]],["今天的天气＿＿寒冷，出门要多穿衣服。",["异常","一再","不禁","一同"],0],["这个办法＿＿简单，大家都能学会。",["较为","一再","不禁","一同"],1]],"why":["特 is the spoken 'really, especially' before an adjective. 未必 (not necessarily) would not fit 'you must try them'.","特 = 'sangat, banget' (lisan) di depan kata sifat. 未必 (belum tentu) tidak cocok dengan 'kamu harus coba'."]},
  {"ex":[["别净说别人，你自己也有责任。","Don't talk only about other people; you are responsible too.","Jangan cuma membicarakan orang lain; kamu sendiri juga bertanggung jawab."],["参加这次活动的大都是年轻人。","Those who took part in this event were mostly young people.","Yang ikut kegiatan ini sebagian besar anak muda."]],"qs":[["毕业以后，他们俩＿＿去了上海工作。",["一同","大都","净","未必"]],["别＿＿说别人，你自己也有责任。",["净","一同","大都","未必"],0],["参加这次活动的＿＿是年轻人。",["大都","一同","一再","赶忙"],1]],"why":["一同 means 'together'. 大都 (mostly) needs a large group, not two people; 净 means 'nothing but'.","一同 = 'bersama-sama'. 大都 (sebagian besar) perlu kelompok besar, bukan dua orang; 净 = 'melulu'."]},
  {"ex":[["我一时想不起来他的名字。","For the moment I cannot recall his name.","Untuk sesaat saya tidak ingat namanya."],["他一向很准时，今天迟到一定有原因。","He has always been punctual; there must be a reason he is late today.","Dia selama ini selalu tepat waktu; pasti ada sebabnya dia terlambat hari ini."]],"qs":[["十年过去了，这条街＿＿是老样子。",["依旧","一时","不时","赶忙"]],["我＿＿想不起来他的名字。",["一时","赶忙","再三","一同"],0],["他＿＿很准时，今天迟到一定有原因。",["一向","一时","不时","赶忙"],1]],"why":["依旧 (like 仍旧) means 'still as before'. 一时 is 'for the moment', 不时 is 'now and then'.","依旧 (seperti 仍旧) = 'masih seperti dulu'. 一时 = 'untuk sesaat', 不时 = 'sesekali'."]},
  {"ex":[["老师一再提醒我们考试时要带身份证。","The teacher reminded us again and again to bring our ID to the exam.","Guru berulang kali mengingatkan kami untuk membawa kartu identitas saat ujian."],["他考虑再三，还是决定留在这家公司。","He thought it over again and again and still decided to stay at this company.","Dia menimbang berkali-kali dan tetap memutuskan bertahan di perusahaan ini."]],"qs":[["出门前，妈妈＿＿嘱咐他路上要小心。",["再三","未必","恰好","较为"]],["老师＿＿提醒我们考试时要带身份证。",["一再","较为","一同","异常"],0],["他考虑＿＿，还是决定留在这家公司。",["再三","一再","较为","未必"],1]],"why":["再三 means 'over and over' and goes with verbs of telling and thinking (嘱咐, 提醒, 考虑). It can also follow the verb: 考虑再三.","再三 = 'berkali-kali', dipakai dengan kata kerja berpesan dan berpikir (嘱咐, 提醒, 考虑). Bisa juga di belakang kata kerja: 考虑再三."]},
  {"ex":[["听到这个消息，她不禁哭了起来。","Hearing the news, she could not help crying.","Mendengar kabar itu, dia tak tahan lalu menangis."],["这是我特地为你做的菜，快尝尝。","I made this dish specially for you; have a taste.","Masakan ini saya buat khusus untukmu; ayo cicipi."]],"qs":[["看见老人上车，他＿＿站起来让座。",["赶忙","未必","较为","大都"]],["听到这个消息，她＿＿哭了起来。",["不禁","特地","未必","较为"],0],["这是我＿＿为你做的菜，快尝尝。",["特地","不禁","未必","较为"],1]],"why":["赶忙 means 'at once, hurriedly'. 不禁 is for a feeling you cannot hold back, 特地 and 特意 are 'specially', 偷偷 is 'secretly'.","赶忙 = 'buru-buru, segera'. 不禁 untuk perasaan yang tak tertahan, 特地 dan 特意 = 'khusus', 偷偷 = 'diam-diam'."]},
  {"ex":[["贵的东西未必好，便宜的也未必差。","Expensive things are not necessarily good, and cheap ones are not necessarily bad.","Barang mahal belum tentu bagus, yang murah juga belum tentu jelek."],["他说的话未必都是真的。","What he says is not necessarily all true.","Yang dia katakan belum tentu semuanya benar."]],"qs":[["你觉得容易的事，别人＿＿觉得容易。",["未必","不禁","再三","特地"]],["他说的话＿＿都是真的。",["未必","不禁","再三","特地"],1]],"why":["未必 is a soft 'not necessarily' (不一定, more written). It goes before the verb or adjective.","未必 = 'belum tentu' yang halus (不一定, lebih tertulis). Letaknya di depan kata kerja atau kata sifat."]},
  {"ex":[["你明明知道答案，为什么不说？","You obviously know the answer. Why don't you say it?","Kamu jelas-jelas tahu jawabannya. Kenapa tidak bilang?"],["等了两个小时，公共汽车总算来了。","After a two-hour wait, the bus came at long last.","Setelah menunggu dua jam, busnya akhirnya datang juga."]],"qs":[["既然修不好，＿＿买一个新的吧。",["干脆","明明","总算","不禁"]],["你＿＿知道答案，为什么不说？",["明明","干脆","总算","不禁"],0],["等了两个小时，公共汽车＿＿来了。",["总算","干脆","明明","不禁"],1]],"why":["干脆 means 'just, simply' for a quick, clean decision. 明明 needs a contrast after it; 总算 is for something that came after a long wait.","干脆 = 'sekalian saja' untuk keputusan cepat dan tegas. 明明 perlu pertentangan sesudahnya; 总算 untuk hal yang datang setelah lama ditunggu."]},
  {"ex":[["这家公司成立于2005年。","This company was founded in 2005.","Perusahaan ini didirikan pada tahun 2005."],["他毕业于北京大学。","He graduated from Peking University.","Dia lulus dari Universitas Peking."]],"qs":[["会议将＿＿下周一上午举行。",["于","至于","除","所"]],["这家公司成立＿＿2005年。",["于","至于","除","所"],0],["他毕业＿＿北京大学。",["于","至于","除","所"],1]],"why":["于 is the written 'at, in, on' for a time or place. Before the verb (于下周一举行) or after it (成立于2005年).","于 = 'di, pada' bentuk tulisan untuk waktu atau tempat. Di depan kata kerja (于下周一举行) atau di belakangnya (成立于2005年)."]},
  {"ex":[["我只知道他去了国外，至于去了哪个国家，我就不清楚了。","I only know that he went abroad; as for which country, I have no idea.","Saya hanya tahu dia pergi ke luar negeri; mengenai negara mana, saya tidak tahu."],["这件事就这样决定了，至于费用，我们以后再谈。","That settles the matter; as for the cost, we will talk about it later.","Urusan ini diputuskan begitu saja; mengenai biayanya, kita bicarakan nanti."]],"qs":[["计划已经定了，＿＿什么时候开始，还要等通知。",["至于","于","因","以便"]],["我只知道他去了国外，＿＿去了哪个国家，我就不清楚了。",["至于","于","因","以便"],0],["这件事就这样决定了，＿＿费用，我们以后再谈。",["至于","于","因","以便"],1]],"why":["至于 opens a new, related topic: 'as for …'. 于 gives a time or place, 因 gives a cause.","至于 membuka topik baru yang berkaitan: 'mengenai …'. 于 menyatakan waktu atau tempat, 因 menyatakan sebab."]},
  {"ex":[["比赛因下雨推迟到明天。","The match was put off until tomorrow because of the rain.","Pertandingan ditunda sampai besok karena hujan."],["他因病请了三天假。","He took three days off because of illness.","Dia izin tiga hari karena sakit."]],"qs":[["航班＿＿天气原因取消了。",["因","于","除","至于"]],["比赛＿＿下雨推迟到明天。",["因","于","除","至于"],0],["他＿＿病请了三天假。",["因","于","除","至于"],1]],"why":["因 is the written 'because of' before a noun or short phrase: 因病, 因天气原因.","因 = 'karena' bentuk tulisan di depan kata benda atau frasa pendek: 因病, 因天气原因."]},
  {"ex":[["除周末外，图书馆每天都开放。","Except for weekends, the library is open every day.","Kecuali akhir pekan, perpustakaan buka setiap hari."],["除他以外，全班同学都参加了比赛。","Apart from him, the whole class took part in the competition.","Selain dia, seluruh kelas ikut lomba."]],"qs":[["＿＿特殊情况外，任何人不得请假。",["除","因","于","凡是"]],["＿＿周末外，图书馆每天都开放。",["除","因","于","凡是"],0],["＿＿他以外，全班同学都参加了比赛。",["除","因","于","凡是"],1]],"why":["除 … 外 is the written form of 除了 … 以外: 'except for'.","除 … 外 adalah bentuk tulisan dari 除了 … 以外: 'kecuali'."]},
  {"ex":[["我本来想早点儿到，不料路上堵车了。","I meant to arrive early, but unexpectedly there was a traffic jam.","Tadinya saya mau datang lebih awal, tak disangka jalanan macet."],["大家都以为他会赢，不料他第一轮就输了。","Everyone thought he would win, but to their surprise he lost in the first round.","Semua mengira dia akan menang, tak disangka dia kalah di babak pertama."]],"qs":[["早上还是晴天，＿＿下午下起了大雨。",["不料","以便","除非","至于"]],["我本来想早点儿到，＿＿路上堵车了。",["不料","以便","除非","至于"],0],["大家都以为他会赢，＿＿他第一轮就输了。",["不料","以便","除非","至于"],1]],"why":["不料 starts the second clause with something nobody expected. 以便 gives a purpose, 除非 a condition.","不料 membuka klausa kedua dengan hal yang tidak diduga. 以便 menyatakan tujuan, 除非 syarat."]},
  {"ex":[["这就是我所了解的全部情况。","This is everything I know about the situation.","Inilah semua keadaan yang saya ketahui."],["他所说的话，我一句也不相信。","I do not believe a single word of what he said.","Apa yang dia katakan, satu kalimat pun saya tidak percaya."]],"qs":[["大家＿＿关心的问题，经理都回答了。",["所","于","把","番"]],["这就是我＿＿了解的全部情况。",["所","于","把","番"],0],["他＿＿说的话，我一句也不相信。",["所","于","把","番"],1]],"why":["所 + verb + 的 + noun: 'the … that someone (verb)s'. It is written style; the sentence still works without 所.","所 + kata kerja + 的 + kata benda: '… yang di-(kata kerja)'. Gaya tulisan; kalimatnya tetap benar tanpa 所."]},
  {"ex":[["下雨啦，快把衣服收进来！","It's raining! Quick, bring the clothes in!","Hujan nih! Cepat angkat jemurannya!"],["有话就直说嘛，不用不好意思。","If you have something to say, just say it; no need to be shy.","Kalau ada yang mau dikatakan, bilang saja dong; tidak usah sungkan."]],"qs":[["这件事很简单＿＿，你怎么还不明白？",["嘛","吗","为止","也好"]],["下雨＿＿，快把衣服收进来！",["啦","吗","所","也好"],0],["有话就直说＿＿，不用不好意思。",["嘛","吗","的话","所"],1]],"why":["嘛 says 'this is obvious'. 吗 would make it a question, which does not fit the second half.","嘛 menyatakan 'ini kan sudah jelas'. 吗 menjadikannya pertanyaan, tidak cocok dengan bagian kedua."]},
  {"ex":[["你来也好，不来也好，会议都照常举行。","Whether you come or not, the meeting will be held as usual.","Entah kamu datang atau tidak, rapat tetap diadakan seperti biasa."],["让他自己试一试也好，失败了才会记住。","It is just as well to let him try by himself; he will only remember after failing.","Biarkan dia mencoba sendiri juga baik; setelah gagal baru dia ingat."]],"qs":[["学习＿＿，工作＿＿，都需要认真的态度。",["也好…也好","归…归","为止…为止","透了…透了"]],["你来＿＿，不来＿＿，会议都照常举行。",["也好…也好","归…归","为止…为止","透了…透了"],0],["让他自己试一试＿＿，失败了才会记住。",["也好","为止","透了","头上"],1]],"why":["A 也好，B 也好，都 … : 'whether A or B, …'. The result is the same in both cases.","A 也好，B 也好，都 … : 'entah A atau B, …'. Hasilnya sama untuk keduanya."]},
  {"ex":[["他一进商店就问这问那，什么都想知道。","As soon as he enters a shop he asks about this and that; he wants to know everything.","Begitu masuk toko dia tanya ini tanya itu; semuanya ingin dia tahu."],["孩子怕这怕那，不敢一个人睡觉。","The child is afraid of this and that and does not dare to sleep alone.","Anak itu takut ini takut itu, tidak berani tidur sendiri."]],"qs":[["她总是嫌这嫌＿＿，对什么都不满意。",["那","这","右","晚"]],["他一进商店就问这问＿＿，什么都想知道。",["那","这","右","晚"],0],["孩子怕这怕＿＿，不敢一个人睡觉。",["那","这","右","晚"],1]],"why":["Verb + 这 + the same verb + 那: doing it to many things, one after another, often too much.","Kata kerja + 这 + kata kerja yang sama + 那: melakukannya pada banyak hal, satu demi satu, sering berlebihan."]},
  {"ex":[["我左思右想，还是不知道该怎么办。","I turned it over and over in my mind and still do not know what to do.","Saya pikir bolak-balik, tetap tidak tahu harus bagaimana."],["他站在路口左顾右盼，好像在等什么人。","He stood at the crossing looking left and right, as if waiting for someone.","Dia berdiri di persimpangan menoleh ke kiri dan kanan, seperti menunggu seseorang."]],"qs":[["搬家那天，左邻＿＿舍都来帮忙。",["右","西","那","晚"]],["我左思＿＿想，还是不知道该怎么办。",["右","西","那","晚"],0],["他站在路口左顾＿＿盼，好像在等什么人。",["右","西","那","晚"],1]],"why":["左 A 右 B with two words of similar meaning: 'on all sides' or 'again and again'. 左邻右舍 = the neighbours.","左 A 右 B dengan dua kata yang mirip artinya: 'di segala sisi' atau 'berulang-ulang'. 左邻右舍 = para tetangga."]},
  {"ex":[["我好不容易才买到这张票。","I had a very hard time getting this ticket.","Susah payah baru saya dapat tiket ini."],["他好容易才找到那家小店，结果店已经关门了。","He found that little shop with great difficulty, only to see it had already closed.","Susah payah dia menemukan toko kecil itu, ternyata tokonya sudah tutup."]],"qs":[["我＿＿才把孩子哄睡着，你别吵醒他。",["好不容易","未必","不料","干脆"]],["我＿＿才买到这张票。",["好不容易","未必","不料","干脆"],0],["他＿＿才找到那家小店，结果店已经关门了。",["好容易","未必","不料","干脆"],1]],"why":["好不容易 and 好容易 mean the same before 才: 'only with great difficulty'.","好不容易 dan 好容易 sama artinya di depan 才: 'dengan susah payah baru …'."]},
  {"ex":[["“坐地铁比开车快多了。”“那倒也是，现在路上太堵了。”","\"The underground is much faster than driving.\" \"That's true, the roads are too jammed now.\"","\"Naik kereta bawah tanah jauh lebih cepat daripada menyetir.\" \"Benar juga, sekarang jalanan terlalu macet.\""],["“他刚来，不能要求太高。”“那倒是。”","\"He has only just arrived; we can't ask too much of him.\" \"That's true.\"","\"Dia baru datang, tidak bisa dituntut terlalu tinggi.\" \"Benar juga.\""]],"qs":[["“虽然贵一点儿，可是质量好啊。”“＿＿，便宜的用不了多久。”",["那倒也是","算了","不料","好容易"]],["“坐地铁比开车快多了。”“＿＿，现在路上太堵了。”",["那倒也是","算了","不料","好容易"],0],["“他刚来，不能要求太高。”“＿＿。”",["那倒是","不料","好容易","以便"],1]],"why":["那倒（也）是 accepts the other person's point after a second thought: 'that's true, actually'.","那倒（也）是 menerima pendapat lawan bicara setelah dipikir lagi: 'benar juga, ya'."]},
  {"ex":[["他不想去就算了，我们自己去吧。","If he doesn't want to go, forget it; let's go by ourselves.","Kalau dia tidak mau pergi ya sudah, kita pergi sendiri saja."],["算了，别跟他吵了，没有用的。","Forget it, stop arguing with him; it's no use.","Sudahlah, jangan bertengkar dengannya; tidak ada gunanya."]],"qs":[["这么点儿小事，＿＿，别再提了。",["算了","那倒是","不料","以便"]],["他不想去就＿＿，我们自己去吧。",["算了","那倒是","不料","以便"],0],["＿＿，别跟他吵了，没有用的。",["算了","不料","以便","为止"],1]],"why":["算了 drops a matter: 'forget it, let it go'.","算了 menyudahi suatu urusan: 'sudahlah, biarkan saja'."]},
  {"ex":[["得了，别说了，我都知道了。","All right, that's enough, say no more; I know it all.","Sudah, jangan bicara lagi; saya sudah tahu semuanya."],["你就别客气了，收下得了。","Don't stand on ceremony; just take it and be done with it.","Jangan sungkan; terima saja, beres."]],"qs":[["＿＿吧，你昨天也是这么说的，我才不信呢。",["得了","至于","以便","凡是"]],["＿＿，别说了，我都知道了。",["得了","至于","以便","凡是"],0],["你就别客气了，收下＿＿。",["得了","至于","以便","凡是"],1]],"why":["得了（吧） stops the other person: 'enough, come off it'. At the end of a sentence it means 'just … and that is that'.","得了（吧） menghentikan lawan bicara: 'sudah, ah'. Di akhir kalimat artinya '… saja, beres'."]},
  {"ex":[["大家你一言，我一语，讨论得很热烈。","Everyone chipped in, one remark after another, and the discussion was lively.","Semua saling menimpali, satu kalimat demi satu kalimat, diskusinya ramai."],["他们你一杯，我一杯，很快就喝完了一瓶酒。","A glass for you, a glass for me: they soon finished a bottle.","Kamu segelas, aku segelas: sebentar saja mereka menghabiskan sebotol."]],"qs":[["孩子们你一句，我＿＿，说个不停。",["一句","一番","一时","一向"]],["他们你一杯，我＿＿，很快就喝完了一瓶酒。",["一杯","一句","一番","一时"],1]],"why":["A 一 + measure word，B 一 + the same kind of measure word: several people or things taking turns.","A 一 + kata bantu bilangan，B 一 + kata bantu bilangan sejenis: beberapa orang atau benda bergantian."]},
  {"ex":[["他的东西东一件，西一件，扔得满屋子都是。","His things lie one here, one there, thrown all over the room.","Barang-barangnya satu di sini, satu di sana, berserakan di seluruh kamar."],["他说话东一句，西一句，谁也听不明白。","He talks in a rambling way, a sentence about this and a sentence about that; nobody can follow.","Dia bicara ngalor-ngidul, sekalimat ke sini sekalimat ke sana; tak ada yang mengerti."]],"qs":[["地上的书＿＿一本，＿＿一本，没人收拾。",["东…西","早…晚","不…不","归…归"]],["他的东西＿＿一件，＿＿一件，扔得满屋子都是。",["东…西","早…晚","不…不","归…归"],0],["他说话＿＿一句，＿＿一句，谁也听不明白。",["东…西","早…晚","不…不","归…归"],1]],"why":["东一 + measure word，西一 + measure word: scattered, without order.","东一 + kata bantu bilangan，西一 + kata bantu bilangan: berserakan, tidak teratur."]},
  {"ex":[["到目前为止，我们还没有收到他的回信。","Up to now, we have not received his reply.","Sampai saat ini, kami belum menerima balasannya."],["报名到本月底为止。","Registration closes at the end of this month.","Pendaftaran sampai akhir bulan ini."]],"qs":[["到昨天＿＿，已经有三百人报名了。",["为止","以便","所","也好"]],["到目前＿＿，我们还没有收到他的回信。",["为止","以便","所","也好"],0],["报名到本月底＿＿。",["为止","以便","所","也好"],1]],"why":["到 + time or point + 为止: 'up to, until'. It marks where something stops.","到 + waktu atau titik + 为止: 'sampai'. Menandai batas akhir sesuatu."]},
  {"ex":[["他骗人竟然骗到我头上来了。","His cheating has gone so far that he is now cheating me.","Dia menipu orang, sampai-sampai saya pun dia tipu."],["你怎么欺负到自己朋友头上来了？","How could you go as far as bullying your own friend?","Kok kamu sampai menindas temanmu sendiri?"]],"qs":[["这个人胆子真大，偷东西偷到警察＿＿来了。",["头上","为止","以便","透了"]],["他骗人竟然骗到我＿＿来了。",["头上","为止","以便","透了"],0],["你怎么欺负到自己朋友＿＿来了？",["头上","为止","以便","透了"],1]],"why":["Verb + 到 + person + 头上来了: the action has reached someone it should never reach. The speaker is angry or surprised.","Kata kerja + 到 + orang + 头上来了: tindakan itu sampai mengenai orang yang tidak semestinya. Pembicara marah atau heran."]},
  {"ex":[["不问不知道，一问才发现大家都没听懂。","I had no idea until I asked; then I found that nobody had understood.","Kalau tidak tanya tidak tahu; begitu tanya baru ketahuan semua tidak mengerti."],["不算不知道，一算吓了一跳，这个月竟然花了这么多钱。","I didn't know until I added it up, and then I got a shock: I had spent that much this month.","Kalau tidak dihitung tidak tahu; begitu dihitung saya kaget, bulan ini ternyata habis sebanyak itu."]],"qs":[["不比不知道，＿＿比才发现差得很远。",["一","不","把","所"]],["不问不知道，＿＿问才发现大家都没听懂。",["一","不","把","所"],0],["不算不知道，＿＿算吓了一跳，这个月竟然花了这么多钱。",["一","不","把","所"],1]],"why":["不 X 不知道，一 X …: you find out only when you do X. The second half starts with 一 + the same verb.","不 X 不知道，一 X …: baru tahu setelah melakukan X. Bagian kedua dimulai dengan 一 + kata kerja yang sama."]},
  {"ex":[["好你个小王，原来是你把蛋糕吃了！","Why, Xiao Wang, so it was you who ate the cake!","Dasar kamu, Xiao Wang, ternyata kamu yang makan kuenya!"],["好你个老李，结婚这么大的事都不告诉我！","Why, Lao Li, you didn't even tell me about something as big as your wedding!","Dasar kamu, Lao Li, hal sebesar pernikahan pun tidak kamu beri tahu saya!"]],"qs":[["＿＿小张，竟然瞒了我们这么久！",["好你个","算了","至于","凡是"]],["＿＿小王，原来是你把蛋糕吃了！",["好你个","算了","至于","凡是"],0],["＿＿老李，结婚这么大的事都不告诉我！",["好你个","算了","至于","凡是"],1]],"why":["好你个 + name: a scolding to someone's face, often half joking, after finding out what they did.","好你个 + nama: teguran langsung, sering setengah bercanda, setelah tahu perbuatan orang itu."]},
  {"ex":[["你早不来，晚不来，偏偏在我最忙的时候来。","You didn't come earlier, you didn't come later; you had to come just when I am busiest.","Tidak datang lebih awal, tidak datang nanti, kamu malah datang saat saya paling sibuk."],["这雨早不下，晚不下，我们刚出门就下了。","The rain didn't fall earlier or later; it started just as we went out.","Hujan ini tidak turun tadi, tidak turun nanti, malah turun begitu kami keluar."]],"qs":[["电脑早不坏，＿＿不坏，偏偏在交报告的前一天坏了。",["晚","西","右","那"]],["你早不来，＿＿不来，偏偏在我最忙的时候来。",["晚","西","右","那"],0],["这雨早不下，＿＿不下，我们刚出门就下了。",["晚","西","右","那"],1]],"why":["早不 X，晚不 X，偏偏 …: something happened at the worst possible moment.","早不 X，晚不 X，偏偏 …: sesuatu terjadi tepat pada saat yang paling tidak pas."]},
  {"ex":[["看把你高兴得，是不是考了第一名？","Look how happy you are! Did you come first in the exam?","Lihat betapa senangnya kamu! Apa kamu juara satu?"],["瞧把孩子累得，一上车就睡着了。","Look how tired the child is: asleep the moment we got on the bus.","Lihat betapa capeknya anak itu: begitu naik bus langsung tertidur."]],"qs":[["看＿＿他急得，满头都是汗。",["把","被","所","于"]],["看＿＿你高兴得，是不是考了第一名？",["把","被","所","于"],0],["瞧＿＿孩子累得，一上车就睡着了。",["把","被","所","于"],1]],"why":["看/瞧 + 把 + person + adjective + 得: 'look how … (the person) is'. The sentence stops at 得; the degree is left unsaid.","看/瞧 + 把 + orang + kata sifat + 得: 'lihat betapa …-nya (orang itu)'. Kalimat berhenti di 得; tingkatnya tidak diucapkan."]},
  {"ex":[["他放着好好的工作不做，非要自己开公司。","He gave up a perfectly good job and insisted on starting his own company.","Pekerjaan yang bagus dia tinggalkan, malah ngotot buka perusahaan sendiri."],["你放着电梯不坐，为什么要爬楼梯？","The lift is right there. Why do you climb the stairs?","Ada lift tidak dipakai, kenapa kamu malah naik tangga?"]],"qs":[["你＿＿现成的饭不吃，偏要出去买。",["放着","除非","至于","凡是"]],["他＿＿好好的工作不做，非要自己开公司。",["放着","除非","至于","凡是"],0],["你＿＿电梯不坐，为什么要爬楼梯？",["放着","除非","至于","凡是"],1]],"why":["放着 X 不 Y: something good is ready (X) and the person does not use it. The speaker does not understand or disapproves.","放着 X 不 Y: ada yang bagus dan siap (X) tetapi tidak dipakai. Pembicara heran atau tidak setuju."]},
  {"ex":[["丢了就丢了，没有什么大不了的。","If it's lost, it's lost; it is no big deal.","Hilang ya hilang, bukan masalah besar."],["输了就输了，有什么好难过的？","So you lost. What is there to be sad about?","Kalah ya kalah, apa yang perlu disedihkan?"]],"qs":[["杯子碎了就＿＿，没什么可惜的，再买一个吧。",["碎了","为止","也好","头上"]],["丢了就＿＿，没有什么大不了的。",["丢了","为止","也好","头上"],0],["输了就＿＿，有什么好难过的？",["输了","为止","也好","头上"],1]],"why":["X 了就 X 了: it has happened and cannot be changed, so do not mind. The same verb comes twice.","X 了就 X 了: sudah terjadi dan tidak bisa diubah, jadi tidak usah dipikirkan. Kata kerjanya diulang."]},
  {"ex":[["他这也不吃，那也不喝，妈妈很着急。","He won't eat this and won't drink that; his mother is very worried.","Ini tidak mau dimakan, itu tidak mau diminum; ibunya sangat cemas."],["你这也不满意，那也不喜欢，到底想要什么？","You are not satisfied with this and do not like that. What do you actually want?","Ini tidak puas, itu tidak suka. Sebenarnya kamu mau apa?"]],"qs":[["医生说他这也不能吃，＿＿也不能喝，他觉得很难受。",["那","西","右","晚"]],["他这也不吃，＿＿也不喝，妈妈很着急。",["那","西","右","晚"],0],["你这也不满意，＿＿也不喜欢，到底想要什么？",["那","西","右","晚"],1]],"why":["这也不 X，那也不 Y: nothing is accepted or allowed, whatever it is.","这也不 X，那也不 Y: apa pun tidak diterima atau tidak boleh."]},
  {"ex":[["朋友归朋友，生意归生意，钱的事要说清楚。","Friends are friends and business is business; money matters must be made clear.","Teman ya teman, bisnis ya bisnis; urusan uang harus jelas."],["玩笑归玩笑，工作归工作，上班的时候要认真。","A joke is a joke and work is work; be serious during working hours.","Bercanda ya bercanda, kerja ya kerja; saat bekerja harus serius."]],"qs":[["感情＿＿感情，原则＿＿原则，这件事不能让步。",["归…归","也好…也好","把…把","所…所"]],["朋友＿＿朋友，生意＿＿生意，钱的事要说清楚。",["归…归","也好…也好","把…把","所…所"],0],["玩笑＿＿玩笑，工作＿＿工作，上班的时候要认真。",["归…归","也好…也好","把…把","所…所"],1]],"why":["X 归 X，Y 归 Y: the two things are kept apart; one must not affect the other.","X 归 X，Y 归 Y: dua hal itu dipisahkan; yang satu tidak boleh memengaruhi yang lain."]},
  {"ex":[["看你说的，这点儿小事不用谢。","Oh, come on. No need to thank me for such a small thing.","Ah, kamu ini. Hal sekecil ini tidak perlu terima kasih."],["瞧他得意的，好像已经拿了冠军似的。","Look how pleased with himself he is, as if he had already won the championship.","Lihat betapa bangganya dia, seolah-olah sudah jadi juara."]],"qs":[["“太麻烦你了！”“＿＿说的，咱们是老朋友了。”",["看你","好你个","放着","除非"]],["＿＿说的，这点儿小事不用谢。",["看你","好你个","放着","除非"],0],["＿＿得意的，好像已经拿了冠军似的。",["瞧他","好你个","放着","除非"],1]],"why":["看你说的 politely brushes aside thanks or an overstatement: 'what are you saying'.","看你说的 menepis ucapan terima kasih atau ucapan yang berlebihan dengan sopan: 'ah, kamu ini'."]},
  {"ex":[["这部电影无聊透了，我看了一半就走了。","This film was utterly boring; I left halfway through.","Film ini membosankan sekali; saya pergi di tengah jalan."],["我恨透了这种天气，天天下雨。","I absolutely hate this kind of weather; it rains every day.","Saya benci sekali cuaca seperti ini; setiap hari hujan."]],"qs":[["今天真是倒霉＿＿，先丢了手机，又没赶上火车。",["透了","为止","也好","一番"]],["这部电影无聊＿＿，我看了一半就走了。",["透了","为止","也好","一番"],0],["我恨＿＿这种天气，天天下雨。",["透了","为止","也好","一番"],1]],"why":["Adjective or feeling verb + 透了: 'utterly, through and through', almost always for something bad.","Kata sifat atau kata kerja perasaan + 透了: 'benar-benar, sampai habis', hampir selalu untuk hal buruk."]},
  {"ex":[["一阵大风把树上的叶子都吹掉了。","A gust of wind blew all the leaves off the tree.","Embusan angin kencang merontokkan semua daun di pohon."],["这个消息把大家都吓了一跳。","The news gave everyone a fright.","Kabar itu mengejutkan semua orang."]],"qs":[["大雨＿＿我的衣服都淋湿了。",["把","被","所","归"]],["一阵大风＿＿树上的叶子都吹掉了。",["把","被","所","归"],0],["这个消息＿＿大家都吓了一跳。",["把","被","所","归"],1]],"why":["A thing, not a person, can be the subject of a 把 sentence: it is the cause. With 被 the rain would have to come after 被.","Benda, bukan orang, bisa menjadi subjek kalimat 把: benda itu penyebabnya. Dengan 被, hujan harus berada sesudah 被."]},
  {"ex":[["这么多家务把妈妈累坏了。","So much housework has worn Mum out.","Pekerjaan rumah sebanyak ini membuat Ibu kelelahan."],["孩子半夜还没回家，把父母急得睡不着觉。","The child was still not home at midnight, which made the parents too anxious to sleep.","Tengah malam anak itu belum pulang, membuat orang tuanya cemas sampai tidak bisa tidur."]],"qs":[["走了一整天的山路，＿＿我累得一步也走不动了。",["把","被","因","于"]],["这么多家务＿＿妈妈累坏了。",["把","被","因","于"],0],["孩子半夜还没回家，＿＿父母急得睡不着觉。",["把","被","因","于"],1]],"why":["Here the word after 把 is the one who feels or does the verb (我累). The sentence says what brought that state about.","Di sini kata sesudah 把 adalah yang merasakan atau melakukan kata kerjanya (我累). Kalimatnya menyatakan apa yang menyebabkan keadaan itu."]},
  {"ex":[["山里的天气一时晴，一时雨，很难预料。","The weather in the mountains is sunny one moment and rainy the next; it is hard to predict.","Cuaca di gunung sebentar cerah, sebentar hujan; sulit ditebak."],["他一时哭，一时笑，谁也不知道他怎么了。","He cries one moment and laughs the next; nobody knows what is wrong with him.","Dia sebentar menangis, sebentar tertawa; tak ada yang tahu dia kenapa."]],"qs":[["他的态度＿＿冷＿＿热，让人摸不着头脑。",["一时…一时","除非…才","虽…但","凡是…都"]],["山里的天气＿＿晴，＿＿雨，很难预料。",["一时…一时","除非…才","虽…但","凡是…都"],0],["他＿＿哭，＿＿笑，谁也不知道他怎么了。",["一时…一时","除非…才","虽…但","凡是…都"],1]],"why":["一时 A，一时 B: two states keep taking turns: 'now A, now B'.","一时 A，一时 B: dua keadaan silih berganti: 'sebentar A, sebentar B'."]},
  {"ex":[["要么你来我家，要么我去你那儿，你决定吧。","Either you come to my place or I go to yours; you decide.","Kamu yang ke rumah saya atau saya yang ke tempatmu; kamu yang putuskan."],["周末他要么在家看书，要么去公园跑步。","At weekends he either reads at home or goes running in the park.","Akhir pekan dia kalau tidak membaca di rumah, ya lari di taman."]],"qs":[["＿＿现在就出发，＿＿干脆别去了，不能再等了。",["要么…要么","一时…一时","虽…但","就算…也"]],["＿＿你来我家，＿＿我去你那儿，你决定吧。",["要么…要么","一时…一时","虽…但","就算…也"],0],["周末他＿＿在家看书，＿＿去公园跑步。",["要么…要么","一时…一时","虽…但","就算…也"],1]],"why":["要么 A，要么 B: a choice between two, 'either A or B'. One of them has to be taken.","要么 A，要么 B: pilihan di antara dua, 'kalau tidak A, ya B'. Salah satu harus diambil."]},
  {"ex":[["他年纪虽小，但懂得很多道理。","Young as he is, he understands a great deal.","Walaupun usianya muda, dia mengerti banyak hal."],["这套房子虽不大，却很舒适。","The flat is not big, yet it is very comfortable.","Rumah ini walau tidak besar, tetapi sangat nyaman."]],"qs":[["问题＿＿多，但我们有信心解决。",["虽","除非","凡是","要么"]],["他年纪＿＿小，但懂得很多道理。",["虽","除非","凡是","要么"],0],["这套房子＿＿不大，却很舒适。",["虽","除非","凡是","要么"],1]],"why":["虽 is the written, one-syllable 虽然. It stands after the subject, and 但, 可, 却 or 也 follows.","虽 adalah 虽然 bentuk tulisan yang satu suku kata. Letaknya sesudah subjek, lalu diikuti 但, 可, 却 atau 也."]},
  {"ex":[["凡是去过那里的人，都说风景很美。","Everyone who has been there says the scenery is beautiful.","Semua orang yang pernah ke sana bilang pemandangannya indah."],["凡是他答应的事，都一定会做到。","Whatever he promises, he always does.","Apa pun yang dia janjikan, pasti dia lakukan."]],"qs":[["＿＿报名参加比赛的同学，都要先交一张照片。",["凡是","除非","就算","虽"]],["＿＿去过那里的人，都说风景很美。",["凡是","除非","就算","虽"],0],["＿＿他答应的事，都一定会做到。",["凡是","除非","就算","虽"],1]],"why":["凡是 …，都 …: 'every … that …, without exception'.","凡是 …，都 …: 'semua … yang …, tanpa kecuali'."]},
  {"ex":[["除非你亲自去请，他才会来。","He will come only if you go and invite him yourself.","Dia baru mau datang kalau kamu sendiri yang mengundangnya."],["除非天气特别好，我们才去爬山。","We go hiking only when the weather is especially good.","Kami baru pergi mendaki kalau cuacanya sangat bagus."]],"qs":[["除非经理同意，你＿＿可以请假。",["才","否则","也","都"]],["除非你亲自去请，他＿＿会来。",["才","否则","也","都"],0],["除非天气特别好，我们＿＿去爬山。",["才","否则","也","都"],1]],"why":["除非 A，才 B: B happens only when A is met. 否则 would need the opposite result: 否则不能请假.","除非 A，才 B: B hanya terjadi kalau A terpenuhi. 否则 perlu hasil sebaliknya: 否则不能请假."]},
  {"ex":[["除非你现在就出发，否则肯定赶不上飞机。","Unless you leave right now, you will certainly miss the plane.","Kecuali kamu berangkat sekarang juga, kalau tidak pasti ketinggalan pesawat."],["除非有特殊情况，不然他从不迟到。","Unless something special happens, he is never late.","Kecuali ada keadaan khusus, dia tidak pernah terlambat."]],"qs":[["除非下大雨，＿＿比赛照常进行。",["否则","才","以便","也好"]],["除非你现在就出发，＿＿肯定赶不上飞机。",["否则","才","以便","也好"],0],["除非有特殊情况，＿＿他从不迟到。",["不然","才","以便","也好"],1]],"why":["除非 A，否则/不然 B: 'unless A, B'. B is what happens when A is not met.","除非 A，否则/不然 B: 'kecuali A, kalau tidak B'. B terjadi kalau A tidak terpenuhi."]},
  {"ex":[["就算明天下雨，我们也要去。","Even if it rains tomorrow, we will go.","Biarpun besok hujan, kami tetap pergi."],["就算你不说，我也知道是谁做的。","Even if you don't say it, I know who did it.","Biarpun kamu tidak bilang, saya tahu siapa yang melakukannya."]],"qs":[["＿＿再忙，他也会抽时间陪孩子。",["就算","除非","凡是","以便"]],["＿＿明天下雨，我们也要去。",["就算","除非","凡是","以便"],0],["＿＿你不说，我也知道是谁做的。",["就算","除非","凡是","以便"],1]],"why":["就算 A，也 B: 'even if A, still B'. It is the spoken partner of 即使 … 也.","就算 A，也 B: 'biarpun A, tetap B'. Ini padanan lisan dari 即使 … 也."]},
  {"ex":[["请留下您的电话，以便我们及时联系您。","Please leave your phone number so that we can contact you in time.","Mohon tinggalkan nomor telepon Anda supaya kami bisa segera menghubungi Anda."],["他把重点都写在本子上，以便考试前复习。","He wrote all the key points in his notebook so as to revise before the exam.","Dia menulis semua poin penting di buku catatan supaya bisa mengulang sebelum ujian."]],"qs":[["请提前十分钟到场，＿＿我们安排座位。",["以便","不料","就算","至于"]],["请留下您的电话，＿＿我们及时联系您。",["以便","不料","就算","至于"],0],["他把重点都写在本子上，＿＿考试前复习。",["以便","不料","就算","至于"],1]],"why":["…，以便 …: the second clause gives the purpose: 'so that, in order to'. Written style.","…，以便 …: klausa kedua menyatakan tujuan: 'supaya, agar'. Gaya tulisan."]}
];

const GRAM_TEXT = {
  en: {
    title: "Grammar practice", back: "Exam", jump: "Grammar practice",
    lead: "The {n} grammar points of the HSK 6 syllabus (3.0). Each has a short lesson with two examples, and {q} fill-in questions in all.",
    progress: "{right} of {total} points right", counts: "Wrong {wrong} · Not tried {open}",
    start: "Practise {n}", wrongOnly: "Repeat the {n} wrong ones", all: "All {n}", resume: "Continue the round (question {pos} of {n})",
    how: "Points you got wrong come first, then the ones you have not tried. A point has up to three questions, and each round asks a different one.",
    right: "right", wrong: "wrong", open: "not tried",
    pointOf: "Point {n} of {total}", examples: "Examples", listen: "Listen",
    tryTitle: "Try it", tryLine: "{n} questions on this point.", tryStart: "Practise this point", last: "Last answer",
    prev: "Previous", next: "Next",
    blank: "blank", qOf: "Question {pos} of {n}", choose: "Choose what fits the blank.", chooseTwo: "Choose the pair that fits the two blanks.",
    fbRight: "Right.", fbWrong: "Not quite.", answer: "The answer is {a}.", lesson: "Open the lesson", nextQ: "Next question", finish: "See the result",
    doneTitle: "Round finished", score: "{right} of {n} right", allRight: "Every answer was right.",
    review: "Look at these again", yours: "you chose {a}", more: "Practise {n} more", toList: "All points",
    own: "The list of points is from the official syllabus. The explanations, example sentences and questions are Nadaku's own, written with AI and not checked by a teacher: they are not official exam material.",
    fail: "The grammar list could not load. Check the connection, then open this page again.",
    fromSyllabus: "Practise these {n} points",
  },
  id: {
    title: "Latihan tata bahasa", back: "Ujian", jump: "Latihan tata bahasa",
    lead: "{n} butir tata bahasa silabus HSK 6 (3.0). Tiap butir punya pelajaran singkat dengan dua contoh, dan seluruhnya ada {q} soal isian.",
    progress: "{right} dari {total} butir benar", counts: "Salah {wrong} · Belum dicoba {open}",
    start: "Latihan {n} soal", wrongOnly: "Ulangi {n} yang salah", all: "Semua {n}", resume: "Lanjutkan ronde (soal {pos} dari {n})",
    how: "Butir yang salah muncul dulu, lalu yang belum dicoba. Satu butir punya sampai tiga soal, dan tiap ronde menanyakan soal yang berbeda.",
    right: "benar", wrong: "salah", open: "belum dicoba",
    pointOf: "Butir {n} dari {total}", examples: "Contoh", listen: "Dengarkan",
    tryTitle: "Coba", tryLine: "{n} soal untuk butir ini.", tryStart: "Latih butir ini", last: "Jawaban terakhir",
    prev: "Sebelumnya", next: "Berikutnya",
    blank: "kosong", qOf: "Soal {pos} dari {n}", choose: "Pilih yang cocok untuk bagian kosong.", chooseTwo: "Pilih pasangan yang cocok untuk dua bagian kosong.",
    fbRight: "Benar.", fbWrong: "Belum tepat.", answer: "Jawabannya {a}.", lesson: "Buka pelajarannya", nextQ: "Soal berikutnya", finish: "Lihat hasilnya",
    doneTitle: "Ronde selesai", score: "{right} dari {n} benar", allRight: "Semua jawaban benar.",
    review: "Lihat lagi yang ini", yours: "kamu memilih {a}", more: "Latihan {n} soal lagi", toList: "Semua butir",
    own: "Daftar butirnya dari silabus resmi. Penjelasan, contoh kalimat, dan soalnya buatan Nadaku sendiri, ditulis dengan AI dan belum diperiksa guru: bukan bahan ujian resmi.",
    fail: "Daftar tata bahasa belum bisa dimuat. Periksa sambungan, lalu buka halaman ini lagi.",
    fromSyllabus: "Latih {n} butir ini",
  },
};

function gt(key, fill = {}) {
  let value = GRAM_TEXT[resLang()][key] ?? GRAM_TEXT.en[key] ?? key;
  for (const [name, replacement] of Object.entries(fill)) {
    value = value.split(`{${name}}`).join(replacement);
  }
  return value;
}

// The round in hand: { items: [{ index, variant, options, right, picked }], pos }. It lives until the page is reloaded.
let gramRun = null;

// A point of the syllabus list with Nadaku's lesson: its name, the headings above it, and the explanation in the learner's language.
function gramPoint(index) {
  const [type, category, detail, content] = SYLLABUS_LISTS["6"].grammar[index];
  const point = content || detail || category;
  return {
    index, type, point,
    under: [type, category, detail].filter((name) => name && name !== point).join(" › "),
    note: SYLLABUS.grammar6[index][resLang() === "id" ? 3 : 2],
    ...GRAMMAR6[index],
  };
}

function gramReady() {
  return Boolean(SYLLABUS_LISTS["6"]) && SYLLABUS_LISTS["6"].grammar.length === GRAMMAR6.length && SYLLABUS.grammar6.length === GRAMMAR6.length;
}

// state.gram6: { point: [last answer (1 right, 2 wrong), times asked] }.
function gramEntry(index) {
  const entry = (state.gram6 || {})[index];
  return Array.isArray(entry) ? entry : [0, 0];
}

function gramCounts() {
  const counts = { total: GRAMMAR6.length, right: 0, wrong: 0 };
  for (let index = 0; index < GRAMMAR6.length; index += 1) {
    const mark = gramEntry(index)[0];
    counts.right += mark === GRAM_RIGHT ? 1 : 0;
    counts.wrong += mark === GRAM_WRONG ? 1 : 0;
  }
  counts.open = counts.total - counts.right - counts.wrong;
  return counts;
}

// The points of a round: the wrong ones, then the ones not tried, then the right ones that were asked least.
function gramPick(count, onlyWrong = false) {
  const all = GRAMMAR6.map((row, index) => index);
  const group = (mark) => shuffle(all.filter((index) => gramEntry(index)[0] === mark));
  const right = group(GRAM_RIGHT).sort((a, b) => gramEntry(a)[1] - gramEntry(b)[1]);
  return (onlyWrong ? group(GRAM_WRONG) : [...group(GRAM_WRONG), ...group(0), ...right]).slice(0, count);
}

function gramQuestion(index, variant) {
  const [text, answers, example] = GRAMMAR6[index].qs[variant];
  return { index, variant, text, example, right: answers[0], options: shuffle(answers), picked: null };
}

// A round asks, for each point, the question after the one asked last time. Practising one point asks all of its questions.
function gramStart(indexes, everyVariant = false) {
  const items = [];
  for (const index of indexes) {
    const variants = GRAMMAR6[index].qs.length;
    if (everyVariant) {
      for (let variant = 0; variant < variants; variant += 1) {
        items.push(gramQuestion(index, variant));
      }
    } else {
      items.push(gramQuestion(index, gramEntry(index)[1] % variants));
    }
  }
  if (!items.length) {
    return;
  }
  gramRun = { items, pos: 0 };
  if (location.hash === "#exam/grammar/quiz") {
    renderGrammar();
  } else {
    location.hash = "#exam/grammar/quiz";
  }
}

function gramAnswer(option) {
  const item = gramRun && gramRun.items[gramRun.pos];
  if (!item || item.picked !== null) {
    return;
  }
  item.picked = option;
  state.gram6 = { ...(state.gram6 || {}), [item.index]: [option === item.right ? GRAM_RIGHT : GRAM_WRONG, gramEntry(item.index)[1] + 1] };
  saveState();
  renderGrammar();
}

// The sentence with its blanks, or with an answer in them ("A…B" fills two blanks).
function gramSentenceHtml(text, answer) {
  const parts = answer ? answer.split("…") : [];
  return text.split(GRAM_BLANK).map((piece, at) => esc(piece) + (at < text.split(GRAM_BLANK).length - 1
    ? (answer ? `<b class="gram-fill">${esc(parts[at] ?? "")}</b>` : `<span class="gram-gap"><span class="sr-only">${gt("blank")}</span></span>`) : "")).join("");
}

function gramFilled(text, answer) {
  return answer.split("…").reduce((sentence, part) => sentence.replace(GRAM_BLANK, part), text);
}

function gramRich(text) {
  return typeof hskkCourseRich === "function" ? hskkCourseRich(text) : esc(text);
}

function gramStateHtml(index) {
  const mark = gramEntry(index)[0];
  const name = mark === GRAM_RIGHT ? "right" : mark === GRAM_WRONG ? "wrong" : "open";
  return `<span class="pill tiny ${mark === GRAM_RIGHT ? "green" : mark === GRAM_WRONG ? "red" : "gram-open"}" data-gram-state="${name}">${gt(name)}</span>`;
}

function gramHomeHtml() {
  const counts = gramCounts();
  const questions = GRAMMAR6.reduce((sum, row) => sum + row.qs.length, 0);
  const pct = Math.floor((counts.right / counts.total) * 100);
  const running = gramRun && gramRun.pos < gramRun.items.length && gramRun.items.some((item) => item.picked !== null);
  const groups = [];
  GRAMMAR6.forEach((row, index) => {
    const point = gramPoint(index);
    if (!groups.length || groups[groups.length - 1].type !== point.type) {
      groups.push({ type: point.type, items: [] });
    }
    groups[groups.length - 1].items.push(`<li><a class="gram-row" href="#exam/grammar/${index + 1}" data-gram-row="${index}">
      <span class="gram-n">${index + 1}</span><span class="gram-name"><b lang="zh-CN">${esc(point.point)}</b><span class="small muted">${gramRich(point.note)}</span></span>${gramStateHtml(index)}</a></li>`);
  });
  return `
    <a class="back-link" href="#exam">${icon("back", 16)} ${gt("back")}</a>
    <h1>${gt("title")} · HSK 6</h1>
    <p class="muted lead">${gt("lead", { n: counts.total, q: questions })}</p>
    <section class="card gram-top">
      <p class="lvl-big" id="gram-progress" data-right="${counts.right}" data-wrong="${counts.wrong}" data-open="${counts.open}">${gt("progress", { right: counts.right, total: counts.total })}</p>
      <div class="res-bar" role="img" aria-label="${pct}%"><span style="width:${pct}%"></span></div>
      <p class="small muted tight" id="gram-counts">${gt("counts", { wrong: counts.wrong, open: counts.open })}</p>
      <div class="row wrap gram-actions">
        ${running ? `<button class="btn" id="gram-resume">${gt("resume", { pos: gramRun.pos + 1, n: gramRun.items.length })}</button>` : ""}
        <button class="btn${running ? " ghost" : ""}" id="gram-start">${gt("start", { n: GRAM_ROUND })}</button>
        ${counts.wrong ? `<button class="btn ghost" id="gram-wrong">${gt("wrongOnly", { n: counts.wrong })}</button>` : ""}
        <button class="btn ghost" id="gram-all">${gt("all", { n: counts.total })}</button>
      </div>
      <p class="small muted">${gt("how")}</p>
    </section>
    <div id="gram-list">${groups.map((group) => `<h2 class="h3 syl-head"><span lang="zh-CN">${esc(group.type)}</span> ${esc(resName(group.type))} <span class="muted">(${group.items.length})</span></h2>
      <ul class="gram-list">${group.items.join("")}</ul>`).join("")}</div>
    <p class="small muted syl-source" id="gram-own">${gt("own")} ${st("source")}</p>`;
}

function gramLessonHtml(index) {
  const point = gramPoint(index);
  const lang = resLang() === "id" ? 2 : 1;
  const total = GRAMMAR6.length;
  const mark = gramEntry(index)[0];
  return `
    <a class="back-link" href="#exam/grammar">${icon("back", 16)} ${gt("title")}</a>
    <p class="small muted tight" id="gram-where">${gt("pointOf", { n: index + 1, total })}${point.under ? ` · <span lang="zh-CN">${esc(point.under)}</span>` : ""}</p>
    <h1 class="gram-point" lang="zh-CN" id="gram-point">${esc(point.point)}</h1>
    <p class="lead" id="gram-note">${gramRich(point.note)}</p>
    <section class="card">
      <h2 class="h3">${gt("examples")}</h2>
      ${point.ex.map((example) => `<button class="example gram-ex" data-say="${esc(example[0])}" aria-label="${gt("listen")}: ${esc(example[0])}">
        <div class="zh">${zh(esc(example[0]))} <span class="say-ic">${icon("sound", 16)}</span></div><div class="tr">${esc(example[lang])}</div></button>`).join("")}
    </section>
    <section class="card">
      <h2 class="h3">${gt("tryTitle")}</h2>
      <p class="small muted tight">${gt("tryLine", { n: point.qs.length })}${mark ? ` ${gt("last")}: ${gramStateHtml(index)}` : ""}</p>
      <div class="row gram-actions"><button class="btn" id="gram-try">${gt("tryStart")}</button></div>
    </section>
    <nav class="row between gram-nav">
      ${index > 0 ? `<a class="btn ghost small" id="gram-prev" href="#exam/grammar/${index}">${icon("back", 16)} ${gt("prev")}</a>` : "<span></span>"}
      ${index < total - 1 ? `<a class="btn ghost small" id="gram-next-point" href="#exam/grammar/${index + 2}">${gt("next")} ${icon("arrow", 16)}</a>` : "<span></span>"}
    </nav>
    <p class="small muted syl-source">${gt("own")}</p>`;
}

function gramQuizHtml() {
  const run = gramRun;
  const item = run.items[run.pos];
  const point = gramPoint(item.index);
  const done = item.picked !== null;
  const ok = item.picked === item.right;
  const lang = resLang() === "id" ? 2 : 1;
  const two = item.right.includes("…");
  const about = item.example === undefined ? point.why[lang - 1] : point.ex[item.example][lang];
  return `
    <a class="back-link" href="#exam/grammar">${icon("back", 16)} ${gt("title")}</a>
    <h1 class="h3" id="gram-pos">${gt("qOf", { pos: run.pos + 1, n: run.items.length })}</h1>
    <div class="res-bar" role="img" aria-label="${run.pos + 1} / ${run.items.length}"><span style="width:${Math.round(((run.pos + (done ? 1 : 0)) / run.items.length) * 100)}%"></span></div>
    <section class="card gram-q">
      <p class="small muted tight">${gt(two ? "chooseTwo" : "choose")}</p>
      <p class="gram-sentence" lang="zh-CN" id="gram-sentence">${gramSentenceHtml(item.text, done ? item.right : "")}</p>
      <div class="options gram-options" id="gram-options">${item.options.map((option, at) => `<button class="option gram-opt${done && option === item.right ? " correct" : done && option === item.picked ? " wrong" : ""}"
        data-gram-opt="${at}" lang="zh-CN"${done ? " disabled" : ""}><span class="gram-key" aria-hidden="true">${at + 1}</span> ${esc(option)}</button>`).join("")}</div>
      ${done ? `<div class="gram-fb ${ok ? "gram-ok" : "gram-bad"}" id="gram-fb" role="status">
        <p class="tight"><b>${gt(ok ? "fbRight" : "fbWrong")}</b>${ok ? "" : ` ${gt("answer", { a: `<b lang="zh-CN">${esc(item.right)}</b>` })}`}
          <button class="btn ghost small gram-say" data-say="${esc(gramFilled(item.text, item.right))}" aria-label="${gt("listen")}">${icon("sound", 16)} ${gt("listen")}</button></p>
        <p class="small tight" id="gram-about">${esc(about)}</p>
        <p class="small tight"><b lang="zh-CN">${esc(point.point)}</b>: ${gramRich(point.note)} <a href="#exam/grammar/${item.index + 1}" id="gram-lesson">${gt("lesson")}</a></p>
      </div>
      <div class="row gram-actions"><button class="btn" id="gram-next">${gt(run.pos + 1 < run.items.length ? "nextQ" : "finish")}</button></div>` : ""}
    </section>`;
}

function gramResultHtml() {
  const run = gramRun;
  const right = run.items.filter((item) => item.picked === item.right).length;
  const missed = run.items.filter((item) => item.picked !== item.right);
  return `
    <a class="back-link" href="#exam/grammar">${icon("back", 16)} ${gt("title")}</a>
    <h1>${gt("doneTitle")}</h1>
    <section class="card">
      <p class="lvl-big" id="gram-score" data-right="${right}" data-n="${run.items.length}">${gt("score", { right, n: run.items.length })}</p>
      ${missed.length ? `<h2 class="h3">${gt("review")}</h2>
        <ul class="gram-list" id="gram-missed">${missed.map((item) => `<li><a class="gram-row" href="#exam/grammar/${item.index + 1}">
          <span class="gram-name"><b lang="zh-CN">${esc(gramPoint(item.index).point)}</b><span class="small muted" lang="zh-CN">${gramSentenceHtml(item.text, item.right)}</span>
          <span class="small muted">${gt("yours", { a: `<span lang="zh-CN">${esc(item.picked)}</span>` })}</span></span></a></li>`).join("")}</ul>`
    : `<p class="tight" id="gram-allright">${gt("allRight")}</p>`}
      <div class="row wrap gram-actions"><button class="btn" id="gram-more">${gt("more", { n: GRAM_ROUND })}</button><a class="btn ghost" href="#exam/grammar">${gt("toList")}</a></div>
    </section>`;
}

function renderGrammar() {
  document.body.classList.remove("exam-focus", "hskk-on");
  if (!gramReady()) {
    view.innerHTML = `<h1>${gt("title")}</h1><div class="card"><p id="gram-fail">${gt("fail")}</p></div>`;
    return;
  }
  const page = location.hash.split("/")[2] || "";
  const lesson = Math.floor(Number(page));
  if (page === "quiz" && gramRun) {
    const finished = gramRun.pos >= gramRun.items.length;
    view.innerHTML = finished ? gramResultHtml() : gramQuizHtml();
    bindSay();
    bind("[data-gram-opt]", (el) => gramAnswer(gramRun.items[gramRun.pos].options[Number(el.dataset.gramOpt)]));
    const next = () => {
      gramRun.pos += 1;
      renderGrammar();
      window.scrollTo(0, 0);
    };
    bind("#gram-next", next);
    bind("#gram-more", () => gramStart(gramPick(GRAM_ROUND)));
    keyHandler = finished ? null : (event) => {
      const item = gramRun.items[gramRun.pos];
      if (item.picked === null && /^[1-4]$/.test(event.key)) {
        gramAnswer(item.options[Number(event.key) - 1]);
      } else if (item.picked !== null && event.key === "Enter") {
        event.preventDefault();
        next();
      }
    };
    return;
  }
  if (page === "quiz") {
    // The address of a round without a round (the page was reloaded): start one.
    gramStart(gramPick(GRAM_ROUND));
    return;
  }
  if (lesson >= 1 && lesson <= GRAMMAR6.length) {
    view.innerHTML = gramLessonHtml(lesson - 1);
    bindSay();
    bind("#gram-try", () => gramStart([lesson - 1], true));
    return;
  }
  view.innerHTML = gramHomeHtml();
  bind("#gram-resume", () => {
    location.hash = "#exam/grammar/quiz";
  });
  bind("#gram-start", () => gramStart(gramPick(GRAM_ROUND)));
  bind("#gram-wrong", () => gramStart(gramPick(GRAMMAR6.length, true)));
  bind("#gram-all", () => gramStart(gramPick(GRAMMAR6.length)));
}
