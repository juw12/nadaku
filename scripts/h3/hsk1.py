"""HSK 1 in the HSK 3.0 format: listening 5 + 5 + 5 + 5 (about 12 minutes), reading 5 + 5 + 5 + 5 (20 minutes).
40 questions, layout of the official CTI sample paper, every text original."""
from lib import CHOOSE, block, hear, line, paper, part, pc, pm, read, section

LISTENING = section(
    "L", 12,
    part(1, "pic_choose", ["Dengarkan, lalu pilih gambar yang sesuai.", "Listen and choose the matching picture."],
         block("pic_choose", [
             pc("我想喝水。", ["milk", "glass-water", "apple"], 1, "Saya ingin minum air.", "I want to drink water.", "水"),
             pc("他坐出租车去学校。", ["car-taxi-front", "bus", "bike"], 0, "Dia naik taksi ke sekolah.", "He goes to school by taxi.", "出租车"),
             pc("今天下雨了。", ["sun", "snowflake", "cloud-rain"], 2, "Hari ini hujan.", "It is raining today.", "下雨"),
             pc("妈妈在商店买衣服。", ["book-open", "shirt", "flower"], 1, "Ibu membeli baju di toko.", "Mum is buying clothes in the shop.", "衣服"),
             pc("桌子上有一个苹果。", ["banana", "grape", "apple"], 2, "Di atas meja ada sebuah apel.", "There is an apple on the table.", "苹果"),
         ])),
    part(2, "mc", ["Dengarkan pertanyaannya, lalu pilih jawaban yang cocok.", "Listen to the question and choose the right reply."],
         block("mc", [
             hear("你叫什么名字？", None, ["我是学生。", "我叫李月。", "我很好。"], 1, "Siapa namamu?", "What is your name?",
                  ("叫什么名字 menanyakan nama → 我叫李月.", "叫什么名字 asks for a name → 我叫李月.")),
             hear("你家有几口人？", None, ["四口人。", "四岁。", "四点。"], 0, "Ada berapa orang di keluargamu?", "How many people are there in your family?",
                  ("几口人 dijawab dengan 口人; 岁 = umur, 点 = jam.", "几口人 is answered with 口人; 岁 = age, 点 = o'clock.")),
             hear("现在几点了？", None, ["星期五。", "五块钱。", "五点半。"], 2, "Sekarang jam berapa?", "What time is it now?",
                  ("几点 menanyakan jam → 五点半.", "几点 asks for the time → 五点半.")),
             hear("你爸爸在哪儿工作？", None, ["他是医生。", "他在医院工作。", "他工作很忙。"], 1, "Ayahmu bekerja di mana?", "Where does your father work?",
                  ("在哪儿 menanyakan tempat → 在医院.", "在哪儿 asks for a place → 在医院.")),
             hear("这个杯子多少钱？", None, ["二十块。", "二十个。", "二十岁。"], 0, "Gelas ini berapa harganya?", "How much is this cup?",
                  ("多少钱 menanyakan harga → 块.", "多少钱 asks for a price → 块.")),
         ], stim="question", opts=3)),
    part(3, "pic_match", ["Dengarkan percakapan, lalu pilih gambarnya.", "Listen to the dialogue and choose its picture."],
         block("pic_match", [
             pm(["女：你喜欢小狗吗？", "男：很喜欢，我家有一只小狗。"], 2, "W: Kamu suka anjing? P: Suka sekali, di rumahku ada seekor anjing.", "W: Do you like dogs? M: Very much, we have a dog at home.", "小狗"),
             pm(["男：你怎么去北京？", "女：我坐飞机去。"], 4, "P: Kamu ke Beijing naik apa? W: Aku naik pesawat.", "M: How are you going to Beijing? W: By plane.", "飞机"),
             pm(["女：你在做什么？", "男：我在看书。"], 0, "W: Kamu sedang apa? P: Aku sedang membaca buku.", "W: What are you doing? M: I am reading a book.", "看书"),
             pm(["男：妈妈，我想睡觉了。", "女：好，去睡吧。"], 5, "P: Bu, aku mau tidur. W: Baik, tidurlah.", "M: Mum, I want to go to sleep. W: All right, off you go.", "睡觉"),
             pm(["女：喂，你好！请问王老师在吗？", "男：他不在，他去学校了。"], 1, "W: Halo! Apakah Pak Wang ada? P: Tidak ada, dia pergi ke sekolah.", "W: Hello! Is Mr Wang in? M: No, he has gone to the school.",
                ("喂 dipakai saat menelepon.", "喂 is what you say on the phone.")),
         ], mode="listen", pics=["book-open", "phone-call", "dog", "utensils", "plane", "bed"])),
    part(4, "mc", CHOOSE,
         block("mc", [
             hear("我星期六去朋友家。", "他星期几去朋友家？", ["星期五", "星期六", "星期天"], 1, "Hari Sabtu saya pergi ke rumah teman.", "I am going to my friend's home on Saturday.", "星期六"),
             hear("我女儿今年八岁，她很爱学习。", "女儿今年几岁？", ["六岁", "七岁", "八岁"], 2, "Putri saya tahun ini delapan tahun, dia sangat suka belajar.", "My daughter is eight this year; she loves studying.", "八岁"),
             hear("今天很冷，你多穿点儿衣服。", "今天天气怎么样？", ["很冷", "很热", "下雨"], 0, "Hari ini dingin sekali, pakailah baju lebih banyak.", "It is very cold today, put on more clothes.", "很冷"),
             hear("我们下午三点在学校门口见。", "他们在哪儿见？", ["商店里", "学校门口", "朋友家"], 1, "Kita bertemu pukul tiga sore di depan gerbang sekolah.", "We meet at three in the afternoon at the school gate.", "学校门口"),
             hear("这是我哥哥，他在大学学习中文。", "哥哥学习什么？", ["中文", "电脑", "音乐"], 0, "Ini kakak laki-laki saya, dia belajar bahasa Mandarin di universitas.", "This is my elder brother; he studies Chinese at university.", "学习中文"),
         ], stim="monologue", opts=3)),
)

READING = section(
    "R", 20,
    part(1, "pic_match", ["Pilih gambar yang sesuai dengan kalimat.", "Choose the picture that matches the sentence."],
         block("pic_match", [
             line("我爱吃苹果。", 2, "Saya suka makan apel.", "I love eating apples.", "苹果"),
             line("他们在看电视。", 0, "Mereka sedang menonton televisi.", "They are watching television.", "看电视"),
             line("爸爸开车去上班。", 4, "Ayah berangkat kerja naik mobil.", "Dad drives to work.", "开车"),
             line("孩子们在学校学习。", 3, "Anak-anak belajar di sekolah.", "The children study at school.", "学校"),
             line("这条鱼很大。", 1, "Ikan ini besar sekali.", "This fish is very big.", "鱼"),
         ], mode="read", pics=["tv", "fish", "apple", "school", "car", "milk"])),
    part(2, "match_qa", ["Pilih jawaban yang cocok untuk tiap kalimat.", "Choose the right reply for each line."],
         block("match_qa", [
             line("你什么时候去医院？", 3, "Kapan kamu pergi ke rumah sakit?", "When are you going to the hospital?",
                  ("什么时候 menanyakan waktu → 明天上午八点.", "什么时候 asks for a time → 明天上午八点.")),
             line("那个人是谁？", 1, "Siapa orang itu?", "Who is that person?", ("谁 menanyakan orang → 她是我的中文老师.", "谁 asks about a person → 她是我的中文老师.")),
             line("我的书在哪儿？", 4, "Buku saya di mana?", "Where is my book?", ("在哪儿 menanyakan tempat → 在桌子上.", "在哪儿 asks for a place → 在桌子上.")),
             line("谢谢你！", 2, "Terima kasih!", "Thank you!", ("谢谢 dijawab 不客气.", "谢谢 is answered with 不客气.")),
             line("你怎么去学校？", 5, "Kamu ke sekolah naik apa?", "How do you get to school?", ("怎么去 menanyakan cara → 坐公共汽车.", "怎么去 asks how → 坐公共汽车.")),
         ], opts=["我很好，谢谢。", "她是我的中文老师。", "不客气。", "明天上午八点。", "在桌子上。", "我坐公共汽车去。"])),
    part(3, "fill_bank", ["Pilih kata yang tepat untuk tiap bagian kosong.", "Choose the right word for each blank."],
         block("fill_bank", [
             line("认识你很（ ）。", 2, "Senang berkenalan denganmu.", "Very glad to meet you.", ("很 + kata sifat: 很高兴.", "很 + adjective: 很高兴.")),
             line("你想（ ）茶吗？", 0, "Kamu mau minum teh?", "Would you like some tea?", ("茶 diminum: 喝茶.", "Tea is drunk: 喝茶.")),
             line("我买了三（ ）书。", 3, "Saya membeli tiga buku.", "I bought three books.", ("Kata bantu bilangan untuk buku: 本.", "The measure word for books: 本.")),
             line("我今天（ ）去学校。", 4, "Hari ini saya tidak pergi ke sekolah.", "I did not go to school today.", ("没 + kata kerja = tidak (sudah lewat).", "没 + verb = did not.")),
             line("他在（ ）电话。", 5, "Dia sedang menelepon.", "He is on the phone.", ("打电话 = menelepon.", "打电话 = to make a phone call.")),
         ], bank=["喝", "岁", "高兴", "本", "没", "打"])),
    part(4, "mc", ["Baca teksnya, lalu jawab pertanyaan ★.", "Read the text and answer the ★ question."],
         block("mc", [
             read("我叫大卫，是美国人。我现在在北京学习汉语，我有很多中国朋友。", "★ 大卫现在在哪儿？", ["美国", "北京", "上海"], 1,
                  "Nama saya David, orang Amerika. Sekarang saya belajar bahasa Mandarin di Beijing; saya punya banyak teman orang Tiongkok.",
                  "My name is David and I am American. I am now studying Chinese in Beijing; I have many Chinese friends.", "我现在在北京学习汉语"),
             read("今天是星期天，不上课。上午我和妈妈去商店买东西，下午在家看电视。", "★ 他下午做什么？", ["看电视", "买东西", "上课"], 0,
                  "Hari ini Minggu, tidak ada pelajaran. Pagi saya dan ibu berbelanja di toko, sore menonton televisi di rumah.",
                  "Today is Sunday, no class. In the morning Mum and I go shopping; in the afternoon I watch television at home.", "下午在家看电视"),
             read("我家有三口人：爸爸、妈妈和我。爸爸是医生，妈妈是老师，我是学生。", "★ 妈妈做什么工作？", ["医生", "学生", "老师"], 2,
                  "Keluarga saya tiga orang: ayah, ibu dan saya. Ayah dokter, ibu guru, saya pelajar.",
                  "There are three of us at home: Dad, Mum and me. Dad is a doctor, Mum is a teacher, I am a student.", "妈妈是老师"),
             read("小猫在椅子下面，小狗在桌子上面。它们都很漂亮。", "★ 小猫在哪儿？", ["桌子上面", "椅子下面", "椅子上面"], 1,
                  "Kucing kecil ada di bawah kursi, anjing kecil di atas meja. Keduanya cantik.",
                  "The kitten is under the chair, the puppy is on the table. They are both pretty.", "小猫在椅子下面"),
             read("明天是我的生日。朋友们来我家，我们一起吃饭、喝茶。我很高兴。", "★ 明天他们在哪儿吃饭？", ["饭店", "学校", "他家"], 2,
                  "Besok ulang tahun saya. Teman-teman datang ke rumah saya, kami makan dan minum teh bersama. Saya senang sekali.",
                  "Tomorrow is my birthday. My friends are coming to my home; we will eat and drink tea together. I am very happy.", "朋友们来我家"),
         ], stim="read_short", opts=3)),
)

PAPER = paper(1, 2, LISTENING, READING)
