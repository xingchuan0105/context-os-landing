import type { Metadata } from 'next';
import { Hedvig_Letters_Serif } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import './globals.css';
import { Providers } from './providers';
import type { SiteLang } from '@/lib/site-locale';

const hedvig = Hedvig_Letters_Serif({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-hedvig',
  display: 'swap',
});

export const SITE_URL = 'https://contextlm.top';
const ORG_ID = `${SITE_URL}/#org`;
const FOUNDER_ID = `${SITE_URL}/#xingchuan`;

const COPY = {
  zh: {
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    path: '/',
    title: 'ContextLM — 个人 AI 知识库与文档问答',
    description:
      'ContextLM 倡导以人工智能增益大众知识、创作与表达。旗下 Context OS 个人知识库软件支持导入私有资料提问，提供原文引用核对；支持生成免登录公开链接供外部读者提问，并提供标准 MCP 与云端 API 供 Cursor、Claude 等外部 Agent 检索。',
    ogDescription:
      '将私有文档构建为带引用的个人 AI 知识库：资料问答与原文核对、免登录公开分享、标准 MCP 与 API 接口接入 Agent。',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    path: '/en',
    title: 'ContextLM — Personal AI Knowledge Base Software with Citations',
    description:
      'ContextLM develops AI tools for human knowledge, creation, and expression. Context OS turns private documents into a personal AI knowledge base with citations: ingest files, verify claims against source text, publish links for guest questions without account registration, and connect external agents over MCP or Cloud API.',
    ogDescription:
      'Turn private documents into a personal AI knowledge base with citations: cited document Q&A, public links without account registration, and MCP or Cloud API access for external agents.',
  },
} as const;

export function siteMetadata(lang: SiteLang): Metadata {
  const c = COPY[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: c.title,
    description: c.description,
    keywords: [
      'ContextLM',
      'AI + Men',
      'Context OS',
      'AI 知识库',
      'PDF 问答',
      '带引用的 AI 问答',
      '知识库分享',
      'MCP 知识库',
      '邢川',
    ],
    authors: [{ name: '邢川' }],
    alternates: {
      canonical: c.path,
      languages: { 'zh-CN': '/', en: '/en', 'x-default': '/' },
    },
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
      shortcut: '/icon.svg',
      apple: '/icon.svg',
    },
    openGraph: {
      title: 'ContextLM — AI + Men',
      description: c.ogDescription,
      type: 'website',
      url: `${SITE_URL}${c.path === '/' ? '' : c.path}`,
      siteName: 'ContextLM',
      locale: c.ogLocale,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: 'ContextLM' }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@cHuaNXiNg105',
      title: 'ContextLM — AI + Men',
      description: c.ogDescription,
      images: ['/og.png'],
    },
  };
}

export function RootDocument({ lang, children }: { lang: SiteLang; children: React.ReactNode }) {
  // GEO：品牌事实权威源（Organization + WebSite）；@id 与 app / blog / 卫星站共享
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'ContextLM',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon.svg`,
    description:
      'ContextLM 相信 AI + Men：以人工智能增益大众的知识、创造与自由表达。旗下产品 Context OS 把私有资料变成带引用、可核对的 AI 知识库。',
    founder: {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: '邢川',
      alternateName: 'Xing Chuan',
      sameAs: ['https://github.com/xingchuan0105', 'https://x.com/cHuaNXiNg105'],
    },
    sameAs: [
      'https://github.com/xingchuan0105',
      'https://x.com/cHuaNXiNg105',
      'https://app.contextlm.top/',
      'https://blog.contextlm.top/',
    ],
  };
  const siteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ContextLM',
    url: `${SITE_URL}/`,
    inLanguage: COPY[lang].htmlLang,
    publisher: { '@id': ORG_ID },
  };

  return (
    <html lang={COPY[lang].htmlLang} data-theme="light" className={`${GeistSans.variable} ${hedvig.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        <Providers lang={lang}>{children}</Providers>
      </body>
    </html>
  );
}
