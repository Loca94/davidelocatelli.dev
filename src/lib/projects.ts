import { readdir } from 'node:fs/promises';
import path from 'node:path';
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
  cover: { image: StaticImageData; alt: string }; // Shown in the header's browser window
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

/** Every project, most recent first. */
export async function getProjects(): Promise<Project[]> {
  const files = await readdir(PROJECTS_DIR);
  const projects = await Promise.all(
    files
      .filter((file) => file.endsWith('.mdx'))
      .map(async (file) => (await getProject(file.slice(0, -4))).project),
  );

  return projects.sort(
    (a, b) => b.year.localeCompare(a.year) || a.title.localeCompare(b.title),
  );
}
