import { useEffect, useRef, useState } from 'react';
import { Power, Pause, Play, ChevronLeft, ChevronRight, X, SlidersHorizontal, LogOut, Volume2, VolumeX, Info } from 'lucide-react';
import { channels } from '../data/channels';
import ChannelContent from '../components/ChannelContent';
import InhabitedWorld from '../worlds/InhabitedWorld';
import ToonLounge from '../worlds/ToonLounge';
import RunningProjector from '../components/RunningProjector';
import { useMotionAllowed } from '../components/ToonMedia';
import useFilmChange from '../components/useFilmChange';
import useProjectorSound from '../components/useProjectorSound';
import './film-change.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/kalam/latin-400.css';
import '@fontsource/kalam/latin-700.css';
import '../worlds/worlds.css';
import './projector.css';
import '../worlds/inhabited.css';
import './cinema.css';

const labels = ['Storybook', 'Toons', 'AI Lab', 'Robotics', 'Food', 'Family', 'Projects'];

function Remote({ index, on, open, setOpen, tune, power, paused, setPaused, exit, sound }) {
  const toggle = useRef(null), first = useRef(null);
  useEffect(() => { if (open) first.current?.focus({ preventScroll: true }); }, [open]);
  function close() { setOpen(false); toggle.current?.focus({ preventScroll: true }); }
  return <aside className={`remote-dock ${open ? 'remote-open' : ''}`} aria-label="Projector remote">
    {open && <div className="physical-remote" id="projector-remote" onKeyDown={event => { if(event.key==='Escape'){event.stopPropagation();close();} }}>
      <div className="remote-top"><button ref={first} className="remote-power" onClick={power} aria-label={on ? 'Turn projector off' : 'Turn projector on'}><Power size={19}/></button><button className="remote-hide" onClick={close} aria-label="Put remote away"><X size={18}/></button></div>
      <output className="remote-lcd" aria-live="polite"><span>{on ? String(index+1).padStart(2,'0') : '—'}</span><strong>{on ? labels[index] : 'STANDBY'}</strong><i className={on ? 'lit' : ''}/></output>
      <nav className="remote-keypad" aria-label="Projector channels">{channels.map((channel,i)=><button key={channel.id} aria-label={`Channel ${i+1}: ${channel.name}`} aria-pressed={on && index===i} onClick={()=>tune(i)}><b>{i+1}</b><small>{labels[i]}</small></button>)}</nav>
      <div className="remote-transport"><button aria-label="Previous channel" onClick={()=>tune(index-1)}><ChevronLeft size={21}/></button><button aria-label={paused?'Resume motion':'Pause motion'} aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?<Play size={17}/>:<Pause size={17}/>}</button><button aria-label="Next channel" onClick={()=>tune(index+1)}><ChevronRight size={21}/></button></div>
      <div className="remote-sound"><button onClick={sound.toggle} aria-label={sound.muted?'Unmute projector sound':'Mute projector sound'} aria-pressed={!sound.muted}>{sound.muted?<VolumeX size={16}/>:<Volume2 size={16}/>}<span>PROJECTOR</span></button><a href={`${import.meta.env.BASE_URL}audio/CREDITS.txt`} target="_blank" rel="noreferrer" aria-label="Projector recording credits" title="Recording credits"><Info size={13}/></a></div>
      <button className="remote-exit" onClick={exit}><LogOut size={13}/> Professional</button><div className="remote-grip" aria-hidden="true"/>
    </div>}
    <button ref={toggle} className="remote-toggle" aria-expanded={open} aria-controls={open?'projector-remote':undefined} aria-label={open?'Put remote away':'Open channel remote'} onClick={()=>setOpen(!open)}><SlidersHorizontal size={19}/><span>{on?String(index+1).padStart(2,'0'):'REMOTE'}</span></button>
  </aside>;
}

export default function Projector({ route, navigate, paused, setPaused }) {
  const isDetail = route.page === 'project';
  const index = Math.max(0, channels.findIndex(c=>c.id===(isDetail?'projects':route.page)));
  const channel = channels[index], on = Boolean(route.read || isDetail);
  const [remote, setRemote] = useState(!on);
  const motion = useMotionAllowed();
  const projection = useFilmChange(route, motion && !paused);
  const tuning = projection.phase !== 'idle';
  const shownDetail = projection.route.page === 'project';
  const shownChannel = channels[Math.max(0, channels.findIndex(c=>c.id===(shownDetail?'projects':projection.route.page)))];
  const sound = useProjectorSound({on, paused, changing:tuning});
  const screen=useRef(null);
  function tune(next) {
    sound.activate();
    setRemote(false);
    navigate({ mode:'creative', page:channels[(next+channels.length)%channels.length].id, read:true });
  }
  function power() {
    if (!on) sound.activate();
    setRemote(on);
    navigate({mode:'creative',page:channel.id,read:!on});
  }
  useEffect(()=>{
    const key=event=>{
      if(event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.target?.closest?.('input,textarea,select,[contenteditable=true]'))return;
      if(/^[1-7]$/.test(event.key)){event.preventDefault();tune(Number(event.key)-1);}
      if(event.key==='Escape')setRemote(value=>!value);
    };
    window.addEventListener('keydown',key);
    return ()=>window.removeEventListener('keydown',key);
  });
  const exit=()=>navigate({mode:'professional',page:isDetail?'project':'overview',...(isDetail?{id:route.id}:{})});
  return <div className={`projector-shell ${on?'projector-on':'projector-idle'}`} data-channel={channel.id} data-film-phase={projection.phase} onClickCapture={()=>{if(on)sound.activate();}}>
    <audio ref={sound.audio} className="projector-audio" src={`${import.meta.env.BASE_URL}audio/projector-loop.mp3`} preload="none" loop aria-hidden="true"/>
    <a className="projection-exit" href="#/professional/overview" onClick={event=>{if(!event.metaKey&&!event.ctrlKey){event.preventDefault();exit();}}} aria-label="Return to Professional mode" title="Professional mode"><LogOut size={19}/></a>
    {!on ? <div className="projection-standby"><div className="projector-beam" aria-hidden="true"/><RunningProjector className="projector-machine"/><button className="projection-start" onClick={()=>tune(index)} aria-label="Turn projector on"><Power size={37}/></button></div> : <><div className="cinema-apparatus" aria-hidden="true"><div className="cinema-beam"/><RunningProjector className="cinema-projector" running={!paused}/></div><div ref={screen} className={`projection-screen world-page world-${shownChannel.id}`} key={`${shownChannel.id}-${projection.route.id||''}`} inert={tuning} aria-busy={tuning}>
      <h1 className="sr-only">{shownChannel.name}</h1>
      {shownDetail || !['storybook','toonverse'].includes(shownChannel.id) ? <InhabitedWorld id={shownChannel.id} projectId={shownDetail?projection.route.id:undefined}/> : shownChannel.id==='toonverse' ? <ToonLounge/> : <div className={`direct-world direct-${shownChannel.id}`}><ChannelContent channel={shownChannel} navigate={navigate}/></div>}
      <div className="projection-optics" aria-hidden="true"><div className="projection-grain"/></div>
    </div>{tuning && <div className="film-change" key={projection.take} aria-hidden="true"><div className="film-leader"><i className="film-frame"/><i className="film-frame"/><i className="film-frame"/></div><div className="film-gate"/><div className="film-scratches"/></div>}</>}
    <span className="sr-only" role="status">{on?`Channel ${index+1}: ${channel.name}`:'Projector standby'}</span>
    <Remote index={index} on={on} open={remote} setOpen={setRemote} tune={tune} power={power} paused={paused} setPaused={setPaused} exit={exit} sound={sound}/>
  </div>;
}
