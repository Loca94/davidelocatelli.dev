'use client';

import { useEffect, useState } from 'react';
import type { Heading } from '@/lib/types';
import { cn } from '@/lib/utils';

// A heading becomes active once it's in the top 40% of the screen
const ACTIVE_LINE = 0.4;

function findActiveId(headings: Heading[]) {
  const { scrollHeight } = document.documentElement;
  const isScrollable = scrollHeight > window.innerHeight;
  // The last sections can be too short to ever reach the line
  if (isScrollable && window.scrollY + window.innerHeight >= scrollHeight - 2) {
    return headings.at(-1)?.id;
  }

  return headings.findLast(({ id }) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    return top !== undefined && top <= window.innerHeight * ACTIVE_LINE;
  })?.id;
}

/** Shown in the left margin, only on screens wide enough to fit it. */
export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    const update = () => setActiveId(findActiveId(headings));

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="On this page"
      className="fixed top-36 left-8 hidden max-h-[calc(100vh-12rem)] w-56 overflow-y-auto xl:block"
    >
      <p className="mb-3 text-sm font-medium text-neutral-900 dark:text-neutral-50">
        On this page
      </p>
      <ul>
        {headings.map(({ id, level, text }) => {
          const isActive = id === activeId;

          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'group flex items-center gap-2.5 py-1.5 text-sm transition-colors',
                  isActive
                    ? 'font-medium text-neutral-950 dark:text-neutral-50'
                    : 'text-neutral-500 hover:text-neutral-950 dark:hover:text-neutral-50',
                )}
              >
                <span
                  className={cn(
                    'h-px shrink-0 bg-current',
                    level === 2 ? 'w-5' : 'w-3',
                  )}
                />
                <span className="truncate">{text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
