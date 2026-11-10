'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import { useSiteLocale } from '@/lib/site-locale';

const APP_SIGNUP =
  'https://app.contextlm.top/register?next=' +
  encodeURIComponent('/chat') +
  '&utm_source=portal&utm_medium=hero&utm_campaign=signup&utm_content=hero_primary';

const PUBLIC_DEMO = 'https://app.contextlm.top/shared/kb/6a2d1cb1-61a5-48ee-b072-5d71a3ff771f';

export default function Hero() {
  const { lang, t } = useSiteLocale();

  return (
    <section className="home-hero proof-grid">
      <div className="site-container hero-grid">
        <div className="home-hero-copy">
          <h1>
            {lang === 'zh' ? (
              <>一个项目，<br className="desktop-break" />装下你的全部知识工作</>
            ) : 'One project for all your knowledge work'}
          </h1>
          <p className="hero-lede">
            {t(
              '全能个人知识库：Chat / RAG / WebSearch，MCP / 云端 API，本地 MCP 与云托管自由选择。公开分享，按量计费。',
              'The all-in-one personal AI knowledge base: Chat / RAG / WebSearch, MCP / Cloud API, Local MCP or cloud hosting. Share publicly and pay as you go.',
            )}
          </p>
          <div className="hero-actions">
            <Button href={APP_SIGNUP} size="lg" data-testid="hero-cta-signup">
              {t('免费注册', 'Register free')}
            </Button>
            <Button
              href="https://app.contextlm.top/scenarios"
              variant="secondary"
              size="lg"
              data-testid="hero-demo-scenarios"
            >
              {t('打开公开示例', 'Open public demos')}
            </Button>
          </div>
          <a className="creator-link" href="#studio" data-testid="hero-entry-studio">
            {t('进入创作者空间', 'Creator space')}
          </a>
          <dl className="hero-facts">
            <div><dt>{t('三种交互', 'Three modes')}</dt><dd>{t('Chat / RAG / WebSearch', 'Chat / RAG / WebSearch')}</dd></div>
            <div><dt>{t('两种运行方式', 'Two ways to run')}</dt><dd>{t('本地 MCP / 云托管', 'Local MCP / cloud hosting')}</dd></div>
            <div><dt>{t('开放接口', 'Open interfaces')}</dt><dd>{t('MCP / 云端 API', 'MCP / Cloud API')}</dd></div>
          </dl>
        </div>

        <div className="evidence-proof" aria-label={t('Context OS 真实产品证据', 'Context OS product evidence')}>
          <figure className="evidence-answer crop-sheet">
            <a href={PUBLIC_DEMO} data-testid="hero-evidence-answer">
              <img
                src="/images/evidence-answer.png"
                alt={t('Context OS 公开示例中的真实问题、回答与引用编号', 'A real question, answer, and citations from the Context OS public demo')}
                width="779"
                height="584"
                fetchPriority="high"
              />
            </a>
            <figcaption>{t('公开示例：问题、回答与引用', 'Public demo: question, answer, and citations')}</figcaption>
          </figure>
          <span className="evidence-connector" aria-hidden="true" />
          <figure className="evidence-source crop-sheet">
            <a href={PUBLIC_DEMO} data-testid="hero-evidence-source">
              <img
                src="/images/evidence-source.png"
                alt={t('与公开示例回答对应的原文段落，供逐条核对', 'The corresponding source passage from the public demo for verification')}
                width="1000"
                height="760"
              />
            </a>
            <figcaption>{t('公开项目原文摘录：引用来源 2', 'Public source excerpt: citation 2')}</figcaption>
          </figure>
          <div className="evidence-transcript" aria-label={t('校样文字摘录', 'Evidence transcript')}>
            <p><strong>{t('问题', 'Question')}</strong>Ontology 的核心构成要素有哪些？请根据当前项目资料简要回答，并附上原文引用。</p>
            <p><strong>{t('回答中的引用 2', 'Answer citation 2')}</strong>本体是「领域里有哪些类型的事物、它们如何相连」的蓝图，是数据的形状，不是数据本身，三块积木是实体类型、属性、关系。</p>
            <p><strong>{t('原文来源 2', 'Source 2')}</strong>「领域里有哪些类型的事物、它们如何相连」的蓝图——是数据的形状，不是数据本身。三块积木：实体类型、属性、关系。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
