import { buildTimeline, type Block } from './timeline';

const rest: Block = { phase: 'rest', seconds: 10 };

const swing: Block = {
  phase: 'work',
  seconds: 20,
  name: 'Swing',
  label: 'Two-hand swing ×10 · 16 kg',
};
const squat: Block = {
  phase: 'work',
  seconds: 20,
  name: 'Squat',
  label: 'Goblet squat ×6 · 16 kg',
};
const plank: Block = {
  phase: 'work',
  seconds: 15,
  name: 'Plank',
  label: 'Side plank 15 s / side',
};

const round: Block[] = [
  swing,
  rest,
  squat,
  rest,
  { ...plank, side: 'left' },
  { ...plank, side: 'right' },
];

/** The workout played on the phone. */
export const demo = {
  name: 'Swing, squat, plank',
  loads: "You'll need 16 kg",
  exercises: [swing, squat, plank],
  timeline: buildTimeline([
    { phase: 'prep', seconds: 5 },
    ...round,
    rest,
    ...round,
  ]),
};

// One example of each kind of workout

const prep: Block = { phase: 'prep', seconds: 10 };

const work = (seconds: number, name?: string): Block => ({
  phase: 'work',
  seconds,
  name,
});

const minutes = ['Swing', 'Squat', 'Halo'].map((name) => work(60, name));

export const emom = buildTimeline([prep, ...minutes, ...minutes, ...minutes]);

// The app sees a single block. It's shown cut into rounds, as they were done.
export const amrap = {
  ...buildTimeline([prep, work(1200)]),
  segments: buildTimeline([
    prep,
    work(168, '2:48'),
    work(181, '3:01'),
    work(176, '2:56'),
    work(188, '3:08'),
    work(179, '2:59'),
    work(192, '3:12'),
    work(116, '+18'),
  ]).segments,
};

export const tabata = buildTimeline([
  prep,
  ...Array.from({ length: 7 }, () => [work(20), rest]).flat(),
  work(20),
]);
