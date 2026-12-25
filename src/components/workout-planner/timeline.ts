// A small version of the app's timer engine: the whole workout is laid out
// first, then the screen is worked out from the elapsed time alone.

export type Phase = 'prep' | 'work' | 'rest';

export type Block = {
  phase: Phase;
  seconds: number;
  name?: string; // On the timeline
  label?: string; // On the phone
  side?: 'left' | 'right'; // For holds done on each side
};

export type Segment = Block & { start: number; end: number };

export type Alert = {
  at: number;
  type: 'announce' | 'tick' | 'go' | 'switch' | 'halfway' | 'end';
};

export type Timeline = {
  total: number;
  segments: Segment[];
  alerts: Alert[];
};

const ANNOUNCE_BEFORE = 5;
const TICKS_BEFORE = [3, 2, 1];
const HALFWAY_FROM = 40; // Shorter blocks don't need a halfway alert

function alertsFor({ start, seconds, side }: Segment): Alert[] {
  const alerts: Alert[] =
    side === 'right'
      ? [{ at: start, type: 'switch' }]
      : [
          { at: start - ANNOUNCE_BEFORE, type: 'announce' },
          ...TICKS_BEFORE.map((before): Alert => ({
            at: start - before,
            type: 'tick',
          })),
          { at: start, type: 'go' },
        ];

  if (seconds >= HALFWAY_FROM) {
    alerts.push({ at: start + seconds / 2, type: 'halfway' });
  }

  return alerts.filter(({ at }) => at >= 0);
}

export function buildTimeline(blocks: Block[]): Timeline {
  const segments: Segment[] = [];
  let total = 0;

  for (const block of blocks) {
    segments.push({ ...block, start: total, end: total + block.seconds });
    total += block.seconds;
  }

  const alerts = segments
    .filter(({ phase }) => phase === 'work')
    .flatMap(alertsFor);

  return { total, segments, alerts: [...alerts, { at: total, type: 'end' }] };
}

export function segmentAt({ segments }: Timeline, elapsed: number) {
  return segments.find(({ end }) => elapsed < end) ?? segments.at(-1)!;
}

/** "00:42", counting the second that has just started, like the app's clock. */
export function formatClock(seconds: number) {
  const whole = Math.ceil(seconds);
  const pad = (value: number) => String(value).padStart(2, '0');

  return `${pad(Math.floor(whole / 60))}:${pad(whole % 60)}`;
}
