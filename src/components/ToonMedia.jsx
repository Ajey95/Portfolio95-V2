import { useEffect, useRef, useState } from 'react';

// GIFs cannot be paused with CSS. Switch to the provider's still rendition instead.
export function useMotionAllowed() {
  const allowed = () => document.documentElement.dataset.paused !== 'true' && !document.hidden && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [motion, setMotion] = useState(allowed);
  useEffect(() => {
    const update = () => setMotion(allowed());
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-paused'] });
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    mq?.addEventListener('change', update); document.addEventListener('visibilitychange', update); update();
    return () => { observer.disconnect(); mq?.removeEventListener('change', update); document.removeEventListener('visibilitychange', update); };
  }, []);
  return motion;
}

export default function ToonMedia({ media, title, animate = true, className = '' }) {
  const motion = useMotionAllowed();
  const [visible, setVisible] = useState(false), [failed, setFailed] = useState(false);
  const host = useRef(null);
  useEffect(() => {
    setFailed(false);
    if (!window.IntersectionObserver) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '80px' });
    observer.observe(host.current); return () => observer.disconnect();
  }, [media]);
  const playing = visible && animate && motion;
  return <span ref={host} className={`toon-media ${media?.sticker ? 'is-cutout' : ''} ${className}`}>
    {!failed && media ? media.clip && playing ? <video src={media.clip} poster={media.still} autoPlay muted loop playsInline preload="none" aria-label={title || undefined} aria-hidden={title ? undefined : true} width={media.width || 480} height={media.height || 360} onError={() => setFailed(true)}/> : <img src={playing && media.animated ? media.animated : media.still} alt={title} width={media.width || 480} height={media.height || 360} loading="lazy" onError={() => setFailed(true)}/> : <span className="toon-media-fallback">{title}<small>Picture unavailable · the story stays.</small></span>}
  </span>;
}
