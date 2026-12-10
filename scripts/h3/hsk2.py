"""HSK 2 in the HSK 3.0 format: listening 5 + 10 + 10 (about 17 minutes), reading 5 + 5 + 10 + 5 (25 minutes),
writing 5 + 5 (10 minutes). 60 questions, layout of the official CTI sample paper, every text original."""
from lib import CHOOSE, block, char, hear, line, paper, part, pc, pm, read, section

MATCH_PIC = ["Dengarkan percakapan, lalu pilih gambarnya.", "Listen to the dialogue and choose its picture."]
MATCH_LINE = ["Pilih kalimat yang berhubungan dengan tiap kalimat.", "Choose the sentence that goes with each line."]

LISTENING = section(
    "L", 17,
    part(1, "pic_choose", ["Dengarkan, lalu pilih gambar yang sesuai.", "Listen and choose the matching picture."],
         block("pic_choose", [
             pc("弟弟每天早上喝一杯牛奶。", ["coffee", "milk", "glass-water"], 1, "Adik laki-laki minum segelas susu tiap pagi.", "My little brother drinks a glass of milk every morning.", "牛奶"),
             pc("外面下雪了，真漂亮！", ["snowflake", "cloud-rain", "sun"], 0, "Di luar turun salju, indah sekali!", "It is snowing outside, how pretty!", "下雪"),
             pc("我的手表找不到了。", ["glasses", "smartphone", "watch"], 2, "Jam tangan saya tidak ketemu.", "I cannot find my watch.", "手表"),
             pc("姐姐送给我一件礼物。", ["gift", "flower", "cake-slice"], 0, "Kakak perempuan memberi saya sebuah hadiah.", "My elder sister gave me a present.", "礼物"),
             pc("他每天骑自行车上班。", ["bus", "bike", "car"], 1, "Dia tiap hari naik sepeda ke kantor.", "He cycles to work every day.", "骑自行车"),
         ])),
    part(2, "pic_match", MATCH_PIC,
         block("pic_match", [
             pm(["男：你哪儿不舒服？", "女：我头疼，想去医院看看。"], 2, "P: Bagian mana yang tidak enak? W: Kepalaku sakit, aku mau ke rumah sakit.", "M: Where does it hurt? W: I have a headache; I want to go to the hospital.", "医院"),
             pm(["女：晚饭好了吗？", "男：快了，我正在做呢。"], 5, "W: Makan malam sudah siap? P: Sebentar lagi, aku sedang memasak.", "W: Is dinner ready? M: Nearly, I am cooking it now.",
                ("晚饭……正在做 = sedang memasak.", "晚饭……正在做 = cooking dinner.")),
             pm(["男：你每天都来运动吗？", "女：对，运动对身体好。"], 4, "P: Kamu tiap hari berolahraga di sini? W: Ya, olahraga baik untuk badan.", "M: Do you come to exercise every day? W: Yes, exercise is good for you.", "运动"),
             pm(["女：外面下雨了，你带伞了吗？", "男：带了，在我包里。"], 1, "W: Di luar hujan, kamu bawa payung? P: Bawa, ada di tasku.", "W: It is raining outside, did you bring an umbrella? M: Yes, it is in my bag.", "伞"),
             pm(["男：你在看什么？", "女：今天的报纸，你要看吗？"], 0, "P: Kamu baca apa? W: Koran hari ini, mau baca?", "M: What are you reading? W: Today's paper, do you want it?", "报纸"),
         ], mode="listen", pics=["newspaper", "umbrella", "hospital", "ship", "dumbbell", "cooking-pot"]),
         block("pic_match", [
             pm(["女：公共汽车来了，我们上车吧。", "男：好，快走。"], 4, "W: Busnya datang, ayo naik. P: Baik, cepat.", "W: The bus is here, let's get on. M: OK, quick.", "公共汽车"),
             pm(["男：你想喝点儿什么？", "女：一杯咖啡，谢谢。"], 0, "P: Mau minum apa? W: Secangkir kopi, terima kasih.", "M: What would you like to drink? W: A cup of coffee, thanks.", "咖啡"),
             pm(["女：这些衣服要洗吗？", "男：要，我正要洗衣服呢。"], 3, "W: Baju-baju ini mau dicuci? P: Ya, aku baru mau mencuci.", "W: Do these clothes need washing? M: Yes, I was just about to do the washing.", "洗衣服"),
             pm(["男：电影票买到了吗？", "女：买到了，两张，晚上七点的。"], 1, "P: Tiket filmnya sudah dapat? W: Sudah, dua lembar, yang pukul tujuh malam.", "M: Did you get the film tickets? W: Yes, two, for seven this evening.", "电影票"),
             pm(["女：你的小狗真可爱，它几岁了？", "男：两岁了。"], 2, "W: Anjingmu lucu sekali, umurnya berapa? P: Dua tahun.", "W: Your dog is so cute, how old is it? M: Two.", "小狗"),
         ], mode="listen", pics=["coffee", "ticket", "dog", "washing-machine", "bus", "fish"])),
    part(3, "mc", CHOOSE,
         block("mc", [
             hear(["男：你今天怎么来得这么早？", "女：我今天没坐公共汽车，是打车来的。"], "女的今天怎么来的？", ["走路", "坐出租车", "坐公共汽车"], 1,
                  "P: Kok hari ini datang pagi sekali? W: Hari ini aku tidak naik bus, aku naik taksi.", "M: Why are you so early today? W: I did not take the bus today, I came by taxi.",
                  ("打车 = naik taksi = 坐出租车.", "打车 = to take a taxi = 坐出租车.")),
             hear(["女：服务员，这件衣服有红色的吗？", "男：对不起，红色的卖完了，只有白色和黑色的。"], "现在没有什么颜色的？", ["红色", "白色", "黑色"], 0,
                  "W: Mas, baju ini ada yang merah? P: Maaf, yang merah habis, tinggal putih dan hitam.", "W: Excuse me, do you have this in red? M: Sorry, red is sold out; only white and black.", "红色的卖完了"),
             hear(["男：你弟弟比你高吗？", "女：他比我高多了，他一米八，我才一米六。"], "弟弟多高？", ["一米六", "一米七", "一米八"], 2,
                  "P: Adikmu lebih tinggi darimu? W: Jauh lebih tinggi; dia 1,8 meter, aku baru 1,6.", "M: Is your brother taller than you? W: Much taller; he is 1.8 m, I am only 1.6.", "他一米八"),
             hear(["女：明天的考试你准备好了吗？", "男：还没有，我今晚要在家复习。"], "男的今晚做什么？", ["准备考试", "看电影", "去朋友家"], 0,
                  "W: Ujian besok sudah siap? P: Belum, malam ini aku mau belajar di rumah.", "W: Are you ready for tomorrow's exam? M: Not yet, I am going to revise at home tonight.",
                  ("今晚要在家复习 = menyiapkan ujian.", "今晚要在家复习 = getting ready for the exam.")),
             hear(["男：我们几点出发去机场？", "女：飞机十点起飞，我们七点半走吧。"], "他们几点出发？", ["十点", "七点半", "七点"], 1,
                  "P: Jam berapa kita berangkat ke bandara? W: Pesawat terbang pukul sepuluh, kita berangkat setengah delapan saja.", "M: When do we leave for the airport? W: The plane takes off at ten; let's go at half past seven.",
                  ("七点半走; 十点 adalah jam pesawat.", "七点半走; 十点 is when the plane leaves.")),
         ], stim="dialogue2", opts=3),
         block("mc", [
             hear(["女：你觉得这个房间怎么样？", "男：很大，也很干净，就是离公司有点儿远。"], "男的觉得房间怎么样？", ["太小了", "不干净", "离公司远"], 2,
                  "W: Menurutmu kamar ini bagaimana? P: Besar, bersih juga, hanya agak jauh dari kantor.", "W: What do you think of this room? M: Big and clean too, only a bit far from the office.", "离公司有点儿远"),
             hear(["男：你妹妹在哪儿工作？", "女：她以前在学校教书，现在在一家医院上班。"], "妹妹现在在哪儿工作？", ["学校", "医院", "公司"], 1,
                  "P: Adikmu bekerja di mana? W: Dulu mengajar di sekolah, sekarang bekerja di sebuah rumah sakit.", "M: Where does your sister work? W: She used to teach at a school; now she works at a hospital.",
                  ("现在在一家医院上班; 学校 itu dulu (以前).", "现在在一家医院上班; the school was before (以前).")),
             hear(["女：这个西瓜怎么卖？", "男：三块钱一斤，这个五斤，十五块。"], "西瓜一共多少钱？", ["十五块", "五块", "三块"], 0,
                  "W: Semangka ini berapa? P: Tiga yuan setengah kilo; yang ini dua setengah kilo, lima belas yuan.", "W: How much is this watermelon? M: Three yuan a jin; this one is five jin, fifteen yuan.", "十五块"),
             hear(["男：你怎么不吃了？菜不好吃吗？", "女：很好吃，但是我已经吃饱了。"], "女的为什么不吃了？", ["菜不好吃", "她生病了", "她吃饱了"], 2,
                  "P: Kok berhenti makan? Tidak enak? W: Enak sekali, tapi aku sudah kenyang.", "M: Why have you stopped eating? Is the food bad? W: It is delicious, but I am already full.", "我已经吃饱了"),
             hear(["女：你旁边那个人是你哥哥吗？", "男：不是，他是我同学，我哥哥今天没来。"], "男的旁边是谁？", ["他哥哥", "他同学", "他老师"], 1,
                  "W: Orang di sebelahmu itu kakakmu? P: Bukan, dia teman sekelasku; kakakku hari ini tidak datang.", "W: Is the person next to you your brother? M: No, he is my classmate; my brother did not come today.", "他是我同学"),
         ], stim="dialogue2", opts=3)),
)

READING = section(
    "R", 25,
    part(1, "pic_match", ["Pilih gambar yang sesuai dengan kalimat.", "Choose the picture that matches the sentence."],
         block("pic_match", [
             line("树上有两只小鸟，它们在唱歌。", 2, "Di pohon ada dua ekor burung kecil, mereka sedang bernyanyi.", "There are two little birds in the tree; they are singing.", "小鸟"),
             line("冰箱里有很多水果和牛奶。", 4, "Di kulkas ada banyak buah dan susu.", "There is a lot of fruit and milk in the fridge.", "冰箱"),
             line("周末我们去爬山，好吗？", 5, "Akhir pekan kita mendaki gunung, ya?", "Shall we go hiking at the weekend?", "爬山"),
             line("妈妈去超市买了很多东西。", 1, "Ibu pergi ke supermarket dan membeli banyak barang.", "Mum went to the supermarket and bought a lot.", "超市买了很多东西"),
             line("我早上六点就起床了，太阳刚出来。", 0, "Saya sudah bangun pukul enam pagi, matahari baru terbit.", "I got up at six in the morning; the sun had just come up.", "太阳刚出来"),
         ], mode="read", pics=["sunrise", "shopping-cart", "bird", "music", "refrigerator", "mountain"])),
    part(2, "fill_bank", ["Pilih kata yang tepat untuk tiap bagian kosong.", "Choose the right word for each blank."],
         block("fill_bank", [
             line("这（ ）衣服很漂亮，我想买。", 0, "Baju ini cantik sekali, saya ingin membelinya.", "This piece of clothing is lovely; I want to buy it.", ("Kata bantu bilangan untuk baju: 件.", "The measure word for clothes: 件.")),
             line("我来（ ）一下，这是我的同事小李。", 2, "Saya perkenalkan, ini rekan kerja saya, Xiao Li.", "Let me introduce you: this is my colleague Xiao Li.", ("介绍一下 = memperkenalkan.", "介绍一下 = to introduce.")),
             line("他（ ）到北京了，你不用去接他。", 1, "Dia sudah sampai di Beijing, kamu tidak perlu menjemputnya.", "He has already reached Beijing; you need not pick him up.", ("已经……了 = sudah.", "已经……了 = already.")),
             line("银行就在学校（ ）。", 4, "Bank ada tepat di sebelah sekolah.", "The bank is right next to the school.", ("在 + tempat + 旁边 = di sebelah.", "在 + place + 旁边 = next to.")),
             line("这家店的水果又好又（ ）。", 3, "Buah di toko ini bagus dan murah.", "The fruit in this shop is both good and cheap.", ("又……又…… menyambung dua kata sifat: 又好又便宜.", "又……又…… joins two adjectives: 又好又便宜.")),
         ], bank=["件", "已经", "介绍", "便宜", "旁边", "因为"])),
    part(3, "match_qa", MATCH_LINE,
         block("match_qa", [
             line("你和小王以前就认识吗？", 3, "Kamu dan Xiao Wang sudah lama saling kenal?", "Did you and Xiao Wang know each other before?", "我们是去年认识的"),
             line("这个手机三千块。", 4, "Ponsel ini tiga ribu yuan.", "This phone is three thousand yuan.", ("Harga → 太贵了，可以便宜一点儿吗？", "A price → 太贵了，可以便宜一点儿吗？")),
             line("对不起，我来晚了，车已经开走了。", 2, "Maaf, saya terlambat, busnya sudah berangkat.", "Sorry, I am late and the bus has gone.", ("对不起 → 没关系; 车 → 下一辆.", "对不起 → 没关系; 车 → 下一辆.")),
             line("你爸爸呢？我有事情找他。", 0, "Ayahmu mana? Saya ada perlu dengannya.", "Where is your father? I need to see him.", "他正在房间里休息呢"),
             line("你帮我去买两瓶水，好吗？", 1, "Tolong belikan dua botol air, ya?", "Could you go and buy me two bottles of water?", "好的，我马上就去"),
         ], opts=["他正在房间里休息呢。", "好的，我马上就去。", "没关系，我们可以坐下一辆。", "是的，我们是去年认识的。", "太贵了，可以便宜一点儿吗？", "我也不知道，你问问老师吧。"]),
         block("match_qa", [
             line("我家离公司很近。", 2, "Rumah saya dekat dengan kantor.", "My home is close to the office.", ("很近 → 走路去上班.", "很近 → 走路去上班.")),
             line("昨天晚上我看球赛看到十二点。", 0, "Tadi malam saya menonton pertandingan sampai pukul dua belas.", "Last night I watched the match until twelve.", ("看到十二点 → 所以今天起得很晚.", "看到十二点 → 所以今天起得很晚.")),
             line("我不知道小红明天来不来。", 4, "Saya tidak tahu apakah Xiao Hong besok datang.", "I do not know whether Xiao Hong is coming tomorrow.", ("不知道 → 你可以打电话问问她.", "不知道 → 你可以打电话问问她.")),
             line("大卫在中国住了五年。", 5, "David sudah lima tahun tinggal di Tiongkok.", "David has lived in China for five years.", ("住了五年 → 他的中文说得非常好.", "住了五年 → 他的中文说得非常好.")),
             line("你的身体怎么样了？", 1, "Bagaimana kesehatanmu sekarang?", "How are you feeling now?", ("身体怎么样 → 吃了药以后好多了.", "身体怎么样 → 吃了药以后好多了.")),
         ], opts=["所以今天起得很晚。", "吃了药以后好多了。", "我每天都走路去上班。", "希望明天是个晴天。", "你可以打电话问问她。", "他的中文说得非常好。"])),
    part(4, "mc", ["Baca teksnya, lalu jawab pertanyaan ★.", "Read the text and answer the ★ question."],
         block("mc", [
             read("我每天早上七点起床，先去跑步，然后吃早饭。八点半我坐地铁去公司上班。", "★ 他起床以后先做什么？", ["吃早饭", "跑步", "坐地铁"], 1,
                  "Saya bangun pukul tujuh tiap pagi, lari dulu, lalu sarapan. Pukul setengah sembilan saya naik kereta bawah tanah ke kantor.",
                  "I get up at seven every morning, go running first and then have breakfast. At half past eight I take the underground to the office.", "先去跑步"),
             read("这家饭馆的菜很好吃，也不贵，就是人太多了，每次来都要等很长时间。", "★ 这家饭馆怎么样？", ["菜很贵", "人很少", "要等很久"], 2,
                  "Masakan rumah makan ini enak dan tidak mahal, hanya saja terlalu ramai; tiap kali datang harus menunggu lama.",
                  "The food at this restaurant is tasty and not dear, only it is too crowded; every time you have to wait a long while.", "每次来都要等很长时间"),
             read("昨天是妹妹的生日，我送给她一本书，爸爸妈妈送给她一个新手机。她高兴极了。", "★ 谁送给妹妹手机？", ["爸爸妈妈", "我", "同学"], 0,
                  "Kemarin ulang tahun adik perempuan saya. Saya memberinya sebuah buku, ayah dan ibu memberinya ponsel baru. Dia senang sekali.",
                  "Yesterday was my sister's birthday. I gave her a book; Mum and Dad gave her a new phone. She was delighted.", "爸爸妈妈送给她一个新手机"),
             read("小明，我今天下班晚，你放学以后自己先回家。冰箱里有牛奶和面包，饿了可以先吃一点儿。", "★ 说话人最可能是小明的：", ["老师", "妈妈", "同学"], 1,
                  "Xiao Ming, hari ini aku pulang kerja telat; sepulang sekolah kamu pulang sendiri dulu. Di kulkas ada susu dan roti, kalau lapar makan dulu sedikit.",
                  "Xiao Ming, I finish work late today; go home by yourself after school. There is milk and bread in the fridge; have some if you are hungry.",
                  ("下班, 回家, 冰箱里有…… = orang serumah yang bekerja → ibu.", "下班, 回家, 冰箱里有…… = someone at home who works → his mother.")),
             read("下个月我要去上海旅游。听说那儿的夏天非常热，所以我只带了几件衬衫，没带大衣。", "★ 上海的夏天怎么样？", ["很冷", "常下雪", "很热"], 2,
                  "Bulan depan saya akan berwisata ke Shanghai. Katanya musim panas di sana panas sekali, jadi saya hanya membawa beberapa kemeja, tanpa mantel.",
                  "Next month I am going to Shanghai on holiday. I hear the summer there is very hot, so I am taking only a few shirts and no coat.", "那儿的夏天非常热"),
         ], stim="read_short", opts=3)),
)

WRITING = section(
    "W", 10,
    part(1, "fill_bank", ["Pilih bagian yang melengkapi karakter untuk pinyin itu.", "Choose the component that completes the character for the pinyin."],
         block("fill_bank", [
             line("我 māma 是医生。　mā ＝（ ）＋ 马", 2, "Ibu saya dokter. (mā: 女 + 马 = 妈)", "My mum is a doctor. (mā: 女 + 马 = 妈)", ("妈: 女 (perempuan) + 马 (bunyi mǎ).", "妈: 女 (woman) + 马 (the sound mǎ).")),
             line("你想 hē 茶吗？　hē ＝（ ）＋ 曷", 1, "Kamu mau minum teh? (hē: 口 + 曷 = 喝)", "Would you like some tea? (hē: 口 + 曷 = 喝)", ("喝: minum memakai mulut → 口.", "喝: you drink with the mouth → 口.")),
             line("她会 shuō 汉语。　shuō ＝（ ）＋ 兑", 3, "Dia bisa berbahasa Mandarin. (shuō: 讠 + 兑 = 说)", "She can speak Chinese. (shuō: 讠 + 兑 = 说)", ("说: berbicara → 讠 (kata-kata).", "说: speaking → 讠 (speech).")),
             line("我每天 xǐ 衣服。　xǐ ＝（ ）＋ 先", 0, "Saya mencuci baju tiap hari. (xǐ: 氵 + 先 = 洗)", "I wash clothes every day. (xǐ: 氵 + 先 = 洗)", ("洗: mencuci memakai air → 氵.", "洗: you wash with water → 氵.")),
             line("他在 dǎ 电话。　dǎ ＝（ ）＋ 丁", 4, "Dia sedang menelepon. (dǎ: 扌 + 丁 = 打)", "He is on the phone. (dǎ: 扌 + 丁 = 打)", ("打: gerakan tangan → 扌.", "打: a hand action → 扌.")),
         ], bank=["氵", "口", "女", "讠", "扌", "饣"], nopy=True)),
    part(2, "char_write", ["Tulis karakter sesuai pinyin.", "Write the character for the pinyin."],
         block("char_write", [
             char("我每天坐公共汽（ ）去学校。", "chē", "车", "Saya naik bus ke sekolah tiap hari.", "I take the bus to school every day.", ("公共汽车 = bus.", "公共汽车 = bus.")),
             char("今天（ ）气很好。", "tiān", "天", "Hari ini cuacanya bagus.", "The weather is fine today.", ("天气 = cuaca.", "天气 = weather.")),
             char("我（ ）朋友去看电影。", "hé", "和", "Saya pergi menonton film dengan teman.", "I am going to the cinema with a friend.", ("和 = dan / dengan.", "和 = and / with.")),
             char("桌子上有三本（ ）。", "shū", "书", "Di atas meja ada tiga buku.", "There are three books on the table.", ("本 adalah kata bantu bilangan untuk 书.", "本 is the measure word for 书.")),
             char("你明天（ ）点来？", "jǐ", "几", "Besok kamu datang jam berapa?", "What time are you coming tomorrow?", ("几点 = jam berapa.", "几点 = what time.")),
         ])),
)

PAPER = paper(2, 2, LISTENING, READING, WRITING)
