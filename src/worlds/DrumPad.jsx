import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Drum, Circle, Disc3 } from 'lucide-react';

const pads = [{ name: 'Kick', key: 'a', frequency: 125, icon: Circle }, { name: 'Tom', key: 's', frequency: 230, icon: Drum }, { name: 'Hi-hat', key: 'd', frequency: 1300, icon: Disc3 }];
export default function DrumPad() {
  const [enabled, setEnabled] = useState(false);
  const [hit, setHit] = useState('');
  const [message, setMessage] = useState('Sound is off. The pads still respond visually.');
  const context = useRef(null); const timeout = useRef(null);
  useEffect(() => {
    const hidden = () => { if (document.hidden) { context.current?.suspend(); setEnabled(false); setMessage('Sound is off. The pads still respond visually.'); } };
    document.addEventListener('visibilitychange', hidden);
    return () => { clearTimeout(timeout.current); context.current?.close(); document.removeEventListener('visibilitychange', hidden); };
  }, []);
  async function play(pad) {
    setHit(pad.name); clearTimeout(timeout.current); timeout.current = setTimeout(() => setHit(''), 180);
    if (!enabled) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) throw new Error('Audio unavailable');
      context.current ||= new AudioContext();
      const ctx = context.current; await ctx.resume();
      const oscillator = ctx.createOscillator(); const gain = ctx.createGain();
      oscillator.type = pad.name === 'Hi-hat' ? 'square' : 'sine';
      oscillator.frequency.setValueAtTime(pad.frequency, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(pad.name === 'Hi-hat' ? 400 : 35, ctx.currentTime + .12);
      gain.gain.setValueAtTime(pad.name === 'Hi-hat' ? .025 : .09, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .18);
      oscillator.connect(gain); gain.connect(ctx.destination); oscillator.start(); oscillator.stop(ctx.currentTime + .2);
      oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    } catch { setEnabled(false); setMessage('Audio is unavailable here. You can still use the visual pads.'); }
  }
  function toggleSound() { if (enabled) context.current?.suspend(); setEnabled(!enabled); setMessage(enabled ? 'Sound is off.' : 'Sound is on. Tap a pad to play a short synthesized tone.'); }
  return <section className="rhythm-bench" tabIndex="0" aria-label="Rhythm bench. Keys A, S and D play the pads." onKeyDown={event => { if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return; const pad = pads.find(p => p.key === event.key.toLowerCase()); if (pad) { event.preventDefault(); play(pad); } }}>
    <header><div><span className="terminal-label">BROWSER EXPERIMENT</span><h2>Rhythm bench</h2></div><button className="sound-switch" aria-pressed={enabled} onClick={toggleSound}>{enabled ? <Volume2 size={18}/> : <VolumeX size={18}/>} Sound {enabled ? 'on' : 'off'}</button></header>
    <p>Tap a pad, or focus this bench and use A / S / D.</p>
    <div className="physical-pads">{pads.map(pad => <button key={pad.name} className={`physical-pad ${hit === pad.name ? 'hit' : ''}`} onClick={() => play(pad)} aria-label={`${pad.name} pad`}><pad.icon size={35} strokeWidth={1.5}/><strong>{pad.name}</strong><kbd>{pad.key.toUpperCase()}</kbd></button>)}</div><p className="sound-status" role="status">{message}</p>
  </section>;
}
