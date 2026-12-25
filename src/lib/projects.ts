import { readdir } from 'node:fs/promises';
import path from 'node:path';
import type { ComponentType } from 'react';
import type { MDXContent } from 'mdx/types';
import type { StaticImageData } from 'next/image';
import type { Heading } from '@/lib/types';

// Exported as `project` by each file in `src/content/projects`
type ProjectDetails = {
  title: string;
  description: string;
  year: string;
  link?: string; // Left out when there's no public site
  tags: string[];
  // A screenshot for the header's browser window, or the project's own cover
  cover: { image: StaticImageData; alt: string } | ComponentType;
  draft?: boolean; // Only reachable with `next dev`, a 404 in production
};

export type Project = ProjectDetails & { slug: string };

type ProjectModule = {
  default: MDXContent;
  project: ProjectDetails;
  headings: Heading[];
};

const PROJECTS_DIR = path.join(process.cwd(), 'src/content/projects');

/** The slug is the file name: `winery.mdx` is served at `/projects/winery`. */
export async function getProject(slug: string) {
  const {
    default: Content,
    project,
    headings,
  }: ProjectModule = await import(`@/content/projects/${slug}.mdx`);

  return { project: { slug, ...project }, Content, headings };
}

/** Every project, most recent first. Drafts are left out in production. */
export async function getProjects(): Promise<Project[]> {
  const files = await readdir(PROJECTS_DIR);
  const projects = await Promise.all(
    files
      .filter((file) => file.endsWith('.mdx'))
      .map(async (file) => (await getProject(file.slice(0, -4))).project),
  );

  return projects
    .filter(({ draft }) => !draft || process.env.NODE_ENV !== 'production')
    .sort(
      (a, b) => b.year.localeCompare(a.year) || a.title.localeCompare(b.title),
    );
}
