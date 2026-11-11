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
    <footer className="site-footer proof-grid">
      <div className="site-container">
        <div className="footer-mast">
          <a href="https://contextlm.top" className="footer-wordmark">ContextLM</a>
          <p>{t('让知识有出处，让创作留在人手中。', 'Knowledge with sources. Creation in human hands.')}</p>
        </div>
        <div className="footer-links">
          <div>
            <h2>{t('产品', 'Product')}</h2>
            <a href={APP_SIGNUP}>{t('免费注册', 'Register')}</a>
            <a href="https://app.contextlm.top/login?next=%2Fchat" data-testid="footer-login">{t('登录', 'Log in')}</a>
            <a href="https://app.contextlm.top/scenarios">{t('场景与示例', 'Scenarios and demos')}</a>
            <a href="https://app.contextlm.top/pricing">{t('定价', 'Pricing')}</a>
          </div>
          <div>
            <h2>{t('联系与更新', 'Contact and updates')}</h2>
            <a href="mailto:xingchuan0105@gmail.com">xingchuan0105@gmail.com</a>
            <a href="https://x.com/cHuaNXiNg105">X</a>
            <a href="https://github.com/xingchuan0105">GitHub</a>
          </div>
        </div>
        <div className="footer-colophon">
          <span>© 2026 ContextLM</span>
          <span>{t('内容更新：2026-11-10', 'Updated 2026-11-10')}</span>
        </div>
      </div>
    </footer>
  );
}
