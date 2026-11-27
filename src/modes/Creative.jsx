import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Shuffle, X, ChevronDown } from 'lucide-react';
import { channels, randomOtherChannel } from '../data/channels';
import Mascot from '../components/Mascot';
import ChannelContent from '../components/ChannelContent';

export default function Creative({ route, navigate, paused }) {
  const initial = Math.max(0, channels.findIndex(c => c.id === route.page));
  const [index, setIndex] = useState(initial);
  const [tuning, setTuning] = useState(false);
  const track = useRef(null); const stage = useRef(null); const dial = useRef(null); const dialog = useRef(null);
  const current = useRef(initial); const nav = useRef(navigate); const reading = useRef(route.read);
  const tuningTimer = useRef(null); const screenAction = useRef(null);
  nav.current = navigate; reading.current = route.read;
  const channel = channels[index];

  const trackRange = useCallback(() => {
    if (!track.current || !stage.current) return { start: 0, range: 1 };
    return { start: track.current.offsetTop - parseFloat(getComputedStyle(stage.current).top), range: Math.max(1, track.current.offsetHeight - stage.current.offsetHeight) };
  }, []);
  const tune = useCallback((next) => {
    const selected = (next + channels.length) % channels.length;
    current.current = selected; setIndex(selected);
    nav.current({ mode: 'creative', page: channels[selected].id }, { replace: true, scroll: false });
    const { start, range } = trackRange();
    window.scrollTo({ top: start + range * selected / 6, behavior: 'instant' });
    if (dial.current) dial.current.style.setProperty('--dial-angle', `${selected * 48}deg`);
  }, [trackRange]);

  useEffect(() => {
    const selected = channels.findIndex(c => c.id === route.page);
    if (selected >= 0 && selected !== current.current) tune(selected);
  }, [route.page, tune]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reading.current) return;
      const { start, range } = trackRange();
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / range));
      if (dial.current) dial.current.style.setProperty('--dial-angle', `${progress * 288}deg`);
      const next = Math.round(progress * 6);
      if (next !== current.current) {
        current.current = next; setIndex(next);
        nav.current({ mode: 'creative', page: channels[next].id }, { replace: true, scroll: false });
      }
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const mountFrame = requestAnimationFrame(() => {
      const { start, range } = trackRange();
      window.scrollTo({ top: start + range * current.current / 6, behavior: 'instant' });
      update();
    });
    const resize = () => {
      const { start, range } = trackRange();
      window.scrollTo({ top: start + range * current.current / 6, behavior: 'instant' });
    };
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame); cancelAnimationFrame(mountFrame); window.removeEventListener('scroll', scroll); window.removeEventListener('resize', resize); };
  }, [trackRange]);

  useEffect(() => {
    setTuning(true); clearTimeout(tuningTimer.current);
    tuningTimer.current = setTimeout(() => setTuning(false), 200);
    return () => clearTimeout(tuningTimer.current);
  }, [index]);

  useEffect(() => {
    const modal = dialog.current;
    if (route.read && !modal.open) modal.showModal();
    if (!route.read && modal.open) { modal.close(); screenAction.current?.focus({ preventScroll: true }); }
    document.body.classList.toggle('world-open', Boolean(route.read));
    return () => document.body.classList.remove('world-open');
  }, [route.read]);
  const close = () => navigate({ mode: 'creative', page: channel.id }, { replace: true, scroll: false });
  return <>
    <div className={`tuning-track ${paused ? 'motion-paused' : ''}`} ref={track}>
      <section className="tv-stage" ref={stage} aria-label="Scroll to tune seven channels" style={{ '--channel-accent': channel.accent, '--screen-color': channel.screen }}>
        <div className="tv-set">
          <img className="tv-cabinet" src={`${import.meta.env.BASE_URL}art/retro-tv.png`} alt="" width="1536" height="1024" fetchPriority="high"/>
          <div className={`tv-screen ${tuning && !paused ? 'is-tuning' : ''}`}>
            <div className="screen-copy" key={channel.id}>
              <p className="channel-label">{String(index + 1).padStart(2, '0')} / {channel.name}</p>
              <h1><span className="tv-title-full">{channel.title}</span><span className="tv-title-short">{['A world in every page.', 'Never growing out.', 'Big ideas. Working code.', 'Ideas, in motion.', 'Food & good company.', 'What grounds me.', 'The work. The why.'][index]}</span></h1><p className="screen-subtitle">{channel.subtitle}</p>
              <button ref={screenAction} className="screen-button" onClick={() => navigate({ mode: 'creative', page: channel.id, read: true }, { scroll: false })}>Explore this world <ArrowRight aria-hidden="true"/></button>
            </div>
            <Mascot kind={channel.mascot}/><div className="scanlines" aria-hidden="true"/><div className="tuning-static" aria-hidden="true"/>
          </div>
          <div className="tuner" ref={dial} style={{ '--dial-angle': `${index * 48}deg` }}>
            <div className="dial-ticks" aria-hidden="true">{channels.map((c, i) => <span key={c.id} style={{ '--tick-angle': `${i * 48}deg` }}>{i + 1}</span>)}</div>
            <button className="tuning-knob" aria-label={`Tune next channel. Current channel: ${channel.name}`} onClick={() => tune(index + 1)} onKeyDown={e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); tune(index + (e.key === 'ArrowRight' ? 1 : -1)); } }}><span/></button>
          </div>
        </div>
        <div className="tv-bottom"><button className="landscape-explore screen-button" onClick={() => navigate({ mode: 'creative', page: channel.id, read: true }, { scroll: false })}>Explore {channel.name} <ArrowRight size={16}/></button><p className="tuning-hint"><ChevronDown size={15}/> Scroll to tune the next channel</p>
          <nav className="channel-dots" aria-label="TV channels">{channels.map((c, i) => <button key={c.id} title={c.name} aria-label={`Channel ${i + 1}: ${c.name}`} aria-current={index === i ? 'step' : undefined} onClick={() => tune(i)}>{String(i + 1).padStart(2, '0')}</button>)}</nav>
          <div className="tv-caption"><div><span className="channel-caption-name">{channel.name}</span><span className="channel-count">{String(index + 1).padStart(2, '0')} / 07</span></div><div className="tuning-actions"><button className="text-button" onClick={() => tune(index - 1)} aria-label="Previous channel"><ArrowLeft size={18}/></button><button className="text-button surprise" onClick={() => tune(channels.findIndex(c => c.id === randomOtherChannel(channel.id)))}><Shuffle size={15}/> Surprise me</button><button className="text-button" onClick={() => tune(index + 1)} aria-label="Next channel"><ArrowRight size={18}/></button></div></div>
        </div>
        <span className="sr-only" role="status">Channel {index + 1} of 7: {channel.name}</span>
      </section>
    </div>
    <div className="end-transmission"><p>Every channel is another part of the story.</p><button className="text-button" onClick={() => tune(0)}>Back to the first channel <ArrowRight size={17}/></button></div>
    <dialog className="world-dialog" ref={dialog} aria-label={`${channel.name} world`} onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === dialog.current) close(); }}>
      <div className="world-dialog-inner" style={{ '--channel-accent': channel.accent }}><button className="close-world" onClick={close} aria-label="Close world"><X size={23}/></button><ChannelContent key={channel.id} channel={channel} navigate={navigate}/></div>
    </dialog>
  </>;
}
