// TuTStudio 门户唯一数据源
// 发版只需两步：1) 更新 repoVersions 与 meta.updatedAt；2) 在 releases 顶部追加 1 条人话摘要。
// 严禁写入私有项目名、成员信息、机器路径或内部敏感词。
window.TUTSTUDIO_DATA = {
  meta: {
    title: "TuTStudio · 团队科研与写作工作台",
    eyebrow: "TuTStudio",
    headlineLine1: "把团队的科研体系，",
    headlineLine2: "直接装进你的 AI。",
    subtitle: "科研写作、科研绘图、学术汇报——三大能力开口就能用。",
    updatedAt: "2026-12-16",
    syncPrompt: "帮我同步团队更新",
    setupPrompt: "帮我完成首次配置",
    scaffoldPrompt: "我要开新课题，按团队科研脚手架帮我规划目录",
    cloneCmd: 'for repo in AgentProfile ExperienceHub Tuiqiao PaperFigure PPTLab; do git clone "https://github.com/TuTStudio/$repo.git" "TuTStudio/$repo" || break; done'
  },

  repoVersions: [
    { name: "ExperienceHub", version: "v1.8.0", role: "经验大脑" },
    { name: "Tuiqiao", version: "v1.5.0", role: "科研与写作" },
    { name: "AgentProfile", version: "v2.5.0", role: "自动调度" },
    { name: "PaperFigure", version: "v2.0.0", role: "科研绘图" },
    { name: "PPTLab", version: "v1.0.0", role: "学术汇报" }
  ],

  tuiqiaoModes: [
    {
      id: "research",
      tabLabel: "开题与实验",
      trackLabel: "研究轨 · 允许试错与止损",
      title: "先看清赛道，再动手跑实验。",
      summary: "立项防撞车，指标涨不动时先找真根因，不再盲调超参。",
      points: [
        { key: "6 项调研尺子", desc: "先摸清近 90 天进展、原文口径与最简基线" },
        { key: "四维根因排障", desc: "按算法、表征、数据、工程逐层定位瓶颈" },
        { key: "专项实验选型", desc: "覆盖离线安全决策、极值复核与多阶段训练" }
      ],
      primaryPrompt: "帮我按 6 项调研尺子，看这个新方向值不值得做",
      extraPrompt: "指标涨不动了，按四维清单帮我排查根因"
    },
    {
      id: "paper",
      tabLabel: "写论文",
      trackLabel: "论文轨 · 线性收敛与验真",
      title: "先搭好终稿，再稳稳换真数。",
      summary: "双窗口分账互不覆盖，投稿前自动查漏数、验 PDF、写回复。",
      points: [
        { key: "10 行双轨看板", desc: "研究结论一有反转立刻亮灯，绝不改乱论文稿" },
        { key: "换数自动对账", desc: "先用模拟数据打通框架，真数替换自动防漏改" },
        { key: "24 问红队终审", desc: "投稿前四向验真主稿 PDF，同步支持 Rebuttal" }
      ],
      primaryPrompt: "帮我查一下当前项目的研文双轨状态",
      extraPrompt: "按 24 问清单，帮我对这篇论文做投稿前红队自审"
    },
    {
      id: "grant",
      tabLabel: "写本子",
      trackLabel: "独立申请书流程 · 不占双轨",
      title: "先吃透指南，再逐栏写立意。",
      summary: "让科学问题、技术路线、预算与甘特图前后严丝合缝。",
      points: [
        { key: "指南要点拆解", desc: "先对齐资助方关注点与核心科学问题再动笔" },
        { key: "全栏联动核对", desc: "立项依据、研究内容、预算与进度口径统一" },
        { key: "多轮审改润色", desc: "逐段查逻辑断层与参考文献格式规范" }
      ],
      primaryPrompt: "帮我拆解这份基金指南，先拟一版立意与大纲",
      extraPrompt: "通读这份申请书初稿，查逻辑断层和预算不一致"
    }
  ],

  visualPillars: [
    {
      id: "pillar-figure",
      logicId: "figure",
      tone: "teal",
      kicker: "板块二 · PaperFigure",
      title: "科研绘图",
      summary: "按顶会样板选图型，直接套带排版护栏的代码模板。",
      points: [
        { key: "按关系选图型", desc: "趋势、对比、权衡、结构直接匹配顶会样板" },
        { key: "14 套护栏模板", desc: "内置防重叠、控字号的 LaTeX / Python 代码" },
        { key: "253 份参考图库", desc: "按需同步原图浏览筛选，配合实验表格规范" }
      ],
      primaryPrompt: "我想画消融与权衡对比图，帮我查 PaperFigure 选模板",
      extraPrompt: "按发表级标准审一下这张图的配色、留白和遮挡"
    },
    {
      id: "pillar-ppt",
      logicId: "ppt",
      tone: "amber",
      kicker: "板块三 · PPTLab",
      title: "学术汇报",
      summary: "从论文直出清爽可编辑 PPTX，也能无损还原旧截图。",
      points: [
        { key: "先理清故事线", desc: "按组会、开题、答辩节奏排布，拒绝整页堆字" },
        { key: "7 命令自动质检", desc: "一站完成构建、渲染预览、溢出检查与改稿对比" },
        { key: "截图无损重建", desc: "支持把扫描稿、PDF 或旧图还原为对象级 PPTX" }
      ],
      primaryPrompt: "基于这篇论文做一份 12 分钟组会大纲，并生成可编辑 PPTX",
      extraPrompt: "把这几张汇报截图重建为对象级可编辑 PPT 页面"
    }
  ],

  moduleLogics: {
    tuiqiao: {
      id: "tuiqiao",
      navLabel: "科研与写作",
      kicker: "板块一 · Tuiqiao 背后逻辑",
      tone: "blue",
      headline: "探索和写作彻底隔离，靠桥对账。",
      principle: "做研究天生要试错和推翻，写论文天生要收敛和统一；两件事分窗口独立记账，中间只走一座「研文桥」，就不会越写越乱。",
      flows: [
        {
          label: "研究轨（允许推翻、试错与止损）",
          steps: [
            { title: "R1 调研定界", desc: "6 项尺子看清赛道" },
            { title: "R2 搭快试底座", desc: "先打通最小闭环" },
            { title: "R3 孵化排障", desc: "四路孵化与四维查因" },
            { title: "R4 冻结真数", desc: "独立验收后才晋级" }
          ]
        },
        {
          type: "bridge",
          title: "⇄ 研文桥（两轨之间唯一通信口）",
          desc: "只传递进度、冻结真数、反转警报与反向实验需求；10 行只读看板随时对账，两轨永不互相改文件。"
        },
        {
          label: "论文轨（线性收敛、口径统一）",
          steps: [
            { title: "立意与模拟预演", desc: "先跑通终稿架子" },
            { title: "真数替换核销", desc: "双向自动查漏数" },
            { title: "24 问红队终审", desc: "主稿 PDF 四向验真" },
            { title: "投稿与 Rebuttal", desc: "逐条回应跨章联动" }
          ]
        },
        {
          label: "基金本子（独立申请书流程 · 不占双轨）",
          steps: [
            { title: "拆指南要点", desc: "先对齐评审关注点" },
            { title: "立意与路线", desc: "逐栏写科学问题" },
            { title: "预算与甘特图", desc: "口径进度前后一致" },
            { title: "多轮审改定稿", desc: "查断层与文献格式" }
          ]
        }
      ],
      guardrails: [
        { title: "防旧稿与单页图混过", desc: "投稿前强制四向绑定主稿 PDF 的路径、哈希、总页数与提交版本。" },
        { title: "防正文漏改或残留模拟词", desc: "自动扫描正文与绘图脚本中的未登记数字，未清零前禁止真数投稿。" }
      ],
      ctaLabel: "复制「查双轨状态」口令",
      ctaPrompt: "帮我查一下当前项目的研文双轨状态"
    },
    figure: {
      id: "figure",
      navLabel: "科研绘图",
      kicker: "板块二 · PaperFigure 背后逻辑",
      tone: "teal",
      headline: "先定图意，再对照顶会样板确定性出图。",
      principle: "好科研图不是靠反复手调颜色碰出来的——先明确图要证明什么关系，再选对应顶会图型，最后套带护栏的代码模板一次成型。",
      flows: [
        {
          label: "出图四步法",
          steps: [
            { title: "1. 定图意与关系", desc: "分清趋势/对比/权衡" },
            { title: "2. 查顶会拆解卡", desc: "浏览参考原图选型" },
            { title: "3. 套 14 套模板", desc: "自带排版防遮挡护栏" },
            { title: "4. 实尺寸验收", desc: "核字号配色与留白" }
          ]
        },
        {
          type: "note",
          title: "正文统计图 × 附录实验表分工",
          desc: "正文优先用高信息密度统计图讲清趋势与帕累托权衡，全量多维数字收进附录详表，避免正文挤成数字墙。"
        }
      ],
      guardrails: [
        { title: "防盲目凑图与文字重叠", desc: "14 套 LaTeX / Matplotlib 模板内置字号层级、图例避让与边距约束。" },
        { title: "防网盘大文件拖慢仓库", desc: "索引和代码模板全离线可用；253 份参考原图按需同步到本地浏览器筛选。" }
      ],
      ctaLabel: "复制「选图型与模板」口令",
      ctaPrompt: "我想画消融与权衡对比图，帮我查 PaperFigure 选模板"
    },
    ppt: {
      id: "ppt",
      navLabel: "学术汇报",
      kicker: "板块三 · PPTLab 背后逻辑",
      tone: "amber",
      headline: "先讲清故事，再用渲染结果反查版式。",
      principle: "不把整页做成无法修改的死图——先定演讲故事线，再用结构化脚本生成对象级可编辑 PPTX，并渲染成图逐页查溢出和孤字。",
      flows: [
        {
          label: "从论文或提纲新做汇报",
          steps: [
            { title: "1. 定故事主线", desc: "按汇报时长排节奏" },
            { title: "2. 脚本建可编辑页", desc: "对象级元素随时改" },
            { title: "3. 渲染查溢出", desc: "自动转图核留白孤字" },
            { title: "4. 结构比对交付", desc: "改稿前后一目了然" }
          ]
        },
        {
          label: "旧截图与 PDF 翻新",
          steps: [
            { title: "输入旧截图/PDF", desc: "支持扫描稿与图片页" },
            { title: "拆解版式对象", desc: "还原文字图表与层级" },
            { title: "输出可编辑 PPTX", desc: "完整保留演讲备注" }
          ]
        }
      ],
      guardrails: [
        { title: "防整页堆字与视觉拥挤", desc: "每页围绕单一核心结论排布，留出呼吸白边并严控末行孤字。" },
        { title: "防个人草稿污染团队模板", desc: "共享引擎与个人工作区物理隔离，试稿不影响团队库。" }
      ],
      ctaLabel: "复制「生成学术 PPTX」口令",
      ctaPrompt: "基于这篇论文做一份 12 分钟组会大纲，并生成可编辑 PPTX"
    },
    base: {
      id: "base",
      navLabel: "统一底座",
      kicker: "统一底座 · AgentProfile × ExperienceHub 背后逻辑",
      tone: "slate",
      headline: "共用层与个人层隔离，好经验滚雪球回流。",
      principle: "规则与技能由 AgentProfile 统一装配，踩过的坑由 ExperienceHub 长期沉淀；个人隐私留在本地层，脱敏通法回流给全队。",
      flows: [
        {
          label: "团队经验复利飞轮",
          steps: [
            { title: "1. 一句同步更新", desc: "安全快进拉取全仓" },
            { title: "2. 课题实战验证", desc: "跑出有证据的新规律" },
            { title: "3. 脱敏走 Fork 提 PR", desc: "严禁直推主仓" },
            { title: "4. 审合发版共享", desc: "全队下次自动避坑" }
          ]
        },
        {
          type: "note",
          title: "共用层 × 个人层严格分离",
          desc: "跨项目可复用的方法、模板和规则进入团队共用层；未发表课题细节、个人习惯和机器配置永远留在个人层，互不污染。"
        }
      ],
      guardrails: [
        { title: "防同步冲掉本地草稿", desc: "一键同步仅做安全快进（fast-forward），有未提交本地改动时绝不强行覆盖。" },
        { title: "防私有信息意外外泄", desc: "回流经验前先过禁用词与脱敏审核，并区分开发者提 PR 与维护者合并权限。" }
      ],
      ctaLabel: "复制「同步团队更新」口令",
      ctaPrompt: "帮我同步团队更新"
    }
  },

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
