import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectPage from '@/components/projects/ProjectPage';
import { PROJECTS, PROJECT_SLUGS, isProjectSlug, projectMetadata } from '@/lib/projects';

type Props = {
  params: Promise<{ project: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_SLUGS.map((project) => ({ project }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await params;
  if (!isProjectSlug(project)) return {};
  return projectMetadata(PROJECTS[project], 'zh');
}

export default async function ZhProjectPage({ params }: Props) {
  const { project } = await params;
  if (!isProjectSlug(project)) notFound();
  return <ProjectPage slug={project} lang="zh" />;
}
