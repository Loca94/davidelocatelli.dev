'use client';

import { cn } from '@/lib/utils';
import { Kettlebell } from './Kettlebell';
import { TimelineChart } from './TimelineChart';
import { TimerScreen } from './TimerScreen';
import { usePlayback } from './usePlayback';
import { demo } from './workouts';
import styles from './TimerCover.module.css';

const { timeline } = demo;

function formatTime(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

/**
 * The app's timer, playable: a phone leaning on a kettlebell, with the whole
 * workout laid out below. The entrance is CSS-only, like the other covers.
 */
export function TimerCover() {
  const { elapsed, running, play, pause, seek } = usePlayback(timeline.total);
  const progress = `${(elapsed / timeline.total) * 100}%`;

  return (
    <figure>
      <div className={styles.scene}>
        <Kettlebell className={styles.bell} />
        <div
          role="group"
          aria-label="Workout timer"
          className={cn(
            styles.phone,
            (running || elapsed > 0) && styles.upright,
          )}
        >
          <TimerScreen
            elapsed={elapsed}
            running={running}
            onPlay={play}
            onPause={pause}
            onSeek={seek}
          />
        </div>
      </div>

      <div className={styles.timeline}>
        <TimelineChart timeline={timeline} />
        <div className={styles.played} style={{ width: progress }} />
        <input
          type="range"
          aria-label="Position in the workout"
          aria-valuetext={`${formatTime(elapsed)} of ${formatTime(timeline.total)}`}
          min={0}
          max={timeline.total}
          value={Math.floor(elapsed)}
          onChange={(event) => seek(Number(event.target.value))}
          className={styles.slider}
        />
        <div className={styles.playhead} style={{ left: progress }}>
          <span className={styles.time}>{formatTime(elapsed)}</span>
        </div>
      </div>

      <figcaption className="text-muted mt-5 text-sm">
        Press Start on the phone, or drag along the timeline. Tall blocks are
        work, low ones are rest, and the marks underneath show when the app
        beeps.
      </figcaption>
    </figure>
  );
}
