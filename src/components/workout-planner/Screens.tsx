import Image, { type ImageProps, type StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';

type Screen = { light: StaticImageData; dark: StaticImageData; alt: string };

/** Two phone screens side by side. The app has two themes, like this site. */
export function Screens({
  screens,
  caption,
}: {
  screens: [Screen, Screen];
  caption: string;
}) {
  return (
    <figure>
      <div className="not-prose grid grid-cols-2 gap-4">
        {screens.map(({ light, dark, alt }) => (
          <div key={alt}>
            <Screenshot src={light} alt={alt} className="dark:hidden" />
            <Screenshot src={dark} alt={alt} className="hidden dark:block" />
          </div>
        ))}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Screenshot({ className, alt, ...props }: ImageProps) {
  return (
    <Image
      alt={alt}
      sizes="(min-width: 576px) 248px, 50vw"
      className={cn(
        'rounded-xl border border-neutral-200 dark:border-neutral-800',
        className,
      )}
      {...props}
    />
  );
}
