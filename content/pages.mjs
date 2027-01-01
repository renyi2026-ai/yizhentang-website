// 每个主题一页。en / zh 一一对应。新增一页（PCOS、更年期……）就是在这里多加一段。
const b = (en, zh) => ({ en, zh });

// 四个阶段：备孕页和周期页共用
export const phases = {
  h: b("Why I don't needle the same way every week", "为什么每个星期扎针都不一样"),
  p: b("In Chinese medicine, each part of the month has its own job, so treatment follows where you are in it.",
       "在中医里，一个月的每一段都有自己的活儿，所以治疗跟着你走到哪一段来定。"),
  items: [
    { w: b("Period", "月经期"), t: b("Let it flow", "让它流干净"), p: b("The old lining lets go. It's not the week to push through.", "旧的内膜落下来。这不是硬撑的一个星期。") },
    { w: b("After your period", "月经后"), t: b("Refill", "往回补"), p: b("Blood and yin build up again. Food and sleep do more here than needles can.", "血和阴重新蓄起来。这时候，吃好睡好比扎针管用。") },
    { w: b("Ovulation", "排卵"), t: b("Keep qi moving", "让气动起来"), p: b("Yin turns into yang. A calmer mind and a little movement both suit these days.", "阴转成阳。心静一点，身体动一动，都适合这几天。") },
    { w: b("After ovulation", "排卵后"), t: b("Keep it warm", "把屋子烧暖"), p: b("Yang takes over. If you might be pregnant, tell me before we start, so I can choose differently.", "换阳上场。如果可能怀上了，开始前先告诉我，我会换个扎法。") }
  ]
};

export const pages = [
{
  file: "trying-to-conceive.html", col: "ttc", phases: true,
  nav: b("Trying to conceive", "备孕"),
  title: "Trying to conceive | Yi Ren, Acupuncturist, Brisbane",
  desc: "Short animated videos on eggs, ovulation, temperature charts and stress, and what an acupuncture visit looks like when you're trying for a baby. Brisbane, in English and Mandarin.",
  h1: b("Trying to conceive", "备孕"),
  lead: b("Little Egg explains one thing at a time, in about a minute. Watch in order, or go straight to the question that's been on your mind.",
          "小卵一次只讲一件事，一分钟左右。可以按顺序看，也可以直接点你最想知道的那一个。"),
  sec: {
    h: b("What I'll ask you about", "来的时候，我会问什么"),
    items: [
      { t: b("Your cycle", "你的周期"), p: b("When your period comes, how many days it stays, and whether that holds from month to month.", "月经什么时候来，来几天，每个月是不是差不多。") },
      { t: b("Your fertile signs", "快排卵的信号"), p: b("Stretchy, egg-white discharge usually means ovulation is close. If you hardly ever see it, tell me.", "分泌物像蛋清、能拉丝，通常说明快排卵了。如果很少见到，告诉我。") },
      { t: b("Your temperature chart", "体温表"), p: b("I'll often ask you to take your temperature every morning and bring me the chart. I look at two or three months together.", "我常会请你每天早上量体温，来的时候把表带给我。我会把两三个月放在一起看。") },
      { t: b("Tests so far, for both of you", "两个人都查过什么"), p: b("“Normal” depends on what was checked. I'll ask about the tubes, hormones and a semen analysis, and what's worth raising with your GP.", "“都正常”，要看查的是哪些。我会问输卵管、激素和精液检查，再说说哪些值得跟家庭医生提。") },
      { t: b("Sleep, and the last few weeks", "睡眠，和最近这几个星期"), p: b("Chinese medicine links the heart and the womb. So I ask how you sleep, and what's been weighing on you.", "中医说心和胞宫相通。所以我会问你睡得好不好，最近有什么压在心上。") }
    ]
  },
  doc: {
    h: b("See your GP as well", "这些情况，也要去看家庭医生"),
    items: [
      b("Before you start trying, or as early as you can. They'll go through folic acid, vaccinations and screening.", "开始备孕之前，或者越早越好。家庭医生会跟你谈叶酸、疫苗和筛查。"),
      b("You've been trying for 12 months, or for 6 months if you're over 35.", "已经试了 12 个月；如果你超过 35 岁，是 6 个月。"),
      b("Your period hasn't come for three months.", "三个月没来月经。"),
      b("Your temperature stays very low all month. It can be worth checking your thyroid.", "体温整个月都很低，可以查一查甲状腺。"),
      b("Your temperature has been up for more than 16 days and there's no period. Do a pregnancy test first.", "高温超过 16 天还没来月经，先验个孕。")
    ]
  },
  res: {
    h: b("What the research says", "研究怎么说"),
    p: [
      b("I'd rather you hear this from me. There isn't good enough evidence to say that acupuncture improves fertility, or that it raises your chance of a baby with IVF.",
        "这一点，我想自己先告诉你：目前没有足够好的证据，能说针灸可以提高生育力，或者提高试管的成功率。"),
      b("In a large trial across 16 IVF centres in Australia and New Zealand, 848 women were given either acupuncture or a sham version. Live birth rates were 18.3% and 17.8%, which is no real difference.",
        "澳洲和新西兰 16 家试管中心做过一项大型试验，848 位做试管的女性，一组真针灸，一组假针灸。活产率是 18.3% 和 17.8%，没有实质差别。"),
      b("So what I offer is care alongside your doctor or clinic: time to go through your whole month, help reading your own signs, and somewhere to lie down where nobody needs anything from you.",
        "所以我能给的，是和你的医生、诊所一起照顾你：有时间把整个月理一遍，帮你看懂自己的信号，还有一个可以躺下来、谁也不找你的地方。")
    ]
  },
  faq: [
    { q: b("Can acupuncture help me get pregnant?", "针灸能帮我怀上吗？"),
      a: b("I can't promise that, and I'd be careful of anyone who does. I can help you understand your cycle, and look after how you sleep, feel and cope while you and your doctor work on the rest.", "我没办法这样保证，也请你小心这样保证的人。我可以帮你看懂自己的周期，照顾你的睡眠、情绪和状态，其他的由你和医生一起来做。") },
    { q: b("I'm doing IVF. Can I still come?", "我在做试管，还可以来吗？"),
      a: b("Yes, alongside your clinic. Let your fertility team know, and bring me your calendar so we can work around scans, egg collection and transfer. It doesn't replace anything they've asked you to do.", "可以，和诊所配合着来。先告诉你的生殖医生，再把日程带给我，我们避开超声、取卵和移植的安排。它不能代替诊所让你做的任何一步。") },
    { q: b("Should my partner come too?", "伴侣要一起来吗？"),
      a: b("If they'd like to. Sperm take around three months to make, so it helps to think ahead together. A semen analysis through your GP is a simple early test.", "愿意的话可以一起。精子大约要三个月才长成，所以两个人一起提前准备更好。请家庭医生开一个精液检查，是很简单的第一步。") },
    { q: b("When in my cycle should I book?", "该约在周期的哪一天？"),
      a: b("Any day is fine for a first visit. After that, I like the week after your period and the few days around ovulation.", "第一次来，哪天都可以。之后我比较喜欢月经刚走的那个星期，还有排卵前后那几天。") }
  ],
  refs: [
    ["Smith CA, et al. Effect of acupuncture vs sham acupuncture on live births among women undergoing in vitro fertilization. JAMA, 2018.", "https://pubmed.ncbi.nlm.nih.gov/29800212/"],
    ["Healthdirect Australia. Planning for your pregnancy.", "https://www.healthdirect.gov.au/planning-for-your-pregnancy"],
    ["NSW Government. If you are trying to get pregnant.", "https://www.nsw.gov.au/family-and-relationships/having-children/having-a-baby/before-you-are-pregnant/if-you-are-trying-to-get-pregnant"]
  ],
  rel: ["periods.html", "pms.html"]
},
{
  file: "periods.html", col: "cycle", phases: true,
  nav: b("Your cycle and periods", "月经与周期"),
  title: "Your cycle and periods | Yi Ren, Acupuncturist, Brisbane",
  desc: "Is my period normal? Short animated videos that follow one month, from period pain and light flow to ovulation, with a Chinese medicine view and when to see your doctor.",
  h1: b("Your cycle and periods", "月经与周期"),
  lead: b("Too light, too heavy, sore, late, or just different from your friends'. Follow one whole month with Little Egg and see where yours fits.",
          "太少、太多、疼、晚了，或者只是跟别人不一样。跟着小卵走完一个月，看看你的在哪里。"),
  sec: {
    h: b("Five things I ask about your period", "关于月经，我会问五件事"),
    items: [
      { t: b("When does it come?", "什么时候来？"), p: b("I look at rhythm most of all. Travel, stress and short nights often show up here before you notice how tired you are.", "我最看重节奏。出远门、压力大、睡不够，常常是月经先变，你才发觉自己累了。") },
      { t: b("How many days?", "来几天？"), p: b("Three to seven days is common.", "三到七天都很常见。") },
      { t: b("How much?", "多不多？"), p: b("If it's light, I ask whether there was enough to fill up in the first place. If it's heavy, Chinese medicine looks for heat, or for qi too tired to hold.", "量少，我先问有没有蓄满过。量多，中医会看是不是热，或者气累了，拉不住。") },
      { t: b("What does it look like?", "是什么样子？"), p: b("Small clots can be normal. Bigger than a 50-cent coin is a reason to see your doctor.", "小血块可以是正常的。比 50 分硬币还大，就要去看医生。") },
      { t: b("How does it feel?", "什么感觉？"), p: b("Same pain, different reasons. Cold, a stressful month or not enough warmth can each lead me to different points.", "同样是疼，原因不一样。是寒，是压力，还是不够暖，选的穴位也不一样。") }
    ]
  },
  doc: {
    h: b("See your doctor first if", "这些情况，先去看医生"),
    items: [
      b("You bleed for more than 8 days, or between periods.", "出血超过 8 天，或者两次月经中间出血。"),
      b("You change a pad every hour or two, or pass clots bigger than a 50-cent coin.", "一两个小时就要换一片，或者血块比 50 分硬币还大。"),
      b("Your period hasn't come for three months.", "三个月没来月经。"),
      b("Painkillers don't help, you miss work or school, or sex hurts. Ask about endometriosis.", "止痛药没用，要请假，或者同房时疼。可以问问是不是子宫内膜异位症。"),
      b("You're always tired. Ask to have your iron checked.", "总是很累，请医生查一查铁。")
    ]
  },
  res: {
    h: b("What the research says", "研究怎么说"),
    p: [
      b("Period pain is the best studied part of this. A 2016 Cochrane review brought together 42 trials with 4,640 women, on acupuncture and acupressure.",
        "这里面研究得最多的是痛经。2016 年的 Cochrane 综述收了 42 个试验、4,640 位女性，包括针灸和指压。"),
      b("Some trials were promising, but the quality was low or very low, and the results against sham acupuncture didn't agree with each other. So we don't know yet.",
        "有些结果看起来不错，但证据质量低到很低，和假针灸比的结果也不一致。所以现在还不能下结论。"),
    ]
  },
  faq: [
    { q: b("Can I have acupuncture during my period?", "来月经的时候可以扎针吗？"),
      a: b("Yes. I'll ask how heavy and how sore it is that day, and choose from there.", "可以。我会先问当天量多不多、疼不疼，再决定怎么扎。") },
    { q: b("Mine has always been painful. Isn't that just me?", "我一直都疼，是不是体质就这样？"),
      a: b("Common doesn't mean you have to put up with it. If it stops your day, see your doctor as well as me, so nothing gets missed.", "常见，不等于就该忍。如果疼到做不了事，除了来找我，也去看医生，别漏掉什么。") },
    { q: b("What should I bring to a first visit?", "第一次来要带什么？"),
      a: b("The first day of your last two or three periods, any scan or blood results, and a list of what you're taking.", "最近两三次月经的第一天是哪天，做过的超声和抽血结果，还有正在吃的药和保健品。") }
  ],
  refs: [
    ["Smith CA, et al. Acupuncture for dysmenorrhoea. Cochrane Database of Systematic Reviews, 2016.", "https://www.cochrane.org/evidence/CD007854"]
  ],
  rel: ["pms.html", "trying-to-conceive.html"]
},
{
  file: "pms.html", col: "pms", phases: false,
  nav: b("PMS", "经前综合征"),
  title: "PMS, the week before your period | Yi Ren, Acupuncturist, Brisbane",
  desc: "Why PMS shows up in one week but builds over the whole month. A set of short animated videos, three common Chinese medicine patterns, and when to ask your doctor about PMDD.",
  h1: b("PMS: the week before your period", "经前综合征：来月经前的那个星期"),
  lead: b("Sore, bloated, short-tempered, or in tears over nothing. Then your period comes and it lifts. It's real, it's common, and it makes more sense once you've seen the rest of the month.",
          "胸胀、肚子胀、一点就着，或者一点小事就想哭。月经一来，又散了。它是真的，也很常见。看过整个月，才更容易看懂这一个星期。"),
  types: {
    h: b("Which one sounds like you?", "你比较像哪一种？"),
    p: b("These are the three I listen for. I don't needle them the same way.", "我会听的是这三种。扎针的方向，也不一样。"),
    rows: [
      { t: b("You snap", "一点就着"), n: b("It rushes up and out: a tight chest, sore breasts, a short fuse.", "往外冲：胸口闷，乳房胀，脾气急。"), c: b("Liver qi rising", "肝气往上冲"), d: b("Calm the liver first", "先让肝静下来") },
      { t: b("You go quiet", "闷着不说"), n: b("It stays in: you sigh a lot, and want to cry.", "憋在里面：老叹气，想哭。"), c: b("Liver qi stuck", "肝气闷着"), d: b("Get it moving", "让它动起来") },
      { t: b("You're running on empty", "累空了"), n: b("Pale and worn out, with a racing heart at night.", "脸色淡，很累，夜里心慌。"), c: b("Heart blood running low", "心血不足"), d: b("Build you up first", "先把你补回来") }
    ],
    cn: b("In Chinese medicine", "中医怎么看"), cd: b("Where I start", "我从哪里开始")
  },
  sec: {
    h: b("Two months of notes tell us a lot", "先记两个月"),
    items: [
      { t: b("The day it starts", "哪天开始"), p: b("And what comes first: mood, breasts, belly or sleep.", "最先来的是什么：情绪、胸胀、肚子，还是睡眠。") },
      { t: b("The day it lifts", "哪天散掉"), p: b("PMS usually eases once your period arrives. If it doesn't, that's worth knowing.", "经前综合征通常月经来了就会缓下来。如果没有，这一点很重要。") },
      { t: b("How the other three weeks went", "另外三个星期怎么过的"), p: b("Late nights, skipped meals and no real break tend to show up here. So I don't only look at the one bad week.", "熬夜、跳餐、一直没歇过，常常在这时候冒出来。所以我不只看难受的这一个星期。") }
    ]
  },
  doc: {
    h: b("See your doctor if", "这些情况，要去看医生"),
    items: [
      b("It gets in the way of work, study or home.", "影响到工作、学习或家里。"),
      b("You feel low all month, not only before your period. Depression and thyroid trouble can look a lot like PMS.", "不只是经前，整个月都低落。抑郁和甲状腺的问题，有时看起来很像经前综合征。"),
      b("Everything goes dark each month. Ask about PMDD, a more severe form of PMS, and don't wait for next month to do it.", "每个月都会整个人暗下来。问问医生是不是经前焦虑障碍（PMDD），也就是更重的经前综合征，不要再等一个月。")
    ]
  },
  res: {
    h: b("What the research says", "研究怎么说"),
    p: [
      b("A 2018 Cochrane review found only five small trials, 277 women in all. Acupuncture did somewhat better than sham acupuncture, but the quality of the evidence was low or very low.",
        "2018 年的 Cochrane 综述只找到五个小试验，一共 277 人。针灸比假针灸好一些，但证据质量低到很低。"),
      b("So I'd call it promising, not proven. It can sit alongside what your doctor recommends, and shouldn't replace it.",
        "所以我会说：有希望，但还没有被证实。可以和医生的建议配合着来，不能代替它。")
    ]
  },
  faq: [
    { q: b("Isn't it just hormones?", "不就是激素吗？"),
      a: b("Hormones are part of it. Two of them climb after ovulation, then drop together. Some people hardly notice, and others feel all of it.", "激素是一部分。排卵以后有两种激素升上去，又一起掉下来。有人几乎没感觉，有人每一点都感觉得到。") },
    { q: b("When in my cycle should I book?", "该约在周期的哪一天？"),
      a: b("You don't have to wait for the bad week. How you go through the other three matters just as much, so any day is a fine place to begin.", "不用等到难受的那个星期。另外三个星期怎么过，一样重要，哪天开始都可以。") },
    { q: b("I take the pill or an antidepressant. Can I still come?", "我在吃避孕药或抗抑郁药，可以来吗？"),
      a: b("Yes. Keep taking it, tell me what it is, and talk to your GP before you change anything.", "可以。照常吃，告诉我是什么药，要改动先跟家庭医生商量。") }
  ],
  refs: [
    ["Armour M, et al. Acupuncture and acupressure for premenstrual syndrome. Cochrane Database of Systematic Reviews, 2018.", "https://pubmed.ncbi.nlm.nih.gov/30105749/"],
    ["Healthdirect Australia. Premenstrual dysphoric disorder (PMDD).", "https://www.healthdirect.gov.au/conditions/female-health/premenstrual-dysphoric-disorder-pmdd"]
  ],
  rel: ["periods.html", "trying-to-conceive.html"]
}
];

// 妇科总页：按人生阶段排。live = 已有页面；没有 file 的是以后要加的
export const hub = {
  file: "womens-health.html",
  nav: b("Women's health", "妇科"),
  title: "Women's health | Yi Ren, Acupuncturist, Brisbane",
  desc: "Guides and short animated videos on periods, PMS and trying to conceive, from an AHPRA-registered acupuncturist in Brisbane. In English and Mandarin.",
  h1: b("Women's health", "妇科与女性健康"),
  lead: b("Your body changes what it needs, month by month and stage by stage. Start with where you are now.",
          "每个月、每个阶段，身体要的都不一样。从你现在的位置开始看。"),
  stages: [
    { t: b("Every month", "每个月"), p: b("Pain, flow, timing and the week before.", "疼不疼，多不多，准不准，还有来之前的那个星期。"),
      l: [ { file: "periods.html", n: 7 }, { guide: "period-pain" }, { file: "pms.html", n: 5 }, { guide: "pcos" }, { t: b("Endometriosis", "子宫内膜异位症") } ] },
    { t: b("Trying for a baby", "想要宝宝"), p: b("Finding your days, reading your signs, and care alongside your clinic.", "找到自己的日子，看懂身体的信号，和诊所配合着来。"),
      l: [ { file: "trying-to-conceive.html", n: 7 }, { t: b("Alongside IVF", "配合试管婴儿（IVF）") } ] },
    { t: b("Pregnancy and after birth", "孕期与产后"), p: b("Alongside your GP, midwife or obstetrician.", "和你的家庭医生、助产士或产科医生一起。"),
      l: [ { t: b("Pregnancy", "孕期") }, { t: b("After birth", "产后") } ] },
    { t: b("Perimenopause and menopause", "更年期"), p: b("Sleep, heat, mood, and a body that's changing its rhythm.", "睡眠、潮热、情绪，还有正在换节奏的身体。"),
      l: [ { t: b("Perimenopause and menopause", "围绝经期与更年期") } ] }
  ]
};
