// TuTStudio 门户唯一数据源
// 维护者每次发版只需做两件事：1) 更新 repoVersions 对应版本号与 meta.updatedAt；2) 在 releases 顶部追加 1 条摘要。
// 严禁写入私有项目名、成员信息、机器路径或内部敏感词。
window.TUTSTUDIO_DATA = {
  meta: {
    title: "TuTStudio · 团队科研与写作工作台",
    tagline: "把团队验证过的科研方法，装进你的 AI 助手",
    subtitle: "不用背目录和脚本——看清分工，直接开口让 AI 干活。",
    updatedAt: "2026-12-16",
    syncPrompt: "帮我同步团队更新",
    setupPrompt: "帮我完成首次配置",
    cloneCmd: 'for repo in AgentProfile ExperienceHub Tuiqiao PaperFigure PPTLab; do git clone "https://github.com/TuTStudio/$repo.git" "TuTStudio/$repo" || break; done'
  },

  repoVersions: [
    { name: "ExperienceHub", version: "v1.8.0", role: "经验大脑", url: "https://github.com/TuTStudio/ExperienceHub/releases" },
    { name: "Tuiqiao", version: "v1.5.0", role: "研文工坊", url: "https://github.com/TuTStudio/Tuiqiao/releases" },
    { name: "AgentProfile", version: "v2.5.0", role: "规则同步", url: "https://github.com/TuTStudio/AgentProfile/releases" },
    { name: "PaperFigure", version: "v2.0.0", role: "科研绘图", url: "https://github.com/TuTStudio/PaperFigure/releases" },
    { name: "PPTLab", version: "v1.0.0", role: "学术汇报", url: "https://github.com/TuTStudio/PPTLab/releases" }
  ],

  scenarios: [
    {
      id: "research",
      stepNo: "01",
      category: "research",
      tone: "research",
      categoryLabel: "开题与实验",
      title: "开题调研与实验排障",
      summary: "立项看清赛道防撞车，指标停滞先查根因。",
      primaryPrompt: "帮我按 6 项调研尺子，看这个新方向值不值得做",
      extraPrompt: "这轮实验指标涨不动了，按四维清单帮我排查根因",
      capabilities: [
        "开题 6 项尺子：近 90 天增量、原文口径与最便宜基线",
        "4 条方法孵化路径 + 四维排障清单（算法/表征/数据/工程）",
        "多阶段训练拆解、极值复核与离线安全实验选型表"
      ],
      modules: "ExperienceHub · Tuiqiao"
    },
    {
      id: "paper",
      stepNo: "02",
      category: "writing",
      tone: "writing",
      categoryLabel: "论文与本子",
      title: "论文写作与 Rebuttal",
      summary: "先跑通框架再换真数，投稿前自动验真。",
      primaryPrompt: "帮我查一下当前项目的研文双轨状态",
      extraPrompt: "按 24 问红队清单，帮我对当前论文做投稿前自审",
      capabilities: [
        "10 行只读双轨看板：研究变动及时亮灯，双窗口零冲突",
        "模拟预演 → 换真数自动对账，严防漏数和旧词残留",
        "24 问红队自审、主稿 PDF 四向验真与 Rebuttal 回复"
      ],
      modules: "Tuiqiao · ExperienceHub"
    },
    {
      id: "grant",
      stepNo: "02",
      category: "writing",
      tone: "writing",
      categoryLabel: "论文与本子",
      title: "基金与项目申请书",
      summary: "先吃透指南再起草，确保立意与预算一致。",
      primaryPrompt: "帮我拆解这份基金指南，先拟一版立意与大纲",
      extraPrompt: "通读这份申请书初稿，查逻辑断层和预算不一致",
      capabilities: [
        "先拆指南评审要点，再逐栏写立项依据与技术路线",
        "覆盖创新点、可行性、甘特图与预算口径联动核对",
        "多轮自审润色与参考文献格式检查"
      ],
      modules: "Tuiqiao · ExperienceHub"
    },
    {
      id: "figure",
      stepNo: "03",
      category: "visual",
      tone: "visual",
      categoryLabel: "图与 PPT",
      title: "顶会科研图与实验表",
      summary: "对照顶会样板选图型，套带护栏模板出图。",
      primaryPrompt: "我想画消融与权衡对比图，帮我查 PaperFigure 选模板",
      extraPrompt: "按发表级标准审一下这张图的信息密度、配色和遮挡",
      capabilities: [
        "按数据关系（趋势/对比/权衡/结构）快速选图型",
        "14 套防重叠、控字号的 LaTeX / Matplotlib 代码模板",
        "按需同步 253 份参考原图浏览板 + 论文实验表分工规范"
      ],
      modules: "PaperFigure · ExperienceHub"
    },
    {
      id: "ppt",
      stepNo: "03",
      category: "visual",
      tone: "visual",
      categoryLabel: "图与 PPT",
      title: "学术汇报与可编辑 PPTX",
      summary: "直出清爽可编辑 PPT，也能还原旧截图。",
      primaryPrompt: "基于这篇论文做一份 12 分钟组会大纲，并生成可编辑 PPTX",
      extraPrompt: "把这几张汇报截图重建为对象级可编辑 PPT 页面",
      capabilities: [
        "按故事线组织组会、开题与答辩结构，拒绝整页堆字",
        "7 条命令一站完成构建、渲染预览、溢出 QA 与改稿对比",
        "支持扫描稿/PDF/截图重建可编辑 PPT（保留备注）"
      ],
      modules: "PPTLab · ExperienceHub"
    },
    {
      id: "engineering",
      stepNo: "04",
      category: "engineering",
      tone: "engineering",
      categoryLabel: "工程与共建",
      title: "课题目录、算力与回流共建",
      summary: "新课题秒定目录边界，好经验一键共享。",
      primaryPrompt: "我要开新课题，按团队科研脚手架帮我规划目录",
      extraPrompt: "帮我同步团队更新",
      capabilities: [
        "标准科研工程脚手架：代码、草稿、大体积数据清清楚楚",
        "多卡并发、断点续跑、大文件读盘与跨机迁移实战指南",
        "一句话安全同步全队更新；新经验走 Fork 提 PR 共享"
      ],
      modules: "AgentProfile · ExperienceHub"
    }
  ],

  releases: [
    {
      date: "2026-12-16",
      repo: "ExperienceHub",
      version: "v1.8.0",
      title: "开题 6 项尺子、四维排障、离线安全实验专项与读盘盈亏账",
      highlights: [
        "新增开题「定界 → 验真 → 设闸」6 项尺子与四维排障清单，少烧无效算力。",
        "新建《离线安全与辅助决策实验设计》专项页，一表看懂三类推理介入开关。",
        "补齐极值复核、多阶段训练混淆拆解与百 GB 特征表跨机迁移评估。"
      ],
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.8.0"
    },
    {
      date: "2026-12-16",
      repo: "Tuiqiao",
      version: "v1.5.0",
      title: "10 行双轨只读看板、主稿 PDF 身份绑定与防漏数校验",
      highlights: [
        "研究窗口与论文窗口各记各的状态卡，1 秒看清全局进度且绝不互相覆盖。",
        "自动抓出正文和绘图脚本里漏记账的数字，投稿前四向验真主稿 PDF 防交错稿。"
      ],
      url: "https://github.com/TuTStudio/Tuiqiao/releases/tag/v1.5.0"
    },
    {
      date: "2026-12-15",
      repo: "ExperienceHub",
      version: "v1.7.0",
      title: "全库补齐适用前提边界与实验取舍决策卡",
      highlights: [
        "高/中风险经验统一标明适用前提，不同研究方向按情境选用不死套。",
        "新增实验取舍四栏决策卡、初期广度快试与不事后补样纪律。"
      ],
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.7.0"
    },
    {
      date: "2026-12-14",
      repo: "AgentProfile",
      version: "v2.5.0",
      title: "接入科研探索技能，统一 5 大科研 Skill 自动路由",
      highlights: [
        "新增科研探索技能，与论文、本子、绘图、PPT 技能自动分工串联。",
        "优化一句话安全同步体验，拉取全部团队仓库且绝不覆盖本地草稿。"
      ],
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.5.0"
    },
    {
      date: "2026-12-14",
      repo: "Tuiqiao",
      version: "v1.4.0",
      title: "改稿三档分流、论文门控与显化研文变更桥",
      highlights: [
        "表层轻修免重审、重大改口径必核依据，兼顾写作速度与严谨度。",
        "上线研文变更桥（T0–T3 分级与反向需求），把研究变动有序同步到论文。"
      ],
      url: "https://github.com/TuTStudio/Tuiqiao/releases/tag/v1.4.0"
    },
    {
      date: "2026-12-13",
      repo: "PaperFigure",
      version: "v2.0.0",
      title: "顶会图库索引、14 套带护栏绘图模板与本地浏览板",
      highlights: [
        "离线提供顶会拆解卡与 14 套 LaTeX / Matplotlib 发表级代码模板。",
        "支持按需一键同步 253 份参考原图，在本地浏览器可视化选图。"
      ],
      url: "https://github.com/TuTStudio/PaperFigure/releases/tag/v2.0.0"
    },
    {
      date: "2026-12-13",
      repo: "PPTLab",
      version: "v1.0.0",
      title: "7 命令可编辑学术 PPTX 生成、渲染与 QA 引擎",
      highlights: [
        "支持从大纲生成对象级可编辑 PPTX，自动渲染检查溢出与版式问题。",
        "模板引擎与个人工作区分离，个人草稿不会污染团队共享模板。"
      ],
      url: "https://github.com/TuTStudio/PPTLab/releases/tag/v1.0.0"
    }
  ],

  onboardingSteps: [
    {
      step: "01",
      title: "克隆 5 个团队仓库",
      desc: "把 5 个仓库并排放进同一个 TuTStudio/ 文件夹。",
      copyLabel: "复制克隆命令",
      copyType: "cloneCmd"
    },
    {
      step: "02",
      title: "一句话完成首次配置",
      desc: "在 AgentProfile/ 目录打开 AI，发一句启动口令即可。",
      copyLabel: "复制启动口令",
      copyType: "setupPrompt"
    },
    {
      step: "03",
      title: "日常开口，发版一键同步",
      desc: "平时直接说需求；看到版本更新，说一句同步口令即可。",
      copyLabel: "复制同步口令",
      copyType: "syncPrompt"
    }
  ]
};
