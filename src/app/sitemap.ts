import type { MetadataRoute } from 'next';
import { getProjects } from '@/lib/projects';
import { SITE_URL } from '@/lib/site';

// `lastModified` is omitted on purpose: a build timestamp would mark every
// page as changed on each deploy, which is a misleading signal for crawlers.
const routes = [
  '',
  '/about',
  '/projects',
  '/resources',
  '/resources/icons',
  '/resources/websites',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projectRoutes = (await getProjects()).map(
    ({ slug }) => `/projects/${slug}`,
  );

  return [...routes, ...projectRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
}
