import { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import Container from '@/components/Container';
import { FadeInStagger, FadeIn } from '@/components/animations/FadeIn';
import { ArrowUpRightMiniIcon, LockKeyIcon } from '@/components/Icons';
import { PageDescription, PageTitle } from '@/components/ui/PageLayout';
import projects from '@/data/resources/projects.json';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

// Each technology keeps the same Nord colour on every card
const TAG_COLORS: Record<string, string> = {
  'Next.js': 'bg-nord-frost-blue/50 dark:bg-nord-frost-blue/20',
  SvelteKit: 'bg-nord-frost-blue/50 dark:bg-nord-frost-blue/20',
  'Tailwind CSS': 'bg-nord-frost-cyan/50 dark:bg-nord-frost-cyan/20',
  'Shadcn UI': 'bg-nord-frost-teal/50 dark:bg-nord-frost-teal/20',
  'Framer Motion': 'bg-nord-purple/50 dark:bg-nord-purple/20',
  Lottie: 'bg-nord-purple/50 dark:bg-nord-purple/20',
  i18n: 'bg-nord-yellow/50 dark:bg-nord-yellow/20',
  Strapi: 'bg-nord-orange/50 dark:bg-nord-orange/20',
  GraphQL: 'bg-nord-orange/50 dark:bg-nord-orange/20',
  AWS: 'bg-nord-yellow/50 dark:bg-nord-yellow/20',
  Mapbox: 'bg-nord-green/50 dark:bg-nord-green/20',
};

function TechBadge({ tag }: { tag: string }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        TAG_COLORS[tag] && [
          TAG_COLORS[tag],
          'border-transparent dark:border-transparent',
        ],
      )}
    >
      {tag}
    </Badge>
  );
}

export const metadata: Metadata = pageMetadata({
  title: 'Projects',
  description: 'Things I’ve made in my free time.',
  path: '/projects',
});

function ProjectCard({
  link,
  title,
  description,
  year,
  tags,
}: {
  link: string;
  title: string;
  description: string;
  year: string;
  tags?: string[];
}) {
  return (
    <a
      className="group block rounded-xl"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Card className="transition-colors group-hover:border-neutral-400">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{title}</CardTitle>
            <ArrowUpRightMiniIcon className="size-5 text-neutral-700 transition group-hover:rotate-45 group-focus:rotate-45 dark:group-hover:text-neutral-100 dark:group-focus:text-neutral-100" />
          </div>
          <CardDescription className="mt-3">{description}</CardDescription>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge variant="outline">{year}</Badge>
            {tags && tags.map((tag) => <TechBadge key={tag} tag={tag} />)}
          </div>
        </CardHeader>
      </Card>
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}

export default function ProjectsPage() {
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
                <FadeIn key={project.link}>
                  <ProjectCard
                    title={project.title}
                    link={project.link}
                    description={project.description}
                    year={project.year}
                    tags={project.tags}
                  />
                </FadeIn>
              ))}
              <FadeIn>
                <Card
                  tabIndex={0}
                  className="group transition-colors hover:border-neutral-400"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Alpitude</CardTitle>
                      <LockKeyIcon className="size-5 text-neutral-700 transition dark:group-hover:text-neutral-100 dark:group-focus:text-neutral-100" />
                    </div>
                    <CardDescription className="mt-3">
                      Alpitude is an intuitive and user-friendly web platform
                      designed to help users explore the wide range of outdoor
                      activities available in the Aosta Valley. The goal is to
                      connect people with the natural beauty and mountain sports
                      of the region, giving the Alps and the local territory the
                      digital visibility they deserve.
                    </CardDescription>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Badge variant="outline">2021-2023</Badge>
                      <TechBadge tag="SvelteKit" />
                      <TechBadge tag="Strapi" />
                      <TechBadge tag="AWS" />
                      <TechBadge tag="Mapbox" />
                      <TechBadge tag="GraphQL" />
                    </div>
                  </CardHeader>
                </Card>
              </FadeIn>
            </div>
          </div>
        </div>
      </Container>
    </FadeInStagger>
  );
}
