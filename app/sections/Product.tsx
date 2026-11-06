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

/**
 * Product pillar: Context OS — four product facts, each linked to the page
 * that carries the detail (playbook / integration / pricing).
 *
 * 只写当前版本可复现的事实；不写竞品能力表、不写未核验的对比结论。
 */
export default function Product() {
  const { t } = useSiteLocale();

  const facts: Fact[] = [
    {
      title: t('资料问答，答案带引用', 'Document Q&A with citations'),
      description: t(
        '导入 PDF、Word、Markdown 或网页后直接提问；回答里的每条结论都能点回原文档的具体位置核对。',
        'Ingest PDFs, Word files, Markdown or web pages and ask directly — every claim links back to the exact spot in the source you can check.',
      ),
      href: 'https://app.contextlm.top/scenarios/paper-library',
      cta: t('看论文与文献库场景', 'See the paper library playbook'),
    },
    {
      title: t('免登录的只读分享', 'Read-only sharing without sign-in'),
      description: t(
        '把整个知识库以公开链接分享出去，客户或读者无需注册即可提问；原文不会离开你的设置范围，链接可随时撤销。',
        'Share the whole knowledge base behind a public link; clients and readers ask without an account, the source text stays inside your settings, and the link can be revoked at any time.',
      ),
      href: 'https://app.contextlm.top/scenarios/public-kb-qa',
      cta: t('看公开知识库问答', 'See public knowledge-base Q&A'),
    },
    {
      title: t('给 Agent 用的检索接口', 'Retrieval for agents'),
      description: t(
        '同一个库可以经 MCP 或云端 API 被 Cursor、Claude 等客户端检索——人机共用一份资料与一套引用。',
        'The same library is searchable over MCP or the cloud API from Cursor, Claude and other clients — people and agents share one set of sources and citations.',
      ),
      href: 'https://app.contextlm.top/integrations/mcp',
      cta: t('看 MCP 与 API 接入', 'See MCP and API access'),
    },
    {
      title: t('按所有者计费', 'Paid by the library owner'),
      description: t(
        '访客提问不收费也不注册，模型与存储用量记在库所有者账户上，可设访客每日提问上限。',
        'Visitors never pay or sign up; model and storage usage is billed to the library owner, with an optional daily cap per visitor.',
      ),
      href: 'https://app.contextlm.top/pricing',
      cta: t('看定价与额度', 'See pricing and quotas'),
    },
  ];

  return (
    <section id="product" className="py-20 px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <img
            src="/brand/context-os-mark.svg"
            alt=""
            width={36}
            height={36}
            className="w-9 h-9 rounded-lg shrink-0"
          />
          <div>
            <h2 className="text-2xl font-bold text-text-primary leading-tight">Context OS</h2>
            <p className="text-sm text-accent">
              {t('带引用的资料问答知识库', 'A document knowledge base that answers with citations')}
            </p>
          </div>
        </div>
        <p className="text-sm text-text-muted mb-6 max-w-2xl">
          {t(
            '本站（contextlm.top）是品牌与营销主页；产品应用在 app.contextlm.top——注册、上传资料、分享与计费都在那里完成。',
            'This site (contextlm.top) is the brand and marketing home; the product app lives at app.contextlm.top — sign-up, document upload, sharing and billing all happen there.',
          )}
        </p>

        <ol className="border-t border-border-subtle mb-10">
          {facts.map((fact, i) => (
            <li
              key={fact.title}
              className="flex gap-5 md:gap-8 py-5 border-b border-border-subtle"
            >
              <span className="text-sm font-medium text-text-subtle tabular-nums pt-0.5 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-base font-semibold text-text-primary mb-1">{fact.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed mb-2">{fact.description}</p>
                <a
                  href={fact.href}
                  className="text-sm text-accent hover:text-accent-hover transition-colors"
                >
                  {fact.cta} →
                </a>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Button href={APP_SIGNUP} size="lg" data-testid="product-cta-signup">
            {t('免费注册', 'Create a free account')}
            <svg
              className="ml-1.5 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Button>
          <Button
            href="https://app.contextlm.top/scenarios"
            variant="secondary"
            size="lg"
            data-testid="product-cta-demos"
          >
            {t('先看公开示例库', 'Browse the public demos')}
          </Button>
        </div>
      </div>
    </section>
  );
}
