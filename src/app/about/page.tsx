import { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import { FadeIn, FadeInStagger } from '@/components/animations/FadeIn';
import Container from '@/components/Container';
import { LetsTalkButton } from '@/components/animations/AnimatedBtnBorder';

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'I’m Davide Locatelli, a full-stack Senior Developer with more than 8 years of experience in TypeScript, React, Angular, Svelte, Node.js and Spring Boot.',
  path: '/about',
});

function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-medium text-neutral-900 dark:text-neutral-200">
      {children}
    </span>
  );
}

const technologies = [
  {
    context: 'At Accenture',
    names: [
      'Angular',
      'Svelte',
      'TypeScript',
      'Tailwind CSS',
      'Three.js',
      'Spring Boot',
      'Docker',
    ],
  },
  {
    context: 'Independent projects',
    names: ['SvelteKit', 'React', 'Node.js'],
  },
];

export default function About() {
  return (
    <FadeInStagger>
      <Container>
        <div className="flex flex-col space-y-8">
          <FadeIn>
            <h1 className="text-lg font-medium text-neutral-950 dark:text-neutral-50">
              About
            </h1>
          </FadeIn>

          <div className="space-y-4 text-neutral-600 dark:text-neutral-400">
            <FadeIn>
              <p className="text-base leading-relaxed">
                Hi! I’m Davide. I got hooked on web development at university,
                tinkering with mobile apps and websites. What pulled me in were
                the details: animations, 3D, and interfaces so polished they
                feel effortless to use.
              </p>
            </FadeIn>
            <FadeIn>
              <p className="text-base leading-relaxed">
                In 2018 I joined Accenture in Milan, where I’m now a{' '}
                <Highlight>Senior Developer</Highlight>. I build websites and
                back-end systems for{' '}
                <Highlight>some of Europe’s largest banks</Highlight>: Angular
                and Svelte front-ends, a Spring Boot platform of 40+
                microservices serving 400+ bank branches, and the internal tools
                that keep their data GDPR-compliant.
              </p>
            </FadeIn>
            <FadeIn>
              <p className="text-base leading-relaxed">
                Outside of work, I team up with a designer on{' '}
                <Highlight>independent projects</Highlight>: websites for a
                winery, a dental practice and an outdoor sports platform, from
                the design system all the way to SvelteKit front-ends and a
                Strapi and GraphQL back-end on AWS.
              </p>
            </FadeIn>
            <FadeIn>
              <p className="text-base leading-relaxed">
                Wherever I work, I care about the same things:{' '}
                <Highlight>accessible, inclusive interfaces</Highlight>, code
                that’s easy to maintain, and helping the people on my team grow.
              </p>
            </FadeIn>
          </div>

          <FadeIn className="text-neutral-600 dark:text-neutral-400">
            <p className="mb-4 text-base leading-relaxed">
              Here are a few technologies I’ve been working with recently:
            </p>
            <dl className="divide-y divide-neutral-300 border-y border-neutral-300 text-base leading-relaxed dark:divide-neutral-800 dark:border-neutral-800">
              {technologies.map(({ context, names }) => (
                <div
                  key={context}
                  className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[10.5rem_1fr]"
                >
                  <dt>{context}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-x-5 gap-y-0.5">
                      {names.map((name) => (
                        <li key={name}>
                          <Highlight>{name}</Highlight>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>

          <FadeIn>
            <div className="py-2">
              <LetsTalkButton />
            </div>
          </FadeIn>
        </div>
      </Container>
    </FadeInStagger>
  );
}
