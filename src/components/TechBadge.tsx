import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

// Each technology keeps the same Nord colour on every card
const TAG_COLORS: Record<string, string> = {
  'Next.js': 'bg-nord-frost-blue/50 dark:bg-nord-frost-blue/20',
  SvelteKit: 'bg-nord-frost-blue/50 dark:bg-nord-frost-blue/20',
  'Tailwind CSS': 'bg-nord-frost-cyan/50 dark:bg-nord-frost-cyan/20',
  'Shadcn UI': 'bg-nord-frost-teal/50 dark:bg-nord-frost-teal/20',
  'Framer Motion': 'bg-nord-purple/50 dark:bg-nord-purple/20',
  Lottie: 'bg-nord-purple/50 dark:bg-nord-purple/20',
  i18n: 'bg-nord-yellow/50 dark:bg-nord-yellow/20',
  Strapi: 'bg-nord-orange/50 dark:bg-nord-orange/20',
  GraphQL: 'bg-nord-orange/50 dark:bg-nord-orange/20',
  AWS: 'bg-nord-yellow/50 dark:bg-nord-yellow/20',
  Mapbox: 'bg-nord-green/50 dark:bg-nord-green/20',
  PWA: 'bg-nord-purple/50 dark:bg-nord-purple/20',
  IndexedDB: 'bg-nord-green/50 dark:bg-nord-green/20',
  'Web Audio': 'bg-nord-yellow/50 dark:bg-nord-yellow/20',
};

export function TechBadge({ tag }: { tag: string }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        TAG_COLORS[tag] && [
          TAG_COLORS[tag],
          'border-transparent dark:border-transparent',
        ],
      )}
    >
      {tag}
    </Badge>
  );
}
