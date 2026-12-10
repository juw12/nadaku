/* Nadaku HSK 6 course: new questions in every round. First the 语病 patterns (Reading part 1), then, further down,
   the word-choice sets (Reading part 2).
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
        ["农民们采用了新的种植技术", "粮食产量连年增长"], ["他事先做了充分的准备", "这次谈判进行得十分顺利"],
        ["他长期坚持写作", "他的文章越写越好"], ["这家饭店改进了服务", "顾客的评价越来越高"], ["孩子们每天坚持练习", "他们的发音进步得很快"],
        ["这个地区连续几个月没有下雨", "农作物的收成受到了严重影响"]],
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
      ["老师的耐心指导", "同事们的热情帮助", "父母的鼓励和支持", "教练的严格要求", "朋友们的关心", "专家的指导", "家人的理解和支持"],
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
      ["听了这位科学家的报告", "看了这部纪录片", "读了这本传记", "参观了这个展览", "听完老校长的讲话", "看完这场演出", "听了老人讲的故事", "读完这篇报道"],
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
      ["早睡早起", "每天阅读", "勤俭节约", "按时完成作业", "随手关灯", "坚持写日记", "独立思考", "饭后散步"],
    ],
    bad: "{0}养成了{1}。",
    good: "{0}养成了{1}的习惯。",
    why: B("养成 butuh objek 习惯. Kerangkanya 养成……的习惯; di sini 的习惯 hilang.", "养成 needs the object 习惯. The skeleton is 养成……的习惯; here 的习惯 is missing."),
    okWhy: B("Kerangka 养成……的习惯 lengkap.", "The skeleton 养成……的习惯 is complete."),
  },
  {
    id: "fayang", type: "cc",
    slots: [
      ["在这次比赛中，队员们", "在抢险救灾中，战士们", "面对重重困难，科研人员", "在这次活动中，志愿者们", "在工程建设中，工人们", "在训练中，年轻的运动员们",
        "在这次救援行动中，医护人员", "在这场抗洪斗争中，全体官兵"],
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
      [["小李是我们班", "学生"], ["她是我们公司", "员工"], ["王强是我们队里", "队员"], ["张老师是这所学校", "老师"], ["老刘是这家工厂", "工人"],
        ["小陈是我们部门", "同事"], ["她是我们小组", "成员"], ["李明是我们学校", "学生"]],
      ["最努力", "最认真", "最有经验", "最受欢迎", "最能吃苦", "最热心"],
    ],
    bad: "{0.0}{1}。",
    good: "{0.0}{1}的{0.1}。",
    why: B("Sesudah 是 tidak ada objek: 是……最……的 butuh kata benda di ujung.", "There is no object after 是: 是……最……的 needs a noun at the end."),
    okWhy: B("Kerangka lengkap: 是……的{0.1}.", "The skeleton is complete: 是……的{0.1}."),
  },
  {
    id: "suizhe-shi", type: "cc",
    slots: [
      [["经济的发展", "人们的生活水平有了很大的提高"], ["科学技术的进步", "人与人之间的交流变得越来越方便"], ["年龄的增长", "他对这个问题有了更深的认识"],
        ["网络的普及", "人们获取信息的方式发生了巨大的变化"], ["旅游业的兴起", "这个小山村渐渐热闹了起来"], ["比赛日期的临近", "队员们的训练强度越来越大"],
        ["城市规模的扩大", "交通拥堵的问题越来越突出"], ["天气的转暖", "公园里的游客一天比一天多"], ["生活节奏的加快", "越来越多的人选择在网上购物"],
        ["人口的不断增加", "这座城市的住房越来越紧张"]],
      ["", "的确，", "大家都感觉到，", "可以看到，"],
    ],
    bad: "{1}随着{0.0}，使{0.1}。",
    good: ["{1}随着{0.0}，{0.1}。", "{1}{0.0}使{0.1}。"],
    why: B("随着……使…… menghilangkan subjek. Hapus 使, atau hapus 随着.", "随着……使…… removes the subject. Delete 使, or delete 随着."),
    okWhy: B("Hanya satu dari 随着 dan 使 yang dipakai, jadi subjeknya masih ada.", "Only one of 随着 and 使 is used, so the subject is still there."),
  },
  {
    id: "jingguo-shi", type: "cc",
    slots: [
      ["这次讨论", "反复试验", "一个月的调查", "多次交流", "几年的努力", "这次教训", "半年的实践", "认真的分析"],
      ["大家统一了认识", "我们终于找到了解决问题的办法", "他改变了原来的看法", "我们对这个问题有了更清楚的认识", "他们积累了丰富的经验"],
    ],
    bad: "经过{0}，使{1}。",
    good: ["经过{0}，{1}。", "{0}使{1}。"],
    why: B("经过……使…… menghilangkan subjek. Hapus 经过 atau 使.", "经过……使…… removes the subject. Delete 经过 or 使."),
    okWhy: B("Hanya satu dari 经过 dan 使 yang dipakai, jadi subjeknya masih ada.", "Only one of 经过 and 使 is used, so the subject is still there."),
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
      ["他", "老校长", "那位医生", "爷爷", "王老师", "这位老科学家", "外婆", "那位老教授"],
      ["崇高的品质", "无私奉献的精神", "严谨的工作态度", "乐观的生活态度", "勤俭节约的作风"],
    ],
    bad: "{0}那{1}，至今还经常浮现在我的脑海中。",
    good: "{0}那{1}，至今还深深地影响着我。",
    why: B("Subjek dan predikat tidak cocok: yang 浮现 adalah sesuatu yang bisa dilihat (笑容, 身影), bukan hal abstrak.", "Subject and predicate do not fit: what can 浮现 is something you can see (笑容, 身影), not an abstract thing."),
    okWhy: B("Hal abstrak bisa 影响 seseorang: subjek dan predikat cocok.", "An abstract thing can 影响 a person: subject and predicate fit."),
  },
  {
    id: "fuxian-ok", type: "dp",
    slots: [
      ["他", "老校长", "那位医生", "爷爷", "王老师", "这位老科学家", "外婆", "那位老教授"],
      ["和蔼的笑容", "亲切的面容", "高大的身影", "慈祥的目光", "温和的眼神"],
    ],
    good: "{0}那{1}，至今还经常浮现在我的脑海中。",
    okWhy: B("Sesuatu yang bisa dilihat boleh 浮现在脑海中.", "Something you can see can 浮现在脑海中."),
  },
  {
    id: "dongbin", type: "dp",
    slots: [
      ["新的制度实施以后，这家企业", "经过一年的努力，这家工厂", "采取这些措施以后，公司", "在新经理的带领下，这家公司", "引进新技术以后，这家企业",
        "经过这次改革，这家工厂", "在全体员工的努力下，公司"],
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
  {
    id: "jiaxiang", type: "dp",
    slots: [
      ["他", "我同屋", "王老师", "这位作家", "小李", "新来的同事", "那位导游", "我的汉语老师"],
      ["广东", "四川", "山东", "东北", "上海", "湖南"],
    ],
    bad: "{0}的家乡是{1}人。",
    good: ["{0}是{1}人。", "{0}的家乡在{1}。"],
    why: B("Kerangka: 家乡是……人. Kampung halaman bukan orang. Subjek dan objek tidak cocok.", "Skeleton: 家乡是……人. A home town is not a person. Subject and object do not fit."),
    okWhy: B("Subjek dan sisanya cocok: orang 是……人, kampung halaman 在 suatu tempat.", "Subject and the rest fit: a person 是……人, a home town is 在 a place."),
  },
  {
    id: "zhiyou-jiu", type: "dp",
    slots: [
      [["坚持每天练习", "把口语练好"], ["亲自去试一试", "知道这个办法行不行"], ["大家齐心协力", "按时完成这项任务"], ["掌握了正确的方法", "提高学习效率"],
        ["充分了解市场", "做出正确的决定"], ["打好基础", "学好后面的内容"], ["保持良好的心态", "发挥出自己的真实水平"], ["尊重别人", "得到别人的尊重"]],
      ["", "老师常说，", "事实证明，", "我相信，"],
    ],
    bad: ["{1}只有{0.0}，就能{0.1}。", "{1}只要{0.0}，才能{0.1}。"],
    good: ["{1}只有{0.0}，才能{0.1}。", "{1}只要{0.0}，就能{0.1}。"],
    why: B("Kata penghubung tidak berpasangan: 只有 dengan 才, 只要 dengan 就.", "The linking words do not pair up: 只有 goes with 才, 只要 goes with 就."),
    okWhy: B("Pasangannya benar: 只有……才…… atau 只要……就…….", "The pair is right: 只有……才…… or 只要……就……."),
  },
  {
    id: "wulun-hen", type: "dp",
    slots: [
      [["天气", "冷", "坚持晨跑"], ["工作", "忙", "抽时间陪孩子"], ["任务", "重", "按时完成"], ["路", "远", "每周回家看望父母"],
        ["条件", "艰苦", "没有放弃自己的研究"], ["问题", "复杂", "耐心地一一解答"], ["训练", "辛苦", "咬牙坚持了下来"]],
      ["他", "她", "王医生", "李老师", "小张", "这位老工程师"],
    ],
    bad: "无论{0.0}很{0.1}，{1}都{0.2}。",
    good: ["无论{0.0}多么{0.1}，{1}都{0.2}。", "尽管{0.0}很{0.1}，{1}还是{0.2}。"],
    why: B("无论 butuh kata tanya atau pilihan (多么, 什么, 还是), bukan 很. Untuk fakta pakai 尽管……还是…….", "无论 needs a question word or a choice (多么, 什么, 还是), not 很. For a fact use 尽管……还是……."),
    okWhy: B("无论 dengan 多么, atau 尽管 dengan fakta: pasangannya benar.", "无论 with 多么, or 尽管 with a fact: the pairing is right."),
  },
  {
    id: "bi-hen", type: "dp",
    slots: [
      [["今年冬天", "去年", "冷"], ["这条路", "那条路", "近"], ["这家饭店的菜", "那家的", "便宜"], ["哥哥", "弟弟", "高"], ["这次考试", "上次", "难"],
        ["南方的夏天", "北方", "潮湿"], ["新手机的屏幕", "旧手机的", "大"], ["坐高铁", "坐汽车", "快"], ["这个箱子", "那个", "重"], ["她的房间", "我的", "干净"]],
      ["", "我觉得", "听说", "大家都说"],
    ],
    bad: "{1}{0.0}比{0.1}很{0.2}。",
    good: ["{1}{0.0}比{0.1}{0.2}得多。", "{1}{0.0}比{0.1}更{0.2}。"],
    why: B("Dalam kalimat 比, kata sifat tidak boleh memakai 很. Pakai 更, atau ……得多.", "In a 比 sentence the adjective cannot take 很. Use 更, or ……得多."),
    okWhy: B("Kalimat 比 dengan 更 atau ……得多: benar.", "A 比 sentence with 更 or ……得多 is right."),
  },
  // ------------------------------------------------------------ 语序不当
  {
    id: "budan-same", type: "yx",
    slots: [
      ["他", "小王", "这位老师", "我哥哥", "她", "这家公司的经理", "我们班长", "那位导游"],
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
      ["他", "弟弟", "小明", "我", "她", "小张", "妹妹", "小刚"],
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
  {
    id: "shiliang", type: "yx",
    slots: [
      ["他", "我", "她", "小王", "我们", "哥哥"],
      [["学", "汉语", "三年"], ["看", "电视", "两个小时"], ["坐", "火车", "十个小时"], ["打", "篮球", "一个下午"], ["开", "会", "三个小时"],
        ["写", "作业", "一个晚上"], ["等", "公共汽车", "半个小时"], ["排", "队", "四十分钟"]],
    ],
    bad: "{0}{1.0}了{1.1}{1.2}。",
    good: "{0}{1.0}了{1.2}{1.1}。",
    why: B("Lama waktu ({1.2}) harus di depan objek benda: {1.0}了{1.2}{1.1}.", "The length of time ({1.2}) must come before a thing object: {1.0}了{1.2}{1.1}."),
    okWhy: B("Lama waktu di depan objek benda: urutannya benar.", "The length of time comes before the thing object: the order is right."),
  },
  {
    id: "shiliang-ok", type: "yx",
    slots: [
      ["老张", "弟弟", "那位司机", "李老师"],
      ["门口", "车站", "楼下", "咖啡馆"],
      ["他", "我们", "小王", "她"],
      ["半个小时", "一个多小时", "二十分钟"],
    ],
    good: "{0}在{1}等了{2}{3}。",
    okWhy: B("Objeknya orang ({2}), jadi lama waktu boleh di belakangnya: 等了{2}{3}.", "The object is a person ({2}), so the length of time may follow it: 等了{2}{3}."),
  },
  {
    id: "bei-adverb", type: "yx",
    slots: [
      [["这个问题", "大家", "解决"], ["那本词典", "同学", "借走"], ["他的自行车", "人", "偷走"], ["会议室", "别的部门", "占用"], ["这些资料", "秘书", "整理好"],
        ["门票", "游客们", "买光"], ["蛋糕", "孩子们", "吃完"], ["这个秘密", "他", "发现"], ["那棵老树", "大风", "刮倒"], ["我的想法", "妈妈", "看穿"]],
      ["已经", "早就", "刚刚", "果然"],
    ],
    bad: "{0.0}被{0.1}{1}{0.2}了。",
    good: "{0.0}{1}被{0.1}{0.2}了。",
    why: B("Dalam kalimat 被, keterangan {1} harus di depan 被.", "In a 被 sentence the adverb {1} must come before 被."),
    okWhy: B("{1} di depan 被: urutannya benar.", "{1} comes before 被: the order is right."),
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
      ["他", "小王", "我", "小李", "她", "我弟弟", "我的同桌", "小陈"],
      [["亲眼目睹了事故发生的全过程", "亲眼看到了事故发生的全过程", "目睹 sudah berarti 亲眼看到.", "目睹 already means 亲眼看到."],
        ["忍俊不禁地笑了起来", "忍不住笑了起来", "忍俊不禁 sudah berarti 忍不住笑.", "忍俊不禁 already means 忍不住笑."],
        ["常常回忆起过去的往事", "常常回忆起过去的事情", "往事 sudah berarti 过去的事情.", "往事 already means 过去的事情."],
        ["对目前的现状感到很不满意", "对目前的状况感到很不满意", "现状 sudah berarti 目前的状况.", "现状 already means 目前的状况."],
        ["从小就非常酷爱音乐", "从小就酷爱音乐", "酷爱 sudah berarti 非常喜爱.", "酷爱 already means 非常喜爱."],
        ["每次上课前都会事先预习课文", "每次上课前都会预习课文", "预习 sudah berarti belajar lebih dulu (事先).", "预习 already means studying beforehand (事先)."],
        ["把文章里多余的废话都删掉了", "把文章里的废话都删掉了", "废话 sudah berarti kata-kata yang berlebih (多余的话).", "废话 already means words that are not needed (多余的话)."],
        ["一直想知道这个故事最后的结局", "一直想知道这个故事的结局", "结局 sudah berarti hasil yang paling akhir (最后的结果).", "结局 already means the final outcome (最后的结果)."],
        ["出发以前提前预订了房间", "出发以前预订了房间", "预订 sudah berarti memesan lebih dulu (提前订).", "预订 already means booking ahead (提前订)."],
        ["收到了那家商店免费赠送的礼品", "收到了那家商店赠送的礼品", "赠送 sudah berarti memberi tanpa bayaran (免费送).", "赠送 already means giving for free (免费送)."]],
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
  {
    id: "shifou-ma", type: "zy",
    slots: [
      ["你", "您", "你们", "大家"],
      ["知道这件事", "同意这个方案", "去过那个地方", "听说过这个人", "愿意参加这次活动", "看过这部电影", "收到了我的邮件", "了解这家公司的情况"],
    ],
    bad: "{0}是否{1}吗？",
    good: ["{0}是否{1}？", "{0}{1}吗？"],
    why: B("是否 sudah membuat kalimat tanya, jadi 吗 berlebih. Sisakan satu.", "是否 already makes it a question, so 吗 is one too many. Keep one."),
    okWhy: B("Hanya satu penanda tanya: 是否 atau 吗.", "Only one question marker: 是否 or 吗."),
  },
  // ------------------------------------------------------------ 句式杂糅
  {
    id: "yuanyin", type: "zr",
    slots: [
      [["他这次迟到", "路上堵车"], ["这次试验失败", "准备不足"], ["公司业绩下滑", "市场竞争加剧"], ["球队输掉这场比赛", "队员之间配合不好"],
        ["交通事故频发", "一些司机不遵守交通规则"], ["这批产品不合格", "原材料有问题"], ["他考试没通过", "平时不够努力"], ["这条河受到污染", "附近的工厂随意排放废水"],
        ["这家餐厅生意不好", "菜的味道太一般"], ["他这次比赛失利", "赛前准备不够充分"], ["这座桥被冲垮", "连日的暴雨"], ["他最近经常失眠", "工作压力太大"]],
    ],
    bad: ["{0.0}的原因，是因为{0.1}。", "{0.0}的原因，是由于{0.1}造成的。", "{0.0}的原因，是{0.1}造成的。"],
    good: ["{0.0}的原因，是{0.1}。", "{0.0}，是因为{0.1}。", "{0.0}，是{0.1}造成的。"],
    why: B("Dua pola tercampur: ……的原因是…… dan ……是因为…… (atau 是……造成的). Pilih salah satu.", "Two patterns are mixed: ……的原因是…… and ……是因为…… (or 是……造成的). Keep one."),
    okWhy: B("Hanya satu pola yang dipakai.", "Only one pattern is used."),
  },
  {
    id: "zuozhe", type: "zr",
    slots: [
      ["这部小说", "这本传记", "这首诗", "这篇报道", "这个剧本", "这本畅销书", "这本教材"],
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
      ["这个", "环境保护", "子女教育", "资金分配", "人员安排", "产品定价", "住房", "交通安全"],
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
      ["越来越多的年轻人选择在网上购物", "这座城市的空气质量有了明显改善", "该地区的游客人数比去年增长了两成", "经常运动的人睡眠质量更好", "多数消费者更看重产品的质量",
        "近八成的受访者每天使用手机超过三个小时"],
    ],
    bad: "根据{0}显示，{1}。",
    good: ["根据{0}，{1}。", "{0}显示，{1}。"],
    why: B("Dua pola tercampur: 根据…… dan ……显示. Pilih salah satu.", "Two patterns are mixed: 根据…… and ……显示. Keep one."),
    okWhy: B("Hanya satu pola yang dipakai.", "Only one pattern is used."),
  },
  {
    id: "shenshou-suo", type: "zr",
    slots: [
      ["这本书", "这部电影", "这首歌", "这款手机", "这家餐厅的菜", "他的作品", "这位歌手的歌", "这种小吃"],
      ["年轻人", "人们", "广大群众", "很多外国朋友", "中小学生"],
    ],
    bad: "{0}深受{1}所喜爱。",
    good: ["{0}深受{1}的喜爱。", "{0}为{1}所喜爱。"],
    why: B("Dua pola tercampur: 深受……的喜爱 dan 为……所喜爱. Pilih salah satu.", "Two patterns are mixed: 深受……的喜爱 and 为……所喜爱. Keep one."),
    okWhy: B("Hanya satu pola yang dipakai.", "Only one pattern is used."),
  },
  {
    id: "mudi-weile", type: "zr",
    slots: [
      [["学校举办这次活动", "提高同学们的环保意识"], ["公司开展这次培训", "提高员工的业务水平"], ["政府修建这座公园", "丰富市民的业余生活"],
        ["我们进行这次调查", "了解消费者的真实想法"], ["老师布置这项作业", "培养学生的动手能力"], ["他们成立这个小组", "帮助有困难的同学"],
        ["博物馆延长开放时间", "方便更多的市民参观"], ["他每天早起", "抓紧时间读书"], ["工厂引进这套设备", "减少对环境的污染"],
        ["社区开办这个学习班", "帮助老年人学会使用手机"]],
      ["", "其实，", "很明显，", "据介绍，"],
    ],
    bad: "{1}{0.0}的目的，是为了{0.1}。",
    good: ["{1}{0.0}的目的，是{0.1}。", "{1}{0.0}，是为了{0.1}。"],
    why: B("Dua pola tercampur: ……的目的是…… dan ……是为了……. Pilih salah satu.", "Two patterns are mixed: ……的目的是…… and ……是为了……. Keep one."),
    okWhy: B("Hanya satu pola yang dipakai.", "Only one pattern is used."),
  },
  {
    id: "zhisuoyi-yuangu", type: "zr",
    slots: [
      ["他", "小王", "我同屋", "她", "老张", "小李"],
      [["没来上课", "生病了"], ["迟到", "路上堵车"], ["没有参加比赛", "受伤了"], ["提前离开", "家里有急事"], ["这么累", "最近工作太忙"], ["没有通过考试", "准备得不充分"]],
    ],
    bad: "{0}之所以{1.0}，是因为{1.1}的缘故。",
    good: ["{0}之所以{1.0}，是因为{1.1}。", "{0}{1.0}，是{1.1}的缘故。"],
    why: B("Dua pola tercampur: 是因为…… dan 是……的缘故. Pilih salah satu.", "Two patterns are mixed: 是因为…… and 是……的缘故. Keep one."),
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
      ["这家超市出售", "他买了", "桌子上摆着", "妈妈从市场带回了", "冰箱里放着", "这家商店主要经营", "这家网店主要销售", "货架上整齐地摆放着"],
      [["苹果、香蕉、水果和蔬菜", "苹果、香蕉等水果和蔬菜", "水果"], ["牛肉、羊肉、肉类和海鲜", "牛肉、羊肉等肉类和海鲜", "肉类"],
        ["白菜、萝卜、蔬菜和水果", "白菜、萝卜等蔬菜和水果", "蔬菜"], ["牛奶、果汁、饮料和零食", "牛奶、果汁等饮料和零食", "饮料"],
        ["面包、蛋糕、点心和饮料", "面包、蛋糕等点心和饮料", "点心"], ["红茶、绿茶、茶叶和咖啡", "红茶、绿茶等茶叶和咖啡", "茶叶"]],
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
        ["服用这种药物期间", "饮酒"], ["参观博物馆时", "用手触摸展品"], ["游泳时", "独自到深水区去"], ["与客户交谈时", "随意打断对方"],
        ["做实验的时候", "违反操作规程"], ["面试的时候", "夸大自己的能力"]],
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
      ["京剧", "中国书法", "这部纪录片", "这门课", "太极拳", "这个话题", "中国功夫"],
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
        ["新产品的测试已经", "结束了", "全部"], ["他的看法和我的", "相同", "完全"],
        ["这个问题已经", "解决了", "彻底"], ["这座大桥已经", "建成了", "全部"], ["会议的准备工作已经", "就绪了", "全部"]],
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
      [["这部作品", "一部优秀的小说"], ["他", "一位出色的管理者"], ["这次改革", "一次成功的尝试"], ["这座建筑", "这座城市的象征"], ["她", "队里最努力的运动员"], ["这项发明", "一个重要的突破"],
        ["这场演出", "一次难得的艺术享受"], ["他的建议", "一个很好的解决办法"], ["这条铁路", "当地经济发展的重要保障"], ["这本词典", "学习汉语的好帮手"],
        ["这次合作", "一个良好的开端"], ["小陈", "我们班最用功的学生"]],
      ["谁也不能否认", "我们不能否认", "没有人能否认"],
    ],
    bad: "{1}{0.0}不是{0.1}。",
    good: "{1}{0.0}是{0.1}。",
    why: B("Tiga negatif: tidak bisa + 否认 + 不是. Artinya menjadi kebalikan dari yang dimaksud.", "Three negatives: cannot + 否认 + 不是. The meaning becomes the opposite of what is intended."),
    okWhy: B("Dua negatif (tidak bisa + 否认) = positif: maknanya sesuai.", "Two negatives (cannot + 否认) make a positive: the meaning is as intended."),
  },
  {
    id: "dayue-zhengzheng", type: "lj",
    slots: [
      [["他写这篇文章", "花了", "三个小时"], ["我们从学校走到车站", "用了", "四十分钟"], ["她在门口", "等了", "两个小时"], ["工人们修这条路", "用了", "三个月"],
        ["他学开车", "花了", "两个月"], ["这场比赛", "进行了", "三个小时"], ["这次会议", "开了", "四个小时"], ["我们在山上", "住了", "五天"],
        ["这场雨", "下了", "一个星期"], ["他们搬家", "用了", "两天"], ["爷爷在这家工厂", "工作了", "三十年"], ["这部电影", "拍了", "两年"]],
      [["大约", "整整"], ["差不多", "足足"], ["大概", "正好"]],
    ],
    bad: "{0.0}{1.0}{0.1}{1.1}{0.2}。",
    good: ["{0.0}{1.0}{0.1}{0.2}。", "{0.0}{0.1}{1.1}{0.2}。"],
    why: B("{1.0} (kira-kira) dan {1.1} (tepat, penuh) bertentangan. Pilih salah satu.", "{1.0} (about) and {1.1} (exactly, in full) contradict each other. Keep one."),
    okWhy: B("Hanya satu yang dipakai: kira-kira, atau tepat.", "Only one is used: about, or exactly."),
  },
  {
    id: "haohuai", type: "lj",
    slots: [
      [["产品质量", "生产管理是否严格", "生产管理严格"], ["学习成绩", "学习方法是否正确", "学习方法正确"], ["身体", "生活习惯是否健康", "生活习惯健康"],
        ["服务质量", "员工是否认真负责", "员工认真负责"], ["睡眠质量", "作息是否规律", "作息规律"], ["庄稼收成", "田间管理是否到位", "田间管理到位"],
        ["一篇文章", "内容是否充实", "内容充实"], ["一堂课效果", "老师准备得是否充分", "老师准备得充分"]],
      ["", "专家认为，", "实践证明，", "不少人认为，", "应该看到，"],
    ],
    bad: "{1}{0.0}的好坏，取决于{0.2}。",
    good: "{1}{0.0}的好坏，取决于{0.1}。",
    why: B("好坏 punya dua sisi, tetapi paruh kedua hanya satu sisi. Tambahkan 是否.", "好坏 is two-sided, but the second half is one-sided. Add 是否."),
    okWhy: B("Dua sisi dengan dua sisi: 好坏 dan 是否.", "Two-sided with two-sided: 好坏 and 是否."),
  },
];

// ---------- word choice: near-synonyms and collocations (Reading part 2 practice) ----------
// One set = four words that are easy to mix up. Each word: [word, when to use it, sentences where only this word fits].
// A question shows one sentence with one blank and the four words of its set. (The exam asks 3-5 blanks at once.)
const GEN_WORD_SETS = [
  { id: "gai", words: [
    ["改善", B("改善 + 条件 / 环境 / 关系 / 待遇: membuat keadaan menjadi lebih baik.", "改善 + 条件 / 环境 / 关系 / 待遇: to make a situation better."),
      ["新建的公园大大____了周边居民的生活环境。", "经过多次会谈，两国关系有所____。", "公司决定提高工资，____员工的待遇。"]],
    ["改进", B("改进 + 方法 / 技术 / 工作: memperbaiki cara kerja supaya lebih maju.", "改进 + 方法 / 技术 / 工作: to improve a method or technique."),
      ["这款手机在上一代的基础上做了多项技术____。", "他虚心听取意见，不断____自己的工作方法。", "科研人员对这项技术进行了多次____，效率提高了一倍。"]],
    ["改正", B("改正 + 错误 / 缺点: membetulkan yang salah.", "改正 + 错误 / 缺点: to correct what is wrong."),
      ["发现错误就要及时____。", "老师让他把作文里的错别字都____过来。", "他认识到了自己的缺点，并下决心____。"]],
    ["改编", B("改编: mengolah sebuah karya menjadi bentuk lain (novel menjadi film).", "改编: to adapt a work into another form (a novel into a film)."),
      ["这部电影是根据同名小说____的。", "他把这个民间故事____成了一出话剧。", "这首老歌经过重新____，很受年轻人欢迎。"]],
  ] },
  { id: "tigao", words: [
    ["提高", B("提高 + 水平 / 效率 / 质量: menaikkan tingkat atau mutu.", "提高 + 水平 / 效率 / 质量: to raise a level or a quality."),
      ["多读多写可以有效地____写作水平。", "新设备的使用大大____了工作效率。", "这所学校一直把____教学质量放在第一位。"]],
    ["增加", B("增加 + jumlah (人数 / 时间 / 数量): menambah banyaknya.", "增加 + an amount (人数 / 时间 / 数量): to make the number bigger."),
      ["今年公司又____了两百名新员工。", "随着游客数量的____，景区的管理压力越来越大。", "医生建议老人适当____户外活动的时间。"]],
    ["扩大", B("扩大 + 规模 / 范围 / 影响: memperluas ukuran atau jangkauan.", "扩大 + 规模 / 范围 / 影响: to widen a scale, range or influence."),
      ["这家企业计划明年____生产规模。", "学校决定____招生范围，面向全国招生。", "为了____产品在国外的影响，公司参加了多个国际展览。"]],
    ["加快", B("加快 + 步伐 / 脚步 / 进度: mempercepat.", "加快 + 步伐 / 脚步 / 进度: to speed something up."),
      ["这座城市正在____现代化建设的步伐。", "听到后面有人叫他，他反而____了脚步。", "为了按时完工，工人们____了施工进度。"]],
  ] },
  { id: "fa", words: [
    ["发挥", B("发挥 + 作用 / 特长 / 水平: mengeluarkan kemampuan yang ada.", "发挥 + 作用 / 特长 / 水平: to bring an ability or role into play."),
      ["这次比赛他____得不太好，只得了第五名。", "在这个项目中，每个人都充分____了自己的特长。", "互联网在信息传播中____着越来越重要的作用。"]],
    ["发扬", B("发扬 + 精神 / 传统 / 作风: meneruskan dan mengembangkan hal yang baik.", "发扬 + 精神 / 传统 / 作风: to carry on a good spirit or tradition."),
      ["我们要继承和____勤俭节约的优良传统。", "队员们____团结协作的精神，最终赢得了比赛。", "希望大家____不怕吃苦的作风，按时完成任务。"]],
    ["发表", B("发表 + 文章 / 论文 / 看法: menerbitkan atau menyampaikan pendapat.", "发表 + 文章 / 论文 / 看法: to publish, or to state an opinion."),
      ["他在国际期刊上____了多篇论文。", "会上，代表们纷纷____了自己的看法。", "这位作家十八岁就开始____作品。"]],
    ["发明", B("发明: menciptakan sesuatu yang belum pernah ada.", "发明: to invent something that did not exist before."),
      ["爱迪生一生____了一千多种东西。", "造纸术是中国古代的四大____之一。", "电话的____大大方便了人与人之间的联系。"]],
  ] },
  { id: "jiang", words: [
    ["降低", B("降低 + 成本 / 价格 / 血压: menurunkan tingkat atau angka.", "降低 + 成本 / 价格 / 血压: to bring a level or figure down."),
      ["采用新技术以后，产品的成本____了一半。", "为了吸引顾客，商家纷纷____价格。", "医生建议他少吃盐，这样有助于____血压。"]],
    ["减轻", B("减轻 + 负担: membuat beban menjadi lebih ringan.", "减轻 + 负担: to make a burden lighter."),
      ["学校采取了多种措施，____学生的课业负担。", "这项新政策大大____了农民的负担。", "为了____父母的经济负担，他利用假期打工。"]],
    ["缩短", B("缩短 + 时间 / 距离 / 工期: membuat lebih pendek.", "缩短 + 时间 / 距离 / 工期: to make a time or distance shorter."),
      ["高铁开通以后，两地之间的旅行时间____了一半。", "视频通话____了人与人之间的距离。", "为了赶在雨季前完工，工程队决定____工期。"]],
    ["缓和", B("缓和 + 气氛 / 矛盾 / 语气: membuat suasana tegang menjadi lebih tenang.", "缓和 + 气氛 / 矛盾 / 语气: to ease a tense mood or conflict."),
      ["他讲了一个笑话，想____一下紧张的气氛。", "经过调解，双方的矛盾有所____。", "听了这番话，她的语气渐渐____下来。"]],
  ] },
  { id: "bao", words: [
    ["保持", B("保持 + 距离 / 安静 / 心态: menjaga supaya keadaan tetap sama.", "保持 + 距离 / 安静 / 心态: to keep a state as it is."),
      ["开车时一定要与前车____安全距离。", "不管遇到什么困难，她都____着乐观的心态。", "图书馆里请____安静。"]],
    ["保护", B("保护 + 环境 / 眼睛 / 动物: melindungi supaya tidak rusak atau terluka.", "保护 + 环境 / 眼睛 / 动物: to protect from harm."),
      ["____环境是每个公民的责任。", "这种眼镜可以____眼睛不受强光的伤害。", "国家通过立法来____野生动物。"]],
    ["保留", B("保留 + 座位 / 意见: menyimpan, tidak membuang atau tidak mengubah.", "保留 + 座位 / 意见: to keep back, not give up or throw away."),
      ["这个座位我给你____着，你快点儿来。", "对于这个决定，我____自己的意见。", "那些老照片他一张也没扔，全都____了下来。"]],
    ["保证", B("保证: berjanji pasti, atau jaminan.", "保证: to promise for sure, or a guarantee."),
      ["我____明天一定按时到。", "充足的睡眠是身体健康的重要____。", "厂家____产品在一年内免费维修。"]],
  ] },
  { id: "yan", words: [
    ["严格", B("严格 + 要求 / 训练 / 遵守: ketat menurut aturan atau standar.", "严格 + 要求 / 训练 / 遵守: strict about rules or standards."),
      ["这家工厂对产品质量的要求非常____。", "运动员每天都要进行____的训练。", "所有员工都必须____遵守公司的规定。"]],
    ["严肃", B("严肃: serius, tidak bercanda (表情 / 气氛).", "严肃: serious, not joking (表情 / 气氛)."),
      ["老师的表情突然变得很____，教室里一下子安静了下来。", "会场的气氛非常____，没有一个人说话。", "他板着脸，样子十分____。"]],
    ["严重", B("严重 + 损失 / 病情 / 问题: parah (hal buruk).", "严重 + 损失 / 病情 / 问题: grave, for bad things."),
      ["这次洪水给当地造成了____的损失。", "他的病情比医生预想的还要____。", "这个城市的交通拥堵问题越来越____。"]],
    ["严谨", B("严谨: teliti dan cermat (治学 / 结构 / 做事).", "严谨: rigorous and careful (治学 / 结构 / 做事)."),
      ["这位教授治学____，从不轻易下结论。", "这篇论文结构____，逻辑清楚。", "德国人做事____，这一点在全世界都很有名。"]],
  ] },
  { id: "jing", words: [
    ["经验", B("经验: pengetahuan atau keterampilan yang didapat dari praktik.", "经验: knowledge or skill gained from practice."),
      ["他在这方面有丰富的____。", "这次失败让我们吸取了宝贵的____教训。", "老工人把自己多年积累的____毫无保留地教给了年轻人。"]],
    ["经历", B("经历: hal yang pernah dialami sendiri.", "经历: something you have lived through."),
      ["改革开放以来，这座城市____了巨大的变化。", "这位老人一生____了许多磨难。", "那次旅行是我一生中最难忘的____。"]],
    ["经过", B("经过: melewati (tempat, waktu), atau jalannya suatu kejadian.", "经过: to pass through (a place, a time), or how an event went."),
      ["____半年的努力，他终于通过了考试。", "这趟列车____南京、上海，最后到达杭州。", "请你把事情的____详细地说一遍。"]],
    ["经营", B("经营: menjalankan usaha.", "经营: to run a business."),
      ["这家小店主要____日用百货。", "由于____不善，那家公司去年倒闭了。", "夫妻俩共同____着一家小饭馆。"]],
  ] },
  { id: "shi", words: [
    ["适合", B("适合 + objek (kata kerja): cocok untuk seseorang atau sesuatu.", "适合 + object (a verb): to suit someone or something."),
      ["这种气候很____种植茶叶。", "这本书内容简单，____初学者阅读。", "他性格外向，很____做销售工作。"]],
    ["合适", B("合适 (kata sifat, tanpa objek): pas.", "合适 (adjective, no object): just right."),
      ["这件衣服你穿正____，不大也不小。", "这双鞋的大小正____。", "找了半天，也没有找到一个大小____的箱子。"]],
    ["适应", B("适应 + 环境 / 生活 / 变化: menyesuaikan diri.", "适应 + 环境 / 生活 / 变化: to get used to, to adapt."),
      ["来中国半年了，他已经完全____了这里的生活。", "企业必须不断创新，才能____市场的变化。", "刚到高原的人往往需要几天时间来____。"]],
    ["适当", B("适当 (地) + kata kerja: secukupnya, dalam takaran yang pas.", "适当 (地) + verb: in a suitable amount."),
      ["工作之余应该____地放松一下。", "医生建议他每天____运动，但不要太累。", "老年人____喝一点儿茶对身体有好处。"]],
  ] },
  { id: "yin", words: [
    ["引起", B("引起 + 误会 / 重视 / 火灾: menimbulkan.", "引起 + 误会 / 重视 / 火灾: to give rise to."),
      ["他的话____了大家的误会。", "这个问题应该____我们的高度重视。", "一个小小的火星____了一场大火。"]],
    ["引导", B("引导: menuntun, mengarahkan orang.", "引导: to guide, to lead a person."),
      ["老师应该____学生独立思考。", "在服务员的____下，客人们来到了二楼的餐厅。", "家长要正确____孩子使用网络。"]],
    ["吸引", B("吸引 + 游客 / 路人 / 人: menarik perhatian orang.", "吸引 + 游客 / 路人 / 人: to attract people."),
      ["这座古镇每年____着上百万游客。", "商店门口的表演____了不少路人停下来观看。", "这本小说的情节非常____人。"]],
    ["引进", B("引进 + 技术 / 设备 / 品种: mendatangkan dari luar.", "引进 + 技术 / 设备 / 品种: to bring in from outside."),
      ["这家工厂从国外____了一条先进的生产线。", "公司计划____国外的先进技术和管理经验。", "这种水果是上个世纪从南美洲____的。"]],
  ] },
  { id: "jie", words: [
    ["了解", B("了解: mengetahui keadaan, mencari tahu.", "了解: to know the facts, to find out."),
      ["去一个国家旅游之前，最好先____一下当地的风俗习惯。", "据我____，他下个月就要出国了。", "记者来到现场____事故发生的经过。"]],
    ["理解", B("理解: memahami makna atau alasan.", "理解: to understand a meaning or a reason."),
      ["这篇文章太难了，我____不了作者的意思。", "听了老师的讲解，我才真正____了这句话的含义。", "学习语法不能死记硬背，要在____的基础上记忆。"]],
    ["谅解", B("谅解: memaklumi dan memaafkan.", "谅解: to understand and forgive."),
      ["他已经认错了，你就____他这一次吧。", "双方经过协商，最终达成了____。", "给大家带来了不便，敬请____。"]],
    ["误解", B("误解: salah paham.", "误解: to misunderstand, a misunderstanding."),
      ["我说这句话没有别的意思，请不要____。", "两个人把话说清楚以后，____就消除了。", "由于文化背景不同，交流时难免会产生____。"]],
  ] },
  { id: "biao", words: [
    ["表现", B("表现: cara seseorang bertindak, penampilannya.", "表现: how someone behaves or performs."),
      ["他在这次比赛中的____非常出色。", "这孩子在学校____很好，老师经常表扬他。", "面试时他____得很紧张，回答问题断断续续。"]],
    ["表达", B("表达 + 意思 / 心情 / 感情: mengungkapkan dengan kata-kata.", "表达 + 意思 / 心情 / 感情: to put into words."),
      ["他的汉语口语____能力很强。", "我激动得不知道该怎么____自己的心情。", "这句话的意思____得不够清楚。"]],
    ["表示", B("表示 + 同意 / 禁止: menyatakan sikap atau arti; juga 'menyatakan bahwa'.", "表示 + 同意 / 禁止: to show an attitude or a meaning; also 'to state that'."),
      ["在交通信号中，红灯____禁止通行。", "他点了点头，____同意。", "公司负责人____，将尽快解决这个问题。"]],
    ["表明", B("事实 / 结果 / 迹象 + 表明: menunjukkan dengan jelas.", "事实 / 结果 / 迹象 + 表明: to show clearly, to prove."),
      ["大量事实____，吸烟对健康有害。", "调查结果____，多数人支持这项政策。", "种种迹象____，他早就知道这件事了。"]],
  ] },
  { id: "xu", words: [
    ["需要", B("需要: memerlukan (kata kerja).", "需要: to need (verb)."),
      ["学好一门语言____很长的时间。", "这件事还____进一步研究。", "有什么____帮忙的，尽管告诉我。"]],
    ["需求", B("需求 (kata benda): permintaan pasar.", "需求 (noun): demand, as in a market."),
      ["随着生活水平的提高，人们对旅游的____越来越大。", "这种产品在市场上的____量很大。", "目前，市场对这类人才的____十分旺盛。"]],
    ["必要", B("必要: perlu; 没有必要, 有必要, 必要条件.", "必要: necessary; 没有必要, 有必要, 必要条件."),
      ["为这点儿小事生气，完全没有____。", "出门前做好充分的准备是很有____的。", "水和空气是人类生存的____条件。"]],
    ["必然", B("必然: pasti terjadi, tidak bisa dihindari.", "必然: bound to happen, inevitable."),
      ["骄傲自满____导致失败。", "不努力，失败就是____的结果。", "科技的进步____会改变人们的生活方式。"]],
  ] },
  { id: "er", words: [
    ["然而", B("然而: tetapi (di awal klausa).", "然而: however (at the start of a clause)."),
      ["他试了很多次，____都没有成功。", "大家都以为他会生气，____他只是笑了笑。", "这个办法听起来不错，____实行起来却很困难。"]],
    ["从而", B("从而: sehingga, dengan begitu (hasil dari tindakan sebelumnya).", "从而: thereby (the result of the action before)."),
      ["公司改进了生产技术，____大大降低了成本。", "他每天坚持锻炼，____增强了体质。", "多与人交流可以开阔眼界，____提高自己的认识水平。"]],
    ["反而", B("反而: malah, berlawanan dengan yang diharapkan (sering 不但没……反而……).", "反而: on the contrary, against what was expected (often 不但没……反而……)."),
      ["吃了这种药，他的病不但没好，____更重了。", "雨不但没有停，____越下越大。", "他帮了倒忙，事情____变得更复杂了。"]],
    ["否则", B("否则: kalau tidak.", "否则: otherwise."),
      ["你最好现在就出发，____会赶不上火车。", "幸亏带了伞，____我们都得淋湿。", "做事要有计划，____很容易手忙脚乱。"]],
  ] },
  { id: "lian", words: [
    ["既然", B("既然……就……: karena memang sudah begitu.", "既然……就……: since it is already so."),
      ["____你已经决定了，我就不多说了。", "____大家都同意，那就这么办吧。", "____来了，就多住几天吧。"]],
    ["即使", B("即使……也……: sekalipun (pengandaian).", "即使……也……: even if (a supposition)."),
      ["____明天下雨，比赛也照常进行。", "____再忙，他也要抽时间陪孩子。", "____你不说，我也知道是怎么回事。"]],
    ["只有", B("只有……才……: hanya kalau.", "只有……才……: only if."),
      ["____亲自试一试，才能知道这个办法行不行。", "____坚持到底，才能取得最后的胜利。", "____了解了对方的想法，才能找到合作的基础。"]],
    ["无论", B("无论 + kata tanya / pilihan……都……: apa pun, bagaimana pun.", "无论 + question word / choice……都……: no matter what."),
      ["____遇到什么困难，他都不会放弃。", "____刮风还是下雨，他每天都坚持跑步。", "____你去不去，我都要去。"]],
  ] },
  { id: "zhen", words: [
    ["珍惜", B("珍惜 + 时间 / 机会 / 生活: menghargai dan tidak menyia-nyiakan.", "珍惜 + 时间 / 机会 / 生活: to value and not waste."),
      ["我们应该____现在的幸福生活。", "时间过得很快，一定要好好____。", "这次机会来之不易，你要好好____。"]],
    ["珍贵", B("珍贵 (kata sifat): berharga dan langka.", "珍贵 (adjective): precious and rare."),
      ["博物馆里收藏着许多____的文物。", "这张老照片对我来说非常____。", "大熊猫是中国特有的____动物。"]],
    ["爱护", B("爱护 + 公物 / 花草 / 弟妹: menyayangi dan menjaga.", "爱护 + 公物 / 花草 / 弟妹: to care for and look after."),
      ["____公共财物是每个人的责任。", "哥哥从小就很____弟弟妹妹。", "请大家____花草树木，不要随意踩踏草坪。"]],
    ["可惜", B("可惜: sayang sekali.", "可惜: what a pity."),
      ["这么好的机会你没抓住，太____了。", "这件衣服还很新，扔了怪____的。", "他很有才华，____身体一直不太好。"]],
  ] },
  { id: "tui", words: [
    ["鼓励", B("鼓励 + orang + melakukan sesuatu: menyemangati.", "鼓励 + person + to do something: to encourage."),
      ["老师____我们大胆地说出自己的想法。", "在父母的____下，他重新参加了考试。", "政府出台了新政策，____大学生自主创业。"]],
    ["促进", B("促进 + 交流 / 发展 / 循环: mendorong supaya maju.", "促进 + 交流 / 发展 / 循环: to help something move forward."),
      ["适当运动可以____血液循环。", "这次访问____了两国之间的文化交流。", "旅游业的发展____了当地经济的增长。"]],
    ["推广", B("推广 + 技术 / 经验 / 普通话: menyebarluaskan pemakaiannya.", "推广 + 技术 / 经验 / 普通话: to spread the use of something."),
      ["这种新的种植技术已经在全国____。", "国家大力____普通话。", "这个城市的垃圾分类经验值得向全国____。"]],
    ["推荐", B("推荐: merekomendasikan.", "推荐: to recommend."),
      ["老师给我们____了几本适合课外阅读的书。", "这家饭馆的烤鸭很有名，我向你强烈____。", "服务员向我们____了店里的几道特色菜。"]],
  ] },
  { id: "chong", words: [
    ["充分", B("充分 (地) + 利用 / 发挥 / 体现: sepenuhnya.", "充分 (地) + 利用 / 发挥 / 体现: fully."),
      ["要____利用课余时间多读些书。", "这次活动____体现了同学们的团结精神。", "我们要____发挥每个人的积极性。"]],
    ["充足", B("充足: cukup banyak (阳光 / 资金 / 睡眠).", "充足: plentiful (阳光 / 资金 / 睡眠)."),
      ["这个房间朝南，阳光很____。", "只要资金____，这个项目年底就能完成。", "考试前一定要保证____的睡眠。"]],
    ["充满", B("充满 + 信心 / 活力 / 笑声: penuh dengan.", "充满 + 信心 / 活力 / 笑声: to be full of."),
      ["他对未来____信心。", "教室里____了欢乐的笑声。", "年轻人总是____活力。"]],
    ["充实", B("充实: berisi, hidup terasa penuh arti.", "充实: rich in content, a full life."),
      ["退休以后，他每天读书、画画，生活过得很____。", "假期里他参加了很多社会活动，过得非常____。", "这篇文章内容____，语言生动。"]],
  ] },
  { id: "cy1", words: [
    ["一丝不苟", B("一丝不苟: sangat teliti, tidak asal-asalan.", "一丝不苟: meticulous, never careless."),
      ["他工作认真，对每一个细节都____。", "老师傅做起活儿来____，从不马虎。", "她____地把数据检查了一遍，确认没有错误才交上去。"]],
    ["兴高采烈", B("兴高采烈: sangat gembira dan bersemangat.", "兴高采烈: in high spirits."),
      ["听说要去动物园，孩子们____地跳了起来。", "比赛赢了，队员们____地回到了学校。", "大家____地谈论着假期的旅行计划。"]],
    ["半途而废", B("半途而废: berhenti di tengah jalan.", "半途而废: to give up halfway."),
      ["学习外语贵在坚持，千万不能____。", "他做事总是____，所以什么都没学会。", "既然已经开始了，就不要____。"]],
    ["迫不及待", B("迫不及待: tidak sabar menunggu.", "迫不及待: too impatient to wait."),
      ["一拿到新书，他就____地翻看起来。", "还没等妈妈说完，他就____地打开了礼物。", "一下飞机，她就____地给家里打了电话。"]],
  ] },
  { id: "cy2", words: [
    ["无微不至", B("无微不至: perhatian sampai hal terkecil.", "无微不至: caring down to the smallest detail."),
      ["住院期间，护士对他的照顾____。", "在妈妈____的关怀下，他的身体很快恢复了。", "老师对学生们的关心可以说是____。"]],
    ["无动于衷", B("无动于衷: sama sekali tidak tergerak.", "无动于衷: completely unmoved."),
      ["看到别人有困难，我们不能____。", "不管大家怎么劝，他都____。", "面对观众的热烈掌声，他却显得____。"]],
    ["无能为力", B("无能为力: tidak berdaya, tidak bisa berbuat apa-apa.", "无能为力: powerless to help."),
      ["对于这种病，目前的医学还____。", "我很想帮你，可是这件事我实在____。", "医生们尽了最大的努力，可还是____。"]],
    ["无所事事", B("无所事事: menganggur, tidak mengerjakan apa-apa.", "无所事事: idle, with nothing to do."),
      ["他失业以后整天____，在家里看电视。", "年轻人不应该____地浪费时间。", "退休后他不愿意____，就报名上了老年大学。"]],
  ] },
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

// ---------- word choice items ----------
function genWordSet(id) {
  return GEN_WORD_SETS.find((set) => set.id === id) || null;
}

// How many different word-choice questions there are.
function genWordCount() {
  return GEN_WORD_SETS.reduce((sum, set) => sum + set.words.reduce((count, word) => count + word[2].length, 0), 0);
}

// spec = { w: set id, u: which use }. Gives a one-blank question with the four words of the set, or null.
function genWordItem(spec) {
  const set = genWordSet(spec.w);
  if (!set) {
    return null;
  }
  const all = set.words.flatMap((word, index) => word[2].map((sentence) => ({ index, sentence })));
  const pick = all[(genOffset(set, false, all.length) + spec.u * genStride(all.length)) % all.length];
  const order = shuffle([0, 1, 2, 3], seededRng(genOffset(set, false, 9973) * 131 + spec.u));
  const notes = [pick.index].concat(order.filter((index) => index !== pick.index)).map((index) => set.words[index][1]);
  return {
    k: "mc",
    stem: pick.sentence,
    opts: order.map((index) => set.words[index][0]),
    a: order.indexOf(pick.index),
    why: B(notes.map((note) => note.id).join(" "), notes.map((note) => note.en).join(" ")),
  };
}

// Hands out the next word-choice spec: one lap goes through every set once, lap n uses question n of each set.
function genWordNext(counters) {
  const at = Math.max(0, Math.floor(Number(counters.word) || 0));
  counters.word = at + 1;
  const lap = Math.floor(at / GEN_WORD_SETS.length);
  const set = shuffle(GEN_WORD_SETS, seededRng(5521 + lap))[at % GEN_WORD_SETS.length];
  return { w: set.id, u: lap };
}

function genItem(spec) {
  return !spec ? null : spec.w ? genWordItem(spec) : spec.q ? genChoiceItem(spec) : genJudgeItem(spec);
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
// kind "word": n one-blank word-choice questions.
function genRoundSpecs(kind, n, counters) {
  if (kind === "word") {
    return Array.from({ length: n }, () => genWordNext(counters));
  }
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
  return { patterns: GEN_FLAW_PATTERNS.filter((pattern) => pattern.bad).length, bad, ok, all: bad + ok, wordSets: GEN_WORD_SETS.length, words: genWordCount() };
}
