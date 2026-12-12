"""Extra texts for the HSK 3.0 question bank (set "M"): every text here is original.

Only parts that the two HSK 2.0 papers cannot feed are written here: characters from pinyin (HSK 2 and 3),
the short text of HSK 4, the topic essay of HSK 5, and for HSK 6 the word cloze and both writing tasks.
The second wave for HSK 6 (more6_listen.py, more6_read.py, more6_write.py) adds texts to every part, so that
a learner who draws by what is still unanswered has several papers of new questions.
PARTS maps level -> section -> part number -> list of blocks. scripts/build_h3_more.py checks and builds it.
"""
from more6_listen import HSK6_HEARD_2, HSK6_INTERVIEWS_2, HSK6_TALKS_2
from more6_read import HSK6_CLOZE_2, HSK6_INSERT_2, HSK6_LONG_2
from more6_write import HSK6_ESSAY_2, HSK6_PRACTICAL_2


def char(zh, py, ans, id_, en, word, gloss_id, gloss_en):
    return {"zh": zh, "py": py, "ans": ans, "id": id_, "en": en,
            "ex_id": f"{word} = {gloss_id}.", "ex_en": f"{word} = {gloss_en}."}


def blocks_of_five(items):
    return [{"kind": "char_write", "items": items[i:i + 5]} for i in range(0, len(items), 5)]


HSK2_CHARS = [
    char("我想喝一杯（ ）。", "shuǐ", "水", "Saya mau minum segelas air.", "I would like a glass of water.", "水", "air", "water"),
    char("他是我的好朋（ ）。", "yǒu", "友", "Dia teman baik saya.", "He is my good friend.", "朋友", "teman", "friend"),
    char("今天是我的（ ）日。", "shēng", "生", "Hari ini ulang tahun saya.", "Today is my birthday.", "生日", "ulang tahun", "birthday"),
    char("我家有四（ ）人。", "kǒu", "口", "Keluarga saya empat orang.", "There are four people in my family.", "口", "kata bantu bilangan untuk anggota keluarga", "the measure word for family members"),
    char("你（ ）什么名字？", "jiào", "叫", "Siapa namamu?", "What is your name?", "叫", "bernama, memanggil", "to be called"),
    char("我（ ）欢吃米饭。", "xǐ", "喜", "Saya suka makan nasi.", "I like eating rice.", "喜欢", "suka", "to like"),
    char("我弟弟今年八（ ）。", "suì", "岁", "Adik laki-laki saya tahun ini delapan tahun.", "My little brother is eight this year.", "岁", "tahun (umur)", "years old"),
    char("这件衣服太（ ）了，我不买。", "guì", "贵", "Baju ini terlalu mahal, saya tidak beli.", "This piece of clothing is too expensive; I will not buy it.", "贵", "mahal", "expensive"),
    char("我每天早上六点起（ ）。", "chuáng", "床", "Saya bangun pukul enam setiap pagi.", "I get up at six every morning.", "起床", "bangun tidur", "to get up"),
    char("外面下（ ）了，别出去了。", "yǔ", "雨", "Di luar hujan, jangan keluar.", "It is raining outside; do not go out.", "下雨", "turun hujan", "to rain"),
    char("我的手（ ）没电了。", "jī", "机", "Ponsel saya habis baterai.", "My phone has run out of battery.", "手机", "ponsel", "mobile phone"),
    char("他（ ）在不在家。", "xiàn", "现", "Dia sekarang tidak di rumah.", "He is not at home now.", "现在", "sekarang", "now"),
    char("学校离我家很（ ），走路五分钟。", "jìn", "近", "Sekolah dekat dari rumah saya, lima menit jalan kaki.", "The school is close to my home, five minutes on foot.", "近", "dekat", "near"),
    char("老师，我可以（ ）您一件事吗？", "wèn", "问", "Bu Guru, boleh saya bertanya satu hal?", "Teacher, may I ask you something?", "问", "bertanya", "to ask"),
    char("哥哥比我（ ）三岁。", "dà", "大", "Kakak laki-laki saya tiga tahun lebih tua dari saya.", "My elder brother is three years older than me.", "大", "besar; lebih tua", "big; older"),
    char("你的电（ ）号码是多少？", "huà", "话", "Berapa nomor teleponmu?", "What is your phone number?", "电话", "telepon", "telephone"),
    char("我们一（ ）去吃饭吧。", "qǐ", "起", "Ayo kita makan bersama.", "Let us go and eat together.", "一起", "bersama", "together"),
    char("这是我（ ）一次来中国。", "dì", "第", "Ini pertama kalinya saya datang ke Tiongkok.", "This is my first time in China.", "第一次", "pertama kali", "the first time"),
    char("我们明天（ ）午三点见。", "xià", "下", "Kita bertemu besok pukul tiga sore.", "We meet tomorrow at three in the afternoon.", "下午", "sore, siang", "afternoon"),
    char("请（ ）茶，这是今年的新茶。", "hē", "喝", "Silakan minum teh, ini teh baru tahun ini.", "Please have some tea; it is this year's new tea.", "喝", "minum", "to drink"),
]

HSK3_CHARS = [
    char("这个周末我打（ ）去爬山。", "suàn", "算", "Akhir pekan ini saya berencana mendaki gunung.", "I plan to go hiking this weekend.", "打算", "berencana", "to plan"),
    char("请把护（ ）给我看一下。", "zhào", "照", "Tolong perlihatkan paspor Anda.", "Please show me your passport.", "护照", "paspor", "passport"),
    char("这道题很简（ ），我会做。", "dān", "单", "Soal ini mudah, saya bisa.", "This question is simple; I can do it.", "简单", "sederhana, mudah", "simple"),
    char("他对中国历（ ）很感兴趣。", "shǐ", "史", "Dia sangat tertarik pada sejarah Tiongkok.", "He is very interested in Chinese history.", "历史", "sejarah", "history"),
    char("冰（ ）里还有牛奶吗？", "xiāng", "箱", "Di kulkas masih ada susu?", "Is there still milk in the fridge?", "冰箱", "kulkas", "fridge"),
    char("你应该多（ ）炼身体。", "duàn", "锻", "Kamu sebaiknya lebih banyak berolahraga.", "You should exercise more.", "锻炼", "berolahraga, melatih badan", "to exercise"),
    char("这个城（ ）的夏天很热。", "shì", "市", "Musim panas di kota ini panas sekali.", "Summer in this city is very hot.", "城市", "kota", "city"),
    char("爷爷每天早上去公（ ）散步。", "yuán", "园", "Kakek berjalan-jalan di taman setiap pagi.", "Grandpa takes a walk in the park every morning.", "公园", "taman", "park"),
    char("周末我在家打（ ）房间。", "sǎo", "扫", "Akhir pekan saya membersihkan kamar di rumah.", "At the weekend I clean my room at home.", "打扫", "membersihkan", "to clean"),
    char("他的汉语水（ ）提高得很快。", "píng", "平", "Kemampuan bahasa Mandarinnya meningkat cepat.", "His Chinese level is improving fast.", "水平", "tingkat kemampuan", "level"),
    char("我已经（ ）惯这里的天气了。", "xí", "习", "Saya sudah terbiasa dengan cuaca di sini.", "I am used to the weather here now.", "习惯", "terbiasa; kebiasaan", "to be used to; habit"),
    char("这本书的（ ）事很有意思。", "gù", "故", "Cerita buku ini sangat menarik.", "The story of this book is very interesting.", "故事", "cerita", "story"),
    char("妹妹的（ ）绩一直很好。", "chéng", "成", "Nilai adik perempuan saya selalu bagus.", "My little sister's marks have always been good.", "成绩", "nilai, hasil", "marks, results"),
    char("这双鞋又舒服又便（ ）。", "yí", "宜", "Sepatu ini nyaman dan murah.", "These shoes are both comfortable and cheap.", "便宜 (pián yi)", "murah", "cheap"),
    char("你同（ ）这个办法吗？", "yì", "意", "Kamu setuju dengan cara ini?", "Do you agree with this way of doing it?", "同意", "setuju", "to agree"),
    char("请（ ）静，孩子们在睡觉。", "ān", "安", "Harap tenang, anak-anak sedang tidur.", "Please be quiet; the children are sleeping.", "安静", "tenang, sunyi", "quiet"),
    char("我（ ）心他找不到路。", "dān", "担", "Saya khawatir dia tidak menemukan jalan.", "I worry that he will not find the way.", "担心", "khawatir", "to worry"),
    char("机（ ）离这儿不远，坐地铁半小时。", "chǎng", "场", "Bandara tidak jauh dari sini, setengah jam naik MRT.", "The airport is not far from here, half an hour by metro.", "机场", "bandara", "airport"),
    char("我们班有二十个（ ）生。", "xué", "学", "Kelas kami ada dua puluh murid.", "Our class has twenty students.", "学生", "murid", "student"),
    char("他每天骑自行车上（ ）。", "bān", "班", "Dia bersepeda ke tempat kerja setiap hari.", "He cycles to work every day.", "上班", "berangkat kerja", "to go to work"),
]

HSK4_SHORT = [
    {
        "kind": "compose", "min": 80, "weight": 5,
        "prompt": "请写一篇不少于80字的短文，介绍你最喜欢的一个季节。",
        "points": [["季节", "春天", "夏天", "秋天", "冬天"], ["因为", "所以", "因此"], ["天气", "气温", "风景"], ["可以", "能"]],
        "sample": "一年四个季节中，我最喜欢秋天。因为秋天的天气不冷也不热，空气很新鲜，让人觉得特别舒服。到了秋天，公园里的树叶慢慢变黄、变红，风景非常漂亮。周末的时候，我常常和朋友一起去爬山、拍照片。另外，秋天还可以吃到很多新鲜的水果。所以每年夏天快结束的时候，我就开始等秋天来了。",
        "id": "Tulis teks pendek minimal 80 karakter tentang musim yang paling kamu sukai.",
        "en": "Write a short text of at least 80 characters about the season you like best.",
        "ex_id": "Rangka empat langkah: (1) jawab langsung (我最喜欢……) → (2) alasan dengan 因为 (cuaca, udara) → (3) apa yang kamu lakukan pada musim itu, satu contoh → (4) penutup dengan 所以. Sekitar 12 menit; periksa 的/得/地 dan tanda baca.",
        "ex_en": "Four steps: (1) answer at once (我最喜欢……) → (2) the reason with 因为 (weather, air) → (3) what you do in that season, one example → (4) close with 所以. About 12 minutes; check 的/得/地 and punctuation.",
    },
    {
        "kind": "compose", "min": 80, "weight": 5,
        "prompt": "请写一篇不少于80字的短文，说一说你是怎么学习中文的。",
        "points": [["中文", "汉语"], ["每天", "经常", "常常"], ["方法", "办法"], ["虽然", "但是", "不过"], ["提高", "进步"]],
        "sample": "我学习中文已经两年了。刚开始的时候，我觉得汉字特别难，常常写错。后来我找到了适合自己的方法：每天早上用手机复习二十个生词，下班以后听半个小时的中文广播。周末我还会和中国同事聊天儿，遇到不懂的地方就马上问他们。虽然我现在说得还不太流利，但是比以前进步了很多。我相信只要坚持下去，就一定能学好中文。",
        "id": "Tulis teks pendek minimal 80 karakter: ceritakan bagaimana kamu belajar bahasa Mandarin.",
        "en": "Write a short text of at least 80 characters about how you study Chinese.",
        "ex_id": "Rangka empat langkah: (1) sudah berapa lama (我学习中文已经……了) → (2) kesulitan di awal → (3) caramu sekarang dengan dua contoh nyata (每天……，周末……) → (4) hasil dan harapan (虽然……但是……；只要……就……). Sekitar 12 menit.",
        "ex_en": "Four steps: (1) how long (我学习中文已经……了) → (2) what was hard at first → (3) your method now with two concrete examples (每天……，周末……) → (4) the result and a hope (虽然……但是……；只要……就……). About 12 minutes.",
    },
]

HSK5_ESSAY = [
    {
        "kind": "compose", "min": 200,
        "prompt": "现在很多人习惯在网上买东西，也有人仍然喜欢去商店。请写一篇不少于200字的作文，谈谈你的购物习惯，以及你对网上购物的看法。",
        "points": [["网上", "网购"], ["商店", "商场", "超市"], ["方便", "节省", "便宜"], ["但是", "不过", "然而"], ["我认为", "我觉得", "在我看来", "总之"]],
        "sample": "说到买东西，我的习惯是“两条腿走路”：日用品在网上买，衣服和鞋子去商店买。\n网上购物的好处很明显。首先，它非常方便，不管是半夜还是下雨天，拿出手机点几下，过两天东西就送到家门口了。其次，网上的商品种类多，价格也容易比较，常常能买到比商店便宜的东西。我平时工作很忙，洗衣液、纸巾这些东西几乎都是在网上买的，节省了不少时间。\n不过，网上购物也有让人头疼的地方。有一次我在网上买了一双运动鞋，照片上看起来很漂亮，收到以后却发现颜色不一样，大小也不合适，退货花了一个多星期。从那以后，需要试穿的东西我都去商店买，虽然麻烦一点儿，但是心里踏实。\n在我看来，网上购物和去商店各有各的优点，关键是根据商品的特点来选择。只要我们买东西的时候多想一想、多比一比，就能既省钱又省心。",
        "id": "Sekarang banyak orang terbiasa belanja daring, ada pula yang tetap suka ke toko. Tulis karangan minimal 200 karakter tentang kebiasaan belanjamu dan pendapatmu tentang belanja daring.",
        "en": "Many people now shop online, while others still like going to shops. Write an essay of at least 200 characters about your shopping habits and what you think of online shopping.",
        "ex_id": "Rangka empat paragraf: (1) kebiasaanmu dalam satu kalimat → (2) kelebihan belanja daring (首先……其次……) → (3) kekurangannya dengan satu pengalaman (不过……有一次……) → (4) pendapat penutup (在我看来……). Soal meminta DUA hal: kebiasaan DAN pendapat; jawab keduanya. Sekitar 25 menit, sisakan 3 menit untuk memeriksa.",
        "ex_en": "Four paragraphs: (1) your habit in one sentence → (2) the good side of online shopping (首先……其次……) → (3) the bad side with one experience (不过……有一次……) → (4) your closing view (在我看来……). The task asks for TWO things: habits AND opinion; answer both. About 25 minutes; keep 3 to check.",
    },
    {
        "kind": "compose", "min": 200,
        "prompt": "请以“一次难忘的旅行”为题，写一篇不少于200字的作文，讲一讲这次旅行的经过和你的感受。",
        "points": [["旅行", "旅游"], ["那时", "当时", "有一次", "记得", "去年"], ["后来", "结果", "于是", "没想到"], ["难忘", "忘不了", "印象"], ["明白", "发现", "感受", "懂得"]],
        "sample": "一次难忘的旅行\n去年十月，我和两个朋友去了一趟云南。那是我第一次不跟旅行团、自己安排路线的旅行，所以印象特别深。\n出发以前，我们查了很多资料，把每天去哪儿、住哪儿都写在了本子上。可是到了第三天，计划就被打乱了：去山里的路上突然下起大雨，汽车开到一半就不能走了。我们只好在附近的一个小村子住下来。\n没想到，这成了整个旅行中最美好的一段。村子里的一位老奶奶请我们到她家吃饭，还教我们做当地的米线。晚上雨停了，天上的星星又多又亮，我们坐在院子里聊到很晚。第二天离开的时候，老奶奶还往我们的包里塞了好几个苹果。\n这次旅行让我明白，最难忘的风景往往不在计划里。旅行的意义不只是看了多少有名的地方，更是在路上遇到的人和事。直到现在，我还常常想起那个下雨的晚上。",
        "id": "Dengan judul “Perjalanan yang tak terlupakan”, tulis karangan minimal 200 karakter: ceritakan jalannya perjalanan itu dan perasaanmu.",
        "en": "Under the title “An unforgettable trip”, write an essay of at least 200 characters: tell what happened on the trip and how you felt.",
        "ex_id": "Rangka cerita: (1) kapan, ke mana, dengan siapa → (2) rencana awal → (3) titik balik (可是……没想到……) dengan rincian yang bisa dilihat dan didengar → (4) pelajaran (这次旅行让我明白……). Tulis judulnya di baris pertama. Sekitar 25 menit, sisakan 3 menit untuk memeriksa.",
        "ex_en": "Story frame: (1) when, where, with whom → (2) the plan → (3) the turning point (可是……没想到……) with details one can see and hear → (4) the lesson (这次旅行让我明白……). Put the title on the first line. About 25 minutes; keep 3 to check.",
    },
]

HSK6_CLOZE = [
    {
        "kind": "cloze", "gist": True,
        "passage": [
            "在信息爆炸的时代，人们每天面对着①的资讯，却越来越难静下心来读完一本书。有调查显示，不少人一年读的书不超过五本，理由往往是“没时间”。其实，与其说是没时间，不如说是注意力被各种碎片信息②了。",
            "为此，一些城市开始推广“慢阅读”活动：参加者每周聚在一起，关掉手机，用一个小时安静地读同一本书，然后交流各自的③。组织者表示，慢阅读并不是要大家读得多，而是希望人们重新④阅读带来的乐趣。一位参加者说，刚开始时总忍不住想看手机，但坚持了一个月后，她发现自己思考问题比以前更有⑤了。",
        ],
        "id": "Membaca pelan: di zaman banjir informasi orang sulit menamatkan satu buku karena perhatiannya terpecah. Beberapa kota mengadakan kegiatan membaca bersama satu jam tanpa ponsel, lalu bertukar kesan; tujuannya menikmati membaca lagi, bukan membaca banyak.",
        "en": "Slow reading: in an age of information overload people struggle to finish a book because their attention is scattered. Some cities run a weekly hour of reading together with phones off, then share what they took from it; the aim is to enjoy reading again, not to read more.",
        "items": [
            {"opts": ["海量", "隆重", "茂盛", "辽阔"], "ans": 0,
             "ex_id": "海量的资讯/信息 = informasi yang sangat banyak. 隆重 = meriah dan khidmat (仪式), 茂盛 = subur (植物), 辽阔 = luas membentang (草原).",
             "ex_en": "海量的资讯/信息 = a huge amount of information. 隆重 = grand (a ceremony), 茂盛 = lush (plants), 辽阔 = vast (grassland)."},
            {"opts": ["分解", "分散", "分裂", "分辨"], "ans": 1,
             "ex_id": "注意力被分散 = perhatian terpecah, pasangan kata tetap. 分解 = mengurai (zat, tugas), 分裂 = terbelah (组织、国家), 分辨 = membedakan.",
             "ex_en": "注意力被分散 = attention is scattered, a fixed pairing. 分解 = to break down (a substance, a task), 分裂 = to split (a group, a country), 分辨 = to tell apart."},
            {"opts": ["心态", "心血", "心得", "心意"], "ans": 2,
             "ex_id": "交流心得 = bertukar hal yang didapat dari membaca/belajar. 心态 = sikap batin, 心血 = jerih payah, 心意 = niat baik (hadiah).",
             "ex_en": "交流心得 = to share what one has learned from reading or study. 心态 = mindset, 心血 = painstaking effort, 心意 = kind regards (a gift)."},
            {"opts": ["享受", "忍受", "承受", "遭受"], "ans": 0,
             "ex_id": "Objeknya 乐趣 (kesenangan) → 享受 (menikmati). 忍受 = menahan (痛苦), 承受 = menanggung (压力), 遭受 = menderita (损失): ketiganya untuk hal buruk.",
             "ex_en": "The object is 乐趣 (pleasure) → 享受 (to enjoy). 忍受 = to put up with (pain), 承受 = to bear (pressure), 遭受 = to suffer (a loss): all three take something bad."},
            {"opts": ["程度", "速度", "风度", "深度"], "ans": 3,
             "ex_id": "思考有深度 = berpikir mendalam, hasil membaca dengan tenang. 程度 = tingkat, 速度 = kecepatan (bertentangan dengan 「慢」), 风度 = pembawaan yang anggun.",
             "ex_en": "思考有深度 = to think in depth, the result of reading quietly. 程度 = degree, 速度 = speed (the opposite of 「慢」), 风度 = graceful bearing."},
        ],
    },
    {
        "kind": "cloze", "gist": True,
        "passage": [
            "提起老字号，许多人想到的是悠久的历史和①的手艺。然而，在竞争激烈的市场上，光靠一个“老”字已经不够了。近几年，一些老字号开始主动求变：有的与年轻设计师合作，推出包装②的新产品；有的走进直播间，由老师傅亲自向网友展示制作过程。",
            "这些尝试让不少老品牌重新③了活力，销售额明显增长。不过也有专家提醒，创新不能④根本。老字号最宝贵的是几代人积累下来的品质和信誉，如果为了追求流量而降低标准，只会⑤消费者的信任。在传统与创新之间找到平衡，才是老字号长久发展的关键。",
        ],
        "id": "Merek lama (老字号): sejarah saja tidak cukup, maka mereka berinovasi dengan kemasan baru dan siaran langsung. Penjualan naik, tetapi inovasi tidak boleh meninggalkan mutu dan nama baik; kuncinya keseimbangan antara tradisi dan pembaruan.",
        "en": "Time-honoured brands (老字号): history alone is no longer enough, so they try new packaging and live streams. Sales grow, but innovation must not leave quality and reputation behind; the key is a balance between tradition and renewal.",
        "items": [
            {"opts": ["精确", "精湛", "精简", "精密"], "ans": 1,
             "ex_id": "手艺精湛 / 精湛的手艺 = keterampilan yang sangat mahir. 精确 = tepat (数字), 精简 = merampingkan (机构), 精密 = presisi (仪器).",
             "ex_en": "手艺精湛 / 精湛的手艺 = superb craftsmanship. 精确 = exact (figures), 精简 = to slim down (an organisation), 精密 = precise (instruments)."},
            {"opts": ["新颖", "新鲜", "生疏", "陌生"], "ans": 0,
             "ex_id": "包装新颖 = kemasan yang baru dan unik (样式、设计、包装 + 新颖). 新鲜 untuk makanan/udara, 生疏 = tidak terlatih, 陌生 = asing, tidak dikenal.",
             "ex_en": "包装新颖 = packaging that is new and original (样式、设计、包装 + 新颖). 新鲜 is for food or air, 生疏 = out of practice, 陌生 = unfamiliar."},
            {"opts": ["散发", "爆发", "焕发", "启发"], "ans": 2,
             "ex_id": "焕发活力 = memancarkan semangat baru, pasangan kata tetap. 散发 = menyebarkan (气味), 爆发 = meletus (战争、火山), 启发 = mengilhami.",
             "ex_en": "焕发活力 = to glow with new vigour, a fixed pairing. 散发 = to give off (a smell), 爆发 = to break out (a war, a volcano), 启发 = to inspire."},
            {"opts": ["脱落", "摆脱", "解脱", "脱离"], "ans": 3,
             "ex_id": "脱离根本 = lepas dari dasar. 脱落 = rontok (头发), 摆脱 = melepaskan diri dari hal buruk (困境), 解脱 = terbebas dari penderitaan.",
             "ex_en": "脱离根本 = to break away from the root. 脱落 = to fall off (hair), 摆脱 = to shake off something bad (a difficulty), 解脱 = to be freed from suffering."},
            {"opts": ["辜负", "亏待", "冤枉", "得罪"], "ans": 0,
             "ex_id": "辜负信任 / 辜负期望 = mengecewakan kepercayaan. 亏待 = memperlakukan orang dengan tidak adil, 冤枉 = menuduh orang yang tidak bersalah, 得罪 = menyinggung orang: ketiganya berobjek orang, bukan 信任.",
             "ex_en": "辜负信任 / 辜负期望 = to let down someone's trust. 亏待 = to treat a person unfairly, 冤枉 = to wrong an innocent person, 得罪 = to offend a person: all three take a person, not 信任."},
        ],
    },
]

HSK6_PRACTICAL = [
    {
        "kind": "compose", "min": 150,
        "prompt": "你在一家公司工作，报名参加了本周日举行的中文水平考试，考点在另一个城市，所以下周一无法上班。请你给部门经理王经理写一封请假邮件，说明请假的原因和时间，并说明工作如何安排。不少于150字。",
        "points": [["王经理"], ["请假"], ["考试"], ["周一", "星期一"], ["工作", "安排", "交接"], ["批准", "同意", "谢谢", "感谢"]],
        "sample": "关于下周一请假一天的申请\n尊敬的王经理：\n您好！\n我报名参加了本周日举行的中文水平考试，考点设在另一个城市，考试结束后当天没有合适的航班返回，因此我想在下周一（12月14日）请假一天，周二正常上班。\n为了不影响部门的工作，我已经做了以下安排：第一，本周五下班前，我会完成手上的测试报告，并发给您审核；第二，周一的例会由同事李明代我参加，会议资料我已经提前交给他；第三，请假期间我的手机保持开机，如有紧急情况，可以随时与我联系。\n这次考试对我提高中文沟通能力、更好地完成工作很有帮助，希望您能批准。给您带来的不便，敬请谅解。\n谢谢！\n此致\n敬礼\n申请人：李文\n12月10日",
        "id": "Kamu bekerja di sebuah perusahaan dan sudah mendaftar ujian kemampuan bahasa Mandarin hari Minggu ini; tempat ujiannya di kota lain, jadi Senin depan kamu tidak bisa masuk kerja. Tulis surel izin kepada manajer departemen, Manajer Wang: alasan dan waktu izin, serta pengaturan pekerjaanmu. Minimal 150 karakter.",
        "en": "You work at a company and have signed up for the Chinese proficiency test this Sunday; the test centre is in another city, so you cannot come to work next Monday. Write a leave request e-mail to your department manager, Manager Wang: the reason, the time, and how your work will be covered. At least 150 characters.",
        "ex_id": "Rangka surel izin: judul (关于……请假的申请) → sapaan hormat (尊敬的王经理：您好！) → alasan + waktu tepat dalam satu kalimat (因此我想在……请假一天) → pengaturan kerja bernomor (第一……第二……) → permohonan sopan (希望您能批准；敬请谅解) → 此致 敬礼 + nama + tanggal. Tiga hal diminta soal: alasan, waktu, pengaturan kerja; jangan ada yang terlewat. Sekitar 12 menit.",
        "ex_en": "Frame of a leave e-mail: subject (关于……请假的申请) → respectful greeting (尊敬的王经理：您好！) → reason + exact time in one sentence (因此我想在……请假一天) → numbered handover (第一……第二……) → polite request (希望您能批准；敬请谅解) → 此致 敬礼 + name + date. The task asks for three things: reason, time, work cover; leave none out. About 12 minutes.",
    },
    {
        "kind": "compose", "min": 150,
        "prompt": "你上周在一家网上商店买了一台打印机，收到后发现无法正常使用，联系客服也一直没有得到答复。请你给这家商店写一封邮件，说明购买的情况和出现的问题，并提出你的要求。不少于150字。",
        "points": [["打印机"], ["订单", "购买", "买"], ["问题", "故障", "无法"], ["客服"], ["退货", "换货", "退款", "更换", "维修"], ["答复", "回复", "处理", "解决"]],
        "sample": "关于打印机质量问题的投诉\n尊敬的店铺负责人：\n您好！\n我于12月3日在贵店购买了一台A300型打印机，订单号为20261203558，12月6日收到货。现将使用中出现的问题说明如下：\n第一，机器开机后屏幕一直显示“错误”，无法打印任何文件。我按照说明书重新安装了两次，问题仍然存在。\n第二，12月7日和8日，我两次通过网页联系贵店客服，并留下了电话号码，但是至今没有得到任何答复。\n这台打印机是我为工作准备的，现在不仅不能使用，还耽误了我的工作进度。因此，我提出以下要求：请贵店在三天内为我更换一台新机器，并承担来回的运费；如果无法更换，请全额退款。\n希望贵店重视这个问题，尽快给我答复。如果问题得不到解决，我将向消费者协会反映。\n顾客：李文\n联系电话：0812-5550-1234\n12月10日",
        "id": "Minggu lalu kamu membeli sebuah printer di toko daring; setelah diterima ternyata tidak bisa dipakai, dan layanan pelanggan tidak kunjung menjawab. Tulis surel kepada toko itu: jelaskan pembelianmu dan masalahnya, lalu sampaikan tuntutanmu. Minimal 150 karakter.",
        "en": "Last week you bought a printer from an online shop; it does not work, and customer service has not answered. Write an e-mail to the shop: describe the purchase and the problem, and state what you want them to do. At least 150 characters.",
        "ex_id": "Rangka surel keluhan: judul (关于……的投诉) → sapaan (尊敬的……：您好！) → fakta pembelian: tanggal, barang, nomor pesanan → masalah bernomor (第一……第二……) → akibatnya → tuntutan yang jelas dengan batas waktu (请贵店在三天内……；如果无法……，请全额退款) → penutup tegas tetapi sopan → nama, kontak, tanggal. Pakai 贵店 untuk “toko Anda”. Sekitar 12 menit.",
        "ex_en": "Frame of a complaint e-mail: subject (关于……的投诉) → greeting (尊敬的……：您好！) → facts of the purchase: date, item, order number → numbered problems (第一……第二……) → the effect on you → a clear demand with a deadline (请贵店在三天内……；如果无法……，请全额退款) → firm but polite close → name, contact, date. Use 贵店 for “your shop”. About 12 minutes.",
    },
]

HSK6_ESSAY = [
    {
        "kind": "compose", "min": 300,
        "prompt": "有人认为，年轻人应该趁年轻去大城市闯一闯；也有人认为，留在家乡发展同样能实现自己的价值。你怎么看？请写一篇文章，谈谈你的看法。不少于300字。",
        "points": [["我认为", "我觉得", "在我看来", "我的看法", "我同意", "我不同意"], ["首先", "第一"], ["其次", "第二", "另外", "此外"], ["当然", "不过", "但是", "然而"], ["总之", "综上所述", "因此", "总的来说"], ["大城市", "家乡"]],
        "sample": "去大城市，还是留在家乡\n毕业以后，是去大城市闯一闯，还是留在家乡发展？这是许多年轻人都要面对的选择。在我看来，选择哪里并不是最重要的，重要的是这个选择是否符合自己的目标和实际情况。\n首先，大城市确实有它的吸引力。那里企业集中，机会多，能接触到最新的技术和各种各样的人。对于想在专业上快速成长的年轻人来说，这样的环境非常宝贵。我有一位同学毕业后去了上海，三年里换了两个项目，眼界和能力都提高得很快。\n其次，留在家乡同样可以有所作为。随着交通和网络的发展，中小城市的产业越来越丰富，生活成本却低得多。我自己就在家乡附近的一家工厂做工程师，工作中同样能学到扎实的技术，下班后还能照顾父母，生活和工作比较平衡。\n当然，两种选择都有代价。大城市房价高、竞争激烈，压力不小；留在家乡，机会相对有限，容易安于现状。因此，无论在哪里，都不能停止学习。\n总之，大城市和家乡没有绝对的好坏之分。年轻人应该先问问自己最看重什么，再做决定，并且为自己的选择负责。只要不断努力，在哪里都能实现自己的价值。",
        "id": "Ada yang berpendapat anak muda sebaiknya merantau ke kota besar selagi muda; ada pula yang berpendapat berkembang di kampung halaman sama-sama bisa mewujudkan nilai diri. Bagaimana pendapatmu? Tulis sebuah karangan. Minimal 300 karakter.",
        "en": "Some say young people should try their luck in a big city while they are young; others say that building a career in one's home town can be just as fulfilling. What do you think? Write an essay giving your view. At least 300 characters.",
        "ex_id": "Rangka lima paragraf: (1) topik + pendapatmu dalam satu kalimat (在我看来……) → (2) 首先 + alasan + contoh orang nyata → (3) 其次 + sisi kedua + contoh dari hidupmu → (4) 当然 + harga dari tiap pilihan → (5) 总之 + ulangi pendapat dengan kata lain. Pendapat “tergantung tujuan” boleh, asalkan dinyatakan jelas di paragraf pertama. Sekitar 30 menit, sisakan 3 menit untuk memeriksa.",
        "ex_en": "Five paragraphs: (1) the topic + your view in one sentence (在我看来……) → (2) 首先 + reason + a real person as example → (3) 其次 + the other side + an example from your life → (4) 当然 + the price of each choice → (5) 总之 + your view again in other words. “It depends on one's goals” is a valid view if you state it clearly in paragraph one. About 30 minutes; keep 3 to check.",
    },
    {
        "kind": "compose", "min": 300,
        "prompt": "如今，很多人习惯通过短视频来获取知识。有人认为这是一种高效的学习方式，也有人认为它让人越来越难以深入思考。你怎么看？请写一篇文章，谈谈你的看法。不少于300字。",
        "points": [["我认为", "我却认为", "我觉得", "在我看来", "我的看法", "我同意", "我不同意"], ["首先", "第一"], ["其次", "第二", "另外", "此外"], ["当然", "不过", "但是", "然而"], ["总之", "综上所述", "因此", "总的来说"], ["短视频", "知识"]],
        "sample": "短视频能代替深入学习吗\n打开手机，三分钟讲完一本书、一分钟学会一个知识点的短视频到处都是。有人说这是高效的学习方式，我却认为，短视频可以作为学习的入口，但是不能代替深入的学习。\n首先，应该承认短视频有它的长处。它形式生动，时间短，能让人利用等车、排队的零碎时间了解新事物。我第一次对中国书法产生兴趣，就是因为看了一段介绍毛笔字的视频。从这个角度看，短视频是一扇很好的窗户。\n其次，知识不等于信息。真正掌握一门知识，需要理解它的来龙去脉，并通过练习把它变成自己的能力。短视频为了吸引观众，往往只给出结论，省略了推理的过程。看的时候觉得什么都懂了，过两天却什么也想不起来。我学中文语法时就有这样的体会：看十个讲解视频，不如自己认真写十个句子。\n另外，长期只看短视频，会让人习惯快速的刺激，越来越没有耐心读完一篇长文章。这种影响比学不到东西更值得警惕。\n当然，这并不是说我们应该拒绝短视频。合理的做法是把它当作起点：看到感兴趣的内容以后，再去找书籍或者课程系统地学习。\n总之，工具本身没有好坏，关键在于怎么使用。让短视频为学习服务，而不是被它带着走，我们才能真正有所收获。",
        "id": "Sekarang banyak orang terbiasa mencari pengetahuan lewat video pendek. Ada yang menganggapnya cara belajar yang efisien, ada pula yang menganggapnya membuat orang makin sulit berpikir mendalam. Bagaimana pendapatmu? Tulis sebuah karangan. Minimal 300 karakter.",
        "en": "Many people now pick up knowledge from short videos. Some call it an efficient way to learn; others say it makes deep thinking harder. What do you think? Write an essay giving your view. At least 300 characters.",
        "ex_id": "Rangka: (1) gambaran singkat + pendapatmu (我却认为……可以……但是不能……) → (2) 首先 akui sisi baiknya + contoh → (3) 其次 alasan utamamu + pengalaman sendiri → (4) 另外 alasan kedua → (5) 当然 batasi pendapatmu, beri jalan tengah → (6) 总之. Mengakui sisi lawan dulu (应该承认……) membuat argumen lebih kuat. Sekitar 30 menit, sisakan 3 menit untuk memeriksa.",
        "ex_en": "Frame: (1) a short picture + your view (我却认为……可以……但是不能……) → (2) 首先 grant the good side + example → (3) 其次 your main reason + your own experience → (4) 另外 a second reason → (5) 当然 limit your claim, give a middle way → (6) 总之. Granting the other side first (应该承认……) makes the argument stronger. About 30 minutes; keep 3 to check.",
    },
]

# Texts added after the first mixed papers were drawn. The build marks them "wave": 2, and the bank leaves
# them out when it rebuilds a paper that was drawn by its round number only.
WAVE_2 = [
    *HSK6_HEARD_2, *HSK6_TALKS_2, *HSK6_INTERVIEWS_2, *HSK6_CLOZE_2, *HSK6_INSERT_2, *HSK6_LONG_2,
    *HSK6_PRACTICAL_2, *HSK6_ESSAY_2,
]
for _block in WAVE_2:
    _block["wave"] = 2

PARTS = {
    2: {"W": {2: blocks_of_five(HSK2_CHARS)}},
    3: {"W": {1: blocks_of_five(HSK3_CHARS)}},
    4: {"W": {2: HSK4_SHORT}},
    5: {"W": {2: HSK5_ESSAY}},
    # The second wave (WAVE_2) is appended after the first: a bank id is the place of a text in its part.
    6: {
        "L": {1: HSK6_HEARD_2, 2: HSK6_TALKS_2, 3: HSK6_INTERVIEWS_2},
        "R": {1: HSK6_CLOZE + HSK6_CLOZE_2, 2: HSK6_INSERT_2, 3: HSK6_LONG_2},
        "W": {1: HSK6_PRACTICAL + HSK6_PRACTICAL_2, 2: HSK6_ESSAY + HSK6_ESSAY_2},
    },
}
