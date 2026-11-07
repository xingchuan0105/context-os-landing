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
      title: t("资料问答，答案附带原文引用", "Document Q&A with source citations"),
      description: t("导入 PDF、Office 文档、Markdown 与网页并提问。回答提供段落引用，支持打开源文件核对段落（PDF 文档附页码）。", "Ingest PDFs, Office documents, markdown, or web links and ask questions. Claims carry citations to verify against the source text."),
      href: 'https://app.contextlm.top/scenarios/paper-library',
      cta: t("查看论文与文献库场景方案", "View paper library scenarios"),
    },
    {
      title: t("免登录公开分享", "Public link sharing without sign-in"),
      description: t("生成项目公开链接，访客无需注册即可在线提问。数据保持设定访问边界，链接可按需撤销。", "Publish a project as a public link; guests ask questions without an account, and owners can revoke links in settings."),
      href: 'https://app.contextlm.top/scenarios/public-kb-qa',
      cta: t("查看免登录公开知识库问答", "View public knowledge base Q&A"),
    },
    {
      title: t("面向外部 Agent 的标准接口", "Standard interfaces for external agents"),
      description: t("项目支持通过标准 MCP 或云端 API 供 Cursor、Claude 等客户端检索。人类用户与外部 Agent 共享同一套资料源。", "Projects connect to Cursor and Claude over MCP or Cloud API. Humans and agents share the same sources and citations."),
      href: 'https://app.contextlm.top/integrations/mcp',
      cta: t("查看 MCP 与 API 接入文档", "View MCP and API docs"),
    },
    {
      title: t("所有者承担访客问答费用", "Owner covers guest Q&A cost"),
      description: t("外部访客免除付费与注册要求。问答消耗计入项目所有者钱包，支持配置单人每日提问上限。", "External guests require no payment and no account. Model usage bills to the owner wallet, with a configurable question cap per day."),
      href: 'https://app.contextlm.top/pricing',
      cta: t("查看定价与配额说明", "View pricing and quota details"),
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
              {t("带引用的个人 AI 知识库与文档问答", "Personal AI knowledge base software with citations")}
            </p>
          </div>
        </div>
        <p className="text-sm text-text-muted mb-6 max-w-2xl">
          {t("本站（contextlm.top）为品牌主页；产品应用运行在 app.contextlm.top，提供注册、资料导入、分享配置与账户计费。", "This site (contextlm.top) is the brand home; the web application runs at app.contextlm.top for account access, file ingestion, and sharing.")}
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
            {t("免费注册", "Create free account")}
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
            {t("浏览公开示例项目", "Browse public demo projects")}
          </Button>
        </div>
      </div>
    </section>
  );
}
