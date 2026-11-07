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
          {t("将私有文档构建为带引用的个人 AI 知识库", "Turn documents into a personal AI knowledge base with citations")}
        </h1>
        <p className="text-lg text-text-muted leading-relaxed">
          {t("面向独立研究者与团队：导入私有资料并提交问题，每条回答附带原文段落引用，PDF 文档附页码。", "For researchers and teams: ingest private documents, ask questions, and receive answers with checkable citations.")}
        </p>
      </div>

      {/* 任务清单：描述可完成的工作，不伪造模型输出 */}
      <Card hover={false} className="relative w-full max-w-2xl text-left mb-8">
        <p className="text-xs font-medium tracking-wide uppercase text-text-subtle mb-3">
          {t("核心使用场景", "What you can do")}
        </p>
        <ul className="space-y-2 text-sm text-text-muted">
          <li>
            {t("上传产品手册，提问退款规定，系统标注原文条款与页码（PDF）", "Upload a product manual and ask about refund terms; the answer cites the page number")}
          </li>
          <li>
            {t("导入同一研究课题的多篇论文，对比研究方法、样本规模与结论分歧", "Add research papers into a project to compare methods, sample sizes, and empirical conclusions")}
          </li>
          <li>
            {t("生成公开链接分享知识库，读者无需注册即可在线提问", "Share the knowledge base via a public link; readers ask questions without account registration")}
          </li>
          <li>
            {t("通过标准 MCP 或云端 API 为 Cursor、Claude 等 Agent 提供检索接口", "Connect Cursor, Claude, and external agents to the knowledge base via MCP or Cloud API")}
          </li>
        </ul>
        <p className="text-xs text-text-subtle mt-4">
          {t("查看包含现场免登录问答的公开示例项目：", "Explore public demo projects with guest Q&A access:")}{' '}
          <a
            href="https://app.contextlm.top/scenarios"
            className="text-accent hover:text-accent-hover transition-colors"
            data-testid="hero-demo-scenarios"
          >
            {t("查看场景方案与示例", "View scenarios and demos")} →
          </a>
        </p>
      </Card>

      <div className="relative flex flex-col items-center gap-4">
        <Button href={APP_SIGNUP} size="lg" data-testid="hero-cta-signup">
          {t("免费注册，获取第一条带引用的回答", "Register free and receive your first cited answer")}
        </Button>
        <p className="text-sm text-text-subtle">
          {t("查阅博客、周报与技术实验？", "Explore the blog, newsletters, and experiments?")}{' '}
          <a
            href="#studio"
            className="text-accent hover:text-accent-hover transition-colors"
            data-testid="hero-entry-studio"
          >
            {t("进入创作者空间", "Enter creator space")} ↓
          </a>
        </p>
      </div>
    </section>
  );
}
