import React from 'react';
import { PROJECTS, satelliteHref, type ProjectSlug } from '@/lib/projects';
import type { SiteLang } from '@/lib/site-locale';

type Props = {
  slug: ProjectSlug;
  lang: SiteLang;
};

const BLOG_ARTICLES = [
  {
    slug: 'ai-era-join-if-you-cant-beat-them',
    enSlug: 'en-ai-era-join-if-you-cant-beat-them',
    date: '2026-10-14',
    title: {
      zh: '古典的殉道者，还是矩阵的合伙人？从凯奇拒签到黑客帝国分红，AI 时代的生存契约',
      en: "Classical Martyrs or Matrix Partners? From Nicolas Cage's Defiance to The Matrix Royalties",
    },
    excerpt: {
      zh: '当生成式模型将表演拆解为参数权重，从业者面临两极分化：有人拒交数据，有人将数字资产转为永久分红。文章讨论创作者如何划分产权。',
      en: 'As generative models turn performance into parameter weights, creators face a divide between withholding data and turning digital assets into continuing royalties.',
    },
  },
  {
    slug: 'nobel-econ-2026',
    enSlug: 'en-nobel-econ-2026',
    date: '2026-10-12',
    title: {
      zh: '2026 年诺贝尔经济学奖：为宏观稳定政策补上“微观基础”',
      en: 'The 2026 Nobel Prize in Economics: Providing Microfoundations for Macroeconomic Stabilization',
    },
    excerpt: {
      zh: '罗伯特·霍尔与迈克尔·伍德福德分别从需求侧与供给侧重构宏观稳定政策的微观基石。',
      en: 'Robert Hall and Michael Woodford reconstructed microeconomic foundations for stabilisation across demand and supply.',
    },
  },
  {
    slug: 'en-agent-memory-fable-5-1',
    enSlug: 'en-agent-memory-fable-5-1',
    date: '2026-10-11',
    title: {
      zh: "What 'Memory' Does Professional Knowledge Work Need: Reading Claude Fable 5.1's System Prompt",
      en: "What 'Memory' Does Professional Knowledge Work Need: Reading Claude Fable 5.1's System Prompt",
    },
    excerpt: {
      zh: '文章把记忆理解为克制的上下文锚定，讨论共指消解与 Agent 自主选择上下文的设计。',
      en: 'The essay treats memory as restrained context anchoring, examining coreference and agent-selected context rather than an omniscient persona.',
    },
  },
] as const;

function BlogMaterial({ lang }: { lang: SiteLang }) {
  const project = PROJECTS.blog;
  return (
    <figure className="project-material blog-material crop-sheet">
      <div className="material-heading">
        <span>{lang === 'zh' ? '代表文章' : 'Selected essays'}</span>
        <span>ContextLM Blog</span>
      </div>
      <div className="blog-articles">
        {BLOG_ARTICLES.map((article, index) => {
          const href = satelliteHref(
            project,
            'section',
            `https://blog.contextlm.top/${lang === 'en' ? article.enSlug : article.slug}/`,
          );
          return (
            <article className={index === 0 ? 'blog-article blog-article-lead' : 'blog-article'} key={article.slug}>
              <time dateTime={article.date}>{article.date}</time>
              <h2><a href={href}>{article.title[lang]}</a></h2>
              <p>{article.excerpt[lang]}</p>
            </article>
          );
        })}
      </div>
      <figcaption>{lang === 'zh' ? '标题、日期与摘要依据博客公开文章整理。' : 'Titles, dates, and summaries are drawn from public blog articles.'}</figcaption>
    </figure>
  );
}

function SparklistMaterial({ lang }: { lang: SiteLang }) {
  const project = PROJECTS.sparklist;
  const items = [
    {
      number: '01',
      score: '74',
      status: 'GO',
      title: { zh: 'AI 编程额度与计费透明化', en: 'AI coding quotas and billing transparency' },
      summary: {
        zh: '近 14 日 14 帖、14 位作者。额度消耗、套餐涨价和计费规则成为集中讨论；付费信号不足。',
        en: '14 posts by 14 authors in 14 days. Quota use, plan prices, and billing rules recur; payment evidence remains insufficient.',
      },
      anchor: 'item-1',
    },
    {
      number: '02',
      score: '72',
      status: 'WAIT',
      title: { zh: '数据库故障排查与可观测', en: 'Database troubleshooting and observability' },
      summary: {
        zh: '近 14 日 8 帖、8 位作者。MySQL 崩溃、Redis 挂起与事务告警形成问题聚类。',
        en: '8 posts by 8 authors in 14 days. MySQL crashes, Redis failures, and transaction warnings form the cluster.',
      },
      anchor: 'item-2',
    },
  ];

  return (
    <figure className="project-material issue-material crop-sheet">
      <div className="material-heading">
        <span>2026-W31</span>
        <span>{lang === 'zh' ? '近 14 天公开讨论' : '14 days of public discussions'}</span>
      </div>
      <h2>{lang === 'zh' ? '本周建品机会 Top10' : 'This week’s Top 10 builder opportunities'}</h2>
      <div className="issue-list">
        {items.map((item) => (
          <article className="issue-item" key={item.number}>
            <div className="issue-score">
              <strong>{item.score}</strong>
              <span>{item.status}</span>
            </div>
            <div>
              <h3><a href={satelliteHref(project, 'section', `https://sparklist.contextlm.top/report/latest.html#${item.anchor}`)}>{item.title[lang]}</a></h3>
              <p>{item.summary[lang]}</p>
            </div>
          </article>
        ))}
      </div>
      <figcaption>{lang === 'zh' ? '真实 issue 节选。评分不是投资或可建性承诺。' : 'Excerpt from a real issue. Scores are not investment or feasibility promises.'}</figcaption>
    </figure>
  );
}

function WhyMaterial({ lang }: { lang: SiteLang }) {
  return (
    <figure className="project-material why-material crop-sheet">
      <div className="argument-card">
        <span>{lang === 'zh' ? '示例观点' : 'Sample conviction'}</span>
        <blockquote>{lang === 'zh' ? '“AI绝对有主观意识”' : '“Coffee is superior to tea”'}</blockquote>
      </div>
      <ol className="argument-flow">
        <li>
          <span>01</span>
          <div><strong>{lang === 'zh' ? '立场先锁定' : 'Position fixed'}</strong><p>{lang === 'zh' ? '问题不再开放，结论已经选定。' : 'The conclusion is chosen before research begins.'}</p></div>
        </li>
        <li>
          <span>02</span>
          <div><strong>{lang === 'zh' ? '支持材料汇入' : 'Support assembled'}</strong><p>{lang === 'zh' ? '检索与生成围绕既定立场展开。' : 'Search and generation revolve around the fixed position.'}</p></div>
        </li>
        <li>
          <span>03</span>
          <div><strong>{lang === 'zh' ? '偏误变得可见' : 'Bias made visible'}</strong><p>{lang === 'zh' ? '“看起来成立”不等于事实裁决。' : 'Looking convincing is not a factual verdict.'}</p></div>
        </li>
      </ol>
      <figcaption>{lang === 'zh' ? '示例观点与真实流程。本页不调用模型，不展示伪造结果。' : 'A sample conviction and the real flow. No model is called and no result is fabricated here.'}</figcaption>
    </figure>
  );
}

function PricerMaterial({ lang }: { lang: SiteLang }) {
  return (
    <figure className="project-material pricer-material crop-sheet">
      <div className="material-heading">
        <span>orders.csv</span>
        <span>{lang === 'zh' ? '格式示例，非真实订单' : 'Format sample, not real orders'}</span>
      </div>
      <div className="table-wrap">
        <table className="csv-table">
          <thead><tr><th>{lang === 'zh' ? '项目' : 'Item'}</th><th>{lang === 'zh' ? '起止时间' : 'Time slot'}</th><th>{lang === 'zh' ? '结算' : 'Amount'}</th><th>{lang === 'zh' ? '状态' : 'Status'}</th></tr></thead>
          <tbody>
            <tr><td>{lang === 'zh' ? '示例时段 A' : 'Sample slot A'}</td><td>19:00<br />20:00</td><td>¥100</td><td>{lang === 'zh' ? '已履约' : 'Fulfilled'}</td></tr>
            <tr><td>{lang === 'zh' ? '示例时段 B' : 'Sample slot B'}</td><td>21:00<br />22:00</td><td>¥80</td><td>{lang === 'zh' ? '已履约' : 'Fulfilled'}</td></tr>
          </tbody>
        </table>
      </div>
      <ol className="pricing-flow">
        <li><span>01</span>{lang === 'zh' ? '映射订单字段' : 'Map order fields'}</li>
        <li><span>02</span>{lang === 'zh' ? '预览需求负荷' : 'Preview demand load'}</li>
        <li><span>03</span>{lang === 'zh' ? '生成分时方案' : 'Produce time-based plan'}</li>
      </ol>
      <p className="material-note">{lang === 'zh' ? '实际输入还需开始与结束时间、结算金额和履约状态；场地、单元、人员可选。' : 'Live inputs include start and end times, settlement amount, and fulfilment status. Venue, unit, and staff are optional.'}</p>
      <figcaption>{lang === 'zh' ? '输入字段与流程来自 Pricer 公开页面，金额为示例格式。' : 'Fields and flow come from the public Pricer page. Amounts are format examples.'}</figcaption>
    </figure>
  );
}

function CanjuMaterial({ lang }: { lang: SiteLang }) {
  return (
    <figure className="project-material canju-material crop-sheet">
      <div className="board-layout">
        <div
          className="xiangqi-board"
          role="img"
          aria-label={lang === 'zh' ? '示例棋盘：黑方士、将在上方，红方车在中路，红方帅在下方。' : 'Sample board: black advisor and general above, red rook on the central file, red general below.'}
        >
          <span className="river river-top" aria-hidden="true">{lang === 'zh' ? '楚河' : 'Chu river'}</span>
          <span className="river river-bottom" aria-hidden="true">{lang === 'zh' ? '汉界' : 'Han border'}</span>
          <span className="piece black-piece" style={{ gridColumn: 4, gridRow: 1 }}>士</span>
          <span className="piece black-piece" style={{ gridColumn: 5, gridRow: 1 }}>将</span>
          <span className="piece red-piece" style={{ gridColumn: 5, gridRow: 5 }}>车</span>
          <span className="piece red-piece" style={{ gridColumn: 5, gridRow: 10 }}>帅</span>
        </div>
        <div className="board-notation">
          <span>{lang === 'zh' ? '示例局面' : 'Sample position'}</span>
          <code>3ak4/9/9/9/4R4/9/9/9/9/4K4 w - - 0 1</code>
          <dl>
            <div><dt>{lang === 'zh' ? '规则' : 'Rules'}</dt><dd>C++20</dd></div>
            <div><dt>{lang === 'zh' ? '分析' : 'Analysis'}</dt><dd>Pikafish / UCCI</dd></div>
            <div><dt>{lang === 'zh' ? '评分与 PV' : 'Score and PV'}</dt><dd>{lang === 'zh' ? '在实际工具中计算' : 'Calculated in the live tool'}</dd></div>
          </dl>
        </div>
      </div>
      <figcaption>{lang === 'zh' ? '示例局面用于说明棋盘与 FEN，不构成残局答案。' : 'The sample position explains the board and FEN. It is not an endgame solution.'}</figcaption>
    </figure>
  );
}

function EloMaterial({ lang }: { lang: SiteLang }) {
  return (
    <figure className="project-material elo-material crop-sheet">
      <div className="material-heading">
        <span>{lang === 'zh' ? '示例赛事' : 'Sample event'}</span>
        <span>{lang === 'zh' ? '起始分相同，K = 32' : 'Equal starting ratings, K = 32'}</span>
      </div>
      <div className="elo-match" aria-label={lang === 'zh' ? '示例比分：选手 A 一比零胜选手 B' : 'Sample score: player A defeats player B, one to zero'}>
        <span>{lang === 'zh' ? '选手 A' : 'Player A'}</span>
        <strong>1 : 0</strong>
        <span>{lang === 'zh' ? '选手 B' : 'Player B'}</span>
      </div>
      <table className="elo-table">
        <thead><tr><th>{lang === 'zh' ? '排名' : 'Rank'}</th><th>{lang === 'zh' ? '选手' : 'Player'}</th><th>{lang === 'zh' ? '赛前' : 'Before'}</th><th>{lang === 'zh' ? '赛后' : 'After'}</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>{lang === 'zh' ? '选手 A' : 'Player A'}</td><td>1500</td><td><strong>1516</strong></td></tr>
          <tr><td>2</td><td>{lang === 'zh' ? '选手 B' : 'Player B'}</td><td>1500</td><td><strong>1484</strong></td></tr>
        </tbody>
      </table>
      <p className="material-note">{lang === 'zh' ? '同分对局，胜者增加 16，负者减少 16。发布后排名才更新。' : 'With equal ratings, the winner gains 16 and the loser loses 16. Ratings change only on publish.'}</p>
      <figcaption>{lang === 'zh' ? '明确标注的演示算术，不是实际用户、赛事或对局。' : 'Explicit demonstration arithmetic, not a real user, event, or match.'}</figcaption>
    </figure>
  );
}

export default function ProjectMaterial({ slug, lang }: Props) {
  switch (slug) {
    case 'blog': return <BlogMaterial lang={lang} />;
    case 'sparklist': return <SparklistMaterial lang={lang} />;
    case 'why': return <WhyMaterial lang={lang} />;
    case 'pricer': return <PricerMaterial lang={lang} />;
    case 'canju': return <CanjuMaterial lang={lang} />;
    case 'elo': return <EloMaterial lang={lang} />;
  }
}
