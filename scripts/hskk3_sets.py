"""Speaking sets for HSK 3, 4 and 5 in the HSK 3.0 format (data for build_hskk3.py).

Written for Nadaku after the shape of the official sample papers (parts, number of items, times);
none of these items is an official test item.
"""

# HSK 3: 听后重复 8 sentences, 看图说话 5 pictures (a few sentences each), 回答问题 2 questions.
SETS_H3 = {
    "A": {
        "repeat": [
            {"zh": "我每天早上七点起床。", "id": "Saya bangun jam tujuh setiap pagi.", "en": "I get up at seven every morning."},
            {"zh": "这件衣服比那件便宜。", "id": "Baju ini lebih murah daripada yang itu.", "en": "This piece of clothing is cheaper than that one."},
            {"zh": "请把窗户打开。", "id": "Tolong buka jendelanya.", "en": "Please open the window."},
            {"zh": "他已经在这儿住了三年了。", "id": "Dia sudah tinggal di sini selama tiga tahun.", "en": "He has lived here for three years already."},
            {"zh": "我一边吃饭，一边看电视。", "id": "Saya makan sambil menonton televisi.", "en": "I eat while watching television."},
            {"zh": "如果明天下雨，我们就不去了。", "id": "Kalau besok hujan, kita tidak jadi pergi.", "en": "If it rains tomorrow, we will not go."},
            {"zh": "你的汉语说得越来越好了。", "id": "Bahasa Mandarinmu makin lama makin bagus.", "en": "Your Chinese is getting better and better."},
            {"zh": "虽然工作很忙，但是他每天都锻炼身体。", "id": "Walaupun pekerjaannya sibuk, dia berolahraga setiap hari.", "en": "Although work is busy, he exercises every day."},
        ],
        "picture": [
            {"pics": ["cooking-pot", "utensils"], "id": "Seseorang memasak di dapur.", "en": "Someone is cooking in the kitchen.",
             "model": "妈妈正在厨房里做饭。她做的菜非常好吃，我们一家人都很喜欢。"},
            {"pics": ["cloud-rain", "umbrella"], "id": "Hujan deras; seseorang berjalan dengan payung.", "en": "Heavy rain; someone walks with an umbrella.",
             "model": "外面下大雨了。他打着伞，走路去公司上班。"},
            {"pics": ["bike", "tree-deciduous"], "id": "Bersepeda ke taman pada akhir pekan.", "en": "A bike ride to the park at the weekend.",
             "model": "周末天气很好。他骑着自行车去公园玩儿，觉得很舒服。"},
            {"pics": ["stethoscope", "pill"], "id": "Sakit flu; dokter memberi obat.", "en": "A cold; the doctor gives medicine.",
             "model": "他感冒了，头很疼。医生让他按时吃药，多喝水，好好休息。"},
            {"pics": ["cake-slice", "gift"], "id": "Ulang tahun: kue dan hadiah dari teman-teman.", "en": "A birthday: cake and presents from friends.",
             "model": "今天是她的生日。朋友们送给她很多礼物，还和她一起吃了蛋糕。"},
        ],
        "open": [
            {
                "zh": "请介绍一下你最好的朋友。",
                "id": "Perkenalkan sahabat terbaikmu.",
                "en": "Please introduce your best friend.",
                "model": "我最好的朋友叫小明。我们是中学同学，认识已经十年了。他个子很高，眼睛大大的，很爱笑。他的爱好是打篮球和听音乐，我们周末常常一起去公园运动。小明对人非常热情。有一次我生病了，他每天来看我，还帮我复习上课的内容，我很感动。现在我们不在一个城市工作，见面的机会不多，但是我们经常打电话、发消息。我觉得有这样的朋友是一件很幸福的事。",
            },
            {
                "zh": "你周末一般做什么？为什么？",
                "id": "Biasanya kamu melakukan apa pada akhir pekan? Kenapa?",
                "en": "What do you usually do at the weekend? Why?",
                "model": "我周末一般不工作，喜欢做一些让自己放松的事情。星期六上午，我常常先打扫房间、洗衣服，因为平时太忙，没有时间做。下午我会去体育馆打羽毛球，或者去公园跑步。运动以后，我觉得身体很舒服，心情也好了。星期天我喜欢在家看书、看电影，有时候也跟朋友一起吃饭、聊天。我觉得周末应该好好休息，这样新的一个星期才有精神工作和学习。",
            },
        ],
    },
    "B": {
        "repeat": [
            {"zh": "我们明天下午三点见面。", "id": "Kita bertemu besok jam tiga sore.", "en": "We will meet at three tomorrow afternoon."},
            {"zh": "她唱歌唱得非常好听。", "id": "Dia bernyanyi dengan sangat merdu.", "en": "She sings very beautifully."},
            {"zh": "桌子上放着一本书。", "id": "Di atas meja ada sebuah buku.", "en": "There is a book lying on the table."},
            {"zh": "我还没去过那个地方。", "id": "Saya belum pernah pergi ke tempat itu.", "en": "I have not been to that place yet."},
            {"zh": "这个问题我听不懂。", "id": "Saya tidak mengerti pertanyaan ini.", "en": "I do not understand this question."},
            {"zh": "你先休息一下，然后再工作。", "id": "Istirahat dulu sebentar, baru bekerja lagi.", "en": "Rest for a moment first, then go on working."},
            {"zh": "因为感冒了，所以他没来上课。", "id": "Karena flu, dia tidak datang ke kelas.", "en": "Because he caught a cold, he did not come to class."},
            {"zh": "除了苹果以外，我还喜欢吃香蕉。", "id": "Selain apel, saya juga suka makan pisang.", "en": "Besides apples, I also like to eat bananas."},
        ],
        "picture": [
            {"pics": ["shopping-cart", "apple"], "id": "Berbelanja di supermarket.", "en": "Shopping at the supermarket.",
             "model": "她在超市买东西。她买了一些苹果和牛奶，一共花了五十块钱。"},
            {"pics": ["book-open", "lamp"], "id": "Belajar di kamar pada malam hari.", "en": "Studying in the room in the evening.",
             "model": "晚上，他在房间里看书。明天有考试，所以他学习得很认真。"},
            {"pics": ["train-front", "ticket"], "id": "Naik kereta untuk berwisata; tiket sudah dibeli.", "en": "A trip by train; the tickets are bought.",
             "model": "他们打算坐火车去旅游。票已经买好了，火车上午九点出发。"},
            {"pics": ["dog", "footprints"], "id": "Berjalan-jalan dengan anjing setelah makan malam.", "en": "A walk with the dog after dinner.",
             "model": "每天吃完晚饭，爷爷都带着小狗出去散步。小狗跑得很快。"},
            {"pics": ["laptop", "coffee"], "id": "Bekerja dengan komputer sambil minum kopi.", "en": "Working at the computer with a coffee.",
             "model": "她一边喝咖啡，一边用电脑工作。她今天有很多事情要做。"},
        ],
        "open": [
            {
                "zh": "请介绍一下你住的城市。",
                "id": "Perkenalkan kota tempat tinggalmu.",
                "en": "Please introduce the city you live in.",
                "model": "我住的城市不太大，但是很漂亮。城市的中间有一条河，河边有很多树和花，早上和晚上都有人在那儿散步、跑步。这里的交通很方便，坐公共汽车或者地铁，去哪儿都不远。我最喜欢这里的夏天，天气不太热，晚上可以和朋友在外面吃饭、聊天。这里的人也很热情，如果你不认识路，他们会很愿意帮助你。虽然这个城市没有北京、上海那么有名，但是我觉得住在这儿很舒服。",
            },
            {
                "zh": "你喜欢什么运动？为什么？",
                "id": "Olahraga apa yang kamu sukai? Kenapa?",
                "en": "What sport do you like? Why?",
                "model": "我最喜欢的运动是游泳。我是十岁的时候开始学游泳的，那时候爸爸每个周末都带我去游泳馆。一开始我很害怕，不敢下水，后来在老师的帮助下，我慢慢学会了。我喜欢游泳有两个原因。第一，游泳对身体很好，游完以后，我觉得很轻松，晚上睡得也好。第二，游泳的时候，我可以不想工作和学习的事情，心情会变得很好。现在我每个星期游两次，每次差不多一个小时。",
            },
        ],
    },
    "C": {
        "repeat": [
            {"zh": "今天比昨天冷多了。", "id": "Hari ini jauh lebih dingin daripada kemarin.", "en": "Today is much colder than yesterday."},
            {"zh": "我的手机被弟弟拿走了。", "id": "Ponsel saya dibawa pergi oleh adik laki-laki saya.", "en": "My phone was taken away by my younger brother."},
            {"zh": "他正在给朋友打电话。", "id": "Dia sedang menelepon temannya.", "en": "He is phoning a friend right now."},
            {"zh": "我对中国文化很感兴趣。", "id": "Saya sangat tertarik pada budaya Tiongkok.", "en": "I am very interested in Chinese culture."},
            {"zh": "你能帮我拿一下行李吗？", "id": "Bisakah kamu membantu membawakan koper saya?", "en": "Could you help me carry my luggage?"},
            {"zh": "这本书我看了两遍。", "id": "Buku ini sudah saya baca dua kali.", "en": "I have read this book twice."},
            {"zh": "我们是坐火车去北京的。", "id": "Kami pergi ke Beijing naik kereta.", "en": "We went to Beijing by train."},
            {"zh": "她又会说汉语，又会说英语。", "id": "Dia bisa berbahasa Mandarin dan juga bahasa Inggris.", "en": "She can speak both Chinese and English."},
        ],
        "picture": [
            {"pics": ["plane", "map"], "id": "Naik pesawat untuk berwisata dengan rencana perjalanan.", "en": "A flight for a holiday, with a travel plan.",
             "model": "他们坐飞机去中国旅游。他们打算先去北京，然后再去上海。"},
            {"pics": ["sofa", "tv"], "id": "Keluarga menonton televisi di sofa.", "en": "A family watches television on the sofa.",
             "model": "晚上，一家人坐在沙发上看电视。这个节目很有意思，大家都笑了。"},
            {"pics": ["sunrise", "dumbbell"], "id": "Berolahraga setiap pagi.", "en": "Exercise every morning.",
             "model": "他每天早上都去锻炼身体，所以他的身体一直很健康。"},
            {"pics": ["phone-call", "house"], "id": "Menelepon keluarga di rumah.", "en": "A phone call to the family at home.",
             "model": "她正在给妈妈打电话。她很久没回家了，非常想家里人。"},
            {"pics": ["snowflake", "mountain"], "id": "Musim dingin: salju turun di gunung.", "en": "Winter: snow on the mountain.",
             "model": "冬天到了，山上下了很大的雪。很多人去那儿玩儿，还拍了很多照片。"},
        ],
        "open": [
            {
                "zh": "请说一说你的一天是怎么过的。",
                "id": "Ceritakan bagaimana kamu menjalani satu hari.",
                "en": "Please say how you spend a day.",
                "model": "我每天早上六点半起床，先洗脸、刷牙，然后吃早饭。七点半我坐地铁去公司，路上差不多要四十分钟，我一般在地铁上听汉语课。我从九点工作到下午六点，中午休息一个小时，和同事一起去附近的饭馆吃午饭。下班以后，我先去超市买菜，回家自己做晚饭。吃完饭，我会看一会儿电视，或者复习汉语。我一般十一点睡觉。虽然每天都差不多，但是我觉得这样的生活很不错。",
            },
            {
                "zh": "你为什么学习汉语？你是怎么学的？",
                "id": "Kenapa kamu belajar bahasa Mandarin? Bagaimana cara kamu belajar?",
                "en": "Why do you learn Chinese? How do you learn it?",
                "model": "我学习汉语有两个原因。第一，我对中国文化很感兴趣，特别喜欢中国菜和中国电影。第二，我的公司和中国有很多生意，会说汉语对我的工作很有帮助。我是两年前开始学的。那时候我每个星期上两次课，老师教得很认真。现在我每天用手机学习三十分钟，先复习学过的词语，再听一段对话，然后自己大声读出来。周末我还跟中国朋友聊天。虽然汉字很难写，但是我相信，只要每天练习，就一定能学好。",
            },
        ],
    },
}

# HSK 4: 听后复述 2 short passages (40 seconds each), 看图说话 1 story from three pictures, 回答问题 2 questions.
SETS_H4 = {
    "A": {
        "retell": [
            {
                "zh": "小李刚到中国的时候，一句汉语也不会说。有一次他去饭馆吃饭，看不懂菜单，就指着旁边桌子上的菜说：“我要那个。”服务员笑着给他拿来了。从那以后，他决定好好学习汉语。",
                "id": "Waktu baru tiba di Tiongkok, Xiao Li tidak bisa bahasa Mandarin sama sekali. Suatu kali di rumah makan ia tidak bisa membaca menu, lalu menunjuk makanan di meja sebelah: 'Saya mau yang itu.' Pelayan membawakannya sambil tersenyum. Sejak itu ia bertekad belajar bahasa Mandarin dengan sungguh-sungguh.",
                "en": "When Xiao Li first came to China he could not say one sentence of Chinese. Once, in a restaurant, he could not read the menu, so he pointed at a dish on the next table and said, 'I want that one.' The waiter brought it with a smile. From then on he decided to study Chinese properly.",
            },
            {
                "zh": "很多人习惯晚上睡觉前喝咖啡或者茶，结果常常睡不着。医生建议，下午三点以后最好不要喝这些饮料。如果晚上觉得渴，可以喝一杯热牛奶，这样对睡眠有好处。",
                "id": "Banyak orang terbiasa minum kopi atau teh sebelum tidur, akibatnya sering tidak bisa tidur. Dokter menyarankan agar minuman ini tidak diminum setelah jam tiga sore. Kalau haus di malam hari, minumlah segelas susu hangat; itu baik untuk tidur.",
                "en": "Many people are used to drinking coffee or tea before bed and then often cannot sleep. Doctors advise not to drink these after three in the afternoon. If you are thirsty in the evening, have a glass of hot milk, which is good for sleep.",
            },
        ],
        "picture": {
            "panels": [["bed", "clock"], ["bus", "footprints"], ["presentation", "briefcase"]],
            "id": "Tiga gambar: bangun kesiangan, mengejar bus yang sudah berangkat, terlambat masuk rapat.",
            "en": "Three pictures: oversleeping, running after a bus that has left, late for the meeting.",
            "model": "昨天晚上，小王看电视看到很晚才睡。今天早上他醒来的时候，发现已经八点了，原来他忘了定闹钟。他马上起床，连早饭都没吃就跑出了门。可是他刚跑到车站，公共汽车就开走了。他等不到下一辆车，只好一路跑着去公司。等他到公司的时候，会议已经开始了，经理和同事们都看着他，他觉得非常不好意思。会议结束以后，他向经理道了歉。从那以后，小王每天晚上都早点儿睡，而且一定会定好两个闹钟，再也没有迟到过。",
        },
        "open": [
            {
                "zh": "如果你有机会去中国旅游，你最想去哪儿？为什么？",
                "id": "Kalau kamu punya kesempatan berwisata ke Tiongkok, kamu paling ingin ke mana? Kenapa?",
                "en": "If you had the chance to travel in China, where would you most like to go? Why?",
                "model": "如果有机会去中国旅游，我最想去的地方是成都。首先，我非常喜欢吃辣的，而成都的火锅和小吃特别有名，我一直想去尝一尝。其次，成都有大熊猫。我从小就喜欢熊猫，可是只在电视上看到过，所以我很想亲眼看看它们吃竹子的样子。另外，我听说成都人的生活节奏比较慢，人们喜欢在公园里喝茶、聊天，我也想体验一下这种轻松的生活。我打算在那儿住一个星期，前三天参观有名的景点，后几天就在街上随便走走，跟当地人练习汉语。我相信这次旅行一定会很难忘。",
            },
            {
                "zh": "学习一门外语的时候，你觉得最大的困难是什么？你是怎么解决的？",
                "id": "Waktu belajar bahasa asing, menurutmu apa kesulitan terbesarnya? Bagaimana kamu mengatasinya?",
                "en": "When you learn a foreign language, what do you find the greatest difficulty? How did you deal with it?",
                "model": "对我来说，学习外语最大的困难是不敢开口说。刚开始学汉语的时候，我害怕说错，担心别人笑话我，所以上课的时候很少回答问题。结果我的阅读和听力进步得很快，口语却一直不好。后来老师告诉我，说错没关系，重要的是让别人明白你的意思。于是我给自己定了一个计划：每天至少跟别人说十分钟汉语。我参加了学校的语言交流活动，认识了几个中国朋友，还常常自己对着手机录音，然后听一听哪儿说得不好。坚持了半年以后，我发现自己说得越来越流利了。所以我认为，解决这个困难的办法只有一个，就是多说。",
            },
        ],
    },
    "B": {
        "retell": [
            {
                "zh": "有个孩子问爷爷：“您为什么每天都这么高兴？”爷爷回答：“每天早上起床，我都有两个选择，高兴或者不高兴。我每次都选高兴。”原来，快乐不快乐，常常是自己决定的。",
                "id": "Seorang anak bertanya kepada kakeknya: 'Kenapa Kakek setiap hari begitu gembira?' Kakek menjawab: 'Setiap pagi waktu bangun saya punya dua pilihan, gembira atau tidak gembira. Saya selalu memilih gembira.' Ternyata bahagia atau tidak sering kali kita sendiri yang memutuskan.",
                "en": "A child asked his grandfather, 'Why are you so cheerful every day?' The grandfather answered, 'Every morning when I get up I have two choices, cheerful or not. I choose cheerful every time.' So whether we are happy is often our own decision.",
            },
            {
                "zh": "现在很多城市都有共享自行车。人们只要用手机扫一下，就可以骑走，到了目的地再停在路边。这种方式又方便又环保，不过也有人乱停车，影响了交通。",
                "id": "Sekarang banyak kota punya sepeda sewa bersama. Cukup pindai dengan ponsel, sepeda bisa langsung dipakai, lalu diparkir di pinggir jalan saat tiba di tujuan. Cara ini praktis dan ramah lingkungan, tetapi ada juga yang parkir sembarangan sehingga mengganggu lalu lintas.",
                "en": "Many cities now have shared bicycles. You only scan one with your phone and ride off, then leave it at the roadside when you arrive. It is convenient and green, but some people park anywhere, which gets in the way of traffic.",
            },
        ],
        "picture": {
            "panels": [["shopping-cart", "cake-slice"], ["cooking-pot"], ["utensils", "flower"]],
            "id": "Tiga gambar: membeli bahan dan kue, memasak sendiri di dapur, makan malam dengan bunga di meja.",
            "en": "Three pictures: buying food and a cake, cooking alone in the kitchen, dinner with flowers on the table.",
            "model": "今天是妈妈的生日。小美想给妈妈一个惊喜，她决定自己做一顿晚饭，因为以前每天都是妈妈做饭给她吃。下午放学以后，她先去超市买了菜和一个小蛋糕，然后回家按照手机上的方法开始做。可是做饭比她想的难多了：她不是忘了放盐，就是放得太多，厨房也被她弄得很乱。忙了两个小时，她终于做好了两个菜和一个汤。妈妈下班回来，看到桌子上的饭菜和鲜花，高兴极了。虽然菜有点儿咸，但是妈妈吃了很多，她说这是她收到的最好的生日礼物。",
        },
        "open": [
            {
                "zh": "周末的时候，你喜欢待在家里还是出去玩儿？为什么？",
                "id": "Pada akhir pekan, kamu lebih suka di rumah atau pergi keluar? Kenapa?",
                "en": "At the weekend, do you prefer to stay at home or to go out? Why?",
                "model": "周末的时候，我更喜欢出去玩儿。首先，从星期一到星期五，我每天都坐在办公室里对着电脑，很少有机会活动。到了周末，去爬山或者去海边走一走，呼吸新鲜的空气，对身体很有好处。其次，出去玩儿可以让我认识新的朋友，了解不同的地方。比如上个月，我参加了一个骑自行车的活动，认识了几个爱好相同的人，现在我们经常一起出去。当然，待在家里也有好处，可以好好休息，还能省钱。所以如果那个星期工作特别累，我也会选择在家看看书、睡睡觉。不过总的来说，我觉得周末出去走走，心情会更好。",
            },
            {
                "zh": "你的朋友最近工作压力很大，心情不好，你会怎么帮助他？",
                "id": "Temanmu akhir-akhir ini tertekan oleh pekerjaan dan suasana hatinya buruk. Bagaimana kamu akan membantunya?",
                "en": "Your friend has been under great pressure at work lately and is in low spirits. How would you help him?",
                "model": "如果我的朋友工作压力很大，我会从三个方面帮助他。第一，我会先找一个时间，请他吃顿饭，认真地听他说一说遇到了什么问题。有时候，一个人需要的不是建议，而是有人愿意听他说话。第二，我会邀请他周末一起去运动，比如打羽毛球或者爬山。我自己的经验是，运动出汗以后，烦恼会少很多。第三，如果他的问题是工作太多、做不完，我会和他一起商量，看看哪些事情最重要，应该先做，哪些可以以后再做。最后我还会告诉他，谁都会遇到困难，只要不放弃，问题总会解决的。我相信有了朋友的关心，他的心情会慢慢好起来。",
            },
        ],
    },
    "C": {
        "retell": [
            {
                "zh": "小林每次考试以前都非常紧张，成绩总是不理想。后来老师教给他一个办法：考试前深呼吸三次，并且告诉自己“我已经准备好了”。他试了几次，发现真的不那么紧张了，成绩也提高了。",
                "id": "Xiao Lin selalu sangat tegang sebelum ujian, dan nilainya selalu kurang bagus. Lalu gurunya mengajarkan satu cara: tarik napas dalam tiga kali sebelum ujian dan katakan pada diri sendiri 'saya sudah siap'. Ia mencobanya beberapa kali; ternyata ia tidak begitu tegang lagi dan nilainya pun naik.",
                "en": "Xiao Lin was always very nervous before an exam, and his marks were never what he hoped. Then his teacher taught him a method: breathe deeply three times before the exam and tell yourself 'I am ready'. He tried it a few times, found he really was less nervous, and his marks went up.",
            },
            {
                "zh": "研究表明，早饭是一天中最重要的一顿饭。不吃早饭的人上午容易觉得累，注意力也不集中。专家提醒大家，即使早上时间很紧张，也应该至少吃一个鸡蛋，喝一杯牛奶。",
                "id": "Penelitian menunjukkan bahwa sarapan adalah makan terpenting dalam sehari. Orang yang tidak sarapan mudah lelah di pagi hari dan sulit berkonsentrasi. Para ahli mengingatkan: walaupun pagi hari waktunya sempit, setidaknya makanlah sebutir telur dan minumlah segelas susu.",
                "en": "Research shows that breakfast is the most important meal of the day. People who skip it tire easily in the morning and cannot concentrate. Experts remind everyone: even when the morning is rushed, eat at least an egg and drink a glass of milk.",
            },
        ],
        "picture": {
            "panels": [["cloud-rain", "dog"], ["house", "milk"], ["phone-call", "gift"]],
            "id": "Tiga gambar: anjing kecil kehujanan di pinggir jalan, dibawa pulang dan diberi susu, menelepon pemiliknya yang lalu datang membawa hadiah.",
            "en": "Three pictures: a small dog in the rain by the road, taken home and given milk, a call to the owner, who comes with a present.",
            "model": "一个下雨的晚上，小张下班回家，在路边看到一只小狗。小狗全身都湿了，冷得发抖，周围也没有它的主人。小张觉得它很可怜，就把它带回了家。到家以后，他先用毛巾把小狗擦干，又给它喝了一些热牛奶。小狗很快就有了精神，围着他跑来跑去。小张发现小狗的脖子上有一个牌子，上面写着一个电话号码。他马上打了过去，接电话的是一位老奶奶，她正着急地到处找她的狗呢。第二天，老奶奶来接小狗，还带了一份礼物感谢小张。小张说，这只是一件小事，能帮助别人，他自己也很开心。",
        },
        "open": [
            {
                "zh": "你更喜欢在网上买东西还是去商店买东西？为什么？",
                "id": "Kamu lebih suka berbelanja di internet atau di toko? Kenapa?",
                "en": "Do you prefer to shop online or in a shop? Why?",
                "model": "我更喜欢在网上买东西，原因主要有三个。第一，网上购物非常方便。不管是白天还是晚上，只要有手机就可以买，不用专门花时间去商店。第二，网上的东西种类多，价格也比较便宜，而且可以很快地比较不同商家的价格和质量。第三，买的东西会直接送到家里，这对我这样工作很忙的人来说特别合适。当然，网上购物也有缺点。比如买衣服和鞋的时候不能试，收到以后有时候发现大小不合适，还得换。所以，像衣服、鞋这样的东西，我还是会去商店买。总的来说，日常用品我一般在网上买，既省时间又省钱。",
            },
            {
                "zh": "如果你搬到一个新的城市生活，为了尽快适应那里的生活，你会怎么做？",
                "id": "Kalau kamu pindah ke kota baru, apa yang akan kamu lakukan supaya cepat terbiasa dengan kehidupan di sana?",
                "en": "If you moved to a new city, what would you do to get used to life there as soon as possible?",
                "model": "如果搬到一个新的城市，我会做下面几件事情来适应那里的生活。首先，我会花几天时间熟悉周围的环境，看看附近的超市、医院、地铁站在哪儿，这样生活上遇到问题就不会着急。其次，我会主动认识新朋友。我可以参加一些兴趣小组，比如跑步或者做饭的活动，也可以多跟邻居和同事打招呼、聊天。有了朋友，就不会觉得孤单。另外，我还想了解当地的文化和习惯，尝一尝当地的菜，学几句当地人常说的话。最后，我会保持以前的好习惯，比如每天锻炼、按时睡觉，因为健康的身体和愉快的心情对适应新环境非常重要。我相信过不了多久，我就会喜欢上这个新的城市。",
            },
        ],
    },
}

# HSK 5: 听后复述 2 passages (1.5 minutes each), 看图说话 1 story from three pictures, 回答问题 2 questions.
SETS_H5 = {
    "A": {
        "retell": [
            {
                "zh": "有一个年轻人去向一位老人请教成功的秘密。老人没有回答，只是递给他一个杯子，然后往杯子里倒水。水满了，老人还在继续倒，水流得到处都是。年轻人着急地说：“杯子已经满了，倒不进去了！”老人这才停下来，对他说：“你的脑子就像这个杯子，里面装满了自己的想法，别人的话怎么能进得去呢？”年轻人听了，一下子明白了：想学到新的东西，首先要学会谦虚。",
                "id": "Seorang pemuda bertanya kepada seorang lelaki tua tentang rahasia sukses. Orang tua itu tidak menjawab; ia memberinya sebuah cangkir lalu menuang air terus-menerus sampai tumpah ke mana-mana. Pemuda itu berseru bahwa cangkirnya sudah penuh. Barulah orang tua itu berhenti dan berkata: 'Kepalamu seperti cangkir ini, penuh dengan pikiranmu sendiri; bagaimana kata-kata orang lain bisa masuk?' Pemuda itu pun mengerti: untuk belajar hal baru, pertama-tama harus rendah hati.",
                "en": "A young man asked an old man for the secret of success. The old man did not answer; he handed him a cup and poured water into it, and went on pouring after it was full, so that water ran everywhere. The young man cried that the cup was full. Only then did the old man stop and say, 'Your head is like this cup, full of your own ideas; how can anyone else's words get in?' The young man understood at once: to learn something new, first learn to be modest.",
            },
            {
                "zh": "越来越多的年轻人喜欢在周末去郊区的农村住一两天。他们在那儿种菜、摘水果、呼吸新鲜空气，暂时忘掉城市里紧张的工作。这种旅游方式不仅让城里人得到了放松，也给农民带来了收入。不过，游客多了以后，有些地方出现了垃圾增多、噪音太大的问题。因此，专家呼吁游客文明旅游，离开的时候把垃圾带走，共同保护农村的环境。",
                "id": "Makin banyak anak muda suka menginap satu-dua hari di desa pinggiran kota pada akhir pekan: menanam sayur, memetik buah, menghirup udara segar, dan sejenak melupakan pekerjaan di kota. Wisata seperti ini membuat orang kota santai dan memberi penghasilan bagi petani. Namun setelah pengunjung bertambah, di beberapa tempat sampah dan kebisingan menjadi masalah. Karena itu para ahli mengimbau wisatawan agar tertib dan membawa pulang sampahnya, untuk bersama-sama menjaga lingkungan desa.",
                "en": "More and more young people like to spend a day or two of the weekend in a village outside the city: growing vegetables, picking fruit, breathing fresh air and forgetting their tense city jobs for a while. This kind of travel relaxes city people and brings farmers an income. But with more visitors, some places now have more rubbish and too much noise. So experts call on visitors to behave well and take their rubbish with them, to protect the village environment together.",
            },
        ],
        "picture": {
            "panels": [["sofa", "tv"], ["sunrise", "footprints"], ["trophy"]],
            "id": "Tiga gambar: bermalas-malasan di sofa depan televisi, lari pagi setiap hari, mendapat medali di lomba lari.",
            "en": "Three pictures: lazing on the sofa in front of the television, a run every morning, a medal at a race.",
            "model": "小陈以前很不爱运动，下班以后总是躺在沙发上，一边看电视一边吃零食，结果越来越胖，爬几层楼梯就喘得厉害。去年公司组织体检，医生告诉他，再这样下去，身体迟早会出问题。这句话让他下定决心改变自己。从第二天起，他每天早上六点起床去跑步。刚开始，他跑几百米就累得不行，好几次都想放弃，但是在朋友的鼓励下，他咬着牙坚持了下来。慢慢地，他能跑三公里、五公里，后来甚至能跑十公里了。半年以后，他报名参加了城市马拉松比赛，不但跑完了全程，还拿到了一块奖牌。站在终点的时候，他激动地想：只要坚持，就没有做不到的事。",
        },
        "open": [
            {
                "zh": "你认为手机给你的生活带来了哪些好处和坏处？",
                "id": "Menurutmu, apa saja manfaat dan kerugian yang dibawa ponsel ke dalam hidupmu?",
                "en": "What benefits and what harm do you think the mobile phone has brought to your life?",
                "model": "我认为手机给我的生活带来的好处多于坏处，不过它的问题也不能忽视。先说好处。第一，手机让联系变得非常方便。我在国外工作，但每天都能和父母视频聊天，他们随时可以看到我的生活。第二，手机提高了我的效率。付钱、买票、查地图、学外语，这些以前要花很多时间的事情，现在几分钟就能完成。拿学汉语来说，我每天利用坐地铁的时间背生词，一年下来积累了不少词汇。再说坏处。手机很容易让人上瘾。有一段时间，我每天晚上看短视频看到一两点，第二天上班没有精神，眼睛也不舒服。另外，朋友聚会的时候，大家都低头看手机，面对面的交流反而少了。因此，我现在给自己规定：吃饭的时候不看手机，睡觉前一个小时把手机放在客厅。总之，手机只是一个工具，关键在于我们怎么使用它。",
            },
            {
                "zh": "有人说“失败是成功之母”，你是怎么理解这句话的？请谈谈你的看法。",
                "id": "Ada yang bilang 'kegagalan adalah ibu dari keberhasilan'. Bagaimana kamu memahami kalimat ini? Ceritakan pendapatmu.",
                "en": "Some say 'failure is the mother of success'. How do you understand this sentence? Give your view.",
                "model": "“失败是成功之母”这句话的意思是，失败并不可怕，只要能从中吸取教训，它就会成为成功的基础。我非常同意这种说法。首先，失败能让我们发现自己的不足。一切顺利的时候，人往往看不到自己的问题，而一次失败可以清楚地告诉我们哪儿做得不够好。其次，失败能锻炼一个人的意志。经历过失败的人，再遇到困难时会更加冷静，也更有耐心。拿我自己来说，我第一次参加汉语水平考试的时候没有通过，当时非常难过。后来我认真分析了原因，发现自己的听力太差，于是每天坚持听半个小时的广播。半年以后，我不仅通过了考试，成绩还相当不错。当然，失败本身并不会自动带来成功，如果失败以后只是抱怨，不去总结，那么失败再多也没有用。总之，我认为重要的不是失败，而是我们对待失败的态度。",
            },
        ],
    },
    "B": {
        "retell": [
            {
                "zh": "有一位画家，把自己最满意的一幅画放在市场上，请路人把画得不好的地方标出来。晚上他去看，发现整幅画上都是记号，他非常失望。朋友建议他换一种方法试试。第二天，他又把同样的一幅画放在市场上，这次请大家把最欣赏的地方标出来。结果，画上又被涂满了记号，那些被批评过的地方，现在都成了赞美的对象。画家终于明白：无论做什么事，都不可能让所有的人满意。",
                "id": "Seorang pelukis menaruh lukisan yang paling ia banggakan di pasar dan meminta orang lewat menandai bagian yang kurang bagus. Malamnya seluruh lukisan penuh tanda; ia sangat kecewa. Temannya menyarankan cara lain. Esoknya ia menaruh lukisan yang sama dan meminta orang menandai bagian yang paling mereka sukai. Hasilnya lukisan itu penuh tanda lagi: bagian yang kemarin dikritik kini dipuji. Pelukis itu akhirnya mengerti: apa pun yang kita lakukan, mustahil memuaskan semua orang.",
                "en": "A painter put the picture he was proudest of in the market and asked passers-by to mark what was badly painted. In the evening the whole picture was covered with marks, and he was very disappointed. A friend suggested another way. The next day he put the same picture out and asked people to mark what they admired most. Again it was covered with marks: the places criticised before were now praised. The painter finally understood: whatever you do, you cannot please everyone.",
            },
            {
                "zh": "调查显示，现在不少年轻人选择离开大城市，回到家乡的小城市工作。他们表示，大城市虽然机会多、收入高，但是房价太贵，生活压力也很大，每天上下班要花两三个小时。相比之下，小城市的生活成本低，离父母近，有更多的时间陪伴家人。当然，小城市的工作机会相对较少，发展空间也有限。专家认为，选择在哪儿生活没有标准答案，适合自己的才是最好的。",
                "id": "Survei menunjukkan banyak anak muda kini memilih meninggalkan kota besar dan bekerja di kota kecil di kampung halaman. Kata mereka, kota besar memang banyak peluang dan gajinya tinggi, tetapi harga rumah terlalu mahal, tekanan hidup besar, dan perjalanan kerja makan dua-tiga jam sehari. Di kota kecil biaya hidup rendah, dekat dengan orang tua, dan ada lebih banyak waktu untuk keluarga. Tentu saja peluang kerja di kota kecil lebih sedikit dan ruang berkembang terbatas. Menurut para ahli tidak ada jawaban baku: yang cocok untuk diri sendirilah yang terbaik.",
                "en": "Surveys show that quite a few young people now choose to leave the big cities and work in a small city back home. They say big cities offer more chances and higher pay, but housing is too expensive, life is stressful and the commute takes two or three hours a day. In a small city the cost of living is low, parents are near and there is more time for the family. Of course jobs are fewer there and the room to grow is limited. Experts say there is no standard answer to where to live: what suits you is best.",
            },
        ],
        "picture": {
            "panels": [["music", "moon"], ["door-open", "mail"], ["cake-slice", "coffee"]],
            "id": "Tiga gambar: tetangga bermain musik di tengah malam, sepucuk surat diletakkan di depan pintu, kue dan minum teh bersama.",
            "en": "Three pictures: a neighbour's music in the middle of the night, a letter left at the door, cake and tea together.",
            "model": "老李的楼上最近搬来了一位年轻的邻居。这个年轻人喜欢音乐，常常半夜还在家里弹吉他、唱歌，吵得老李根本睡不着觉。老李本来想上楼跟他大吵一架，可是又一想，吵架解决不了问题，还会破坏邻居之间的关系。于是，他写了一封信，礼貌地说明了自己的情况：他年纪大了，睡眠不好，希望对方晚上十点以后能安静一些。他把信放在了年轻人的门口。第二天晚上，有人敲门。老李打开门一看，正是那位邻居，手里还拿着一个蛋糕。年轻人不好意思地向他道歉，并保证以后一定注意。老李请他进屋喝茶，两个人越聊越高兴。从那以后，他们不但没有了矛盾，还成了好朋友。这件事说明，遇到问题时，好好沟通比发脾气有用得多。",
        },
        "open": [
            {
                "zh": "你认为旅游对一个人有哪些影响？请结合自己的经历谈一谈。",
                "id": "Menurutmu, apa saja pengaruh perjalanan wisata terhadap seseorang? Ceritakan dengan pengalamanmu sendiri.",
                "en": "What effects do you think travel has on a person? Speak from your own experience.",
                "model": "我认为旅游对一个人的影响主要有三个方面。首先，旅游能开阔眼界。书上和网上的介绍再详细，也比不上亲眼看一看。前年我去了西安，站在兵马俑面前的时候，我才真正感受到中国历史的悠久，这种感受是看多少照片都得不到的。其次，旅游能提高一个人解决问题的能力。在陌生的地方，订房间、问路、买票都得靠自己，有时候还会遇到意外的情况。有一次我在外地错过了最后一班火车，只好临时改变计划。虽然当时很着急，但是事后我发现自己变得更加独立了。最后，旅游能让人放松，改变心情。工作压力大的时候，出去走几天，回来以后往往会有新的想法。当然，旅游需要时间和金钱，不是每个人都能说走就走。不过我觉得，旅游不一定要去很远的地方，周末去附近的小城市走走，同样会有收获。",
            },
            {
                "zh": "俗话说“三人行，必有我师”，你怎么理解这句话？你同意吗？",
                "id": "Pepatah mengatakan 'di antara tiga orang yang berjalan bersama, pasti ada yang bisa menjadi guruku'. Bagaimana kamu memahaminya? Setujukah kamu?",
                "en": "The saying goes 'when three walk together, one of them can surely be my teacher'. How do you understand it? Do you agree?",
                "model": "“三人行，必有我师”是孔子说的一句话，意思是几个人走在一起，其中一定有值得我学习的人。我非常同意这个观点。首先，每个人都有自己的优点。有的人知识丰富，有的人善于和别人打交道，有的人做事特别认真，这些都值得我们学习。其次，这句话提醒我们要保持谦虚的态度。一个人如果总觉得自己比别人强，就很难再进步。举个例子，我刚参加工作的时候，以为自己是名牌大学毕业的，看不起一位学历不高的老同事。可是有一次机器出了故障，我按照书上的方法怎么也修不好，那位同事只用了十分钟就解决了问题。从那以后，我常常主动向他请教，学到了许多书本上没有的经验。当然，向别人学习并不是什么都模仿，而是学习别人的长处，同时注意避免别人的缺点。总之，只要我们虚心一点儿，身边的每个人都可以成为我们的老师。",
            },
        ],
    },
    "C": {
        "retell": [
            {
                "zh": "一个小男孩在海边玩儿，他看到沙滩上有很多被海水冲上来的小鱼，就一条一条地把它们扔回海里。一个路过的人对他说：“孩子，这里有成千上万条鱼，你救不过来的，谁在乎呢？”男孩一边继续扔，一边回答：“这条小鱼在乎，这条也在乎。”那个人听了，沉默了一会儿，然后也弯下腰，和男孩一起捡了起来。这个故事告诉我们，不要因为力量小就什么都不做，每一点努力都是有意义的。",
                "id": "Seorang anak laki-laki bermain di pantai. Ia melihat banyak ikan kecil terdampar di pasir, lalu melemparkannya satu per satu kembali ke laut. Seorang yang lewat berkata: 'Nak, ikannya ribuan, kamu tidak akan sanggup menolong semuanya; siapa yang peduli?' Sambil terus melempar, anak itu menjawab: 'Ikan ini peduli, yang ini juga.' Orang itu terdiam sejenak, lalu ikut membungkuk dan memungut ikan bersama anak itu. Cerita ini mengajarkan: jangan tidak berbuat apa-apa hanya karena tenaga kita kecil; setiap usaha ada artinya.",
                "en": "A little boy was playing by the sea. He saw many small fish washed up on the sand and threw them back into the sea one by one. A passer-by said, 'Child, there are thousands of fish here; you cannot save them all. Who cares?' Still throwing, the boy answered, 'This little fish cares, and so does this one.' The man was silent for a moment, then bent down and picked fish up with him. The story tells us not to do nothing because our strength is small: every bit of effort means something.",
            },
            {
                "zh": "随着电子书的流行，读纸质书的人越来越少了。电子书的优点很突出：一部手机里可以存几千本书，随时随地都能阅读，价格也更便宜。然而，研究人员发现，人们读电子书的时候更容易分心，对内容的理解和记忆也不如读纸质书的时候好。此外，长时间盯着屏幕还会伤害眼睛。所以专家建议，轻松的小说可以读电子书，而需要认真思考的专业书，最好还是读纸质的。",
                "id": "Seiring populernya buku elektronik, makin sedikit orang membaca buku kertas. Keunggulan buku elektronik jelas: satu ponsel bisa menyimpan ribuan buku, bisa dibaca kapan saja dan di mana saja, dan harganya lebih murah. Namun para peneliti menemukan bahwa orang lebih mudah terganggu saat membaca buku elektronik, dan pemahaman serta ingatannya tidak sebaik saat membaca buku kertas. Selain itu, lama menatap layar merusak mata. Maka para ahli menyarankan: novel ringan boleh dibaca sebagai buku elektronik, tetapi buku pelajaran yang perlu dipikirkan sungguh-sungguh sebaiknya tetap dibaca di kertas.",
                "en": "As e-books spread, fewer and fewer people read paper books. The advantages of e-books stand out: one phone holds thousands of books, you can read anywhere at any time, and they cost less. Yet researchers have found that people are more easily distracted when reading e-books, and understand and remember less than with paper. Staring at a screen for long also harms the eyes. So experts advise: read light novels as e-books, but specialist books that need careful thought are still best read on paper.",
            },
        ],
        "picture": {
            "panels": [["plane", "earth"], ["bed", "moon"], ["cooking-pot", "utensils"]],
            "id": "Tiga gambar: terbang ke luar negeri untuk kuliah, rindu rumah di malam hari, memasak pangsit untuk teman-teman sekelas.",
            "en": "Three pictures: a flight abroad to study, homesick at night, cooking dumplings for classmates.",
            "model": "去年九月，小周离开家乡，一个人坐飞机去国外留学。刚到那儿的时候，他对什么都感到好奇，可是没过多久，新鲜感就消失了。上课时老师讲得太快，他只能听懂一半；下了课，同学们各忙各的，他连一个说话的人都没有。到了晚上，他躺在床上望着窗外的月亮，特别想念父母和家乡的饭菜，好几次都偷偷地哭了。他意识到，这样下去不是办法，必须主动改变。于是，一个周末，他鼓起勇气邀请几位同学到宿舍来，亲手给大家包饺子。同学们从来没见过怎么包饺子，都觉得很有意思，纷纷跟着他学，宿舍里充满了笑声。那天以后，同学们常常找他一起吃饭、讨论问题，他的外语进步得很快，也渐渐适应了国外的生活。小周明白了：想交到朋友，自己得先迈出第一步。",
        },
        "open": [
            {
                "zh": "你认为在选择工作的时候，收入和兴趣哪个更重要？为什么？",
                "id": "Menurutmu, waktu memilih pekerjaan, mana yang lebih penting: penghasilan atau minat? Kenapa?",
                "en": "When choosing a job, which do you think matters more, income or interest? Why?",
                "model": "我认为在选择工作的时候，兴趣比收入更重要。首先，兴趣是最好的老师。做自己喜欢的工作，即使遇到困难，也愿意花时间去研究、去解决，所以更容易做出成绩。相反，如果只是为了钱去做一份不喜欢的工作，每天上班都是一种痛苦，很难坚持下去。其次，从长远来看，兴趣和收入并不矛盾。一个人对工作有热情，能力就会不断提高，收入自然也会增加。我的一个大学同学就是这样。毕业的时候，他放弃了一家银行的高工资，去了一家很小的游戏公司，因为他从小就喜欢设计游戏。头两年，他的收入只有别人的一半，可是现在，他已经是那家公司的技术负责人了。当然，我并不是说收入完全不重要。如果一份工作连基本的生活都保证不了，光有兴趣也是不够的。总之，在能够养活自己的前提下，我会优先考虑兴趣。",
            },
            {
                "zh": "俗话说“远亲不如近邻”，你怎么理解这句话？在现代社会，它还有道理吗？",
                "id": "Pepatah mengatakan 'kerabat jauh tidak sebaik tetangga dekat'. Bagaimana kamu memahaminya? Apakah di masyarakat modern pepatah ini masih benar?",
                "en": "The saying goes 'a distant relative is not as good as a near neighbour'. How do you understand it? Does it still hold in modern society?",
                "model": "“远亲不如近邻”的意思是，遇到紧急情况的时候，住得远的亲戚往往帮不上忙，而身边的邻居却能马上提供帮助。我认为，这句话在现代社会仍然很有道理。首先，现在很多人离开家乡到外地工作，父母和亲戚都不在身边。生病了、钥匙丢了、需要有人临时照顾一下孩子，这些时候能依靠的常常就是邻居。其次，良好的邻里关系能让人有安全感，生活也更加愉快。去年冬天，我发高烧躺在床上，是对面的邻居发现我两天没出门，主动来敲门，还给我送来了药和热粥，这件事让我非常感动。不过，在大城市里，很多人住了好几年都不知道邻居姓什么，这是很可惜的。我觉得我们应该主动一点儿，见面时打个招呼，节日里送一点儿小礼物，慢慢地关系就建立起来了。总之，科技再发达，也代替不了邻居之间面对面的关心。",
            },
        ],
    },
}
