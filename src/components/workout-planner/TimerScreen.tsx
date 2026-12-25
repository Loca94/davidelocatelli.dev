import {
  PauseIcon,
  PlayIcon,
  TrackNextIcon,
  TrackPreviousIcon,
} from '@radix-ui/react-icons';
import { cn } from '@/lib/utils';
import phases from './phases.module.css';
import styles from './TimerCover.module.css';
import { formatClock, segmentAt, type Segment } from './timeline';
import { demo } from './workouts';

const { timeline } = demo;

// A hold on each side is one block of work
const workBlocks = timeline.segments.filter(
  ({ phase, side }) => phase === 'work' && side !== 'right',
);

const SWITCH_SIDE_SHOWN = 2;
const FLASH_SHOWN = 0.3;
const PREVIOUS_WITHIN = 2; // Skipping back this early goes to the block before

function headingFor({ phase, start }: Segment) {
  if (phase === 'prep') return 'Get ready';
  if (phase === 'rest') return 'Rest';

  const block = workBlocks.findLastIndex((work) => work.start <= start) + 1;
  return `Work ${block} / ${workBlocks.length}`;
}

function sideFor({ side, start }: Segment, elapsed: number) {
  if (side === undefined) return undefined;
  if (side === 'left') return 'Left side';
  return elapsed - start < SWITCH_SIDE_SHOWN ? 'Switch side' : 'Right side';
}

function isFlashing(elapsed: number) {
  return timeline.alerts.some(
    ({ at, type }) =>
      (type === 'go' || type === 'switch') &&
      elapsed >= at &&
      elapsed < at + FLASH_SHOWN,
  );
}

function previousStart(elapsed: number) {
  const index = timeline.segments.indexOf(segmentAt(timeline, elapsed));
  const { start } = timeline.segments[index];
  const isEarly = elapsed - start < PREVIOUS_WITHIN;

  return isEarly && index > 0 ? timeline.segments[index - 1].start : start;
}

type TimerScreenProps = {
  elapsed: number;
  running: boolean;
  onPlay: () => void;
  onPause: () => void;
  onSeek: (seconds: number) => void;
};

/** The app's timer. Sizes are in `cqw`, so it scales with the phone around it. */
export function TimerScreen({
  elapsed,
  running,
  onPlay,
  onPause,
  onSeek,
}: TimerScreenProps) {
  const segment = segmentAt(timeline, elapsed);
  const isIdle = elapsed === 0 && !running;
  const isDone = elapsed === timeline.total;
  const isStarted = !isIdle && !isDone;

  return (
    <div className={cn(phases[isDone ? 'done' : segment.phase], styles.screen)}>
      {running && isFlashing(elapsed) && <div className={styles.flash} />}

      {isDone ? (
        <Summary />
      ) : (
        <Countdown segment={segment} elapsed={elapsed} isIdle={isIdle} />
      )}

      <div className="flex gap-[2.5cqw]">
        {isStarted && (
          <button
            type="button"
            aria-label="Skip back"
            className={styles.button}
            onClick={() => onSeek(previousStart(elapsed))}
          >
            <TrackPreviousIcon />
          </button>
        )}
        {/* Always the same button, so it keeps the keyboard focus */}
        <button
          type="button"
          aria-label={isStarted ? (running ? 'Pause' : 'Resume') : undefined}
          className={cn(
            styles.button,
            styles.primary,
            !isStarted && styles.large,
          )}
          onClick={running ? onPause : onPlay}
        >
          {isIdle && 'Start'}
          {isStarted && (running ? <PauseIcon /> : <PlayIcon />)}
          {isDone && 'Start again'}
        </button>
        {isStarted && (
          <button
            type="button"
            aria-label="Skip forward"
            className={styles.button}
            onClick={() => onSeek(segment.end)}
          >
            <TrackNextIcon />
          </button>
        )}
      </div>
    </div>
  );
}

function Countdown({
  segment,
  elapsed,
  isIdle,
}: {
  segment: Segment;
  elapsed: number;
  isIdle: boolean;
}) {
  const { phase, seconds, start, end, label } = segment;
  const remaining = end - elapsed;
  const side = sideFor(segment, elapsed);
  const next = workBlocks.find((work) => work.start > start);

  return (
    <>
      <Bar value={elapsed / timeline.total} className="h-[1.2cqw]" />
      <p className="pt-[4cqw] text-[5cqw] font-semibold">{demo.name}</p>

      <div className="flex flex-1 flex-col items-center justify-center">
        <p className="text-[6.5cqw] font-semibold">{headingFor(segment)}</p>
        <p
          role="timer"
          aria-label="Time left"
          className="text-[34cqw] leading-none font-bold tracking-tight tabular-nums"
        >
          {formatClock(remaining)}
        </p>

        {side && <p className="text-[9.5cqw] font-black uppercase">{side}</p>}

        {phase === 'rest' && (
          <p className="text-[5cqw] font-semibold uppercase">Up next</p>
        )}
        {phase !== 'prep' && (
          <p className="text-[8cqw] leading-tight font-bold text-balance">
            {label ?? next?.label}
          </p>
        )}

        {isIdle && <Plan />}
        {!isIdle && phase !== 'rest' && next && (
          <p className="pt-[4cqw] text-[5.4cqw] text-balance">
            Next: {next.label}
          </p>
        )}
      </div>

      <Bar value={1 - remaining / seconds} className="mb-[6cqw] h-[3.2cqw]" />
    </>
  );
}

function Plan() {
  return (
    <>
      <p className="pt-[1cqw] text-[5.6cqw] font-semibold">{demo.loads}</p>
      <ol className="w-full pt-[5cqw] text-left text-[5.4cqw]">
        {demo.exercises.map(({ label }) => (
          <li key={label} className="py-[1.2cqw]">
            {label}
          </li>
        ))}
      </ol>
    </>
  );
}

function Summary() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[2cqw]">
      <p className="text-[13cqw] font-bold">Done</p>
      <p className="text-[6cqw]">{workBlocks.length} intervals</p>
    </div>
  );
}

function Bar({ value, className }: { value: number; className?: string }) {
  return (
    <div
      className={cn(
        'shrink-0 overflow-hidden rounded-full bg-(--ink)/20',
        className,
      )}
    >
      <div
        className="h-full rounded-full bg-(--ink)"
        style={{ width: `${value * 100}%` }}
      />
    </div>
  );
}
