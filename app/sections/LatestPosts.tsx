import React from 'react';
import { fetchLatestPosts, formatDate, type GhostPost } from '@/lib/ghost';
import type { SiteLang } from '@/lib/site-locale';

function PostArticle({ post, lang, lead = false }: { post: GhostPost; lang: SiteLang; lead?: boolean }) {
  return (
    <article className={lead ? 'post-article post-lead' : 'post-article'}>
      <time dateTime={post.published_at}>{formatDate(post.published_at, lang)}</time>
      <h3><a href={post.url}>{post.title}</a></h3>
      <p>{post.excerpt || (lang === 'zh' ? '暂无摘要，打开博客阅读全文。' : 'No summary is available. Open the blog to read the essay.')}</p>
    </article>
  );
}

function EmptyState({ lang }: { lang: SiteLang }) {
  return (
    <div className="posts-empty" role="status">
      <p>{lang === 'zh' ? '暂时未能载入文章。方法、观察与案例仍在博客持续发布。' : 'Articles could not be loaded here. New essays remain available on the blog.'}</p>
      <a href="https://blog.contextlm.top">{lang === 'zh' ? '直接访问博客' : 'Open the blog directly'}</a>
      <a
        href="https://app.contextlm.top/login?next=%2Fdashboard&utm_source=portal&utm_medium=blog_empty&utm_campaign=team_trial"
      >
        {lang === 'zh' ? '先开始体验 Context OS' : 'Try Context OS first'}
      </a>
    </div>
  );
}

export default async function LatestPosts({ lang }: { lang: SiteLang }) {
  const posts = await fetchLatestPosts(3);

  return (
    <section id="latest" className="latest-posts section-space">
      <div className="site-container">
        <div className="section-heading split-heading">
          <h2>{lang === 'zh' ? '最新文章' : 'Latest essays'}</h2>
          <a className="text-link" href="https://blog.contextlm.top">{lang === 'zh' ? '查看全部文章' : 'View all essays'}</a>
        </div>
        {posts.length === 0 ? (
          <EmptyState lang={lang} />
        ) : (
          <div className="magazine-grid">
            <PostArticle post={posts[0]} lang={lang} lead />
            <div className="post-index">
              {posts.slice(1).map((post) => <PostArticle key={post.id} post={post} lang={lang} />)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
