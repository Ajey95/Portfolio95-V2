import { useState, useRef } from 'react';
import { Star, Sparkles, Zap, Compass, Smile, Play, ArrowRight } from 'lucide-react';
import { animationFavorites, animationFilters } from '../data/worlds';
import { WorldHero } from './WorldShared';
import Mascot from '../components/Mascot';

const doodles = [Star, Zap, Compass, Smile, Sparkles, Play];
export default function ToonverseWorld() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(animationFavorites[0]);
  const note = useRef(null);
  const visible = animationFavorites.filter(show => filter === 'All' || show.tags.includes(filter));
  function choose(show) {
    setSelected(show);
    requestAnimationFrame(() => note.current?.focus());
  }
  return <div className="toon-world"><WorldHero name="Retro Toonverse" title="Growing up. Never growing out." intro="An after-school memory wall, from cartoons to anime." art="toon-room" className="toon-hero"/>
    <div className="realm-width toon-wall">
      <div className="toon-filter"><span>Find your frequency.</span><div className="realm-filters" aria-label="Filter favourites">{animationFilters.map(genre => <button key={genre} aria-pressed={genre === filter} onClick={() => { setFilter(genre); const first = animationFavorites.find(s => genre === 'All' || s.tags.includes(genre)); setSelected(first); }}>{genre}</button>)}</div></div>
      <section className="storytelling-note" ref={note} tabIndex="-1" aria-label="Selected storytelling note"><div><span className="sticker-label">Storytelling note</span><h2>{selected.title}</h2><p className="selected-genres">{selected.tags.join(' / ')}</p></div><p>{selected.note}</p><Mascot kind="retro"/></section>
      <p className="wall-instruction">Tap a title to change the note. These are themes I enjoy exploring through stories.</p>
      <ul className="memory-wall" aria-label="Animation favourites">{visible.map(show => { const Doodle = doodles[show.index % doodles.length]; return <li key={show.title}><button className={`memory-ticket ticket-${show.index % 6}`} aria-pressed={selected.title === show.title} onClick={() => choose(show)}><Doodle className="ticket-doodle" size={64} strokeWidth={1.5} aria-hidden="true"/><small>{show.genre}</small><strong>{show.title}</strong><span>Read the note <ArrowRight size={15}/></span></button></li>; })}</ul>
      <p className="realm-caption" role="status">{visible.length} favourites on the wall.</p><p className="realm-caption">Titles are plain-text references to their creators' work. The mascots, doodles and environment are original; no franchise endorsement is implied.</p>
    </div>
  </div>;
}
