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

        <div className="evidence-proof" aria-label={t('Context OS 真实产品证据', 'Context OS product evidence')}>
          <figure className="evidence-answer crop-sheet">
            <a href={PUBLIC_DEMO} data-testid="hero-evidence-answer">
              <p className="evidence-q">{t('问：Ontology 的核心构成要素有哪些？', 'Q: What are the core building blocks of an ontology?')}</p>
              <p className="evidence-a">
                {t(
                  '答：这批资料里 Ontology 有三种用法，构成要素随视角不同；三套词汇可以对齐，但不要混成一个词。',
                  'A: In this corpus ontology has three uses; the building blocks vary by vantage point, and the three vocabularies can be aligned without collapsing into one word.',
                )}
              </p>
              <span className="evidence-caption">{t('公开示例：回答与引用', 'Public demo: answer and citations')}</span>
            </a>
          </figure>
          <figure className="evidence-source crop-sheet">
            <a href={PUBLIC_DEMO} data-testid="hero-evidence-source">
              <p className="evidence-quote">
                {t(
                  '「领域里有哪些类型的事物、它们如何相连」的蓝图——是数据的形状，不是数据本身。三块积木：实体类型、属性、关系。',
                  'A blueprint of which kinds of things exist in a domain and how they connect — the shape of the data, not the data itself. Three building blocks: entity types, properties, relations.',
                )}
              </p>
              <span className="evidence-caption">
                {t('对应原文段落 · wiki__Synthesis__三类 Ontology 视角对照.md', 'Corresponding source passage · wiki__Synthesis__three-ontology-views.md')}
              </span>
            </a>
          </figure>
        </div>
      </div>
    </section>
  );
}
