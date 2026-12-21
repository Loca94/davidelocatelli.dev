import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import { getProject, getProjects } from '@/lib/projects';
import Container from '@/components/Container';
import { ArrowUpRightMiniIcon } from '@/components/Icons';
import { PageBreadcrumb } from '@/components/PageBreadcrumb';
import { TechBadge } from '@/components/TechBadge';
import { FadeIn, FadeInStagger } from '@/components/animations/FadeIn';
import { Prose } from '@/components/mdx/Prose';
import { TableOfContents } from '@/components/mdx/TableOfContents';
import { Badge } from '@/components/ui/Badge';
import { PageDescription, PageTitle } from '@/components/ui/PageLayout';

type Props = { params: Promise<{ slug: string }> };

// Slugs without an MDX file return a 404
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await getProject((await params).slug);

  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { project, Content, headings } = await getProject((await params).slug);
  const { slug, title, description, year, link, tags } = project;

  return (
    <>
      <PageBreadcrumb
        items={[
          { label: 'Projects', href: '/projects' },
          { label: title, href: `/projects/${slug}` },
        ]}
      />
      <TableOfContents headings={headings} />
      <FadeInStagger>
        <Container>
          <article className="flex flex-col space-y-8">
            <header>
              <FadeIn>
                <PageTitle>{title}</PageTitle>
              </FadeIn>
              <FadeIn>
                <PageDescription>{description}</PageDescription>
              </FadeIn>
              <FadeIn className="mt-4 flex flex-wrap gap-2">
                <Badge variant="outline">{year}</Badge>
                {tags.map((tag) => (
                  <TechBadge key={tag} tag={tag} />
                ))}
              </FadeIn>
              {link && (
                <FadeIn className="mt-5">
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hover:text-accent inline-flex items-center gap-1 font-medium text-neutral-800 underline decoration-emerald-500 decoration-2 underline-offset-4 transition duration-300 dark:text-neutral-200"
                  >
                    Visit website
                    <ArrowUpRightMiniIcon className="size-4 transition group-hover:rotate-45" />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </FadeIn>
              )}
            </header>

            <FadeIn>
              <Prose>
                <Content />
              </Prose>
            </FadeIn>
          </article>
        </Container>
      </FadeInStagger>
    </>
  );
}
