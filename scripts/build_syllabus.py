"""Builds syllabus_data.js: the HSK 3.0 syllabus in numbers for the resources page of the Exam tab.

Source: the level syllabus PDFs of chinesemocktest.com (an independent site that compiles the syllabus of the new HSK).
Only facts go into Nadaku: how many words, characters (to recognise and to write by hand), topics, tasks and grammar points a level adds, the names of the
topic areas, the grammar points of HSK 6, and which words of the list are not in Nadaku's decks yet (word and pinyin).
Explanations and example sentences of the PDFs are not copied; the page links to the PDFs.

Usage:
    python scripts/build_syllabus.py            download the PDFs to .cache/syllabus (once) and write syllabus_data.js
    python scripts/build_syllabus.py --check    fail if syllabus_data.js differs from a fresh build

Needs PyMuPDF (pip install pymupdf).
"""
import json
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "syllabus"
PDF_URL = "https://chinesemocktest.com/public/pdf/new-hsk{level}-syllabus.pdf"
LEVELS = ["1", "2", "3", "4", "5", "6", "7-9"]

# Rows of the tables in each PDF, counted once by hand from the extracted tables: (topics, tasks, grammar points,
# rows of the character table). The number of vocabulary entries is counted from the PDF on every build.
COUNTS = {
    "1": (30, 59, 70, 246), "2": (34, 76, 78, 225), "3": (54, 109, 96, 434), "4": (77, 139, 95, 591),
    "5": (72, 109, 70, 581), "6": (68, 97, 50, 563), "7-9": (92, 89, 134, 1648),
}

# Misprints of the PDFs, set right here: (word, pinyin as printed) -> pinyin.
PINYIN_FIX = {
    ("线上", "xiàshàng"): "xiànshàng",
    ("计划", "jìhuá"): "jìhuà",
    ("重量", "zhòngliáng"): "zhòngliàng",
    ("学位", "xuèwèi"): "xuéwèi",
}

# The character table of a PDF holds two lists of the syllabus one after the other, without a heading between them:
# the characters to recognise (认读字) and the characters to write by hand (书写字). Per level: (characters to
# recognise, how many of those are also on a handwriting list). HSK 1 and 2 share one handwriting list of 100
# characters: 95 of them are HSK 1 characters and 5 are HSK 2 characters. Compared character by character with the
# official syllabus (中文水平考试HSK考试大纲, November 2025) on 2026-12-12: every list is the same.
# scripts/build_syllabus_lists.py splits the table and fails when these numbers do not come out.
CHARS = {"1": (246, 95), "2": (125, 5), "3": (284, 150), "4": (441, 150), "5": (431, 150), "6": (413, 150), "7-9": (1148, 500)}

# Topic areas of each level: first level of the topic table and the second-level names under it.
TOPICS = {
    "1": [["基本信息", ["个人信息", "事件信息", "物品信息", "环境信息"]], ["日常生活", ["交往", "饮食", "交通出行", "购物", "医疗健康", "休闲"]], ["教育情况", ["学习情况", "校园生活"]], ["职场生活", ["工作情况", "职业"]], ["文化与传统", ["饮食文化"]]],
    "2": [["基本信息", ["个人信息", "事件信息", "物品信息", "环境信息"]], ["日常生活", ["交往", "饮食", "交通出行", "购物", "医疗健康", "休闲", "家庭生活"]], ["教育情况", ["学习情况", "校园生活"]], ["职场生活", ["工作情况", "职业"]], ["文化与传统", ["传统习俗", "饮食文化", "姓氏文化"]]],
    "3": [["日常生活", ["个人情况", "日常事务", "交往", "饮食", "交通出行", "购物", "医疗健康", "休闲", "社区", "家庭生活"]], ["教育情况", ["学习情况", "校园生活", "教育问题"]], ["职场生活", ["日常办公", "职业与经历"]], ["自然与环境", ["自然", "环境"]], ["当代社会", ["社会情况", "文艺", "体育"]], ["文化与传统", ["饮食文化", "风俗传统"]]],
    "4": [["日常生活", ["个人情况", "日常事务", "交往", "饮食", "交通出行", "购物", "医疗健康", "休闲", "社区", "家庭生活"]], ["教育情况", ["学习情况", "校园生活", "教育问题"]], ["职场生活", ["日常办公", "职业与经历", "单位情况"]], ["自然与环境", ["自然", "环境"]], ["科学技术", ["科技发展", "科学知识"]], ["当代社会", ["概况", "经济现象", "社会现象", "文艺", "体育", "中外交流"]], ["文化与传统", ["语言文字", "饮食文化", "民俗传统", "人文景观", "历史"]]],
    "5": [["日常生活", ["日常事务", "饮食", "交通出行", "购物", "医疗健康", "休闲", "社区", "家庭生活"]], ["教育情况", ["学习情况", "校园生活", "教育问题"]], ["职场生活", ["职业与经历", "经营与管理"]], ["自然与环境", ["自然", "环境"]], ["科学技术", ["科技发展", "科学知识"]], ["当代社会", ["概况", "经济现象", "社会现象", "文艺", "体育", "中外交流"]], ["文化与传统", ["语言文字", "民俗传统", "人文景观", "传统思想与艺术", "历史", "古代科技"]]],
    "6": [["日常生活", ["日常事务", "饮食", "交通出行", "医疗健康", "社区"]], ["教育情况", ["学习情况", "校园生活", "教育问题"]], ["职场生活", ["职业与经历", "经营与管理"]], ["自然与环境", ["自然", "环境"]], ["科学技术", ["科技发展", "科学知识"]], ["当代社会", ["经济现象", "社会现象", "文艺", "体育", "中外交流"]], ["文化与传统", ["语言文字", "民俗传统", "人文景观", "传统思想与艺术", "历史", "古代科技"]]],
    "7-9": [["个体与社会", ["人际交往", "形象服饰", "饮食餐饮", "建筑与社区", "休闲娱乐", "学业职业"]], ["国家与社会", ["人口与发展", "教育发展", "媒介与传播", "健康与医疗", "交通与运输", "经济与生产", "法制与治安", "社会公共管理"]], ["文化与传统", ["文学艺术", "历史", "哲学思想", "习俗礼俗", "文化遗产"]], ["自然与环境", ["宇宙环境", "地质环境", "大气环境", "水环境", "土地环境", "生物环境"]], ["科学技术", ["信息科学技术", "航空航天科学技术", "生物科学技术", "其他新兴科学技术"]]],
}

# Grammar points of each level per category of the grammar table.
GRAMMAR_GROUPS = {
    "1": [["语素", 2], ["词类", 25], ["短语", 7], ["句子成分", 7], ["句子的类型", 20], ["动作的态", 5], ["特殊表达法", 4]],
    "2": [["语素", 1], ["词类", 32], ["短语", 8], ["固定格式", 3], ["句子成分", 10], ["句子的类型", 17], ["动作的态", 3], ["特殊表达法", 4]],
    "3": [["语素", 2], ["词类", 29], ["短语", 12], ["固定格式", 10], ["句子成分", 11], ["句子的类型", 30], ["特殊表达法", 2]],
    "4": [["词类", 23], ["短语", 9], ["固定格式", 18], ["句子成分", 2], ["句子的类型", 40], ["特殊表达法", 3]],
    "5": [["语素", 1], ["词类", 19], ["短语", 6], ["固定格式", 15], ["句子成分", 7], ["句子的类型", 22]],
    "6": [["语素", 2], ["词类", 18], ["短语", 6], ["固定格式", 13], ["句子成分", 1], ["句子的类型", 10]],
    "7-9": [["语素", 2], ["词类", 22], ["短语", 40], ["固定格式", 32], ["句子的类型", 31], ["语段（句群）", 7]],
}

# Indonesian and English names of the areas and categories above.
NAMES = {
    "基本信息": ["Informasi dasar", "Basic information"],
    "个人信息": ["Data diri", "Personal information"],
    "事件信息": ["Informasi kejadian", "Information about events"],
    "物品信息": ["Informasi benda", "Information about things"],
    "环境信息": ["Informasi lingkungan sekitar", "Information about surroundings"],
    "日常生活": ["Kehidupan sehari-hari", "Daily life"],
    "交往": ["Pergaulan", "Social contact"],
    "饮食": ["Makanan dan minuman", "Food and drink"],
    "交通出行": ["Transportasi dan bepergian", "Transport and getting around"],
    "购物": ["Belanja", "Shopping"],
    "医疗健康": ["Kesehatan dan pengobatan", "Health and medical care"],
    "休闲": ["Waktu luang", "Leisure"],
    "教育情况": ["Pendidikan", "Education"],
    "学习情况": ["Belajar", "Study"],
    "校园生活": ["Kehidupan kampus", "Campus life"],
    "职场生活": ["Dunia kerja", "Working life"],
    "工作情况": ["Pekerjaan", "Work"],
    "职业": ["Profesi", "Occupations"],
    "文化与传统": ["Budaya dan tradisi", "Culture and tradition"],
    "饮食文化": ["Budaya kuliner", "Food culture"],
    "语素": ["Morfem", "Morphemes"],
    "词类": ["Kelas kata", "Word classes"],
    "短语": ["Frasa", "Phrases"],
    "句子成分": ["Unsur kalimat", "Sentence elements"],
    "句子的类型": ["Jenis kalimat", "Sentence types"],
    "动作的态": ["Aspek tindakan", "Aspect of actions"],
    "特殊表达法": ["Ungkapan khusus", "Special expressions"],
    "家庭生活": ["Kehidupan keluarga", "Family life"],
    "传统习俗": ["Adat tradisional", "Traditional customs"],
    "姓氏文化": ["Budaya nama keluarga", "Surnames"],
    "固定格式": ["Pola tetap", "Fixed patterns"],
    "个人情况": ["Keadaan diri", "Personal circumstances"],
    "日常事务": ["Urusan sehari-hari", "Everyday affairs"],
    "社区": ["Lingkungan tempat tinggal", "Neighbourhood"],
    "教育问题": ["Masalah pendidikan", "Issues in education"],
    "日常办公": ["Pekerjaan kantor sehari-hari", "Daily office work"],
    "职业与经历": ["Profesi dan pengalaman", "Career and experience"],
    "自然与环境": ["Alam dan lingkungan", "Nature and environment"],
    "自然": ["Alam", "Nature"],
    "环境": ["Lingkungan", "Environment"],
    "当代社会": ["Masyarakat masa kini", "Contemporary society"],
    "社会情况": ["Keadaan masyarakat", "Society"],
    "文艺": ["Sastra dan seni", "Literature and art"],
    "体育": ["Olahraga", "Sport"],
    "风俗传统": ["Adat dan tradisi", "Customs and traditions"],
    "单位情况": ["Tempat kerja", "The workplace"],
    "科学技术": ["Ilmu dan teknologi", "Science and technology"],
    "科技发展": ["Perkembangan teknologi", "Developments in technology"],
    "科学知识": ["Pengetahuan ilmiah", "Scientific knowledge"],
    "概况": ["Gambaran umum", "Overview"],
    "经济现象": ["Gejala ekonomi", "Economic phenomena"],
    "社会现象": ["Gejala sosial", "Social phenomena"],
    "中外交流": ["Pertukaran Tiongkok dengan luar negeri", "Exchange between China and other countries"],
    "语言文字": ["Bahasa dan aksara", "Language and script"],
    "民俗传统": ["Tradisi rakyat", "Folk traditions"],
    "人文景观": ["Tempat bersejarah dan budaya", "Cultural sights"],
    "历史": ["Sejarah", "History"],
    "经营与管理": ["Usaha dan manajemen", "Business and management"],
    "传统思想与艺术": ["Pemikiran dan seni tradisional", "Traditional thought and art"],
    "古代科技": ["Teknologi kuno", "Ancient science and technology"],
    "个体与社会": ["Individu dan masyarakat", "The individual and society"],
    "人际交往": ["Hubungan antarorang", "Relations between people"],
    "形象服饰": ["Penampilan dan busana", "Appearance and dress"],
    "饮食餐饮": ["Makanan dan jasa boga", "Food and dining"],
    "建筑与社区": ["Bangunan dan lingkungan", "Buildings and neighbourhoods"],
    "休闲娱乐": ["Waktu luang dan hiburan", "Leisure and entertainment"],
    "学业职业": ["Studi dan karier", "Study and career"],
    "国家与社会": ["Negara dan masyarakat", "State and society"],
    "人口与发展": ["Penduduk dan pembangunan", "Population and development"],
    "教育发展": ["Perkembangan pendidikan", "Development of education"],
    "媒介与传播": ["Media dan komunikasi", "Media and communication"],
    "健康与医疗": ["Kesehatan dan pengobatan", "Health and medicine"],
    "交通与运输": ["Lalu lintas dan angkutan", "Traffic and transport"],
    "经济与生产": ["Ekonomi dan produksi", "Economy and production"],
    "法制与治安": ["Hukum dan keamanan", "Law and public order"],
    "社会公共管理": ["Administrasi publik", "Public administration"],
    "文学艺术": ["Sastra dan seni", "Literature and the arts"],
    "哲学思想": ["Filsafat", "Philosophy"],
    "习俗礼俗": ["Adat dan tata krama", "Customs and etiquette"],
    "文化遗产": ["Warisan budaya", "Cultural heritage"],
    "宇宙环境": ["Antariksa", "Space"],
    "地质环境": ["Geologi", "Geology"],
    "大气环境": ["Atmosfer", "The atmosphere"],
    "水环境": ["Perairan", "Water"],
    "土地环境": ["Tanah", "Land"],
    "生物环境": ["Makhluk hidup", "Living things"],
    "信息科学技术": ["Teknologi informasi", "Information technology"],
    "航空航天科学技术": ["Penerbangan dan antariksa", "Aerospace"],
    "生物科学技术": ["Bioteknologi", "Biotechnology"],
    "其他新兴科学技术": ["Teknologi baru lainnya", "Other emerging technologies"],
    "语段（句群）": ["Paragraf (kelompok kalimat)", "Discourse (sentence groups)"],
}

# The 50 grammar points of HSK 6: category, the points, what they do (en, id). The glosses are Nadaku's own.
GRAMMAR_6 = [
    ["类前缀", "超—、多—、反—、无—、亚—、准—", "quasi-prefixes: super-, multi-, counter-, without, sub-, quasi- (超水平, 多层次, 反作用, 无病毒, 亚中心, 准媳妇)", "awalan semu: super-, multi-, kontra-, tanpa, sub-, calon (超水平, 多层次, 反作用, 无病毒, 亚中心, 准媳妇)"],
    ["类后缀", "—化、—式、—型、—性", "quasi-suffixes: -isation, -style, -type, -ness (数字化, 专题式, 观赏型, 便捷性)", "akhiran semu: -isasi, bergaya, bertipe, sifat (数字化, 专题式, 观赏型, 便捷性)"],
    ["人称代词", "人家", "other people; also he, she or they (someone both speakers know)", "orang lain; juga dia atau mereka (orang yang sama-sama dikenal)"],
    ["名量词", "串、滴、枝、扇、卷", "measure words: a string of, a drop of, a stem of, a (door, window), a roll or volume of", "kata bantu bilangan: seuntai, setetes, setangkai, sebuah (pintu, jendela), segulung atau sejilid"],
    ["动量词", "番", "a round of (talk, effort), used with 一 or 几: 一番争论", "satu kali (pembicaraan, usaha), dipakai dengan 一 atau 几: 一番争论"],
    ["程度副词", "特、异常、较为", "degree: especially (spoken), unusually, comparatively (written)", "tingkat: sangat (lisan), luar biasa, relatif (tulisan)"],
    ["范围副词", "净、一同、大都", "scope: nothing but, together, mostly", "cakupan: melulu, bersama-sama, sebagian besar"],
    ["时间副词", "一时、不时、仍旧、依旧、一向", "time: for the moment, now and then, still as before (two words), all along", "waktu: untuk sementara, sesekali, masih seperti dulu (dua kata), selama ini"],
    ["频率副词", "一再、再三", "again and again; over and over (before the verb)", "berulang kali; berkali-kali (di depan kata kerja)"],
    ["方式副词", "不禁、赶忙、特地、特意、偷偷", "manner: cannot help (doing), hurriedly, specially (two words), secretly", "cara: tak tahan untuk, buru-buru, khusus (dua kata), diam-diam"],
    ["否定副词", "未必", "not necessarily", "belum tentu"],
    ["语气副词", "恰好、倒是、干脆、明明、总算", "tone: just right, actually (contrary to what was expected), simply, obviously, at long last", "nada: kebetulan pas, malah (di luar dugaan), sekalian saja, jelas-jelas, akhirnya juga"],
    ["介词（时间、处所）", "于", "at, in, on (written): 生于1990年", "di, pada (tulisan): 生于1990年"],
    ["介词（对象）", "至于", "as for, as to (brings in a new topic)", "mengenai, adapun (membuka topik baru)"],
    ["介词（目的、原因）", "因", "because of, due to (written)", "karena, akibat (tulisan)"],
    ["介词（排除）", "除", "except, besides (written form of 除了)", "kecuali, selain (bentuk tulisan dari 除了)"],
    ["连词", "不料", "unexpectedly (starts the second clause)", "tak disangka (membuka klausa kedua)"],
    ["结构助词", "所", "所 + verb + 的 makes a noun: 我所知道的", "所 + kata kerja + 的 menjadi kata benda: 我所知道的"],
    ["语气助词", "啦、嘛", "啦 = 了 + 啊 (lively); 嘛 = it is obvious, or a soft request", "啦 = 了 + 啊 (hidup); 嘛 = sudah jelas, atau permintaan halus"],
    ["其他助词", "也好", "…也好，…也好: whether … or …; alone: it is fine as well", "…也好，…也好: entah … atau …; sendiri: begitu juga baik"],
    ["四字格", "A这A那", "to do this and that, all sorts of things: 问这问那", "melakukan ini itu, macam-macam: 问这问那"],
    ["四字格", "左A右B", "again and again, from every side: 左思右想, 左等右等", "berulang-ulang, dari segala sisi: 左思右想, 左等右等"],
    ["固定短语", "好（不）容易", "with great difficulty (好容易 and 好不容易 mean the same)", "dengan susah payah (好容易 dan 好不容易 sama artinya)"],
    ["固定短语", "那倒（也）是", "that is true, now that you say it", "benar juga, kalau dipikir-pikir"],
    ["固定短语", "算了", "forget it, let it be", "sudahlah, lupakan saja"],
    ["固定短语", "得了", "that is enough; all right then", "sudah cukup; ya sudah"],
    ["固定格式", "A一+量词，B一+量词", "one here, one there (scattered, not together): 东一本，西一本", "satu di sini, satu di sana (berserakan): 东一本，西一本"],
    ["固定格式", "东一A，西一A", "here a bit, there a bit, without order: 东一句，西一句", "sedikit di sini, sedikit di sana, tanpa urutan: 东一句，西一句"],
    ["固定格式", "到……为止", "up to, until (a point in time or a limit): 到目前为止", "sampai (suatu waktu atau batas): 到目前为止"],
    ["固定格式", "X到Y头上来了", "X has reached even Y (annoyed): 骗到我头上来了", "X sampai mengenai Y juga (kesal): 骗到我头上来了"],
    ["固定格式", "不X不……，一X……", "not until one does X does one find out: 不看不知道，一看吓一跳", "baru tahu setelah melakukan X: 不看不知道，一看吓一跳"],
    ["固定格式", "好你个X", "well, you X! (mock scolding or surprise)", "dasar kamu X! (pura-pura memarahi atau heran)"],
    ["固定格式", "早（也）不X，晚（也）不X", "of all times to X, it had to be now", "kenapa X justru sekarang, bukan lebih awal atau lebih lambat"],
    ["固定格式", "看/瞧+把+宾语+X得", "look how (happy, busy, tired) that made someone: 看把你高兴得", "lihat betapa (senang, sibuk, lelah) seseorang jadinya: 看把你高兴得"],
    ["固定格式", "放着X不Y", "to have X and still not do Y with it (reproach)", "sudah ada X tetapi tidak di-Y (menyesalkan)"],
    ["固定格式", "X了就X了，（没）有……", "it is done, so be it, there is no (point, harm): 丢了就丢了", "sudah terjadi ya sudah, tidak ada (gunanya, ruginya): 丢了就丢了"],
    ["固定格式", "这/那也不X，那/这也不Y", "neither this nor that will do (complaint)", "ini tidak, itu juga tidak (keluhan)"],
    ["固定格式", "X归X，Y归Y", "X is one thing, Y is another: keep them apart", "X ya X, Y ya Y: jangan dicampur"],
    ["固定格式", "看你X的/瞧他X的", "just look how X you are / he is", "lihat tuh betapa X-nya kamu / dia"],
    ["程度补语", "动词/形容词+透+了", "completely, to the extreme (mostly unpleasant): 糟透了, 恨透了", "sepenuhnya, sangat (umumnya tidak enak): 糟透了, 恨透了"],
    ["“把”字句", "主语（非生物体）+把+宾语+动词+其他成分", "a thing or event as the subject of 把: 这件事把他急坏了", "benda atau kejadian sebagai subjek 把: 这件事把他急坏了"],
    ["“把”字句", "主语+把+宾语（施事）+动词+其他成分", "the object of 把 is the one who acts: 把孩子吓哭了", "objek 把 adalah pelakunya: 把孩子吓哭了"],
    ["并列复句", "一时……一时……", "now …, now … (keeps changing)", "sebentar …, sebentar … (berubah-ubah)"],
    ["选择复句", "要么……，要么……", "either … or …", "kalau tidak …, ya …"],
    ["转折复句", "虽……，但/可/却/也……", "although …, yet … (虽 is the written form of 虽然)", "walaupun …, tetap … (虽 bentuk tulisan dari 虽然)"],
    ["条件复句", "凡是……，都……", "every, whatever … all …", "setiap, apa pun yang … semuanya …"],
    ["条件复句", "除非……，才……", "only if … will …", "hanya kalau … barulah …"],
    ["条件复句", "除非……，否则/不然……", "unless …, otherwise …", "kecuali kalau …, jika tidak …"],
    ["让步复句", "就算……，也……", "even if …, still …", "sekalipun …, tetap …"],
    ["目的复句", "……，以便……", "… so that, in order to make it easier to …", "… supaya, agar lebih mudah …"],
]


def pdf_text(level):
    import fitz

    CACHE.mkdir(parents=True, exist_ok=True)
    path = CACHE / f"new-hsk{level}-syllabus.pdf"
    if not path.exists():
        request = urllib.request.Request(PDF_URL.format(level=level), headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(request, timeout=120) as response:
            path.write_bytes(response.read())
    with fitz.open(path) as document:
        return "\n".join(page.get_text() for page in document)


def vocabulary(level):
    """(word, pinyin) of every numbered entry of the vocabulary table, in order."""
    raw = pdf_text(level)
    end = raw.find(f"New HSK Level {level} Character")
    lines = [line.strip() for line in (raw[:end] if end > 0 else raw).split("\n")]
    entries = []
    index = 0
    while index < len(lines) - 2:
        if lines[index] == str(len(entries) + 1):
            word, pinyin = lines[index + 1], lines[index + 2]
            if pinyin == "儿":  # "有（一）点儿" wraps onto two lines
                word, pinyin = word + "儿", ""
            entries.append((word, pinyin))
            index += 3
        else:
            index += 1
    return entries


def forms(word):
    """Ways the same word can be written in Nadaku: without a homograph number, without or with the bracketed part."""
    clean = re.sub(r"\d+$", "", word).strip()
    variants = {clean, re.sub(r"[（(][^）)]*[）)]", "", clean), re.sub(r"[（()）]", "", clean)}
    variants.update(piece.strip() for piece in re.split(r"[｜|/]", clean))
    return {variant for variant in variants if variant}


def build():
    words_source = (ROOT / "words.js").read_text(encoding="utf-8")
    nadaku = {entry[0] for entry in json.loads(words_source[words_source.index("["):words_source.rindex("]") + 1])}
    levels = {}
    for level in LEVELS:
        entries = vocabulary(level)
        topics, tasks, grammar, _character_rows = COUNTS[level]
        recognise, write = CHARS[level]
        data = {
            "words": len(entries), "chars": recognise, "write": write, "topics": topics, "tasks": tasks, "grammar": grammar,
            "areas": TOPICS[level], "groups": GRAMMAR_GROUPS[level],
        }
        if sum(count for _name, count in GRAMMAR_GROUPS[level]) != grammar:
            raise SystemExit(f"HSK {level}: grammar categories do not add up to {grammar}")
        if level != "7-9":  # Nadaku's decks stop at HSK 6
            unique = {}
            for word, pinyin in entries:
                word = re.sub(r"\d+$", "", word).strip()
                unique.setdefault(word, PINYIN_FIX.get((word, pinyin), pinyin))
            missing = [[word, pinyin] for word, pinyin in unique.items() if not (forms(word) & nadaku)]
            data.update({"unique": len(unique), "have": len(unique) - len(missing), "missing": missing})
        levels[level] = data
    for level in LEVELS:
        for first, seconds in TOPICS[level]:
            for name in [first, *seconds]:
                if name not in NAMES:
                    raise SystemExit(f"no translation for {name}")
        for name, _count in GRAMMAR_GROUPS[level]:
            if name not in NAMES:
                raise SystemExit(f"no translation for {name}")
    payload = {"levels": levels, "names": NAMES, "grammar6": GRAMMAR_6}
    return (
        "// Generated by scripts/build_syllabus.py from the syllabus PDFs of chinesemocktest.com. Do not edit by hand.\n"
        "// Numbers of the HSK 3.0 syllabus per level, names of the topic areas, the grammar points of HSK 6 and the\n"
        "// words of the syllabus that are not in Nadaku's decks yet (word, pinyin).\n"
        "const SYLLABUS = " + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n"
    )


def main():
    target = ROOT / "syllabus_data.js"
    built = build()
    if "--check" in sys.argv:
        if target.read_text(encoding="utf-8") != built:
            raise SystemExit("syllabus_data.js is out of date: run python scripts/build_syllabus.py")
        print("syllabus_data.js is up to date")
        return
    target.write_text(built, encoding="utf-8", newline="\n")
    levels = json.loads(built[built.index("{"):built.rindex("}") + 1])["levels"]
    for level, data in levels.items():
        print(level, data["words"], data.get("have"), data.get("unique"), len(data.get("missing", [])))
    print(f"wrote {target.name}: {len(built):,} characters")


if __name__ == "__main__":
    main()
