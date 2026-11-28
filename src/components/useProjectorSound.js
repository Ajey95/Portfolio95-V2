import { useCallback, useEffect, useRef, useState } from 'react';

export default function useProjectorSound({ on, paused, changing }) {
  const audio = useRef(null), permitted = useRef(false), playing = useRef(false);
  const [muted, setMuted] = useState(() => { try { return localStorage.getItem('ajey-projector-muted') === 'true'; } catch { return false; } });
  const [hidden, setHidden] = useState(() => document.hidden);
  const [armed, setArmed] = useState(false);
  const allowed = on && !paused && !muted && !hidden;
  const wanted = useRef(false);
  wanted.current = allowed;

  const play = useCallback(() => {
    const element = audio.current;
    if (!element || playing.current) return;
    playing.current = true;
    element.play()?.then(() => {
      // A slow play() promise must not restart audio after power-off or unmount.
      if (!wanted.current) { element.pause(); playing.current = false; }
    }).catch(() => { playing.current = false; });
  }, []);

  function activate(forceUnmute = false) {
    permitted.current = true;
    setArmed(true);
    if ((!muted || forceUnmute) && !paused && !document.hidden) {
      wanted.current = true;
      if (audio.current) audio.current.volume = .18;
      play(); // Called directly by the gesture; never depend on autoplay permission.
    }
  }
  function toggle() {
    const next = !muted;
    setMuted(next);
    try { localStorage.setItem('ajey-projector-muted', String(next)); } catch { /* Storage is optional. */ }
    if (!next && on) activate(true);
  }
  useEffect(() => {
    const update = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  useEffect(() => {
    const element = audio.current;
    if (!element) return;
    if (allowed && permitted.current) play();
    else { if (playing.current) element.pause(); playing.current = false; }
  }, [allowed, armed, play]);
  useEffect(() => {
    const element = audio.current;
    if (!element || !allowed) return;
    const target = changing ? .34 : .18;
    // Short volume ramp avoids a click when the film motor changes load.
    const start = element.volume, started = performance.now();
    const timer = setInterval(() => {
      const progress = Math.min(1, (performance.now() - started) / 180);
      element.volume = start + (target - start) * progress;
      if (progress === 1) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [changing, allowed]);
  useEffect(() => {
    const element = audio.current;
    return () => { wanted.current = false; if (playing.current) element?.pause(); playing.current = false; };
  }, []);
  return { audio, muted, activate, toggle };
}
