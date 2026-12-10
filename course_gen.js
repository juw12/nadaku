/* Nadaku HSK 6 course: new 语病 questions in every round (Reading part 1).
   Each pattern below is one classic fault with word lists for its open places. A faulty sentence and its corrected
   twin are built from the same words, so every faulty item comes with its fix. Patterns without `bad` are correct
   "trap" sentences that only look like a fault. The number of different sentences is fixed and counted by
   genTotals(): it is large, not endless.
   Slots: a list of words, or of [part, part, ...] groups used as {slot.part} in the templates.
   Original practice sentences written for this app, not official ones. Used by course_ui.js. */
"use strict";

const GEN_FLAW_PATTERNS = [
  // ------------------------------------------------------------ 成分残缺
  {
    id: "tongguo-shi", type: "cc",
    slots: [
      ["这次培训", "这次实地考察", "这场比赛", "这次交流活动", "半年的实习", "这次志愿服务", "这堂公开课", "这次社会调查"],
      ["我认识到了团队合作的重要性", "同学们开阔了眼界", "大家对这个行业有了更深的了解", "他明白了坚持的意义", "我们积累了不少宝贵的经验",
        "她对自己的未来有了新的打算", "年轻人增强了面对困难的信心", "我们看到了自己与别人的差距"],
    ],
    bad: "通过{0}，使{1}。",
    good: ["通过{0}，{1}。", "{0}使{1}。"],
    why: B("通过……使…… menghilangkan subjek. Hapus 通过 atau 使.", "通过……使…… removes the subject. Delete 通过 or 使."),
    okWhy: B("Hanya satu dari 通过 dan 使 yang dipakai, jadi subjeknya masih ada.", "Only one of 通过 and 使 is used, so the subject is still there."),
  },
  {
    id: "youyu-shi", type: "cc",
    slots: [
      [["他平时坚持锻炼", "他的身体素质越来越好"], ["公司及时调整了经营策略", "产品的销量有了明显的增长"], ["当地政府加大了环保投入", "这条河的水质得到了明显改善"],
        ["她每天坚持阅读", "她的写作水平提高得很快"], ["学校改进了教学方法", "学生们的学习兴趣越来越浓"], ["交通条件不断改善", "这个小镇的游客越来越多"],
        ["农民们采用了新的种植技术", "粮食产量连年增长"], ["他事先做了充分的准备", "这次谈判进行得十分顺利"]],
      ["", "据了解，", "事实证明，", "大家都说，"],
    ],
    bad: "{1}由于{0.0}，使{0.1}。",
    good: "{1}由于{0.0}，{0.1}。",
    why: B("由于……使…… menghilangkan subjek. Hapus 使.", "由于……使…… removes the subject. Delete 使."),
    okWhy: B("由于 tanpa 使: subjek klausa kedua masih ada.", "由于 without 使: the second clause keeps its subject."),
  },
  {
    id: "zai-xia-shi", type: "cc",
    slots: [
      ["老师的耐心指导", "同事们的热情帮助", "父母的鼓励和支持", "教练的严格要求", "朋友们的关心", "专家的指导"],
      ["他很快适应了新的环境", "她的成绩有了明显的进步", "我顺利完成了这项任务", "他们克服了一个又一个困难", "小王重新找回了自信", "我渐渐走出了失败的阴影"],
    ],
    bad: "在{0}下，使{1}。",
    good: ["在{0}下，{1}。", "{0}使{1}。"],
    why: B("在……下，使…… menghilangkan subjek. Hapus 使, atau hapus 在……下.", "在……下，使…… removes the subject. Delete 使, or delete 在……下."),
    okWhy: B("Hanya satu dari 在……下 dan 使 yang dipakai, jadi subjeknya masih ada.", "Only one of 在……下 and 使 is used, so the subject is still there."),
  },
  {
    id: "tingle-shi", type: "cc",
    slots: [
      ["听了这位科学家的报告", "看了这部纪录片", "读了这本传记", "参观了这个展览", "听完老校长的讲话", "看完这场演出"],
      ["我深受感动", "我们受到了很大的启发", "同学们对那段历史有了新的认识", "大家的心情久久不能平静", "我明白了许多道理", "他下定决心重新开始"],
    ],
    bad: "{0}，使{1}。",
    good: "{0}，{1}。",
    why: B("Klausa pertama tidak punya subjek, dan 使 mengambil subjek klausa kedua. Hapus 使.", "The first clause has no subject, and 使 takes away the subject of the second. Delete 使."),
    okWhy: B("Tanpa 使, subjek klausa kedua masih ada.", "Without 使, the second clause keeps its subject."),
  },
  {
    id: "yangcheng", type: "cc",
    slots: [
      ["他从小就", "在父母的影响下，她", "上大学以后，小李", "这些年来，我", "妹妹很早就", "经过一段时间的训练，孩子们"],
      ["早睡早起", "每天阅读", "勤俭节约", "按时完成作业", "随手关灯", "坚持写日记", "独立思考"],
    ],
    bad: "{0}养成了{1}。",
    good: "{0}养成了{1}的习惯。",
    why: B("养成 butuh objek 习惯. Kerangkanya 养成……的习惯; di sini 的习惯 hilang.", "养成 needs the object 习惯. The skeleton is 养成……的习惯; here 的习惯 is missing."),
    okWhy: B("Kerangka 养成……的习惯 lengkap.", "The skeleton 养成……的习惯 is complete."),
  },
  {
    id: "fayang", type: "cc",
    slots: [
      ["在这次比赛中，队员们", "在抢险救灾中，战士们", "面对重重困难，科研人员", "在这次活动中，志愿者们", "在工程建设中，工人们", "在训练中，年轻的运动员们"],
      ["团结协作、顽强拼搏", "不怕困难、勇往直前", "吃苦耐劳、无私奉献", "积极进取、永不放弃", "认真负责、精益求精"],
    ],
    bad: "{0}充分发扬了{1}。",
    good: "{0}充分发扬了{1}的精神。",
    why: B("发扬 butuh objek 精神. Kerangkanya 发扬……的精神; di sini 的精神 hilang.", "发扬 needs the object 精神. The skeleton is 发扬……的精神; here 的精神 is missing."),
    okWhy: B("Kerangka 发扬……的精神 lengkap.", "The skeleton 发扬……的精神 is complete."),
  },
  {
    id: "zui-de", type: "cc",
    slots: [
      [["小李是我们班", "学生"], ["她是我们公司", "员工"], ["王强是我们队里", "队员"], ["张老师是这所学校", "老师"], ["老刘是这家工厂", "工人"]],
      ["最努力", "最认真", "最有经验", "最受欢迎", "最能吃苦"],
    ],
    bad: "{0.0}{1}。",
    good: "{0.0}{1}的{0.1}。",
    why: B("Sesudah 是 tidak ada objek: 是……最……的 butuh kata benda di ujung.", "There is no object after 是: 是……最……的 needs a noun at the end."),
    okWhy: B("Kerangka lengkap: 是……的{0.1}.", "The skeleton is complete: 是……的{0.1}."),
  },
  // ------------------------------------------------------------ 搭配不当
  {
    id: "jijie", type: "dp",
    slots: [
      ["春天", "夏天", "秋天", "冬天"],
      ["北京", "杭州", "昆明", "哈尔滨", "桂林", "成都", "西湖", "这座小城"],
      ["是一年中最美的季节", "是一年中最迷人的季节", "是最适合旅游的季节", "是游客最多的季节"],
    ],
    bad: "{0}的{1}{2}。",
    good: "{1}的{0}{2}。",
    why: B("Kerangka: {1}是季节. Tempat bukan musim. Balik menjadi {1}的{0}.", "Skeleton: {1}是季节. A place is not a season. Swap to {1}的{0}."),
    okWhy: B("Kerangka: {0}是季节. Subjek dan objek cocok.", "Skeleton: {0}是季节. Subject and object fit."),
  },
  {
    id: "jijie-ok", type: "dp",
    slots: [
      ["春天", "夏天", "秋天", "冬天"],
      ["北京", "杭州", "昆明", "哈尔滨", "桂林", "成都", "西湖", "这座小城"],
      ["景色迷人，吸引了大批游客", "别有一番风味", "总是让人流连忘返", "给我留下了深刻的印象"],
    ],
    good: "{0}的{1}{2}。",
    okWhy: B("Subjeknya {1}, dan predikatnya memang tentang tempat, bukan 是……季节.", "The subject is {1}, and the predicate is about a place, not 是……季节."),
  },
  {
    id: "kandao-shengyin", type: "dp",
    slots: [
      ["走进校园，我们就看到了", "一进村子，记者就看到了", "来到广场，游客们看到了", "推开大门，他看到了", "走进工厂，我们看到了"],
      ["孩子们忙碌的身影", "人们灿烂的笑容", "五颜六色的彩旗", "一张张熟悉的面孔"],
      ["欢快的歌声", "热烈的掌声", "阵阵笑声", "悠扬的琴声"],
    ],
    bad: "{0}{1}和{2}。",
    good: "{0}{1}，听到了{2}。",
    why: B("Satu kata kerja, dua objek: 看到 tidak cocok dengan suara. Suara memakai 听到.", "One verb, two objects: 看到 does not fit a sound. Sounds take 听到."),
    okWhy: B("Setiap objek punya kata kerjanya: 看到 untuk yang terlihat, 听到 untuk suara.", "Each object has its own verb: 看到 for what is seen, 听到 for the sound."),
  },
  {
    id: "chuan-dai", type: "dp",
    slots: [
      ["她", "那位老人", "照片上的小女孩", "走在前面的那个人", "我的同桌", "新来的老师"],
      ["一件红色的大衣", "一件灰色的毛衣", "一条蓝色的牛仔裤", "一身黑色的西装"],
      ["一顶白色的帽子", "一副黑框眼镜", "一条长长的围巾", "一块旧手表"],
    ],
    bad: "{0}穿着{1}和{2}。",
    good: "{0}穿着{1}，戴着{2}。",
    why: B("Satu kata kerja, dua objek: 穿 tidak cocok dengan objek kedua. Pakai 戴.", "One verb, two objects: 穿 does not fit the second object. Use 戴."),
    okWhy: B("Setiap objek punya kata kerjanya: 穿 dan 戴.", "Each object has its own verb: 穿 and 戴."),
  },
  {
    id: "pinzhi-fuxian", type: "dp",
    slots: [
      ["他", "老校长", "那位医生", "爷爷", "王老师", "这位老科学家"],
      ["崇高的品质", "无私奉献的精神", "严谨的工作态度", "乐观的生活态度"],
    ],
    bad: "{0}那{1}，至今还经常浮现在我的脑海中。",
    good: "{0}那{1}，至今还深深地影响着我。",
    why: B("Subjek dan predikat tidak cocok: yang 浮现 adalah sesuatu yang bisa dilihat (笑容, 身影), bukan hal abstrak.", "Subject and predicate do not fit: what can 浮现 is something you can see (笑容, 身影), not an abstract thing."),
    okWhy: B("Hal abstrak bisa 影响 seseorang: subjek dan predikat cocok.", "An abstract thing can 影响 a person: subject and predicate fit."),
  },
  {
    id: "fuxian-ok", type: "dp",
    slots: [
      ["他", "老校长", "那位医生", "爷爷", "王老师", "这位老科学家"],
      ["和蔼的笑容", "亲切的面容", "高大的身影", "慈祥的目光"],
    ],
    good: "{0}那{1}，至今还经常浮现在我的脑海中。",
    okWhy: B("Sesuatu yang bisa dilihat boleh 浮现在脑海中.", "Something you can see can 浮现在脑海中."),
  },
  {
    id: "dongbin", type: "dp",
    slots: [
      ["新的制度实施以后，这家企业", "经过一年的努力，这家工厂", "采取这些措施以后，公司", "在新经理的带领下，这家公司", "引进新技术以后，这家企业"],
      [["增加了生产效率", "提高了生产效率", "效率 dipasangkan dengan 提高; 增加 untuk jumlah.", "效率 goes with 提高; 增加 is for amounts."],
        ["改进了管理水平", "提高了管理水平", "水平 dipasangkan dengan 提高; 改进 untuk 方法 atau 技术.", "水平 goes with 提高; 改进 is for 方法 or 技术."],
        ["提高了员工的工作条件", "改善了员工的工作条件", "条件 dipasangkan dengan 改善; 提高 untuk 水平 atau 效率.", "条件 goes with 改善; 提高 is for 水平 or 效率."],
        ["增加了产品质量", "提高了产品质量", "质量 dipasangkan dengan 提高, bukan 增加.", "质量 goes with 提高, not 增加."],
        ["降低了员工的负担", "减轻了员工的负担", "负担 dipasangkan dengan 减轻; 降低 untuk 成本 atau 价格.", "负担 goes with 减轻; 降低 is for 成本 or 价格."],
        ["加快了办事效率", "提高了办事效率", "效率 dipasangkan dengan 提高; 加快 untuk 速度.", "效率 goes with 提高; 加快 is for 速度."]],
    ],
    bad: "{0}{1.0}。",
    good: "{0}{1.1}。",
    why: B("Kata kerja dan objek tidak cocok. {1.2}", "The verb and its object do not fit. {1.3}"),
    okWhy: B("Kata kerja dan objeknya cocok: {1.1}.", "The verb and its object fit: {1.1}."),
  },
  // ------------------------------------------------------------ 语序不当
  {
    id: "budan-same", type: "yx",
    slots: [
      ["他", "小王", "这位老师", "我哥哥", "她", "这家公司的经理"],
      [["会说汉语", "会说日语"], ["喜欢打篮球", "喜欢踢足球"], ["去过上海", "在那儿工作过两年"], ["会开车", "会修车"], ["写得一手好字", "画得一手好画"], ["读过这本书", "见过它的作者"]],
    ],
    bad: "不但{0}{1.0}，而且还{1.1}。",
    good: "{0}不但{1.0}，而且还{1.1}。",
    why: B("Kedua klausa punya subjek yang sama ({0}), jadi 不但 harus di belakang subjek.", "Both clauses share one subject ({0}), so 不但 must come after the subject."),
    okWhy: B("Satu subjek untuk kedua klausa: 不但 di belakang subjek.", "One subject for both clauses: 不但 comes after the subject."),
  },
  {
    id: "budan-diff", type: "yx",
    slots: [
      ["他", "小王", "这位老师", "我哥哥", "她", "这家公司的经理"],
      ["会说汉语", "喜欢打篮球", "去过上海", "会开车", "读过这本书", "参加了这次活动"],
      ["周围的朋友", "身边的同事", "很多邻居"],
    ],
    bad: "{0}不但{1}，而且{2}也{1}。",
    good: "不但{0}{1}，而且{2}也{1}。",
    why: B("Dua klausa, dua subjek berbeda ({0} dan {2}), jadi 不但 harus di depan subjek pertama.", "Two clauses with two different subjects ({0} and {2}), so 不但 must come before the first subject."),
    okWhy: B("Dua subjek berbeda: 不但 di depan subjek pertama.", "Two different subjects: 不但 comes before the first subject."),
  },
  {
    id: "tingqu-taolun", type: "yx",
    slots: [
      ["会议", "大会", "代表们", "与会人员", "全体委员"],
      ["校长的工作报告", "总经理的年度报告", "市长的工作报告", "主任的总结报告", "财务部门的预算报告"],
      [["讨论并听取了", "听取并讨论了"], ["通过并讨论了", "讨论并通过了"], ["审议并听取了", "听取并审议了"]],
    ],
    bad: "{0}{2.0}{1}。",
    good: "{0}{2.1}{1}。",
    why: B("Urutan kejadian terbalik. Yang benar: {2.1}.", "The order of events is reversed. It should be {2.1}."),
    okWhy: B("Dua kata kerja mengikuti urutan kejadian.", "The two verbs follow the order of events."),
  },
  {
    id: "faxian-jiejue", type: "yx",
    slots: [
      ["我们要", "有关部门应该", "管理人员必须", "负责人要", "大家应当"],
      ["工作中存在的问题", "生产过程中的安全问题", "管理上的各种问题", "服务中出现的问题", "制度执行中的问题"],
      [["认真解决并及时发现", "及时发现并认真解决"], ["彻底纠正并及时发现", "及时发现并彻底纠正"], ["妥善处理并深入分析", "深入分析并妥善处理"]],
    ],
    bad: "{0}{2.0}{1}。",
    good: "{0}{2.1}{1}。",
    why: B("Urutan kejadian terbalik. Yang benar: {2.1}.", "The order of events is reversed. It should be {2.1}."),
    okWhy: B("Dua kata kerja mengikuti urutan kejadian.", "The two verbs follow the order of events."),
  },
  {
    id: "ba-mei", type: "yx",
    slots: [
      ["他", "弟弟", "小明", "我", "她", "小张"],
      [["作业", "做完", "就出去玩了"], ["话", "说完", "就离开了"], ["房间", "收拾好", "就出门了"], ["报告", "写完", "就下班了"], ["问题", "弄清楚", "就下了结论"], ["饭", "吃完", "就跑了出去"]],
    ],
    bad: "{0}把{1.0}没{1.1}{1.2}。",
    good: "{0}没把{1.0}{1.1}{1.2}。",
    why: B("Dalam kalimat 把, kata negatif 没 harus di depan 把.", "In a 把 sentence the negative 没 must come before 把."),
    okWhy: B("没 di depan 把: urutannya benar.", "没 comes before 把: the order is right."),
  },
  {
    id: "ba-modal", type: "yx",
    slots: [
      ["我们", "你", "大家", "他们", "你们"],
      ["应该", "必须", "可以", "一定要"],
      [["这个好消息", "告诉所有的人"], ["这些资料", "整理好"], ["今天的任务", "完成"], ["这件事", "调查清楚"], ["借来的书", "按时还回去"]],
    ],
    bad: "{0}把{2.0}{1}{2.1}。",
    good: "{0}{1}把{2.0}{2.1}。",
    why: B("Dalam kalimat 把, kata bantu {1} harus di depan 把.", "In a 把 sentence the modal {1} must come before 把."),
    okWhy: B("{1} di depan 把: urutannya benar.", "{1} comes before 把: the order is right."),
  },
  {
    id: "dingyu", type: "yx",
    slots: [
      ["她", "王先生", "我的邻居", "他父亲", "这位来宾"],
      ["有二十多年经验", "在国外工作过多年", "得过很多奖", "很受大家尊敬"],
      [["优秀", "教师"], ["出色", "医生"], ["著名", "律师"]],
    ],
    bad: "{0}是一位{2.0}的{1}的{2.1}。",
    good: "{0}是一位{1}的{2.0}{2.1}。",
    why: B("Urutan keterangan: jumlah (一位), lalu frasa kata kerja ({1}), lalu kata sifat ({2.0}), baru kata benda.", "Order of modifiers: number (一位), then the verb phrase ({1}), then the adjective ({2.0}), then the noun."),
    okWhy: B("Urutan keterangan benar: 一位 + frasa kata kerja + kata sifat + kata benda.", "The modifiers are in order: 一位 + verb phrase + adjective + noun."),
  },
  // ------------------------------------------------------------ 成分赘余
  {
    id: "gaishu", type: "zy",
    slots: [
      ["参加这次活动的", "报名参加比赛的", "来听讲座的", "这所学校的留学生", "今天到场的观众", "这个小区的居民"],
      ["三百", "五十", "八百", "两千", "一百二十", "六十"],
      [["大约有", "左右"], ["将近", "左右"], ["超过了", "以上"], ["至少有", "以上"]],
    ],
    bad: "{0}{2.0}{1}人{2.1}。",
    good: "{0}{2.0}{1}人。",
    why: B("Dua kata perkiraan pada satu angka: {2.0} dan {2.1}. Sisakan satu.", "Two estimate words on one number: {2.0} and {2.1}. Keep one."),
    okWhy: B("Hanya satu kata perkiraan pada angka itu.", "Only one estimate word on the number."),
  },
  {
    id: "gaishu-ok", type: "zy",
    slots: [
      ["参加这次活动的", "报名参加比赛的", "来听讲座的", "这所学校的留学生", "今天到场的观众", "这个小区的居民"],
      ["三百", "五十", "八百", "两千", "一百二十", "六十"],
      ["左右", "以上", "上下"],
    ],
    good: "{0}有{1}人{2}。",
    okWhy: B("Hanya satu kata perkiraan ({2}) pada angka itu.", "Only one estimate word ({2}) on the number."),
  },
  {
    id: "chongfu", type: "zy",
    slots: [
      ["他", "小王", "我", "小李", "她", "我弟弟"],
      [["亲眼目睹了事故发生的全过程", "亲眼看到了事故发生的全过程", "目睹 sudah berarti 亲眼看到.", "目睹 already means 亲眼看到."],
        ["忍俊不禁地笑了起来", "忍不住笑了起来", "忍俊不禁 sudah berarti 忍不住笑.", "忍俊不禁 already means 忍不住笑."],
        ["常常回忆起过去的往事", "常常回忆起过去的事情", "往事 sudah berarti 过去的事情.", "往事 already means 过去的事情."],
        ["对目前的现状感到很不满意", "对目前的状况感到很不满意", "现状 sudah berarti 目前的状况.", "现状 already means 目前的状况."],
        ["从小就非常酷爱音乐", "从小就酷爱音乐", "酷爱 sudah berarti 非常喜爱.", "酷爱 already means 非常喜爱."],
        ["每次上课前都会事先预习课文", "每次上课前都会预习课文", "预习 sudah berarti belajar lebih dulu (事先).", "预习 already means studying beforehand (事先)."]],
    ],
    bad: "{0}{1.0}。",
    good: "{0}{1.1}。",
    why: B("Arti yang sama dikatakan dua kali. {1.2}", "The same meaning is said twice. {1.3}"),
    okWhy: B("Tidak ada arti yang diulang.", "No meaning is said twice."),
  },
  {
    id: "men", type: "zy",
    slots: [
      ["十几个", "三十多名", "二十多个", "上百名", "六名"],
      [["同学们", "同学"], ["老师们", "老师"], ["工人们", "工人"], ["志愿者们", "志愿者"], ["学生们", "学生"]],
      ["参加了这次活动", "来到了现场", "提出了自己的看法", "一大早就出发了"],
    ],
    bad: "{0}{1.0}{2}。",
    good: "{0}{1.1}{2}。",
    why: B("Sesudah angka ({0}) kata benda tidak memakai 们. Hapus 们.", "After a number ({0}) the noun does not take 们. Delete 们."),
    okWhy: B("Ada angka, dan kata bendanya tanpa 们.", "There is a number, and the noun has no 们."),
  },
  // ------------------------------------------------------------ 句式杂糅
  {
    id: "yuanyin", type: "zr",
    slots: [
      [["他这次迟到", "路上堵车"], ["这次试验失败", "准备不足"], ["公司业绩下滑", "市场竞争加剧"], ["球队输掉这场比赛", "队员之间配合不好"],
        ["交通事故频发", "一些司机不遵守交通规则"], ["这批产品不合格", "原材料有问题"], ["他考试没通过", "平时不够努力"], ["这条河受到污染", "附近的工厂随意排放废水"]],
    ],
    bad: ["{0.0}的原因，是因为{0.1}。", "{0.0}的原因，是由于{0.1}造成的。", "{0.0}的原因，是{0.1}造成的。"],
    good: ["{0.0}的原因，是{0.1}。", "{0.0}，是因为{0.1}。", "{0.0}，是{0.1}造成的。"],
    why: B("Dua pola tercampur: ……的原因是…… dan ……是因为…… (atau 是……造成的). Pilih salah satu.", "Two patterns are mixed: ……的原因是…… and ……是因为…… (or 是……造成的). Keep one."),
    okWhy: B("Hanya satu pola yang dipakai.", "Only one pattern is used."),
  },
  {
    id: "zuozhe", type: "zr",
    slots: [
      ["这部小说", "这本传记", "这首诗", "这篇报道", "这个剧本", "这本畅销书"],
      ["一位年轻的女教师", "一位退休的老工人", "一名大学生", "我的一位老同学", "一位著名的记者", "一位八十岁的老人"],
    ],
    bad: "{0}的作者是{1}写的。",
    good: ["{0}的作者是{1}。", "{0}是{1}写的。"],
    why: B("Dua pola tercampur: 作者是…… dan 是……写的. Pilih salah satu.", "Two patterns are mixed: 作者是…… and 是……写的. Keep one."),
    okWhy: B("Hanya satu pola yang dipakai.", "Only one pattern is used."),
  },
  {
    id: "benzhe", type: "zr",
    slots: [
      ["这家企业", "我们公司", "这所学校", "这家医院", "这个团队", "这家饭店"],
      ["实事求是", "公平公正", "诚实守信", "精益求精", "互相尊重"],
      ["认真做好每一项工作", "不断改进服务", "处理了这个问题", "制定了新的规定"],
    ],
    bad: "{0}本着{1}为原则，{2}。",
    good: ["{0}本着{1}的原则，{2}。", "{0}以{1}为原则，{2}。"],
    why: B("Dua pola tercampur: 本着……的原则 dan 以……为原则. Pilih salah satu.", "Two patterns are mixed: 本着……的原则 and 以……为原则. Keep one."),
    okWhy: B("Hanya satu pola yang dipakai.", "Only one pattern is used."),
  },
  {
    id: "duiyu-shang", type: "zr",
    slots: [
      ["这个", "环境保护", "子女教育", "资金分配", "人员安排", "产品定价"],
      ["大家的看法并不一致", "双方还存在很大的分歧", "专家们提出了不同的意见", "我们还需要进一步讨论", "他一直坚持自己的观点"],
    ],
    bad: "对于{0}问题上，{1}。",
    good: ["在{0}问题上，{1}。", "对于{0}问题，{1}。"],
    why: B("Dua pola tercampur: 对于……问题 dan 在……问题上. Pilih salah satu.", "Two patterns are mixed: 对于……问题 and 在……问题上. Keep one."),
    okWhy: B("Hanya satu pola yang dipakai.", "Only one pattern is used."),
  },
  {
    id: "genju-xianshi", type: "zr",
    slots: [
      ["最新的调查结果", "有关部门的统计数据", "这份研究报告", "一项长期的跟踪调查", "去年公布的数据", "这次问卷调查的结果"],
      ["越来越多的年轻人选择在网上购物", "这座城市的空气质量有了明显改善", "该地区的游客人数比去年增长了两成", "经常运动的人睡眠质量更好", "多数消费者更看重产品的质量"],
    ],
    bad: "根据{0}显示，{1}。",
    good: ["根据{0}，{1}。", "{0}显示，{1}。"],
    why: B("Dua pola tercampur: 根据…… dan ……显示. Pilih salah satu.", "Two patterns are mixed: 根据…… and ……显示. Keep one."),
    okWhy: B("Hanya satu pola yang dipakai.", "Only one pattern is used."),
  },
  {
    id: "shenshou-suo", type: "zr",
    slots: [
      ["这本书", "这部电影", "这首歌", "这款手机", "这家餐厅的菜", "他的作品"],
      ["年轻人", "人们", "广大群众", "很多外国朋友"],
    ],
    bad: "{0}深受{1}所喜爱。",
    good: ["{0}深受{1}的喜爱。", "{0}为{1}所喜爱。"],
    why: B("Dua pola tercampur: 深受……的喜爱 dan 为……所喜爱. Pilih salah satu.", "Two patterns are mixed: 深受……的喜爱 and 为……所喜爱. Keep one."),
    okWhy: B("Hanya satu pola yang dipakai.", "Only one pattern is used."),
  },
  // ------------------------------------------------------------ 不合逻辑
  {
    id: "fangzhi-buzai", type: "lj",
    slots: [
      ["防止", "避免"],
      ["这类事故", "类似的错误", "这样的悲剧", "同样的问题", "类似的事件"],
      ["公司加强了安全管理", "学校制定了新的规定", "有关部门采取了一系列措施", "工厂对设备进行了全面检查", "他们重新修改了操作流程"],
    ],
    bad: "为了{0}{1}不再发生，{2}。",
    good: "为了{0}{1}再次发生，{2}。",
    why: B("{0} dan 不 sama-sama negatif dan saling membatalkan: artinya menjadi ingin hal itu terus terjadi.", "{0} and 不 are both negative and cancel out: it now means wanting the thing to go on."),
    okWhy: B("{0} hanya dipakai dengan satu sisi: 再次发生.", "{0} is used with one side only: 再次发生."),
  },
  {
    id: "buzai-ok", type: "lj",
    slots: [
      ["这类事故", "类似的错误", "这样的悲剧", "同样的问题", "类似的事件"],
      ["公司加强了安全管理", "学校制定了新的规定", "有关部门采取了一系列措施", "工厂对设备进行了全面检查", "他们重新修改了操作流程"],
    ],
    good: ["为了让{0}不再发生，{1}。", "为了不让{0}再次发生，{1}。"],
    okWhy: B("让 tidak negatif, jadi hanya ada satu kata negatif.", "让 is not a negative word, so there is only one negative."),
  },
  {
    id: "nengfou", type: "lj",
    slots: [
      ["坚持锻炼", "保持良好的心态", "合理安排时间", "养成良好的阅读习惯", "虚心听取别人的意见", "掌握正确的学习方法"],
      ["取得成功", "实现目标", "不断取得进步", "战胜困难"],
      ["的关键", "的重要条件"],
    ],
    bad: "一个人能否{0}，是{1}{2}。",
    good: ["一个人能否{0}，是能否{1}{2}。", "{0}，是一个人{1}{2}。"],
    why: B("能否 punya dua sisi, tetapi paruh kedua hanya satu sisi. Samakan: dua dengan dua, atau satu dengan satu.", "能否 is two-sided, but the second half is one-sided. Match them: two with two, or one with one."),
    okWhy: B("Kedua paruh sama: dua sisi dengan dua sisi, atau satu dengan satu.", "Both halves match: two-sided with two-sided, or one with one."),
  },
  {
    id: "zhonglei", type: "lj",
    slots: [
      ["这家超市出售", "他买了", "桌子上摆着", "妈妈从市场带回了", "冰箱里放着", "这家商店主要经营"],
      [["苹果、香蕉、水果和蔬菜", "苹果、香蕉等水果和蔬菜", "水果"], ["牛肉、羊肉、肉类和海鲜", "牛肉、羊肉等肉类和海鲜", "肉类"],
        ["白菜、萝卜、蔬菜和水果", "白菜、萝卜等蔬菜和水果", "蔬菜"], ["牛奶、果汁、饮料和零食", "牛奶、果汁等饮料和零食", "饮料"]],
    ],
    bad: "{0}{1.0}。",
    good: "{0}{1.1}。",
    why: B("Dua yang pertama sudah termasuk {1.2}, jadi tidak bisa sejajar dengannya.", "The first two already belong to {1.2}, so they cannot stand side by side with it."),
    okWhy: B("等 menunjukkan bahwa dua yang pertama adalah contoh {1.2}.", "等 shows that the first two are examples of {1.2}."),
  },
  {
    id: "qieji", type: "lj",
    slots: [
      [["开车的时候", "接打电话"], ["在图书馆里", "大声说话"], ["考试的时候", "粗心大意"], ["在山区旅行时", "单独行动"],
        ["服用这种药物期间", "饮酒"], ["参观博物馆时", "用手触摸展品"], ["游泳时", "独自到深水区去"], ["与客户交谈时", "随意打断对方"]],
      ["", "专家提醒，", "请记住，", "大家要注意，"],
    ],
    bad: "{1}{0.0}切忌不要{0.1}。",
    good: ["{1}{0.0}切忌{0.1}。", "{1}{0.0}切记不要{0.1}。", "{1}{0.0}千万不要{0.1}。"],
    why: B("切忌 sudah berarti 'jangan sekali-kali', jadi 切忌不要 menjadi negatif ganda.", "切忌 already means 'must not', so 切忌不要 is a double negative."),
    okWhy: B("Hanya satu negatif. Awas: 切记 (ingat baik-baik) bukan 切忌 (pantang).", "Only one negative. Watch out: 切记 (be sure to remember) is not 切忌 (must avoid)."),
  },
  {
    id: "zhuke", type: "lj",
    slots: [
      ["京剧", "中国书法", "这部纪录片", "这门课", "太极拳", "这个话题"],
      ["留学生们", "我", "很多年轻人", "孩子们", "他", "外国游客"],
    ],
    bad: "{0}对{1}很感兴趣。",
    good: ["{1}对{0}很感兴趣。", "{0}对{1}很有吸引力。"],
    why: B("Subjek dan objek terbalik: yang 感兴趣 adalah orang, bukan {0}.", "Subject and object are swapped: the one who is 感兴趣 is the person, not {0}."),
    okWhy: B("Orang 对……感兴趣; benda 对……有吸引力.", "A person is 对……感兴趣; a thing is 对……有吸引力."),
  },
  {
    id: "jiben-wanquan", type: "lj",
    slots: [
      [["他的病已经", "好了", "完全"], ["这项工程已经", "完工了", "全部"], ["我们的意见", "一致", "完全"], ["这批订单已经", "完成了", "全部"],
        ["新产品的测试已经", "结束了", "全部"], ["他的看法和我的", "相同", "完全"]],
      ["", "据我所知，", "到目前为止，", "可以说，"],
    ],
    bad: "{1}{0.0}基本上{0.2}{0.1}。",
    good: ["{1}{0.0}基本上{0.1}。", "{1}{0.0}{0.2}{0.1}。"],
    why: B("基本上 (sebagian besar) dan {0.2} (seluruhnya) bertentangan. Pilih salah satu.", "基本上 (mostly) and {0.2} (entirely) contradict each other. Keep one."),
    okWhy: B("Hanya satu kata tingkat yang dipakai.", "Only one degree word is used."),
  },
  {
    id: "bei", type: "lj",
    slots: [
      [["这家工厂的产量", "下降"], ["这种产品的价格", "下降"], ["这个地区的失业人数", "减少"], ["公司的生产成本", "降低"],
        ["这条路上的交通事故", "减少"], ["这所学校的报名人数", "减少"], ["这家商场的销售额", "下降"], ["这座城市的用水量", "减少"]],
      [["一倍", "一半"], ["两倍", "三分之二"], ["三倍", "四分之三"]],
      ["比去年", "比五年前", "比上个月"],
    ],
    bad: "{0.0}{2}{0.1}了{1.0}。",
    good: "{0.0}{2}{0.1}了{1.1}。",
    why: B("Penurunan tidak bisa memakai 倍: turun 一倍 berarti habis. Pakai pecahan atau persen.", "A decrease cannot use 倍: falling by 一倍 would leave nothing. Use a fraction or a percentage."),
    okWhy: B("Penurunan dinyatakan dengan pecahan, bukan 倍.", "The decrease is given as a fraction, not with 倍."),
  },
  {
    id: "bei-ok", type: "lj",
    slots: [
      ["这家工厂的产量", "这个地区的游客人数", "这家商场的销售额", "这所学校的报名人数", "公司的利润", "这座城市的用水量"],
      ["比去年", "比五年前", "比上个月"],
      ["一倍", "两倍", "三倍"],
    ],
    good: "{0}{1}增加了{2}。",
    okWhy: B("倍 boleh dipakai untuk kenaikan.", "倍 is fine for an increase."),
  },
  {
    id: "fouren", type: "lj",
    slots: [
      [["这部作品", "一部优秀的小说"], ["他", "一位出色的管理者"], ["这次改革", "一次成功的尝试"], ["这座建筑", "这座城市的象征"], ["她", "队里最努力的运动员"], ["这项发明", "一个重要的突破"]],
      ["谁也不能否认", "我们不能否认", "没有人能否认"],
    ],
    bad: "{1}{0.0}不是{0.1}。",
    good: "{1}{0.0}是{0.1}。",
    why: B("Tiga negatif: tidak bisa + 否认 + 不是. Artinya menjadi kebalikan dari yang dimaksud.", "Three negatives: cannot + 否认 + 不是. The meaning becomes the opposite of what is intended."),
    okWhy: B("Dua negatif (tidak bisa + 否认) = positif: maknanya sesuai.", "Two negatives (cannot + 否认) make a positive: the meaning is as intended."),
  },
];

// ---------- building one sentence ----------
function genFill(template, picks) {
  return template.replace(/\{(\d+)(?:\.(\d+))?\}/g, (_, slot, part) => {
    const value = picks[Number(slot)];
    return part === undefined ? value : value[Number(part)];
  });
}

function genPattern(id) {
  return GEN_FLAW_PATTERNS.find((pattern) => pattern.id === id) || null;
}

function genForms(pattern, ok) {
  const forms = ok ? pattern.good : pattern.bad;
  return forms ? [].concat(forms) : [];
}

function genSlotCount(pattern) {
  return pattern.slots.reduce((count, slot) => count * slot.length, 1);
}

// How many different sentences a pattern gives: faulty ones (ok false) or correct ones (ok true).
function genSentenceCount(pattern, ok) {
  return genSlotCount(pattern) * genForms(pattern, ok).length;
}

function genGcd(a, b) {
  return b ? genGcd(b, a % b) : a;
}

// A step near 0.618 of the count that shares no factor with it: use 0, 1, 2, ... then visits every sentence once
// before any comes back, and neighbours look different.
function genStride(count) {
  let stride = Math.max(1, Math.round(count * 0.618));
  while (genGcd(stride, count) !== 1) {
    stride += 1;
  }
  return stride;
}

// Where a pattern starts: its own place (from its name), and the correct sentences half a turn away from the
// faulty ones, so a faulty sentence and its own fix do not come in the same round.
function genOffset(pattern, ok, count) {
  const fromName = [...pattern.id].reduce((sum, letter) => sum * 31 + letter.charCodeAt(0), 7) % count;
  return (fromName + (ok ? Math.floor(count / 2) : 0)) % count;
}

// The use-th sentence of a pattern: { zh, picks, form }.
function genSentence(pattern, ok, use) {
  const forms = genForms(pattern, ok);
  const count = genSlotCount(pattern) * forms.length;
  const index = (genOffset(pattern, ok, count) + use * genStride(count)) % count;
  let rest = Math.floor(index / forms.length);
  const picks = pattern.slots.map((slot) => {
    const value = slot[rest % slot.length];
    rest = Math.floor(rest / slot.length);
    return value;
  });
  return { zh: genFill(forms[index % forms.length], picks), picks, form: index % forms.length };
}

// spec = { p: pattern id, u: which use, ok: 1 | 0 }. Gives a "judge" item, or null when the pattern is gone.
function genJudgeItem(spec) {
  const pattern = genPattern(spec.p);
  if (!pattern || !genForms(pattern, Boolean(spec.ok)).length) {
    return null;
  }
  const made = genSentence(pattern, Boolean(spec.ok), spec.u);
  const fillPair = (pair) => B(genFill(pair.id, made.picks), genFill(pair.en, made.picks));
  if (spec.ok) {
    return { k: "judge", zh: made.zh, ok: true, why: fillPair(pattern.okWhy) };
  }
  const fixes = genForms(pattern, true);
  return { k: "judge", zh: made.zh, ok: false, type: pattern.type, fix: genFill(fixes[spec.u % fixes.length], made.picks), why: fillPair(pattern.why) };
}

// spec = { q: [four sentence specs, exactly one of them faulty] }. Gives a "pick the faulty sentence" item.
function genChoiceItem(spec) {
  const parts = spec.q.map(genJudgeItem);
  const answer = parts.findIndex((part) => part && !part.ok);
  if (parts.length !== 4 || parts.includes(null) || answer < 0) {
    return null;
  }
  const faulty = parts[answer];
  return { k: "mc", ask: ASK_FLAW, opts: parts.map((part) => part.zh), a: answer, type: faulty.type, fix: faulty.fix, why: faulty.why };
}

function genItem(spec) {
  return spec && spec.q ? genChoiceItem(spec) : spec ? genJudgeItem(spec) : null;
}

// ---------- choosing what comes next ----------
// counters = { bad, ok }: how many faulty and correct sentences have been handed out so far.
// One "lap" goes through every pattern once, in an order that is shuffled per lap; lap n uses sentence n of each.
function genUsable(ok) {
  return GEN_FLAW_PATTERNS.filter((pattern) => genForms(pattern, ok).length > 0);
}

function genLapOrder(ok, lap) {
  return shuffle(genUsable(ok), seededRng(9176 + lap * 2 + (ok ? 1 : 0)));
}

// Hands out the next sentence spec and moves the counter on. Patterns named in `avoid` are passed over.
function genNext(counters, ok, avoid = []) {
  const key = ok ? "ok" : "bad";
  const size = genUsable(ok).length;
  for (let tries = 0; tries < 12; tries += 1) {
    const at = Math.max(0, Math.floor(Number(counters[key]) || 0));
    counters[key] = at + 1;
    const lap = Math.floor(at / size);
    const pattern = genLapOrder(ok, lap)[at % size];
    if (!avoid.includes(pattern.id)) {
      return { p: pattern.id, u: lap, ok: ok ? 1 : 0 };
    }
  }
  return null;
}

// The specs for one new round. kind "judge": n sentences, about half faulty. kind "mc": n questions of four sentences.
function genRoundSpecs(kind, n, counters) {
  const rng = seededRng(77 + (Number(counters.bad) || 0) * 7919 + (Number(counters.ok) || 0) * 31);
  if (kind === "mc") {
    const specs = [];
    const places = shuffle([0, 1, 2, 3], rng);
    for (let question = 0; question < n; question += 1) {
      const faulty = genNext(counters, false);
      const used = [faulty.p];
      const others = [];
      while (others.length < 3) {
        const other = genNext(counters, true, used);
        used.push(other.p);
        others.push(other);
      }
      const place = question < 4 ? places[question] : Math.floor(rng() * 4);
      others.splice(place, 0, faulty);
      specs.push({ q: others });
    }
    return specs;
  }
  const faultyCount = Math.max(1, Math.min(n - 1, Math.floor(n / 2) + Math.floor(rng() * 3) - 1));
  const specs = [];
  for (let index = 0; index < n; index += 1) {
    specs.push(genNext(counters, index >= faultyCount));
  }
  return shuffle(specs, rng);
}

// { patterns, bad, ok, all }: how many different sentences the patterns give.
function genTotals() {
  const bad = GEN_FLAW_PATTERNS.reduce((sum, pattern) => sum + genSentenceCount(pattern, false), 0);
  const ok = GEN_FLAW_PATTERNS.reduce((sum, pattern) => sum + genSentenceCount(pattern, true), 0);
  return { patterns: GEN_FLAW_PATTERNS.filter((pattern) => pattern.bad).length, bad, ok, all: bad + ok };
}
