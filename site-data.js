// TuTStudio 门户唯一数据源
// 发版只需两步：1) 更新 repoVersions 与 meta.updatedAt；2) 在 releases 顶部追加 1 条人话摘要。
// 严禁写入私有项目名、成员信息、机器路径或内部敏感词。
window.TUTSTUDIO_DATA = {
  meta: {
    title: "TuTStudio · 团队科研与写作工作台",
    eyebrow: "TuTStudio",
    headlineLine1: "把团队的科研体系，",
    headlineLine2: "直接装进你的 AI。",
    subtitle: "调研、写稿、画图、汇报——不用记目录，开口就能用。",
    updatedAt: "2026-12-16",
    syncPrompt: "帮我同步团队更新",
    setupPrompt: "帮我完成首次配置",
    cloneCmd: 'for repo in AgentProfile ExperienceHub Tuiqiao PaperFigure PPTLab; do git clone "https://github.com/TuTStudio/$repo.git" "TuTStudio/$repo" || break; done'
  },

  repoVersions: [
    { name: "ExperienceHub", version: "v1.8.0", role: "经验大脑" },
    { name: "Tuiqiao", version: "v1.5.0", role: "研文工坊" },
    { name: "AgentProfile", version: "v2.5.0", role: "自动总管" },
    { name: "PaperFigure", version: "v2.0.0", role: "科研绘图" },
    { name: "PPTLab", version: "v1.0.0", role: "学术汇报" }
  ],

  scenarios: [
    {
      id: "research",
      tabLabel: "开题与实验",
      stageTag: "Tuiqiao · 研究轨",
      title: "先看清赛道，再动手跑实验。",
      summary: "立项防撞车，指标涨不动时先找真根因，不再盲调超参。",
      points: [
        { key: "6 项调研尺子", desc: "先摸清近 90 天进展、原文口径与最简基线" },
        { key: "四维根因排障", desc: "按算法、表征、数据、工程逐层定位瓶颈" },
        { key: "专项实验选型", desc: "覆盖离线安全决策、极值复核与多阶段训练" }
      ],
      primaryPrompt: "帮我按 6 项调研尺子，看这个新方向值不值得做",
      extraPrompt: "实验指标涨不动了，按四维清单帮我排查根因",
      modules: "ExperienceHub · Tuiqiao"
    },
    {
      id: "paper",
      tabLabel: "写论文",
      stageTag: "Tuiqiao · 论文轨",
      title: "先搭好终稿，再稳稳换真数。",
      summary: "双窗口分工互不覆盖，投稿前自动查漏数、核 PDF、写回复。",
      points: [
        { key: "10 行双轨看板", desc: "研究结论一有反转立刻亮灯，绝不改乱论文稿" },
        { key: "换数自动对账", desc: "先用模拟数据打通结构，真数替换自动防漏改" },
        { key: "24 问红队终审", desc: "投稿前验真主稿 PDF，同步支持 Rebuttal 回复" }
      ],
      primaryPrompt: "帮我查一下当前项目的研文双轨状态",
      extraPrompt: "按 24 问清单，帮我对这篇论文做投稿前红队自审",
      modules: "Tuiqiao · ExperienceHub"
    },
    {
      id: "grant",
      tabLabel: "写本子",
      stageTag: "Tuiqiao · 独立本子流程",
      title: "先吃透指南，再逐栏写立意。",
      summary: "确保科学问题、技术路线、预算与进度表前后严丝合缝。",
      points: [
        { key: "指南要点拆解", desc: "先对齐评审关注点与核心科学问题再动笔" },
        { key: "全栏联动核对", desc: "立项依据、研究内容、甘特图与预算口径统一" },
        { key: "多轮审改润色", desc: "逐段查逻辑断层与参考文献格式规范" }
      ],
      primaryPrompt: "帮我拆解这份基金指南，先拟一版立意与大纲",
      extraPrompt: "通读这份申请书初稿，查逻辑断层和预算不一致",
      modules: "Tuiqiao · ExperienceHub"
    },
    {
      id: "figure",
      tabLabel: "画科研图",
      stageTag: "PaperFigure · 按需调用",
      title: "按顶会样板，直接套模板出图。",
      summary: "告别盲调配色和文字重叠，正文图与附录表各司其职。",
      points: [
        { key: "按关系选图型", desc: "趋势、对比、权衡、架构直接匹配顶会样板" },
        { key: "14 套护栏模板", desc: "内置防遮挡、控字号的 LaTeX 与 Python 代码" },
        { key: "本地参考图库", desc: "按需同步 253 份参考原图，浏览器一键筛选" }
      ],
      primaryPrompt: "我想画消融与权衡对比图，帮我查 PaperFigure 选模板",
      extraPrompt: "按发表级标准审一下这张图的配色、留白和文字遮挡",
      modules: "PaperFigure · ExperienceHub"
    },
    {
      id: "ppt",
      tabLabel: "做 PPT",
      stageTag: "PPTLab · 按需调用",
      title: "从论文出发，直出可编辑幻灯片。",
      summary: "按故事线排布组会与答辩结构，也能把旧截图还原成可编辑页。",
      points: [
        { key: "拒绝整页堆字", desc: "先把论文讲成清晰故事线，再生成清爽页面" },
        { key: "自动渲染质检", desc: "7 条命令一站完成构建、溢出检查与改稿对比" },
        { key: "截图无损重建", desc: "支持把扫描稿、PDF 或旧图还原为对象级 PPTX" }
      ],
      primaryPrompt: "基于这篇论文做一份 12 分钟组会大纲，并生成可编辑 PPTX",
      extraPrompt: "把这几张汇报截图重建为对象级可编辑 PPT 页面",
      modules: "PPTLab · ExperienceHub"
    },
    {
      id: "engineering",
      tabLabel: "工程与同步",
      stageTag: "AgentProfile · 脚手架与同步",
      title: "目录秒定型，好经验全队共享。",
      summary: "新开课题三秒分清代码与数据边界，一句话同步全队最新能力。",
      points: [
        { key: "科研工程脚手架", desc: "代码、草稿、大体积数据隔离清晰，干净入库" },
        { key: "算力与读盘经验", desc: "多卡并发、断点续跑与百 GB 数据迁移避坑指南" },
        { key: "一键同步与回流", desc: "说一句同步拿最新能力，新经验脱敏提 PR 共享" }
      ],
      primaryPrompt: "我要开新课题，按团队科研脚手架帮我规划目录",
      extraPrompt: "帮我同步团队更新",
      modules: "AgentProfile · ExperienceHub"
    }
  ],

  releases: [
    {
      date: "2026-12-16",
      repo: "ExperienceHub",
      version: "v1.8.0",
      title: "开题有了 6 项尺子，排障先查根因。",
      summary: "新增开题领域地图尺子、四维根因排障清单、离线安全实验选型页，以及百 GB 特征表跨机迁移评估。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.8.0"
    },
    {
      date: "2026-12-16",
      repo: "Tuiqiao",
      version: "v1.5.0",
      title: "双轨 10 行看板上线，投稿前自动验真 PDF。",
      summary: "研究与论文窗口分账记录互不覆盖；自动抓出正文与绘图脚本里的漏记账数字，四向锁定主稿 PDF 防交错稿。",
      url: "https://github.com/TuTStudio/Tuiqiao/releases/tag/v1.5.0"
    },
    {
      date: "2026-12-15",
      repo: "ExperienceHub",
      version: "v1.7.0",
      title: "全库补齐适用前提，实验取舍有了决策卡。",
      summary: "明确每条经验的适用边界防止死套；新增关键实验取舍四栏卡、初期广度快试与不事后补样纪律。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.7.0"
    },
    {
      date: "2026-12-14",
      repo: "AgentProfile",
      version: "v2.5.0",
      title: "五大科研技能全部接通，一句话安全同步。",
      summary: "正式接入科研探索技能，与论文、本子、绘图、PPT 技能自动协作；同步全部仓库绝不覆盖本地草稿。",
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.5.0"
    },
    {
      date: "2026-12-14",
      repo: "Tuiqiao",
      version: "v1.4.0",
      title: "改稿按影响分流，研文变更有了沟通桥。",
      summary: "表层轻修免重审、重大改口径必对依据；引入研文变更桥，把研究结论的反转有序传给论文。",
      url: "https://github.com/TuTStudio/Tuiqiao/releases/tag/v1.4.0"
    },
    {
      date: "2026-12-13",
      repo: "PaperFigure",
      version: "v2.0.0",
      title: "顶会图库索引与 14 套带护栏模板就绪。",
      summary: "离线提供顶会拆解卡与发表级代码模板，支持按需同步 253 份参考原图并在本地浏览器可视化选图。",
      url: "https://github.com/TuTStudio/PaperFigure/releases/tag/v2.0.0"
    },
    {
      date: "2026-12-13",
      repo: "PPTLab",
      version: "v1.0.0",
      title: "7 条命令，直出可编辑学术 PPTX。",
      summary: "支持从结构化提纲生成清爽汇报、自动渲染核查页面溢出，并将模板引擎与个人汇报工作区彻底隔离。",
      url: "https://github.com/TuTStudio/PPTLab/releases/tag/v1.0.0"
    }
  ],

  onboardingSteps: [
    {
      step: "1",
      title: "克隆 5 个仓库",
      desc: "并排放进同一个 TuTStudio/ 目录。",
      copyLabel: "复制克隆命令",
      copyType: "cloneCmd"
    },
    {
      step: "2",
      title: "一句话配置好",
      desc: "在 AgentProfile/ 里对 AI 发启动口令。",
      copyLabel: "复制启动口令",
      copyType: "setupPrompt"
    },
    {
      step: "3",
      title: "开口即用，随时同步",
      desc: "看到更新公告，发一句同步口令即可。",
      copyLabel: "复制同步口令",
      copyType: "syncPrompt"
    }
  ]
};
