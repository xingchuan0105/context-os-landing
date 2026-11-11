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
              <>
                <span className="hero-line">一个项目，</span>
                <span className="hero-line">装下你的全部知识工作</span>
              </>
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

      </div>

      <div className="site-container">
          <figure className="evidence-shot">
            <img
              src="/images/evidence-answer.png"
              alt={t(
                'Context OS 公开示例项目中的真实问答：问题、带编号的原文引用与资料来源列表',
                'A real Q&A from the Context OS public demo: the question, numbered citations, and the source list',
              )}
              width={1920}
              height={1230}
              loading="eager"
            />
            <figcaption>
              {t(
                '公开示例项目 · Ontology 教学/工程实践 · 85 篇资料，回答逐条标注原文引用',
                'Public demo project · Ontology teaching and practice · 85 sources, every claim cited to the original text',
              )}
            </figcaption>
          </figure>
      </div>
    </section>
  );
}
