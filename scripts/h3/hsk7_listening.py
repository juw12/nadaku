"""HSK 7-9 in the HSK 3.0 format, listening: 10 + 12 + 18 questions, about 33 minutes.

Part 1: two news items, five printed statements each (right, wrong, or not mentioned).
Parts 2 and 3: five recordings with six questions each. A choice question is heard and only its options are
printed; a fill-in question is a printed sentence and the missing words are typed.
"""
from lib import _ex, ask, block, part, section

JUDGE = ["√ 符合原文", "× 不符合原文", "〇 原文没提到"]
RIGHT, WRONG, ABSENT = 0, 1, 2


def news(audio, id, en, *items):
    return block("mc_group", list(items), stim="listen_passage", printed=True, opts=3, gist=True, audio=audio, id=id, en=en)


def judge(statement, ans, ex):
    return {"q": statement, "opts": JUDGE, "ans": ans, **_ex(ex)}


def talk(audio, id, en, *items):
    return block("mc_group", list(items), stim="listen_passage", opts=4, gist=True, audio=audio, id=id, en=en)


def fill(sentence, answer, accept, ex, reject=None, limit=10):
    """A printed sentence with a gap. accept: alternatives, each a list of pieces that must all be in the answer."""
    item = {"q": sentence, "ans": answer, "accept": accept, "max": limit, **_ex(ex)}
    if reject:
        item["reject"] = reject
    return item


PART1 = part(
    1, "mc_group",
    ["Dengarkan berita, lalu nilai tiap kalimat: √ sesuai, × tidak sesuai, 〇 tidak disebut. Kalimatnya tercetak: baca dulu sebelum audio mulai.",
     "Listen to the news, then judge each sentence: √ matches, × does not match, 〇 not mentioned. The sentences are printed: read them before the audio starts."],
    news(["今年七月一日起，南州市图书馆把闭馆时间从原来的晚上六点推迟到了晚上十点，周末还开放了通宵自习区。",
          "馆方公布的数据显示，延长开放两个月来，夜间入馆的读者累计达到十二万人次，其中三十五岁以下的读者超过七成。",
          "不少上班族表示，以前下了班赶到图书馆，往往已经快要关门了，如今终于可以安安静静地坐下来读一会儿书。",
          "不过，延长开放也给图书馆带来了不小的压力，最突出的就是人手不足。为此，馆方面向社会招募了三百多名志愿者，协助整理图书、维持秩序，同时增设了自助借还设备。",
          "馆长在接受采访时表示，夜间开放不是暑期的临时安排，今后将作为一项长期制度坚持下去。"],
         "Berita: Perpustakaan Kota Nanzhou sejak 1 Juli tutup pukul 22.00 (dulu 18.00) dan membuka area belajar semalam suntuk di akhir pekan. Dua bulan: 120.000 kunjungan malam, lebih dari 70% di bawah 35 tahun. Kekurangan petugas diatasi dengan 300 lebih relawan dan mesin swalayan. Jam malam akan dipertahankan.",
         "News: since 1 July the Nanzhou city library closes at 22:00 (it was 18:00) and opens an all-night study area at weekends. In two months: 120,000 evening visits, over 70% by people under 35. The staff shortage is met with 300 volunteers and self-service machines. The late hours will stay.",
         judge("南州市图书馆现在每天二十四小时开放。", WRONG,
               ("闭馆时间推迟到晚上十点; hanya area belajar akhir pekan yang buka semalam suntuk.", "闭馆时间推迟到晚上十点; only the weekend study area is open all night.")),
         judge("夜间到馆的读者以年轻人为主。", RIGHT, "三十五岁以下的读者超过七成"),
         judge("延长开放以后，图书的借阅量翻了一番。", ABSENT,
               ("Berita hanya menyebut jumlah kunjungan (十二万人次), tidak menyebut jumlah peminjaman.", "The news gives only the number of visits (十二万人次); borrowing is never mentioned.")),
         judge("招募志愿者是为了缓解人手紧张的问题。", RIGHT, "最突出的就是人手不足。为此，馆方面向社会招募了三百多名志愿者"),
         judge("暑假结束后，图书馆将恢复原来的开放时间。", WRONG, "不是暑期的临时安排，今后将作为一项长期制度坚持下去")),
    news(["随着新能源汽车的快速普及，动力电池的退役潮正在到来。业内预计，到二零三零年，我国每年退役的动力电池将超过三百万吨。",
          "这些电池并非一退役就毫无用处。容量还剩百分之八十左右的电池，经过检测和重组，可以用在储能电站、通信基站等对电池性能要求较低的场合，这叫做梯次利用；容量过低的电池则被拆解，从中提取锂、钴、镍等贵重金属。",
          "然而，记者调查发现，不少正规回收企业目前处于“吃不饱”的状态，大量退役电池流入了没有资质的小作坊。这些小作坊设备简陋，处理过程中既容易造成环境污染，又存在安全隐患。",
          "对此，有关部门近日出台新规，要求为每一块动力电池建立“身份证”，实现从生产、使用到回收的全程可追溯。"],
         "Berita: gelombang baterai kendaraan listrik yang pensiun (lebih dari 3 juta ton per tahun pada 2030). Baterai berkapasitas sekitar 80% dipakai ulang di stasiun penyimpan energi; yang terlalu rendah dibongkar untuk diambil logamnya. Perusahaan daur ulang resmi kekurangan pasokan karena baterai mengalir ke bengkel tanpa izin; aturan baru memberi tiap baterai “KTP” agar bisa dilacak.",
         "News: the wave of retired electric-car batteries (over 3 million tonnes a year by 2030). Batteries with about 80% capacity get a second use in energy storage; weaker ones are dismantled for their metals. Licensed recyclers are short of supply because batteries flow to unlicensed workshops; a new rule gives every battery an “identity card” so it can be traced.",
         judge("预计到2030年，我国每年退役的动力电池将超过三百万吨。", RIGHT, "到二零三零年，我国每年退役的动力电池将超过三百万吨"),
         judge("容量剩余八成左右的退役电池只能拆解处理。", WRONG,
               ("Yang sekitar 80% dipakai ulang (梯次利用); yang dibongkar adalah 容量过低的电池.", "Those at about 80% get a second use (梯次利用); it is 容量过低的电池 that are dismantled.")),
         judge("正规回收企业收到的退役电池数量不足。", RIGHT,
               ("“吃不饱” = tidak mendapat cukup bahan untuk diolah.", "“吃不饱” = they do not get enough to process.")),
         judge("小作坊给出的回收价格比正规企业高。", ABSENT,
               ("Berita menyebut baterai mengalir ke bengkel kecil, tetapi tidak menyebut harga.", "The news says batteries flow to the workshops, but no price is mentioned.")),
         judge("这则新闻主要谈的是新能源汽车的销售情况。", WRONG,
               ("Topiknya daur ulang baterai yang pensiun, bukan penjualan mobil.", "The topic is the recycling of retired batteries, not car sales."))),
)

PART2 = part(
    2, "mc_group",
    ["Dengarkan rekaman, lalu pilih jawaban atau isi kata yang hilang. Soal pilihan dibacakan; kalimat isian tercetak, jadi baca dulu sebelum audio mulai.",
     "Listen to the recording, then choose the answer or fill in the missing words. Choice questions are read aloud; the fill-in sentences are printed, so read them before the audio starts."],
    talk(["女：林教授，您好！很多人觉得水下考古既神秘又浪漫，实际情况是这样吗？",
          "男：恐怕要让大家失望了。浪漫谈不上，辛苦倒是真的。我们工作的海域，水下能见度常常不到一米，伸手几乎看不见自己的手指；再加上水流和低温，每次下潜最多只能工作四十分钟左右。可以说，恶劣的工作环境是我们面临的最大挑战。",
          "女：去年你们在南海发现的那艘明代沉船引起了很大的关注，能给我们介绍一下吗？",
          "男：那艘商船沉没在一千五百米深的海底，这个深度潜水员是无法到达的，我们是借助载人潜水器才发现并调查它的。船上的文物以瓷器为主，数量超过十万件，而且由于深海温度低、氧气少，这些瓷器保存得相当完好，有的连花纹都清晰可见。",
          "女：这么多文物，价值一定非常惊人吧？",
          "男：我常常跟学生说，考古不是寻宝。对我们而言，最珍贵的不是文物本身值多少钱，而是它所携带的历史信息：这艘船从哪儿出发，要到哪儿去，装了些什么货。这些信息能帮助我们还原当时海上贸易的真实面貌。",
          "女：那这艘沉船会被整体打捞上来吗？",
          "男：目前没有这个计划。国际上的共识是，水下文化遗产应当以原址保护为主，只有在遗址面临破坏威胁的时候，才考虑进行抢救性发掘。",
          "女：最后，对于想从事这一行的年轻人，您有什么建议？",
          "男：光有专业知识是不够的。水下工作对体能和心理素质的要求极高，所以我建议他们在打好专业基础的同时，一定要坚持锻炼，培养过硬的身体素质和心理素质。"],
         "Wawancara dengan arkeolog bawah air, Prof. Lin: jarak pandang kurang dari satu meter dan tiap penyelaman hanya sekitar 40 menit. Kapal dagang Dinasti Ming di kedalaman 1.500 m ditemukan dengan kapal selam berawak; lebih dari 100.000 keramiknya terawat baik. Arkeologi bukan berburu harta: yang paling berharga adalah informasi sejarah. Situs bawah air sebaiknya dilestarikan di tempat. Sarannya: ilmu ditambah fisik dan mental yang kuat.",
         "An interview with the underwater archaeologist Professor Lin: visibility under one metre and dives of about 40 minutes. A Ming merchant ship 1,500 m down was found with a crewed submersible; its 100,000 pieces of porcelain are well preserved. Archaeology is not treasure hunting: what matters most is historical information. Underwater sites should mainly be protected where they lie. His advice: knowledge plus physical and mental fitness.",
         ask("林教授认为水下考古最大的挑战是什么？", ["资金不足", "工作环境恶劣", "专业人才短缺", "设备过于陈旧"], 1, "恶劣的工作环境是我们面临的最大挑战"),
         ask("关于那艘明代沉船，下列哪项正确？", ["是一艘战船", "由潜水员最先发现", "沉没在近海浅水区", "船上的瓷器保存较好"], 3, "这些瓷器保存得相当完好"),
         fill("考古人员是借助________才发现并调查那艘沉船的。", "载人潜水器", [["潜水器"]], "我们是借助载人潜水器才发现并调查它的"),
         ask("林教授认为文物最珍贵的是什么？", ["市场价格", "制作工艺", "历史信息", "稀有程度"], 2, "最珍贵的不是文物本身值多少钱，而是它所携带的历史信息"),
         fill("国际上的共识是，水下文化遗产应当以________为主。", "原址保护", [["原址保护"]], "水下文化遗产应当以原址保护为主"),
         ask("林教授对年轻人的建议是什么？", ["多出国交流", "尽早下水实践", "先学好外语", "专业与身心素质并重"], 3, "在打好专业基础的同时，一定要坚持锻炼，培养过硬的身体素质和心理素质")),
    talk(["女：王经理，贵公司的报价我们看过了。每公斤六十八元，比我们现在的供应商高出将近百分之二十，这个价格恐怕偏高了。",
          "男：李总，一分钱一分货。我们的咖啡豆全部是人工采摘，并且通过了有机认证，品质您是可以放心的。",
          "女：品质我们认可，否则今天也不会坐在这儿。不过，我们在全国有四百多家门店，每年的采购量至少五十吨，这么大的订单，价格上总该有些诚意吧？",
          "男：如果贵方能保证五十吨的年采购量，我们可以降到六十二元。",
          "女：六十二元还是超出了我们的预算。这样吧，六十元，我们一次签三年。",
          "男：三年的合同，原材料和人工成本的变化我们很难预料。要不这样：价格就按六十元，但是双方每年协商一次，调整的幅度不超过百分之五。",
          "女：可以接受。再说说运输吧，我们希望每个月分批发货到上海的仓库，运费怎么算？",
          "男：按照惯例，运费是由买方承担的。不过考虑到是长期合作，我们愿意承担一半。",
          "女：好，那就一家一半。还有一点，如果到货后检验发现质量不达标，我们要有退货的权利，这一条必须写进合同。",
          "男：没问题。那我们回去尽快把合同拟好，下周三正式签字，您看如何？",
          "女：好，一言为定。"],
         "Negosiasi pembelian biji kopi: penawaran awal 68 yuan per kg dianggap terlalu tinggi; penjual menonjolkan petik tangan dan sertifikat organik. Pembeli punya 400 lebih gerai dan membeli minimal 50 ton setahun. Sepakat 60 yuan, dirundingkan ulang tiap tahun (maksimal 5%), dikirim bertahap tiap bulan ke Shanghai, ongkos kirim dibagi dua, hak retur ditulis di kontrak, tanda tangan Rabu depan.",
         "A negotiation over coffee beans: the first quote of 68 yuan a kilo is called too high; the seller points to hand picking and organic certification. The buyer has over 400 shops and buys at least 50 tonnes a year. They settle on 60 yuan, reviewed once a year (within 5%), monthly batches to Shanghai, freight shared half and half, a right of return written into the contract, signing next Wednesday.",
         ask("女的认为最初的报价怎么样？", ["偏高", "合理", "偏低", "难以判断"], 0, "这个价格恐怕偏高了"),
         ask("男的认为自家咖啡豆的优势是什么？", ["产量稳定", "包装精美", "人工采摘并有有机认证", "在国际上获过奖"], 2, "全部是人工采摘，并且通过了有机认证"),
         fill("双方最终商定的价格是每公斤________元。", "六十", [["六十"], ["60"]],
              ("六十八 → 六十二 → 价格就按六十元. Yang ditanya harga akhir.", "六十八 → 六十二 → 价格就按六十元. The question asks for the final price."),
              reject=["六十二", "六十八", "62", "68"]),
         ask("关于价格，双方还约定了什么？", ["每年协商一次", "三年内固定不变", "随市场价格每月调整", "采购量越大单价越低"], 0, "双方每年协商一次，调整的幅度不超过百分之五"),
         ask("运费由谁承担？", ["买方", "双方各一半", "卖方", "运输公司"], 1, "那就一家一半"),
         ask("根据对话，下列哪项正确？", ["合同已经签好了", "货物将一次性发往上海", "女方公司有四百多家门店", "质量不达标时只能换货"], 2,
             ("我们在全国有四百多家门店. A: tanda tangan baru Rabu depan; B: 每个月分批发货; D: 退货的权利.", "我们在全国有四百多家门店. A: signing is next Wednesday; B: 每个月分批发货; D: 退货的权利."))),
)

PART3 = part(
    3, "mc_group",
    ["Dengarkan rekaman, lalu pilih jawaban atau isi kata yang hilang. Tiap rekaman punya satu kalimat isian yang tercetak.",
     "Listen to the recording, then choose the answer or fill in the missing words. Each recording has one printed fill-in sentence."],
    talk(["很多同学在考试前喜欢熬夜复习，觉得少睡几个小时就能多记一些内容。可是从脑科学的角度看，这种做法往往得不偿失。",
          "我们白天学到的新知识，首先会存放在大脑一个叫海马体的地方。海马体就像一个临时仓库，容量有限，存放的东西也不牢固。",
          "到了夜里，特别是在深度睡眠阶段，大脑会把这些信息重新播放一遍，并且把它们一点一点地转移到大脑皮层，变成能够长期保存的记忆。也就是说，睡眠并不是大脑在休息，而是大脑在加班整理资料。",
          "有一项实验很能说明问题。研究人员让两组人学习同样的内容，然后一组正常睡觉，另一组整夜不睡。三天之后进行测试，尽管不睡的那一组后来把觉都补了回来，他们的成绩仍然比正常睡觉的一组低了大约百分之四十。可见，错过的那一夜，是补不回来的。",
          "此外，睡眠还有一项重要功能，那就是清理大脑在白天活动时产生的代谢废物。长期睡眠不足，这些废物就会堆积起来，增加患老年痴呆的风险。",
          "所以我给大家的建议是：与其熬夜，不如早睡；白天如果实在困了，可以午睡二十分钟左右，时间太长反而会越睡越没精神。"],
         "Ceramah tentang tidur dan ingatan: begadang sebelum ujian lebih banyak ruginya. Pengetahuan baru disimpan dulu di hipokampus (gudang sementara), lalu saat tidur nyenyak dipindahkan ke korteks otak. Percobaan: kelompok yang tidak tidur nilainya sekitar 40% lebih rendah walau sudah mengganti tidur. Kurang tidur menahun menaikkan risiko pikun. Saran: tidur lebih awal, tidur siang sekitar 20 menit.",
         "A talk on sleep and memory: staying up before an exam costs more than it gains. New knowledge sits first in the hippocampus (a temporary store) and is moved to the cerebral cortex in deep sleep. An experiment: the group that stayed awake scored about 40% lower even after catching up on sleep. Long-term lack of sleep raises the risk of dementia. Advice: sleep early; nap for about 20 minutes.",
         ask("说话人怎么看考前熬夜复习？", ["值得提倡", "得不偿失", "因人而异", "偶尔为之无妨"], 1, "这种做法往往得不偿失"),
         ask("说话人把海马体比作什么？", ["临时仓库", "播放机器", "加班的工人", "长期保存资料的档案室"], 0, "海马体就像一个临时仓库"),
         fill("在深度睡眠阶段，新的信息会被转移到________。", "大脑皮层", [["皮层"]], "把它们一点一点地转移到大脑皮层"),
         ask("关于那项实验，可以知道什么？", ["参加者都是大学生", "两组人学习的内容不同", "补觉无法弥补记忆的损失", "不睡的一组成绩低了四分之一"], 2, "错过的那一夜，是补不回来的"),
         ask("长期睡眠不足可能带来什么后果？", ["视力下降", "体重增加", "情绪失控", "患老年痴呆的风险上升"], 3, "增加患老年痴呆的风险"),
         ask("说话人建议午睡多长时间？", ["十分钟以内", "二十分钟左右", "四十分钟左右", "一个小时以上"], 1, "可以午睡二十分钟左右")),
    talk(["男：陈导，您的纪录片《守山人》最近获得了很多好评。这部片子拍了多久？",
          "女：前前后后一共五年。秦岭的护林员常年待在深山里，我们得跟着他们一起巡山，光是在山里过的冬天就有三个。",
          "男：拍摄过程中最大的困难是什么？",
          "女：很多人以为是山里的条件艰苦，其实最难的是让拍摄对象忘记镜头的存在。刚开始，护林员们一看见摄像机就浑身不自在，说话也像在背台词。我们花了差不多一年时间，跟他们同吃同住，他们才慢慢地把我们当成了自己人。",
          "男：听说拍到一半，资金出了问题？",
          "女：是的。投资方觉得这个题材没有市场，中途撤了资。当时我把自己的房子抵押了出去，才勉强把片子拍完。",
          "男：您认为纪录片最重要的价值是什么？",
          "女：真实。所以这部片子从头到尾没有一句解说词。我不想把自己的观点强加给观众，而是希望他们自己去看、自己去判断。",
          "男：影片播出后，去秦岭旅游的人多了不少，您怎么看？",
          "女：说实话，我有些担忧。关注是好事，可是人去得太多，对山林和护林员的工作来说都是负担。",
          "男：下一部作品有计划了吗？",
          "女：已经在筹备了。我想把镜头对准城市里的流动儿童，记录他们的成长。"],
         "Wawancara dengan sutradara dokumenter 《守山人》 (Penjaga Gunung): lima tahun mengikuti jagawana Qinling. Yang tersulit membuat mereka lupa kamera. Investor mundur, ia menggadaikan rumahnya. Nilai terpenting dokumenter: kejujuran, karena itu tanpa narasi supaya penonton menilai sendiri. Ia agak khawatir wisatawan bertambah. Film berikutnya tentang anak-anak pendatang di kota.",
         "An interview with the director of the documentary 《守山人》 (The Mountain Keepers): five years following the forest rangers of the Qinling. The hardest part was making them forget the camera. The investor pulled out and she mortgaged her home. A documentary's first value is truth, so there is no narration and viewers judge for themselves. She is a little worried by the rise in tourists. Her next film is about migrant children in cities.",
         ask("《守山人》拍摄了多长时间？", ["一年", "三年", "五年", "十年"], 2, "前前后后一共五年"),
         ask("资金出现问题以后，女的是怎么解决的？", ["向朋友借钱", "抵押了自己的房子", "寻找新的投资方", "缩短了拍摄周期"], 1, "我把自己的房子抵押了出去"),
         ask("女的认为纪录片最重要的价值是什么？", ["真实", "画面优美", "富有教育意义", "能带来商业回报"], 0,
             ("男：最重要的价值是什么？ 女：真实。", "男：最重要的价值是什么？ 女：真实。")),
         ask("影片为什么没有解说词？", ["为了节省经费", "护林员不善于表达", "画面已经足够精彩", "不想把观点强加给观众"], 3, "我不想把自己的观点强加给观众"),
         ask("对于去秦岭旅游的人增多，女的是什么态度？", ["十分欣慰", "无所谓", "感到意外", "有些担忧"], 3, "说实话，我有些担忧"),
         fill("女的下一部作品想记录城市里________的成长。", "流动儿童", [["流动儿童"]], "我想把镜头对准城市里的流动儿童")),
    talk(["各位好，我今天演讲的题目是《留住乡音》。",
          "去年春节回老家，我发现上小学的侄子一句家乡话也不会说。问起原因，他父母的回答是：怕孩子学了方言，普通话就说不标准了。",
          "这样的家庭并不少见。一项调查显示，在一些方言区，六到二十岁的人当中，能够熟练使用方言的已经不足三成。",
          "有人也许会说，语言不过是交流的工具，大家都说普通话，沟通起来不是更方便吗？可是在我看来，方言不仅仅是工具，更是文化的载体。地方戏曲、民间歌谣、古老的俗语，离开了方言，韵味也就荡然无存了。",
          "不少方言还被语言学家称为古代汉语的活化石，因为它们保留了许多古代的读音。用这些方言来朗读唐诗，往往比用普通话读更加押韵。",
          "当然，我并不是反对推广普通话。普通话和方言完全可以并存：在学校和工作场合说普通话，回到家里说方言，两者并不矛盾。研究也表明，从小接触两种语言的孩子，语言能力反而更强。",
          "那么，保护方言的关键在哪里呢？我认为不在学校，也不在政府，而在家庭。父母愿意开口对孩子说，方言才能一代一代传下去。",
          "令人欣慰的是，国家已经启动了语言资源保护工程，用录音、录像的方式把各地的方言记录保存下来。但是我更希望，方言不只是保存在资料库里，而是活在我们每天的生活里。"],
         "Pidato 《留住乡音》 (Menjaga logat kampung): keponakannya tidak bisa berbahasa daerah karena orang tuanya takut bahasa Mandarin bakunya terganggu. Kurang dari 30% orang berusia 6-20 tahun di beberapa daerah fasih berdialek. Dialek adalah wadah budaya dan “fosil hidup” yang menyimpan lafal kuno. Dialek dan Putonghua bisa hidup berdampingan; kuncinya ada di keluarga.",
         "A speech, 《留住乡音》 (Keeping the home accent): his nephew speaks no dialect because the parents fear for his standard Mandarin. In some regions under 30% of people aged 6 to 20 speak the dialect well. A dialect carries culture and is a “living fossil” that keeps ancient readings. Dialect and Putonghua can live side by side; the key is the family.",
         ask("侄子的父母为什么不教他说方言？", ["他们自己也不会说", "觉得方言不好听", "担心影响他的普通话", "学校不允许说方言"], 2, "怕孩子学了方言，普通话就说不标准了"),
         ask("根据调查，在一些方言区，六到二十岁的人当中能熟练使用方言的有多少？", ["超过一半", "大约六成", "接近七成", "不到三成"], 3, "能够熟练使用方言的已经不足三成"),
         fill("说话人认为，方言不仅仅是交流的工具，更是文化的________。", "载体", [["载体"]], "方言不仅仅是工具，更是文化的载体"),
         ask("一些方言为什么被称为“活化石”？", ["使用的人越来越少", "保留了古代的读音", "历史比普通话悠久", "只存在于偏远山区"], 1, "因为它们保留了许多古代的读音"),
         ask("说话人怎么看普通话和方言的关系？", ["两者可以并存", "应该以方言为主", "方言妨碍普通话的推广", "两种语言容易让孩子混淆"], 0, "普通话和方言完全可以并存"),
         ask("说话人认为保护方言的关键在哪里？", ["家庭", "学校", "政府", "资料库"], 0, "我认为不在学校，也不在政府，而在家庭")),
)

LISTENING = section("L", 33, PART1, PART2, PART3)
