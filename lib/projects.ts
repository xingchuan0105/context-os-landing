import type { Metadata } from 'next';
import type { SiteLang } from './site-locale';

export const PROJECT_SLUGS = ['blog', 'sparklist', 'why', 'pricer', 'canju', 'elo'] as const;

export type ProjectSlug = (typeof PROJECT_SLUGS)[number];
export type CtaPlacement = 'hero' | 'section' | 'final';

type Localized = Record<SiteLang, string>;

type Scene = {
  title: Localized;
  description: Localized;
};

export type Project = {
  slug: ProjectSlug;
  name: Localized;
  headline: Localized;
  description: Localized;
  metaTitle: Localized;
  metaDescription: Localized;
  cta: Localized;
  target: Localized;
  taskTitle: Localized;
  taskDescription: Localized;
  scenes: [Scene, Scene, Scene];
  steps: readonly Localized[];
  boundary: Localized;
};

export const PROJECTS: Record<ProjectSlug, Project> = {
  blog: {
    slug: 'blog',
    name: { zh: '博客', en: 'Blog' },
    headline: {
      zh: '方法、观察与产品判断，写成可读全文',
      en: 'Methods, observations, and product decisions in full essays',
    },
    description: {
      zh: '这里不是项目更新列表。文章展开 AI 与知识工作、商业、技术和社会议题，保留论证与上下文。',
      en: 'This is not a release feed. Essays examine AI, knowledge work, business, technology, and society with their reasoning and context intact.',
    },
    metaTitle: {
      zh: '博客｜AI、知识工作与产品思考｜ContextLM',
      en: 'ContextLM Blog | Essays on AI and Knowledge Work',
    },
    metaDescription: {
      zh: '阅读邢川关于 AI、知识工作、商业、技术与社会的完整文章，从代表作品进入 ContextLM 博客。',
      en: 'Read Chuan Xing’s full essays on AI, knowledge work, business, technology, and society, starting with selected ContextLM Blog articles.',
    },
    cta: { zh: '阅读代表文章', en: 'Read a featured essay' },
    target: {
      zh: 'https://blog.contextlm.top/ai-era-join-if-you-cant-beat-them/',
      en: 'https://blog.contextlm.top/en-ai-era-join-if-you-cant-beat-them/',
    },
    taskTitle: { zh: '先读一篇完整论证', en: 'Start with one complete argument' },
    taskDescription: {
      zh: '从具体人物、工具或制度问题出发，沿着作者的证据与推论读完，再决定是否继续浏览同主题文章。',
      en: 'Begin with a person, tool, or institutional question. Follow the evidence and reasoning before deciding which related essay to read next.',
    },
    scenes: [
      {
        title: { zh: '研究一个议题', en: 'Investigate a question' },
        description: {
          zh: '通过完整文章了解问题的背景、利益关系与作者判断。',
          en: 'Use a full essay to understand the background, interests, and the author’s position.',
        },
      },
      {
        title: { zh: '复查产品选择', en: 'Revisit product choices' },
        description: {
          zh: '阅读工程实践与工具评测，查看结论成立的条件和边界。',
          en: 'Read engineering notes and tool reviews for the conditions and limits behind each conclusion.',
        },
      },
      {
        title: { zh: '中英对照阅读', en: 'Read across languages' },
        description: {
          zh: '部分文章另有英文版本，可从博客中的语言标识进入。',
          en: 'Selected Chinese articles have English editions, identified in the blog index.',
        },
      },
    ],
    steps: [
      { zh: '打开一篇代表文章，先读标题、摘要与正文。', en: 'Open a featured essay and read its title, summary, and full text.' },
      { zh: '沿正文中的引用与链接核对作者使用的材料。', en: 'Follow citations and links in the essay to inspect its material.' },
      { zh: '返回博客索引，按主题或语言选择下一篇，无需注册。', en: 'Return to the blog index for another topic or language. No account is needed.' },
    ],
    boundary: {
      zh: '文章表达作者观点，不代替专业建议。发布日期与摘要以博客页面为准。',
      en: 'Essays express the author’s views and are not professional advice. Dates and summaries are authoritative on the blog.',
    },
  },
  sparklist: {
    slug: 'sparklist',
    name: { zh: '点子王周报', en: 'Sparklist Weekly' },
    headline: { zh: '从公开讨论，核对本周产品机会', en: 'Examine this week’s product signals from public discussions' },
    description: {
      zh: '每周扫描 V2EX 与 Linux.do 的需求信号，给出 GO、WAIT 或 NO-GO 判断，并保留来源证据。机会形态不是施工图。',
      en: 'A weekly review of demand signals from V2EX and Linux.do, with GO, WAIT, or NO-GO decisions and linked evidence. An opportunity is not an implementation plan.',
    },
    metaTitle: {
      zh: '点子王周报｜公开论坛需求信号与机会研究｜ContextLM',
      en: 'Sparklist Weekly | Product Signals from Public Forums | ContextLM',
    },
    metaDescription: {
      zh: '阅读点子王周报的真实 issue：从 V2EX、Linux.do 公开讨论聚类需求，查看评分、证据与人工终审边界。',
      en: 'Read a real Sparklist issue: demand clusters from V2EX and Linux.do, with scores, source evidence, and clear editorial limits.',
    },
    cta: { zh: '查看本期机会', en: 'View this week’s opportunities' },
    target: {
      zh: 'https://sparklist.contextlm.top/report/latest.html#item-1',
      en: 'https://sparklist.contextlm.top/report/latest.html#item-1',
    },
    taskTitle: { zh: '从信号到判断，而非只看热帖', en: 'Move from signals to a decision, not just trending posts' },
    taskDescription: {
      zh: '周报先聚类公开讨论，再按机会框架评分并人工终审。每个条目都能回到原帖，读者可以检查摘要是否支持判断。',
      en: 'The weekly clusters public discussions, scores them against an opportunity framework, and applies human review. Every item links back to source posts so readers can inspect the summary.',
    },
    scenes: [
      {
        title: { zh: '寻找研究线索', en: 'Find research leads' },
        description: {
          zh: '从近期重复出现的问题里选出值得继续调查的方向。',
          en: 'Select directions worth further investigation from recurring recent problems.',
        },
      },
      {
        title: { zh: '比较需求强弱', en: 'Compare demand signals' },
        description: {
          zh: '对照作者数、讨论频率和付费信号，不把单一热帖当作市场。',
          en: 'Compare author counts, discussion frequency, and payment signals instead of treating one popular post as a market.',
        },
      },
      {
        title: { zh: '追溯原始讨论', en: 'Trace source discussions' },
        description: {
          zh: '打开条目中的来源链接，阅读摘要之外的完整语境。',
          en: 'Open linked source posts to read the context beyond each summary.',
        },
      },
    ],
    steps: [
      { zh: '打开本周报告，先读 Top10 与判断状态。', en: 'Open the current report and scan the Top 10 with their decision states.' },
      { zh: '进入一个机会条目，查看痛点、评分与证据。', en: 'Open an opportunity to inspect its pains, scores, and evidence.' },
      { zh: '沿原帖链接继续研究，再形成自己的判断。', en: 'Follow the original discussions and form your own assessment.' },
    ],
    boundary: {
      zh: '内容来自公开讨论摘要，人工终审，不代表源站立场，也不包含可建性承诺或行动计划。页面展示的是核验时的 2026-W31 issue。',
      en: 'Content summarizes public discussions with human review. It does not represent the source sites or promise feasibility. The material shown here is the verified 2026-W31 issue.',
    },
  },
  why: {
    slug: 'why',
    name: { zh: 'Why I Am Right', en: 'Why I Am Right' },
    headline: { zh: '看见一个立场如何被“证实”', en: 'See how a conviction can be “proven”' },
    description: {
      zh: '输入坚信的观点，工具会检索支持它的材料并生成证据链。这个趣味实验要揭示的不是真理，而是确认偏误。',
      en: 'Enter a conviction and the tool finds material that supports it. The playful experiment exposes confirmation bias rather than establishing truth.',
    },
    metaTitle: {
      zh: 'Why I Am Right｜确认偏误趣味实验｜ContextLM',
      en: 'Why I Am Right | A Confirmation Bias Experiment | ContextLM',
    },
    metaDescription: {
      zh: '输入一个坚信的观点，观察 AI 如何组织支持性证据链，并借此识别确认偏误。生成内容仅供娱乐。',
      en: 'Enter a conviction, watch AI assemble supporting evidence, and use the result to examine confirmation bias. Generated content is for entertainment.',
    },
    cta: { zh: '验证一个观点', en: 'Test a conviction' },
    target: { zh: 'https://whyimright.contextlm.top/', en: 'https://whyimright.contextlm.top/' },
    taskTitle: { zh: '先选定结论，再观察证据如何排队', en: 'Choose the conclusion first, then watch evidence line up' },
    taskDescription: {
      zh: '普通检索先提出问题，这个实验先锁定立场。对比两者，可以更直观地看到“只找支持材料”会怎样塑造答案。',
      en: 'Ordinary research begins with a question; this experiment fixes the position first. The contrast shows how seeking only support shapes an answer.',
    },
    scenes: [
      {
        title: { zh: '检查自己的立场', en: 'Inspect your own position' },
        description: {
          zh: '输入一个真实持有的观点，观察支持材料看起来多有说服力。',
          en: 'Enter a position you hold and notice how persuasive one-sided material can appear.',
        },
      },
      {
        title: { zh: '讨论确认偏误', en: 'Discuss confirmation bias' },
        description: {
          zh: '把生成结果当作课堂或朋友讨论的样本，而非事实裁决。',
          en: 'Use the generated result as a discussion sample, not a factual verdict.',
        },
      },
      {
        title: { zh: '练习反向检索', en: 'Practise counter-research' },
        description: {
          zh: '读完支持性证据后，主动寻找反例与相反解释。',
          en: 'After reading the support, deliberately look for counterexamples and opposing explanations.',
        },
      },
    ],
    steps: [
      { zh: '输入一个明确立场，例如“咖啡就是比茶高级”。', en: 'Enter a clear position, such as “Coffee is superior to tea”.' },
      { zh: '提交观点，阅读工具生成的支持性证据链。', en: 'Submit it and read the supporting evidence chain produced by the tool.' },
      { zh: '把结果当作偏误样本，继续查找反方材料。', en: 'Treat it as a bias specimen and continue with opposing material.' },
    ],
    boundary: {
      zh: 'AI 生成内容仅供娱乐，不构成事实主张。宣传页展示流程，不调用模型，也不把示例包装成实时结果。',
      en: 'AI output is for entertainment and is not a factual claim. This page demonstrates the flow without calling a model or presenting a sample as a live result.',
    },
  },
  pricer: {
    slug: 'pricer',
    name: { zh: 'Pricer', en: 'Pricer' },
    headline: { zh: '用交易流水，测算空间与时段价格', en: 'Use transaction history to examine prices across space and time' },
    description: {
      zh: '导入订单 CSV，查看需求负荷与调价方向预览；完整建议和执行清单作为付费方案提供。',
      en: 'Import order CSV files to preview demand load and pricing directions. Full recommendations and execution lists are offered as a paid plan.',
    },
    metaTitle: {
      zh: 'Pricer｜空间与时段资源定价测算｜ContextLM',
      en: 'Pricer | Pricing Analysis for Space and Time Slots | ContextLM',
    },
    metaDescription: {
      zh: '了解 Pricer 如何读取订单 CSV、分析时段需求负荷并生成调价预览，适用于场馆、培训、会议室与专业服务。',
      en: 'See how Pricer reads order CSV files, analyses demand by time slot, and previews pricing changes for venues, classes, meeting rooms, and services.',
    },
    cta: { zh: '打开 Pricer', en: 'Open Pricer' },
    target: { zh: 'https://pricer.contextlm.top/#tool', en: 'https://pricer.contextlm.top/#tool' },
    taskTitle: { zh: '让固定产能在峰谷时段有不同价格', en: 'Price fixed capacity differently across peak and off-peak hours' },
    taskDescription: {
      zh: '场地与人工时段无法储存。Pricer 从既有订单测算需求压强，先给出调价方向与盈亏平衡信息，再生成可执行的分时建议。',
      en: 'Venue and staff hours cannot be stored. Pricer analyses historical orders for demand pressure, previews pricing direction and break-even information, then produces time-based recommendations.',
    },
    scenes: [
      {
        title: { zh: '体育场馆', en: 'Sports venues' },
        description: {
          zh: '检查黄金时段持续饱和、平峰场地闲置的价格结构。',
          en: 'Examine pricing when peak capacity stays full while off-peak space sits idle.',
        },
      },
      {
        title: { zh: '培训与私教', en: 'Classes and coaching' },
        description: {
          zh: '比较周末与工作日的师资负荷，研究分时价格。',
          en: 'Compare instructor load between weekends and weekdays when studying time-based prices.',
        },
      },
      {
        title: { zh: '会议室与专业服务', en: 'Rooms and professional services' },
        description: {
          zh: '用既有订单辨认商务高峰与空闲时段，而不是凭感觉调价。',
          en: 'Use existing orders to identify busy and idle periods instead of changing prices by intuition.',
        },
      },
    ],
    steps: [
      { zh: '从业务系统导出交易订单表，保留项目、起止时间、金额与履约状态。', en: 'Export orders with item, start and end times, settlement amount, and fulfilment status.' },
      { zh: '上传 CSV，核对字段映射；也可先在站点载入演示数据。', en: 'Upload the CSV and verify field mapping, or load the site’s demo data first.' },
      { zh: '生成测算预览，再决定是否获取完整建议与结构化执行清单。', en: 'Generate the preview, then decide whether to obtain the full recommendations and structured execution list.' },
    ],
    boundary: {
      zh: '方案预览免费，完整方案价格以实际页面为准。下表字段来自真实输入规范，记录内容为明确标注的格式示例。',
      en: 'Previews are free; the live page carries the full-plan price. These fields come from the real input specification, with records explicitly marked as format examples.',
    },
  },
  canju: {
    slug: 'canju',
    name: { zh: '象棋残局', en: 'Xiangqi Endgames' },
    headline: { zh: '把残局局面交给规则与引擎拆解', en: 'Dissect endgames with rules and engine analysis' },
    description: {
      zh: '粘贴 FEN 或直接在棋盘推演。C++ 规则引擎校验合法性，Pikafish 提供评分与最佳着法序列。',
      en: 'Paste a FEN position or explore moves on the board. A C++ rules engine checks legality while Pikafish supplies scores and principal variations.',
    },
    metaTitle: {
      zh: '象棋残局｜FEN 棋盘与 Pikafish 着法分析｜ContextLM',
      en: 'Xiangqi Endgames | FEN Board and Pikafish Analysis | ContextLM',
    },
    metaDescription: {
      zh: '免费在线研究中国象棋残局：输入 FEN、校验合法着法，查看 Pikafish 评分、连杀路线与最佳着法序列。',
      en: 'Study Xiangqi endgames free in the browser: enter FEN, validate legal moves, and inspect Pikafish scores, mating lines, and principal variations.',
    },
    cta: { zh: '开始拆解残局', en: 'Dissect an endgame' },
    target: { zh: 'https://canju.contextlm.top/', en: 'https://canju.contextlm.top/' },
    taskTitle: { zh: '从局面到着法，逐步重算', en: 'Move from a position to variations, recalculated step by step' },
    taskDescription: {
      zh: '规则引擎负责走法生成、将军与胜负判定，Pikafish 经 UCCI 协议输出厘兵评分和 PV。每次变着后，可以重新检查后续路线。',
      en: 'The rules engine handles move generation, checks, and outcomes. Pikafish reports centipawn scores and principal variations over UCCI, so every variation can be reassessed.',
    },
    scenes: [
      {
        title: { zh: '验证习题答案', en: 'Verify an exercise' },
        description: {
          zh: '输入书页或课程中的残局，检查预定着法是否成立。',
          en: 'Enter an endgame from a book or lesson and test the proposed continuation.',
        },
      },
      {
        title: { zh: '检验排局作品', en: 'Check a composed position' },
        description: {
          zh: '通过逐步推演查看变化路线，辅助检查唯一解。',
          en: 'Explore variations move by move to help examine whether a composition has one solution.',
        },
      },
      {
        title: { zh: '教学与自测', en: 'Teach and self-test' },
        description: {
          zh: '先自行计算，再对照引擎评分与最佳着法序列。',
          en: 'Calculate first, then compare your line with engine scores and principal variations.',
        },
      },
    ],
    steps: [
      { zh: '打开交互棋盘，粘贴 FEN 或从当前局面开始。', en: 'Open the interactive board and paste a FEN string or use the current position.' },
      { zh: '查看引擎评分、连杀信息与最佳着法序列。', en: 'Inspect the engine score, mating information, and principal variation.' },
      { zh: '在棋盘走出变化，观察重新计算后的后续路线。', en: 'Play a variation and inspect the recalculated continuation.' },
    ],
    boundary: {
      zh: '无需注册，免费使用。评分来自实际引擎计算；本宣传页的示例棋盘不展示或暗示任何计算结果。',
      en: 'Use is free and requires no account. Scores come from the live engine; the sample board here neither displays nor implies a calculated result.',
    },
  },
  elo: {
    slug: 'elo',
    name: { zh: 'ELO-everything', en: 'ELO-everything' },
    headline: { zh: '记录每场线下对局，再发布排名', en: 'Record offline matches, then publish the rankings' },
    description: {
      zh: '记录员创建赛事、添加选手并按真实时间登记胜负。草稿不改动积分，发布后按 Elo 逐场更新排名。',
      en: 'A recorder creates an event, adds players, and enters results in chronological order. Drafts leave ratings unchanged; publishing applies Elo updates match by match.',
    },
    metaTitle: {
      zh: 'ELO-everything｜线下对局记分与排名｜ContextLM',
      en: 'ELO-everything | Offline Match Scoring and Rankings | ContextLM',
    },
    metaDescription: {
      zh: '创建赛事、添加选手、按时间登记比分并发布 Elo 排名。查看明确标注的示例比分表与完整记分步骤。',
      en: 'Create events, add players, record results in order, and publish Elo rankings, with a clearly labelled sample score table and full scoring steps.',
    },
    cta: { zh: '记录一场对局', en: 'Record a match' },
    target: { zh: 'https://elo.contextlm.top/app', en: 'https://elo.contextlm.top/app' },
    taskTitle: { zh: '先保存草稿，确认后再动排名', en: 'Draft first, then change rankings only after review' },
    taskDescription: {
      zh: '对局按真实时间从早到晚结算。发布时整批更新，失败不会只成功一半；录错的已发布对局也可以撤销并重算。',
      en: 'Matches settle in chronological order. Publishing updates the batch atomically, and an incorrect published match can be voided before ratings are recalculated.',
    },
    scenes: [
      {
        title: { zh: '固定球局', en: 'Recurring sports games' },
        description: {
          zh: '为每周球局保留同一套选手积分与历史对局。',
          en: 'Keep one set of player ratings and match history for a recurring game.',
        },
      },
      {
        title: { zh: '桌游与棋牌', en: 'Board and card games' },
        description: {
          zh: '按现场顺序记录胜负，观察相对积分如何变化。',
          en: 'Record results in play order and watch relative ratings change.',
        },
      },
      {
        title: { zh: '办公室比赛', en: 'Office competitions' },
        description: {
          zh: '由记录员统一登记，参赛选手不必分别注册。',
          en: 'Let one recorder enter results without requiring every player to register.',
        },
      },
    ],
    steps: [
      { zh: '记录员注册并登录，选手无需账号。', en: 'The recorder registers and signs in; players do not need accounts.' },
      { zh: '创建赛事，设置起始分、K 值与是否允许平局，再添加选手。', en: 'Create an event, set starting rating, K factor, and draw rules, then add players.' },
      { zh: '按真实时间录入对局，保存草稿核对。', en: 'Enter matches in chronological order and save a draft for review.' },
      { zh: '发布更新排名；录错时在历史中撤销并重算。', en: 'Publish the rankings. Void mistakes in history to recalculate.' },
    ],
    boundary: {
      zh: '积分是已录入对局形成的相对分数，不是绝对实力评价。下方为虚构姓名的示例赛事，用于演示逐场计分，不是实际用户数据。',
      en: 'Ratings are relative scores derived from recorded matches, not absolute measures of skill. The sample event below uses generic players and is not real user data.',
    },
  },
};

export function isProjectSlug(value: string): value is ProjectSlug {
  return PROJECT_SLUGS.includes(value as ProjectSlug);
}

export function projectPath(slug: ProjectSlug, lang: SiteLang): string {
  return `${lang === 'en' ? '/en' : ''}/projects/${slug}`;
}

export function satelliteHref(project: Project, placement: CtaPlacement, target?: string): string {
  const url = new URL(target ?? project.target.zh);
  url.searchParams.set('utm_source', 'portal');
  url.searchParams.set('utm_medium', 'article');
  url.searchParams.set('utm_campaign', 'satellite_promo');
  url.searchParams.set('utm_content', `${project.slug}_${placement}_cta`);
  return url.toString();
}

export function projectMetadata(project: Project, lang: SiteLang): Metadata {
  const path = projectPath(project.slug, lang);

  return {
    title: project.metaTitle[lang],
    description: project.metaDescription[lang],
    alternates: {
      canonical: path,
      languages: {
        'zh-CN': projectPath(project.slug, 'zh'),
        en: projectPath(project.slug, 'en'),
        'x-default': projectPath(project.slug, 'zh'),
      },
    },
    openGraph: {
      title: project.metaTitle[lang],
      description: project.metaDescription[lang],
      type: 'website',
      url: `https://contextlm.top${path}`,
      siteName: 'ContextLM',
      locale: lang === 'zh' ? 'zh_CN' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: project.metaTitle[lang],
      description: project.metaDescription[lang],
    },
  };
}
