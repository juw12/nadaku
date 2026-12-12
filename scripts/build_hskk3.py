"""Builds hskk3.js: the speaking papers in the HSK 3.0 format, after the official sample papers of
HSK Speaking, Levels 3 to 6 (中外语言交流合作中心):

    HSK 3  听后重复 8, 看图说话 5 (one picture each), 回答问题 2   about 15 minutes, 6 of them preparation
    HSK 4  听后复述 2, 看图说话 1 (three pictures), 回答问题 2      about 20 minutes, 10 of them preparation
    HSK 5  听后复述 2, 看图说话 1 (three pictures), 回答问题 2      about 23 minutes, 10 of them preparation
    HSK 6  听后复述 2, 看图说话 1 (four pictures), 回答问题 2       about 23 minutes, 10 of them preparation

Preparation comes right before the item it belongs to, so it is stored on the item (prep, in seconds).
The items are written for Nadaku; they are not official test items. HSK 3 to 5 live in hskk3_sets.py.

Pinyin is generated (jieba words, pypinyin readings, tone change of 一 and 不) and then read through by hand;
FIXES holds the corrections. A second pass (--check) reads every line again with plain pypinyin, without
Nadaku's word tables, and prints each syllable where the two disagree, to be settled by hand.

    python scripts/build_hskk3.py            writes hskk3.js
    python scripts/build_hskk3.py --review   also prints every pinyin line
    python scripts/build_hskk3.py --check    also prints where the second pinyin pass disagrees
"""
import json
import re
import sys
from pathlib import Path

import jieba
from pypinyin import Style, lazy_pinyin

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))

from hskk3_sets import SETS_H3, SETS_H4, SETS_H5  # noqa: E402

PICTURE_PROMPTS = {
    1: {
        "zh": "请根据图片说几句话。",
        "id": "Ucapkan beberapa kalimat tentang gambar ini.",
        "en": "Say a few sentences about this picture.",
    },
    3: {
        "zh": "请根据这三幅图片讲一个完整的故事。",
        "id": "Ceritakan satu cerita yang utuh berdasarkan tiga gambar ini.",
        "en": "Tell one complete story from these three pictures.",
    },
    4: {
        "zh": "请根据这四幅图片讲一个完整的故事。",
        "id": "Ceritakan satu cerita yang utuh berdasarkan empat gambar ini.",
        "en": "Tell one complete story from these four pictures.",
    },
}

# Per level: seconds to answer and seconds to prepare per item, as printed on the official sample paper.
# Points: the paper prints 100 points and no split per part, so each part is weighted by its answer time.
LEVELS = {
    "h3": {
        "hsk": "3", "prep": 6, "minutes": 15, "pictures": 1,
        "first": {"kind": "repeat", "seconds": 10, "prep": 0, "minutes": 4, "points": 24},
        "picture": {"seconds": 15, "prep": 0, "minutes": 2, "points": 22},
        "open": {"seconds": 90, "prep": 180, "minutes": 3, "points": 54},
    },
    "h4": {
        "hsk": "4", "prep": 10, "minutes": 20, "pictures": 3,
        "first": {"kind": "retell", "seconds": 40, "prep": 0, "minutes": 4, "points": 18},
        "picture": {"seconds": 120, "prep": 180, "minutes": 2, "points": 27},
        "open": {"seconds": 120, "prep": 210, "minutes": 4, "points": 55},
    },
    "h5": {
        "hsk": "5", "prep": 10, "minutes": 23, "pictures": 3,
        "first": {"kind": "retell", "seconds": 90, "prep": 0, "minutes": 6, "points": 30},
        "picture": {"seconds": 120, "prep": 180, "minutes": 2, "points": 20},
        "open": {"seconds": 150, "prep": 210, "minutes": 5, "points": 50},
    },
    "h6": {
        "hsk": "6", "prep": 10, "minutes": 23, "pictures": 4,
        "first": {"kind": "retell", "seconds": 90, "prep": 0, "minutes": 6, "points": 30},
        "picture": {"seconds": 120, "prep": 180, "minutes": 2, "points": 20},
        "open": {"seconds": 150, "prep": 210, "minutes": 5, "points": 50},
    },
}

NAMES = {
    "小张": "Xiǎo Zhāng", "小王": "Xiǎo Wáng", "小林": "Xiǎo Lín", "李女士": "Lǐ nǚshì", "王奶奶": "Wáng nǎinai",
    "北京": "Běijīng", "中国": "Zhōngguó", "中国人": "Zhōngguórén", "上海": "Shànghǎi", "成都": "Chéngdū", "西安": "Xī'ān",
    "孔子": "Kǒngzǐ", "小李": "Xiǎo Lǐ", "小明": "Xiǎo Míng", "小美": "Xiǎo Měi", "小陈": "Xiǎo Chén", "小周": "Xiǎo Zhōu",
    "老李": "Lǎo Lǐ", "小红": "Xiǎo Hóng", "小刚": "Xiǎo Gāng", "老王": "Lǎo Wáng", "小马": "Xiǎo Mǎ", "小高": "Xiǎo Gāo",
}
# Words jieba must know so that they come out as one token.
KEEP = ["点外卖", "外卖", "量体温", "一点儿", "有点儿", "匆匆忙忙"]

# Tokens to cut again: jieba joins these too far for pinyin spacing, or cuts them the wrong way round.
SPLIT = {
    "后进": "后 进", "人才": "人 才", "才能": "才 能", "连接": "连 接", "地下": "地 下", "下腰": "下 腰", "段时间": "段 时间",
    "每天花": "每天 花", "是因为": "是 因为", "住在一起": "住 在 一起", "越来越快": "越来越 快", "总的来说": "总的 来说",
    "互相关心": "互相 关心", "三十分钟": "三十 分钟", "量体温": "量 体温", "出租车司机": "出租车 司机", "在家办公": "在 家 办公",
    "读万卷书": "读 万 卷 书", "行万里路": "行 万 里 路", "多一点儿": "多 一点儿", "试一试": "试 一 试", "笑了笑": "笑 了 笑",
    "报了名": "报 了 名", "谈不上": "谈 不 上", "买不到": "买 不 到", "成问题": "成 问题", "一家人": "一 家 人", "吃晚饭": "吃 晚饭",
    "坐飞机": "坐 飞机", "喝咖啡": "喝 咖啡", "查资料": "查 资料", "点外卖": "点 外卖", "拍照片": "拍 照片", "接电话": "接 电话",
    "捡起来": "捡 起来", "看热闹": "看 热闹", "有分寸": "有 分寸", "从来不": "从来 不", "一两次": "一 两 次", "一两个": "一 两 个",
    "一个月": "一 个 月", "一整天": "一 整 天", "第一个": "第一 个", "第二个": "第二 个", "第三个": "第三 个", "第一天": "第一 天",
    "第二天": "第二 天", "十几个": "十 几 个", "好几个": "好 几 个", "七十岁": "七十 岁", "近几年": "近 几 年", "数学课": "数学 课",
    "数学界": "数学 界", "书本上": "书本 上", "原则上": "原则 上", "一路上": "一路 上", "一方面": "一 方面", "另一方面": "另 一 方面",
    "越多越": "越 多 越", "没想到": "没 想到", "不必要": "不 必要", "不服气": "不 服气", "俗话说": "俗话 说", "长时间": "长 时间",
    "一家": "一 家", "三年": "三 年", "一个": "一 个", "几页": "几 页", "一位": "一 位", "两年": "两 年", "两个": "两 个", "一天": "一 天",
    "三个": "三 个", "一座": "一 座", "十年": "十 年", "两种": "两 种", "三天": "三 天", "两天": "两 天", "半个": "半 个", "一年": "一 年",
    "一次": "一 次", "几下": "几 下", "一份": "一 份", "几天": "几 天", "两道": "两 道", "一辆": "一 辆", "一张": "一 张", "一种": "一 种",
    "一站": "一 站", "一部": "一 部", "一步": "一 步", "四幅": "四 幅", "几个": "几 个", "这家": "这 家", "这次": "这 次", "这位": "这 位",
    "那位": "那 位", "这份": "这 份", "每个": "每 个", "店里": "店 里", "更好": "更 好", "很大": "很 大", "最美": "最 美", "不小": "不 小",
    "常有": "常 有", "很快": "很 快", "很多": "很 多", "不好": "不 好", "不敢": "不 敢", "不会": "不 会", "不能": "不 能", "不是": "不 是",
    "不见": "不 见", "还有": "还 有", "有人": "有 人", "山上": "山 上", "书上": "书 上", "手里": "手 里", "在家": "在 家", "做起": "做 起",
    "做好": "做 好", "大事": "大 事", "小事": "小 事", "几十": "几 十", "正是": "正 是", "小房子": "小 房子",
    # HSK 3 to 5 (v48)
    "偷偷地": "偷偷 地", "很漂亮": "很 漂亮", "很着急": "很 着急", "很感": "很 感", "很有": "很 有", "很少": "很 少",
    "很久没": "很 久 没", "没过": "没 过", "洗衣服": "洗 衣服", "看看书": "看看 书", "睡睡觉": "睡 睡觉", "从那": "从 那",
    "刚跑": "刚 跑", "时会": "时 会", "说走": "说 走", "我会": "我 会", "本书": "本 书", "顿饭": "顿 饭", "带我去": "带 我 去",
    "迟早会": "迟早 会", "总会": "总 会", "上课时": "上课 时", "跑去": "跑 去", "跑来": "跑 来", "扔回": "扔 回", "打个": "打 个",
    "只用": "只 用", "出了门": "出 了 门", "成本低": "成本 低", "比较慢": "比较 慢", "太差": "太 差", "太贵": "太 贵",
    "大吵": "大 吵", "一封信": "一 封 信", "一辆车": "一 辆 车", "一顿饭": "一 顿 饭", "五公里": "五 公里", "十公里": "十 公里",
    "五十块": "五十 块", "几百米": "几 百 米", "两三个": "两 三 个", "前三天": "前 三 天", "一两天": "一 两 天",
    "一两点": "一 两 点", "十分钟": "十 分钟", "几分钟": "几 分钟", "喝一杯": "喝 一 杯", "吃完饭": "吃 完 饭",
    "多喝水": "多 喝 水", "各忙各": "各 忙 各", "十一点": "十一 点", "七点": "七 点", "八点": "八 点", "九点": "九 点",
    "六点": "六 点", "六点半": "六 点 半", "三次": "三 次", "两次": "两 次", "几次": "几 次", "几句": "几 句", "几件": "几 件",
    "几位": "几 位", "几层": "几 层", "几千": "几 千", "一件": "一 件", "一句": "一 句", "一只": "一 只", "一块": "一 块",
    "一幅": "一 幅", "一条": "一 条", "一架": "一 架", "一段": "一 段", "一班": "一 班", "一门": "一 门", "一顿": "一 顿",
    "上个月": "上 个 月", "好几年": "好 几 年", "买好": "买 好", "学好": "学 好", "得到处": "得 到处", "睡不着觉": "睡不着 觉",
    "三人行": "三 人 行", "必有": "必 有", "我师": "我 师", "听不懂": "听 不 懂", "看不懂": "看 不 懂", "看不到": "看 不 到",
    "比不上": "比 不 上", "帮不": "帮 不", "上忙": "上 忙", "打开门": "打开 门", "坐地铁": "坐 地铁", "坐火车": "坐 火车",
    "打电话": "打 电话", "打篮球": "打 篮球", "看电视": "看 电视", "吃零食": "吃 零食", "发消息": "发 消息", "发高烧": "发 高烧",
    "订房间": "订 房间", "看一看": "看 一 看", "说一说": "说 一 说", "谈一谈": "谈 一 谈", "尝一尝": "尝 一 尝",
    "冲上来": "冲 上来", "读出来": "读 出来", "咬着牙": "咬 着 牙", "老同事": "老 同事", "这件": "这 件",
    "几句话": "几 句 话", "打着": "打 着", "大大的": "大大 的", "来看": "来 看", "也好": "也 好", "歌唱": "歌 唱",
    "去过": "去 过", "不远": "不 远", "不想": "不 想", "十岁": "十 岁", "三点": "三 点", "两遍": "两 遍", "坐在": "坐 在",
    "家里人": "家里 人", "再也": "再 也", "不吃": "不 吃", "远亲不如近邻": "远亲 不如 近邻", "得不到": "得 不 到",
    "就走": "就 走", "很小": "很 小", "并不": "并 不", "十点": "十 点",
    "三幅": "三 幅", "整幅": "整 幅", "去向": "去 向", "第一步": "第一 步", "第一次": "第一 次", "老奶奶": "老 奶奶",
}

# Readings by hand for a whole token: neutral tones as Nadaku writes them elsewhere, and readings pypinyin gets wrong.
WORD_READINGS = {
    "觉得": "jué de", "喜欢": "xǐ huan", "地方": "dì fang", "朋友": "péng you", "时候": "shí hou", "有时候": "yǒu shí hou",
    "小时候": "xiǎo shí hou", "知道": "zhī dao", "什么": "shén me", "怎么": "zěn me", "那么": "nà me", "关系": "guān xi",
    "休息": "xiū xi", "早上": "zǎo shang", "晚上": "wǎn shang", "厉害": "lì hai", "明白": "míng bai", "起来": "qǐ lai",
    "下来": "xià lai", "出来": "chū lai", "回来": "huí lai", "过去": "guò qu", "下去": "xià qu", "故事": "gù shi",
    "告诉": "gào su", "态度": "tài du", "好处": "hǎo chu", "模糊": "mó hu", "事情": "shì qing", "亲戚": "qīn qi",
    "日子": "rì zi", "房子": "fáng zi", "孩子": "hái zi", "筷子": "kuài zi", "例子": "lì zi", "孙子": "sūn zi", "儿子": "ér zi",
    "漂亮": "piào liang", "东西": "dōng xi", "别人": "bié ren", "部分": "bù fen", "学生": "xué sheng", "精神": "jīng shen",
    "热闹": "rè nao", "困难": "kùn nan", "还是": "hái shi", "这个": "zhè ge", "哪个": "nǎ ge", "生意": "shēng yi",
    "运气": "yùn qi", "路上": "lù shang", "地上": "dì shang", "记得": "jì de", "变得": "biàn de", "分寸": "fēn cun",
    "知识": "zhī shi", "差不多": "chà bu duō", "总的": "zǒng de", "听听": "tīng ting", "谈谈": "tán tan", "试试": "shì shi",
    "那儿": "nàr", "一点儿": "yì diǎnr", "有点儿": "yǒu diǎnr", "为了": "wèi le", "因为": "yīn wèi", "为什么": "wèi shén me",
    "认为": "rèn wéi", "以为": "yǐ wéi", "成为": "chéng wéi", "行业": "háng yè", "尽量": "jǐn liàng", "处理": "chǔ lǐ",
    "重新": "chóng xīn", "重复": "chóng fù", "兴奋": "xīng fèn", "兴趣": "xìng qù", "音乐": "yīn yuè", "睡觉": "shuì jiào",
    "长期": "cháng qī", "数学": "shù xué", "数据": "shù jù", "强迫": "qiǎng pò", "强调": "qiáng diào", "要求": "yāo qiú",
    "挑战": "tiǎo zhàn", "了解": "liǎo jiě", "不得了": "bù dé liǎo", "宿舍": "sù shè", "教授": "jiào shòu", "教育": "jiào yù",
    "干活": "gàn huó", "放假": "fàng jià", "相比": "xiāng bǐ", "匆匆忙忙": "cōng cōng máng máng", "应该": "yīng gāi",
    "过分": "guò fèn", "照片": "zhào piàn", "降低": "jiàng dī", "当地": "dāng dì", "当时": "dāng shí", "当场": "dāng chǎng",
    # HSK 3 to 5 (v48)
    "哪儿": "nǎr", "这儿": "zhèr", "玩儿": "wánr", "早点儿": "zǎo diǎnr", "一会儿": "yí huìr", "商量": "shāng liang",
    "擦干": "cā gān", "月亮": "yuè liang", "没关系": "méi guān xi", "衣服": "yī fu", "清楚": "qīng chu", "眼睛": "yǎn jing",
    "睡不着": "shuì bu zháo", "看看": "kàn kan", "窗户": "chuāng hu", "舒服": "shū fu", "行李": "xíng li", "认识": "rèn shi",
    "电子书": "diàn zǐ shū", "待在": "dāi zài", "漂亮": "piào liang", "招呼": "zhāo hu", "打招呼": "dǎ zhāo hu",
    "消息": "xiāo xi", "脾气": "pí qi", "发脾气": "fā pí qi", "多少": "duō shao", "上来": "shàng lai", "妈妈": "mā ma",
    "爸爸": "bà ba", "爷爷": "yé ye", "奶奶": "nǎi nai", "哥哥": "gē ge", "姐姐": "jiě jie", "妹妹": "mèi mei",
    "弟弟": "dì di", "谢谢": "xiè xie", "朋友们": "péng you men", "同事们": "tóng shì men", "同学们": "tóng xué men", "我们": "wǒ men", "他们": "tā men", "她们": "tā men", "你们": "nǐ men",
}

# Readings by hand for a character that stands alone as a token.
SINGLE_READINGS = {
    "地": "de", "得": "de", "着": "zhe", "了": "le", "的": "de", "长": "cháng", "还": "hái", "为": "wèi", "教": "jiāo",
    "量": "liáng", "都": "dōu", "只": "zhǐ", "行": "xíng", "把": "bǎ", "好": "hǎo", "少": "shǎo", "更": "gèng", "要": "yào",
    "和": "hé", "给": "gěi", "看": "kàn", "中": "zhōng", "当": "dāng", "没": "méi", "种": "zhǒng", "挣": "zhèng",
    "省": "shěng", "难": "nán", "几": "jǐ", "卷": "juàn", "会": "huì", "个": "gè", "上": "shàng", "里": "lǐ", "吗": "ma",
    "那": "nà", "这": "zhè", "家": "jiā", "累": "lèi", "发": "fā", "空": "kōng", "作": "zuò", "过": "guò", "正": "zhèng",
    "弹": "tán", "倒": "dào", "背": "bèi", "处": "chù", "觉": "jiào",
}

SETS = {
    "A": {
        "retell": [
            {
                "zh": "小张大学毕业后进了一家大公司，工资高，工作也稳定。可是三年后，他却辞职回到家乡，开了一家小书店。亲戚朋友都不理解，觉得他太冲动。小张说，他从小就梦想有一家自己的书店，再不试一试，以后一定会后悔。刚开始书店几乎没有顾客，他就在店里举办读书活动，还请作家来和读者交流。慢慢地，来的人越来越多。现在，这家书店已经成了当地年轻人最喜欢去的地方之一。",
                "id": "Xiao Zhang bekerja di perusahaan besar, tapi tiga tahun kemudian berhenti dan membuka toko buku kecil di kampung halamannya. Keluarga dan teman tidak mengerti. Katanya, itu impiannya sejak kecil dan ia akan menyesal kalau tidak mencoba. Awalnya hampir tidak ada pembeli, lalu ia mengadakan acara membaca dan mengundang penulis. Sekarang toko itu jadi tempat favorit anak muda setempat.",
                "en": "Xiao Zhang had a stable, well-paid job at a big company, but after three years he quit and opened a small bookshop in his home town. Relatives and friends did not understand. He said it had been his dream since childhood and he would regret not trying. At first there were almost no customers, so he held reading events and invited writers. Now the shop is one of the favourite places of local young people.",
            },
            {
                "zh": "研究发现，睡觉前长时间看手机会影响睡眠质量。手机屏幕发出的光会让大脑以为现在还是白天，结果人越看越兴奋，很难入睡。长期睡眠不足不仅使人第二天没有精神，还会降低记忆力，甚至增加生病的风险。专家建议，睡觉前一个小时最好把手机放到卧室外面，可以听听轻松的音乐，或者读几页书，让身体和大脑慢慢放松下来。",
                "id": "Penelitian menunjukkan bahwa lama melihat ponsel sebelum tidur menurunkan kualitas tidur: cahaya layar membuat otak mengira masih siang, sehingga orang makin terjaga. Kurang tidur jangka panjang membuat lesu, menurunkan daya ingat dan menaikkan risiko sakit. Ahli menyarankan menaruh ponsel di luar kamar satu jam sebelum tidur, lalu mendengarkan musik santai atau membaca beberapa halaman buku.",
                "en": "Research shows that looking at a phone for a long time before bed harms sleep: the light of the screen makes the brain think it is still day, so people get more alert. Long-term lack of sleep makes people tired, weakens memory and raises the risk of illness. Experts advise leaving the phone outside the bedroom an hour before sleep and listening to calm music or reading a few pages instead.",
            },
        ],
        "picture": {
            "panels": [["briefcase", "laptop"], ["thermometer"], ["hospital", "stethoscope"], ["sunrise", "dumbbell"]],
            "id": "Empat gambar: bekerja lembur, demam, diperiksa dokter di rumah sakit, berolahraga di pagi hari.",
            "en": "Four pictures: working overtime, a fever, a check-up by a doctor at the hospital, exercise in the morning.",
            "model": "小王在一家公司工作，为了完成一个重要的项目，他连续几个星期每天加班到深夜，周末也不休息。有一天早上，他突然觉得头疼得厉害，一量体温，发现自己发烧了。同事劝他赶快去医院。医生给他做了检查，说他的病是长期过度劳累引起的，必须好好休息，否则身体会出大问题。这次生病让小王明白了健康比工作更重要。病好以后，他改变了生活习惯，每天早上起来锻炼身体，晚上也尽量按时下班。现在他不但身体越来越好，工作效率也比以前高了。",
        },
        "open": [
            {
                "zh": "你认为一个人的成功主要靠能力还是靠机会？为什么？",
                "id": "Menurutmu, keberhasilan seseorang terutama bergantung pada kemampuan atau pada kesempatan? Kenapa?",
                "en": "Do you think a person's success depends mainly on ability or on opportunity? Why?",
                "model": "我认为成功主要靠能力，机会只是起辅助作用。首先，机会对每个人来说其实差不多，但只有有能力的人才能抓住它。俗话说，机会是留给有准备的人的。其次，即使一个人靠运气得到了好的职位，如果没有能力，也很难长期做下去。拿我的一位朋友来说，他大学毕业时没有找到理想的工作，但他一直坚持学习外语和专业知识。两年后，一家外国公司招聘，他因为准备充分，很顺利地通过了面试。当然，我不否认机会的重要性，有时候它能改变一个人的命运。不过总的来说，能力是基础，有了能力，机会才有意义。",
            },
            {
                "zh": "有人说“距离产生美”，朋友之间也应该保持一定的距离。你同意吗？请谈谈你的看法。",
                "id": "Ada yang bilang 'jarak menciptakan keindahan', jadi teman pun sebaiknya menjaga jarak tertentu. Setujukah kamu? Ceritakan pendapatmu.",
                "en": "Some say 'distance creates beauty', so friends too should keep a certain distance. Do you agree? Give your view.",
                "model": "我基本同意这个观点。首先，每个人都需要自己的空间。朋友之间如果什么都要知道、什么都要管，时间长了，双方都会觉得有压力。其次，保持一定的距离可以让我们更加尊重对方的选择和生活习惯，减少不必要的矛盾。举个例子，我有两个朋友，以前住在一起，天天见面，结果常常为了一些小事吵架。后来他们分开住，一个月聚一两次，关系反而比以前更好了。当然，距离不等于冷淡。朋友遇到困难的时候，我们应该主动关心和帮助他。总之，我认为好的友谊既需要互相关心，也需要给对方留一点儿空间。",
            },
        ],
    },
    "B": {
        "retell": [
            {
                "zh": "有三个工人在工地上搬砖。有人问他们在做什么。第一个工人不耐烦地说：“没看见吗？我在搬砖。”第二个工人笑了笑说：“我在盖一座高楼。”第三个工人一边干活一边愉快地回答：“我在建设一座美丽的城市。”十年以后，第一个人还在工地上搬砖，第二个人成了工程师，第三个人成了前两个人的老板。这个故事告诉我们，对待工作的态度不同，人生的结果也会完全不同。",
                "id": "Tiga pekerja mengangkut bata di proyek. Ditanya sedang apa, yang pertama menjawab kesal: 'Mengangkut bata.' Yang kedua: 'Membangun gedung tinggi.' Yang ketiga dengan gembira: 'Membangun kota yang indah.' Sepuluh tahun kemudian yang pertama masih mengangkut bata, yang kedua jadi insinyur, yang ketiga jadi bos keduanya. Sikap terhadap pekerjaan menentukan hasil hidup.",
                "en": "Three workers were carrying bricks on a building site. Asked what they were doing, the first said impatiently, 'Carrying bricks.' The second said, 'Building a tall building.' The third answered cheerfully, 'Building a beautiful city.' Ten years later the first still carried bricks, the second was an engineer and the third was the boss of both. The attitude to work decides how a life turns out.",
            },
            {
                "zh": "近几年，越来越多的公司允许员工在家办公。在家办公的好处很明显：员工不用每天花一两个小时在路上，可以更灵活地安排时间；公司也能节省办公室的租金。不过，它也带来了一些新问题。比如，同事之间交流的机会少了，有些人会感到孤独；工作和生活的界限也变得模糊，不少人反而工作得更久。因此，有些公司把两种方式结合起来：每周三天在办公室，两天在家。",
                "id": "Makin banyak perusahaan mengizinkan karyawan bekerja dari rumah. Keuntungannya jelas: tidak perlu satu-dua jam di jalan, waktu lebih fleksibel, dan perusahaan hemat sewa kantor. Tapi ada masalah baru: kesempatan berkomunikasi berkurang, sebagian orang merasa kesepian, batas kerja dan hidup kabur sehingga banyak yang malah bekerja lebih lama. Karena itu ada perusahaan yang menggabungkan keduanya: tiga hari di kantor, dua hari di rumah.",
                "en": "More and more companies let staff work from home. The benefits are clear: no hour or two on the road each day, more flexible time, and the company saves office rent. But there are new problems: fewer chances to talk with colleagues, some feel lonely, and the line between work and life blurs so that many work longer. So some companies combine both: three days in the office, two at home.",
            },
        ],
        "picture": {
            "panels": [["plane", "map"], ["cloud-rain"], ["coffee", "book-open"], ["sun", "mountain"]],
            "id": "Empat gambar: naik pesawat dengan rencana perjalanan, hujan deras, berteduh di kedai kopi sambil membaca, mendaki gunung saat cerah.",
            "en": "Four pictures: a flight with a travel plan, heavy rain, shelter in a café with a book, a climb in the sunshine.",
            "model": "放假的时候，小林和朋友坐飞机去南方的一个城市旅游。出发前，他们查了地图，做了详细的计划，打算第一天就去爬当地最有名的山。没想到，他们刚到那儿，天就下起了大雨，而且一下就是一整天。两个人很失望，只好走进路边的一家咖啡馆躲雨。他们一边喝咖啡一边看书，还和热情的老板聊了起来。老板告诉他们，雨后山上的风景最美。第二天早上，太阳出来了，他们按照老板的建议去爬山，果然看到了非常漂亮的景色。小林觉得，旅行中的意外有时候也会带来惊喜。",
        },
        "open": [
            {
                "zh": "你觉得人工智能的发展对普通人的工作会产生什么影响？",
                "id": "Menurutmu, apa pengaruh perkembangan kecerdasan buatan terhadap pekerjaan orang biasa?",
                "en": "What effect do you think the development of artificial intelligence will have on the work of ordinary people?",
                "model": "我认为人工智能对普通人的工作既是挑战，也是机会。一方面，一些简单、重复的工作很可能被机器代替，比如数据输入、基础的翻译和客服。从事这些工作的人如果不提高自己，就有可能失业。另一方面，人工智能也会创造新的工作，而且能帮助我们提高效率。拿我自己来说，我现在常常用它来查资料、修改文章，以前要花两个小时的事情，现在半个小时就能完成，我可以把省下来的时间用在更需要思考的工作上。所以我觉得，我们没有必要害怕新技术，重要的是不断学习，学会利用它。总之，被代替的不是人，而是不愿意改变的人。",
            },
            {
                "zh": "有人认为钱越多越幸福，你怎么看？",
                "id": "Ada yang berpendapat makin banyak uang makin bahagia. Bagaimana pendapatmu?",
                "en": "Some think that the more money you have, the happier you are. What is your view?",
                "model": "我不完全同意这个观点。当然，钱是生活的基础，没有钱，连吃饭、看病都成问题，更谈不上幸福。但是，当基本的生活需要得到满足以后，钱和幸福的关系就没有那么密切了。首先，幸福更多地来自健康的身体和和睦的家庭，这些是钱买不到的。其次，为了挣更多的钱，有些人牺牲了休息和陪伴家人的时间，结果钱多了，快乐反而少了。我有一位亲戚，生意做得很大，可是他常常说，最怀念的还是以前一家人挤在小房子里吃晚饭的日子。总之，我认为钱很重要，但它只是幸福的条件之一，而不是全部。",
            },
        ],
    },
    "C": {
        "retell": [
            {
                "zh": "一位大学生上数学课迟到了，他看见黑板上写着两道题，以为是老师留的作业，就抄了下来。回到宿舍以后，他发现这两道题特别难，但还是花了好几天时间，终于把它们做了出来。当他把作业交给教授的时候，教授非常吃惊。原来，那两道题并不是作业，而是数学界多年来一直没有人能解决的难题。后来这位学生说，如果当时知道它们是世界难题，他可能根本不敢去尝试。",
                "id": "Seorang mahasiswa terlambat masuk kelas matematika. Ia melihat dua soal di papan tulis, mengira itu PR, lalu menyalinnya. Soalnya sangat sulit, tapi setelah beberapa hari ia berhasil mengerjakannya. Profesornya terkejut: itu bukan PR, melainkan dua soal yang bertahun-tahun belum terpecahkan. Katanya kemudian, kalau tahu itu soal tersulit dunia, mungkin ia tidak berani mencoba.",
                "en": "A student came late to a maths class, saw two problems on the blackboard, took them for homework and copied them. They were very hard, but after several days he solved them. The professor was astonished: they were not homework but problems nobody had solved for years. The student said later that had he known, he might not have dared to try.",
            },
            {
                "zh": "随着生活节奏越来越快，点外卖已经成为许多年轻人的习惯。只要在手机上点几下，半个小时之内，热的饭菜就能送到手里，既方便又省时间。可是，外卖也带来了严重的环境问题：每一份外卖都要用好几个塑料盒和塑料袋，这些垃圾很难处理。为了解决这个问题，一些城市开始鼓励商家使用可以回收的餐盒，也提醒顾客尽量不要一次性的筷子。保护环境，需要每个人从小事做起。",
                "id": "Hidup makin cepat, dan memesan makanan antar sudah jadi kebiasaan banyak anak muda: beberapa ketukan di ponsel, setengah jam kemudian makanan hangat tiba. Tapi ini menimbulkan masalah lingkungan: tiap pesanan memakai beberapa kotak dan kantong plastik yang sulit diolah. Beberapa kota mendorong penjual memakai kotak yang bisa didaur ulang dan mengingatkan pembeli agar tidak meminta sumpit sekali pakai.",
                "en": "As life gets faster, ordering food delivery has become a habit of many young people: a few taps on the phone and a hot meal arrives within half an hour. But it causes a serious environmental problem: each order uses several plastic boxes and bags that are hard to dispose of. Some cities encourage sellers to use recyclable boxes and remind customers not to ask for disposable chopsticks.",
            },
        ],
        "picture": {
            "panels": [["car-taxi-front", "briefcase"], ["smartphone"], ["phone-call"], ["gift"]],
            "id": "Empat gambar: naik taksi ke rapat, ponsel hilang, menelepon nomor sendiri, hadiah ucapan terima kasih.",
            "en": "Four pictures: a taxi ride to a meeting, a lost phone, a call to her own number, a thank-you gift.",
            "model": "上个星期五，李女士要去参加一个重要的会议。因为时间很紧，她叫了一辆出租车。一路上她都在看文件，到了以后匆匆忙忙地下了车。走进会议室的时候，她才发现手机不见了，里面有很多重要的资料和照片，她急得不得了。同事建议她用别人的电话打自己的号码试试。电话很快就通了，接电话的正是那位出租车司机。司机说他发现了手机，正准备送回来。半个小时后，司机把手机送到了公司门口。李女士非常感动，特意买了一份礼物表示感谢，可是司机笑着说，这只是他应该做的。",
        },
        "open": [
            {
                "zh": "如果可以重新选择，你还会选择现在的专业或者工作吗？为什么？",
                "id": "Kalau bisa memilih ulang, apakah kamu tetap memilih jurusan atau pekerjaanmu yang sekarang? Kenapa?",
                "en": "If you could choose again, would you still choose your present subject or job? Why?",
                "model": "如果可以重新选择，我想我还是会选择现在的专业。我学的是机械工程，当初选这个专业，主要是因为我从小就喜欢研究各种机器是怎么工作的。首先，这个专业让我把兴趣和工作结合在了一起。每当看到自己参加设计的产品被生产出来，我都很有成就感。其次，这份工作锻炼了我解决问题的能力。记得有一次，产品在测试中出了问题，我和同事花了整整一个星期，分析了几十组数据，才找到原因。那段时间虽然辛苦，但我学到的东西比在学校里一年学的还多。当然，这个行业压力不小，加班也是常有的事。不过总的来说，我不后悔自己的选择。",
            },
            {
                "zh": "现在很多人喜欢在社交媒体上分享自己的生活，你对这种现象有什么看法？",
                "id": "Sekarang banyak orang suka membagikan kehidupannya di media sosial. Bagaimana pendapatmu tentang hal ini?",
                "en": "Many people now like to share their lives on social media. What do you think of this?",
                "model": "我觉得在社交媒体上分享生活有好处，也有需要注意的地方。先说好处。通过分享，我们可以和远方的亲戚朋友保持联系，他们即使不在身边，也能了解我们的近况。另外，分享旅行、读书的经历，也可能给别人带来有用的信息。但是，这种现象也有不好的一面。有些人为了得到更多的关注，只展示生活中最完美的部分，这容易让别人产生比较的心理，觉得自己的生活不如别人。还有人不注意保护隐私，把家庭地址、孩子的照片都发到网上，这是很危险的。我自己偶尔也会分享，但我给自己定了一个原则：只分享真实的内容，不公开个人信息。总之，分享本身没有问题，关键是要有分寸。",
            },
        ],
    },
    "D": {
        "retell": [
            {
                "zh": "一家大公司招聘经理，来面试的人很多，个个都很优秀。面试的房间门口，地上有一张废纸。前面的十几个人都从它旁边走了过去，好像没看见一样。只有最后一位年轻人弯下腰，把纸捡起来，扔进了垃圾桶。面试结束以后，老板当场宣布录取这位年轻人。别人很不服气，老板解释说：“那张纸是我故意放在那儿的。一个连小事都愿意认真做的人，才能把大事做好。”",
                "id": "Sebuah perusahaan besar mencari manajer; pelamarnya banyak dan semuanya hebat. Di depan pintu ruang wawancara ada selembar kertas bekas. Belasan orang melewatinya begitu saja. Hanya pemuda terakhir yang membungkuk, memungutnya dan membuangnya ke tempat sampah. Bos langsung menerimanya dan menjelaskan: 'Kertas itu sengaja saya taruh. Orang yang mau mengerjakan hal kecil dengan sungguh-sungguh baru bisa mengerjakan hal besar.'",
                "en": "A big company was hiring a manager; many excellent people came. A piece of waste paper lay on the floor by the interview room. A dozen candidates walked past it. Only the last young man bent down, picked it up and put it in the bin. The boss hired him on the spot and explained: 'I put that paper there on purpose. Only someone who does small things properly can do big things well.'",
            },
            {
                "zh": "很多人以为，只有跑步、游泳这样的剧烈运动才能锻炼身体。其实，走路也是一种很好的运动。医生指出，每天快走三十分钟，可以改善心脏的功能，控制体重，还能缓解工作带来的压力。和其他运动相比，走路不需要特别的场地和设备，也不容易受伤，几乎适合所有年龄的人。所以，如果你平时工作很忙，没有时间去健身房，不妨提前一站下车，走路去上班。",
                "id": "Banyak orang mengira hanya olahraga berat seperti lari dan renang yang menyehatkan. Padahal berjalan kaki juga olahraga yang baik: jalan cepat tiga puluh menit sehari memperbaiki fungsi jantung, menjaga berat badan dan mengurangi stres kerja. Tidak perlu tempat atau alat khusus, jarang cedera, dan cocok untuk hampir semua umur. Kalau sibuk dan tak sempat ke gym, turunlah satu halte lebih awal dan berjalan ke kantor.",
                "en": "Many people think only hard exercise such as running and swimming keeps you fit. In fact walking is good exercise too: thirty minutes of brisk walking a day improves the heart, controls weight and eases work stress. It needs no special place or equipment, rarely causes injury and suits almost every age. If you are busy and cannot go to the gym, get off one stop early and walk to work.",
            },
        ],
        "picture": {
            "panels": [["gift", "smartphone"], ["glasses"], ["presentation"], ["phone-call", "earth"]],
            "id": "Empat gambar: hadiah ponsel pintar, kacamata dan kebingungan, kelas belajar, panggilan dengan keluarga di luar negeri.",
            "en": "Four pictures: a smartphone as a present, glasses and confusion, a class, a call with family abroad.",
            "model": "王奶奶过七十岁生日的时候，孙子送给她一份特别的礼物——一部智能手机。一开始，王奶奶戴着眼镜研究了半天，还是不知道怎么用，连接电话都会按错。她有点儿灰心，觉得自己年纪大了，学不会新东西。后来，她听说社区专门为老年人开了一个手机学习班，就报了名。老师很有耐心，一步一步地教大家怎么打字、怎么付钱、怎么拍照片。王奶奶学得特别认真，回家还反复练习。两个月以后，她不但能用手机买菜，还学会了视频通话。现在，她每个周末都和在国外工作的儿子视频聊天。她高兴地说：“只要肯学，什么时候都不晚。”",
        },
        "open": [
            {
                "zh": "你认为父母应该怎样教育孩子？严格一点儿好，还是自由一点儿好？",
                "id": "Menurutmu, bagaimana seharusnya orang tua mendidik anak? Lebih baik agak ketat atau agak bebas?",
                "en": "How do you think parents should bring up children? Is it better to be rather strict or rather free?",
                "model": "我认为教育孩子应该把严格和自由结合起来，不过如果一定要选，我更赞成给孩子多一点儿自由。首先，孩子只有在自由的环境中，才能发现自己真正的兴趣。如果父母什么都替孩子安排好，孩子就会失去独立思考的能力。其次，过分严格容易使孩子害怕失败，做事的时候不敢尝试新的方法。拿我自己来说，小时候父母从来不强迫我参加各种辅导班，而是让我自己选择。我选了画画，虽然后来没有成为画家，但是画画培养了我的耐心和观察能力，这对我现在的工作很有帮助。当然，自由不等于不管。在安全、诚实这些原则问题上，父母必须严格要求。总之，原则上严格，方法上自由，我觉得这是最理想的教育方式。",
            },
            {
                "zh": "有人说“读万卷书不如行万里路”，你同意这种说法吗？请说明理由。",
                "id": "Ada yang bilang 'membaca sepuluh ribu buku tidak sebaik berjalan sepuluh ribu li'. Setujukah kamu? Jelaskan alasanmu.",
                "en": "Some say 'reading ten thousand books is not as good as travelling ten thousand li'. Do you agree? Give your reasons.",
                "model": "我认为读书和旅行各有各的作用，不能简单地说哪个更重要，但是对现在的年轻人来说，我觉得“行万里路”更值得强调。首先，书本上的知识是别人的经验，只有亲自去看、去做，才能真正理解。比如，我在书上读过很多关于中国文化的介绍，可是直到我去了北京，在胡同里和当地人聊天，才真正感受到什么是中国人的热情。其次，旅行能锻炼一个人解决问题的能力。在陌生的地方，订车票、问路、处理各种意外，都得靠自己。当然，这并不是说读书没有用。没有知识作基础，走再多的路也只是看热闹。总之，最好的办法是把两者结合起来：带着书上的问题去旅行，再带着旅行中的发现回到书里。",
            },
        ],
    },
}

# Corrections after reading the generated pinyin: (wrong, right), applied to the finished line.
FIXES = [
    ("dōu de kào zìjǐ", "dōu děi kào zìjǐ"), ("yí bù yi bù", "yí bù yí bù"), ("——", " — "),
    # HSK 3 to 5 (v48): 得 as "must", measure words said twice
    ("hái de huàn", "hái děi huàn"), ("zìjǐ de xiān", "zìjǐ děi xiān"), ("yì tiáo yi tiáo", "yì tiáo yì tiáo"),
    ("shuǐliú dédào chù", "shuǐ liú de dàochù"), ("cháng shuō dehuà", "cháng shuō de huà"),
    ("biéren dehuà", "biéren de huà"), ("huángěi wǒ sònglái", "hái gěi wǒ sònglái"), ("yuèlái yuèshǎo", "yuèláiyuè shǎo"),
    ("óngxué men", "óngxuémen"), ("óngshì men", "óngshìmen"), ("éngyou men", "éngyoumen"), ("débúdào", "dé bú dào"),
    # Found by listing every reading of the common polyphonic characters: 只 as a measure word, 得 in 得不到
    ("yì zhǐ xiǎogǒu", "yì zhī xiǎogǒu"), ("dōu de bú dào", "dōu dé bú dào"),
]

PUNCTUATION = {
    "，": ", ", "。": ". ", "？": "? ", "！": "! ", "：": ": ", "；": "; ", "、": ", ", "——": " — ",
    "“": " “", "”": "” ",
}
TONE_MARKS = {
    1: "āēīōūǖ", 2: "áéíóúǘ", 3: "ǎěǐǒǔǚ", 4: "àèìòùǜ",
}
NUMBER_CHARS = set("零一二三四五六七八九十百千万第")


def tone_of(syllable):
    for tone, marks in TONE_MARKS.items():
        if any(mark in syllable for mark in marks):
            return tone
    return 0


def is_chinese(char):
    return "\u4e00" <= char <= "\u9fff"


def cut_again(word):
    if word in SPLIT:
        return [piece for part in SPLIT[word].split() for piece in cut_again(part)]
    if len(word) == 4 and word not in WORD_READINGS and all(is_chinese(char) for char in word):
        return cut_again(word[:2]) + cut_again(word[2:])
    return [word]


WORDS_ADDED = []


def words_of(text):
    # Once only: every add_word call raises jieba's total count, and the cut of later lines would drift with it.
    if not WORDS_ADDED:
        for word in KEEP + list(NAMES):
            jieba.add_word(word)
        WORDS_ADDED.append(True)
    return [piece for word in jieba.lcut(text, HMM=False) if word for piece in cut_again(word)]


def syllables_of(word):
    if word in WORD_READINGS:
        hand = WORD_READINGS[word].split()
        if len(hand) == len(word):
            return hand
        # 儿 written as a final r: one syllable fewer than characters.
        return hand[:-1] + [hand[-1][:-1], "r"]
    if len(word) == 1 and word in SINGLE_READINGS:
        return [SINGLE_READINGS[word]]
    syllables = lazy_pinyin(word, style=Style.TONE)
    if len(syllables) != len(word):
        raise SystemExit(f"pinyin length differs for {word}: {syllables}")
    return syllables


def readings(text):
    """One (character, syllable, word index, position in word, word length, is a name) per Chinese character; other text passes through."""
    out = []
    for index, word in enumerate(words_of(text)):
        if word in NAMES:
            out.append((word, NAMES[word], index, 0, 1, True))
            continue
        if not any(is_chinese(char) for char in word):
            out.append((word, None, index, 0, 1, False))
            continue
        for position, (char, syllable) in enumerate(zip(word, syllables_of(word))):
            out.append((char, syllable if is_chinese(char) else None, index, position, len(word), False))
    return out


def apply_tone_change(entries):
    """一 and 不 change tone before the next syllable; 儿 after a syllable becomes r."""
    result = [list(entry) for entry in entries]
    for i, entry in enumerate(result):
        char, syllable = entry[0], entry[1]
        following = result[i + 1] if i + 1 < len(result) else None
        previous = result[i - 1] if i > 0 else None
        next_syllable = following[1] if following and following[1] and not following[5] else None
        if char == "不" and next_syllable and tone_of(next_syllable) == 4:
            entry[1] = "bú"
        if char == "一" and next_syllable:
            in_number = (previous and previous[0] in NUMBER_CHARS) or (following[0] in NUMBER_CHARS) or following[0] in "月号日"
            last_of_longer_word = entry[4] > 1 and entry[3] == entry[4] - 1
            if previous and previous[0] == following[0]:
                entry[1] = "yi"
            elif not in_number and not last_of_longer_word:
                entry[1] = "yí" if tone_of(next_syllable) == 4 else "yì"
    return result


def pinyin_line(text):
    entries = apply_tone_change(readings(text))
    pieces = []
    current_word = None
    for char, syllable, word_index, position, _length, is_name in entries:
        if syllable is None:
            pieces.append(("punct", char))
            current_word = None
            continue
        if is_name:
            pieces.append(("word", syllable))
            current_word = None
            continue
        if char == "儿" and position > 0 and syllable == "er" and pieces and pieces[-1][0] == "word":
            pieces[-1] = ("word", pieces[-1][1] + "r")
            continue
        if word_index == current_word and pieces and pieces[-1][0] == "word":
            joiner = "'" if syllable[0] in "aāáǎàoōóǒòeēéěè" else ""
            pieces[-1] = ("word", pieces[-1][1] + joiner + syllable)
        else:
            pieces.append(("word", syllable))
            current_word = word_index
    line = ""
    for kind, value in pieces:
        if kind == "word":
            line += value + " "
        else:
            mark = value
            for zh_mark, latin in PUNCTUATION.items():
                mark = mark.replace(zh_mark, latin)
            line = line.rstrip(" ") + mark if mark.strip() and mark[0] not in " “" else line + mark.lstrip(" ") if mark.startswith(" “") else line.rstrip(" ") + mark
    line = re.sub(r"\s+", " ", line).strip()
    line = re.sub(r"“ ", "“", line)
    line = re.sub(r" ”", "”", line)
    line = re.sub(r"([,.?!:;])(?=[^\s”])", r"\1 ", line)
    # Capital letter at the start and after the end of a sentence.
    line = re.sub(r"(^|[.?!]\s+|[.?!]”\s+|:\s+“|,\s+“|^“)([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])", lambda m: m.group(1) + m.group(2).upper(), line)
    for wrong, right in FIXES:
        line = line.replace(wrong, right)
    return line


def item(base, seconds, extra=None, prep=0):
    out = {"zh": base["zh"], "py": pinyin_line(base["zh"]), "id": base["id"], "en": base["en"], "sec": seconds}
    if prep:
        out["prep"] = prep
    if extra:
        out.update(extra)
    if base.get("model"):
        out["model"] = base["model"]
        out["model_py"] = pinyin_line(base["model"])
    return out


def picture_items(level, content):
    """HSK 3 has five single pictures; HSK 4 to 6 have one story told from three or four pictures."""
    config = LEVELS[level]
    spec = config["picture"]
    prompt = PICTURE_PROMPTS[config["pictures"]]
    pictures = content["picture"] if isinstance(content["picture"], list) else [content["picture"]]
    out = []
    for picture in pictures:
        scene = {"pics": picture["pics"]} if "pics" in picture else {"panels": picture["panels"]}
        if "panels" in scene and len(scene["panels"]) != config["pictures"]:
            raise SystemExit(f"{level}: a picture story needs {config['pictures']} pictures, got {len(scene['panels'])}")
        scene["story"] = {"id": picture["id"], "en": picture["en"]}
        out.append(item({**prompt, "model": picture["model"]}, spec["seconds"], scene, spec["prep"]))
    return out


def paper(level, set_name, content):
    config = LEVELS[level]
    first, picture, last = config["first"], config["picture"], config["open"]
    parts = [
        {"part": 1, "kind": first["kind"], "minutes": first["minutes"], "points": first["points"],
         "items": [item(entry, first["seconds"]) for entry in content[first["kind"]]]},
        {"part": 2, "kind": "picture", "minutes": picture["minutes"], "points": picture["points"],
         "items": picture_items(level, content)},
        {"part": 3, "kind": "open", "minutes": last["minutes"], "points": last["points"],
         "items": [item(entry, last["seconds"], None, last["prep"]) for entry in content["open"]]},
    ]
    if sum(part["points"] for part in parts) != 100:
        raise SystemExit(f"{level}: the part points must add up to 100")
    prepared = sum(entry.get("prep", 0) for part in parts for entry in part["items"])
    if prepared != config["prep"] * 60:
        raise SystemExit(f"{level}: preparation per item adds up to {prepared} s, the paper says {config['prep']} min")
    return {
        "id": level, "hsk": config["hsk"], "format": 3, "set": set_name, "prep": config["prep"], "prepEach": True,
        "minutes": config["minutes"], "total": 100, "pass": 60, "parts": parts,
    }


HEADER = """// Nadaku speaking papers in the HSK 3.0 format: HSK Speaking, Levels 3 to 6, after the official sample papers
// (HSK 3: 听后重复 8, 看图说话 5, 回答问题 2; HSK 4 to 6: 听后复述 2, 看图说话 1, 回答问题 2).
// Preparation belongs to the item it stands before (prep, in seconds). Original practice items written for Nadaku,
// not official test items. Built by scripts/build_hskk3.py; pinyin is generated, checked by a second pass and read
// by hand. The official paper prints 100 points and no split per part: part points are weighted by answer time.
"""

ALL_SETS = {"h3": SETS_H3, "h4": SETS_H4, "h5": SETS_H5}


def second_pass(text):
    """Plain pypinyin on the whole line: no Nadaku word tables, no tone change. One syllable per Chinese character."""
    syllables = lazy_pinyin(text, style=Style.TONE, neutral_tone_with_five=False, errors=lambda chars: list(chars))
    chinese = [char for char in text if is_chinese(char)]
    out = [syllable for syllable in syllables if syllable and not any(is_chinese(c) for c in syllable) and syllable[0].isalpha()]
    return out if len(out) == len(chinese) else None


def bare(syllable):
    plain = syllable.lower()
    for marks, letter in (("āáǎà", "a"), ("ēéěè", "e"), ("īíǐì", "i"), ("ōóǒò", "o"), ("ūúǔù", "u"), ("ǖǘǚǜ", "ü")):
        for mark in marks:
            plain = plain.replace(mark, letter)
    return plain


def disagreements(text):
    """Characters where Nadaku's reading and the second pass differ in more than tone change of 一/不 or a neutral tone."""
    first = [(entry[0], entry[1]) for entry in apply_tone_change(readings(text)) if entry[1] and not entry[5] and is_chinese(entry[0])]
    names = [word for word in words_of(text) if word in NAMES]
    plain_text = text
    for name in names:
        plain_text = plain_text.replace(name, "")
    second = second_pass(plain_text)
    if second is None or len(second) != len(first):
        return [("?", "length differs", "")]
    out = []
    for index, ((char, mine), theirs) in enumerate(zip(first, second)):
        if mine == theirs or char in "一不":
            continue
        neutral_only = bare(mine) == bare(theirs) and tone_of(mine) == 0
        context = "".join(pair[0] for pair in first[max(0, index - 3): index + 4])
        out.append((char, f"{mine} / {theirs}", context, neutral_only))
    return out


def main():
    all_sets = {**ALL_SETS, "h6": SETS}
    papers = {level: {name: paper(level, name, content) for name, content in all_sets[level].items()} for level in LEVELS}
    text = HEADER + "const HSKK3_PAPERS = " + json.dumps(papers, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (ROOT / "hskk3.js").write_text(text, encoding="utf-8", newline="\n")
    counts = ", ".join(f"{level} {len(sets)} sets" for level, sets in papers.items())
    print("hskk3.js written:", len(text), "characters;", counts)
    only = [arg for arg in sys.argv[1:] if arg in LEVELS] or list(LEVELS)
    for level in only:
        for name, set_paper in papers[level].items():
            for part in set_paper["parts"]:
                for index, entry in enumerate(part["items"]):
                    label = f"{level} {name} {part['kind']} {index + 1}"
                    lines = [("", entry["zh"], entry["py"])]
                    if entry.get("model"):
                        lines.append(("model ", entry["model"], entry["model_py"]))
                    for prefix, chinese, pinyin in lines:
                        if "--review" in sys.argv:
                            print(f"\n== {label} {prefix}({len(chinese)} chars)\n{pinyin}")
                        if "--check" in sys.argv:
                            for found in disagreements(chinese):
                                if len(found) == 4 and found[3] and "--all" not in sys.argv:
                                    continue
                                print(f"{label} {prefix}| {found[0]} {found[1]} | {found[2]}")


if __name__ == "__main__":
    main()
