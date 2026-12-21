import { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import Container from '@/components/Container';
import { FadeInStagger, FadeIn } from '@/components/animations/FadeIn';
import { ArrowUpRightMiniIcon, LockKeyIcon } from '@/components/Icons';
import { PageDescription, PageTitle } from '@/components/ui/PageLayout';
import { getProjects, type Project } from '@/lib/projects';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';
import { TechBadge } from '@/components/TechBadge';

export const metadata: Metadata = pageMetadata({
  title: 'Projects',
  description: 'Things I’ve made in my free time.',
  path: '/projects',
});

function ProjectCard({ project }: { project: Project }) {
  const { title, description, year, link, tags } = project;
  const Icon = link ? ArrowUpRightMiniIcon : LockKeyIcon;

  const card = (
    <Card className="transition-colors group-hover:border-neutral-400">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{title}</CardTitle>
          <Icon
            className={cn(
              'size-5 text-neutral-700 transition dark:group-hover:text-neutral-100 dark:group-focus:text-neutral-100',
              link && 'group-hover:rotate-45 group-focus:rotate-45',
            )}
          />
        </div>
        <CardDescription className="mt-3">{description}</CardDescription>
        <div className="mt-2 flex flex-wrap gap-2">
          <Badge variant="outline">{year}</Badge>
          {tags.map((tag) => (
            <TechBadge key={tag} tag={tag} />
          ))}
        </div>
      </CardHeader>
    </Card>
  );

  if (!link) {
    return (
      <div className="group rounded-xl" tabIndex={0}>
        {card}
      </div>
    );
  }

  return (
    <a
      className="group block rounded-xl"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
    >
      {card}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <FadeInStagger>
      <Container>
        <div className="flex flex-col space-y-8">
          <div>
            <FadeIn>
              <PageTitle>Projects</PageTitle>
            </FadeIn>
            <FadeIn>
              <PageDescription>
                Below a list of projects I have worked on during spare time.
              </PageDescription>
            </FadeIn>
          </div>

          {/* Project Cards */}
          <div>
            <div className="flex flex-col gap-4">
              {projects.map((project) => (
                <FadeIn key={project.slug}>
                  <ProjectCard project={project} />
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </FadeInStagger>
  );
}
