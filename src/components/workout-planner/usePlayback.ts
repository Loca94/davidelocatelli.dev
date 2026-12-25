import { useEffect, useState } from 'react';

type Playback = {
  startedAt: number | null; // null while stopped
  offset: number; // Seconds already played when it started
};

/**
 * Nothing is counted: like in the app, the elapsed time always comes from the
 * clock, so it's still right after the tab has been in the background.
 */
export function usePlayback(total: number) {
  const [{ startedAt, offset }, setPlayback] = useState<Playback>({
    startedAt: null,
    offset: 0,
  });
  const [now, setNow] = useState(0);

  const sinceStart = startedAt === null ? 0 : (now - startedAt) / 1000;
  const elapsed = Math.min(offset + sinceStart, total);
  const running = startedAt !== null && elapsed < total;

  useEffect(() => {
    if (!running) return;

    let frame = requestAnimationFrame(function tick() {
      setNow(Date.now());
      frame = requestAnimationFrame(tick);
    });

    return () => cancelAnimationFrame(frame);
  }, [running]);

  function moveTo(seconds: number, keepRunning: boolean) {
    const time = Date.now();
    setNow(time);
    setPlayback({ startedAt: keepRunning ? time : null, offset: seconds });
  }

  return {
    elapsed,
    running,
    play: () => moveTo(elapsed < total ? elapsed : 0, true),
    pause: () => moveTo(elapsed, false),
    seek: (seconds: number) => moveTo(seconds, running),
  };
}
