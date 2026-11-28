import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { animationFavorites } from '../data/worlds';
import { toonMedia } from '../data/toonMedia';
import ToonMedia, { useMotionAllowed } from '../components/ToonMedia';

export const STATIC_MS = 360;
export const broadcastDelay = (random = Math.random) => 5000 + Math.floor(random() * 5001);
export function nextStation(current, count, random = Math.random) {
  if (count < 2) return current;
  return (current + 1 + Math.floor(random() * (count - 1))) % count;
}

export default function ToonLounge() {
  const [selected, setSelected] = useState(10);
  const [automatic, setAutomatic] = useState(true);
  const [tuning, setTuning] = useState(false);
  const motion = useMotionAllowed();
  const transition = useRef(null), pending = useRef(null);
  const show = animationFavorites[selected], media = toonMedia[selected];

  const tune = useCallback(index => {
    clearTimeout(transition.current);
    if (!motion) { setSelected(index); setTuning(false); pending.current = null; return; }
    pending.current = index;
    setTuning(true);
    transition.current = setTimeout(() => {
      setSelected(index); setTuning(false); pending.current = null;
    }, STATIC_MS);
  }, [motion]);

  useEffect(() => {
    if (!motion || !automatic || tuning) return;
    // Include the static transition in the requested 5–10 second station interval.
    const timer = setTimeout(() => tune(nextStation(selected, animationFavorites.length)), broadcastDelay() - STATIC_MS);
    return () => clearTimeout(timer);
  }, [selected, automatic, tuning, motion, tune]);

  useEffect(() => {
    if (!motion) {
      clearTimeout(transition.current);
      if (pending.current !== null) setSelected(pending.current);
      pending.current = null; setTuning(false);
    }
  }, [motion]);
  useEffect(() => () => clearTimeout(transition.current), []);

  return <section className="toon-lounge" aria-label="Toonverse living room">
    <div className="lounge-stage">
      <picture><source media="(max-width:700px)" srcSet={`${import.meta.env.BASE_URL}art/projector/toon-living-room-portrait.png`}/><img className="lounge-art" src={`${import.meta.env.BASE_URL}art/projector/toon-living-room.png`} alt="A sofa seen from behind, facing an antique television in a warm living room" fetchPriority="high"/></picture>
      <div className="lounge-tv-glass" aria-label="Television picture">
        {media.video && motion ? <iframe key={selected} src={`https://www.youtube-nocookie.com/embed/${media.video}?autoplay=1&mute=1&rel=0`} title={show.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/> : <ToonMedia key={selected} media={media} title={show.title}/>}
        <div className="lounge-scanlines" aria-hidden="true"/>
        {tuning && motion && <div className="broadcast-static" aria-hidden="true"><i/></div>}
      </div>
      <button className={`tv-knob ${tuning ? 'turning' : ''}`} aria-label="Tune another cartoon" title="Tune another cartoon" onClick={() => tune(nextStation(selected, animationFavorites.length))}/>
      <button className="tv-hold" aria-label={automatic ? 'Hold this show' : 'Resume automatic shows'} title={automatic ? 'Hold this show' : 'Resume automatic shows'} aria-pressed={!automatic} onClick={() => {
        if (automatic) { clearTimeout(transition.current); pending.current = null; setTuning(false); }
        setAutomatic(!automatic);
      }}>{!automatic && <Play size={18}/>}</button>
      <label className="tv-programme"><span className="sr-only">Choose cartoon</span><select value={selected} onChange={event => tune(Number(event.target.value))}>{animationFavorites.map((item, i) => <option key={item.title} value={i}>{item.title}</option>)}</select></label>
      <a className="broadcast-source" href={media.source} target="_blank" rel="noreferrer" aria-label={`Animation source: ${show.title}`}>Source <ArrowUpRight size={12}/></a>
      <span className="sr-only" role="status">{show.title}{!motion ? ' — motion paused' : !automatic ? ' — holding this show' : ' — automatic shows'}</span>
    </div>
  </section>;
}
