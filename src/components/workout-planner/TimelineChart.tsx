import { memo, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import phases from './phases.module.css';
import styles from './TimelineChart.module.css';
import type { Alert, Timeline } from './timeline';

// The moments that matter most hang lower
const MARK_HEIGHTS: Record<Alert['type'], string> = {
  announce: 'h-1.5',
  tick: 'h-1',
  go: 'h-3',
  switch: 'h-3',
  halfway: 'h-1.5',
  end: 'h-3',
};

/**
 * A workout as a skyline: work stands tall, rest stays low. Widths are
 * proportional to time. The marks underneath are the alerts.
 */
export const TimelineChart = memo(function TimelineChart({
  timeline: { total, segments, alerts },
  className,
}: {
  timeline: Timeline;
  className?: string;
}) {
  const percent = (seconds: number) => `${(seconds / total) * 100}%`;

  return (
    <div aria-hidden="true" className={className}>
      <div className="flex h-12 items-end">
        {segments.map(({ phase, seconds, start, name, side }, index) => (
          <div
            key={start}
            className={cn(
              phases[phase],
              styles.block,
              'flex items-end overflow-hidden rounded-[5px] border-x border-transparent bg-(--phase) bg-clip-padding text-(--ink)',
              phase === 'work' ? 'h-full' : 'h-2/5',
              // The two sides of a hold read as one block, cut in half
              side === 'left' && 'rounded-r-none',
              side === 'right' && 'rounded-l-none',
            )}
            style={
              { width: percent(seconds), '--index': index } as CSSProperties
            }
          >
            <span className="hidden px-1.5 pb-1 text-xs font-medium tabular-nums sm:block">
              {side !== 'right' && name}
            </span>
          </div>
        ))}
      </div>
      <div className={cn(styles.marks, 'relative mt-1.5 h-3')}>
        {alerts.map(({ at, type }) => (
          <span
            key={`${type}-${at}`}
            className={cn(
              'absolute top-0 w-px bg-neutral-500',
              MARK_HEIGHTS[type],
            )}
            style={{ left: percent(at) }}
          />
        ))}
      </div>
    </div>
  );
});
