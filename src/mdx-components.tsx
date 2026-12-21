import type { MDXComponents } from 'mdx/types';
import Image from 'next/image';
import Link from 'next/link';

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

// Available in every MDX file without importing them
const components = {
  a: MdxLink,
  Image,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
