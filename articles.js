// =============================================
// yuongching.com — Article Registry
// =============================================
// To add a new article, copy one block and fill in the details.
// Then run: node tools/build.mjs (updates the homepage list, sitemap and language tags)
// Languages: EN, 中文, BM
// Categories: Sentiment Analysis, Electoral Politics, Party Watch, Governance, PRU16
// =============================================
// yuongching.com — Article Registry
// =============================================

const articles = [
  {
    id: "malaysia-parliament-2026-review-en",
    title: "What Malaysia's Parliament Passed in 2026: 30 Bills, and a Reform Two Votes Short",
    summary: "The Dewan Rakyat sat for 69 days and passed 30 bills, nearly half of them within three days of first reading. The prime minister's term limit fell two votes short. This review has the full list with dates, and what was left unfinished.",
    date: "2026-12-31",
    dateDisplay: "31 Dec 2026",
    lang: "EN",
    category: "Governance",
    topic: "Governance · Parliament",
    url: "articles/malaysia-parliament-2026-review.html",
    featured: false
  },
  {
    id: "malaysia-parliament-2026-review-zh",
    title: "2026年，马来西亚国会通过了什么？30项法案，和一项只差两票的改革",
    summary: "下议院全年开会69天，通过30项法案，其中近半数在一读后三天内通过；首相任期限制却以两票之差失败。本文整理30项法案的完整名单和日期，也看哪些改革还没有完成。",
    date: "2026-12-31",
    dateDisplay: "31 Dec 2026",
    lang: "中文",
    category: "Governance",
    topic: "治理 · 国会",
    url: "articles/malaysia-parliament-2026-review-zh.html",
    featured: false
  },
  {
    id: "malaysia-parliament-2026-review-bm",
    title: "Apa yang Diluluskan Parlimen Malaysia pada 2026: 30 RUU dan Reformasi yang Kurang Dua Undi",
    summary: "Dewan Rakyat bersidang 69 hari dan meluluskan 30 RUU, hampir separuh daripadanya dalam tiga hari selepas bacaan kali pertama. Had tempoh jawatan Perdana Menteri pula gagal dengan kekurangan dua undi. Tulisan ini memuatkan senarai penuh berserta tarikh, dan reformasi yang belum selesai.",
    date: "2026-12-31",
    dateDisplay: "31 Dec 2026",
    lang: "BM",
    category: "Governance",
    topic: "Tadbir urus · Parlimen",
    url: "articles/malaysia-parliament-2026-review-bm.html",
    featured: false
  },
  {
    id: "mysiren-early-warning-en",
    title: "MySiren Works. Who Presses the Button? A Warning Only Saves Lives If It Leads to Action",
    summary: "MySiren passed its nationwide test on 29 November. Two days later, flash floods hit Shah Alam and Klang and no alert went out. The phone system is ready; the rules on who sends an alert, when, and what people should do next are still catching up. This piece looks at the RM235 million cost, the landslide warning gap raised in Parliament, what Singapore, Japan, China and South Korea have learned, and the questions Parliament can ask.",
    date: "2026-12-21",
    dateDisplay: "21 Dec 2026",
    lang: "EN",
    category: "Governance",
    topic: "Governance · Disaster warning",
    url: "articles/mysiren-early-warning.html",
    featured: false
  },
  {
    id: "mysiren-early-warning-zh",
    title: "MySiren响了，然后呢？预警要救命，靠的是警报之后的行动",
    summary: "11月29日，MySiren全国测试成功。两天后，沙亚南和巴生发生闪电水灾，手机却没有响。系统已经准备好，但谁有权发警报、什么情况下发、民众收到后该做什么，这些制度安排还在追赶。本文从2.35亿令吉的成本、国会揭示的山体滑坡预警缺口，以及新加坡、日本、中国和韩国的经验，谈MySiren接下来该补上哪些环节。",
    date: "2026-12-21",
    dateDisplay: "21 Dec 2026",
    lang: "中文",
    category: "Governance",
    topic: "治理 · 灾害预警",
    url: "articles/mysiren-early-warning-zh.html",
    featured: false
  },
  {
    id: "mysiren-early-warning-bm",
    title: "MySiren Sudah Berbunyi. Siapa Tekan Butang? Amaran Hanya Selamatkan Nyawa Jika Diikuti Tindakan",
    summary: "Ujian MySiren seluruh negara berjaya pada 29 November. Dua hari kemudian, banjir kilat melanda Shah Alam dan Klang, tetapi tiada amaran dihantar. Sistem telefon sudah sedia; peraturan tentang siapa menghantar amaran, bila, dan apa rakyat patut buat masih dikejar. Tulisan ini melihat kos RM235 juta, jurang amaran tanah runtuh yang dibangkitkan di Parlimen, pengalaman Singapura, Jepun, China dan Korea Selatan, serta soalan yang boleh ditanya Parlimen.",
    date: "2026-12-21",
    dateDisplay: "21 Dec 2026",
    lang: "BM",
    category: "Governance",
    topic: "Tadbir urus · Amaran bencana",
    url: "articles/mysiren-early-warning-bm.html",
    featured: false
  },
  {
    id: "bank-outages-digital-resilience-en",
    title: "When the Bank App Goes Down: Malaysia's Payment Outages and What Parliament Should Ask Next",
    summary: "E-payments are now as basic as water and electricity, so a bank outage can stop a whole street of businesses. This piece traces what Malaysia has done since 2024, from a question in Parliament to Bank Negara's fines and new rules, compares it with Singapore, Australia, the UK, India and the EU, and sets out eight questions for Parliament.",
    date: "2026-12-18",
    dateDisplay: "18 Dec 2026",
    lang: "EN",
    category: "Governance",
    topic: "Governance · Digital payments",
    url: "articles/bank-outages-digital-resilience.html",
    featured: false
  },
  {
    id: "bank-outages-digital-resilience-zh",
    title: "当电子支付成为社会基础设施：马来西亚如何应对频繁的银行系统宕机？",
    summary: "一次银行系统宕机，今天影响的不只是查余额，而是商家能不能做生意。从2024年国会质询、国家银行罚款，到新加坡、澳洲、英国、印度和欧盟的做法，本文整理各国怎样回应金融服务中断，并提出国会接下来应该追问的八个问题。",
    date: "2026-12-18",
    dateDisplay: "18 Dec 2026",
    lang: "中文",
    category: "Governance",
    topic: "治理 · 电子支付",
    url: "articles/bank-outages-digital-resilience-zh.html",
    featured: false
  },
  {
    id: "bank-outages-digital-resilience-bm",
    title: "Apabila Sistem Bank Tergendala: Pembayaran Elektronik Sebagai Infrastruktur Awam dan Soalan Seterusnya untuk Parlimen",
    summary: "Gangguan sistem bank hari ini bukan sekadar tidak boleh semak baki, tetapi boleh menghentikan perniagaan. Artikel ini menjejak tindakan Malaysia sejak 2024, daripada soalan di Dewan Rakyat hingga penalti dan peraturan baharu BNM, membandingkannya dengan Singapura, Australia, UK, India dan EU, serta mencadangkan lapan soalan untuk Parlimen.",
    date: "2026-12-18",
    dateDisplay: "18 Dec 2026",
    lang: "BM",
    category: "Governance",
    topic: "Tadbir urus · Pembayaran digital",
    url: "articles/bank-outages-digital-resilience-bm.html",
    featured: false
  },
  {
    id: "asean-haze-agreement-24-years-en",
    title: "24 Years of the ASEAN Haze Agreement: We Can See the Fires, So Why Is Action Still Late?",
    summary: "The 2026 haze put Serian in Sarawak under emergency and pushed about three in ten air readings nationwide into unhealthy levels. Hansard shows the problem is not spotting the fires but what happens after: replies, approvals and action run on no clock. This piece also compares Malaysia's and Singapore's legal routes and suggests how Parliament can follow up.",
    date: "2026-12-18",
    dateDisplay: "18 Dec 2026",
    lang: "EN",
    category: "Governance",
    topic: "Governance · Transboundary haze",
    url: "articles/asean-haze-agreement-24-years.html",
    featured: false
  },
  {
    id: "asean-haze-agreement-24-years-zh",
    title: "东盟烟霾协议24年：看得见火点，为什么还来不及行动？",
    summary: "2026年的烟霾让砂拉越Serian进入紧急状态，全国约三成空气读数不健康。翻查国会记录，问题不在卫星看不见火，而在发现火点之后，回应、批准和执行都没有时钟。本文也比较马来西亚和新加坡两条不同的法律路线，并提出国会可以怎样跟进。",
    date: "2026-12-18",
    dateDisplay: "18 Dec 2026",
    lang: "中文",
    category: "Governance",
    topic: "治理 · 跨境烟霾",
    url: "articles/asean-haze-agreement-24-years-zh.html",
    featured: false
  },
  {
    id: "asean-haze-agreement-24-years-bm",
    title: "24 Tahun Perjanjian Jerebu ASEAN: Titik Panas Sudah Nampak, Kenapa Tindakan Masih Lambat?",
    summary: "Jerebu 2026 menyebabkan darurat di Serian, Sarawak dan kira-kira tiga daripada sepuluh bacaan udara di seluruh negara tidak sihat. Hansard menunjukkan masalahnya bukan mengesan api, tetapi apa yang berlaku selepas itu: jawapan, kelulusan dan tindakan tiada had masa. Tulisan ini turut membandingkan laluan undang-undang Malaysia dan Singapura, serta mencadangkan langkah susulan Parlimen.",
    date: "2026-12-18",
    dateDisplay: "18 Dec 2026",
    lang: "BM",
    category: "Governance",
    topic: "Tadbir urus · Jerebu rentas sempadan",
    url: "articles/asean-haze-agreement-24-years-bm.html",
    featured: false
  },
  {
    id: "cooking-oil-subsidy-review-en",
    title: "A RM2.50 Packet of Cooking Oil and a Review That Took Ten Years",
    summary: "Cabinet decided almost a decade ago to cut the subsidised cooking oil quota from 60,000 to 45,000 tonnes a month, but set no deadline. Hansard from 2016 to 2026 shows what the government knew at each step, how it explained itself, and why a subsidy costing close to RM2 billion a year went so long without a proper review.",
    date: "2026-12-18",
    dateDisplay: "18 Dec 2026",
    lang: "EN",
    category: "Governance",
    topic: "Governance · Cooking oil subsidy",
    url: "articles/cooking-oil-subsidy-review.html",
    featured: false
  },
  {
    id: "cooking-oil-subsidy-review-zh",
    title: "一包RM2.50的食油，十年未完成的改革",
    summary: "内阁近十年前就定下把津贴食油配额从每月60,000吨降到45,000吨，却没有期限。翻查2016至2026年的国会记录，看政府在每个阶段知道什么、怎样解释，以及这笔每年近20亿令吉的津贴为何迟迟没有重新检讨。",
    date: "2026-12-18",
    dateDisplay: "18 Dec 2026",
    lang: "中文",
    category: "Governance",
    topic: "治理 · 食油津贴",
    url: "articles/cooking-oil-subsidy-review-zh.html",
    featured: false
  },
  {
    id: "cooking-oil-subsidy-review-bm",
    title: "Minyak Masak Paket RM2.50 dan Semakan yang Tertangguh Sedekad",
    summary: "Jemaah Menteri memutuskan hampir sedekad lalu untuk mengurangkan kuota minyak masak bersubsidi daripada 60,000 kepada 45,000 tan sebulan, tetapi tanpa tarikh sasaran. Hansard 2016 hingga 2026 menunjukkan apa yang kerajaan tahu pada setiap peringkat, bagaimana ia menjelaskan keputusannya, dan kenapa subsidi hampir RM2 bilion setahun ini lambat disemak.",
    date: "2026-12-18",
    dateDisplay: "18 Dec 2026",
    lang: "BM",
    category: "Governance",
    topic: "Tadbir urus · Subsidi minyak masak",
    url: "articles/cooking-oil-subsidy-review-bm.html",
    featured: false
  },
  {
    id: "sarawak-2026-majorities-en",
    title: "Bigger Majorities, Same Vote Share: What Really Happened in Sarawak's Urban Seats",
    summary: "GPS's majority in Pelawan went from 100 to 6,805 votes, yet DAP's combined share in three Sibu and Miri seats only moved from 29.0% to 28.8%. Three charts on what the third parties left behind.",
    date: "2026-12-15",
    dateDisplay: "15 Dec 2026",
    lang: "EN",
    category: "Electoral Politics",
    topic: "Sarawak · Majorities",
    url: "articles/sarawak-2026-majorities.html",
    featured: true
  },
  {
    id: "sarawak-2026-majorities-zh",
    title: "多数票暴涨，得票率不变：砂拉越城市选区的选票重组",
    summary: "柏拉旺GPS多数票从100票扩大到6,805票，行动党在三区的合计得票率却只从29.0%变为28.8%。三张图看第三党退出后的选票重组。",
    date: "2026-12-15",
    dateDisplay: "15 Dec 2026",
    lang: "中文",
    category: "Electoral Politics",
    topic: "砂拉越 · 多数票",
    url: "articles/sarawak-2026-majorities-zh.html",
    featured: false
  },
  {
    id: "sarawak-2026-majorities-bm",
    title: "Majoriti Melonjak, Peratusan Undi Kekal: Apa Sebenarnya Berlaku di Kerusi Bandar Sarawak",
    summary: "Majoriti GPS di Pelawan naik daripada 100 kepada 6,805 undi, tetapi peratusan undi DAP di tiga kerusi Sibu dan Miri hanya berubah daripada 29.0% kepada 28.8%. Tiga carta tentang undi yang ditinggalkan parti ketiga.",
    date: "2026-12-15",
    dateDisplay: "15 Dec 2026",
    lang: "BM",
    category: "Electoral Politics",
    topic: "Sarawak · Majoriti",
    url: "articles/sarawak-2026-majorities-bm.html",
    featured: false
  },
  {
    id: "sarawak-2026-dap-seats-en",
    title: "More Seats, Smaller Base: What Sarawak 2026 Really Says About DAP",
    summary: "DAP won 3 seats instead of 2, but GPS's share of the vote in DAP's 14 seats jumped from 44.5% to 59.4%. Nine charts on Kuching, Sibu and the voters who stayed home.",
    date: "2026-12-13",
    dateDisplay: "13 Dec 2026",
    lang: "EN",
    category: "Electoral Politics",
    topic: "Sarawak · DAP",
    url: "articles/sarawak-2026-dap-seats.html",
    featured: false
  },
  {
    id: "sarawak-2026-dap-seats-zh",
    title: "席位多了，基本盘却小了：2026砂拉越州选对DAP真正意味着什么",
    summary: "DAP从2席增至3席，但在DAP竞选的14个选区，GPS得票率从44.5%升至59.4%。九张图看古晋、诗巫和没去投票的新选民。",
    date: "2026-12-13",
    dateDisplay: "13 Dec 2026",
    lang: "中文",
    category: "Electoral Politics",
    topic: "砂拉越 · DAP",
    url: "articles/sarawak-2026-dap-seats-zh.html",
    featured: false
  },
  {
    id: "sarawak-2026-dap-seats-bm",
    title: "Lebih Kerusi, Asas Lebih Kecil: Apa Sebenarnya Makna PRN Sarawak 2026 bagi DAP",
    summary: "DAP menang 3 kerusi berbanding 2, tetapi undi GPS di 14 kerusi DAP melonjak daripada 44.5% kepada 59.4%. Sembilan carta tentang Kuching, Sibu dan pengundi yang tidak keluar mengundi.",
    date: "2026-12-13",
    dateDisplay: "13 Dec 2026",
    lang: "BM",
    category: "Electoral Politics",
    topic: "Sarawak · DAP",
    url: "articles/sarawak-2026-dap-seats-bm.html",
    featured: false
  },
  {
    id: "johor-new-voters-en",
    title: "New Voters, Old Divides: Malaysia Added Millions of Voters. Did They Turn Up?",
    summary: "Johor's voter list grew 43%, yet fewer people voted. Seven charts on what Undi18 really changed.",
    date: "2026-12-13",
    dateDisplay: "13 Dec 2026",
    lang: "EN",
    category: "Electoral Politics",
    topic: "Johor · Undi18",
    url: "articles/johor-new-voters.html",
    featured: false
  },
  {
    id: "johor-new-voters-zh",
    title: "新选民，旧分野：大马选民册多了数百万人，他们去投票了吗？",
    summary: "柔佛选民册增长43%，投票的人却更少了。七张图看懂18岁投票真正改变了什么。",
    date: "2026-12-13",
    dateDisplay: "13 Dec 2026",
    lang: "中文",
    category: "Electoral Politics",
    topic: "柔佛 · 18岁投票",
    url: "articles/johor-new-voters-zh.html",
    featured: false
  },
  {
    id: "johor-new-voters-bm",
    title: "Pengundi Baharu, Jurang Lama: Berjuta-juta Nama Ditambah. Adakah Mereka Keluar Mengundi?",
    summary: "Daftar pemilih Johor bertambah 43%, tetapi lebih sedikit yang mengundi. Tujuh carta tentang apa yang sebenarnya diubah oleh Undi18.",
    date: "2026-12-13",
    dateDisplay: "13 Dec 2026",
    lang: "BM",
    category: "Electoral Politics",
    topic: "Johor · Undi18",
    url: "articles/johor-new-voters-bm.html",
    featured: false
  },
  {
    id: "johor-adun-sentiment-en",
    title: "Johor ADUN Performance: A Sentiment Study",
    summary: "Analyzing how Johor's state assemblymen are perceived across social media platforms.",
    date: "2026-05-02",
    dateDisplay: "2 May 2026",
    lang: "EN",
    category: "Sentiment Analysis",
    topic: "Johor · ADUN",
    url: "articles/johor-adun-sentiment.html",
    featured: false
  },
  {
    id: "johor-adun-sentiment-zh",
    title: "柔佛州议员表现：情感分析研究",
    summary: "通过社交媒体数据，分析柔佛州议员在民间的口碑与讨论热度。",
    date: "2026-05-02",
    dateDisplay: "2 May 2026",
    lang: "中文",
    category: "Sentiment Analysis",
    topic: "柔佛 · 州议员",
    url: "articles/johor-adun-sentiment-zh.html",
    featured: false
  },
  {
    id: "johor-adun-sentiment-bm",
    title: "Prestasi ADUN Johor: Kajian Sentimen",
    summary: "Menganalisis persepsi rakyat terhadap ADUN Johor melalui data media sosial.",
    date: "2026-05-02",
    dateDisplay: "2 May 2026",
    lang: "BM",
    category: "Sentiment Analysis",
    topic: "Johor · ADUN",
    url: "articles/johor-adun-sentiment-bm.html",
    featured: false
  },
  {
    id: "umno-ns-crisis-en",
    title: "UMNO Negeri Sembilan Crisis: What 2,223 Comments Tell Us",
    summary: "Sentiment analysis of public reaction to UMNO NS withdrawing support for the PKR Menteri Besar.",
    date: "2026-04-28",
    dateDisplay: "28 Apr 2026",
    lang: "EN",
    category: "Sentiment Analysis",
    topic: "UMNO · N9",
    url: "articles/umno-ns-mb-sentiment.html",
    featured: false
  },
  {
    id: "umno-ns-crisis-zh",
    title: "森美兰UMNO危机：2223条评论说明了什么",
    summary: "民间叙事早于政党声明形成——数据告诉我们的比政治人物承认的更多。",
    date: "2026-04-28",
    dateDisplay: "28 Apr 2026",
    lang: "中文",
    category: "Sentiment Analysis",
    topic: "UMNO · 森美兰",
    url: "articles/umno-ns-mb-sentiment-zh.html",
    featured: false
  },
  {
    id: "umno-ns-crisis-bm",
    title: "Krisis UMNO Negeri Sembilan: Apa Yang 2,223 Komen Beritahu Kita",
    summary: "Naratif awam telah terbentuk sebelum mana-mana parti mengeluarkan kenyataan rasmi.",
    date: "2026-04-28",
    dateDisplay: "28 Apr 2026",
    lang: "BM",
    category: "Sentiment Analysis",
    topic: "UMNO · N9",
    url: "articles/umno-ns-mb-sentiment-bm.html",
    featured: false
  }
];