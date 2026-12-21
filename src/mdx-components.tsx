import type { MDXComponents } from 'mdx/types';
import Image, { type ImageProps } from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

function MdxLink({ href = '', children, ...props }: React.ComponentProps<'a'>) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        <span className="sr-only"> (opens in new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}

// `sizes` matches the text column, so browsers don't download larger files.
// The border is the same as `Card`.
function MdxImage({ className, ...props }: ImageProps) {
  return (
    <Image
      sizes="(min-width: 576px) 512px, 100vw"
      className={cn(
        'border border-neutral-200 dark:border-neutral-800',
        className,
      )}
      {...props}
    />
  );
}

// Available in every MDX file without importing them
const components = {
  a: MdxLink,
  Image: MdxImage,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
