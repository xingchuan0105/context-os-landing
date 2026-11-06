'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useSiteLocale } from '@/lib/site-locale';

const APP_SIGNUP =
  'https://app.contextlm.top/register?next=' +
  encodeURIComponent('/chat') +
  '&utm_source=portal&utm_medium=hero&utm_campaign=signup&utm_content=hero_primary';

/**
 * Product hero: Context OS as the single gravity — who it serves, what task it
 * completes, one primary CTA. The creator space is a secondary text entry
 * below the CTA.
 *
 * 演示区只写“能做什么”的真实任务，不摆未经现场核验的模型回答；可核验的
 * 真实输出由场景页挂官方公开示例库承担。
 */
export default function Hero() {
  const { t } = useSiteLocale();

  return (
    <section className="relative min-h-[82vh] flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Banner glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(ellipse_55%_60%_at_50%_0%,rgba(245,78,0,0.10),transparent)]"
      />

      <div className="relative text-center max-w-3xl mx-auto mb-10">
        <img
          src="/brand/contextlm-mark.svg"
          alt="ContextLM"
          width={48}
          height={48}
          className="w-12 h-12 rounded-xl mx-auto mb-5"
        />
        <p className="text-sm font-medium tracking-[0.25em] uppercase text-text-subtle mb-4">
          Context OS
        </p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text-primary mb-5 leading-tight">
          {t(
            '把你的文档，变成能回答、有引用的 AI 知识库',
            'Turn your documents into an AI knowledge base that answers — with citations',
          )}
        </h1>
        <p className="text-lg text-text-muted leading-relaxed">
          {t(
            '给独立研究者与小团队：导入私有资料，直接向它提问；每个结论都带可逐条核对的来源引用。',
            'For independent researchers and small teams: ingest your private materials, ask questions directly, and get answers whose claims link back to checkable sources.',
          )}
        </p>
      </div>

      {/* 任务清单：描述可完成的工作，不伪造模型输出 */}
      <Card hover={false} className="relative w-full max-w-2xl text-left mb-8">
        <p className="text-xs font-medium tracking-wide uppercase text-text-subtle mb-3">
          {t('你可以直接做的事', 'What you can do')}
        </p>
        <ul className="space-y-2 text-sm text-text-muted">
          <li>
            {t(
              '上传产品手册，问「退款政策怎么规定」，回答指出原文页码',
              'Upload a product manual and ask what the refund policy says — the answer points to the page',
            )}
          </li>
          <li>
            {t(
              '把同一课题的多篇论文放进一个项目，比较方法、样本与结论的分歧',
              'Put several papers on one question into a project and compare where method, sample and conclusion diverge',
            )}
          </li>
          <li>
            {t(
              '把知识库以只读方式分享给客户或读者，对方无需注册即可提问',
              'Share the knowledge base read-only with clients or readers — they ask without signing up',
            )}
          </li>
          <li>
            {t(
              '通过 MCP 或 API 让 Cursor、Claude 等客户端检索同一个库',
              'Let Cursor, Claude and other clients search the same library over MCP or the API',
            )}
          </li>
        </ul>
        <p className="text-xs text-text-subtle mt-4">
          {t(
            '每个场景都有可现场提问的公开示例库：',
            'Every playbook links a public demo library you can question directly:',
          )}{' '}
          <a
            href="https://app.contextlm.top/scenarios"
            className="text-accent hover:text-accent-hover transition-colors"
            data-testid="hero-demo-scenarios"
          >
            {t('查看场景与示例', 'See playbooks and demos')} →
          </a>
        </p>
      </Card>

      <div className="relative flex flex-col items-center gap-4">
        <Button href={APP_SIGNUP} size="lg" data-testid="hero-cta-signup">
          {t('免费注册，获得第一条有引用的回答', 'Start free — get your first cited answer')}
        </Button>
        <p className="text-sm text-text-subtle">
          {t('找博客、周报与实验？', 'Looking for the blog, weekly, and experiments?')}{' '}
          <a
            href="#studio"
            className="text-accent hover:text-accent-hover transition-colors"
            data-testid="hero-entry-studio"
          >
            {t('进入创作者空间', 'Enter the creator space')} ↓
          </a>
        </p>
      </div>
    </section>
  );
}
