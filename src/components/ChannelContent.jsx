import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { shows } from '../data/channels';
import { profile } from '../data/profile';
import ProjectList from './ProjectList';
import Mascot from './Mascot';

function DrumPad() {
  const [enabled, setEnabled] = useState(false);
  const [hit, setHit] = useState('');
  const context = useRef(null);
  const timeout = useRef(null);
  useEffect(() => () => { clearTimeout(timeout.current); context.current?.close(); }, []);
  async function play(name, frequency) {
    setHit(name); clearTimeout(timeout.current); timeout.current = setTimeout(() => setHit(''), 180);
    if (!enabled) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) { setEnabled(false); return; }
    context.current ||= new AudioContext();
    const ctx = context.current;
    await ctx.resume();
    const oscillator = ctx.createOscillator(); const gain = ctx.createGain();
    oscillator.type = name === 'Hi-hat' ? 'square' : 'sine';
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + .12);
    gain.gain.setValueAtTime(.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .16);
    oscillator.connect(gain); gain.connect(ctx.destination); oscillator.start(); oscillator.stop(ctx.currentTime + .18);
  }
  return <section className="drum-section"><div className="section-heading"><h3>A tiny rhythm break</h3><button className="text-button" aria-pressed={enabled} onClick={() => setEnabled(!enabled)}>{enabled ? <Volume2 size={17}/> : <VolumeX size={17}/>} Sound {enabled ? 'on' : 'off'}</button></div><p>A small browser experiment. The robot drummer is still an idea for a future build.</p><div className="drum-pads">{[['Kick', 130], ['Tom', 230], ['Hi-hat', 1600]].map(([name, frequency]) => <button key={name} className={hit === name ? 'hit' : ''} onClick={() => play(name, frequency)}>{name}<small>Tap / Enter</small></button>)}</div></section>;
}

export default function ChannelContent({ channel, navigate }) {
  const [genre, setGenre] = useState('All');
  return <div className="channel-content"><header className="world-heading"><div><p className="channel-label">{channel.name}</p><h2>{channel.title}</h2><p>{channel.description}</p></div><Mascot kind={channel.mascot}/></header>
    {channel.id === 'storybook' && <><div className="genre-shelf">{channel.tags.map((tag, i) => <details key={tag}><summary><span>0{i + 1}</span>{tag}</summary><p>{[
      'A little space for impossible worlds, imagined places and big what-ifs.',
      'The pleasure of following clues and wondering what happens next.',
      'New places, unexpected turns and the spirit of setting out.',
      'Stories with people, connection and emotion at their centre.',
      'Language is part of belonging. My Telugu course translation work connects that interest with technology.',
    ][i]}</p></details>)}</div><a className="text-button" href={profile.source}>More about my Telugu interests <ArrowUpRight size={17}/></a></>}
    {channel.id === 'toonverse' && <><div className="filters" aria-label="Filter favourites">{channel.tags.map(g => <button key={g} aria-pressed={genre === g} onClick={() => setGenre(g)}>{g}</button>)}</div><ul className="show-list">{shows.filter(s => genre === 'All' || s[1] === genre).map(([title, category]) => <li key={title}><span>{title}</span><small>{category}</small></li>)}</ul><p className="quiet small">A personal favourites list. Titles belong to their respective creators; all character art on this site is original.</p></>}
    {channel.id === 'ai-lab' && <ProjectList mode="creative" ids={['immunograph', 'drawarch', 'maatla']} navigate={navigate}/>}
    {channel.id === 'robotics' && <><ProjectList mode="creative" ids={['trolleymakers']} navigate={navigate}/><DrumPad/></>}
    {channel.id === 'food' && <div className="world-note"><h3>A seat at the table.</h3><p>Good food doesn't need an elaborate review here. This channel is for the everyday joy of sharing it with people.</p><p className="handwritten">More moments. Fewer rankings.</p></div>}
    {channel.id === 'family' && <div className="world-note"><h3>A softer measure of success.</h3><p>Time with family. Kindness to animals. Helping someone understand something difficult. The small things matter, too.</p><a className="text-button" href={profile.source}>Community & volunteer work <ArrowUpRight size={17}/></a></div>}
    {channel.id === 'projects' && <ProjectList mode="creative" filtering navigate={navigate}/>}
  </div>;
}
