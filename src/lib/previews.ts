import * as cheerio from 'cheerio';
import { unstable_cache } from 'next/cache';
import type { Metadata, Resource, ResourceWithPreview } from '@/lib/types';

const FETCH_TIMEOUT_MS = 4000;
const MAX_HTML_BYTES = 1_000_000;
const ONE_DAY_SECONDS = 60 * 60 * 24;

/**
 * Adds each resource's link preview (title, description and image).
 * Call it from a static page: previews are fetched at build time, then
 * refreshed in the background at most once a day, so visitors never wait.
 */
export function withPreviews(
  resources: Resource[],
): Promise<ResourceWithPreview[]> {
  return Promise.all(
    resources.map(async (resource) => ({
      ...resource,
      preview: await getCachedPreview(resource.link),
    })),
  );
}

// Only the parsed preview is cached, not the page it comes from: some home
// pages are over the 2MB limit of Next.js' cache and would be refetched.
const getCachedPreview = unstable_cache(getPreview, ['link-preview'], {
  revalidate: ONE_DAY_SECONDS,
});

// Returns null when a site can't be read, so it never fails the build
async function getPreview(url: string): Promise<Metadata | null> {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'MetadataBot/1.0',
        'Accept-Language': 'en-US,en;q=0.9', // For websites that translate their pages
      },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: 'no-store',
    });
    if (!res.ok || !res.headers.get('content-type')?.includes('text/html')) {
      return null;
    }

    const html = (await res.text()).slice(0, MAX_HTML_BYTES);
    const $ = cheerio.load(html);
    const image =
      $('meta[property="og:image"]').attr('content') ||
      $('meta[name="twitter:image"]').attr('content') ||
      '';

    return {
      title: $('title').first().text().trim(),
      description:
        $('meta[name="description"]').attr('content') ||
        $('meta[name="twitter:description"]').attr('content') ||
        '',
      image: image ? new URL(image, res.url || url).toString() : '',
      link: url,
    };
  } catch (err) {
    console.warn(`No preview for ${url}:`, err);
    return null;
  }
}
