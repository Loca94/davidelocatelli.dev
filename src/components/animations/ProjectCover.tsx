import type { CSSProperties } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';
import styles from './ProjectCover.module.css';

// CSS-only, like `FadeIn` (see `ProjectCover.module.css`): the window
// lands, types the address, loads and paints the screenshot, then stands
// upright as the page scrolls. Nothing waits for JS hydration.

type ProjectCoverProps = {
  image: StaticImageData;
  alt: string;
  link?: string;
};

export function ProjectCover({ image, alt, link }: ProjectCoverProps) {
  const address = link ? new URL(link).host : 'No longer online';

  return (
    <div className={styles.stage}>
      <div
        className={styles.browser}
        style={{ '--address-length': address.length } as CSSProperties}
      >
        <div
          className={cn(
            styles.tilt,
            'overflow-hidden rounded-xl border border-neutral-300 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900',
          )}
        >
          <div
            className="grid grid-cols-[auto_minmax(0,1fr)_3rem] items-center gap-3 border-b border-neutral-300 px-3 py-2 dark:border-neutral-800"
            aria-hidden="true"
          >
            <div className="flex gap-1.5">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="size-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700"
                />
              ))}
            </div>
            <div className="bg-page text-muted relative flex h-7 items-center gap-1.5 overflow-hidden rounded-md px-3 text-xs">
              {link && <LockIcon className="size-3 shrink-0" />}
              <span className={cn(styles.address, 'truncate')}>{address}</span>
              <span
                className={cn(
                  styles.loading,
                  'bg-accent absolute inset-x-0 bottom-0 h-0.5',
                )}
              />
            </div>
          </div>
          <div className="bg-page">
            <Image
              src={image}
              alt={alt}
              sizes="(min-width: 768px) 720px, 100vw"
              preload
              fetchPriority="high"
              className={cn(styles.page, 'w-full')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      className={className}
    >
      <rect x="2" y="5.5" width="8" height="5" rx="1" />
      <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" />
    </svg>
  );
}
