"""HSK 6 (3.0 format): the second wave of extra listening texts for the question bank. Every text is original.

Read by more.py; built into exam_h3_more.js by scripts/build_h3_more.py, which marks each block "wave": 2.
"""


def heard(audio, opts, ans, id_, en, ex_id, ex_en):
    return {"audio": audio, "opts": opts, "ans": ans, "id": id_, "en": en, "ex_id": ex_id, "ex_en": ex_en}


def group(stim, audio, gist_id, gist_en, items):
    """items: (question, options, key, explanation) or (question, options, key, ex_id, ex_en)."""
    return {
        "kind": "mc_group", "stim": stim, "opts": 4, "gist": True, "audio": audio, "id": gist_id, "en": gist_en,
        "items": [{"q": item[0], "opts": item[1], "ans": item[2], "ex_id": item[3], "ex_en": item[-1]} for item in items],
    }


HSK6_HEARD_2 = [{"kind": "mc", "stim": "listen_consistent", "opts": 4, "items": [
    heard(
        ["竹子一生只开一次花，有的种类要等上几十年甚至上百年。开花以后，整片竹林往往会同时枯死。对于以竹子为主要食物的大熊猫来说，这意味着它们不得不迁移到别的地方寻找食物。"],
        ["竹子每年春天开花", "竹子开花后会长得更快", "竹子开花会影响大熊猫的生活", "大熊猫喜欢吃竹子的花"], 2,
        "Bambu hanya berbunga sekali seumur hidup, ada yang menunggu puluhan sampai seratus tahun. Sesudah berbunga, seluruh rumpun biasanya mati bersamaan, sehingga panda yang makan bambu terpaksa pindah mencari makanan.",
        "Bamboo flowers only once in its life, some kinds after decades or a century. After flowering the whole grove usually dies together, so pandas, which live on bamboo, have to move to find food.",
        "Kunci: 「这意味着它们不得不迁移到别的地方寻找食物」. A berlawanan (一生只开一次), B berlawanan (枯死), D tidak disebut.",
        "Key: 「这意味着它们不得不迁移到别的地方寻找食物」. A is the opposite (一生只开一次), B is the opposite (枯死), D is never mentioned."),
    heard(
        ["为了解决快递“最后一百米”的问题，许多小区装上了智能快递柜。快递员把包裹放进柜子，收件人凭手机收到的取件码随时可以取件。不过，包裹如果超过规定时间没有取走，有的快递柜会收取一定的保管费。"],
        ["快递柜只在白天开放", "超时取件可能要交费", "快递员负责送货上门", "取件需要出示身份证"], 1,
        "Untuk masalah “seratus meter terakhir”, banyak kompleks memasang loker paket pintar. Kurir menaruh paket, penerima mengambilnya kapan saja dengan kode di ponsel. Tetapi jika melewati batas waktu, sebagian loker memungut biaya simpan.",
        "To solve the “last hundred metres”, many compounds installed smart parcel lockers. The courier leaves the parcel and the receiver collects it at any time with a code on the phone. But past the time limit some lockers charge a storage fee.",
        "Kunci: 「超过规定时间没有取走……会收取一定的保管费」. A berlawanan (随时), D salah (凭取件码), C berlawanan dengan cara kerja loker.",
        "Key: 「超过规定时间没有取走……会收取一定的保管费」. A is the opposite (随时), D is wrong (凭取件码), C contradicts how the locker works."),
    heard(
        ["女：你最近怎么不去健身房了？", "男：别提了，办卡的时候教练说得天花乱坠，结果去了几次，器材老是要排队。", "女：那卡不是白办了吗？", "男：我已经转让给同事了，现在每天早上在公园跑步，一分钱不花，效果也不错。"],
        ["男的现在在公园锻炼", "男的打算再办一张卡", "健身房的器材很少有人用", "女的劝男的坚持去健身房"], 0,
        "Wanita: Kenapa akhir-akhir ini tidak ke pusat kebugaran? Pria: Jangan ditanya; waktu daftar pelatihnya bicara muluk-muluk, ternyata alatnya selalu antre. Wanita: Kartunya sia-sia dong? Pria: Sudah kualihkan ke rekan kerja; sekarang tiap pagi aku lari di taman, gratis dan hasilnya lumayan.",
        "Woman: Why have you stopped going to the gym? Man: Don't ask; the coach promised the moon when I signed up, but the machines always had a queue. Woman: So the card was wasted? Man: I passed it on to a colleague; now I run in the park every morning, free, and it works well.",
        "Kunci: 「现在每天早上在公园跑步」. C berlawanan (老是要排队), B berlawanan (卡已经转让), D tidak ada. 天花乱坠 = bicara muluk-muluk.",
        "Key: 「现在每天早上在公园跑步」. C is the opposite (老是要排队), B is the opposite (the card was passed on), D never happens. 天花乱坠 = to talk something up extravagantly."),
    heard(
        ["自然界中蓝色的食物非常少见。研究人员解释说，植物中能呈现蓝色的色素很不稳定，酸碱度稍有变化就会变成紫色或红色。我们平时所说的蓝莓，果肉其实是淡绿色的，只有果皮呈深蓝紫色。"],
        ["蓝色食物营养价值最高", "蓝莓的果肉是蓝色的", "蓝色色素不容易发生变化", "天然的蓝色食物很少"], 3,
        "Makanan berwarna biru sangat jarang di alam. Pigmen biru pada tumbuhan tidak stabil: keasaman berubah sedikit saja, warnanya menjadi ungu atau merah. Daging buah bluberi sebenarnya hijau muda; hanya kulitnya yang biru keunguan.",
        "Blue food is very rare in nature. The pigment that gives plants a blue colour is unstable: a small change in acidity turns it purple or red. The flesh of a blueberry is in fact pale green; only the skin is dark blue-purple.",
        "Kunci: 「自然界中蓝色的食物非常少见」. B berlawanan (果肉是淡绿色的), C berlawanan (很不稳定), A tidak disebut.",
        "Key: 「自然界中蓝色的食物非常少见」. B is the opposite (果肉是淡绿色的), C is the opposite (很不稳定), A is never mentioned."),
    heard(
        ["这所老年大学每学期开学前，报名处都会排起长队，热门的书法班和智能手机班常常一个小时就报满了。校长说，老人们来这里不仅是为了学知识，更重要的是找到一群能聊得来的伙伴，不再感到孤单。"],
        ["老年大学的课程无人问津", "老人上学主要为了拿文凭", "老人在这里能结交朋友", "智能手机班已经停办"], 2,
        "Di universitas lansia ini, sebelum semester dimulai selalu ada antrean panjang; kelas kaligrafi dan kelas ponsel pintar sering penuh dalam satu jam. Kata kepala sekolah, para lansia datang bukan hanya untuk belajar, tetapi terutama untuk menemukan teman mengobrol dan tidak lagi kesepian.",
        "At this university for the elderly there is a long queue before every term; the calligraphy and smartphone classes often fill up within an hour. The head says the old people come not only to learn but above all to find companions to talk to and stop feeling lonely.",
        "Kunci: 「更重要的是找到一群能聊得来的伙伴」. A berlawanan (排起长队; 无人问津 = tidak diminati), D berlawanan (热门), B tidak disebut.",
        "Key: 「更重要的是找到一群能聊得来的伙伴」. A is the opposite (排起长队; 无人问津 = nobody asks for it), D is the opposite (热门), B is never mentioned."),
    heard(
        ["古代工匠修筑城墙时，常在石灰中加入煮熟的糯米汤。现代科学家分析后发现，这种“糯米灰浆”比普通石灰更加坚固，而且防水性能好。正因为如此，不少几百年前修建的城墙至今依然完好。"],
        ["糯米灰浆比普通石灰结实", "古代城墙大多已经倒塌", "糯米灰浆是现代人发明的", "糯米灰浆怕水"], 0,
        "Tukang zaman dahulu sering mencampurkan air tajin ketan ke dalam kapur ketika membangun tembok kota. Ilmuwan modern menemukan bahwa “adukan ketan” ini lebih kuat daripada kapur biasa dan tahan air; karena itu banyak tembok berumur ratusan tahun masih utuh.",
        "Ancient builders often added boiled sticky-rice soup to the lime when building city walls. Modern scientists found this “sticky-rice mortar” stronger than plain lime and water-resistant, which is why many walls built centuries ago are still intact.",
        "Kunci: 「比普通石灰更加坚固」 (坚固 = 结实). B berlawanan (至今依然完好), C berlawanan (古代工匠), D berlawanan (防水性能好).",
        "Key: 「比普通石灰更加坚固」 (坚固 = 结实). B is the opposite (至今依然完好), C is the opposite (古代工匠), D is the opposite (防水性能好)."),
    heard(
        ["男：这些专业书你都不要了？多可惜啊。", "女：不是扔，是放到二手平台上卖。我搬了三次家，每次最重的就是书。", "男：可是有些书以后说不定还用得上。", "女：常用的我都留着呢，卖掉的是那些买了好几年连塑料膜都没拆的。"],
        ["女的打算把书全部扔掉", "女的卖的是没看过的书", "男的想买女的的书", "女的从来没搬过家"], 1,
        "Pria: Buku-buku ini tidak kamu pakai lagi? Sayang sekali. Wanita: Bukan dibuang, kujual di platform barang bekas. Aku tiga kali pindah rumah, yang paling berat selalu buku. Pria: Tapi mungkin nanti masih terpakai. Wanita: Yang sering kupakai kusimpan; yang kujual itu yang sudah bertahun-tahun dibeli tetapi plastiknya pun belum dibuka.",
        "Man: You don't want these books any more? What a pity. Woman: I'm not throwing them away, I'm selling them second-hand. I have moved three times and the books were always the heaviest. Man: But some may be useful later. Woman: I'm keeping the ones I use; I'm selling those bought years ago with the plastic wrap still on.",
        "Kunci: 「卖掉的是那些……连塑料膜都没拆的」 = belum pernah dibaca. A berlawanan (不是扔), D berlawanan (搬了三次家), C tidak disebut.",
        "Key: 「卖掉的是那些……连塑料膜都没拆的」 = never read. A is the opposite (不是扔), D is the opposite (搬了三次家), C is never mentioned."),
    heard(
        ["城市中心的气温往往比郊区高出好几度，这就是所谓的“热岛效应”。高楼和柏油路面白天吸收大量热量，夜里再慢慢释放出来。专家建议，增加屋顶绿化和水面面积，是给城市降温的有效办法。"],
        ["郊区的气温比市中心高", "柏油路面有助于降温", "热岛效应只出现在冬天", "屋顶绿化能缓解热岛效应"], 3,
        "Suhu pusat kota sering beberapa derajat lebih tinggi daripada pinggiran: inilah “efek pulau panas”. Gedung tinggi dan aspal menyerap panas pada siang hari dan melepaskannya pada malam hari. Para ahli menyarankan menambah taman atap dan permukaan air untuk mendinginkan kota.",
        "City centres are often several degrees warmer than the suburbs: the “heat island effect”. Tall buildings and asphalt absorb heat by day and release it at night. Experts suggest more green roofs and water surfaces as an effective way to cool a city.",
        "Kunci: 「增加屋顶绿化……是给城市降温的有效办法」. A berlawanan, B berlawanan (吸收大量热量), C tidak disebut.",
        "Key: 「增加屋顶绿化……是给城市降温的有效办法」. A is the opposite, B is the opposite (吸收大量热量), C is never mentioned."),
    heard(
        ["调查显示，实行每周四天工作制的企业中，大多数员工的工作效率并没有下降，请病假的次数反而减少了。不过，也有管理者担心，客户在周五找不到人，可能会影响公司的业务。"],
        ["四天工作制使效率明显下降", "员工请病假的次数增多了", "有人担心四天工作制影响业务", "所有企业都将实行四天工作制"], 2,
        "Survei menunjukkan bahwa di perusahaan dengan empat hari kerja seminggu, efisiensi sebagian besar karyawan tidak turun dan izin sakit malah berkurang. Namun ada manajer yang khawatir pelanggan tidak bisa menghubungi siapa pun pada hari Jumat sehingga bisnis terganggu.",
        "A survey shows that in firms with a four-day week most employees work no less efficiently and take fewer sick days. But some managers worry that clients cannot reach anyone on Fridays, which may hurt business.",
        "Kunci: 「也有管理者担心……可能会影响公司的业务」. A berlawanan (并没有下降), B berlawanan (反而减少了), D tidak disebut.",
        "Key: 「也有管理者担心……可能会影响公司的业务」. A is the opposite (并没有下降), B is the opposite (反而减少了), D is never mentioned."),
    heard(
        ["章鱼被认为是最聪明的无脊椎动物之一。它有三个心脏，大部分神经细胞分布在八条腕足上，因此每条腕足都能独立完成一些动作。实验中，章鱼还学会了拧开瓶盖，取出瓶子里的食物。"],
        ["章鱼只有一个心脏", "章鱼的腕足能独立活动", "章鱼无法打开瓶盖", "章鱼的神经细胞都在头部"], 1,
        "Gurita dianggap salah satu hewan tak bertulang belakang yang paling cerdas. Jantungnya tiga, dan sebagian besar sel sarafnya ada di delapan lengannya, sehingga tiap lengan bisa bergerak sendiri. Dalam percobaan, gurita belajar membuka tutup botol untuk mengambil makanan.",
        "The octopus is thought to be one of the cleverest invertebrates. It has three hearts, and most of its nerve cells are in its eight arms, so each arm can act on its own. In experiments octopuses learned to unscrew a lid to get the food inside.",
        "Kunci: 「每条腕足都能独立完成一些动作」. A berlawanan (三个心脏), C berlawanan (学会了拧开瓶盖), D berlawanan (分布在八条腕足上).",
        "Key: 「每条腕足都能独立完成一些动作」. A is the opposite (三个心脏), C is the opposite (学会了拧开瓶盖), D is the opposite (分布在八条腕足上)."),
    heard(
        ["女：听说你拒绝了那家大公司的邀请？他们开的工资可不低。", "男：工资是高，可是要常年出差。我女儿明年上小学，我想多陪陪她。", "女：这么好的机会，你不后悔吗？", "男：钱以后还能挣，孩子的成长错过了就补不回来了。"],
        ["男的为了家庭放弃了机会", "男的嫌那家公司工资低", "男的女儿已经上中学了", "女的认为男的做得对"], 0,
        "Wanita: Katanya kamu menolak tawaran perusahaan besar itu? Gajinya tidak kecil. Pria: Gajinya memang tinggi, tetapi harus dinas luar sepanjang tahun. Putriku masuk SD tahun depan, aku ingin lebih sering menemaninya. Wanita: Tidak menyesal? Pria: Uang bisa dicari nanti; masa tumbuh anak yang terlewat tidak bisa diganti.",
        "Woman: I hear you turned down that big company? The pay was not low. Man: The pay is high, but I would travel all year. My daughter starts primary school next year and I want to be with her more. Woman: Won't you regret it? Man: Money can be earned later; a child's growing up, once missed, cannot be made up.",
        "Kunci: 「我想多陪陪她」 + 「孩子的成长错过了就补不回来了」. B berlawanan (工资是高), C berlawanan (明年上小学), D tidak dikatakan.",
        "Key: 「我想多陪陪她」 + 「孩子的成长错过了就补不回来了」. B is the opposite (工资是高), C is the opposite (明年上小学), D is never said."),
    heard(
        ["直播购物让不少人养成了冲动消费的习惯。主播一句“最后一百件”，观众往往来不及考虑就下了单。有统计显示，直播间售出的服装，退货率比普通网店高出一倍以上。"],
        ["直播间的商品质量更好", "观众购买前会仔细比较", "直播购物的退货率较高", "主播通常不催观众下单"], 2,
        "Belanja lewat siaran langsung membuat banyak orang terbiasa belanja impulsif. Begitu pembawa acara berkata “seratus potong terakhir”, penonton memesan tanpa sempat berpikir. Menurut statistik, tingkat retur pakaian dari siaran langsung lebih dari dua kali toko daring biasa.",
        "Livestream shopping has given many people the habit of impulse buying. One “last hundred pieces” from the host and viewers order before they can think. Figures show clothes sold in livestreams are returned more than twice as often as in ordinary online shops.",
        "Kunci: 「退货率比普通网店高出一倍以上」. B berlawanan (来不及考虑), D berlawanan (“最后一百件”), A tidak disebut.",
        "Key: 「退货率比普通网店高出一倍以上」. B is the opposite (来不及考虑), D is the opposite (“最后一百件”), A is never mentioned."),
    heard(
        ["“春捂秋冻”是一句流传很广的养生俗语，意思是春天不要急着脱掉厚衣服，秋天也不必过早穿上棉衣。医生提醒，这句话并不适合所有人，老人和体质较弱的人秋天还是应该注意保暖。"],
        ["春天应该尽早换上薄衣服", "这句俗语对谁都适用", "秋天穿得越少越健康", "体弱的人秋天要注意保暖"], 3,
        "“春捂秋冻” adalah pepatah kesehatan yang terkenal: pada musim semi jangan buru-buru melepas baju tebal, pada musim gugur tidak perlu terlalu cepat memakai baju kapas. Dokter mengingatkan bahwa ini tidak cocok untuk semua orang: lansia dan orang yang lemah tetap harus menjaga kehangatan pada musim gugur.",
        "“春捂秋冻” is a well-known health saying: in spring do not hurry to take off thick clothes, in autumn do not put on padded clothes too early. Doctors warn it does not suit everyone: the old and the frail should still keep warm in autumn.",
        "Kunci: 「老人和体质较弱的人秋天还是应该注意保暖」. A berlawanan (不要急着脱掉), B berlawanan (并不适合所有人), C tidak dikatakan.",
        "Key: 「老人和体质较弱的人秋天还是应该注意保暖」. A is the opposite (不要急着脱掉), B is the opposite (并不适合所有人), C is never said."),
    heard(
        ["这座城市在地铁站里设立了自助图书馆，市民刷身份证就能借书，看完后可以在任何一个站点归还。开通一年来，借出的图书超过二十万册，其中最受欢迎的是小说和儿童读物。"],
        ["借书必须办理专门的借书证", "图书可以在不同站点归还", "最受欢迎的是历史类图书", "自助图书馆设在公园里"], 1,
        "Kota ini membuka perpustakaan swalayan di stasiun metro: warga meminjam buku cukup dengan kartu identitas dan boleh mengembalikannya di stasiun mana pun. Dalam setahun lebih dari 200.000 buku dipinjam; yang paling digemari novel dan bacaan anak.",
        "The city set up self-service libraries in metro stations: residents borrow with their identity card and may return the book at any station. In one year over 200,000 books were lent; novels and children's books are the most popular.",
        "Kunci: 「可以在任何一个站点归还」. A berlawanan (刷身份证就能借书), C berlawanan (小说和儿童读物), D berlawanan (地铁站里).",
        "Key: 「可以在任何一个站点归还」. A is the opposite (刷身份证就能借书), C is the opposite (小说和儿童读物), D is the opposite (地铁站里)."),
    heard(
        ["心理学家做过一个实验：让两组学生背同样的单词，一组背完后马上睡觉，另一组背完后继续看电视。第二天测试时，前一组记住的单词明显更多。可见，睡眠有助于巩固刚学到的知识。"],
        ["睡眠有利于巩固记忆", "看电视能帮助记单词", "两组学生的成绩差不多", "实验要求学生整夜不睡"], 0,
        "Psikolog pernah membuat percobaan: dua kelompok siswa menghafal kata yang sama; satu kelompok langsung tidur, kelompok lain menonton televisi. Esoknya kelompok pertama jelas mengingat lebih banyak. Jadi tidur membantu memantapkan pengetahuan yang baru dipelajari.",
        "Psychologists ran an experiment: two groups of students learned the same words; one group went straight to sleep, the other went on watching television. Next day the first group clearly remembered more. So sleep helps to fix what has just been learned.",
        "Kunci: 「睡眠有助于巩固刚学到的知识」 (有助于 = 有利于). C berlawanan (明显更多), B berlawanan, D tidak disebut.",
        "Key: 「睡眠有助于巩固刚学到的知识」 (有助于 = 有利于). C is the opposite (明显更多), B is the opposite, D is never mentioned."),
    heard(
        ["男：您退休前是中学历史老师，怎么想到来博物馆当志愿讲解员？", "女：讲了一辈子课，一下子闲下来很不习惯。这里的展品正好是我熟悉的内容。", "男：每周来几次？累不累？", "女：只有周末两天，站久了腿是有点儿酸，可看到孩子们听得入迷，就什么都忘了。"],
        ["女的每天都去博物馆", "女的退休前是导游", "女的周末去博物馆做讲解", "女的打算辞去志愿工作"], 2,
        "Pria: Sebelum pensiun Ibu guru sejarah SMP; kenapa menjadi pemandu sukarela di museum? Wanita: Seumur hidup mengajar, tiba-tiba menganggur rasanya aneh. Koleksi di sini kebetulan bidang yang saya kuasai. Pria: Berapa kali seminggu? Capek? Wanita: Hanya Sabtu dan Minggu; kaki memang pegal kalau lama berdiri, tetapi melihat anak-anak mendengarkan dengan asyik, semuanya terlupa.",
        "Man: You taught history before retiring; why volunteer as a museum guide? Woman: After a lifetime of teaching, sudden idleness felt strange. The exhibits here are what I know well. Man: How often do you come? Is it tiring? Woman: Only the two weekend days; my legs ache from standing, but when I see the children spellbound I forget everything.",
        "Kunci: 「只有周末两天」 + 志愿讲解员. A berlawanan (只有周末), B berlawanan (中学历史老师), D tidak dikatakan.",
        "Key: 「只有周末两天」 + 志愿讲解员. A is the opposite (只有周末), B is the opposite (中学历史老师), D is never said."),
]}]

HSK6_TALKS_2 = [
    group(
        "listen_passage",
        ["你花五十块钱买了一张电影票，看了二十分钟，发现这部电影非常无聊。这时候，你是继续看完，还是起身离开？多数人会选择留下，理由是“票都买了，不看就浪费了”。经济学家却认为，这种想法并不理性。买票的钱无论如何都收不回来了，这在经济学上叫“沉没成本”。继续坐在电影院里，不但钱回不来，还要再搭上一个多小时的时间。生活中这样的例子很多：一份不适合自己的工作，因为已经干了好几年而舍不得换；一个明显失败的项目，因为已经投入了大量资金而不肯停下。专家提醒，做决定的时候，应该看的是将来的收益和代价，而不是过去已经付出了多少。"],
        "Biaya hangus (沉没成本): uang tiket film yang membosankan tidak akan kembali, jadi bertahan menonton hanya menambah rugi waktu. Sama halnya dengan pekerjaan atau proyek: putuskan menurut untung-rugi ke depan, bukan menurut yang sudah dikeluarkan.",
        "Sunk cost (沉没成本): the money for a boring film is gone, so staying only costs more time. The same goes for a job or a project: decide by future gains and costs, not by what has already been spent.",
        [
            ("发现电影很无聊以后，多数人会怎么做？", ["要求退票", "继续看完", "马上离开", "换一部电影"], 1, "「多数人会选择留下」."),
            ("关于“沉没成本”，下列哪项正确？", ["是将来要付出的代价", "可以通过努力收回来", "是已经付出而且收不回来的", "只存在于商业活动中"], 2, "「买票的钱无论如何都收不回来了，这在经济学上叫“沉没成本”」."),
            ("专家认为做决定时应该考虑什么？", ["将来的收益和代价", "周围人的看法", "过去投入了多少", "当时的心情"], 0, "「应该看的是将来的收益和代价，而不是过去已经付出了多少」."),
        ]),
    group(
        "listen_passage",
        ["坐火车时，邻座的人大声打电话、孩子哭闹、手机外放视频，这些都让人头疼。为此，一些高铁线路推出了“静音车厢”。乘客在购票时可以自愿选择这种车厢，票价与普通车厢相同。上车后，乘客需要把手机调成静音或者振动，接打电话要到车厢连接处去，带孩子的旅客也要照看好孩子。列车员不再用广播报站，而是走到需要下车的旅客身边小声提醒。静音车厢推出后很受欢迎，尤其是经常出差、需要在车上工作或休息的人。不过也有人指出，安静不应该只是某一节车厢的规定，在任何公共场所不打扰别人，本来就是每个人应有的修养。"],
        "Gerbong senyap di kereta cepat: dipilih sukarela saat membeli tiket dengan harga sama; ponsel disenyapkan, telepon di sambungan gerbong, kondektur mengingatkan penumpang secara pribadi. Disukai, tetapi ada yang berpendapat tidak mengganggu orang lain semestinya berlaku di semua tempat umum.",
        "Quiet carriages on high-speed trains: chosen freely when booking, same price; phones on silent, calls between carriages, the attendant reminds passengers in person. Popular, though some say not disturbing others should be the rule in every public place.",
        [
            ("怎样才能坐静音车厢？", ["多付一些钱", "提前一个月预订", "购票时自愿选择", "上车后向列车员申请"], 2, "「乘客在购票时可以自愿选择这种车厢，票价与普通车厢相同」."),
            ("在静音车厢里，列车员怎样提醒旅客下车？", ["用广播通知", "发手机短信", "敲旅客的座位", "走到旅客身边小声提醒"], 3, "「列车员不再用广播报站，而是走到需要下车的旅客身边小声提醒」."),
            ("这段话最后提到了什么看法？", ["静音车厢应该涨价", "在公共场所都不应打扰别人", "带孩子的旅客不应坐高铁", "静音车厢的规定太严格"], 1,
             "「在任何公共场所不打扰别人，本来就是每个人应有的修养」. 修养 = budi pekerti.",
             "「在任何公共场所不打扰别人，本来就是每个人应有的修养」. 修养 = good manners, self-cultivation."),
        ]),
    group(
        "listen_passage",
        ["你有没有注意过，超市里的牛奶和鸡蛋几乎总是放在离入口最远的地方？这并不是偶然的。牛奶和鸡蛋是大多数家庭经常要买的东西，把它们放在最里面，顾客就不得不穿过一排排货架。一路上，零食、饮料、日用品不断进入视线，很多人就会顺手拿上几样原本没打算买的东西。同样的道理，收银台旁边总是摆着口香糖和巧克力，因为排队等候的时候，人最容易冲动消费。另外，超市的购物车也越做越大，研究发现，车子大了，人们往往觉得还没装满，不知不觉就多买了。所以，如果想控制开支，去超市前最好列一张清单，并且尽量别在肚子饿的时候去。"],
        "Siasat supermarket: susu dan telur ditaruh paling dalam agar pembeli melewati banyak rak; permen di dekat kasir memancing belanja impulsif saat antre; troli dibuat makin besar. Saran: buat daftar belanja dan jangan pergi saat lapar.",
        "Supermarket tricks: milk and eggs sit at the far end so that shoppers pass many shelves; sweets by the till catch impulse buyers in the queue; trolleys keep getting bigger. Advice: write a list and do not go hungry.",
        [
            ("超市为什么把牛奶放在最里面？", ["那里温度比较低", "让顾客经过更多的货架", "方便工作人员补货", "牛奶不太受欢迎"], 1, "「把它们放在最里面，顾客就不得不穿过一排排货架」."),
            ("收银台旁边为什么摆着口香糖和巧克力？", ["排队时人容易冲动消费", "这些东西容易被偷", "这些商品快过期了", "方便孩子自己拿"], 0, "「因为排队等候的时候，人最容易冲动消费」."),
            ("说话人建议怎样控制开支？", ["只带现金", "只在周末去超市", "饿的时候再去超市", "去之前列一张清单"], 3,
             "「去超市前最好列一张清单」. C berlawanan: 尽量别在肚子饿的时候去.",
             "「去超市前最好列一张清单」. C is the opposite: 尽量别在肚子饿的时候去."),
        ]),
    group(
        "listen_passage",
        ["珊瑚看上去像海底的植物，其实是由无数微小的动物组成的。珊瑚鲜艳的颜色来自生活在它体内的一种藻类，这种藻类通过光合作用为珊瑚提供大部分营养。然而，当海水温度连续几周偏高时，珊瑚会把藻类排出体外，自己变成白色，这就是“白化”。白化的珊瑚并没有立刻死亡，如果水温及时降下来，藻类还会回来；但如果高温持续太久，珊瑚就会饿死。珊瑚礁只占海底面积的千分之二左右，却养活了大约四分之一的海洋鱼类。为了保护它们，科学家正在尝试培育更耐热的珊瑚，再把它们移植到受损的海域。不过他们也承认，根本的办法还是控制全球气温的上升。"],
        "Pemutihan karang: karang adalah hewan; warnanya dari alga di dalam tubuhnya yang memberinya makanan. Jika air laut terlalu hangat berminggu-minggu, alga dikeluarkan dan karang memutih, lalu mati kelaparan bila panas berlanjut. Terumbu hanya 0,2% dasar laut tetapi menghidupi seperempat ikan laut.",
        "Coral bleaching: corals are animals; their colour comes from algae living inside them, which feed them. When the sea stays too warm for weeks, the algae are expelled and the coral turns white, then starves if the heat lasts. Reefs cover only 0.2% of the seabed but support a quarter of sea fish.",
        [
            ("珊瑚的颜色来自哪里？", ["海水中的矿物质", "珊瑚自己的骨骼", "它体内的藻类", "阳光的反射"], 2, "「珊瑚鲜艳的颜色来自生活在它体内的一种藻类」."),
            ("珊瑚白化的直接原因是什么？", ["海水温度持续偏高", "鱼类大量减少", "海水受到污染", "阳光不足"], 0, "「当海水温度连续几周偏高时，珊瑚会把藻类排出体外，自己变成白色」."),
            ("关于珊瑚礁，可以知道什么？", ["占海底面积的四分之一", "白化以后无法恢复", "是海洋中的一种植物", "养活了大量海洋鱼类"], 3,
             "「却养活了大约四分之一的海洋鱼类」. A tertukar (千分之二), B berlawanan (藻类还会回来), C berlawanan (其实是……动物).",
             "「却养活了大约四分之一的海洋鱼类」. A swaps the figures (千分之二), B is the opposite (藻类还会回来), C is the opposite (其实是……动物)."),
        ]),
    group(
        "listen_passage",
        ["老马在山区当了二十八年邮递员。他负责的那条邮路全长一百多公里，沿途有十几个村子，大部分路段汽车开不进去，只能步行。每个星期，他都要背着三十多斤重的邮包走上五天。刚工作的时候，包里装的大多是信件和报纸，其中最让村民盼望的，是外出打工的亲人寄回来的汇款单。老马说，那时候他一进村，孩子们就跟在后面喊：“送信的来了！”这些年，信越来越少，网购的包裹却越来越多，从手机、衣服到种子、化肥，什么都有。前年，通往山里的公路修好了，邮局给他配了一辆摩托车，原来五天的路程现在两天就能跑完。有人劝他申请调到县城去，他摇摇头说，这条路上的每一户人家他都认识，换了别人，乡亲们不习惯。"],
        "Pak Ma, tukang pos pegunungan selama 28 tahun: dulu berjalan kaki lima hari seminggu membawa surat dan wesel; kini surat berkurang dan paket belanja daring bertambah. Sejak ada jalan dan sepeda motor, lima hari menjadi dua. Ia tidak mau pindah ke kota karena mengenal setiap keluarga.",
        "Old Ma, a mountain postman for 28 years: he used to walk five days a week with letters and money orders; now letters are few and online parcels many. With the new road and a motorbike, five days became two. He will not move to town because he knows every household.",
        [
            ("以前老马主要怎样送邮件？", ["骑自行车", "步行", "开汽车", "骑马"], 1, "「大部分路段汽车开不进去，只能步行」."),
            ("过去村民最盼望收到什么？", ["报纸", "网购的包裹", "亲人寄回来的汇款单", "种子和化肥"], 2, "「其中最让村民盼望的，是外出打工的亲人寄回来的汇款单」."),
            ("公路修好以后有什么变化？", ["老马调到了县城", "村民不再网购了", "邮局取消了这条邮路", "送邮件用的时间缩短了"], 3, "「原来五天的路程现在两天就能跑完」."),
            ("老马为什么不愿意调走？", ["他和乡亲们已经很熟悉了", "县城的工资比较低", "他不会骑摩托车", "他马上就要退休了"], 0, "「这条路上的每一户人家他都认识，换了别人，乡亲们不习惯」."),
        ]),
    group(
        "listen_passage",
        ["很多伟大的发明都来自失败的实验，便利贴就是其中之一。上世纪六十年代末，一位化学家想研制一种黏性超强的胶水，结果做出来的东西黏性很弱，贴上去轻轻一揭就掉了。公司里没有人知道这种“失败的胶水”能用来做什么，它就这样被搁置了好几年。后来，他的一位同事在教堂唱歌时，夹在歌本里的书签总是掉出来，让他十分烦恼。他忽然想到了那种胶水：如果把它涂在纸条的背面，纸条既能贴住，又不会损坏书页。经过反复试验，可以随手贴、随手撕的小纸条终于诞生了。刚上市时，这种产品并不好卖，直到公司把大量样品免费送给办公室职员试用，人们才发现它的方便，订单随之大增。可见，一项发明有没有价值，有时取决于有没有人为它找到合适的用途。"],
        "Kertas tempel lahir dari lem yang gagal: seorang kimiawan ingin membuat lem superkuat tetapi hasilnya lemah dan dibiarkan bertahun-tahun; rekannya yang kesal karena pembatas buku nyanyiannya selalu jatuh menemukan kegunaannya. Baru laku setelah contohnya dibagikan gratis.",
        "Sticky notes came from a failed glue: a chemist wanted a super-strong glue but got a weak one that lay unused for years; a colleague annoyed by bookmarks falling out of his songbook found a use for it. It sold only after free samples were handed out.",
        [
            ("那位化学家原来想研制什么？", ["黏性超强的胶水", "不留痕迹的胶水", "一种新型的纸", "可以反复使用的书签"], 0, "「一位化学家想研制一种黏性超强的胶水」."),
            ("他的同事遇到了什么烦恼？", ["歌本经常丢失", "胶水弄脏了书页", "书签老是从歌本里掉出来", "记不住歌词"], 2, "「夹在歌本里的书签总是掉出来，让他十分烦恼」."),
            ("这种产品后来是怎么打开销路的？", ["降低了价格", "在电视上做广告", "请明星做宣传", "免费送样品给人试用"], 3, "「直到公司把大量样品免费送给办公室职员试用……订单随之大增」."),
            ("这段话主要想说明什么？", ["发明必须有明确的目标", "好产品不需要宣传", "失败的成果也可能找到用途", "同事之间应该互相帮助"], 2,
             "Kalimat penutup: 「一项发明有没有价值，有时取决于有没有人为它找到合适的用途」.",
             "The closing sentence: 「一项发明有没有价值，有时取决于有没有人为它找到合适的用途」."),
        ]),
]

HSK6_INTERVIEWS_2 = [
    group(
        "interview",
        [
            "女：欢迎收听今天的节目。我们请到的嘉宾是手语翻译员周明。周老师，您是怎么走上这条路的？",
            "男：我父母都是聋人，手语可以说是我的第一语言。小时候陪父母去医院、去银行，都是我在中间翻译。那时我就发现，聋人办一件小事要比别人多花好几倍的力气。",
            "女：手语翻译和普通的口译有什么不同？",
            "男：手语不是把汉语一个字一个字比出来，它有自己的语法，表情和身体的动作也是语言的一部分。同一个手势，配上不同的表情，意思可能完全相反。",
            "女：工作中最难的是什么？",
            "男：是专业词汇。在法庭或者医院，很多术语手语里没有现成的说法，我得先自己弄明白，再用聋人能理解的方式解释出来。翻错一个词，后果可能很严重。",
            "女：现在手语翻译的人数够用吗？",
            "男：远远不够。全国有两千多万听力障碍者，专职的手语翻译却只有几千人。好在这几年情况有了改善，不少电视新闻配上了手语，一些医院也开设了手语门诊。",
            "女：您对想学手语的听众有什么建议？",
            "男：别只跟着视频学，要多和聋人朋友交流。语言是活的，只有在使用中才能真正学会。",
        ],
        "Wawancara dengan penerjemah bahasa isyarat: orang tuanya tuli sehingga isyarat adalah bahasa pertamanya; bahasa isyarat punya tata bahasa sendiri dan ekspresi wajah ikut bermakna; yang tersulit istilah khusus di pengadilan dan rumah sakit; penerjemah masih sangat kurang; belajarlah dengan bergaul dengan orang tuli.",
        "Interview with a sign-language interpreter: his parents are deaf, so signing is his first language; sign language has its own grammar and facial expression carries meaning; the hardest part is technical terms in court and hospital; interpreters are far too few; learn by talking with deaf people.",
        [
            ("男的为什么从小就会手语？", ["学校开设了手语课", "他的父母都是聋人", "他自己听力不好", "邻居教过他"], 1, "「我父母都是聋人，手语可以说是我的第一语言」."),
            ("关于手语，男的是怎么说的？", ["就是用手比出一个个汉字", "各地的手语完全一样", "表情并不重要", "有自己的语法"], 3, "「手语不是把汉语一个字一个字比出来，它有自己的语法，表情和身体的动作也是语言的一部分」."),
            ("男的认为工作中最难的是什么？", ["翻译专业词汇", "长时间站着工作", "记住每个人的名字", "和法官打交道"], 0, "「是专业词汇……很多术语手语里没有现成的说法」."),
            ("男的给学手语的人提了什么建议？", ["多看教学视频", "先把语法学好", "多和聋人交流", "去医院实习"], 2, "「别只跟着视频学，要多和聋人朋友交流」."),
        ]),
    group(
        "interview",
        [
            "男：今天的嘉宾是刚从南极回来的随队医生陈静。陈医生，在南极当医生和在医院里有什么不一样？",
            "女：最大的不同是，那里只有我一个医生。在医院，遇到问题可以请别的科室会诊；在科考站，内科、外科、牙科全得自己来。出发前，我专门去学了半年拔牙和麻醉。",
            "男：队员们最常见的健康问题是什么？",
            "女：很多人以为是冻伤，其实不是。现在的防寒装备很好，冻伤很少见。最常见的反而是失眠和情绪低落。南极的冬天有两个多月见不到太阳，人的生物钟很容易乱。",
            "男：那您怎么帮助他们？",
            "女：药物只是辅助。我要求大家严格按时间表作息，每天一起吃饭，每周还组织乒乓球比赛和电影之夜。人一忙起来、热闹起来，心情自然就好了。",
            "男：有没有遇到过特别紧急的情况？",
            "女：有一次，一位机械师的手被机器压伤了。那时候天气恶劣，飞机根本进不来。我通过视频连线国内的专家，在他们的指导下做了手术，他的手最后保住了。",
            "男：这段经历给您带来了什么？",
            "女：让我明白，医生治的不只是病。在那样与世隔绝的地方，有人愿意听你说说话，有时比吃药还管用。",
        ],
        "Wawancara dengan dokter stasiun riset Antartika: ia satu-satunya dokter, jadi belajar cabut gigi dan anestesi dulu; masalah tersering bukan radang dingin melainkan susah tidur dan murung karena dua bulan tanpa matahari; obatnya jadwal teratur dan kegiatan bersama; pernah mengoperasi tangan seorang mekanik dengan bimbingan ahli lewat video.",
        "Interview with the doctor of an Antarctic station: she was the only doctor, so she first learned tooth extraction and anaesthesia; the commonest trouble is not frostbite but insomnia and low mood after two months without sun; her cure is a fixed timetable and group activities; she once operated on a mechanic's hand guided by experts over video.",
        [
            ("出发前，女的专门去学了什么？", ["开飞机", "修理机器", "拔牙和麻醉", "做饭"], 2, "「出发前，我专门去学了半年拔牙和麻醉」."),
            ("队员们最常见的健康问题是什么？", ["失眠和情绪低落", "冻伤", "感冒发烧", "营养不良"], 0,
             "「最常见的反而是失眠和情绪低落」. B adalah dugaan orang: 「很多人以为是冻伤，其实不是」.",
             "「最常见的反而是失眠和情绪低落」. B is what people assume: 「很多人以为是冻伤，其实不是」."),
            ("女的主要用什么办法帮助队员？", ["让他们多吃药", "安排规律的作息和集体活动", "送他们提前回国", "减少他们的工作量"], 1, "「药物只是辅助。我要求大家严格按时间表作息，每天一起吃饭，每周还组织乒乓球比赛和电影之夜」."),
            ("机械师受伤以后，女的是怎么处理的？", ["等飞机把他接走", "请别的医生来做手术", "只给他吃了止痛药", "在专家的远程指导下做了手术"], 3, "「我通过视频连线国内的专家，在他们的指导下做了手术」."),
        ]),
    group(
        "interview",
        [
            "女：听众朋友们好。提起云南，大家想到的往往是茶，可今天这位嘉宾种的是咖啡。杨先生，您种咖啡多少年了？",
            "男：整整二十年了。我们那个寨子海拔一千四百米，昼夜温差大，其实很适合种咖啡。不过早些年，我们种出来的豆子只能当原料，低价卖给大公司，一公斤才十几块钱。",
            "女：是什么让您决定做出改变的？",
            "男：有一年咖啡价格大跌，卖豆子的钱连人工费都不够，不少邻居把咖啡树砍了，改种别的。我舍不得，就想，产量拼不过别人，能不能在品质上想办法。",
            "女：具体是怎么做的呢？",
            "男：首先是采摘。以前不管红的绿的一起摘，现在只摘熟透的红果，一棵树要来回摘四五遍。其次是处理，我跑到外地学习了新的发酵方法。这样做出来的豆子产量少了三分之一，价格却翻了好几倍。",
            "女：现在您的咖啡主要卖到哪里？",
            "男：一半卖给国内大城市的咖啡馆，还有一部分出口。前年我在庄园里盖了几间客房，游客可以亲手摘咖啡、烘咖啡，这部分收入已经快赶上卖豆子了。",
            "女：村里的年轻人愿意留下来吗？",
            "男：以前都往外跑，这两年回来了七八个，有的做电商，有的当咖啡师。他们懂网络，比我会讲故事。",
        ],
        "Wawancara dengan petani kopi Yunnan: dulu bijinya hanya dijual murah sebagai bahan baku; ketika harga jatuh ia tidak menebang pohon tetapi mengejar mutu (hanya petik buah merah matang, cara fermentasi baru): hasil turun sepertiga, harga naik berlipat. Kini ada penginapan untuk wisatawan, dan anak muda mulai pulang.",
        "Interview with a Yunnan coffee grower: his beans once sold cheaply as raw material; when prices crashed he did not fell his trees but went for quality (picking only ripe red cherries, a new fermentation): a third less yield, several times the price. Now he has guest rooms for tourists, and young people are coming back.",
        [
            ("早些年，男的种的咖啡豆怎么样？", ["主要用来出口", "只能低价卖给大公司", "品质是全国最好的", "根本卖不出去"], 1, "「我们种出来的豆子只能当原料，低价卖给大公司」."),
            ("咖啡价格大跌的时候，男的是怎么想的？", ["改种茶叶", "把咖啡树砍掉", "扩大种植面积", "在品质上想办法"], 3,
             "「产量拼不过别人，能不能在品质上想办法」. B adalah tetangganya: 「不少邻居把咖啡树砍了」.",
             "「产量拼不过别人，能不能在品质上想办法」. B is what the neighbours did: 「不少邻居把咖啡树砍了」."),
            ("现在的采摘方法是什么样的？", ["只摘熟透的红果", "改用机器采摘", "一年只摘一遍", "红果绿果一起摘"], 0, "「现在只摘熟透的红果，一棵树要来回摘四五遍」. D = cara lama / the old way."),
            ("关于男的的庄园，可以知道什么？", ["咖啡豆全部出口", "年轻人都不愿意回来", "游客可以亲手做咖啡", "产量比以前高了"], 2,
             "「游客可以亲手摘咖啡、烘咖啡」. A berlawanan (一半卖给国内), B berlawanan (回来了七八个), D berlawanan (产量少了三分之一).",
             "「游客可以亲手摘咖啡、烘咖啡」. A is the opposite (一半卖给国内), B is the opposite (回来了七八个), D is the opposite (产量少了三分之一)."),
        ]),
]
