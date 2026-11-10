'use client';

import React from 'react';
import { useSiteLocale } from '@/lib/site-locale';

export default function Vision() {
  const { t } = useSiteLocale();

  return (
    <section id="vision" className="vision-statement section-space">
      <div className="site-container vision-grid">
        <h2>AI + Men</h2>
        <div>
          <p>{t(
            '人工智能应当增益人的知识、创作与自主表达，让个人能够积累、分享并受益于自己的知识。',
            'AI should expand human knowledge, creation, and independent expression, so people can build and share what they know.',
          )}</p>
          <p>{t(
            '我们反对以自动化为名剥离人的参与，并把大众排除在经济体系之外。技术效率不应以人的退场为代价。',
            'We oppose automation that excludes people from economic life. Efficiency should not require human absence.',
          )}</p>
        </div>
      </div>
    </section>
  );
}
