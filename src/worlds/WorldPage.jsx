import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Shuffle, Tv, Mail } from 'lucide-react';
import { channels, randomOtherChannel } from '../data/channels';
import { worldNames } from '../data/worlds';
import { profile } from '../data/profile';
import { routePath } from '../navigation';
import ChannelContent from '../components/ChannelContent';
import '@fontsource/kalam/latin-400.css';
import '@fontsource/kalam/latin-700.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './worlds.css';

export default function WorldPage({ route, navigate }) {
  const index = Math.max(0, channels.findIndex(channel => channel.id === route.page));
  const channel = channels[index];
  const change = id => navigate({ mode: 'creative', page: id, read: true });
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const frame = requestAnimationFrame(() => document.querySelector('.world-page h1')?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [channel.id]);
  return <div className={`world-page world-${channel.id}`}>
    <div className="world-topbar realm-width"><button onClick={() => navigate({ mode: 'creative', page: channel.id })}><Tv size={17}/> Back to the TV</button><span>THE AJEY MULTIVERSE <b>CH. {String(index + 1).padStart(2, '0')}</b></span><a href={`mailto:${profile.email}`}><Mail size={16}/> Say hello</a></div>
    <nav className="world-channel-nav realm-width" aria-label="Explore channels">{channels.map((item, itemIndex) => <a key={item.id} href={routePath({ mode: 'creative', page: item.id, read: true })} aria-current={item.id === channel.id ? 'page' : undefined} onClick={event => { if (!event.ctrlKey && !event.metaKey) { event.preventDefault(); change(item.id); } }}><small>{String(itemIndex + 1).padStart(2, '0')}</small>{item.name}</a>)}</nav>
    <span className="sr-only" role="status">Channel {index + 1} of 7: {worldNames[channel.id]}</span>
    <ChannelContent key={channel.id} channel={channel} navigate={navigate}/>
    <nav className="world-next realm-width" aria-label="Continue exploring"><button onClick={() => change(channels[(index + 6) % 7].id)}><ArrowLeft size={20}/><span><small>Previous world</small>{channels[(index + 6) % 7].name}</span></button><button className="teleport-button" onClick={() => change(randomOtherChannel(channel.id))}><Shuffle size={19}/><span>Teleport me</span></button><button onClick={() => change(channels[(index + 1) % 7].id)}><span><small>Next world</small>{channels[(index + 1) % 7].name}</span><ArrowRight size={20}/></button></nav>
  </div>;
}
