'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import { useSiteLocale } from '@/lib/site-locale';

/**
 * Brand vision: AI + Men (what we pursue) vs AI − Men (what we oppose).
 */
export default function Vision() {
  const { t } = useSiteLocale();

  return (
    <section id="vision" className="py-20 px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-text-primary text-center mb-3">
          {t("团队立场", "Our stance")}
        </h2>
        <p className="text-sm text-text-muted text-center mb-12">
          {t("同一项技术，两种路径。", "One technology, two paths.")}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card hover={false} className="border-[#f54e00]/25">
            <div className="flex items-baseline gap-3 mb-3">
              <span className="text-3xl font-bold leading-none text-[#f54e00]">+</span>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">AI + Men</h3>
                <p className="text-xs font-medium tracking-wide uppercase text-[#f54e00]/80">
                  {t("建设目标", "What we support")}
                </p>
              </div>
            </div>
            <p className="text-sm text-text-muted leading-relaxed">
              {t("人工智能作为人类增益工具：协助大众开展知识研究、内容创作与自主表达，让个人积累、分享并受益于私有知识。", "AI as human augmentation: tools that assist knowledge work, creative projects, and independent expression. People accumulate, share, and benefit from personal knowledge.")}
            </p>
          </Card>

          <Card hover={false}>
            <div className="flex items-baseline gap-3 mb-3">
              <span className="text-3xl font-bold leading-none text-text-subtle">−</span>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">AI − Men</h3>
                <p className="text-xs font-medium tracking-wide uppercase text-text-subtle">
                  {t("反对倾向", "What we oppose")}
                </p>
              </div>
            </div>
            <p className="text-sm text-text-muted leading-relaxed">
              {t("以自动化为名义剥离人类岗位并将大众排除在经济体系之外。技术效率不可建立在排斥人类参与的基础之上。", "Automation that removes human jobs and excludes people from the economy. Operational efficiency must not depend on human exclusion.")}
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
