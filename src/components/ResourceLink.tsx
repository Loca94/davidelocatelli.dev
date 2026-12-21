'use client';

import { ArrowUpRightMiniIcon } from '@/components/Icons';
import type { Metadata, ResourceWithPreview } from '@/lib/types';
import { FadeIn, FadeInStagger } from '@/components/animations/FadeIn';
import { useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';

function PreviewImage({ src, alt }: { src: string; alt: string }) {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <motion.img
      src={src}
      alt={alt}
      className="h-full w-full object-cover"
      onLoad={() => setIsImageLoaded(true)}
      initial="hidden"
      animate={isImageLoaded ? 'visible' : 'hidden'}
      variants={{
        hidden: {
          opacity: 0,
          clipPath: 'inset(5%)',
          scale: 1.1111,
        },
        visible: {
          opacity: 1,
          clipPath: 'inset(0%)',
          scale: 1,
          transition: {
            duration: 0.8,
            ease: 'easeOut',
          },
        },
      }}
    />
  );
}

function MetadataCard({
  metadata,
  cardPosition,
}: {
  metadata: Metadata;
  cardPosition: { top: number; visible: boolean };
}) {
  return (
    <motion.div
      initial={false}
      animate={{
        y: cardPosition.top,
        opacity: cardPosition.visible ? 1 : 0,
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="hidden lg:absolute lg:top-0 lg:left-full lg:ml-6 lg:block"
    >
      <Card className="w-72 dark:bg-neutral-900/70">
        {metadata.image && (
          <CardContent className="p-4 pb-0">
            <div className="relative h-32 w-full overflow-hidden rounded-md">
              <PreviewImage
                key={metadata.image}
                src={metadata.image}
                alt={metadata.title}
              />
            </div>
          </CardContent>
        )}
        <CardHeader className="p-4">
          <CardTitle className="line-clamp-1">{metadata.title}</CardTitle>
          <CardDescription className="line-clamp-3">
            {metadata.description}
          </CardDescription>
        </CardHeader>
      </Card>
    </motion.div>
  );
}

function ResourceLinkList({ data }: { data: ResourceWithPreview[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cardPosition, setCardPosition] = useState({ top: 0, visible: false });
  const [hoveredItem, setHoveredItem] = useState<ResourceWithPreview | null>(
    null,
  );

  const cardElevationPx = 54;

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent, item: ResourceWithPreview) => {
      const itemTop = (e.target as HTMLElement).getBoundingClientRect().top;
      const containerTop =
        containerRef.current?.getBoundingClientRect().top ?? 0;
      setCardPosition({
        top: itemTop - containerTop - cardElevationPx,
        visible: true,
      });
      setHoveredItem(item);
    },
    [],
  );

  const handleMouseLeave = useCallback(() => {
    setCardPosition((pos) => ({ ...pos, visible: false }));
    setHoveredItem(null);
  }, []);

  return (
    <div className="relative flex lg:-mx-4" ref={containerRef}>
      <FadeInStagger className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800">
        {data.map((item) => (
          <FadeIn key={item.link}>
            <div
              className="py-6 lg:px-4 lg:transition-colors lg:hover:bg-neutral-50 dark:lg:hover:bg-neutral-900/70"
              onMouseEnter={(e) => handleMouseEnter(e, item)}
              onMouseLeave={handleMouseLeave}
            >
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col transition-colors duration-300"
              >
                <div className="flex items-center font-medium text-neutral-700 transition duration-300 group-hover:text-neutral-900 dark:text-neutral-300 dark:group-hover:text-neutral-100">
                  {item.title}
                  <ArrowUpRightMiniIcon className="group-hover:text-accent ml-1 inline-block h-4 w-4 text-neutral-500 transition-all duration-300 group-hover:ml-2" />
                </div>

                <p className="text-muted transition duration-300 group-hover:text-neutral-800 dark:group-hover:text-neutral-300">
                  {item.description}
                </p>
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
          </FadeIn>
        ))}
      </FadeInStagger>

      {/* Floating Card */}
      {hoveredItem?.preview && (
        <MetadataCard
          metadata={hoveredItem.preview}
          cardPosition={cardPosition}
        />
      )}
    </div>
  );
}

export { ResourceLinkList };
