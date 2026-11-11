import React from 'react';
import Button from '@/components/ui/Button';
import ProjectMaterial from './ProjectMaterial';
import { PROJECTS, projectPath, satelliteHref, type ProjectSlug } from '@/lib/projects';
import type { SiteLang } from '@/lib/site-locale';

type Props = {
  slug: ProjectSlug;
  lang: SiteLang;
};

export default function ProjectPage({ slug, lang }: Props) {
  const project = PROJECTS[slug];
  const home = lang === 'en' ? '/en' : '/';
  const otherLanguage = projectPath(slug, lang === 'zh' ? 'en' : 'zh');

  return (
    <>
      <header className="site-header project-header">
        <div className="site-container header-inner">
          <a href={home} className="brand" aria-label={lang === 'zh' ? 'ContextLM 首页' : 'ContextLM home'}>
            <img src="/brand/contextlm-mark.svg" alt="" width="30" height="30" />
            <span>ContextLM</span>
          </a>
          <nav className="project-nav" aria-label={lang === 'zh' ? '项目页面导航' : 'Project navigation'}>
            <a href={`${home}#studio`}>{lang === 'zh' ? '全部项目' : 'All projects'}</a>
            <a href="https://app.contextlm.top/login?next=%2Fchat" data-testid="project-nav-login">
              {lang === 'zh' ? '登录' : 'Log in'}
            </a>
            <a href={otherLanguage} hrefLang={lang === 'zh' ? 'en' : 'zh-CN'}>
              {lang === 'zh' ? 'English' : '中文'}
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className={`project-hero project-hero-${slug} proof-grid`}>
          <div className="site-container hero-grid">
            <div className="project-hero-copy">
              <h1>
                <span className="project-name">{project.name[lang]}</span>
                <span>{project.headline[lang]}</span>
              </h1>
              <p className="hero-lede">{project.description[lang]}</p>
              <div className="hero-actions">
                <Button href={satelliteHref(project, 'hero', project.target[lang])} size="lg" data-testid={`${slug}-hero-cta`}>
                  {project.cta[lang]}
                </Button>
                <a className="text-link" href="#project-start">{lang === 'zh' ? '查看开始方式' : 'How to begin'}</a>
              </div>
            </div>
            <ProjectMaterial slug={slug} lang={lang} />
          </div>
        </section>

        <section className="project-task ink-band">
          <div className="site-container task-grid">
            <h2>{project.taskTitle[lang]}</h2>
            <p>{project.taskDescription[lang]}</p>
          </div>
        </section>

        <section className="project-scenes section-space" aria-labelledby="project-scenes-title">
          <div className="site-container">
            <div className="section-heading split-heading">
              <h2 id="project-scenes-title">{lang === 'zh' ? '什么时候会用到它' : 'When to use it'}</h2>
              <p>{lang === 'zh' ? '三个具体任务，不虚构用户故事或效果承诺。' : 'Three concrete tasks, without invented user stories or outcome claims.'}</p>
            </div>
            <ol className="scene-list">
              {project.scenes.map((scene, index) => (
                <li key={scene.title.en}>
                  <span className="list-number">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{scene.title[lang]}</h3>
                  <p>{scene.description[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="project-start" className="project-start section-space" aria-labelledby="project-start-title">
          <div className="site-container start-grid">
            <div>
              <h2 id="project-start-title">{lang === 'zh' ? '打开后，从这里开始' : 'Where to begin'}</h2>
              <p className="boundary-note">{project.boundary[lang]}</p>
            </div>
            <ol className="start-steps">
              {project.steps.map((step, index) => (
                <li key={step.en}>
                  <span className="list-number">{String(index + 1).padStart(2, '0')}</span>
                  <p>{step[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="project-final section-space">
          <div className="site-container final-proof crop-sheet">
            <div>
              <h2>{lang === 'zh' ? `打开${project.name.zh}，完成第一步` : `Open ${project.name.en} and complete the first step`}</h2>
              <p>{lang === 'zh' ? '从实际站点继续，宣传页不接管项目的账号、数据或核心操作。' : 'Continue on the actual site. This page does not take over its accounts, data, or core task.'}</p>
            </div>
            <Button href={satelliteHref(project, 'final', project.target[lang])} size="lg" data-testid={`${slug}-final-cta`}>
              {project.cta[lang]}
            </Button>
          </div>
        </section>
      </main>

      <footer className="project-footer">
        <div className="site-container footer-inner">
          <span>© 2026 ContextLM</span>
          <div>
            <a href={home}>{lang === 'zh' ? '品牌首页' : 'Brand home'}</a>
            <a href="https://app.contextlm.top/">Context OS</a>
            <a href="mailto:xingchuan0105@gmail.com">{lang === 'zh' ? '联系作者' : 'Contact the author'}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
