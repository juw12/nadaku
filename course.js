/* Nadaku HSK 6 strategy course: lessons and drills for the reading and writing parts that cost the most points
   (语病, 选词填空, 选句填空, long passages, 缩写) plus listening strategy and a hand-off to the timed mock.
   Original practice items written for this app; UI text in Indonesian and English, items in Chinese.
   Rendered by course_ui.js. */
"use strict";

const B = (id, en) => ({ id, en });

// The six classic 语病 types.
const COURSE_FLAW_TYPES = {
  cc: { zh: "成分残缺", label: B("bagian kalimat hilang", "missing part") },
  dp: { zh: "搭配不当", label: B("pasangan kata tidak cocok", "bad collocation") },
  yx: { zh: "语序不当", label: B("urutan salah", "wrong order") },
  zy: { zh: "成分赘余", label: B("kata berlebih", "redundancy") },
  zr: { zh: "句式杂糅", label: B("dua pola tercampur", "mixed patterns") },
  lj: { zh: "不合逻辑", label: B("tidak logis", "illogical") },
};

const ASK_FLAW = "选出有语病的一项。";

const PASSAGE_PRACTICE = "人们常说“熟能生巧”，但心理学研究发现，单纯的重复并不一定带来进步。许多人开车十几年，技术却停留在拿到驾照后一两年的水平；不少业余棋手下了上万盘棋，棋力也未见长进。原因在于，当一项技能达到“够用”的程度后，人便会进入自动化状态，不再有意识地去纠正错误。真正能提高水平的是所谓“刻意练习”：它要求练习者走出舒适区，针对自己的薄弱环节设定明确的目标，并且及时获得反馈。这种练习往往并不愉快，甚至令人沮丧，这也正是多数人半途而废的原因。";

const PASSAGE_CATFISH = [
  "挪威人喜欢吃沙丁鱼，尤其是活的。市场上活沙丁鱼的价格比死鱼高出好几倍，所以渔民们总是想方设法让鱼活着回到港口。然而，沙丁鱼生性不爱动，在返航的途中常常因为缺氧而大量死亡。",
  "奇怪的是，有一位老船长每次带回来的沙丁鱼几乎都是活的。他一直严守着这个秘密，直到他去世以后，人们才在他的鱼槽里发现了一条鲶鱼。",
  "原来，鲶鱼是一种以鱼为食的动物。它进入鱼槽后四处游动，沙丁鱼见了十分紧张，只好不停地游来游去躲避它。这样一来，水面不断被搅动，水中的氧气变得充足，沙丁鱼自然就活了下来。",
  "后来，人们把这种现象称为“鲶鱼效应”，并把它用到了企业管理中：适当引入外来的竞争者，可以让整个团队重新充满活力。",
].join("\n");

const COURSE = {
  id: "hsk6",
  lessons: [
    // ------------------------------------------------------------------ 0
    {
      id: "l0",
      zh: "摸底测试",
      title: B("Tes awal", "Starting test"),
      goal: B("Ukur titik awalmu: 12 soal membaca dan satu ringkasan pendek.", "Find your starting point: 12 reading questions and one short summary."),
      notes: [
        { p: B("Kerjakan tanpa kamus, sekitar 15 menit. Tes ini tidak mencakup menyimak, jadi hasilnya hanya gambaran kasar untuk membaca dan menulis.", "Work without a dictionary, about 15 minutes. It leaves out listening, so the result is only a rough picture of reading and writing.") },
        { p: B("Bagian yang paling banyak salah menunjukkan pelajaran mana yang perlu kamu dahulukan.", "The part where you miss the most tells you which lesson to take first.") },
      ],
      drills: [
        {
          id: "l0.d1",
          title: B("12 soal membaca + ringkasan", "12 reading questions + summary"),
          items: [
            { k: "mc", ask: ASK_FLAW, opts: ["通过这次培训，使我对项目管理有了更深的认识。", "他不但会说汉语，而且说得相当地道。", "随着科技的发展，人们的生活方式发生了巨大变化。", "这本书的内容十分丰富，值得一读。"], a: 0,
              why: B("“通过……使我……” membuat kalimat tanpa subjek. Hapus 通过 atau 使.", "“通过……使我……” leaves the sentence without a subject. Delete 通过 or 使.") },
            { k: "mc", ask: ASK_FLAW, opts: ["这家公司的产品质量一直很稳定。", "尽管天气恶劣，比赛仍然如期举行。", "能否坚持锻炼，是保持身体健康的关键。", "他把那份报告仔细地检查了一遍。"], a: 2,
              why: B("能否 (dua sisi) dipasangkan dengan satu sisi saja. Hapus 能否.", "能否 (two-sided) is paired with a one-sided result. Delete 能否.") },
            { k: "mc", ask: ASK_FLAW, opts: ["经过反复试验，他们终于找到了解决问题的办法。", "这次会议讨论并听取了各部门的工作汇报。", "与其抱怨环境，不如改变自己。", "他的话虽然不多，却句句说到了点子上。"], a: 1,
              why: B("Urutan tidak logis: laporan didengar dulu, baru dibahas. Seharusnya 听取并讨论.", "Illogical order: you hear a report before discussing it. It should be 听取并讨论.") },
            { k: "mc", ask: ASK_FLAW, opts: ["只有不断学习，才能跟上时代的步伐。", "这部电影之所以受欢迎，是因为它贴近现实生活。", "博物馆里陈列着许多珍贵的出土文物。", "参加这次展览的企业大约有三百家左右。"], a: 3,
              why: B("大约 dan 左右 sama-sama menyatakan perkiraan. Pakai salah satu.", "大约 and 左右 both mark an estimate. Keep one.") },
            { k: "mc", stem: "这项政策的出台，在很大程度上____了中小企业的资金压力。", opts: ["削弱", "缓和", "缓解", "压缩"], a: 2,
              why: B("Pasangan tetapnya 缓解压力. 缓和 dipakai untuk suasana atau konflik.", "The fixed pairing is 缓解压力. 缓和 goes with atmosphere or conflict.") },
            { k: "mc", stem: "他做事一向____，从不敷衍了事。", opts: ["一举两得", "一丝不苟", "一目了然", "一如既往"], a: 1,
              why: B("一丝不苟: sangat teliti, kebalikan dari 敷衍了事.", "一丝不苟: meticulous, the opposite of 敷衍了事.") },
            { k: "mc", stem: "面对突如其来的变故，她表现得异常____，没有丝毫慌乱。", opts: ["稳定", "肯定", "固定", "镇定"], a: 3,
              why: B("镇定 = tenang menghadapi keadaan darurat. 稳定 dipakai untuk keadaan atau harga.", "镇定 = calm in an emergency. 稳定 describes a situation or prices.") },
            { k: "mc", stem: "这座古城历史____，至今仍____着明清时期的建筑风貌。", opts: ["悠久 / 保留", "长久 / 保守", "永久 / 保持", "漫长 / 保管"], a: 0,
              why: B("历史悠久 adalah pasangan tetap; 保留风貌 = mempertahankan wujud aslinya.", "历史悠久 is a fixed pairing; 保留风貌 = keep the original look.") },
            { k: "mc", stem: "这篇报道____，把事件的来龙去脉交代得清清楚楚。", opts: ["津津有味", "滔滔不绝", "条理分明", "兴高采烈"], a: 2,
              why: B("条理分明 = tersusun runtut, cocok dengan 交代得清清楚楚.", "条理分明 = well organised, which fits 交代得清清楚楚.") },
            { k: "mc", passage: PASSAGE_PRACTICE, ask: "许多老司机技术没有提高，是因为：", opts: ["练习时间不够", "进入自动化状态，不再主动纠错", "缺乏天赋", "道路状况太复杂"], a: 1,
              why: B("Lihat kalimat 原因在于……: masuk keadaan otomatis dan tidak lagi memperbaiki kesalahan.", "See the sentence 原因在于……: they go automatic and stop correcting mistakes.") },
            { k: "mc", passage: PASSAGE_PRACTICE, ask: "关于“刻意练习”，下列哪项正确？", opts: ["过程轻松愉快", "只需要大量重复", "需要针对弱点并及时获得反馈", "只适合专业人士"], a: 2,
              why: B("Teks menyebut 针对薄弱环节 dan 及时获得反馈.", "The text names 针对薄弱环节 and 及时获得反馈.") },
            { k: "mc", passage: PASSAGE_PRACTICE, ask: "最适合做上文标题的是：", opts: ["熟一定能生巧吗？", "如何考取驾照", "下棋的乐趣", "舒适区的好处"], a: 0,
              why: B("Seluruh teks mempertanyakan 熟能生巧; mengemudi dan catur hanya contoh.", "The whole text questions 熟能生巧; driving and chess are only examples.") },
            {
              k: "summary", readSec: 120, min: 60, max: 80,
              story: [PASSAGE_PRACTICE],
              points: [
                { label: B("Pengulangan saja belum tentu membawa kemajuan", "Repetition alone may not bring progress"), need: [["重复", "重複"]] },
                { label: B("Setelah cukup mahir, orang masuk keadaan otomatis dan berhenti memperbaiki kesalahan", "Once good enough, people go automatic and stop correcting mistakes"), need: [["自动化", "自動化", "纠正", "糾正", "纠错", "糾錯"]] },
                { label: B("Yang menaikkan kemampuan adalah 刻意练习", "What raises the level is 刻意练习"), need: [["刻意练习", "刻意練習"]] },
                { label: B("Keluar dari zona nyaman", "Leave the comfort zone"), need: [["舒适区", "舒適區", "舒适圈", "舒適圈"]] },
                { label: B("Sasaran yang jelas pada titik lemah", "Clear goals aimed at weak points"), need: [["弱点", "弱點", "薄弱", "目标", "目標"]] },
                { label: B("Umpan balik segera", "Prompt feedback"), need: [["反馈", "反饋", "回馈", "回饋"]] },
                { label: B("Latihannya tidak menyenangkan, jadi banyak orang berhenti di tengah jalan", "It is unpleasant, so most people give up halfway"), need: [["半途而废", "半途而廢", "放弃", "放棄", "不愉快", "沮丧", "沮喪"]] },
              ],
              model: { title: "熟一定能生巧吗？", text: "单纯重复未必带来进步。技能够用后，人会进入自动化状态，不再纠错。有效的是“刻意练习”：走出舒适区，针对弱点定目标并及时获得反馈。但它并不愉快，多数人半途而废。" },
              why: B("Tulis hanya isi teks. Jangan menambah pendapat atau kesimpulan sendiri.", "Write only what the text says. Add no opinion or conclusion of your own."),
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 1
    {
      id: "l1",
      zh: "语病（一）",
      title: B("Enam jenis kalimat salah", "The six sentence faults"),
      goal: B("Kenali enam jenis 语病 yang muncul di Membaca bagian 1.", "Recognise the six 语病 types that appear in Reading part 1."),
      notes: [
        { p: B("Hampir semua kalimat salah di bagian 1 termasuk salah satu dari enam jenis ini.", "Almost every faulty sentence in part 1 is one of these six types.") },
        {
          table: {
            head: [B("Jenis", "Type"), B("Contoh salah", "Faulty example"), B("Perbaikan", "Fix")],
            rows: [
              ["成分残缺", "在老师的帮助下，使我的成绩提高了。", B("Hapus 使, sehingga 我的成绩 menjadi subjek.", "Delete 使 so that 我的成绩 becomes the subject.")],
              ["搭配不当", "秋天的北京是一个美丽的季节。", B("北京的秋天是一个美丽的季节。(北京 bukan 季节.)", "北京的秋天是一个美丽的季节。(北京 is not a 季节.)")],
              ["语序不当", "他不但学习好，而且他弟弟学习也好。", B("不但他学习好，而且…… Subjek berbeda: 不但 di depan subjek pertama.", "不但他学习好，而且…… With different subjects, 不但 goes before the first subject.")],
              ["成分赘余", "这样做的目的是为了提高效率。", B("Pakai 目的是 atau 是为了, jangan keduanya.", "Use 目的是 or 是为了, not both.")],
              ["句式杂糅", "这次事故的原因是由于司机疲劳驾驶造成的。", B("原因是司机疲劳驾驶, atau 是由司机疲劳驾驶造成的.", "原因是司机疲劳驾驶, or 是由司机疲劳驾驶造成的.")],
              ["不合逻辑", "能否坚持锻炼，是身体健康的关键。", B("坚持锻炼是身体健康的关键。能否 dua sisi tidak cocok dengan hasil satu sisi.", "坚持锻炼是身体健康的关键。A two-sided 能否 cannot pair with a one-sided result.")],
            ],
          },
        },
        { h: B("Kata pemicu yang dipindai lebih dulu", "Trigger words to scan for first") },
        {
          ul: [
            B("通过 / 经过 / 由于 / 在……下 diikuti 使: periksa apakah subjek hilang.", "通过 / 经过 / 由于 / 在……下 followed by 使: check for a missing subject."),
            B("能否 / 是否 / 好坏 / 高低: periksa apakah kedua paruh sama-sama dua sisi.", "能否 / 是否 / 好坏 / 高低: check that both halves are two-sided."),
            B("大约 / 左右 / 多 / 以上 / 超过: periksa perkiraan ganda.", "大约 / 左右 / 多 / 以上 / 超过: check for a doubled estimate."),
            B("防止 / 避免 / 禁止 / 切忌 diikuti 不: negasi ganda membalik makna.", "防止 / 避免 / 禁止 / 切忌 followed by 不: a double negative reverses the meaning."),
            B("原因 / 由于 / 因为 / 造成 / 目的 / 为了: periksa pola tercampur.", "原因 / 由于 / 因为 / 造成 / 目的 / 为了: check for mixed patterns."),
            B("Dua kata kerja disambung 并 / 和: periksa urutan dan kecocokan dengan objek.", "Two verbs joined by 并 / 和: check the order and that each verb fits the object."),
          ],
        },
      ],
      drills: [
        {
          id: "l1.d1",
          title: B("Benar atau salah: 8 kalimat", "Right or wrong: 8 sentences"),
          items: [
            { k: "judge", zh: "由于他平时坚持锻炼，使他的身体素质越来越好。", ok: false, type: "cc", fix: "由于他平时坚持锻炼，他的身体素质越来越好。",
              why: B("由于……使…… menghilangkan subjek. Hapus 使.", "由于……使…… removes the subject. Delete 使.") },
            { k: "judge", zh: "是否具有创新精神，是一个企业能否持续发展的重要因素。", ok: true,
              why: B("是否 berpasangan dengan 能否: dua sisi dengan dua sisi, jadi benar.", "是否 pairs with 能否: two-sided with two-sided, so it is correct.") },
            { k: "judge", zh: "为了避免今后不再出现类似的错误，公司制定了新的审核流程。", ok: false, type: "lj", fix: "为了避免今后再出现类似的错误，公司制定了新的审核流程。",
              why: B("避免不再出现 berarti ingin kesalahan terus terjadi. Hapus 不.", "避免不再出现 means wanting the errors to continue. Delete 不.") },
            { k: "judge", zh: "这个问题的产生，主要原因是由于管理不善造成的。", ok: false, type: "zr", fix: "这个问题的产生，主要原因是管理不善。",
              why: B("Campuran 原因是…… dan 是由……造成的. Menghapus 由于 saja belum cukup.", "A mix of 原因是…… and 是由……造成的. Deleting only 由于 is not enough.") },
            { k: "judge", zh: "经过三年的努力，这家工厂的产量增加了一倍。", ok: true,
              why: B("经过 tanpa 使: subjek 产量 tetap ada.", "经过 without 使: the subject 产量 is still there.") },
            { k: "judge", zh: "他那认真负责的工作态度，是值得我们学习的榜样。", ok: false, type: "dp", fix: "他那认真负责的工作态度值得我们学习。",
              why: B("Kerangkanya 态度是榜样; sikap tidak bisa menjadi 榜样.", "The skeleton is 态度是榜样; an attitude cannot be a 榜样.") },
            { k: "judge", zh: "博物馆展出了两千多年前新出土的青铜器。", ok: false, type: "yx", fix: "博物馆展出了新出土的两千多年前的青铜器。",
              why: B("Seolah-olah perunggu itu digali dua ribu tahun lalu. 新出土的 harus di depan.", "It reads as if the bronzes were dug up two thousand years ago. 新出土的 must come first.") },
            { k: "judge", zh: "这家餐厅的日营业额最高曾达到五万多元以上。", ok: false, type: "zy", fix: "这家餐厅的日营业额最高曾达到五万多元。",
              why: B("多 dan 以上 sama-sama perkiraan. Pakai salah satu.", "多 and 以上 are both estimates. Keep one.") },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 2
    {
      id: "l2",
      zh: "语病（二）",
      title: B("Pindai dalam tiga langkah", "A three-step scan"),
      goal: B("Temukan kalimat salah dalam 40 detik per soal.", "Find the faulty sentence in 40 seconds per question."),
      notes: [
        { h: B("Langkah 1: ambil kerangkanya (缩句)", "Step 1: strip to the skeleton (缩句)") },
        { p: B("Buang semua keterangan, sisakan subjek, kata kerja dan objek. Lalu tanya: apakah tiga kata itu masuk akal bersama? 他那认真负责的工作态度，是值得我们学习的榜样 menjadi 态度是榜样, dan itu salah.", "Remove every modifier and keep subject, verb and object. Then ask whether those three words make sense together. 他那认真负责的工作态度，是值得我们学习的榜样 becomes 态度是榜样, which is wrong.") },
        { h: B("Langkah 2: hitung sisinya", "Step 2: count the sides") },
        {
          ul: [
            B("Dua sisi dengan dua sisi, benar: 能否成功，取决于是否努力。", "Two-sided with two-sided, correct: 能否成功，取决于是否努力。"),
            B("Dua sisi dengan satu sisi, salah: 能否坚持锻炼，是健康的关键。", "Two-sided with one-sided, wrong: 能否坚持锻炼，是健康的关键。"),
            B("Satu sisi dengan dua sisi, juga salah: 成绩的提高，取决于是否努力。", "One-sided with two-sided, also wrong: 成绩的提高，取决于是否努力。"),
          ],
        },
        { h: B("Langkah 3: satu perkiraan per angka", "Step 3: one estimate per number") },
        { p: B("Lingkari setiap angka, lalu lihat kiri dan kanannya. Hanya satu dari 大约 / 约 / 近 / 至少 / 超过 / 左右 / 上下 / 多 / 以上 yang boleh menempel. 至少……以上, 近……左右 dan 多……以上 semuanya salah.", "Circle every number, then look left and right. Only one of 大约 / 约 / 近 / 至少 / 超过 / 左右 / 上下 / 多 / 以上 may attach to it. 至少……以上, 近……左右 and 多……以上 are all wrong.") },
        { p: B("Kalau ragu, percayai kerangka kalimat, bukan kata-kata kecilnya. Kalau satu soal sudah lewat satu menit, tebak dan lanjut.", "When unsure, trust the skeleton rather than the small words. If one question has taken a minute, guess and move on.") },
      ],
      drills: [
        {
          id: "l2.d1",
          title: B("Benar atau salah: 7 kalimat", "Right or wrong: 7 sentences"),
          items: [
            { k: "judge", zh: "一个人能否取得成就，取决于他是否付出了足够的努力。", ok: true,
              why: B("能否 dengan 是否: dua sisi dengan dua sisi.", "能否 with 是否: two-sided with two-sided.") },
            { k: "judge", zh: "学习成绩的提高，取决于学生自身是否努力。", ok: false, type: "lj", fix: "学习成绩能否提高，取决于学生自身是否努力。",
              why: B("Paruh pertama satu sisi, paruh kedua dua sisi.", "The first half is one-sided, the second two-sided.") },
            { k: "judge", zh: "他的建议，对改进公司的管理水平起到了重要作用。", ok: false, type: "dp", fix: "他的建议，对提高公司的管理水平起到了重要作用。",
              why: B("改进 tidak berpasangan dengan 水平. Pakai 提高管理水平 atau 改进管理方法.", "改进 does not take 水平. Use 提高管理水平 or 改进管理方法.") },
            { k: "judge", zh: "《红楼梦》的作者是清代作家曹雪芹写的。", ok: false, type: "zr", fix: "《红楼梦》的作者是清代作家曹雪芹。",
              why: B("Campuran 作者是曹雪芹 dan 是曹雪芹写的. 作者 dan 作家 sendiri tidak bermasalah.", "A mix of 作者是曹雪芹 and 是曹雪芹写的. 作者 and 作家 are not the problem.") },
            { k: "judge", zh: "参加这次马拉松比赛的选手至少有两万人以上。", ok: false, type: "zy", fix: "参加这次马拉松比赛的选手至少有两万人。",
              why: B("至少 dan 以上 sama-sama perkiraan untuk angka yang sama.", "至少 and 以上 both estimate the same number.") },
            { k: "judge", zh: "这部纪录片真实地记录了当地居民近三十年来的生活变迁。", ok: true,
              why: B("近三十年 hanya punya satu kata perkiraan.", "近三十年 carries only one estimate word.") },
            { k: "judge", zh: "我们的生活水平正随着经济的发展而日益丰富。", ok: false, type: "dp", fix: "我们的生活水平正随着经济的发展而日益提高。",
              why: B("Kerangkanya 水平丰富; 水平 hanya bisa 高 atau 提高. 随着……而…… sendiri benar.", "The skeleton is 水平丰富; a 水平 can only be 高 or 提高. 随着……而…… itself is fine.") },
          ],
        },
        {
          id: "l2.d2",
          title: B("Format ujian: pilih kalimat yang salah", "Exam format: pick the faulty sentence"),
          items: [
            { k: "mc", ask: ASK_FLAW, opts: ["这种新型材料不仅强度高，而且重量轻。", "据统计，去年来华旅游的外国游客超过了三千万人次以上。", "他从小就对天文学产生了浓厚的兴趣。", "只要方法得当，再难的问题也能解决。"], a: 1,
              why: B("超过 dan 以上 menempel pada angka yang sama.", "超过 and 以上 attach to the same number.") },
            { k: "mc", ask: ASK_FLAW, opts: ["这篇文章语言流畅，结构严谨，给人留下了深刻的印象。", "在激烈的市场竞争中，企业必须不断创新。", "他的家乡是一个风景优美、气候宜人的地方。", "一个人是否拥有健康的心态，是获得幸福生活的前提。"], a: 3,
              why: B("是否 dua sisi, tetapi 是……的前提 hanya satu sisi.", "是否 is two-sided, but 是……的前提 is one-sided.") },
            { k: "mc", ask: ASK_FLAW, opts: ["通过这次实地考察，我们对当地的情况有了全面的了解。", "这家医院引进了一批先进的医疗设备。", "春天的西湖，是一年中最美的季节。", "无论遇到什么困难，他都没有放弃过。"], a: 2,
              why: B("Kerangkanya 西湖是季节. Seharusnya 西湖的春天. Kalimat A benar: 通过 tanpa 使 masih punya subjek 我们.", "The skeleton is 西湖是季节. It should be 西湖的春天. Sentence A is correct: 通过 without 使 still has the subject 我们.") },
            { k: "mc", ask: ASK_FLAW, opts: ["为了防止此类事故不再发生，有关部门加强了安全检查。", "他之所以能取得今天的成就，是因为多年来始终坚持不懈。", "这次比赛不仅锻炼了队员们的能力，也增进了彼此的友谊。", "那位老教授讲课深入浅出，很受学生欢迎。"], a: 0,
              why: B("防止……不再发生 membalik makna. Hapus 不.", "防止……不再发生 reverses the meaning. Delete 不.") },
          ],
        },
        {
          id: "l2.d3",
          title: B("Ronde tambahan: format ujian", "Extra round: exam format"),
          items: [
            { k: "mc", ask: ASK_FLAW, opts: ["在同事们的热情帮助下，使他很快适应了新的工作环境。", "这座桥的设计既美观又实用。", "她每天坚持阅读半个小时。", "这个结论是经过大量实验得出的。"], a: 0,
              why: B("在……下，使…… menghilangkan subjek. Hapus 使.", "在……下，使…… removes the subject. Delete 使.") },
            { k: "mc", ask: ASK_FLAW, opts: ["这次展览吸引了大批观众前来参观。", "他的演讲内容充实，语言生动。", "这篇小说的作者是一位年轻的女作家写的。", "天气预报说明天有大雨。"], a: 2,
              why: B("Campuran 作者是…… dan 是……写的. Hapus 写的.", "A mix of 作者是…… and 是……写的. Delete 写的.") },
            { k: "mc", ask: ASK_FLAW, opts: ["只有尊重别人，才能得到别人的尊重。", "这家工厂去年的产值比前年增加了百分之二十。", "他把自己的想法详细地告诉了大家。", "我们应该认真研究并及时发现工作中存在的问题。"], a: 3,
              why: B("Masalah ditemukan dulu, baru diteliti. Seharusnya 及时发现并认真研究.", "A problem is found first and studied afterwards. It should be 及时发现并认真研究.") },
            { k: "mc", ask: ASK_FLAW, opts: ["这部电视剧播出以后，受到了观众的普遍欢迎。", "产品质量的好坏，是企业赢得市场的保证。", "他虽然年纪不大，但做事非常稳重。", "图书馆里的书都按照类别摆放得整整齐齐。"], a: 1,
              why: B("好坏 dua sisi, tetapi 赢得市场的保证 satu sisi. Seharusnya 产品质量好.", "好坏 is two-sided, but 赢得市场的保证 is one-sided. It should be 产品质量好.") },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 3
    {
      id: "l3",
      zh: "选词填空",
      title: B("Mengisi kata: sinonim dan pasangan kata", "Word choice: near-synonyms and collocations"),
      goal: B("Selesaikan soal 3-5 rumpang dengan menyingkirkan pilihan dari rumpang yang paling kamu yakini.", "Solve 3-5 blank questions by eliminating from the blank you are surest about."),
      notes: [
        { p: B("Setiap soal adalah teks pendek dengan 3-5 rumpang, dan setiap pilihan mengisi semuanya. Kamu tidak perlu tahu semua kata.", "Each question is a short text with 3-5 blanks, and each option fills all of them. You never need to know every word.") },
        { p: B("Cari satu rumpang yang kamu yakini, coret semua pilihan yang gagal di situ. Biasanya tersisa dua pilihan, dan satu rumpang lagi menentukan. Sebelum memilih, uji setiap rumpang dari pilihan itu: satu kata salah menggugurkan seluruh pilihan.", "Find the one blank you are sure about and cross out every option that fails there. Usually two options remain and one more blank settles it. Before committing, test every blank of that option: one wrong word kills the whole option.") },
        {
          table: {
            head: [B("Uji", "Test"), B("Contoh", "Examples")],
            rows: [
              [B("Pasangan kata", "Collocation"), "缓解压力 / 缓和气氛；提高水平 / 改进方法 / 改善条件；发挥作用 / 发扬传统"],
              [B("Nada positif atau negatif", "Positive or negative tone"), "成果 (+) / 结果 (0) / 后果 (−)；果断 (+) / 武断 (−)"],
              [B("Objeknya", "The object"), "损坏设备 / 损害健康 / 伤害感情 / 破坏环境；爱护公物 / 爱戴领导"],
              [B("Logika penghubung", "Linking logic"), "反而 / 然而 / 从而 / 进而"],
            ],
          },
        },
        {
          table: {
            head: [B("Penghubung", "Connector"), B("Arti", "Meaning"), B("Contoh", "Example")],
            rows: [
              ["反而", B("malah, berlawanan dengan dugaan", "the opposite of what was expected"), "雨不但没停，反而越下越大。"],
              ["然而", B("namun", "but"), "他很努力，然而成绩并不理想。"],
              ["从而", B("sehingga", "thereby"), "公司改进了技术，从而降低了成本。"],
              ["进而", B("lalu, langkah berikutnya", "then, a further step"), "先了解问题，进而找出解决办法。"],
            ],
          },
        },
      ],
      drills: [
        {
          id: "l3.d1",
          title: B("Latihan 1: 4 soal", "Drill 1: 4 questions"),
          items: [
            { k: "mc", stem: "这家百年老店之所以能在激烈的竞争中____下来，靠的是____的品质和良好的____。", opts: ["生活 / 可信 / 名誉", "存在 / 可观 / 荣誉", "生存 / 可靠 / 信誉", "保存 / 可行 / 声誉"], a: 2,
              why: B("生存下来 untuk bertahan dalam persaingan; 可靠的品质; toko punya 信誉.", "生存下来 for surviving competition; 可靠的品质; a shop has 信誉.") },
            { k: "mc", stem: "过度使用电子产品不仅会____视力，还可能____睡眠质量，因此专家____家长控制孩子的使用时间。", opts: ["损坏 / 干扰 / 提议", "损害 / 影响 / 建议", "破坏 / 妨碍 / 主张", "伤害 / 打扰 / 倡议"], a: 1,
              why: B("损坏 untuk benda; penglihatan memakai 损害. 影响睡眠质量 adalah pasangan biasa. 提议 dipakai dalam rapat; menasihati orang memakai 建议.", "损坏 is for objects; eyesight takes 损害. 影响睡眠质量 is the normal pairing. 提议 is a motion in a meeting; advising someone is 建议.") },
            { k: "mc", stem: "他为人谦虚，即使取得了____的成绩，也从不____，____更加努力地工作。", opts: ["优秀 / 自言自语 / 然而", "优良 / 自力更生 / 从而", "优越 / 自相矛盾 / 进而", "优异 / 骄傲自满 / 反而"], a: 3,
              why: B("自言自语 = berbicara sendiri. Kalimat ini butuh 反而: tidak sombong, malah bekerja lebih keras.", "自言自语 = talking to oneself. The sentence needs 反而: not arrogant, and on the contrary working harder.") },
            { k: "mc", stem: "由于管理人员的疏忽，这次事故造成了严重的____，公司领导对此深感____，并表示将____追究相关人员的责任。", opts: ["后果 / 痛心 / 严肃", "结果 / 伤心 / 严格", "成果 / 灰心 / 严厉", "效果 / 担心 / 严密"], a: 0,
              why: B("Akibat buruk adalah 后果. 深感痛心 dan 严肃追究责任 adalah pasangan tetap.", "A bad outcome is 后果. 深感痛心 and 严肃追究责任 are fixed pairings.") },
          ],
        },
        {
          id: "l3.d2",
          title: B("Latihan 2: 4 soal", "Drill 2: 4 questions"),
          items: [
            { k: "mc", stem: "这种药不但没有减轻他的症状，____使病情更加____了，医生只好____治疗方案。", opts: ["反而 / 严重 / 调整", "然而 / 严肃 / 调节", "从而 / 严厉 / 调动", "进而 / 严格 / 调查"], a: 0,
              why: B("不但没有……反而…… adalah pola tetap. 病情严重; 调整方案.", "不但没有……反而…… is a fixed pattern. 病情严重; 调整方案.") },
            { k: "mc", stem: "长期熬夜会严重____身体健康，____人的记忆力下降，所以我们应该____良好的作息习惯。", opts: ["损坏 / 引导 / 培养", "破坏 / 指导 / 形成", "伤害 / 领导 / 造成", "损害 / 导致 / 养成"], a: 3,
              why: B("损害健康; 导致 untuk akibat buruk; 养成习惯.", "损害健康; 导致 for a bad result; 养成习惯.") },
            { k: "mc", stem: "这位志愿者对老人的照顾____，老人们都非常____，把她当成自己的亲人。", opts: ["无动于衷 / 感动", "无微不至 / 感激", "无能为力 / 感慨", "无理取闹 / 感染"], a: 1,
              why: B("无微不至 = perhatian sampai hal terkecil. 无动于衷 = tidak tergerak sama sekali.", "无微不至 = caring down to the smallest detail. 无动于衷 = completely unmoved.") },
            { k: "mc", stem: "经过多年的研究，他们终于取得了重大____，这一发现____了医学界的广泛关注，也为治疗该疾病提供了新的____。", opts: ["后果 / 引发 / 道路", "结果 / 吸引 / 思想", "成果 / 引起 / 思路", "效果 / 引导 / 出路"], a: 2,
              why: B("取得成果; 引起关注; 提供新的思路.", "取得成果; 引起关注; 提供新的思路.") },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 4
    {
      id: "l4",
      zh: "阅读速度",
      title: B("Kecepatan membaca", "Reading speed"),
      goal: B("50 soal dalam 50 menit: atur waktu, lalu latih 选句填空 dan teks panjang.", "50 questions in 50 minutes: budget the time, then practise 选句填空 and long passages."),
      notes: [
        { p: B("Kebanyakan orang kehilangan nilai di Membaca karena waktu, bukan karena tidak paham. Isi lembar jawaban sambil mengerjakan.", "Most people lose reading points to the clock rather than to comprehension. Fill in the answer sheet as you go.") },
        {
          table: {
            head: [B("Bagian", "Part"), B("Soal", "Questions"), B("Waktu", "Time")],
            rows: [
              ["语病", "10", B("8 menit", "8 min")],
              ["选词填空", "10", B("8 menit", "8 min")],
              ["选句填空", "10", B("9 menit", "9 min")],
              [B("Teks panjang", "Long passages"), "20", B("25 menit", "25 min")],
            ],
          },
        },
        { h: B("选句填空: lima rumpang, lima kalimat", "选句填空: five blanks, five sentences") },
        {
          ol: [
            B("Baca pilihan dulu dan tandai kata isyaratnya: 可是, 只是, 原来, 就, atau kata ganti.", "Read the options first and mark each one's signal word: 可是, 只是, 原来, 就 or a pronoun."),
            B("Di setiap rumpang, baca kata tepat sebelum dan sesudahnya. 如果 sebelum rumpang butuh 就; 这才明白 biasanya diikuti 原来.", "At each blank, read the words just before and after. A 如果 before the blank needs a 就; 这才明白 is usually followed by 原来."),
            B("Isi yang pasti dulu, sisanya dengan eliminasi. Kalau dua pilihan cocok di satu rumpang, uji keduanya di rumpang lain.", "Fill the sure ones first, then finish by elimination. If two options fit one blank, test both in the other blank."),
          ],
        },
        { h: B("Teks panjang", "Long passages") },
        {
          ol: [
            B("Baca soal sebelum teks dan garisbawahi kata kunci: nama, angka, istilah dalam tanda kutip.", "Read the questions before the text and underline keywords: names, numbers, quoted terms."),
            B("Urutan soal mengikuti urutan teks. Temukan kata kuncinya, baca kalimat itu dan satu kalimat di kiri-kanannya.", "Questions follow the order of the text. Find the keyword and read that sentence plus one on either side."),
            B("Jawaban benar biasanya memakai kata lain dari teks. Pilihan yang menyalin teks dengan satu kata diubah biasanya jebakan.", "The correct option usually paraphrases the text. An option that copies it with one word changed is usually the trap."),
            B("Soal judul dan gagasan utama dikerjakan terakhir, dari paragraf pertama dan terakhir.", "Leave title and main-idea questions for last and answer them from the first and last paragraphs."),
          ],
        },
      ],
      drills: [
        {
          id: "l4.d1",
          title: B("选句填空: sang ahli tembikar", "选句填空: the master potter"),
          items: [
            {
              k: "insert",
              passage: "有一位年轻人去拜访一位著名的陶艺大师，希望学到制陶的秘诀。大师没有多说，(1)。年轻人很不理解，但还是照做了。三个月过去了，他揉泥的手法越来越熟练，(2)。他忍不住问大师：“我什么时候才能开始做真正的陶器？”大师笑了笑，拿起他揉好的一块泥，轻轻一掰，(3)。“你看，”大师说，“泥里如果有气泡，(4)。揉泥看似简单，却是一切的基础。”年轻人这才明白，(5)。",
              opts: ["可是大师始终没有教他别的东西", "只是让他每天在院子里揉泥", "泥块的断面细密均匀，没有一个气泡", "原来最不起眼的基本功，才是真正的秘诀", "烧出来的陶器就一定会开裂"],
              a: [1, 0, 2, 4, 3],
              why: B("(3) 掰 berarti membelah dengan tangan, jadi yang menyusul adalah isi belahannya (断面). (2) kalimat berikutnya 他忍不住问 butuh alasan ia tidak sabar. (4) 如果 butuh 就. (5) 这才明白 diikuti 原来.", "(3) 掰 means to break apart by hand, so what follows is what he sees inside (断面). (2) the next sentence 他忍不住问 needs the reason he lost patience. (4) 如果 needs 就. (5) 这才明白 is followed by 原来."),
            },
            { k: "mc", ask: "这个故事主要想告诉我们：", opts: ["名师才能教出好学生", "基本功是成功的基础", "制作陶器的过程非常复杂", "年轻人做事缺乏耐心"], a: 1,
              why: B("Kalimat terakhir: 最不起眼的基本功，才是真正的秘诀.", "The last sentence: 最不起眼的基本功，才是真正的秘诀.") },
          ],
        },
        {
          id: "l4.d2",
          title: B("Teks panjang: 鲶鱼效应", "Long passage: 鲶鱼效应"),
          items: [
            { k: "mc", passage: PASSAGE_CATFISH, ask: "渔民为什么想让沙丁鱼活着回到港口？", opts: ["活鱼更容易保存", "活鱼的价格高得多", "死鱼不能食用", "港口有这样的规定"], a: 1,
              why: B("Paragraf 1: 活沙丁鱼的价格比死鱼高出好几倍.", "Paragraph 1: 活沙丁鱼的价格比死鱼高出好几倍.") },
            { k: "mc", passage: PASSAGE_CATFISH, ask: "沙丁鱼在返航途中大量死亡，主要是因为：", opts: ["水温太低", "路途太远", "不爱动，导致缺氧", "被鲶鱼吃掉了"], a: 2,
              why: B("Paragraf 1: 生性不爱动……因为缺氧而大量死亡.", "Paragraph 1: 生性不爱动……因为缺氧而大量死亡.") },
            { k: "mc", passage: PASSAGE_CATFISH, ask: "老船长的秘密是什么？", opts: ["他的船速度更快", "他每次捕的鱼比较少", "他经常给鱼槽换水", "他在鱼槽里放了一条鲶鱼"], a: 3,
              why: B("Paragraf 2: 在他的鱼槽里发现了一条鲶鱼.", "Paragraph 2: 在他的鱼槽里发现了一条鲶鱼.") },
            { k: "mc", passage: PASSAGE_CATFISH, ask: "“鲶鱼效应”用在企业管理中，指的是：", opts: ["引入竞争能激发团队活力", "应当减少员工数量", "管理者要严守秘密", "企业应当避免竞争"], a: 0,
              why: B("Paragraf terakhir: 适当引入外来的竞争者，可以让整个团队重新充满活力.", "Last paragraph: 适当引入外来的竞争者，可以让整个团队重新充满活力.") },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 5
    {
      id: "l5",
      zh: "缩写（一）",
      title: B("Meringkas: apa yang disimpan", "Summary: what to keep"),
      goal: B("Ingat enam unsur cerita dan titik baliknya, lalu tulis ulang dengan kalimat pendek.", "Remember the six story elements and the turning point, then rewrite in short sentences."),
      notes: [
        { p: B("Di ujian kamu membaca cerita 1000 karakter selama 10 menit tanpa mencatat, lalu punya 35 menit untuk menulis sekitar 400 karakter.", "In the exam you read a 1000-character story for 10 minutes without notes, then have 35 minutes to write about 400 characters.") },
        { h: B("Yang diingat saat membaca", "What to memorise while reading") },
        {
          ol: [
            B("Enam unsur: 时间, 地点, 人物, 起因, 经过, 结果.", "The six elements: 时间, 地点, 人物, 起因, 经过, 结果."),
            B("Titik balik: biasanya satu pertanyaan, satu kejadian atau satu kalimat yang mengubah segalanya.", "The turning point: usually one question, one event or one sentence that changes everything."),
            B("Kalimat terakhir: biasanya berisi pesan cerita dan cocok menjadi judul.", "The last line: it usually carries the moral and makes the best title."),
          ],
        },
        { h: B("Yang dibuang", "What to cut") },
        { p: B("Deskripsi, kata sifat, contoh yang berulang dan sebagian besar dialog. Dialog yang dipertahankan diubah menjadi kalimat tidak langsung, misalnya 经理问他……", "Descriptions, adjectives, repeated examples and most dialogue. Turn the dialogue you keep into indirect speech, such as 经理问他……") },
        { h: B("Cara menulisnya", "How to write it") },
        {
          ul: [
            B("Empat paragraf pendek: pembuka, perkembangan, titik balik, penutup.", "Four short paragraphs: opening, development, turning point, ending."),
            B("Kalimat pendek dengan subjek jelas, disambung 后来 / 于是 / 然而 / 从那以后 / 最后. Sederhana dan benar bernilai lebih tinggi daripada rumit dan salah.", "Short sentences with clear subjects, linked by 后来 / 于是 / 然而 / 从那以后 / 最后. Plain and correct scores higher than ambitious and wrong."),
            B("Nama dan angka harus persis.", "Keep names and numbers exact."),
            B("Jangan menambah apa pun: tanpa pendapat, tanpa kesimpulan baru.", "Add nothing of your own: no opinions and no new conclusions."),
            B("Selalu beri judul.", "Always write a title."),
          ],
        },
      ],
      drills: [
        {
          id: "l5.d1",
          title: B("Ringkas cerita 王强 dalam 120-150 karakter", "Summarise the 王强 story in 120-150 characters"),
          items: [
            {
              k: "summary", readSec: 120, min: 120, max: 150,
              story: [
                "王强大学毕业后，在一家大公司找到了一份销售工作。刚上班的第一个月，他一份订单也没有签下来，而同时进公司的同事小李却已经签了五份。王强心里很着急，每天比别人早到一个小时，晚走两个小时，可业绩还是没有起色。",
                "一天，经理把他叫到办公室，并没有批评他，只是问了一个问题：“你每天拜访多少位客户？”王强回答说：“至少二十位。”经理又问：“你记得他们每个人需要什么吗？”王强一下子愣住了，他发现自己只顾着介绍产品，从来没有认真听过客户说话。",
                "从那以后，王强改变了做法。他每天只拜访五位客户，但每次都耐心地听对方讲自己的困难，并把这些记在本子上，回去后再为每位客户准备不同的方案。三个月后，他的业绩成了全公司第一。",
                "在年终总结会上，王强说：“以前我以为销售靠的是嘴，现在才知道，销售靠的是耳朵。”",
              ],
              points: [
                { label: B("王强 bekerja di bagian penjualan", "王强 works in sales"), need: [["王强", "王強"], ["销售", "銷售"]] },
                { label: B("Bulan pertama tanpa pesanan, hasilnya buruk", "No orders in the first month, poor results"), need: [["订单", "訂單", "业绩", "業績"]] },
                { label: B("Ia bekerja keras tetapi tidak ada kemajuan", "He works hard but nothing improves"), need: [["早到", "晚走", "努力", "起色", "着急", "著急"]] },
                { label: B("Manajer bertanya kepadanya", "The manager questions him"), need: [["经理", "經理"]] },
                { label: B("Ia sadar tidak pernah mendengarkan pelanggan", "He realises he never listened to clients"), need: [["听", "聽"], ["客户", "客戶", "对方", "對方"]] },
                { label: B("Ia hanya mengunjungi lima pelanggan sehari", "He visits only five clients a day"), need: [["拜访", "拜訪"], ["五", "5"]] },
                { label: B("Ia menyiapkan rencana berbeda untuk tiap pelanggan", "He prepares a different plan for each client"), need: [["方案"]] },
                { label: B("Tiga bulan kemudian hasilnya nomor satu", "Three months later his results are the best"), need: [["第一"]] },
                { label: B("Penutup: penjualan mengandalkan telinga", "Ending: sales depends on the ears"), need: [["耳朵"]] },
              ],
              model: {
                title: "销售靠的是耳朵",
                text: "王强大学毕业后做销售。第一个月他一份订单也没签下，虽然十分努力，业绩却没有起色。\n经理问他是否记得客户的需要，他才发现自己只顾介绍产品，从没认真听客户说话。\n从此，他每天只拜访五位客户，耐心听他们的困难，再准备不同的方案。三个月后，他的业绩成了全公司第一。\n王强说，销售靠的是耳朵。",
              },
              why: B("Titik baliknya adalah pertanyaan manajer. Kalimat terakhir menjadi judul.", "The turning point is the manager's question. The last line becomes the title."),
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 6
    {
      id: "l6",
      zh: "缩写（二）",
      title: B("Meringkas: gaya tulis, judul, penghubung", "Summary: style, titles, linking"),
      goal: B("Tulis dengan bahasa tulis yang wajar: kalimat tidak langsung, penghubung yang tepat dan judul yang jelas.", "Write natural written Chinese: indirect speech, the right connectors and a clear title."),
      notes: [
        { h: B("Tiga cara membuat judul", "Three ways to make a title") },
        {
          ul: [
            B("Benda atau tokoh kunci: 一条鲶鱼, 最后一座房子.", "The key object or person: 一条鲶鱼, 最后一座房子."),
            B("Pesan cerita, biasanya dari kalimat terakhir: 销售靠的是耳朵.", "The moral, usually from the last line: 销售靠的是耳朵."),
            B("Peristiwa utama: 王强学销售. Judul cukup pendek, sekitar 10 karakter; tidak perlu indah.", "The main event: 王强学销售. Keep it to about 10 characters; it does not need to be clever."),
          ],
        },
        { h: B("Dialog menjadi kalimat tidak langsung", "Dialogue into indirect speech") },
        { p: B("经理问：“你每天拜访多少位客户？” menjadi 经理问他每天拜访多少位客户。Ganti 你 dengan 他 / 她, 我 dengan 他 / 她 atau 自己, buang tanda kutip dan 吗 / 呢.", "经理问：“你每天拜访多少位客户？” becomes 经理问他每天拜访多少位客户。Change 你 to 他 / 她, 我 to 他 / 她 or 自己, and drop the quotation marks and 吗 / 呢.") },
        { h: B("Penghubung menurut fungsinya", "Connectors by function") },
        {
          table: {
            head: [B("Fungsi", "Function"), B("Kata", "Words")],
            rows: [
              [B("Waktu", "Time"), "一天 / 后来 / 不久 / 从那以后 / 最后"],
              [B("Sebab dan akibat", "Cause and result"), "因为 / 由于 / 所以 / 于是 / 结果"],
              [B("Berbalik", "Turn"), "可是 / 然而 / 却 / 没想到"],
              [B("Baru sadar", "Realisation"), "原来 / 这才 / 终于明白"],
            ],
          },
        },
        { h: B("Di kertas ujian", "On the exam paper") },
        {
          ul: [
            B("Judul di baris pertama, di tengah. Setiap paragraf menjorok dua kotak. Tanda baca menempati satu kotak.", "Title on the first line, centred. Each paragraph is indented two squares. A punctuation mark takes one square."),
            B("Sisakan tiga menit terakhir untuk memeriksa: karakter yang salah tulis, 的 / 地 / 得 dan tanda baca.", "Keep the last three minutes for checking: miswritten characters, 的 / 地 / 得 and punctuation."),
            B("Hindari gaya setengah klasik dan satu kalimat yang terlalu panjang. Satu gagasan, satu kalimat.", "Avoid a half-classical style and one overlong sentence. One idea, one sentence."),
          ],
        },
      ],
      drills: [
        {
          id: "l6.d1",
          title: B("Gaya tulis: 5 soal", "Style: 5 questions"),
          items: [
            { k: "mc", ask: "把下面的句子改成间接引语，哪一项最恰当？", stem: "老师问小明：“你昨天为什么没来上课？”", opts: ["老师问小明你昨天为什么没来上课。", "老师问小明他昨天为什么没来上课。", "老师问小明昨天为什么没来上课吗。", "老师说小明昨天为什么没来上课？"], a: 1,
              why: B("你 menjadi 他; tanda kutip dan tanda tanya hilang.", "你 becomes 他; the quotation marks and question mark go.") },
            { k: "mc", ask: "把下面的句子改成间接引语，哪一项最恰当？", stem: "王强说：“以前我以为销售靠的是嘴。”", opts: ["王强说他以前以为销售靠的是嘴。", "王强说我以前以为销售靠的是嘴。", "王强说以前你以为销售靠的是嘴。", "王强问他以前以为销售靠的是嘴。"], a: 0,
              why: B("我 menjadi 他, dan kata kerjanya tetap 说.", "我 becomes 他, and the verb stays 说.") },
            { k: "mc", stem: "他每天早到晚走，业绩____没有起色。经理____没有批评他，____问了他一个问题。", opts: ["却 / 并 / 只是", "就 / 才 / 而且", "也 / 又 / 因此", "才 / 并 / 于是"], a: 0,
              why: B("却 untuk hasil yang berlawanan; 并没有 menegaskan negasi; 只是 = hanya.", "却 for a contrary result; 并没有 stresses the negation; 只是 = only.") },
            { k: "mc", ask: "缩写王强的故事时，下面哪一句最应该删去？", opts: ["王强第一个月一份订单也没有签下来。", "经理问他是否记得每位客户的需要。", "办公室的窗外阳光明媚，桌上放着一杯热茶。", "三个月后，他的业绩成了全公司第一。"], a: 2,
              why: B("Itu deskripsi suasana; tidak mengubah jalan cerita.", "It is scene description; it does not move the story.") },
            { k: "mc", ask: "下面哪一个最适合做王强这个故事的标题？", opts: ["我的大学生活", "销售靠的是耳朵", "一位严厉的经理", "怎样介绍产品"], a: 1,
              why: B("Judul terbaik membawa pesan cerita, dari kalimat terakhir.", "The best title carries the moral, from the last line.") },
          ],
        },
        {
          id: "l6.d2",
          title: B("Ringkas cerita tukang kayu dalam 140-170 karakter", "Summarise the carpenter story in 140-170 characters"),
          items: [
            {
              k: "summary", readSec: 150, min: 140, max: 170,
              story: [
                "有一位老木匠，手艺非常好，在同一家公司干了三十多年，盖过的房子不计其数。这一年，他觉得自己年纪大了，便向老板提出要退休，回家和家人一起过安静的日子。",
                "老板很舍不得他，再三挽留，可是老木匠已经下定了决心。最后，老板只好答应，但是请他在离开之前再帮忙盖最后一座房子。老木匠不好意思拒绝，就同意了。",
                "可是这一次，他的心思早已不在工作上了。他用的是质量很差的木料，干活也十分马虎，只想着早点儿完工。没过多久，房子就盖好了，虽然看上去还可以，但做工远远比不上他以前的作品。",
                "完工那天，老板来到工地，把大门的钥匙交到老木匠手里，说：“这座房子是我送给你的礼物，感谢你这么多年的辛苦工作。”",
                "老木匠一下子愣住了，心里又后悔又惭愧。如果早知道是在为自己盖房子，他怎么会这样做呢？现在，他却不得不住进这座自己盖得最差的房子里。",
              ],
              points: [
                { label: B("Tukang kayu tua ingin pensiun", "The old carpenter wants to retire"), need: [["木匠"], ["退休"]] },
                { label: B("Bos memintanya membangun satu rumah terakhir", "The boss asks him to build one last house"), need: [["老板", "老闆"], ["最后", "最後"]] },
                { label: B("Ia setuju", "He agrees"), need: [["同意", "答应", "答應"]] },
                { label: B("Ia memakai bahan buruk dan bekerja asal-asalan", "He uses poor material and works carelessly"), need: [["马虎", "馬虎", "很差", "不认真", "不認真", "随便", "隨便"]] },
                { label: B("Bos memberikan kunci: rumah itu hadiah untuknya", "The boss hands over the key: the house is a gift for him"), need: [["钥匙", "鑰匙", "礼物", "禮物", "送给", "送給"]] },
                { label: B("Ia menyesal", "He regrets it"), need: [["后悔", "後悔", "惭愧", "慚愧"]] },
                { label: B("Ia harus tinggal di rumah terburuk buatannya sendiri", "He has to live in the worst house he ever built"), need: [["住"], ["最差"]] },
              ],
              model: {
                title: "最后一座房子",
                text: "有位手艺很好的老木匠想退休。老板挽留不成，只好答应，但请他离开前再盖最后一座房子。老木匠同意了。\n可是他的心思已不在工作上，用了很差的木料，干活也很马虎，做工远不如从前。\n完工那天，老板把钥匙交给他，说这座房子是送给他的礼物。\n老木匠愣住了，又后悔又惭愧。现在，他只能住进自己盖得最差的房子里。",
              },
              why: B("Titik baliknya adalah kunci dari bos. Ucapan bos ditulis sebagai kalimat tidak langsung.", "The turning point is the key from the boss. His words are written as indirect speech."),
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 7
    {
      id: "l7",
      zh: "听力",
      title: B("Strategi menyimak", "Listening strategy"),
      goal: B("50 soal, sekitar 35 menit, audio hanya sekali: baca pilihan lebih dulu dan jangan terpaku pada soal yang terlewat.", "50 questions, about 35 minutes, audio played once: read the options first and never dwell on a missed item."),
      notes: [
        {
          table: {
            head: [B("Bagian", "Part"), B("Soal", "Questions"), B("Bentuk", "Format")],
            rows: [
              ["第一部分", "15", B("Teks pendek; pilih pernyataan yang sesuai", "Short passage; pick the statement that matches it")],
              ["第二部分", "15", B("Tiga wawancara, lima soal per wawancara", "Three interviews, five questions each")],
              ["第三部分", "20", B("Teks lebih panjang, tiga sampai empat soal per teks", "Longer passages, three or four questions each")],
            ],
          },
        },
        {
          ul: [
            B("Pakai jeda antarsoal untuk membaca pilihan soal berikutnya dan menandai kata yang membedakannya.", "Use the gap between items to read the next options and mark the words that tell them apart."),
            B("Bagian 1: jawaban sering berupa kalimat penutup atau gagasan utama dengan kata lain. Pilihan yang berisi 只, 都 atau 一定 jarang benar.", "Part 1: the answer is often the closing sentence or the main idea in other words. Options containing 只, 都 or 一定 are seldom right."),
            B("Bagian 2: urutan soal mengikuti wawancara. Soal pertama biasanya tentang latar belakang tamu, soal terakhir tentang pandangan atau rencananya.", "Part 2: questions follow the interview. The first is usually about the guest's background, the last about their view or plan."),
            B("Bagian 3: catat angka, nama dan urutan kejadian di samping pilihan.", "Part 3: note numbers, names and the order of events beside the options."),
            B("Kalau satu soal terlewat, tebak dan langsung pindah. Di ujian kertas ada lima menit setelah menyimak untuk memindahkan jawaban.", "If you miss one, guess and move on at once. On the paper test there are five minutes after listening to transfer answers."),
          ],
        },
        { p: B("Audio di sini memakai suara Mandarin di perangkatmu, bukan rekaman ujian. Untuk audio resmi, buka contoh soal resmi di tab Ujian.", "The audio here uses your device's Mandarin voice, not exam recordings. For official audio, open the official sample papers in the Exam tab.") },
      ],
      drills: [
        {
          id: "l7.d1",
          title: B("Bagian 1: 4 teks pendek", "Part 1: 4 short passages"),
          items: [
            { k: "mc", audio: ["很多人以为喝水越多越好，其实不然。喝水过多会加重肾脏的负担，甚至引起水中毒。专家建议，成年人每天喝一千五百到两千毫升水比较合适，而且应该少量多次，不要等到口渴了才喝。"], opts: ["喝水越多越健康", "口渴时喝水最好", "喝水应当少量多次", "成年人每天只需喝一杯水"], a: 2,
              why: B("Kalimat terakhir: 应该少量多次，不要等到口渴了才喝.", "The last sentence: 应该少量多次，不要等到口渴了才喝.") },
            { k: "mc", audio: ["有个年轻人问一位作家：“我怎样才能写出好文章？”作家回答：“多读，多写。”年轻人说：“这谁都知道。”作家笑着说：“是啊，可是真正做到的人却很少。”"], opts: ["年轻人很喜欢读书", "作家不愿意回答问题", "写好文章有特别的秘诀", "道理简单，但很少有人做到"], a: 3,
              why: B("Kalimat penutup sang penulis adalah gagasan utamanya.", "The writer's closing line is the main idea.") },
            { k: "mc", audio: ["竹子在最初的四年里只能长三厘米，从第五年开始，却能以每天三十厘米的速度生长，仅用六个星期就能长到十五米。其实，在前面的四年里，竹子把根在土壤里延伸了数百平方米。"], opts: ["竹子前四年在扎根", "竹子每年长三十厘米", "竹子六年才能长大", "竹子不需要土壤"], a: 0,
              why: B("其实 menandai inti teks: empat tahun pertama dipakai untuk memperluas akar. Tiga puluh sentimeter itu per hari, bukan per tahun.", "其实 marks the point: the first four years go into spreading roots. The thirty centimetres are per day, not per year.") },
            { k: "mc", audio: ["调查显示，在城市里，越来越多的年轻人选择骑自行车上下班。他们认为，骑车不仅能避开堵车，节省时间，还可以锻炼身体，同时也是一种环保的生活方式。"], opts: ["骑车上班比开车慢", "骑车既省时又能锻炼", "年轻人骑车主要是为了省钱", "骑车上班的年轻人在减少"], a: 1,
              why: B("不仅……还……: menghemat waktu dan melatih badan. Uang tidak disebut.", "不仅……还……: it saves time and gives exercise. Money is never mentioned.") },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 8
    {
      id: "l8",
      zh: "模拟考试",
      title: B("Simulasi berwaktu", "Timed mock"),
      goal: B("Kerjakan satu kertas HSK 6 penuh dengan waktu ujian, lalu bahas setiap soal yang salah.", "Sit one full HSK 6 paper under exam timing, then review every miss."),
      mock: true,
      notes: [
        {
          table: {
            head: [B("Bagian", "Section"), B("Soal", "Questions"), B("Waktu", "Time")],
            rows: [
              [B("Menyimak", "Listening"), "50", B("sekitar 35 menit", "about 35 min")],
              [B("Membaca", "Reading"), "50", B("50 menit", "50 min")],
              [B("Menulis (缩写)", "Writing (缩写)"), "1", B("45 menit: 10 membaca + 35 menulis", "45 min: 10 reading + 35 writing")],
            ],
          },
        },
        {
          ul: [
            B("Kerjakan Paket A sekarang dan Paket B sekitar seminggu kemudian, dalam sekali duduk.", "Take Set A now and Set B about a week later, each in one sitting."),
            B("Setelah selesai, buka pembahasan untuk setiap soal yang salah dan sebutkan jenis kesalahannya: jenis 语病, pasangan kata, atau waktu habis.", "Afterwards open the review for every miss and name the kind of mistake: a 语病 type, a collocation, or running out of time."),
            B("Tambahkan kosakata dari soal yang salah ke review, lalu ulangi pelajaran yang paling banyak salahnya.", "Add the words from missed questions to review, then redo the lesson where you missed the most."),
            B("Setiap bagian bernilai 100, total 300. Batas 180 sering dipakai sebagai acuan lulus.", "Each section is worth 100, 300 in total. A total of 180 is the usual pass reference."),
          ],
        },
        { p: B("Nilai menulis di simulasi adalah perkiraan otomatis, dan audio memakai suara perangkat. Hasilnya adalah arah, bukan nilai resmi.", "The writing score in the mock is an automatic estimate and the audio uses the device voice. Treat the result as a direction, not an official score.") },
      ],
      drills: [],
    },
  ],
};
