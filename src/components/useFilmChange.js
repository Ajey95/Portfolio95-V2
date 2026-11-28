import { useLayoutEffect, useRef, useState } from 'react';

export const FILM_SWAP_MS = 320;
export const FILM_CHANGE_MS = 1100;
const routeKey = route => `${route.page}/${route.id || ''}/${Boolean(route.read)}`;

export default function useFilmChange(route, motion) {
  const key = routeKey(route), previous = useRef(key);
  const [projection, setProjection] = useState({ route, phase: 'idle', take: 0 });
  useLayoutEffect(() => {
    const changed = previous.current !== key;
    previous.current = key;
    if (!motion || !(route.read || route.page === 'project')) {
      setProjection(value => value.phase === 'idle' && routeKey(value.route) === key ? value : { ...value, route, phase: 'idle' });
      return;
    }
    if (!changed) return;
    // Keep the outgoing world until the opaque film gate covers the screen.
    setProjection(value => ({ ...value, phase: 'feeding', take: value.take + 1 }));
    const swap = setTimeout(() => setProjection(value => ({ ...value, route, phase: 'settling' })), FILM_SWAP_MS);
    const finish = setTimeout(() => setProjection(value => ({ ...value, phase: 'idle' })), FILM_CHANGE_MS);
    return () => { clearTimeout(swap); clearTimeout(finish); };
  }, [key, motion]); // Route identity, not parent rerenders, owns the two transition timers.
  return projection;
}
