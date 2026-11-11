'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import { LangSwitch, useSiteLocale } from '@/lib/site-locale';

// 注册链接保留现有 next 与首触归因参数。
const APP_SIGNUP =
  'https://app.contextlm.top/register?next=' +
  encodeURIComponent('/chat') +
  '&utm_source=portal&utm_medium=nav&utm_campaign=signup&utm_content=nav_primary';

export default function Navbar() {
  const { t } = useSiteLocale();

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <a href="https://contextlm.top" className="brand" aria-label="ContextLM">
          <img src="/brand/contextlm-mark.svg" alt="" width="30" height="30" />
          <span>ContextLM</span>
        </a>
        <nav className="main-nav" aria-label={t('主导航', 'Main navigation')}>
          <div className="nav-section-links">
            <a href="#product" data-testid="hub-nav-product">Context OS</a>
            <a href="#studio" data-testid="hub-nav-studio">{t('创作者空间', 'Creator space')}</a>
            <a href="#latest">{t('最新文章', 'Latest essays')}</a>
          </div>
          <LangSwitch />
          <a href="https://app.contextlm.top/login?next=%2Fchat" className="nav-login" data-testid="nav-login">
            {t('登录', 'Log in')}
          </a>
          <Button href={APP_SIGNUP} size="sm" data-testid="nav-cta-signup">
            {t('免费注册', 'Register')}
          </Button>
        </nav>
      </div>
    </header>
  );
}
