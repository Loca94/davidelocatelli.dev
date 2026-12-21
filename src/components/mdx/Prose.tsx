import { cn } from '@/lib/utils';

/** Typography for rendered MDX. Colours are set in `tailwind.css`. */
export function Prose({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'prose prose-headings:scroll-mt-20 prose-headings:font-medium prose-h2:text-lg prose-h2:mt-12 prose-h2:mb-3 prose-h3:text-base prose-h3:mt-8 prose-h3:mb-2 prose-a:font-medium prose-a:decoration-accent prose-a:underline-offset-4 prose-code:before:content-none prose-code:after:content-none prose-img:rounded-xl max-w-none [&>:first-child]:mt-0',
        className,
      )}
    >
      {children}
    </div>
  );
}
