'use client';

import { ArrowUpRightMiniIcon } from '@/components/Icons';
import { Metadata, Resource } from '@/lib/types';
import { FadeIn, FadeInStagger } from '@/components/animations/FadeIn';
import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';

function MetadataCardSkeleton() {
  return (
    <>
      <CardContent className="p-4 pb-0">
        <Skeleton className="h-32 w-full" />
      </CardContent>
      <CardHeader className="p-4">
        <Skeleton className="h-3 w-full dark:bg-neutral-700" />
        <Skeleton className="h-3 w-9/10" />
        <Skeleton className="h-3 w-5/6" />
        <Skeleton className="h-3 w-4/6" />
      </CardHeader>
    </>
  );
}

function MetadataCard({
  url,
  cardPosition,
}: {
  url: string;
  cardPosition: { top: number; visible: boolean };
}) {
  const [metadata, setMetadata] = useState<Metadata | null>(null);
  const [isMetadataLoading, setIsMetadataLoading] = useState(true);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchMetadata = async () => {
      setIsMetadataLoading(true);
      setIsImageLoaded(false);
      try {
        const res = await fetch(
          `/api/metadata?url=${encodeURIComponent(url)}`,
          { signal },
        );
        const data = await res.json();
        setMetadata(data);
      } catch (error) {
        if (error instanceof Error) {
          if (error.name === 'AbortError') return; // request was cancelled
          console.error('Failed to load metadata', error);
        } else {
          console.error('Unknown error', error);
        }
        setMetadata(null);
      } finally {
        setIsMetadataLoading(false);
      }
    };

    fetchMetadata();

    return () => {
      controller.abort();
      setMetadata(null);
    }; // Cancels fetch request on unmount
  }, [url]);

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
        {isMetadataLoading || !metadata ? (
          <>
            <MetadataCardSkeleton />
          </>
        ) : (
          metadata && (
            <>
              {metadata.image && (
                <CardContent className="p-4 pb-0">
                  <div className="relative h-32 w-full overflow-hidden rounded-md">
                    <motion.img
                      src={metadata.image}
                      alt={metadata.title}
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
                  </div>
                </CardContent>
              )}
              <CardHeader className="p-4">
                <CardTitle className="line-clamp-1">{metadata.title}</CardTitle>
                <CardDescription className="line-clamp-3">
                  {metadata.description}
                </CardDescription>
              </CardHeader>
            </>
          )
        )}
      </Card>
    </motion.div>
  );
}

function ResourceLinkList({ data }: { data: Resource[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cardPosition, setCardPosition] = useState({ top: 0, visible: false });
  const [hoveredItem, setHoveredItem] = useState<Resource | null>(null);

  const cardElevationPx = 54;

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent, item: Resource) => {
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
                  <ArrowUpRightMiniIcon className="ml-1 inline-block h-4 w-4 text-neutral-500 transition-all duration-300 group-hover:ml-2 group-hover:text-accent" />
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
      {hoveredItem && (
        <MetadataCard url={hoveredItem.link} cardPosition={cardPosition} />
      )}
    </div>
  );
}

export { ResourceLinkList };
