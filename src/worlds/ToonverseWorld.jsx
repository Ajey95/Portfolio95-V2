import { useState, useRef } from 'react';
import { ArrowRight, Play, ArrowUpRight } from 'lucide-react';
import { animationFavorites, animationFilters } from '../data/worlds';
import { toonMedia } from '../data/toonMedia';
import ToonMedia, { useMotionAllowed } from '../components/ToonMedia';
import './toonverse.css';

export default function ToonverseWorld() {
  const [filter, setFilter] = useState('All'), [selected, setSelected] = useState(animationFavorites[0]), [playing, setPlaying] = useState(false);
  const note = useRef(null), motion = useMotionAllowed();
  const visible = animationFavorites.filter(show => filter === 'All' || show.tags.includes(filter));
  const media = toonMedia[selected.index];
  function choose(show) { setSelected(show); setPlaying(false); requestAnimationFrame(() => note.current?.focus()); }
  return <div className="toon-world real-toonverse">
    <header className="toon-intro realm-width"><span className="toon-eyebrow">CH 02 / THE AFTER-SCHOOL CLUB</span><h1 tabIndex="-1">Growing up.<br/><em>Never growing out.</em></h1><p>The characters. The chaos. That one-more-episode feeling.</p><div className="toon-intro-stickers" aria-hidden="true">{[5,10,15].map(i=><ToonMedia key={i} media={toonMedia[i]} title=""/>)}</div></header>
    <div className="realm-width toon-wall">
      <section className="toon-now-playing" ref={note} tabIndex="-1" aria-label="Selected storytelling note">
        <div className="toon-crt"><div className="toon-crt-screen"><span className="toon-on-air">{motion ? 'ON AIR' : 'STILL FRAME'} / {String(selected.index+1).padStart(2,'0')}</span>{media?.video && playing && motion ? <iframe key={media.video} src={`https://www.youtube-nocookie.com/embed/${media.video}?autoplay=1&mute=1&rel=0`} title={media.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/> : <ToonMedia key={selected.index} media={media} title={selected.title}/>}<span className="toon-screen-lines" aria-hidden="true"/></div><div className="toon-crt-chin"><span>AJEYVISION</span><i/><b>STEREO</b></div></div>
        <div className="toon-current-copy"><span className="sticker-label">NOW PLAYING IN MY HEAD</span><h2>{selected.title}</h2><p className="selected-genres">{selected.tags.join(' / ')}</p><p>{selected.note}</p>{media?.video && <button className="realm-button" disabled={!motion} onClick={()=>setPlaying(!playing)}><Play size={16}/>{playing ? 'Stop clip' : 'Play the clip'}</button>}<a href={media?.source} target="_blank" rel="noreferrer" className="toon-credit">View on {media?.provider} <ArrowUpRight size={14}/></a><span className="toon-handwriting">some things stay with you.</span></div>
      </section>
      <div className="toon-filter"><span>Pick your frequency.</span><div className="realm-filters" aria-label="Filter favourites">{animationFilters.map(genre => <button key={genre} aria-pressed={genre === filter} onClick={() => { setFilter(genre); setSelected(animationFavorites.find(s=>genre==='All'||s.tags.includes(genre))); setPlaying(false); }}>{genre}</button>)}</div></div>
      <p className="wall-instruction">A fridge full of favourites. Tap a card to tune in.</p>
      <ul className="memory-wall" aria-label="Animation favourites">{visible.map(show => <li key={show.title}><button className={`memory-ticket ticket-${show.index%6}`} aria-pressed={selected.title===show.title} onClick={()=>choose(show)}><span className="sticker-pin" aria-hidden="true"/><ToonMedia media={toonMedia[show.index]} title="" animate={selected.title===show.title}/><small>{show.genre}</small><strong>{show.title}</strong><span>Tune in <ArrowRight size={15}/></span></button></li>)}</ul>
      <p className="realm-caption" role="status">{visible.length} favourites on the wall.</p><details className="toon-sources"><summary>Sticker & animation credits</summary><p>A personal fan wall. Characters belong to their respective creators. Media is served by GIPHY, Tenor and the linked video channels.</p><ul>{animationFavorites.map(show=><li key={show.title}><a href={toonMedia[show.index]?.source} target="_blank" rel="noreferrer">{show.title} · {toonMedia[show.index]?.provider} ↗</a></li>)}</ul></details>
    </div>
  </div>;
}
