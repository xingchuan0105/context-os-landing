'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import { useSiteLocale } from '@/lib/site-locale';

const APP_SIGNUP =
  'https://app.contextlm.top/register?next=' +
  encodeURIComponent('/chat') +
  '&utm_source=portal&utm_medium=landing&utm_campaign=signup&utm_content=product_section';

type Fact = {
  title: string;
  description: string;
  href: string;
  cta: string;
};

export default function Product() {
  const { t } = useSiteLocale();

  const facts: Fact[] = [
    {
      title: t('资料问答，答案附带原文引用', 'Cited document Q&A'),
      description: t(
        '导入 PDF、Office 文档、Markdown 与网页并提问。回答提供段落引用，支持打开源文件核对原文。',
        'Import documents. Open citations in their sources.',
      ),
      href: 'https://app.contextlm.top/scenarios/paper-library',
      cta: t('查看论文与文献库场景方案', 'Paper scenarios'),
    },
    {
      title: t('免登录公开分享', 'Public guest access'),
      description: t(
        '生成项目公开链接，访客无需注册即可在线提问。链接可按需撤销。',
        'Publish a guest Q&A link. Revoke anytime.',
      ),
      href: 'https://app.contextlm.top/scenarios/public-kb-qa',
      cta: t('查看免登录公开知识库问答', 'Public Q&A'),
    },
    {
      title: t('面向外部 Agent 的标准接口', 'Agent interfaces'),
      description: t(
        '项目通过标准 MCP 或云端 API 供 Cursor、Claude 等客户端检索，人类用户与 Agent 使用同一套资料。',
        'Query one project from agents through MCP or Cloud API.',
      ),
      href: 'https://app.contextlm.top/integrations/mcp',
      cta: t('查看 MCP 与 API 接入文档', 'Agent docs'),
    },
    {
      title: t('所有者承担访客问答费用', 'Owner-paid Q&A'),
      description: t(
        '访客免除付费与注册要求。问答消耗计入项目所有者钱包，可配置单人每日提问上限。',
        'Guests pay nothing. Owner usage has a daily cap.',
      ),
      href: 'https://app.contextlm.top/pricing',
      cta: t('查看定价与配额说明', 'Pricing'),
    },
  ];

  return (
    <>
      <section id="product" className="product-proof section-space">
        <div className="site-container">
          <div className="section-heading product-heading">
            <div className="product-name">
              <img src="/brand/context-os-mark.svg" alt="" width="42" height="42" />
              <h2>Context OS</h2>
            </div>
            <p>{t('先看四条可以现场复核的产品事实。', 'Inspect four facts.')}</p>
          </div>
          <ol className="product-facts">
            {facts.map((fact, index) => (
              <li key={fact.title}>
                <span className="list-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{fact.title}</h3>
                <p>{fact.description}</p>
                <a className="text-link" href={fact.href}>{fact.cta}</a>
              </li>
            ))}
          </ol>
          <div className="product-actions">
            <Button href={APP_SIGNUP} size="lg" data-testid="product-cta-signup">{t('免费注册', 'Register free')}</Button>
            <Button href="https://app.contextlm.top/scenarios" variant="secondary" size="lg" data-testid="product-cta-demos">
              {t('浏览公开示例项目', 'Public demos')}
            </Button>
          </div>
        </div>
      </section>

      <section className="corpus-band ink-band" aria-labelledby="corpus-title">
        <div className="site-container corpus-grid">
          <div className="corpus-number"><strong>285</strong><span>{t('篇工程实践语料', 'engineering sources')}</span></div>
          <div className="corpus-copy">
            <h2 id="corpus-title">{t('不等演示视频，直接进库提问', 'Query the library directly')}</h2>
            <p>{t('两个真实公开项目都可浏览资料并进行访客问答；大型语料库用于检查检索覆盖与引用密度。', 'Browse sources and ask questions in two live projects. Use the large corpus to test retrieval and citations.')}</p>
          </div>
          <div className="corpus-links">
            <a href="https://app.contextlm.top/shared/kb/6a2d1cb1-61a5-48ee-b072-5d71a3ff771f">{t('打开官方公开示例项目', 'Open the official public demo')}</a>
            <a href="https://app.contextlm.top/shared/kb/db5ce973-a03c-4049-84f1-94900051156a">{t('查询 285 篇工程实践深库', 'Query the corpus')}</a>
          </div>
        </div>
      </section>
    </>
  );
}
