"""HSK 6 (3.0 format): the second wave of extra reading texts for the question bank. Every text is original.

Read by more.py; built into exam_h3_more.js by scripts/build_h3_more.py, which marks each block "wave": 2 so
that the mixed papers drawn before these texts existed are still rebuilt from the bank as it was.
"""


def cloze(passage, gist_id, gist_en, items):
    return {
        "kind": "cloze", "gist": True, "passage": passage, "id": gist_id, "en": gist_en,
        "items": [{"opts": opts, "ans": ans, "ex_id": ex_id, "ex_en": ex_en} for opts, ans, ex_id, ex_en in items],
    }


def insert(passage, sents, gist_id, gist_en, items):
    return {
        "kind": "sentence_insert", "gist": True, "passage": passage, "sents": sents, "id": gist_id, "en": gist_en,
        "items": [{"ans": ans, "ex_id": ex_id, "ex_en": ex_en} for ans, ex_id, ex_en in items],
    }


def long_text(passage, gist_id, gist_en, items):
    return {
        "kind": "mc_group", "stim": "read_long", "opts": 4, "gist": True, "passage": passage, "id": gist_id, "en": gist_en,
        "items": [{"q": q, "opts": opts, "ans": ans, "ex_id": ex_id, "ex_en": ex_en} for q, opts, ans, ex_id, ex_en in items],
    }


HSK6_CLOZE_2 = [
    cloze(
        [
            "过去，博物馆下午五点就关门，上班族想看展览，只能①周末去排长队。如今，越来越多的博物馆在夏季推出“夜场”，把开放时间②到晚上九点。夜场的门票往往一放出来就被抢购一空，可见这项服务确实满足了观众的需求。",
            "不过，延长开放并不像多开几个小时的灯那么简单。安保、讲解和保洁人员都要增加，文物对光照和温度又十分③，展厅的环境必须全天监测。一位馆长坦言，夜场带来的门票收入远远④不了新增的成本，但他们仍然愿意坚持，因为博物馆存在的⑤就在于让更多的人走近历史。",
        ],
        "Museum buka malam: dulu tutup pukul lima sehingga pekerja hanya bisa datang akhir pekan; kini banyak museum buka sampai pukul sembilan malam. Biayanya lebih besar daripada pemasukan tiket, tetapi museum bertahan karena tujuannya mendekatkan orang pada sejarah.",
        "Museums at night: they used to close at five, so office workers could only come at weekends; now many stay open until nine. It costs more than the tickets bring in, but museums keep it up because their purpose is to bring people closer to history.",
        [
            (["凭", "趁", "朝", "沿"], 1,
             "趁周末 = memanfaatkan (kesempatan) akhir pekan. 凭 = berdasarkan/mengandalkan (凭票入场), 朝 = menghadap ke, 沿 = menyusuri (沿着河).",
             "趁周末 = to use (the chance of) the weekend. 凭 = on the strength of (凭票入场), 朝 = towards, 沿 = along (沿着河)."),
            (["延期", "拖延", "延长", "延伸"], 2,
             "延长时间 = memperpanjang waktu. 延期 = menunda tanggal (会议延期), 拖延 = mengulur-ulur (bernada negatif), 延伸 = membentang/memanjang (道路).",
             "延长时间 = to lengthen a period. 延期 = to postpone a date (会议延期), 拖延 = to drag one's feet (negative), 延伸 = to stretch out (a road)."),
            (["敏感", "敏捷", "敏锐", "灵活"], 0,
             "对…敏感 = peka terhadap… (cahaya, suhu). 敏捷 = gesit (动作), 敏锐 = tajam (眼光、观察力), 灵活 = lincah/luwes.",
             "对…敏感 = sensitive to… (light, temperature). 敏捷 = nimble (movement), 敏锐 = sharp (eye, perception), 灵活 = flexible."),
            (["抵抗", "抵达", "抵制", "抵消"], 3,
             "收入抵消不了成本 = pemasukan tidak menutup biaya. 抵抗 = melawan (敌人、疾病), 抵达 = tiba di, 抵制 = memboikot.",
             "收入抵消不了成本 = the income cannot offset the cost. 抵抗 = to resist (an enemy, illness), 抵达 = to arrive at, 抵制 = to boycott."),
            (["意识", "意义", "意图", "意志"], 1,
             "存在的意义在于… = makna keberadaannya terletak pada…, pola tetap. 意识 = kesadaran, 意图 = maksud/niat, 意志 = tekad.",
             "存在的意义在于… = the point of its existence lies in…, a fixed pattern. 意识 = awareness, 意图 = intention, 意志 = willpower."),
        ],
    ),
    cloze(
        [
            "在一座不见阳光的厂房里，一层层架子上长满了生菜。这里没有土壤，蔬菜的根①在营养液中；也没有四季，灯光、温度和湿度全部由电脑控制。这就是近年来发展迅速的“植物工厂”。",
            "与传统农业相比，植物工厂的优势十分②：蔬菜从播种到收获只需三十多天，产量是露天种植的几十倍，而且不受天气影响，也用不着农药。然而，它的缺点同样突出——耗电量大，成本③。目前，植物工厂生产的蔬菜价格比普通蔬菜高出不少，主要供应高档超市和餐厅。业内人士认为，随着节能技术的④，生产成本有望逐步下降。到那时，植物工厂或许能为人口密集、耕地⑤的城市提供一条新的出路。",
        ],
        "Pabrik tanaman: sayur tumbuh tanpa tanah dan tanpa sinar matahari, semuanya diatur komputer. Panennya cepat dan banyak, tetapi boros listrik dan mahal; dengan teknologi hemat energi biayanya diharapkan turun, dan ini bisa menjadi jalan keluar bagi kota yang kekurangan lahan.",
        "Plant factories: vegetables grow without soil or sunlight, all run by computer. They grow fast and yield a lot but use much power and cost a lot; with energy-saving technology the cost should fall, which could help cities short of farmland.",
        [
            (["沉淀", "淹没", "浸泡", "渗透"], 2,
             "根浸泡在营养液中 = akar terendam dalam larutan nutrisi. 沉淀 = mengendap, 淹没 = tenggelam/terendam banjir, 渗透 = meresap/menembus.",
             "根浸泡在营养液中 = the roots soak in the nutrient solution. 沉淀 = to settle (sediment), 淹没 = to flood, to drown out, 渗透 = to seep through."),
            (["明显", "明确", "明亮", "明智"], 0,
             "优势明显 = keunggulannya jelas terlihat. 明确 = tegas/pasti (目标、态度), 明亮 = terang (房间), 明智 = bijaksana (决定).",
             "优势明显 = the advantage is plain to see. 明确 = definite (a goal, a stance), 明亮 = bright (a room), 明智 = wise (a decision)."),
            (["供不应求", "居高不下", "层出不穷", "微不足道"], 1,
             "成本居高不下 = biaya tetap tinggi dan tidak turun, cocok dengan 「缺点」. 供不应求 = permintaan melebihi pasokan, 层出不穷 = muncul terus-menerus, 微不足道 = sepele.",
             "成本居高不下 = the cost stays high, which fits 「缺点」. 供不应求 = demand exceeds supply, 层出不穷 = to keep appearing, 微不足道 = negligible."),
            (["进攻", "进口", "进化", "进步"], 3,
             "技术的进步 = kemajuan teknologi. 进攻 = menyerang, 进口 = impor, 进化 = evolusi (makhluk hidup).",
             "技术的进步 = progress in technology. 进攻 = to attack, 进口 = import, 进化 = evolution (of living things)."),
            (["紧张", "紧急", "紧密", "紧迫"], 0,
             "耕地紧张 = lahan pertanian terbatas (pasokan ketat), seperti 住房紧张. 紧急 = darurat, 紧密 = erat (合作), 紧迫 = mendesak (时间、任务).",
             "耕地紧张 = farmland is in short supply, like 住房紧张. 紧急 = urgent, 紧密 = close (cooperation), 紧迫 = pressing (time, a task)."),
        ],
    ),
    cloze(
        [
            "语言学家发现，在一些大城市，能说一口①方言的孩子越来越少了。家长担心方言会影响孩子学习普通话，在家里也只跟孩子说普通话，结果孩子听得懂爷爷奶奶的话，自己却开不了口。",
            "其实，这种担心是②的。研究表明，从小接触两种语言的孩子，不但不会混淆，语言能力反而更强。方言里还保留着许多古代汉语的词汇和发音，是研究历史的“活化石”。一种方言一旦③，与它相关的戏曲、民谣和故事也会随之失传。",
            "为了留住乡音，不少地方开始行动：有的电视台④了方言节目，有的学校把方言童谣编进课外读物，还有志愿者走街串巷，用录音设备把老人的讲述一一记录下来。保护方言，并不是要与普通话⑤，而是要让孩子在走向世界的同时，记得自己从哪里来。",
        ],
        "Dialek: anak kota yang fasih berdialek makin sedikit karena orang tua khawatir dialek mengganggu bahasa Mandarin baku. Kekhawatiran itu tidak perlu; dialek menyimpan kosakata kuno dan budaya setempat. Banyak daerah kini merekam dan mengajarkannya, bukan untuk melawan bahasa baku.",
        "Dialects: fewer city children speak one well because parents fear it harms their Mandarin. The fear is needless; dialects keep old words and local culture. Many places now record and teach them, not to set them against Mandarin.",
        [
            (["结实", "地道", "周到", "彻底"], 1,
             "一口地道的方言 = dialek yang asli/fasih. 结实 = kokoh (身体、东西), 周到 = penuh perhatian (服务), 彻底 = tuntas.",
             "一口地道的方言 = an authentic, fluent dialect. 结实 = sturdy (a body, a thing), 周到 = thoughtful (service), 彻底 = thorough."),
            (["剩余", "过度", "额外", "多余"], 3,
             "担心是多余的 = kekhawatiran itu tidak perlu; kalimat berikutnya membuktikannya. 剩余 = sisa, 过度 = berlebihan (dipakai sebelum kata kerja: 过度担心), 额外 = tambahan.",
             "担心是多余的 = the worry is unnecessary; the next sentence proves it. 剩余 = left over, 过度 = excessive (used before a verb: 过度担心), 额外 = extra."),
            (["消失", "消除", "消耗", "消化"], 0,
             "方言消失 = dialek lenyap (tanpa objek). 消除 = menghilangkan sesuatu (消除误会), 消耗 = menghabiskan (体力), 消化 = mencerna.",
             "方言消失 = a dialect disappears (no object). 消除 = to remove something (消除误会), 消耗 = to use up (energy), 消化 = to digest."),
            (["开除", "开展", "开设", "开采"], 2,
             "开设节目/课程 = membuka acara/kelas. 开除 = memecat, 开展 = menggelar (活动、工作), 开采 = menambang.",
             "开设节目/课程 = to start a programme or a course. 开除 = to expel, 开展 = to carry out (an activity, work), 开采 = to mine."),
            (["对比", "对立", "对应", "对付"], 1,
             "与…对立 = berlawanan dengan…; pola 并不是要…而是要… menolak pertentangan itu. 对比 = membandingkan, 对应 = bersesuaian, 对付 = menghadapi/mengatasi.",
             "与…对立 = to be set against…; 并不是要…而是要… rejects that opposition. 对比 = to contrast, 对应 = to correspond, 对付 = to deal with."),
        ],
    ),
    cloze(
        [
            "午饭后犯困，是许多人都有的体验。有人靠咖啡提神，有人则干脆趴在桌上睡一会儿。那么，午睡到底有没有必要？研究人员对此做过大量实验，结论相当①：短时间的午睡能够明显改善下午的注意力和记忆力。",
            "不过，午睡并非越长越好。专家建议把时间②在二十分钟左右。睡得太久，人会进入深度睡眠，醒来后反而头昏脑涨，晚上还可能③。另外，午睡的姿势也有讲究，长期趴着睡会压迫手臂和眼睛，最好能找个地方躺下来。",
            "当然，每个人的情况不同。如果你中午不睡，下午照样精力④，那就不必勉强自己。对睡眠而言，最重要的还是晚上那七八个小时，午睡只能作为一种⑤，而不能代替它。",
        ],
        "Tidur siang: penelitian sepakat bahwa tidur siang singkat memperbaiki perhatian dan ingatan sore hari. Cukup sekitar dua puluh menit; terlalu lama membuat pusing dan sulit tidur malam. Tidur siang hanya pelengkap, bukan pengganti tidur malam.",
        "Naps: studies agree that a short nap improves attention and memory in the afternoon. About twenty minutes is enough; longer leaves you groggy and may keep you awake at night. A nap adds to night sleep and cannot replace it.",
        [
            (["一律", "一贯", "一致", "一向"], 2,
             "结论一致 = kesimpulannya sama/seragam. 一律 = tanpa kecuali (keterangan), 一贯 = konsisten sejak dulu (态度), 一向 = selama ini (keterangan).",
             "结论一致 = the conclusions agree. 一律 = without exception (an adverb), 一贯 = consistent all along (an attitude), 一向 = all along (an adverb)."),
            (["控制", "掌握", "操纵", "支配"], 0,
             "把时间控制在…左右 = menjaga waktunya sekitar…, pola tetap. 掌握 = menguasai (技术), 操纵 = mengendalikan (机器、市场), 支配 = mengatur/menguasai (时间、别人).",
             "把时间控制在…左右 = to keep the time at about…, a fixed pattern. 掌握 = to master (a skill), 操纵 = to operate, to manipulate, 支配 = to dispose of, to dominate."),
            (["失误", "失眠", "失望", "失踪"], 1,
             "Tidur siang terlalu lama → malamnya 失眠 (susah tidur). 失误 = kesalahan, 失望 = kecewa, 失踪 = hilang tanpa jejak.",
             "Too long a nap → 失眠 (insomnia) at night. 失误 = a slip, 失望 = disappointed, 失踪 = missing."),
            (["丰盛", "繁荣", "茂盛", "充沛"], 3,
             "精力充沛 = penuh tenaga, pasangan kata tetap. 丰盛 = berlimpah (饭菜), 繁荣 = makmur (经济), 茂盛 = subur (植物).",
             "精力充沛 = full of energy, a fixed pairing. 丰盛 = rich (a meal), 繁荣 = prosperous (an economy), 茂盛 = lush (plants)."),
            (["补充", "补贴", "赔偿", "报答"], 0,
             "作为一种补充，而不能代替 = sebagai pelengkap, bukan pengganti. 补贴 = subsidi, 赔偿 = ganti rugi, 报答 = membalas budi.",
             "作为一种补充，而不能代替 = as a supplement, not a replacement. 补贴 = a subsidy, 赔偿 = compensation for damage, 报答 = to repay a kindness."),
        ],
    ),
    cloze(
        [
            "点一份外卖，送来的往往是里三层外三层的包装：塑料盒、塑料袋、一次性筷子，吃完饭，垃圾桶也满了。据估算，全国每天因外卖而①的塑料垃圾数以千万计，其中大部分无法回收，只能填埋或焚烧。",
            "为了②这一问题，一些平台在下单页面增加了“不需要餐具”的选项，并给选择该选项的用户一定的积分奖励；有的城市开始试点可循环餐盒，顾客用完后放进回收箱，由专人清洗消毒后再次使用。此外，科研人员也在③用玉米淀粉、甘蔗渣等材料制作可降解餐盒。",
            "但是，这些办法推广起来并不容易。可降解餐盒的成本是普通餐盒的两三倍，商家不愿④；循环餐盒则让一些顾客对卫生感到不放心。看来，减少外卖垃圾不能只靠某一方，而需要平台、商家和消费者共同⑤责任。",
        ],
        "Sampah pesan-antar: kemasan plastik menumpuk dan sebagian besar tidak bisa didaur ulang. Platform memberi pilihan tanpa alat makan, kota mencoba kotak pakai ulang, peneliti membuat kotak terurai; tetapi mahal dan diragukan kebersihannya, jadi semua pihak harus ikut bertanggung jawab.",
        "Takeaway waste: plastic packaging piles up and most cannot be recycled. Platforms offer a no-cutlery option, cities trial reusable boxes, researchers make degradable ones; but these cost more or raise hygiene doubts, so every side has to share the responsibility.",
        [
            (["生产", "产生", "发生", "出产"], 1,
             "产生垃圾 = menimbulkan sampah (hasil sampingan). 生产 = memproduksi dengan sengaja, 发生 = terjadi (事故), 出产 = menghasilkan (daerah → hasil bumi).",
             "产生垃圾 = to give rise to waste (a by-product). 生产 = to manufacture on purpose, 发生 = to happen (an accident), 出产 = to yield (a region and its produce)."),
            (["缓慢", "延缓", "缓和", "缓解"], 3,
             "缓解问题/压力 = meringankan masalah. 缓慢 = lambat (kata sifat), 延缓 = memperlambat proses (延缓衰老), 缓和 = meredakan (气氛、矛盾).",
             "缓解问题/压力 = to ease a problem. 缓慢 = slow (an adjective), 延缓 = to slow a process down (延缓衰老), 缓和 = to calm (a mood, a conflict)."),
            (["尝试", "品尝", "考验", "体验"], 0,
             "尝试用…制作 = mencoba membuat dengan…. 品尝 = mencicipi, 考验 = menguji (ketabahan), 体验 = mengalami sendiri.",
             "尝试用…制作 = to try making it from…. 品尝 = to taste, 考验 = to put to the test, 体验 = to experience."),
            (["采访", "采集", "采用", "采取"], 2,
             "采用 = memakai (bahan, cara, teknologi baru). 采取 harus diikuti objek abstrak (采取措施), 采访 = mewawancarai, 采集 = mengumpulkan (样本).",
             "采用 = to adopt (a material, a method, new technology). 采取 needs an abstract object (采取措施), 采访 = to interview, 采集 = to collect (samples)."),
            (["承担", "承受", "承认", "承诺"], 0,
             "承担责任 = memikul tanggung jawab, pasangan kata tetap. 承受 = menanggung (压力), 承认 = mengakui, 承诺 = berjanji.",
             "承担责任 = to take on responsibility, a fixed pairing. 承受 = to bear (pressure), 承认 = to admit, 承诺 = to promise."),
        ],
    ),
    cloze(
        [
            "几年前，李华夫妇辞去城里的工作，回到山村，把祖辈留下的老房子①成了一家民宿。房子的外墙和木梁都保持原样，屋里却装上了地暖和淋浴，既有乡土味道，又不失舒适。",
            "开业之初，生意十分②，有时一个星期也等不来一位客人。夫妇俩没有泄气，他们拍下山里的日出、云海和梯田，配上文字发到网上，渐渐③了一批城市游客。客人来了，他们就带着去采茶、挖笋，晚上围着火炉听村里老人讲故事。",
            "如今，这家民宿节假日常常一房难求，还④了全村的发展：村民把多余的房间也收拾出来接待游客，自家种的茶叶和蔬菜不出村就能卖掉。李华说，民宿卖的不只是一张床，更是一种生活方式。只有让客人真正⑤到当地的风土人情，他们才会一来再来。",
        ],
        "Penginapan desa: suami istri Li Hua mengubah rumah tua leluhur menjadi penginapan. Awalnya sepi, lalu foto pegunungan di internet mendatangkan tamu kota. Kini penginapan itu menggerakkan ekonomi seluruh desa; yang dijual adalah gaya hidup, bukan sekadar tempat tidur.",
        "A village guesthouse: Li Hua and his wife turned the family's old house into a guesthouse. Business was slow at first, then photos of the mountains online brought city visitors. Now it lifts the whole village; what it sells is a way of life, not just a bed.",
        [
            (["改革", "改正", "改善", "改造"], 3,
             "把老房子改造成… = merombak rumah tua menjadi…. 改革 = reformasi (制度), 改正 = membetulkan (错误), 改善 = memperbaiki keadaan (生活、关系).",
             "把老房子改造成… = to convert the old house into…. 改革 = to reform (a system), 改正 = to correct (a mistake), 改善 = to improve (conditions)."),
            (["冷静", "冷清", "冷酷", "寒冷"], 1,
             "生意冷清 = usaha sepi; cocok dengan 「一个星期也等不来一位客人」. 冷静 = tenang (人), 冷酷 = kejam, 寒冷 = dingin (天气).",
             "生意冷清 = business is slack; it fits 「一个星期也等不来一位客人」. 冷静 = calm (a person), 冷酷 = ruthless, 寒冷 = cold (weather)."),
            (["吸引", "吸收", "吸取", "招收"], 0,
             "吸引游客 = menarik wisatawan. 吸收 = menyerap (水分、知识), 吸取 = memetik (教训), 招收 = menerima (学生、工人).",
             "吸引游客 = to attract visitors. 吸收 = to absorb (water, knowledge), 吸取 = to draw (a lesson), 招收 = to recruit (students, workers)."),
            (["带领", "发动", "带动", "调动"], 2,
             "带动发展 = menggerakkan/menarik ikut maju. 带领 + orang (带领大家), 发动 = menggerakkan (机器、群众), 调动 = memindahtugaskan/membangkitkan (积极性).",
             "带动发展 = to pull development along. 带领 takes people (带领大家), 发动 = to start (an engine), to mobilise, 调动 = to transfer, to arouse (积极性)."),
            (["体现", "体验", "体贴", "体谅"], 1,
             "体验风土人情 = mengalami sendiri adat dan suasana setempat. 体现 = mencerminkan, 体贴 = penuh perhatian, 体谅 = memaklumi.",
             "体验风土人情 = to experience local customs first hand. 体现 = to reflect, 体贴 = considerate, 体谅 = to make allowances for."),
        ],
    ),
]

HSK6_INSERT_2 = [
    insert(
        [
            "都江堰位于四川成都平原西部的岷江上，建于两千两百多年前，(1)。在它建成之前，岷江每到夏季就泛滥成灾，(2)，百姓苦不堪言。",
            "战国末期，蜀郡太守李冰带领民众治水。他没有采用修筑高坝拦水的办法，(3)：在江心修建一道形似鱼嘴的分水堤，把岷江一分为二，外江用于排洪，内江用于灌溉。洪水季节，大部分江水流向外江；枯水季节，(4)，保证了农田用水。",
            "更令人称奇的是，整个工程没有一座水坝，却能自动分流、排沙。两千多年来，都江堰经过历代维修，(5)，如今灌溉面积已超过一千万亩，成都平原也因此被称为“天府之国”。",
        ],
        ["而是顺应水流的特点加以引导", "是世界上至今仍在使用的最古老的水利工程之一", "当地的旅游业也迅速发展起来", "规模不断扩大", "而到了冬春两季又常常缺水干旱", "多数江水则被引入内江"],
        "Dujiangyan: bangunan pengairan berumur lebih dari 2.200 tahun di Sungai Min yang masih dipakai. Li Bing tidak membendung air, melainkan membagi sungai menjadi dua: sungai luar untuk banjir, sungai dalam untuk irigasi. Tanpa bendungan, kini mengairi lebih dari sepuluh juta mu.",
        "Dujiangyan: a water project over 2,200 years old on the Min River and still in use. Li Bing did not dam the water but split the river in two: the outer river for floods, the inner one for irrigation. With no dam, it now waters over ten million mu.",
        [
            (1, "Sesudah 「建于两千两百多年前」 butuh penilaian tentang bangunan itu: salah satu bangunan pengairan tertua yang masih dipakai (B).",
             "After 「建于两千两百多年前」 comes a statement about the project itself: one of the oldest water projects still in use (B)."),
            (4, "「每到夏季就泛滥成灾」 dipasangkan dengan musim lain: 而到了冬春两季又… kekeringan (E). 又 menandai masalah kedua.",
             "「每到夏季就泛滥成灾」 is paired with the other seasons: 而到了冬春两季又… drought (E). 又 marks the second trouble."),
            (0, "Pola 没有…而是…: tidak membendung, melainkan mengarahkan air (A). Titik dua sesudahnya menjelaskan caranya.",
             "The pattern 没有…而是…: not damming but guiding the water (A). The colon after it explains how."),
            (5, "Sejajar dengan 「洪水季节，大部分江水流向外江」: 枯水季节，多数江水则… ke sungai dalam (F). 则 menandai perbandingan.",
             "Parallel to 「洪水季节，大部分江水流向外江」: 枯水季节，多数江水则… into the inner river (F). 则 marks the contrast."),
            (3, "「经过历代维修」 → hasilnya: skalanya terus membesar (D), lalu angka luas irigasi. C (pariwisata) tidak dibahas di teks.",
             "「经过历代维修」 → the result: its scale kept growing (D), then the figure for the irrigated area. C (tourism) is never discussed."),
        ],
    ),
    insert(
        [
            "蜜蜂不只是酿蜜的能手，(1)。据统计，人类食用的农作物中，约有三分之一依靠昆虫授粉，(2)。可以说，餐桌上的苹果、草莓和杏仁，都有蜜蜂的一份功劳。",
            "然而近些年，许多国家的养蜂人发现，蜂群的数量在不断减少。科学家认为，这是多种因素共同作用的结果：农药的大量使用损害了蜜蜂的神经系统，(3)；大片土地只种一种作物，花期一过，(4)；此外，气候变暖也打乱了开花和蜜蜂活动的节奏。",
            "为了帮助蜜蜂，一些地方开始在农田边种植不同季节开花的野花，并限制某些农药的使用。专家还建议，普通人也可以出一份力，(5)。保护蜜蜂，其实就是保护我们自己的饭碗。",
        ],
        ["蜜蜂就没有了食物来源", "其中蜜蜂承担了绝大部分工作", "蜂蜜的价格因此不断上涨", "更是农业生产中不可缺少的“帮手”", "比如在阳台或院子里种一些开花的植物", "使它们找不到回巢的路"],
        "Lebah: bukan hanya pembuat madu, tetapi penyerbuk sepertiga tanaman pangan. Jumlahnya menurun karena pestisida, lahan satu jenis tanaman dan pemanasan iklim. Bunga liar di tepi ladang, pembatasan pestisida dan tanaman berbunga di rumah bisa membantu.",
        "Bees: not only honey makers but the pollinators of a third of our food crops. Their numbers fall because of pesticides, single-crop land and a warming climate. Wild flowers by the fields, limits on pesticides and flowering plants at home can help.",
        [
            (3, "Pola 不只是…更是…: bukan hanya pembuat madu, lebih-lebih 「帮手」 pertanian (D).",
             "The pattern 不只是…更是…: not only a honey maker but, more than that, a 「帮手」 of farming (D)."),
            (1, "Sesudah 「依靠昆虫授粉」: 其中 menunjuk ke serangga itu, dan lebah mengerjakan sebagian besar (B).",
             "After 「依靠昆虫授粉」: 其中 points back to those insects, and bees do most of the work (B)."),
            (5, "Pestisida merusak sistem saraf → akibatnya: 使它们… tidak menemukan jalan pulang ke sarang (F).",
             "Pesticide harms the nervous system → the result: 使它们… cannot find the way back to the hive (F)."),
            (0, "「花期一过」 + 就: begitu musim bunga lewat, lebah kehilangan sumber makanan (A). Pola 一…就….",
             "「花期一过」 + 就: once the flowering is over, the bees have no food (A). The pattern 一…就…."),
            (4, "「普通人也可以出一份力」 butuh contoh: 比如… menanam tanaman berbunga (E). C (harga madu) tidak dibahas.",
             "「普通人也可以出一份力」 needs an example: 比如… growing flowering plants (E). C (the price of honey) is never discussed."),
        ],
    ),
    insert(
        [
            "每到周一晚上七点，市文化馆的教室里就坐满了年轻人，(1)。这样的“夜校”近两年在不少城市流行起来，课程从书法、摄影到咖啡制作，(2)。由于收费不高，一门课十二次只要几百元，(3)。",
            "年轻人为什么爱上夜校？二十八岁的程序员小周说，他白天对着电脑写代码，(4)，学做木工让他找回了动手的乐趣。也有人看重的是社交：在这里，大家不谈工作，只因为共同的爱好坐在一起，很容易交到朋友。",
            "不过，夜校走红也带来了新问题。一些热门课程名额有限，(5)；个别机构趁机办起高价“夜校”，教学质量却没有保证。专家建议，文化馆、图书馆等公共机构应增加课程数量，让更多人受益。",
        ],
        ["往往一开放报名就被抢光", "很多人一口气报了两三门", "他们大多是刚下班就赶来的", "所以学员的年龄普遍偏大", "种类多达上百种", "下班后脑子里装的还是程序"],
        "Sekolah malam: kelas murah di balai budaya (kaligrafi, fotografi, kopi) digemari anak muda sepulang kerja, untuk kesenangan berkarya dan pertemanan. Masalahnya, kelas favorit cepat penuh dan ada lembaga mahal yang mutunya tidak terjamin.",
        "Night school: cheap classes at the cultural centre (calligraphy, photography, coffee) draw young people after work, for the joy of making things and for company. The trouble: popular classes fill at once and some pricey schools give no guarantee of quality.",
        [
            (2, "Sesudah 「坐满了年轻人」: 他们 menunjuk ke anak muda itu, yang baru pulang kerja (C).",
             "After 「坐满了年轻人」: 他们 points back to those young people, who have just left work (C)."),
            (4, "「课程从书法、摄影到咖啡制作」 (dari… sampai…) → jumlah jenisnya: lebih dari seratus (E).",
             "「课程从书法、摄影到咖啡制作」 (from… to…) → how many kinds: over a hundred (E)."),
            (1, "由于收费不高 (sebab) → akibat: banyak orang mendaftar dua tiga kelas sekaligus (B).",
             "由于收费不高 (a cause) → the result: many sign up for two or three classes at once (B)."),
            (5, "「白天对着电脑写代码」 → sepulang kerja kepalanya masih penuh program (F), maka kerja tangan terasa menyenangkan.",
             "「白天对着电脑写代码」 → after work his head is still full of code (F), so working with his hands is a relief."),
            (0, "「名额有限」 → begitu pendaftaran dibuka langsung habis (A). D bertentangan dengan 「坐满了年轻人」.",
             "「名额有限」 → the places go the moment sign-up opens (A). D contradicts 「坐满了年轻人」."),
        ],
    ),
    insert(
        [
            "在内蒙古的库布其沙漠，一排排蓝色的太阳能板整齐地伸向远方，(1)。这里曾是寸草不生的流动沙丘，一刮风就黄沙漫天，(2)。",
            "变化始于十多年前。当地引进企业在沙漠里建设光伏电站，起初只是看中这里日照时间长、土地便宜，(3)：太阳能板遮住了阳光，板下的沙地水分蒸发减少了，风速也降低了，原本种不活的草竟然长了出来。于是人们干脆在板下种植牧草和药材，(4)，形成了“板上发电、板下种植、板间养殖”的模式。",
            "如今，这片电站每年发出的电可供数十万户家庭使用，治理的沙地面积超过十万亩。附近的牧民也有了新工作，(5)，收入比过去放牧时高出不少。昔日的不毛之地，正在变成一座绿色的“能源基地”。",
        ],
        ["附近的村庄和公路常常被沙子掩埋", "沙漠里的昼夜温差因此变得更大", "还在板间的空地上放养羊群", "从空中看去像一片蓝色的海洋", "没想到却带来了意外的收获", "有的负责清洗太阳能板，有的照看牧草"],
        "Gurun Kubuqi: pembangkit surya dibangun karena sinar matahari lama dan tanah murah; ternyata panel menaungi pasir sehingga rumput tumbuh. Lahirlah pola listrik di atas, tanaman di bawah, ternak di sela panel; pasir terkendali dan peternak mendapat pekerjaan baru.",
        "The Kubuqi Desert: a solar farm was built for the long sunshine and cheap land; the panels turned out to shade the sand so grass grew. Hence power above, crops below and sheep between the rows; the sand is tamed and herders have new jobs.",
        [
            (3, "Gambaran panel yang 「伸向远方」 dilanjutkan dengan perumpamaan: dari udara seperti lautan biru (D).",
             "The picture of panels 「伸向远方」 goes on with a comparison: from the air like a blue sea (D)."),
            (0, "「一刮风就黄沙漫天」 → akibatnya desa dan jalan sering tertimbun pasir (A).",
             "「一刮风就黄沙漫天」 → so villages and roads were often buried in sand (A)."),
            (4, "「起初只是看中…」 + 没想到却…: hasil yang tak terduga (E); titik dua sesudahnya menjelaskan hasil itu.",
             "「起初只是看中…」 + 没想到却…: an unexpected gain (E); the colon after it explains that gain."),
            (2, "「在板下种植牧草和药材」 + 还…: juga melepas domba di sela panel (C) → cocok dengan 「板间养殖」.",
             "「在板下种植牧草和药材」 + 还…: and sheep graze between the rows (C) → it matches 「板间养殖」."),
            (5, "「牧民也有了新工作」 butuh rinciannya: 有的…有的… (F). B (selisih suhu) tidak disebut di teks.",
             "「牧民也有了新工作」 needs the detail: 有的…有的… (F). B (the temperature gap) is never mentioned."),
        ],
    ),
]


def quoted(items):
    """(question, options, key, explanation) -> the five fields of long_text; one explanation serves both languages."""
    return [(item[0], item[1], item[2], item[3], item[-1]) for item in items]


HSK6_LONG_2 = [
    long_text(
        [
            "退休前，赵桂兰在县城的小学教了三十多年语文。退休那年，她回到老家的村子里住，发现孩子们放学后不是蹲在路边玩手机，就是守着电视机，全村竟然找不出几本像样的课外书。",
            "她把自家的一间旧屋收拾出来，摆上从城里带回来的四百多本书，在门口挂了块木牌——“桂兰书屋”。起初，来的孩子很少，有的翻两页就跑了。赵桂兰并不着急。她每天下午给孩子们讲一个故事，讲到最精彩的地方便停下来，说：“后面的在书里，自己去看吧。”渐渐地，放学后往书屋跑的孩子越来越多。",
            "书很快就不够看了。赵桂兰拿出自己的退休金买书，又给以前的学生写信求助。消息传开后，素不相识的人也寄来了包裹，如今书屋的藏书已经超过八千册。为了管好这些书，她让孩子们轮流当“小馆长”，负责登记和整理。她说，这样他们不但爱看书，还学会了爱护书。",
            "十年过去了，从书屋里走出了二十多名大学生。去年暑假，其中几个人回到村里，给弟弟妹妹们办起了免费的夏令营。有人问赵桂兰图什么，她笑着说：“我教了一辈子书，最清楚一本好书能把孩子带到多远的地方。”",
        ],
        "Zhao Guilan, guru pensiunan, membuka taman bacaan di rumah lamanya di desa: ia memancing minat anak dengan cerita yang dihentikan di bagian paling seru, mengumpulkan lebih dari 8.000 buku dari sumbangan, dan mengangkat anak-anak menjadi “kepala perpustakaan kecil”. Dalam sepuluh tahun lahir lebih dari dua puluh mahasiswa.",
        "Zhao Guilan, a retired teacher, opened a reading room in her old house in the village: she hooked the children with stories stopped at the best part, gathered over 8,000 books from donations and made the children “little librarians” in turn. In ten years it produced more than twenty university students.",
        quoted([
            ("赵桂兰回到村里以后发现了什么问题？", ["村里的学校关门了", "孩子们缺少课外书", "孩子们不愿意上学", "村里没有电视"], 1,
             "「全村竟然找不出几本像样的课外书」."),
            ("她是怎样吸引孩子们来看书的？", ["给看书的孩子发奖品", "要求家长陪孩子来", "故事讲到精彩的地方就停下来", "帮孩子们辅导作业"], 2,
             "「讲到最精彩的地方便停下来，说：“后面的在书里，自己去看吧。”」"),
            ("让孩子们当“小馆长”有什么好处？", ["让他们学会爱护书", "可以节省管理的费用", "能选出成绩最好的学生", "让她自己有时间休息"], 0,
             "「这样他们不但爱看书，还学会了爱护书」."),
            ("关于“桂兰书屋”，下列哪项正确？", ["书都是政府买的", "现在已经关闭了", "只对小学生开放", "走出了二十多名大学生"], 3,
             "「从书屋里走出了二十多名大学生」. A berlawanan: 退休金 + 寄来的包裹.",
             "「从书屋里走出了二十多名大学生」. A is the opposite: 退休金 + 寄来的包裹."),
        ]),
    ),
    long_text(
        [
            "你最早的记忆是几岁时的事？大多数人的回答是三岁到四岁之间。再往前的事，无论当时多么开心或者害怕，我们几乎都想不起来了。心理学家把这种现象叫做“童年失忆”。",
            "过去人们以为，这是因为婴儿的大脑还没有能力形成记忆。但实验证明并非如此：两岁的孩子能记住几个月前去过的地方、见过的玩具。也就是说，幼儿是有记忆的，只是这些记忆后来丢失了。",
            "为什么会丢失？一种解释与语言有关。成年人的回忆往往是用语言组织起来的“故事”，而幼儿在掌握语言之前存下的记忆，以后很难用语言再把它找出来。另一种解释来自对大脑的研究：儿童时期，大脑中负责记忆的区域不断长出新的神经细胞，新细胞的加入打乱了原有的连接，早期的记忆也就随之模糊了。",
            "有意思的是，一个人最早的记忆能追溯到几岁，还和家庭的习惯有关。研究发现，父母如果经常和孩子一起回忆过去的事情，并且鼓励孩子讲出细节，孩子长大后的童年记忆就更早，也更丰富。",
            "那么，既然三岁以前的事都记不住，那几年的经历是不是就不重要了呢？恰恰相反。具体的事情虽然忘了，但那时形成的安全感、与人相处的方式却保留了下来，并且影响着人的一生。",
        ],
        "Amnesia masa kecil: kebanyakan orang tidak ingat apa pun sebelum usia tiga tahun. Balita sebenarnya punya ingatan, tetapi ingatan itu hilang: karena tersimpan sebelum ada bahasa, dan karena sel saraf baru mengacaukan sambungan lama. Kebiasaan keluarga bercerita memperkaya ingatan; pengalaman dini tetap membentuk rasa aman seumur hidup.",
        "Childhood amnesia: most people recall nothing before the age of three. Toddlers do have memories, but these are lost: they were stored before language, and new nerve cells disturb the old connections. Families that reminisce together give richer early memories; early experience still shapes a lifelong sense of security.",
        quoted([
            ("关于两岁的孩子，实验证明了什么？", ["完全没有记忆", "记忆力比成年人好", "能记住几个月前的事", "只能记住害怕的事"], 2,
             "「两岁的孩子能记住几个月前去过的地方、见过的玩具」."),
            ("根据第三段，早期记忆变模糊的原因之一是什么？", ["幼儿睡眠的时间太长", "新的神经细胞打乱了原有的连接", "父母没有帮孩子做记录", "幼儿的大脑太小"], 1,
             "「新细胞的加入打乱了原有的连接，早期的记忆也就随之模糊了」."),
            ("什么样的孩子长大后童年记忆更丰富？", ["学说话比较早的", "兄弟姐妹多的", "经常看照片的", "父母常和他一起回忆往事的"], 3,
             "「父母如果经常和孩子一起回忆过去的事情……童年记忆就更早，也更丰富」."),
            ("作者认为三岁以前的经历怎么样？", ["会影响人的一生", "没有什么意义", "应该用照片记录下来", "长大后会慢慢想起来"], 0,
             "「恰恰相反……那时形成的安全感、与人相处的方式却保留了下来，并且影响着人的一生」. 恰恰相反 = justru sebaliknya.",
             "「恰恰相反……那时形成的安全感、与人相处的方式却保留了下来，并且影响着人的一生」. 恰恰相反 = quite the opposite."),
        ]),
    ),
    long_text(
        [
            "对今天生活在大城市的人来说，抬头看见银河已经成了一种奢望。据估计，全世界有三分之一的人在自己居住的地方再也看不到银河。夺走星空的不是云，而是灯光。",
            "路灯、广告牌和楼体照明把大量光线射向天空，被空气中的尘埃散射以后，整个夜空都泛着一层橘黄色，这就是“光污染”。它的影响远不只是看不见星星。许多候鸟靠星光辨别方向，明亮的城市会使它们迷路，甚至撞上高楼；刚孵出的小海龟本应朝着海面的月光爬去，却常常被岸上的灯光引向公路。对人来说，夜间光线过强会扰乱生物钟，降低睡眠质量。",
            "为了留住星空，一些国家设立了“暗夜保护区”。在保护区内，室外灯具必须加上灯罩，让光线只照向地面；灯光的颜色和亮度也有严格的限制。中国的第一个暗夜保护区建在西藏阿里，那里海拔高，空气干燥，一年中有三百多个夜晚适合观星。",
            "保护星空并不意味着回到黑暗中生活。专家指出，目前城市照明中有不少光是白白浪费的：有的路灯向四面八方发光，有的大楼深夜无人却灯火通明。只要改进灯具的设计，并且在后半夜调低亮度，就能在不影响安全的前提下，节省大量电能，同时把星星还给夜空。",
        ],
        "Polusi cahaya: sepertiga penduduk dunia tidak lagi bisa melihat Bima Sakti dari tempat tinggalnya. Cahaya kota menyesatkan burung migran dan anak penyu serta mengganggu tidur manusia. Kawasan langit gelap mewajibkan lampu bertudung yang hanya menyinari tanah; lampu yang dirancang baik dan diredupkan lewat tengah malam menghemat listrik tanpa mengurangi keamanan.",
        "Light pollution: a third of mankind can no longer see the Milky Way from home. City light misleads migrating birds and baby turtles and disturbs human sleep. Dark-sky reserves require shaded lamps that light only the ground; well-designed lamps dimmed after midnight save power without loss of safety.",
        quoted([
            ("在城市里看不到银河，主要是因为什么？", ["云层太厚", "高楼挡住了视线", "空气太干燥", "灯光太亮"], 3,
             "「夺走星空的不是云，而是灯光」."),
            ("光污染对刚孵出的小海龟有什么影响？", ["使它们爬错方向", "使它们孵不出来", "使它们找不到食物", "使它们无法入睡"], 0,
             "「本应朝着海面的月光爬去，却常常被岸上的灯光引向公路」."),
            ("暗夜保护区对室外灯具有什么要求？", ["夜里必须全部关闭", "必须使用白色的灯光", "光线只能照向地面", "只能使用太阳能"], 2,
             "「室外灯具必须加上灯罩，让光线只照向地面」."),
            ("最后一段主要想说明什么？", ["城市照明应该全部取消", "合理照明既省电又能保护星空", "路灯越亮就越安全", "看星星最好去西藏"], 1,
             "「只要改进灯具的设计……就能在不影响安全的前提下，节省大量电能，同时把星星还给夜空」. A berlawanan: 并不意味着回到黑暗中生活.",
             "「只要改进灯具的设计……就能在不影响安全的前提下，节省大量电能，同时把星星还给夜空」. A is the opposite: 并不意味着回到黑暗中生活."),
        ]),
    ),
    long_text(
        [
            "城东的老纺织厂停产已经十五年了。高大的厂房窗户破碎，院子里长满了杂草。按照最初的规划，这片厂区将被全部拆除，建成商品房。",
            "消息传出后，许多老职工舍不得。在这里工作过三十年的孙师傅说，厂里最红火的时候有八千多名工人，半个城的人都穿过他们织的布，拆了，这段历史就什么也没剩下了。一些建筑师也提出，这批上世纪五十年代的厂房结构坚固，屋顶的锯齿形天窗采光极好，完全可以改造后重新使用。",
            "经过几次讨论，政府最终修改了方案：保留主要厂房，只拆除后来加盖的简易仓库。改造时，设计师尽量不动建筑的外观，红砖墙、旧烟囱和墙上褪色的标语都原样留下，内部则重新分隔。如今，织布车间变成了书店和展览馆，锅炉房成了咖啡馆，仓库拆除后的空地建成了对市民开放的广场。",
            "开放三年来，这里已经成为年轻人周末最爱去的地方之一，一百多家设计公司和工作室也搬了进来。不过，问题也随之出现：租金连年上涨，最早入驻的几家小书店和手工作坊因为负担不起，不得不搬走，取而代之的是连锁餐厅。有学者提醒，如果老厂房里最后只剩下吃喝和购物，那么它保留下来的就只是一个外壳。如何在商业和文化之间找到平衡，是管理者接下来必须回答的问题。",
        ],
        "Pabrik tekstil tua yang semula akan dibongkar untuk perumahan akhirnya dipertahankan: tampak luarnya dibiarkan, bagian dalamnya ditata ulang menjadi toko buku, ruang pamer, kafe dan alun-alun. Ramai dikunjungi, tetapi sewa yang terus naik mengusir toko kecil; tantangannya menyeimbangkan dagang dan budaya.",
        "An old textile mill due to be torn down for housing was kept after all: the outside left as it was, the inside divided anew into a bookshop, a gallery, a café and a square. It is popular, but rising rents drive the small shops out; the challenge is to balance commerce and culture.",
        quoted([
            ("按照最初的规划，老纺织厂将怎么样？", ["改成博物馆", "拆除后建商品房", "恢复生产", "卖给外地的企业"], 1,
             "「这片厂区将被全部拆除，建成商品房」."),
            ("建筑师为什么主张保留厂房？", ["拆除的费用太高", "厂房是著名设计师设计的", "厂房坚固而且采光好", "老职工需要住在里面"], 2,
             "「厂房结构坚固，屋顶的锯齿形天窗采光极好，完全可以改造后重新使用」."),
            ("改造的时候，设计师是怎么做的？", ["把外墙全部刷新", "拆掉了旧烟囱", "把厂房全部改成住宅", "保留外观，重新分隔内部"], 3,
             "「设计师尽量不动建筑的外观……内部则重新分隔」."),
            ("开放以后出现了什么新问题？", ["租金上涨，小店不得不搬走", "年轻人不愿意来", "厂房出现了安全问题", "设计公司纷纷离开"], 0,
             "「租金连年上涨，最早入驻的几家小书店和手工作坊因为负担不起，不得不搬走」."),
        ]),
    ),
]
