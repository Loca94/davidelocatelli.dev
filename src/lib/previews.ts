import * as cheerio from 'cheerio';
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
      preview: await getPreview(resource.link),
    })),
  );
}

// Returns null when a site can't be read, so it never fails the build
async function getPreview(url: string): Promise<Metadata | null> {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'MetadataBot/1.0' },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      next: { revalidate: ONE_DAY_SECONDS },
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
