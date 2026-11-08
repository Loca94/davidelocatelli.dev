import Container from '@/components/Container';
import { FadeInStagger, FadeIn } from '@/components/animations/FadeIn';
import { PageTitle } from '@/components/ui/PageLayout';
import { JsonLd } from '@/components/JsonLd';
import { AccentureLogo } from '@/components/Logos';
import Link from 'next/link';
import AboutPhoto from '@/images/about-photo.webp';
import { SITE_NAME, SITE_URL } from '@/lib/site';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      author: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}${AboutPhoto.src}`,
      jobTitle: 'Senior Developer',
      worksFor: {
        '@type': 'Organization',
        name: 'Accenture',
        url: 'https://www.accenture.com',
      },
      address: { '@type': 'PostalAddress', addressCountry: 'IT' },
      knowsAbout: [
        'Web Development',
        'Web Accessibility',
        'TypeScript',
        'React',
        'Angular',
        'Svelte',
        'Node.js',
        'Spring Boot',
      ],
      sameAs: [
        'https://www.linkedin.com/in/davide-locatelli-dev/',
        'https://github.com/Loca94/',
      ],
      subjectOf: {
        '@type': 'DigitalDocument',
        name: `${SITE_NAME} - Resume`,
        url: `${SITE_URL}/resume.pdf`,
        encodingFormat: 'application/pdf',
      },
    },
  ],
};

export default function Home() {
  return (
    <FadeInStagger>
      <JsonLd data={structuredData} />
      <Container className="flex flex-col space-y-8">
        <div>
          <FadeIn>
            <PageTitle>Davide Locatelli</PageTitle>
          </FadeIn>
          <FadeIn>
            <a
              className="block w-fit font-medium text-neutral-500 dark:text-neutral-400"
              href="https://www.accenture.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Senior Developer at{' '}
              <span className="transition duration-300 hover:text-neutral-800 hover:underline hover:decoration-emerald-600 hover:underline-offset-2 dark:hover:text-neutral-300 dark:hover:decoration-emerald-500">
                Accenture
              </span>
              <span className="sr-only"> (opens in new tab)</span>
              {'  '}
              <AccentureLogo
                aria-hidden="true"
                className="mb-0.5 inline-block h-3 w-3 text-[#A100FF]"
              />
            </a>
          </FadeIn>
          <FadeIn>
            <p className="mt-4 leading-relaxed text-neutral-600 dark:text-neutral-400">
              I build web products end to end, from polished, accessible
              interfaces to the back-ends that power them. Based in Milan{' '}
              <span aria-hidden="true">🇮🇹</span>, working with TypeScript,
              React, Angular and Spring Boot.
            </p>
          </FadeIn>
        </div>

        <div>
          <ul role="list">
            <FadeIn>
              <li>
                <Link
                  href="/about"
                  className="hover:text-accent block w-fit py-2 font-medium text-neutral-800 underline decoration-emerald-500 decoration-2 underline-offset-4 transition duration-300 dark:text-neutral-200 dark:no-underline"
                >
                  About
                </Link>
              </li>
            </FadeIn>
            <FadeIn>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-accent block w-fit py-2 font-medium text-neutral-800 underline decoration-emerald-500 decoration-2 underline-offset-4 transition duration-300 dark:text-neutral-200 dark:no-underline"
                >
                  Projects
                </Link>
              </li>
            </FadeIn>
            <FadeIn>
              <li>
                <Link
                  href="/resources"
                  className="hover:text-accent block w-fit py-2 font-medium text-neutral-800 underline decoration-emerald-500 decoration-2 underline-offset-4 transition duration-300 dark:text-neutral-200 dark:no-underline"
                >
                  Resources
                </Link>
              </li>
            </FadeIn>
          </ul>
        </div>

        <div>
          <ul role="list">
            <FadeIn>
              <li>
                <a
                  href="mailto:davidelocatelli.dev@gmail.com"
                  className="hover:text-accent block w-fit py-2 font-medium text-neutral-500 transition duration-300 dark:text-neutral-400"
                >
                  Email
                </a>
              </li>
            </FadeIn>
            <FadeIn>
              <li>
                <a
                  href="/resume.pdf"
                  className="hover:text-accent block w-fit py-2 font-medium text-neutral-500 transition duration-300 dark:text-neutral-400"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resume
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            </FadeIn>
            <FadeIn>
              <li>
                <a
                  href="https://www.linkedin.com/in/davide-locatelli-dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent block w-fit py-2 font-medium text-neutral-500 transition duration-300 dark:text-neutral-400"
                >
                  LinkedIn
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            </FadeIn>
            <FadeIn>
              <li>
                <a
                  href="https://github.com/Loca94/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent block w-fit py-2 font-medium text-neutral-500 transition duration-300 dark:text-neutral-400"
                >
                  Github
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            </FadeIn>
          </ul>
        </div>
      </Container>
    </FadeInStagger>
  );
}
