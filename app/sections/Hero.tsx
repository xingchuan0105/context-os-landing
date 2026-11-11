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
        </div>

        <figure className="evidence-shot">
          <img
            src="/images/empty-state.png"
            alt={t(
              'Context OS 公开项目工作台：左侧是项目与 85 份资料范围，右侧是访客提问输入框',
              'The Context OS public project workspace: the project and its 85 sources on the left, the guest question input on the right',
            )}
            width={1400}
            height={980}
            loading="eager"
          />
        </figure>

            <dl className="hero-facts">
              <div><dt>{t('三种交互', 'Three modes')}</dt><dd>{t('Chat / RAG / WebSearch', 'Chat / RAG / WebSearch')}</dd></div>
              <div><dt>{t('两种运行方式', 'Two ways to run')}</dt><dd>{t('本地 MCP / 云托管', 'Local MCP / cloud hosting')}</dd></div>
              <div><dt>{t('开放接口', 'Open interfaces')}</dt><dd>{t('MCP / 云端 API', 'MCP / Cloud API')}</dd></div>
            </dl>
      </div>
    </section>
  );
}
