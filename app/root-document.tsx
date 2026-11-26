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
    title: 'ContextLM — 全能个人 AI 知识库：文档问答与原文引用',
    description:
      'ContextLM 倡导以人工智能增益大众知识、创作与表达。旗下 Context OS 是全能个人 AI 知识库：导入文档提问并核对原文引用，覆盖 Chat / RAG / WebSearch、MCP / 云端 API、本地 MCP 与云托管，支持公开分享与按量计费。',
    ogDescription:
      '一个项目，装下你的全部知识工作：Chat / RAG / WebSearch、MCP / 云端 API、本地 MCP 与云托管。',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    path: '/en',
    title: 'ContextLM — All-in-One Personal AI Knowledge Base with Citations',
    description:
      'ContextLM develops AI tools for human knowledge, creation, and expression. Context OS is an all-in-one personal AI knowledge base: Chat / RAG / WebSearch, MCP / Cloud API, Local MCP or cloud hosting, public sharing, and pay-as-you-go pricing.',
    ogDescription:
      'One project for all your knowledge work: Chat / RAG / WebSearch, MCP / Cloud API, Local MCP or cloud hosting.',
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
      'ContextLM 相信 AI + Men：以人工智能增益大众的知识、创造与自由表达。旗下产品 Context OS 以 Jev 编译式检索为机制，提供 Chat / RAG / WebSearch、MCP / 云端 API、本地 MCP 与云托管的全能个人知识库。',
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
      'https://agent.contextlm.top/',
      'https://semdex.contextlm.top/',
      'https://www.producthunt.com/products/semdex',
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
