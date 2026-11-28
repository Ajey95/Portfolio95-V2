import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Languages, X } from 'lucide-react';
import { storyPages, bookWindow, turnBook } from '../data/storybook';
import { profile } from '../data/profile';
import '@fontsource/noto-serif-telugu/telugu-400.css';
import '@fontsource/noto-serif-telugu/telugu-600.css';
import './storybook.css';
const art = name => `${import.meta.env.BASE_URL}art/book/${name}.webp`;
function PaperPage({ number, english, side = '' }) {
  const page = storyPages[number];
  return <article className={`folio-page ${side}`} aria-label={`Page ${number + 1}: ${page.label}`}>
    <div className="folio-running"><span>AJEY · MY LITTLE WORLD</span><span>{page.label}</span></div>
    <img className="folio-illustration" src={art(page.id)} alt={`Vintage black-and-white cartoon illustration: ${page.label}`} width="1448" height="1086" draggable="false"/>
    <div className="folio-prose" lang={english ? 'en' : 'te'}><h2>{english ? page.label : page.title}</h2><p>{english ? page.english : page.text}</p></div>
    <p className="folio-caption" lang="te">{page.caption}</p>
    {page.id === 'telugu' && <a className="folio-source" href={profile.source}>Telugu & community work ↗</a>}
    <span className="folio-number">{String(number + 1).padStart(2, '0')}</span>
  </article>;
}
export default function StorybookWorld() {
  const [opened, setOpened] = useState(false), [opening, setOpening] = useState(false);
  const [index, setIndex] = useState(0), [turn, setTurn] = useState(null), [english, setEnglish] = useState(false);
  const [single, setSingle] = useState(() => window.matchMedia?.('(max-width: 700px)').matches ?? false);
  const timer = useRef(null), swipe = useRef(null), reader = useRef(null);
  useEffect(() => { if (opened) reader.current?.focus({ preventScroll: true }); }, [opened]);
  useEffect(() => {
    const mq = window.matchMedia?.('(max-width: 700px)');
    const resize = () => { clearTimeout(timer.current); setTurn(null); setOpening(false); setSingle(mq.matches); };
    mq?.addEventListener('change', resize);
    return () => { clearTimeout(timer.current); mq?.removeEventListener('change', resize); };
  }, []);
  const motionOff = () => document.documentElement.dataset.paused === 'true' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const active = bookWindow(index, single), next = turn ? bookWindow(turn.target, single) : active;
  function finishTurn() { if (turn) { clearTimeout(timer.current); setIndex(turn.target); setTurn(null); } }
  function flip(direction) {
    if (!opened || turn) return;
    const target = turnBook(index, direction, single);
    if (target === active[0]) return;
    if (motionOff()) { setIndex(target); return; }
    setTurn({ direction, target });
    // A timeout also commits the page if motion is paused midway through a turn.
    timer.current = setTimeout(() => { setIndex(target); setTurn(null); }, 850);
  }
  function openBook() {
    if (motionOff()) { setOpened(true); return; }
    setOpening(true);
    timer.current = setTimeout(() => { setOpening(false); setOpened(true); }, 650);
  }
  return <div className="storybook-world physical-library">
    <header className="book-introduction"><span>STORYBOOK REALM / AJEY</span><h1 tabIndex="-1" lang="te">ఒక పుస్తకం. ఎన్నో ఇష్టాలు.</h1><p>A little of me, between the pages. Illustrated in ink. Told in Telugu.</p></header>
    <section ref={reader} className={`book-reader ${single ? 'single-leaf' : ''}`} tabIndex="0" aria-label="Storybook. Use left and right arrow keys to turn pages." onKeyDown={e => { if (!e.altKey && !e.ctrlKey && !e.metaKey && ['ArrowLeft','ArrowRight'].includes(e.key)) { e.preventDefault(); flip(e.key === 'ArrowRight' ? 1 : -1); } }}>
      {!opened ? <div className={`closed-folio ${opening ? 'opening-cover' : ''}`}><button className="cloth-cover" onClick={openBook} disabled={opening} aria-label="Open the book"><img src={`${import.meta.env.BASE_URL}art/worlds/cloth-book.png`} alt="" width="768" height="1024"/><span className="cloth-title"><small>THE AJEY MULTIVERSE</small><BookOpen size={36}/><strong lang="te">నా చిన్న<br/>ప్రపంచం</strong><span lang="te">కథలు · కలలు · ఇష్టాలు</span><em>Open the book <ArrowRight size={17}/></em></span></button></div> : <>
        <div className="folio-toolbar"><button onClick={() => { clearTimeout(timer.current); setTurn(null); setOpened(false); }}><X size={16}/> Close book</button><button aria-pressed={english} onClick={() => setEnglish(!english)}><Languages size={17}/>{english ? 'Read in Telugu' : 'English translation'}</button></div>
        <div className={`physical-book ${turn ? `is-flipping turn-${turn.direction > 0 ? 'next' : 'previous'}` : ''}`} aria-busy={!!turn} onTouchStart={e => { swipe.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }} onTouchEnd={e => { if (!swipe.current) return; const dx=e.changedTouches[0].clientX-swipe.current.x, dy=e.changedTouches[0].clientY-swipe.current.y; swipe.current=null; if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5) flip(dx<0?1:-1); }}>
          <div className="folio-spread" aria-hidden={turn ? true : undefined} inert={turn ? true : undefined}>{single ? <PaperPage number={turn ? next[0] : active[0]} english={english}/> : <><PaperPage number={turn?.direction < 0 ? next[0] : active[0]} english={english} side="left"/><PaperPage number={turn?.direction > 0 ? next[1] : active[1]} english={english} side="right"/></>}</div>
          {turn && <div className="turning-leaf" aria-hidden="true" inert onAnimationEnd={e => { if (e.target === e.currentTarget) finishTurn(); }}><div className="leaf-front"><PaperPage number={single ? (turn.direction>0 ? active[0] : next[0]) : (turn.direction>0 ? active[1] : next[1])} english={english}/></div><div className="leaf-back"><PaperPage number={single ? (turn.direction>0 ? next[0] : active[0]) : (turn.direction>0 ? next[0] : active[0])} english={english}/></div></div>}
          {!single && <span className="folio-spine" aria-hidden="true"/>}
        </div>
        <nav className="folio-controls" aria-label="Book pages"><button aria-label="Previous page" disabled={!!turn || active[0]===0} onClick={() => flip(-1)}><ArrowLeft size={18}/><span lang="te">వెనక్కి</span></button><span role="status">{single ? `Page ${active[0]+1}` : `Pages ${active[0]+1}–${active.at(-1)+1}`} / {storyPages.length}</span><button aria-label="Next page" disabled={!!turn || active.at(-1)===storyPages.length-1} onClick={() => flip(1)}><span lang="te">తర్వాత</span><ArrowRight size={18}/></button></nav>
        <p className="folio-hint">{single ? 'Swipe a page or use the arrows.' : 'Use the arrows below or ← → on your keyboard.'}</p>
      </>}
    </section><p className="book-colophon">Six interests. One keepsake.<br/>Fantasy · Thriller · Adventure · Romance · Old books · Telugu roots</p>
  </div>;
}
