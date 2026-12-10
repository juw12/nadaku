"""HSK 7-9 in the HSK 3.0 format, reading: 21 + 5 + 14 questions, 50 minutes.

Part 1: three texts with seven choice questions each. Part 2: seven paragraphs to put in order (one is fixed in
place, one does not belong). Part 3: two texts with seven questions each, answered in at most ten characters.
The texts are original and shorter than those of the official paper.
"""
from lib import CHOOSE, _ex, ask, block, gap, part, section


def text(passage, id, en, *items):
    return block("mc_group", list(items), stim="read_long", opts=4, gist=True, passage=passage, id=id, en=en)


def short(question, answer, accept, ex, limit=10):
    """A question answered in at most ten characters. accept: alternatives, each a list of pieces that must all appear."""
    return {"q": question, "ans": answer, "accept": accept, "max": limit, **_ex(ex)}


PART1 = part(
    1, "mc_group", CHOOSE,
    text(["假如有人邀请你玩一个抛硬币的游戏：正面朝上，你赢一百五十元；反面朝上，你输一百元。你愿意参加吗？从数学上看，这个游戏对参加者明显有利，可实验的结果却出人意料——大多数人选择了拒绝。心理学家卡尼曼把这种现象称为“损失厌恶”：同样数量的损失给人带来的痛苦，大约是同等收益所带来的快乐的两倍。",
          "损失厌恶在生活中随处可见。股市里，不少投资者宁可长期持有不断下跌的股票，也不肯“割肉”卖出，因为只要不卖，亏损似乎就还没有成为事实。再比如，花钱买了电影票，开场十分钟就发现影片乏味至极，多数人还是会硬着头皮看完，理由是“不看就白花钱了”。其实票钱无论如何都收不回来了，继续坐下去，不过是在金钱之外再搭上两个小时。",
          "商家对这种心理可谓了如指掌。“免费试用三十天，不满意全额退款”的广告之所以屡试不爽，就是因为商品一旦到了手里，人们便把它看成了自己的东西，退回去就成了一种“损失”。同样的道理，“限时优惠，今晚截止”强调的也不是你能得到什么，而是你即将错过什么。",
          "那么，人为什么会对损失如此敏感？一种解释是，这是进化留给我们的印记。在食物匮乏的远古时代，多得到一份食物固然是好事，但失去一份食物却可能意味着死亡。对损失反应更强烈的人，更有可能活下来，并把这种倾向传给后代。",
          "了解了这一点，并不意味着我们就能彻底摆脱它，但至少可以在做重要决定之前多问自己一句：“假如现在是从零开始，我还会做出同样的选择吗？”如果答案是否定的，那就该考虑及时止损了。"],
         "Aversi kerugian: kebanyakan orang menolak taruhan lempar koin menang 150 / kalah 100, karena sakitnya rugi sekitar dua kali senangnya untung (Kahneman). Contoh: menahan saham yang terus turun, menonton film membosankan sampai habis, iklan “coba gratis 30 hari”. Asalnya diduga dari evolusi. Sebelum keputusan penting, tanyakan: kalau mulai dari nol, apakah aku tetap memilih ini?",
         "Loss aversion: most people refuse a coin bet of win 150 / lose 100, because a loss hurts about twice as much as an equal gain pleases (Kahneman). Examples: holding falling shares, sitting through a dull film, “30 days free trial” advertising. Its origin is thought to be evolution. Before a big decision ask: starting from zero, would I still choose this?",
         ask("关于抛硬币的游戏，下列哪项正确？", ["输和赢的金额相同", "多数人不愿意参加", "参加者往往输多赢少", "是卡尼曼亲自设计的"], 1, "大多数人选择了拒绝"),
         ask("根据第一段，“损失厌恶”指的是：", ["人们讨厌任何形式的赌博", "人们对收益和损失同样敏感", "损失带来的痛苦大于同等收益带来的快乐", "人们往往高估自己获胜的可能性"], 2, "同样数量的损失给人带来的痛苦，大约是同等收益所带来的快乐的两倍"),
         ask("投资者不肯卖出下跌的股票，是因为：", ["相信股票一定会涨回来", "卖出的手续过于复杂", "听从了专家的建议", "不愿意让亏损成为事实"], 3, "只要不卖，亏损似乎就还没有成为事实"),
         ask("第二段中“硬着头皮”的意思最可能是：", ["勉强去做不情愿的事", "做事不考虑后果", "态度十分坚决", "头脑不够灵活"], 0,
             ("影片乏味至极……还是会……看完: tidak ingin, tetapi memaksa diri → 勉强.", "影片乏味至极……还是会……看完: unwilling but forcing oneself → 勉强.")),
         ask("“免费试用”的广告为什么有效？", ["商品的质量确实很好", "退款的手续十分麻烦", "人们把到手的商品看成了自己的", "消费者不好意思退货"], 2, "商品一旦到了手里，人们便把它看成了自己的东西"),
         ask("关于损失厌恶的来源，作者介绍的解释是：", ["后天教育的结果", "商家长期宣传造成的", "现代社会竞争激烈所致", "进化过程中形成的倾向"], 3, "这是进化留给我们的印记"),
         ask("作者建议人们在做重要决定之前：", ["设想自己是从零开始", "多听取他人的意见", "先计算可能的收益", "尽量避免冒任何风险"], 0, "假如现在是从零开始，我还会做出同样的选择吗？")),
    text(["敦煌莫高窟现存洞窟七百三十五个，壁画总面积达四万五千平方米，被誉为“沙漠中的美术馆”。然而，这座美术馆却十分脆弱。壁画是画在泥质墙面上的，历经一千多年的风沙侵蚀，起甲、空鼓、酥碱等病害随处可见，有的画面已经模糊不清。",
          "自然的侵蚀尚可减缓，游客带来的压力却与日俱增。监测数据表明，四十名游客在洞窟中停留半个小时，窟内空气中的二氧化碳含量就会升高到原来的五倍，温度和湿度也随之上升，这对壁画的损害是不可逆的。一边是公众日益高涨的参观热情，一边是文物保护的迫切需要，矛盾十分尖锐。",
          "早在二十世纪八十年代末，敦煌研究院就提出了一个在当时看来近乎异想天开的设想：用计算机技术把莫高窟“搬”出洞窟，为它建立永久保存的数字档案。在那个个人电脑尚未普及的年代，这谈何容易。洞窟内空间狭小，墙面凹凸不平，无法一次拍下整面壁画。技术人员只好沿着墙面铺设轨道，让相机一小块一小块地移动拍摄，再由电脑把成千上万张照片拼接成完整的图像。一个中等大小的洞窟，往往要拍上几个月。",
          "经过三十多年的努力，目前已有近三百个洞窟完成了数字化采集。游客来到敦煌，要先在数字展示中心观看球幕电影，在逼真的影像中“走进”洞窟，了解它的历史和艺术，然后再进入实体洞窟短暂参观。这样一来，游客在洞窟内停留的时间大大缩短，看到的内容反而比过去更多、更清楚。",
          "如今，人们即使足不出户，也可以登录“数字敦煌”网站，把壁画放大到连颜料的裂纹都清晰可见的程度——这是在昏暗的洞窟里无论如何也做不到的。科技无法让壁画永远不老，却可以让它的容颜被长久地留存下来。"],
         "Gua Mogao di Dunhuang (735 gua, 45.000 m² lukisan dinding) rapuh: dindingnya dari tanah liat, dan 40 pengunjung selama setengah jam menaikkan CO₂ menjadi lima kali lipat. Sejak akhir 1980-an lukisan difoto sepetak demi sepetak dari rel lalu disambung komputer; hampir 300 gua sudah didigitalkan. Pengunjung menonton film kubah dulu, baru masuk gua sebentar; situs “Digital Dunhuang” bisa diperbesar sampai retakan cat terlihat.",
         "The Mogao caves at Dunhuang (735 caves, 45,000 m² of wall painting) are fragile: the walls are clay, and 40 visitors in half an hour raise the CO₂ fivefold. Since the late 1980s the paintings have been photographed patch by patch from rails and stitched by computer; nearly 300 caves are digitised. Visitors watch a dome film first and then enter briefly; the “Digital Dunhuang” site zooms in until the cracks in the paint show.",
         ask("根据第一段，莫高窟的壁画：", ["数量正在不断增加", "受到多种病害的威胁", "是画在石头墙面上的", "已有两千多年的历史"], 1, "起甲、空鼓、酥碱等病害随处可见"),
         ask("游客给壁画带来的主要影响是：", ["用手触摸壁画", "拍照时使用闪光灯", "改变了洞窟内的空气状况", "在墙面上乱写乱画"], 2, "二氧化碳含量就会升高到原来的五倍，温度和湿度也随之上升"),
         ask("第三段中“异想天开”说明当时这个设想：", ["被认为很难实现", "得到了普遍的支持", "已经有了成熟的技术", "是从国外借鉴来的"], 0,
             ("在那个个人电脑尚未普及的年代，这谈何容易 → dianggap hampir mustahil.", "在那个个人电脑尚未普及的年代，这谈何容易 → thought nearly impossible.")),
         ask("拍摄壁画时为什么要铺设轨道？", ["为了保护地面", "为了加快拍摄速度", "洞窟里的光线太暗", "无法一次拍下整面壁画"], 3, "洞窟内空间狭小，墙面凹凸不平，无法一次拍下整面壁画"),
         ask("现在游客参观莫高窟的方式是：", ["只能观看数字影像", "可以在洞窟内自由停留", "先看球幕电影，再进洞窟", "必须提前在网上学习"], 2, "要先在数字展示中心观看球幕电影……然后再进入实体洞窟短暂参观"),
         ask("关于“数字敦煌”网站，可以知道：", ["需要付费才能使用", "可以把壁画放大观看", "只对研究人员开放", "收录了全部洞窟的图像"], 1, "把壁画放大到连颜料的裂纹都清晰可见的程度"),
         ask("最适合做本文标题的是：", ["敦煌旅游指南", "沙漠中的美术馆", "壁画病害的治理", "用数字技术留住敦煌"], 3,
             ("Seluruh teks: masalah pelestarian → proyek digital → hasilnya. Kalimat penutup: 科技……可以让它的容颜被长久地留存下来.", "The whole text: the conservation problem → the digital project → its results. Closing line: 科技……可以让它的容颜被长久地留存下来."))),
    text(["走进一片森林，我们看到的是一棵棵各自独立的树木。然而在地下，情况截然不同：树木的根与无数真菌的菌丝缠绕在一起，结成了一张巨大的网络。科学家形象地把它称为森林的“地下互联网”。",
          "这张网络的基础是一种互利关系。真菌无法进行光合作用，需要从树木那里获得糖分；作为回报，纤细的菌丝能伸到树根到达不了的地方，帮助树木吸收水分和矿物质。更奇妙的是，同一张菌丝网往往同时连接着许多棵树，甚至是不同种类的树。",
          "加拿大生态学家西马德做过一个著名的实验。她给白桦树注入带有标记的碳，过了一段时间，竟然在附近的冷杉体内检测到了这种碳。进一步的研究发现，夏天，高大的白桦把一部分养分输送给生长在阴影里的冷杉；到了秋天，白桦落叶之后，常绿的冷杉又反过来“接济”白桦。",
          "在这张网络中，那些年龄最大、体型最大的树扮演着枢纽的角色，被称为“母树”。一棵母树可以与周围上百棵不同种类的树相连，把养分输送给光照不足的幼苗，提高它们的成活率。不仅如此，当一棵树遭到害虫袭击时，它还能通过网络发出化学“警报”，附近的树木接到信号后会提前合成防御物质，严阵以待。",
          "这些发现正在改变人们管理森林的方式。过去伐木时，人们往往优先砍掉最粗大的老树；而现在，一些林场开始有意识地保留母树，以帮助森林更快地恢复。",
          "当然，也有科学家提醒，“互助”“接济”这样的说法带有明显的拟人色彩，树木之间的物质流动究竟在多大程度上是“主动”的，仍然有待更多的研究来验证。但无论如何，森林远比我们过去想象的更像一个整体。"],
         "“Internet bawah tanah” hutan: akar pohon dan benang jamur membentuk jaringan. Jamur mendapat gula, pohon mendapat air dan mineral. Percobaan Simard: karbon bertanda dari birch ditemukan di cemara. “Pohon induk” terhubung dengan ratusan pohon, memberi makan anakan, dan pohon yang diserang hama mengirim “alarm” kimia. Kini sebagian pengelola hutan mempertahankan pohon induk; sebagian ilmuwan mengingatkan bahwa kata “saling membantu” bersifat memanusiakan.",
         "The forest's “underground internet”: tree roots and fungal threads form a network. The fungi get sugar; the trees get water and minerals. Simard's experiment: labelled carbon from a birch turned up in a fir. “Mother trees” link to hundreds of trees and feed seedlings, and a tree under insect attack sends a chemical “alarm”. Some foresters now keep the mother trees; some scientists warn that “helping” is a human way of putting it.",
         ask("“地下互联网”指的是：", ["树木之间交错的根", "树根与真菌菌丝结成的网络", "埋在森林地下的通信线路", "地下水流动的通道"], 1, "树木的根与无数真菌的菌丝缠绕在一起，结成了一张巨大的网络"),
         ask("在与树木的互利关系中，真菌得到的是：", ["糖分", "水分", "矿物质", "阳光"], 0, "需要从树木那里获得糖分"),
         ask("西马德的实验表明：", ["白桦比冷杉长得快", "冷杉无法独立生存", "不同种类的树之间存在养分交换", "碳在树木体内无法保存"], 2, "在附近的冷杉体内检测到了这种碳"),
         ask("关于“母树”，下列哪项不正确？", ["是年龄和体型最大的树", "能把养分输送给幼苗", "可以与上百棵树相连", "只与同一种类的树相连"], 3,
             ("一棵母树可以与周围上百棵不同种类的树相连: D bertentangan dengan teks.", "一棵母树可以与周围上百棵不同种类的树相连: D contradicts the text.")),
         ask("第四段中“严阵以待”的意思是：", ["迅速逃离危险", "做好准备等待对手", "向同伴发出求救信号", "表现得十分紧张"], 1,
             ("提前合成防御物质 = bersiap sebelum hama datang.", "提前合成防御物质 = getting ready before the pest arrives.")),
         ask("这些发现使一些林场：", ["停止了一切伐木活动", "优先砍伐最粗大的树", "开始大量种植白桦", "伐木时注意保留母树"], 3, "一些林场开始有意识地保留母树"),
         ask("一些科学家认为“互助”这样的说法：", ["完全没有根据", "已被实验充分证明", "带有拟人色彩，还需验证", "低估了树木的能力"], 2, "带有明显的拟人色彩……仍然有待更多的研究来验证")),
)

PART2 = part(
    2, "sentence_insert",
    ["Susun paragraf menjadi satu teks: pilih paragraf untuk tiap posisi. Satu paragraf adalah pengecoh dan tidak dipakai; paragraf G sudah di tempatnya.",
     "Put the paragraphs in order: choose the paragraph for each position. One paragraph does not belong and is left out; paragraph G is already in place."],
    block("sentence_insert", [
        gap(3, ("Pembuka memperkenalkan topik: 在纸出现之前……各种各样的书写材料.", "The opening introduces the topic: 在纸出现之前……各种各样的书写材料.")),
        gap(1, ("然而，这些材料 merujuk ke bahan-bahan di paragraf pertama (竹简, 丝帛) dan menyebut kekurangannya.", "然而，这些材料 points back to the materials of the first paragraph (竹简, 丝帛) and names their faults.")),
        gap(5, ("Kekurangan itu dijawab oleh Cai Lun: 既轻薄又便宜的纸. Paragraf G (此后数百年间) melanjutkannya.", "Cai Lun answers those faults: 既轻薄又便宜的纸. Paragraph G (此后数百年间) follows on from it.")),
        gap(0, ("Setelah menyebar di Tiongkok (G), kertas menyebar ke luar: 大约在公元八世纪……阿拉伯世界……欧洲.", "After spreading in China (G), paper spreads abroad: 大约在公元八世纪……阿拉伯世界……欧洲.")),
        gap(4, ("可以说…… menutup teks dengan penilaian dan keadaan sekarang. Paragraf C (指南针) bukan tentang kertas: pengecoh.", "可以说…… closes the text with a judgement and the present day. Paragraph C (指南针) is not about paper: the distractor.")),
    ], passage=["(1) → (2) → (3) → G → (4) → (5)", "G（位置已固定）　此后数百年间，纸逐渐取代了竹简和丝帛，成为中国最主要的书写材料，书籍的数量和种类也随之大大增加。"],
          order=True,
          sents=["大约在公元八世纪，造纸术经由中亚传到了阿拉伯世界，十二世纪前后又传入欧洲。在那里，它与后来出现的印刷术相结合，使书籍不再是少数人才买得起的奢侈品。",
                 "然而，这些材料都有明显的缺陷。竹简过于笨重，据说战国时一位学者出门讲学，随身带的书竟然装了整整五辆车；丝帛倒是轻便，价格却十分昂贵，普通人根本用不起。",
                 "指南针的发明同样经历了漫长的过程。最初人们把天然磁石磨成勺子的形状来指示方向，到了宋代，经过改进的指南针开始被广泛地用于航海。",
                 "在纸出现之前，人类曾经尝试过各种各样的书写材料。古埃及人用莎草，两河流域的人用泥板，欧洲人用羊皮；在中国，人们先是把文字刻在龟甲和兽骨上，后来又写在竹简和丝帛上。",
                 "可以说，如果没有纸，人类文明的进程也许要缓慢得多。即使在电子屏幕无处不在的今天，纸依然以各种形式存在于我们的生活之中，一时还难以被完全取代。",
                 "公元105年，东汉的蔡伦总结前人的经验，改进了造纸的方法。他用树皮、破布、旧渔网等随处可见的东西做原料，造出了既轻薄又便宜的纸，为知识的传播扫清了材料上的障碍。"],
          id="Sejarah kertas: bahan tulis sebelum kertas (bambu, sutra) → kekurangannya (berat, mahal) → Cai Lun memperbaiki pembuatan kertas pada 105 M → kertas menggantikan bambu dan sutra → menyebar ke dunia Arab dan Eropa → penutup: peradaban akan jauh lebih lambat tanpa kertas. Paragraf tentang kompas adalah pengecoh.",
          en="The history of paper: writing materials before paper (bamboo, silk) → their faults (heavy, costly) → Cai Lun improves papermaking in AD 105 → paper replaces bamboo and silk → it spreads to the Arab world and Europe → the close: civilisation would have moved far more slowly without paper. The paragraph about the compass is the distractor."),
)

PART3 = part(
    3, "mc_group",
    ["Jawab pertanyaan dengan paling banyak sepuluh karakter. Ambil kata-katanya dari teks.",
     "Answer each question in at most ten characters. Take the words from the text."],
    text(["在四川成都平原的西部，有一项已经运行了两千二百多年的水利工程——都江堰。它是世界上现存年代最久远、至今仍在使用的无坝引水工程。",
          "都江堰修建于公元前256年前后。当时，岷江从山区冲入平原，水流湍急，每到雨季就泛滥成灾，而到了旱季，平原上的农田又无水可用。秦国蜀郡太守李冰经过实地考察，决定不修筑拦河大坝，而是顺着水势加以引导。",
          "整个工程由三个主要部分组成。第一部分是“鱼嘴”，这是修在江心的一道分水堤，因形状像鱼的嘴而得名，它把岷江分为内江和外江：内江用于灌溉，外江用于排洪。第二部分是“飞沙堰”，内江的水量过大时，多余的水会从这里溢出，流回外江，同时把大部分泥沙也带走，起到溢洪和排沙的作用。第三部分是“宝瓶口”，它是在山体上凿开的一个缺口，像瓶颈一样控制着进入平原的水量。",
          "开凿宝瓶口的时候，还没有火药，坚硬的岩石成了最大的难题。李冰让人先用火把岩石烧热，再浇上冷水，利用热胀冷缩的原理使岩石裂开，前后花了八年时间才把山体凿通。",
          "都江堰最巧妙的地方在于，它能够自动调节水量。由于内江河道窄而深、外江河道宽而浅，在水位较低的旱季，大约六成的江水会流入内江，保证灌溉；而到了水位升高的洪水季节，大约六成的江水则从外江排走，避免平原受灾。",
          "有了都江堰，成都平原从此“水旱从人”，成为物产丰富的粮仓，被人们称为“天府之国”。2000年，都江堰被列入《世界遗产名录》。"],
         "Dujiangyan, bangunan pengairan tanpa bendungan berusia 2.200 tahun lebih di Sichuan, dibangun sekitar 256 SM oleh Li Bing. Tiga bagian: Yuzui (“mulut ikan”, membagi sungai menjadi sungai dalam untuk irigasi dan sungai luar untuk banjir), Feishayan (melimpahkan air dan membuang pasir), Baopingkou (celah di gunung yang dibuka dengan membakar batu lalu menyiramnya air dingin). Musim kering sekitar 60% air masuk ke sungai dalam; musim banjir sekitar 60% keluar lewat sungai luar. Dataran Chengdu pun dijuluki 天府之国.",
         "Dujiangyan, a dam-free irrigation work over 2,200 years old in Sichuan, built about 256 BC by Li Bing. Three parts: Yuzui (the “fish mouth”, dividing the river into an inner river for irrigation and an outer one for floods), Feishayan (spilling excess water and carrying off silt), Baopingkou (a gap cut in the hill by heating the rock and dousing it with cold water). In the dry season about 60% of the water enters the inner river; in flood about 60% leaves by the outer river. The Chengdu plain came to be called 天府之国.",
         short("都江堰是谁主持修建的？", "李冰", [["李冰"]], "秦国蜀郡太守李冰经过实地考察"),
         short("“鱼嘴”这个名字是怎么来的？", "形状像鱼的嘴", [["像鱼"], ["形状", "鱼"]], "因形状像鱼的嘴而得名"),
         short("外江的主要作用是什么？", "排洪", [["排洪"]], "内江用于灌溉，外江用于排洪"),
         short("飞沙堰有哪两个作用？", "溢洪和排沙", [["溢洪", "排沙"]], "起到溢洪和排沙的作用"),
         short("没有火药，李冰用什么办法使岩石裂开？", "火烧后浇冷水", [["火", "冷水"], ["烧", "水"], ["热胀冷缩"]], "先用火把岩石烧热，再浇上冷水"),
         short("旱季时，大约有多少江水流入内江？", "六成", [["六成"], ["六十"], ["60"]], "在水位较低的旱季，大约六成的江水会流入内江"),
         short("有了都江堰，成都平原被人们称为什么？", "天府之国", [["天府之国"]], "被人们称为“天府之国”")),
    text(["周梅是南方山区的一位果农，种了十几年的橙子。前些年，橙子的收购价一度跌到每斤八毛钱，连采摘的人工费都不够，眼看着满山的果子烂在树上，她心疼得直掉眼泪。",
          "转机出现在三年前。在外地做电商的弟弟回乡探亲，手把手地教她用手机做直播。起初她面对镜头紧张得说不出话，直播间里常常只有十几个人。她索性不再背那些准备好的台词，而是把手机架在果园里，一边干活一边跟网友聊天：橙子怎么种，什么时候摘，怎样挑才甜。没想到，这种朴实的风格反倒吸引了越来越多的观众。",
          "生鲜水果在运输途中难免有损坏。周梅在直播间里公开承诺：“坏一个赔两个。”这句话为她赢得了大批回头客，如今她的订单有一半以上来自老顾客。",
          "自己的日子好起来以后，周梅牵头成立了合作社，把村里六十多户果农组织到一起，统一标准、统一包装、统一销售。合作社规定，橙子的糖度必须达到十三度以上才能发货，达不到标准的一律不收。",
          "销路打开了，新的问题又来了：橙子的采摘期只有一个月左右，集中上市时卖不完，很容易积压腐烂。合作社贷款建起了冷库，把销售期从一个月延长到了四个月。那些个头偏小、卖相不好的橙子，则被加工成果汁和果酱，一点儿也不浪费。",
          "谈到今后的打算，周梅说，她最想做的是办一个培训班，把自己这几年摸索出来的经验教给更多的乡亲。"],
         "Zhou Mei, petani jeruk di pegunungan selatan: harga beli pernah jatuh sampai 0,8 yuan per jin. Tiga tahun lalu adiknya mengajarinya siaran langsung; gaya apa adanya dari kebun menarik penonton. Janjinya “rusak satu, ganti dua” mendatangkan pelanggan tetap. Ia mendirikan koperasi 60 lebih keluarga (kadar gula minimal 13), membangun gudang pendingin agar masa jual menjadi empat bulan, dan mengolah jeruk kecil menjadi jus dan selai. Rencananya: membuka kelas pelatihan.",
         "Zhou Mei, an orange grower in the southern hills: the buying price once fell to 0.8 yuan a jin. Three years ago her brother taught her to live-stream; her plain talk from the orchard drew viewers. Her promise “one bad, two back” won repeat buyers. She set up a co-operative of over 60 households (sugar level at least 13), built a cold store that stretches the selling season to four months, and turns small fruit into juice and jam. Her plan: to run a training class.",
         short("前些年，橙子的收购价最低时每斤多少钱？", "八毛钱", [["八毛"], ["八角"], ["0.8"]], "橙子的收购价一度跌到每斤八毛钱"),
         short("是谁教周梅做直播的？", "她的弟弟", [["弟弟"]], "在外地做电商的弟弟……手把手地教她用手机做直播"),
         short("周梅在直播间里向顾客承诺了什么？", "坏一个赔两个", [["坏一", "赔两"], ["坏1", "赔2"]], "坏一个赔两个"),
         short("合作社要求橙子的糖度达到多少才能发货？", "十三度以上", [["十三"], ["13"]], "橙子的糖度必须达到十三度以上才能发货"),
         short("合作社建冷库是为了解决什么问题？", "橙子积压腐烂", [["积压"], ["腐烂"], ["卖不完"], ["烂掉"], ["采摘期"], ["销售期"]], "集中上市时卖不完，很容易积压腐烂"),
         short("个头偏小的橙子被加工成了什么？", "果汁和果酱", [["果汁", "果酱"]], "被加工成果汁和果酱"),
         short("周梅今后最想做的事情是什么？", "办培训班", [["培训"]], "她最想做的是办一个培训班")),
)

READING = section("R", 50, PART1, PART2, PART3)
