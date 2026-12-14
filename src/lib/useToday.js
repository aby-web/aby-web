import { useEffect, useState } from 'react';
import { londonToday, londonTime } from '../data/classes';

// Today's date in London ('YYYY-MM-DD') for anything that changes by date:
// the schedule's "From Sat 5 Dec" labels, the Saturday page's Indaba wording.
//
// Pages are pre-rendered at build time, so their HTML carries the build
// date's wording. When the browser takes over a pre-rendered page its first
// render must match that HTML exactly, so it starts from the build date
// (window.__PRERENDER_DATE__, written into the page by scripts/prerender.js)
// and switches to the real date straight after. A nightly rebuild keeps the
// stored HTML no more than a day old.
const initialToday = () =>
  (typeof window !== 'undefined' && window.__PRERENDER_DATE__) || londonToday();

export default function useToday() {
  const [today, setToday] = useState(initialToday);
  useEffect(() => {
    // Syncing with the clock once the page is live is the point of this hook.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(londonToday());
  }, []);
  return today;
}

// Today's date and the time in London: { today, time } with time 'HH:MM'.
// Same pattern as useToday: the first render uses the build date and
// '00:00' (so it matches the pre-rendered page, which lists all of that
// day's classes), then switches to the real date and time once the page is
// live, and updates every minute so a class drops off once it has started.
export function useLondonNow() {
  const [now, setNow] = useState(() => ({ today: initialToday(), time: '00:00' }));
  useEffect(() => {
    const tick = () => setNow({ today: londonToday(), time: londonTime() });
    // Syncing with the clock once the page is live is the point of this hook.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    tick();
    const id = setInterval(tick, 60 * 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}
