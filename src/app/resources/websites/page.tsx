import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import Container from '@/components/Container';
import { PageBreadcrumb } from '@/components/PageBreadcrumb';
import { FadeInStagger, FadeIn } from '@/components/animations/FadeIn';
import { PageDescription, PageTitle } from '@/components/ui/PageLayout';
import websites from '@/data/resources/websites.json';
import { ResourceLinkList } from '@/components/ResourceLink';
import { withPreviews } from '@/lib/previews';

export const metadata: Metadata = pageMetadata({
  title: 'Websites - Resources',
  description: 'A curated list of websites I use for inspiration.',
  path: '/resources/websites',
});

export default async function WebsitesPage() {
  const resources = await withPreviews(websites);

  return (
    <>
      <PageBreadcrumb
        items={[
          { label: 'Resources', href: '/resources' },
          { label: 'Websites', href: '/resources/websites' },
        ]}
      />
      <FadeInStagger>
        <Container>
          <div className="flex flex-col space-y-8">
            <div>
              <FadeIn>
                <PageTitle>Websites</PageTitle>
              </FadeIn>
              <FadeIn>
                <PageDescription>
                  Remarkable websites and portfolios I came across surfing the
                  web.
                </PageDescription>
              </FadeIn>
            </div>

            <ResourceLinkList data={resources} />
          </div>
        </Container>
      </FadeInStagger>
    </>
  );
}
