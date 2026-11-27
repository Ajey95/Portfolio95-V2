import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles, KeyRound, Compass, Heart, BookOpen, Feather } from 'lucide-react';
import { readingChapters } from '../data/worlds';
import { profile } from '../data/profile';
import { WorldHero, Ambient, artPath } from './WorldShared';

const chapterIcons = { sparkles: Sparkles, key: KeyRound, compass: Compass, heart: Heart, book: BookOpen, feather: Feather };
export default function StorybookWorld() {
  const [page, setPage] = useState(0);
  const chapter = readingChapters[page];
  const Icon = chapterIcons[chapter.symbol];
  return <div className="storybook-world">
    <WorldHero name="Storybook Realm" title="Some worlds start with a page." intro="Fantasy, thrillers, adventure, romance—and the comfort of old books. Telugu is part of the way I see the world." art="storybook-room-v2"/>
    <div className="realm-width reading-room"><Ambient type="dust"/>
      <div className="shelf-heading"><span>Pick a book. Find a little of me.</span><small>Six chapters of curiosity</small></div>
      <div className="book-shelf" aria-label="Reading interests">{readingChapters.map((book, index) => {
        const BookIcon = chapterIcons[book.symbol];
        return <button key={book.id} className="genre-book" aria-pressed={page === index} aria-controls="reading-spread" onClick={() => setPage(index)} style={{ '--book-color': book.color }}><img src={artPath('cloth-book')} alt="" width="768" height="1024"/><span className="book-cover-copy"><BookIcon size={28}/><strong>{book.name}</strong><small>CHAPTER {String(index + 1).padStart(2, '0')}</small></span></button>;
      })}</div>
      <section className="reading-spread" id="reading-spread" aria-label="Open reading book">
        <img className="open-book-art" src={artPath('open-book')} alt="" width="1536" height="768" loading="lazy"/>
        <div className="book-pages" key={chapter.id}><div className="book-left"><span className="chapter-marker">CHAPTER {String(page + 1).padStart(2, '0')}</span><h2>{chapter.name}</h2><div className="chapter-ornament"><span/><Icon size={82} strokeWidth={1}/><span/></div><p className="chapter-footnote">An interest, an atmosphere,<br/>a door into a story.</p></div><div className="book-right"><h3>{chapter.title}</h3><p>{chapter.text}</p><p className="book-note">{chapter.note}</p>{chapter.id === 'telugu' && <a className="ink-link" href={profile.source}>Telugu & community work <ArrowUpRight size={15}/></a>}</div></div>
        <nav className="page-controls" aria-label="Book pages"><button disabled={page === 0} onClick={() => setPage(page - 1)}><ArrowLeft size={17}/> Previous page</button><span role="status">Page {page + 1} / {readingChapters.length}</span><button disabled={page === readingChapters.length - 1} onClick={() => setPage(page + 1)}>Next page <ArrowRight size={17}/></button></nav>
      </section>
      <aside className="reading-postscript"><Feather size={24}/><div><h2>Stories. Telugu roots. A curious mind.</h2><p>I like that stories and technology both begin with a question. One invites us to imagine; the other gives us a way to try.</p></div></aside>
    </div>
  </div>;
}
