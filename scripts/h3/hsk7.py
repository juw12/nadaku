"""HSK 7-9 in the HSK 3.0 format, the written parts: listening 40 (about 33 minutes, hsk7_listening.py),
reading 40 (50 minutes, hsk7_reading.py), writing 2 (55 minutes) and written translation 2 (35 minutes).
84 questions, layout of the official CTI sample paper, every text original.

Not here: the two oral translation tasks and the five speaking tasks of the official paper (questions 85-91),
which are recorded and marked by people. The official paper counts five skills; this one counts four.
"""
from hsk7_listening import LISTENING
from hsk7_reading import READING
from lib import block, paper, part, section

WRITING = section(
    "W", 55,
    part(1, "compose", ["Uraikan dan analisis grafik, minimal 200 karakter, sekitar 15 menit.", "Describe and analyse the chart, at least 200 characters, about 15 minutes."],
         block("compose", min=200,
               prompt="请对图表进行描述与分析，写一篇不少于200字的文章，限时15分钟。",
               chart={"title": "某市居民选择网上购物的主要原因（可多选）",
                      "rows": [["价格便宜", 68], ["节省时间", 61], ["商品种类多", 54], ["送货上门", 47], ["可以参考他人评价", 33], ["其他", 6]]},
               points=[["图表"], ["占", "百分之", "%"], ["其次", "此外"], ["由此可见", "说明", "可见"], ["总之", "综上"]],
               sample="这张图表显示的是某市居民选择网上购物的主要原因。\n从图表中可以看出，价格便宜是居民选择网购的首要原因，占百分之六十八；其次是节省时间，占百分之六十一。选择“商品种类多”和“送货上门”的人分别占百分之五十四和百分之四十七。此外，有百分之三十三的人是因为可以参考他人的评价，选择其他原因的只有百分之六。\n由此可见，价格和效率是人们网购时最看重的两个因素。这说明，在生活节奏越来越快的今天，人们既希望少花钱，也希望少花时间。值得注意的是，约有三分之一的人看重他人的评价，这说明消费者在购物时变得更加理性，不再只听商家的宣传。\n总之，网上购物之所以受欢迎，是因为它同时满足了人们对实惠和方便的需要。对商家来说，除了价格以外，提高服务质量、重视顾客的真实评价，将会变得越来越重要。",
               id="Uraikan dan analisis grafik dalam tulisan minimal 200 karakter (15 menit). Grafik: alasan utama warga sebuah kota berbelanja daring (boleh lebih dari satu): harga murah 68%, hemat waktu 61%, banyak pilihan barang 54%, diantar ke rumah 47%, bisa melihat ulasan orang lain 33%, lainnya 6%.",
               en="Describe and analyse the chart in at least 200 characters (15 minutes). The chart: the main reasons residents of a city shop online (more than one may be chosen): low prices 68%, saving time 61%, wide choice 54%, home delivery 47%, other people's reviews 33%, other 6%.",
               ex_id="Rangka empat langkah: (1) grafik ini tentang apa (这张图表显示的是……) → (2) angka terbesar, kedua, lalu yang terkecil, dengan 占百分之…… / 其次 / 此外; jangan menyalin semua angka satu per satu → (3) apa artinya (由此可见…… / 这说明……) → (4) satu kalimat penutup (总之……). Dua pertiga uraian, sepertiga analisis.",
               ex_en="A four-step frame: (1) what the chart is about (这张图表显示的是……) → (2) the largest figure, the second, then the smallest, with 占百分之…… / 其次 / 此外; do not copy every number one by one → (3) what it means (由此可见…… / 这说明……) → (4) one closing sentence (总之……). Two thirds description, one third analysis.")),
    part(2, "compose", ["Karangan argumentasi, minimal 600 karakter, sekitar 40 menit.", "Argumentative essay, at least 600 characters, about 40 minutes."],
         block("compose", min=600,
               prompt="有人认为，随着人工智能翻译技术的发展，学习外语将变得没有必要。你是否赞同这一观点？请写一篇不少于600字的文章，论证你的观点。",
               points=[["我认为", "在我看来", "不敢苟同", "赞同"], ["首先"], ["其次", "再次", "此外"], ["当然", "诚然", "不可否认"], ["综上所述", "总之", "总而言之"]],
               sample="随着人工智能的飞速发展，翻译软件已经可以在几秒钟之内把一种语言转换成另一种语言。于是有人认为，学习外语将变得没有必要。对于这种观点，我不敢苟同。在我看来，机器翻译越是发达，学习外语的意义反而越是清晰。\n首先，语言不仅仅是交流的工具，更是文化的载体。每一种语言里都包含着一个民族看待世界的方式。比如，中文里的“缘分”“面子”“孝顺”，在很多语言中都找不到完全对应的词。机器可以给出一个大致的解释，却无法让人体会到这些词背后的情感和分量。只有亲自学习这门语言，我们才能真正走进另一种文化，而不是站在门外听别人转述。\n其次，人与人之间的信任需要直接的交流来建立。无论是做生意还是交朋友，用对方的母语说上几句话，哪怕说得并不流利，也比通过机器传话更能拉近彼此的距离。因为这代表着一种态度：我愿意为了了解你而付出时间和努力。这一点，是任何软件都无法代替的。\n再次，学习外语的过程本身就是对大脑的锻炼。研究表明，掌握两种以上语言的人，在记忆力、注意力以及换位思考的能力上往往更有优势。即使将来真的不需要靠外语来工作，学习外语所培养的思维能力仍然会让我们终身受益。\n当然，我并不否认人工智能翻译带来的便利。出国旅行时问路、点菜，或者快速阅读一份外文资料，翻译软件的确非常实用。但这就像计算器的出现并没有让数学变得没有必要一样：工具可以帮我们节省力气，却不能代替我们思考和理解。\n综上所述，我认为人工智能改变的只是我们学习外语的方式，而不是学习外语的价值。与其担心外语“无用”，不如学会利用这些新工具，让自己学得更快、更好。毕竟，真正的沟通发生在人和人之间，而不是机器和机器之间。",
               id="Ada yang berpendapat bahwa dengan berkembangnya penerjemahan kecerdasan buatan, belajar bahasa asing menjadi tidak perlu. Setujukah kamu? Tulis karangan minimal 600 karakter untuk membuktikan pendapatmu.",
               en="Some people hold that as AI translation develops, learning foreign languages will become unnecessary. Do you agree? Write an essay of at least 600 characters arguing your view.",
               ex_id="Rangka argumentasi enam paragraf: (1) pandangan yang dibahas + sikapmu yang jelas (我不敢苟同 / 我十分赞同) → (2) 首先 + alasan + contoh → (3) 其次 + alasan + contoh → (4) 再次 + alasan → (5) 当然……但…… : akui sisi lawan, lalu balikkan → (6) 综上所述 + ulangi sikapmu. Sekitar 100 karakter per paragraf. Pakai 5 menit untuk kerangka dan sisakan 3 menit untuk memeriksa.",
               ex_en="A six-paragraph argument frame: (1) the view under discussion + your clear position (我不敢苟同 / 我十分赞同) → (2) 首先 + a reason + an example → (3) 其次 + a reason + an example → (4) 再次 + a reason → (5) 当然……但…… : grant the other side, then turn it → (6) 综上所述 + your position again. About 100 characters a paragraph. Spend 5 minutes on the outline and keep 3 to check.")),
)

TRANSLATION = section(
    "T", 35,
    part(1, "compose", ["Terjemahkan teks ke dalam bahasa Mandarin (tertulis).", "Translate the text into Chinese (in writing)."],
         block("compose", min=120,
               prompt="请将下面的材料译写成中文。",
               source_id="Di kampung halaman saya ada sebuah kedai teh tua yang sudah buka lebih dari seratus tahun. Setiap pagi sebelum fajar, para tetangga berkumpul di sana untuk minum teh, membaca koran, dan mengobrol tentang apa saja. Waktu saya kecil, kakek sering mengajak saya ke sana, dan sampai sekarang saya masih ingat rasa kue beras manisnya. Beberapa tahun lalu harga sewa naik tajam dan pemiliknya berencana menutup kedai itu. Begitu mendengar kabar tersebut, warga dengan sukarela mengumpulkan uang untuk membantunya melewati kesulitan. Bagi mereka, kedai teh itu bukan sekadar tempat minum teh, melainkan sebuah rumah yang penuh kenangan bersama.",
               source_en="In my hometown there is an old tea house that has been open for more than a hundred years. Every morning before dawn, the neighbours gather there to drink tea, read the newspaper and chat about everything under the sun. My grandfather used to take me there when I was a child, and I can still remember the taste of its sweet rice cakes. A few years ago the rent rose sharply and the owner planned to close the shop. When the residents heard the news, they raised money of their own accord to help him through the difficulty. To them, the tea house is not just a place to drink tea, but a home full of shared memories.",
               points=[["茶馆", "茶楼"], ["邻居", "街坊"], ["爷爷", "祖父"], ["房租", "租金"], ["筹", "捐", "凑"], ["记忆", "回忆"]],
               sample="在我的家乡，有一家开了一百多年的老茶馆。每天清晨，天还没亮，街坊邻居们就聚到那里喝茶、看报，天南地北地聊天。小时候，爷爷常常带我去那儿，直到现在，我还记得那里的甜米糕的味道。几年前，房租大幅上涨，老板打算把店关掉。居民们听到这个消息以后，自发地筹集资金，帮助他渡过难关。对他们来说，这家茶馆不仅仅是一个喝茶的地方，更是一个充满共同记忆的家。",
               id="Terjemahkan teks tentang kedai teh tua di kampung halaman ke dalam bahasa Mandarin. Terjemahan yang lengkap panjangnya sekitar 170 karakter.",
               en="Translate the text about the old tea house in the writer's hometown into Chinese. A complete translation runs to about 170 characters.",
               ex_id="Terjemahkan makna, bukan kata demi kata. Pola yang dipakai contoh: keterangan waktu dan tempat di depan (每天清晨，天还没亮……); “tentang apa saja” → 天南地北地聊天; “dengan sukarela” → 自发地; “melewati kesulitan” → 渡过难关; “bukan sekadar… melainkan…” → 不仅仅是……更是……. Jangan ada kalimat yang terlewat: tiap kalimat sumber harus punya padanannya.",
               ex_en="Translate the meaning, not word for word. Patterns in the model: time and place first (每天清晨，天还没亮……); “everything under the sun” → 天南地北地聊天; “of their own accord” → 自发地; “through the difficulty” → 渡过难关; “not just… but…” → 不仅仅是……更是……. Leave no sentence out: every source sentence needs its counterpart.")),
    part(2, "compose", ["Terjemahkan teks ke dalam bahasa Mandarin (tertulis).", "Translate the text into Chinese (in writing)."],
         block("compose", min=180,
               prompt="请将下面的材料译写成中文。",
               source_id="Dalam beberapa tahun terakhir, bekerja dari rumah telah berubah dari langkah sementara menjadi pilihan yang lazim bagi banyak perusahaan. Keuntungannya jelas: karyawan menghemat waktu perjalanan pulang pergi, perusahaan mengurangi biaya sewa kantor, dan orang lebih mudah menyeimbangkan pekerjaan dan keluarga. Namun, masalah juga bermunculan. Tanpa komunikasi tatap muka, kesalahpahaman antarrekan kerja bertambah, dan karyawan baru sulit menyatu dengan tim. Selain itu, batas antara pekerjaan dan kehidupan pribadi menjadi kabur, dan banyak orang mengaku jam kerja mereka justru lebih panjang daripada sebelumnya. Karena itu, semakin banyak perusahaan menerapkan model campuran dengan meminta karyawan datang ke kantor dua atau tiga hari seminggu, dengan harapan menemukan keseimbangan antara efisiensi dan fleksibilitas.",
               source_en="In recent years, working from home has changed from a temporary measure into a normal choice for many companies. Its advantages are obvious: employees save the time spent commuting, companies cut the cost of renting offices, and people find it easier to balance work and family. However, problems have also emerged. Without face-to-face communication, misunderstandings between colleagues increase, and new staff find it hard to fit into the team. In addition, the boundary between work and life becomes blurred, and many people say they actually work longer hours than before. For this reason, more and more companies are adopting a hybrid model, asking staff to come to the office two or three days a week, in the hope of finding a balance between efficiency and flexibility.",
               points=[["居家办公", "在家办公", "远程办公", "在家工作"], ["通勤", "上下班"], ["然而", "但是", "不过"], ["面对面"], ["界限", "边界"], ["混合"], ["平衡"]],
               sample="近年来，居家办公已经从一项临时措施变成了许多公司的常规选择。它的优势是显而易见的：员工节省了上下班通勤的时间，公司降低了租用办公室的成本，人们也更容易兼顾工作和家庭。然而，问题也随之出现。由于缺少面对面的交流，同事之间的误会增多了，新员工也很难融入团队。此外，工作与生活的界限变得模糊，不少人表示，自己的工作时间实际上比以前更长了。因此，越来越多的公司开始采用混合办公模式，要求员工每周到办公室上两三天班，希望在效率和灵活性之间找到平衡。",
               id="Terjemahkan teks tentang bekerja dari rumah dan model kerja campuran ke dalam bahasa Mandarin. Terjemahan yang lengkap panjangnya sekitar 220 karakter.",
               en="Translate the text about working from home and the hybrid model into Chinese. A complete translation runs to about 220 characters.",
               ex_id="Teks argumentatif: jaga kata penghubungnya (然而 / 此外 / 因此) karena itulah kerangka teks. Padanan penting: “langkah sementara” → 临时措施; “perjalanan pulang pergi” → 通勤; “menyatu dengan tim” → 融入团队; “batas menjadi kabur” → 界限变得模糊; “model campuran” → 混合办公模式; “menemukan keseimbangan antara A dan B” → 在A和B之间找到平衡. Kalimat panjang boleh dipecah dengan koma.",
               ex_en="An expository text: keep its linking words (然而 / 此外 / 因此), they are the frame. Key equivalents: “temporary measure” → 临时措施; “commuting” → 通勤; “fit into the team” → 融入团队; “the boundary becomes blurred” → 界限变得模糊; “hybrid model” → 混合办公模式; “find a balance between A and B” → 在A和B之间找到平衡. A long sentence may be cut up with commas.")),
)

PAPER = paper(7, 1, LISTENING, READING, WRITING, TRANSLATION)
