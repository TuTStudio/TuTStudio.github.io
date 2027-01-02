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
    updatedAt: "2027-01-02",
    syncPrompt: "帮我同步团队更新",
    setupPrompt: "帮我完成首次配置",
    scaffoldPrompt: "我要开新课题，按团队科研脚手架帮我规划目录",
    cloneCmd: 'for repo in AgentProfile ExperienceHub Tuiqiao PaperFigure PPTLab; do git clone "https://github.com/TuTStudio/$repo.git" "TuTStudio/$repo" || break; done'
  },

  repoVersions: [
    { name: "ExperienceHub", version: "v1.28.0", role: "经验大脑" },
    { name: "Tuiqiao", version: "v1.9.0", role: "科研与写作" },
    { name: "AgentProfile", version: "v2.12.0", role: "自动调度" },
    { name: "PaperFigure", version: "v2.0.0", role: "科研绘图" },
    { name: "PPTLab", version: "v1.0.0", role: "学术汇报" }
  ],

  topoDemos: [
    {
      id: "all",
      label: "全景关系",
      outTitle: "成品交付",
      outSub: "稿件 / 图 / PPT",
      input: "任意科研任务",
      process: "AgentProfile 按需调度三大板块，ExperienceHub 全程注入方法并承接回流",
      output: "高质量交付 + 团队复利"
    },
    {
      id: "tuiqiao",
      label: "演示：科研与写稿",
      outTitle: "终稿交付",
      outSub: "真数论文 / 本子",
      input: "课题想法或实验数据",
      process: "AgentProfile 唤醒 ExperienceHub 调研审稿经验 + Tuiqiao 双轨/本子流程",
      output: "通过 24 问红队与 PDF 验真的定稿"
    },
    {
      id: "figure",
      label: "演示：画科研图",
      outTitle: "顶会图表",
      outSub: "矢量图 / 实验表",
      input: "原始实验数据或草图",
      process: "AgentProfile 唤醒 ExperienceHub 绘图原则 + PaperFigure 顶会模板",
      output: "无遮挡、字号统一的发表级矢量图"
    },
    {
      id: "ppt",
      label: "演示：做 PPT",
      outTitle: "可编辑 PPTX",
      outSub: "渲染质检通过",
      input: "论文终稿或旧汇报截图",
      process: "AgentProfile 唤醒 ExperienceHub 留白原则 + PPTLab 7 命令引擎",
      output: "清爽对象级可编辑学术演示文稿"
    },
    {
      id: "feedback",
      label: "演示：回流经验",
      outTitle: "沉淀新规律",
      outSub: "脱敏提 PR 回流",
      input: "实战验证过的通用踩坑解药",
      process: "脱敏走个人 Fork 提 PR 合入 ExperienceHub，发版后由 AgentProfile 同步",
      output: "全队下次开口自动避开同一个坑"
    }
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
      before: "实验一改论文全乱，手动换数容易漏改或误交旧稿。",
      after: "研究与论文分窗口记账，研文桥自动亮灯查漏，投稿前四向验真。",
      mobileFlows: [
        { label: "研究轨（允许试错）", chain: "课题输入 → R1 6项定界 → R2 快试底座 → R3 孵化排障 → R4 冻结真数" },
        { label: "⇄ 研文桥（唯一通信口）", chain: "向下传「冻结真数 / 反转警报」 · 向上传「反向补实验需求」" },
        { label: "论文轨（稳步收敛）", chain: "模拟稿打通 → 真数替换核销 → 24问 + PDF验真 → 投稿 / Rebuttal" },
        { label: "基金本子（独立线）", chain: "指南拆解 → 立意与路线 → 预算与甘特图 → 审改定稿" }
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
      before: "盲调配色反复改布局，文字遮挡重叠、正文挤成数字墙。",
      after: "按数据关系选顶会图型，直接套 14 套护栏代码模板，实尺寸一次验收。",
      mobileFlows: [
        { label: "出图闭环", chain: "原始数据/草图 → 定图意选顶会图型 → 套 14 套护栏模板 → 实尺寸核字号遮挡（不达标打回） → 发表级矢量图" },
        { label: "图表分工", chain: "正文用高密度统计图讲趋势权衡 · 附录用详表承接全量数字" }
      ],
      guardrails: [
        { title: "防盲目凑图与文字重叠", desc: "14 套 LaTeX / Matplotlib 模板内置字号层级、图例避让与边距约束。" },
        { title: "防大体积参考图拖慢仓库", desc: "索引和代码模板全离线可用；253 份参考原图按需同步到本地筛选。" }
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
      before: "整页堆字像贴论文，或者 AI 直接出死图后期完全改不动。",
      after: "新做与旧图翻新双入口生成对象级 PPTX，自动渲染转图反查溢出孤字。",
      mobileFlows: [
        { label: "新做汇报入口", chain: "论文 / 提纲 → 定故事主线 → 脚本生成对象级 PPTX" },
        { label: "旧图翻新入口", chain: "截图 / PDF / 扫描稿 → 对象级拆解重建 → 保留备注" },
        { label: "质检闭环", chain: "自动渲染查溢出孤字（不通过打回重排） → 改稿结构比对交付" }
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
      before: "踩过的坑烂在个人电脑，拉更新怕冲掉草稿，传经验又怕泄隐私。",
      after: "安全快进同步零覆盖，实战新规律脱敏提 PR 回流，全队下次自动避坑。",
      mobileFlows: [
        { label: "团队复利飞轮", chain: "1. 一句同步更新 → 2. 课题实战验证 → 3. 脱敏走 Fork 提 PR → 4. 审核发版 → 回到全队同步" },
        { label: "双层边界隔离", chain: "团队共用层（通法/规则/模板） ∥ 个人私有层（未发表课题/偏好/机器配置）" }
      ],
      guardrails: [
        { title: "防同步冲掉本地草稿", desc: "一键同步仅做安全快进（fast-forward），有未提交本地改动绝不强覆盖。" },
        { title: "防私有信息意外外泄", desc: "回流经验前先过禁用词与脱敏审核，严格区分提 PR 与合并权限。" }
      ],
      ctaLabel: "复制「同步团队更新」口令",
      ctaPrompt: "帮我同步团队更新"
    }
  },

  releases: [
    {
      date: "2027-01-02",
      repo: "ExperienceHub",
      version: "v1.28.0",
      title: "补齐过程伪影剥离、去比喻公式化简、硬补丁升维与讨论期逐层慢对齐。",
      summary: "在《研究问题与调研》与《科研防偏体检清单》#1 新增“可消除检验”与“洁净测试床先于算法立论”，把改规范采集或工程配置就能消掉的偏差从科学动机中剥离，禁止在人为抽步切片或物理不可达红线上倒推算法；在《理论与对照》补实“去比喻同符号极限化简”与“硬补丁升维检验”（优先转为公开状态输入与官方裁判结算的合法动作）；在《AI 科研人机协作与深度对齐》融入讨论期逐层慢对齐与“待核实/待校准”留白，并在科研思路速查表补齐直达入口。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.28.0"
    },
    {
      date: "2026-12-31",
      repo: "ExperienceHub",
      version: "v1.27.0",
      title: "按高频底座与专项任务卡严格分层，补齐跨端交付、决策权审计与多类工程排障清单。",
      summary: "高频通用底座仅补两条极薄底线（跨端四段验收链与“客户端待验”口径；逐参数核对决策权归属并严分离线修分与闭环重跑）。具体检查全部下沉到对应 L2 卡片：大模型/Agent 补单回合口头答应与决策核查、工具能力/生效说明/消费三层归因、按“下一步决策”瘦身上下文；机器人与仿真补规划失败三态拆分、首分歧定位与避障偏好可见性核查；数据与算力管线补扩窗足迹重查、来源弱基线、主控会话与后台重试分查及换端点禁原地续跑。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.27.0"
    },
    {
      date: "2026-12-31",
      repo: "AgentProfile",
      version: "v2.12.0",
      title: "经验回流 Skill 加装 L1–L4 反平均分层闸门，防止低频细则挤占高频通用底座。",
      summary: "在 experience-pr 中新增 L1 高频通用底座、L2 专项或任务工程卡、L3 独立能力卡或孵化区与 L4 个人层四层落点判据，并在【经验回流建议】卡片新增“目标层级”必填项；收紧原有归并条款，要求只有同层同类判断才直接融入原段，低频与单项目细节一律下沉，保持高频主干薄而稳。",
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.12.0"
    },
    {
      date: "2026-12-30",
      repo: "ExperienceHub",
      version: "v1.26.0",
      title: "脚手架内置项目体量软预警哨兵，瘦身五步流补齐防静默漂移护栏。",
      summary: "科研工程脚手架新增纯标准库 tests/test_repo_hygiene.py 与 AGENTS.md 基线约定：硬红线拦截复现 sandbox/ 与产物区混入源码，软预警 [SLIM-ADVISORY] 在超预算、平行变体堆积或时间+净增越线时于日常测试中自动提醒（不阻断实验）并接通 CP-2/CP-6 检查点；安全瘦身五步流补齐诚实行数下限、SHA 自锁链整套冷封存、软链重绑与物理脱钩、次级诊断路径四项静默漂移复核及大小写不敏感路径双防。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.26.0"
    },
    {
      date: "2026-12-30",
      repo: "AgentProfile",
      version: "v2.11.1",
      title: "经验回流 Skill 增补“出卡前存量四查”，防止新旧打架与旧词残留。",
      summary: "在 experience-pr 出建议卡前增加跨仓与规则层的存量四查（直接冲突、重复可合并、边界模糊与旧词残留、过期可退役），增配“存量排查”固定栏位与防范围膨胀红线，并在改完后用旧词回搜清零。",
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.11.1"
    },
    {
      date: "2026-12-30",
      repo: "ExperienceHub",
      version: "v1.25.1",
      title: "原生证据复核页升级“四步叙事主线 + 翻页一屏一幕”，经验指南同步补齐存量四查。",
      summary: "清理原生证据契约中旧版“竖排结论先行”写法，确立按“考场→输入输出→代表真题逐帧回放与全集→结论与卡点”翻页式一屏一幕展开（支持键盘翻页、后台三桶选样不硬挂审计墙），划清全局驾驶舱与单轮复核页分工，并在经验总结指南第 03 步同步对齐存量四查。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.25.1"
    },
    {
      date: "2026-12-30",
      repo: "ExperienceHub",
      version: "v1.25.0",
      title: "科研原生证据警戒线、基线保真与双模式红队防过度防御、论文去 AI 味五类科学保真。",
      summary: "确立跨项目“六条原则 + 立项 5 分钟对齐 + 推进全程双问警戒线”（底层原件呈现没、人眼看清没），以原生三层复核页与观察/对比/因果分离替代跨项目翻译大接口；补齐主表基线保真红线（禁向原版基线移植本方核心组件、禁拼验证集缝合怪）及强推理代理“构想放开 + 审查证人（非硬错默认举证倒置拒绝）”双模式分权；论文审阅增补润色前文体计量诊断与润色后五类科学保真退化核查。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.25.0"
    },
    {
      date: "2026-12-29",
      repo: "ExperienceHub",
      version: "v1.24.0",
      title: "科研评测防误杀、退役脚手架 sandbox、零惯性红队与全库结构瘦身。",
      summary: "补齐事前灰区自动补满、核心机制与边缘工程噪声双轨分账、同频随机/极简启发式负对照、跨尺度比例预算上限、通用底座优先与折内无偏线性探针，以及起草/红队零上下文会话隔离与开跑前轻量协议预审；退役科研脚手架常驻 sandbox/ 并确立多路并行探针零污染契约、单入口瘦身五步流、L1–L3 复审止损与长周期主线算力占比防漂移；同步补齐存量共享盘止血与备份三道闸门、论文伪代码与表格精度修补，抽离前端《严格 CSP 与渲染稳态》专项卡并给 12 篇核心页补齐检索词。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.24.0"
    },
    {
      date: "2026-12-29",
      repo: "AgentProfile",
      version: "v2.11.0",
      title: "接入 AI 科研自治边界自动触发，并修复中文文档路径断链漏检。",
      summary: "常驻规则补 1 句科研动作薄引子、科研 Skill 新增第 6 条动作导向自治边界红线并同步四句坐标入口，防止老项目排查途中绕过科研门禁；同时修复 check_doc_links.py 在 Git 默认路径转义下漏扫中文文件名的隐患并补齐回归单测。",
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.11.0"
    },
    {
      date: "2026-12-29",
      repo: "ExperienceHub",
      version: "v1.23.0",
      title: "上线 AI 科研三区自治边界、6 类动作检查点、人机深度对齐与双向社区选考场门禁。",
      summary: "新增《AI 科研人机协作与深度对齐》（跨学科通用）：按拟执行动作划分绿/黄/红三区（黄灯查证未越界自动转绿、红灯局部暂停且静默不代批准），用 6 类检查点串联全部科研权威页，总结研究者五项判断、五类追问与 AI 对齐四原则并迁入四句坐标与多代理互审；原《研究推进与复盘》瘦身且 16/16 历史锚点零丢失；同步补齐双向社区考场对齐门禁防止误入零同行孤岛。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.23.0"
    },
    {
      date: "2026-12-23",
      repo: "ExperienceHub",
      version: "v1.22.0",
      title: "落地「熵减反平均」独立能力卡、主干引子与三重防遗忘检索，清零全库体检预警。",
      summary: "在经验总结指南确立“高频留薄主干、低频成套抽卡、主干只留引子与总目录/主干引子/领域入口三重防遗忘”规范，并用单测锁死高频检索词；升级开发场景与独立能力入口，首批落地跨前后端「网页集成托管 AI 代理」能力卡与「发布流水线提速与快慢双轨」专项（部署母页瘦身 37%），连续帧缓存归位时序标注台，补齐 12 篇核心页检索词并实现全库 102 篇 0 断链、0 预警。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.22.0"
    },
    {
      date: "2026-12-23",
      repo: "ExperienceHub",
      version: "v1.21.0",
      title: "补齐无网沙箱受控联网、CSP 正交浮窗、单画布共写与 QUIC 隧道固定 http2 经验。",
      summary: "托管无网沙箱支持先回环抓线、宿主机先剥后注规范云端检索、运行中关网 403、含联网历史/分叉禁自动直写与四重只读硬锁；前端严格 CSP 下用 4 张正交一维 CSS 变量表实现零内联样式二维浮窗，升级单画布原地修订流、AI 左翼+边缘悬停目录与单 @提及批注减法，并统一人手与 AI 写主干单锁；运维补充透明代理/Fake-IP 下出站 QUIC 隧道突发 1033 固定 protocol: http2 恢复做法。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.21.0"
    },
    {
      date: "2026-12-23",
      repo: "AgentProfile",
      version: "v2.10.2",
      title: "科研与论文 Skill 接入逐条防偏体检触发规则。",
      summary: "academic-research 在开跑/扩量/换考场/改接口前、正式出分前及前提失效时，academic-paper 在 P-Gate 1 蓝图锁定或整篇审故事前，都会主动按科研防偏体检清单 #1..#11 逐条核对并禁止按故事合并跳过，中途换基准或自改环境必重过 #1。",
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.10.2"
    },
    {
      date: "2026-12-23",
      repo: "ExperienceHub",
      version: "v1.20.1",
      title: "补齐科研防偏体检清单防跳项硬规与 7 处隐性漏口。",
      summary: "强制要求按 #1..#11 逐条交硬凭据（禁止按故事合并跳过，漏答即红灯），将 #1 升级为公认公开基准 vs 自建变体核查且换考场/自改环境必重过，并补齐信号缺失与读出器过弱区分（#2）、脏改与预算对齐（#3）、基线强度与净救伤数（#5）、最乐观结果支撑力（#9）、模拟旧稿标识（#10）及保留历史独立否决原件（#11）。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.20.1"
    },
    {
      date: "2026-12-23",
      repo: "ExperienceHub",
      version: "v1.20.0",
      title: "新增科研防偏体检清单（*体检清单.md 统一标识），补齐测量/终态/止损护栏。",
      summary: "在“开工前自检”与“出事后反查”之间补齐跑动中的 4 节点 11 条纯通用行家检查单，支持项目“引用底表 + 按需补充专属项（不限行数）”；确立 *体检清单.md 统一命名并对齐开发域阶段体检清单；补齐抽样/裁剪子集代表性、不同终态拆分与未知/截断全分母上下界、正式汇报明细与差例、跨基准协议核对与口径三分类，以及前提失效即刻暂停盘点任务（正式比较改范围须研究者拍板），同时将研究推进与复盘.md 的 AI 协作节瘦身清预警。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.20.0"
    },
    {
      date: "2026-12-22",
      repo: "ExperienceHub",
      version: "v1.19.0",
      title: "AI 代理多轮会话拆页、权限三原则、先锁后抽与统一审阅交互上线。",
      summary: "拆出独立后端页「AI 代理托管与会话状态」，沉淀宿主机代理锁参、工作区内只读挂载及多轮纯对话分叉与单调草稿回退；补齐多用户共享存储编译期分权只读索引、POSIX/NFS 精细只读边界、权限建模三原则、只追加 K 折先锁后抽隔离复现与共享队列三态分流；前端同步落地常态/冲突/历史统一左右对照、对话流左右归属零跳动悬停显隐与严格 CSP 微步长拖拉分栏。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.19.0"
    },
    {
      date: "2026-12-22",
      repo: "ExperienceHub",
      version: "v1.18.0",
      title: "第三方 OAuth 与托管沙箱、整篇同页审阅、全栈加速与冷盘集群预热上线。",
      summary: "沉淀第三方登录与通知的身份来源分级、60 秒单次同源接力及反向代理空体 POST 415 根治方案；补齐服务端托管 CLI 无网沙箱与双轨模型全文白名单/UTF-8 截断护栏；落地多章整篇汇总与同画布零位移审阅、全栈缓存与批量管道及小团队默认审批权；新增冷共享盘大归档 16M 预热与 0-GPU 懒加载方案，实测冷盘解包提速约 15 倍。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.18.0"
    },
    {
      date: "2026-12-22",
      repo: "ExperienceHub",
      version: "v1.17.0",
      title: "1–3 页直出生图速报、全库 A/B/C 解耦瘦身与只读周期体检上线。",
      summary: "新增轻量直出生图速报与跨栈阶段体检清单，补充科研红队三分处置与双向证伪边界；一页总目录支持高频检索词直达并覆盖 98 篇文档；拆解杂物抽屉、实验表格页与 40 KB 前端超大页（全库单页超 24 KiB 清零、旧锚点零丢失），并上线只读周期体检脚本 health_check.py 防止知识库熵增。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.17.0"
    },
    {
      date: "2026-12-22",
      repo: "AgentProfile",
      version: "v2.10.1",
      title: "academic-ppt 接入 1–3 页轻量直出生图速报分流入口。",
      summary: "面向导师或团队快速对齐的 1–3 页汇报可直接分流至极简直出生图速报流程，无需另建重复 Skill，并明确与正式可编辑 PPTX 的交付边界。",
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.10.1"
    },
    {
      date: "2026-12-20",
      repo: "AgentProfile",
      version: "v2.10.0",
      title: "关键卡点主动查经验，海报专项入口和纯入口修复更直接。",
      summary: "非表层任务中遇到反常结果、返工或关键取舍时按问题回查，已读且条件未变的方法直接沿用；经验回流复用原建议卡，已核实的入口缺口轻量修复；学术汇报 Skill 支持 Poster、墙报和壁报，科研 Skill 接入可选科研工作台。",
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.10.0"
    },
    {
      date: "2026-12-20",
      repo: "ExperienceHub",
      version: "v1.16.0",
      title: "学术海报与经验使用路径完善，新增科研排障和工程实践。",
      summary: "新增学术海报专项、版式测量和高清回放方法，强化任务症状检索与经验贡献流程；补充研究决策、反常证据、干预对照、共享盘与本地环境排查，以及连续可视化、协作审阅、草稿保护和发布提速经验。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.16.0"
    },
    {
      date: "2026-12-20",
      repo: "Tuiqiao",
      version: "v1.9.0",
      title: "可选科研工作台与只读一致性检查。",
      summary: "提供一个当前研究入口、决策链与反常证据记录模板，支持按证据等级保留失败实验中的局部成果；只读检查帮助定位跨文件引用、路线状态、协议阈值与摘要冲突，普通调试沿用原流程。",
      url: "https://github.com/TuTStudio/Tuiqiao/releases/tag/v1.9.0"
    },
    {
      date: "2026-12-20",
      repo: "AgentProfile",
      version: "v2.9.0",
      title: "先查全库总目录与个人常驻配置，明确 5 类联网边界并守护 113 条技能路由。",
      summary: "在守住 24 KB 防截断红线下，全局规则升级为先查 CATALOG.md 与个人层顶部常驻配置，改稿或长对话恢复时复核受影响规则；明确 5 类必须联网核查官方一手源的条件与四级冲突裁决顺位；修复科研绘图与论文审改技能断点，新增经验回流两问升维闸门，并将路由检查从 25 项扩展到 113 项全覆盖。",
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.9.0"
    },
    {
      date: "2026-12-20",
      repo: "Tuiqiao",
      version: "v1.8.0",
      title: "红队审改防退化闭环与只读 PDF 版面体检上线，R2–R4 挂接卡点速查。",
      summary: "03-review 新增四类审查意见落点分流表、改后读者视角可读性复核与现有记录硬约束恢复，定稿总检新增版面可读性核查；新增只读 check_pdf_layout.py 10 秒诊断摘要篇幅、真实渲染字号、缩放与长括号（扫描件/缺依赖诚实报 unknown）；R2–R4 科研工位同步直连卡点速查与导出配置核查。",
      url: "https://github.com/TuTStudio/Tuiqiao/releases/tag/v1.8.0"
    },
    {
      date: "2026-12-20",
      repo: "ExperienceHub",
      version: "v1.15.0",
      title: "全库一页总目录 CATALOG.md 自动生成，补齐顶会论文前期版面预算。",
      summary: "新增标准库脚本 build_catalog.py 自动生成并校验 91 篇方法页一页总目录 CATALOG.md（18.7 KB，一次读取扫全零漂移）；在 5 篇论文与绘图核心经验融入前期四条版面预算（双栏摘要左栏控词、主表与附录提前分桶、跨栏图保满宽压纵高、避用整体缩表）与终审量化体检及微瑕冻结收口。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.15.0"
    },
    {
      date: "2026-12-19",
      repo: "ExperienceHub",
      version: "v1.14.0",
      title: "科研卡点 30 秒速查与反演核验，补齐人机协作双轨与扁平留痕闭环。",
      summary: "新增科研探究按症状速查路由表，补全候选可达性解耦、反演复盘与线上线下导出配置一致性硬核验；同步沉淀人机推荐层×人类产出层正交双轨、存量零迁移只读验签回填、扁平留痕工作台验收硬锁、长任务瓶颈对齐进度条与自动缓存末块落盘防线。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.14.0"
    },
    {
      date: "2026-12-18",
      repo: "ExperienceHub",
      version: "v1.13.0",
      title: "高频协作工作台第一性原理、多视角状态解耦与并行防漂移发布闭环。",
      summary: "拆分前端通用底座与按需场景卡，新增多用户协作平台端到端场景；提炼手眼局部性（修饰键直落与原地 ✓/✕ 确认）、全生命周期单源渲染、多账号切号守卫顺序铁律、防信息架构熵增、按数据契约划分删除可逆边界、双边几何区间验真与多会话动态防漂移原子发布闭环。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.13.0"
    },
    {
      date: "2026-12-16",
      repo: "AgentProfile",
      version: "v2.8.0",
      title: "常驻规则与核心技能回归轻路由，上线防回弹文档与路由体检脚本。",
      summary: "常驻提示词移除过重科研专项与动态库存数，6 个高频技能瘦身 25%–44% 并嵌入归位三铁律；新增独立只读 check_doc_links.py 自动核查新增断链、迁页旧锚点兼容与跨仓路由。",
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.8.0"
    },
    {
      date: "2026-12-16",
      repo: "Tuiqiao",
      version: "v1.7.0",
      title: "统一研文桥兼容路径与三档校验命令，归档历史任务书并收口索引。",
      summary: "统一 bridge.md 自动发现与历史比对路径并补全 70 项单测；在唯一权威集中定义 T3 即时阻断与研究/双轨/投稿三档校验；13 份旧设计稿归入 archive/，REGISTRY 统一指向工具清单。",
      url: "https://github.com/TuTStudio/Tuiqiao/releases/tag/v1.7.0"
    },
    {
      date: "2026-12-16",
      repo: "ExperienceHub",
      version: "v1.12.0",
      title: "科研思路拆出两篇正交专项并收薄母页，切清调度与加速边界。",
      summary: "新增《随机多步与闭环评测》与《模型比较与混淆诊断》，两篇母页大幅瘦身且 47 个历史旧锚点零丢失；划清 02 调度与 06 加速边界，拆开工作环境长段并统一贡献角色说明。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.12.0"
    },
    {
      date: "2026-12-16",
      repo: "ExperienceHub",
      version: "v1.11.0",
      title: "新增实验与集群加速指南，防共享盘抢盘、冷启卡死与隐性串行。",
      summary: "新增五层集群提速专题：万级碎文件单 tar 进内存盘与禁全盘 du、本地化运行环境防静默回退、消除二阶段 batch=1 与高频 CPU↔GPU 同步，以及四条科研提速等价验收红线。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.11.0"
    },
    {
      date: "2026-12-16",
      repo: "AgentProfile",
      version: "v2.7.0",
      title: "关键里程碑自动刷新项目驾驶舱，旧项目零打扰、全局规则零增重。",
      summary: "4 个按需技能挂载可选驾驶舱触发：仅在实验结算、路线切换、论文过门控或交接时顺手更新本侧真源并刷新离线页，未启用项目跳过、日常杂活不触发。",
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.7.0"
    },
    {
      date: "2026-12-16",
      repo: "Tuiqiao",
      version: "v1.6.0",
      title: "离线项目驾驶舱编译器上线，一页看清双轨进度、主线方法与顶会三线表。",
      summary: "新增只读 project_cockpit.py（含 68 项回归测试）：自动汇总双轨状态、研究/论文单写摘要与原始 JSON 实验指标，原子产出单文件浅色离线页与可选 Markdown 成绩简表。",
      url: "https://github.com/TuTStudio/Tuiqiao/releases/tag/v1.6.0"
    },
    {
      date: "2026-12-16",
      repo: "ExperienceHub",
      version: "v1.10.0",
      title: "沉淀四句白话坐标反迷失协议，与双轨只读驾驶舱、网页三线表契约。",
      summary: "跨天接手先给四句白话坐标 10 秒定标；明确离线驾驶舱单写分源、原始 JSON 摘要与本机/跨机状态分离原则，以及网页端自动排优排除退化行的防伪最优规则。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.10.0"
    },
    {
      date: "2026-12-16",
      repo: "AgentProfile",
      version: "v2.6.0",
      title: "新增防局部打转主线规则，双轨技能对齐 Tuiqiao v1.5。",
      summary: "开新路线前先锁主线看板与决策分叉点，连改两轮无起色自动止损自检；学术技能全面对齐双轨单写与主稿 PDF 验真，并直链在线门户。",
      url: "https://github.com/TuTStudio/AgentProfile/releases/tag/v2.6.0"
    },
    {
      date: "2026-12-16",
      repo: "ExperienceHub",
      version: "v1.9.0",
      title: "补齐顶会极简 PPT 五法、无字机制图与 PDF 防降采样校验。",
      summary: "防止汇报重构时统计图退化成纯文字表，补齐开场动机自检、无字机制图叠加原生标注，以及无头导 PDF 防隐形降采样与数学字体校验。",
      url: "https://github.com/TuTStudio/ExperienceHub/releases/tag/v1.9.0"
    },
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
