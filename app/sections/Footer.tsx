'use client';

import React from 'react';
import { useSiteLocale } from '@/lib/site-locale';

const APP_SIGNUP =
  'https://app.contextlm.top/register?next=' +
  encodeURIComponent('/chat') +
  '&utm_source=portal&utm_medium=footer&utm_campaign=signup&utm_content=footer_link';

export default function Footer() {
  const { t } = useSiteLocale();
  return (
    <footer className="bg-bg-footer border-t border-border-subtle py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img
              src="/brand/contextlm-mark.svg"
              alt=""
              width={20}
              height={20}
              className="w-5 h-5 rounded-[0.3rem] shrink-0"
            />
            <span className="text-sm text-text-subtle">© 2026 ContextLM</span>
            {/* GEO freshness：内容更新日期 */}
            <span className="text-xs text-text-subtle/70">
              {t('内容更新：2026-11-06', 'Updated 2026-11-06')}
            </span>
          </div>

          <div className="flex items-center gap-5 flex-wrap justify-center">
            <span className="text-xs text-text-subtle">{t('产品', 'Product')}</span>
            <a
              href={APP_SIGNUP}
              className="text-sm font-medium text-text-muted hover:text-accent transition-colors duration-200"
            >
              {t('免费注册', 'Create account')}
            </a>
            <a
              href="https://app.contextlm.top/scenarios"
              className="text-sm text-text-subtle hover:text-text-muted transition-colors duration-200"
            >
              {t('场景与示例', 'Playbooks & demos')}
            </a>
            <a
              href="https://app.contextlm.top/pricing"
              className="text-sm text-text-subtle hover:text-text-muted transition-colors duration-200"
            >
              {t('定价', 'Pricing')}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4 flex-wrap justify-center md:justify-end border-t border-border-subtle/60 pt-4">
          <span className="text-xs text-text-subtle">{t('创作者空间', 'Creator space')}</span>
          <a
            href="https://blog.contextlm.top"
            className="text-xs text-text-subtle hover:text-text-muted transition-colors"
          >
            {t('博客 · 空间主页', 'Blog · space home')}
          </a>
          <a
            href="https://sparklist.contextlm.top"
            className="text-xs text-text-subtle hover:text-text-muted transition-colors"
          >
            {t('点子王周报', 'Sparklist')}
          </a>
          <a
            href="https://whyimright.contextlm.top"
            className="text-xs text-text-subtle hover:text-text-muted transition-colors"
          >
            Why I Am Right
          </a>
          <a
            href="https://canju.contextlm.top"
            className="text-xs text-text-subtle hover:text-text-muted transition-colors"
          >
            {t('象棋', 'Xiangqi')}
          </a>
          <a
            href="https://elo.contextlm.top"
            className="text-xs text-text-subtle hover:text-text-muted transition-colors"
          >
            ELO
          </a>
        </div>
      </div>
    </footer>
  );
}
