'use client';

import React from 'react';
import { PROJECTS, PROJECT_SLUGS, projectPath } from '@/lib/projects';
import { useSiteLocale } from '@/lib/site-locale';

const DESCRIPTIONS = {
  blog: { zh: '方法、观察与产品叙事', en: 'Methods and product notes' },
  sparklist: { zh: '每周从论坛需求信号中挑选机会', en: 'Weekly opportunities from forum signals' },
  why: { zh: '输入观点，观察支持性证据如何形成', en: 'Inspect evidence for a fixed conviction' },
  pricer: { zh: '管理空间与时段资源定价', en: 'Space and time-slot pricing' },
  canju: { zh: '浏览残局并研究着法', en: 'Endgames and variations' },
  elo: { zh: '记录线下对局比分与排名', en: 'Offline scores and rankings' },
} as const;

export default function Studio() {
  const { lang, t } = useSiteLocale();

  return (
    <section id="studio" className="studio-index section-space">
      <div className="site-container">
        <div className="section-heading split-heading">
          <h2>{t('六个独立项目', 'Six independent projects')}</h2>
          <p>{t('每个入口先展示真实内容与使用方式，再进入实际站点。', 'Each entry shows real material and how to begin before opening the actual site.')}</p>
        </div>
        <ul className="satellite-list">
          {PROJECT_SLUGS.map((slug) => {
            const project = PROJECTS[slug];
            return (
              <li key={slug}>
                <a href={projectPath(slug, lang)} data-testid={`studio-${slug}`}>
                  <h3>{project.name[lang]}</h3>
                  <p>{DESCRIPTIONS[slug][lang]}</p>
                  <span>{t(`了解${project.name.zh}`, `Explore ${project.name.en}`)}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
