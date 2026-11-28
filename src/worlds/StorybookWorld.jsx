import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Languages, X } from 'lucide-react';
import { storyPages, bookWindow } from '../data/storybook';
import { profile } from '../data/profile';
import '@fontsource/noto-serif-telugu/telugu-400.css';
import '@fontsource/noto-serif-telugu/telugu-600.css';
import './storybook.css';
import CurlBook from './CurlBook';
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
  const [index, setIndex] = useState(0), [busy, setBusy] = useState(false), [english, setEnglish] = useState(false);
  const [single, setSingle] = useState(() => window.matchMedia?.('(max-width: 700px)').matches ?? false);
  const timer = useRef(null), swipe = useRef(null), reader = useRef(null), book = useRef(null);
  useEffect(() => { if (opened) reader.current?.focus({ preventScroll: true }); }, [opened]);
  useEffect(() => {
    const mq = window.matchMedia?.('(max-width: 700px)');
    const resize = () => { clearTimeout(timer.current); setBusy(false); setOpening(false); setSingle(mq.matches); };
    mq?.addEventListener('change', resize);
    return () => { clearTimeout(timer.current); mq?.removeEventListener('change', resize); };
  }, []);
  const motionOff = () => document.documentElement.dataset.paused === 'true' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const active = bookWindow(index, single);
  function flip(direction) { book.current?.flip(direction); }
  function openBook() {
    if (motionOff()) { setOpened(true); return; }
    setOpening(true);
    timer.current = setTimeout(() => { setOpening(false); setOpened(true); }, 650);
  }
  return <div className="storybook-world physical-library">
    <header className="book-introduction"><span>STORYBOOK REALM / AJEY</span><h1 tabIndex="-1" lang="te">ఒక పుస్తకం. ఎన్నో ఇష్టాలు.</h1><p>A little of me, between the pages. Illustrated in ink. Told in Telugu.</p></header>
    <section ref={reader} className={`book-reader ${single ? 'single-leaf' : ''}`} tabIndex="0" aria-label="Storybook. Use left and right arrow keys to turn pages." onKeyDown={e => { if (!e.altKey && !e.ctrlKey && !e.metaKey && ['ArrowLeft','ArrowRight'].includes(e.key)) { e.preventDefault(); flip(e.key === 'ArrowRight' ? 1 : -1); } }}>
      {!opened ? <div className={`closed-folio ${opening ? 'opening-cover' : ''}`}><button className="cloth-cover" onClick={openBook} disabled={opening} aria-label="Open the book"><img src={`${import.meta.env.BASE_URL}art/book/bala-bharatam-cover.png`} alt="బాలభారతం — illustrated Telugu children’s magazine cover" width="250" height="333" draggable="false"/><span className="cover-open-label">Open the book <ArrowRight size={17}/></span></button></div> : <>
        <div className="folio-toolbar"><button onClick={() => { clearTimeout(timer.current); setBusy(false); setOpened(false); }}><X size={16}/> Close book</button><button aria-pressed={english} onClick={() => setEnglish(!english)}><Languages size={17}/>{english ? 'Read in Telugu' : 'English translation'}</button></div>
        <div className="physical-book" aria-busy={busy} onTouchStart={e => { swipe.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }} onTouchEnd={e => { if (!swipe.current) return; const dx=e.changedTouches[0].clientX-swipe.current.x, dy=e.changedTouches[0].clientY-swipe.current.y; swipe.current=null; if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5) flip(dx<0?1:-1); }}>
          <CurlBook ref={book} index={index} single={single} english={english} onPage={setIndex} onBusy={setBusy}>{storyPages.map((page, number) => <div className="curl-sheet" key={page.id}><PaperPage number={number} english={english}/></div>)}</CurlBook>
          {!single && <span className="folio-spine" aria-hidden="true"/>}
        </div>
        <nav className="folio-controls" aria-label="Book pages"><button aria-label="Previous page" disabled={busy || active[0]===0} onClick={() => flip(-1)}><ArrowLeft size={18}/><span lang="te">వెనక్కి</span></button><span role="status">{single ? `Page ${active[0]+1}` : `Pages ${active[0]+1}–${active.at(-1)+1}`} / {storyPages.length}</span><button aria-label="Next page" disabled={busy || active.at(-1)===storyPages.length-1} onClick={() => flip(1)}><span lang="te">తర్వాత</span><ArrowRight size={18}/></button></nav>
        <p className="folio-hint">Drag a page corner across the book. Let go early to put it back. Or use ← →.</p>
      </>}
    </section><p className="book-colophon">Six interests. One keepsake.<br/>Fantasy · Thriller · Adventure · Romance · Old books · Telugu roots</p>
  </div>;
}
