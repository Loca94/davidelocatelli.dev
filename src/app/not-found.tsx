import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/Container';
import { FadeIn, FadeInStagger } from '@/components/animations/FadeIn';
import { PageDescription, PageTitle } from '@/components/ui/PageLayout';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you are looking for does not exist.',
  alternates: { canonical: null },
  openGraph: null,
};

export default function NotFound() {
  return (
    <FadeInStagger>
      <Container className="flex flex-col space-y-8">
        <div>
          <FadeIn>
            <PageTitle>Page not found</PageTitle>
          </FadeIn>
          <FadeIn>
            <PageDescription>
              This page doesn’t exist, or it has moved.
            </PageDescription>
          </FadeIn>
        </div>
        <FadeIn>
          <Link
            href="/"
            className="hover:text-accent block w-fit py-2 font-medium text-neutral-800 underline decoration-emerald-500 decoration-2 underline-offset-4 transition duration-300 dark:text-neutral-200"
          >
            Back to the homepage
          </Link>
        </FadeIn>
      </Container>
    </FadeInStagger>
  );
}
