import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, categories } from '../data/projects';
import { routePath } from '../navigation';
import { Sticker } from './ProfessionalArt';

export default function ProjectList({ mode = 'professional', navigate, featured = false, ids, filtering = false }) {
  const [category, setCategory] = useState('All');
  const selected = projects.filter(p => (!featured || p.featured) && (!ids || ids.includes(p.id)) && (category === 'All' || category === p.category));
  return <div>
    {filtering && <div className="filters" aria-label="Filter projects">{categories.map(c => <button key={c} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>)}</div>}
    <div className="project-list">{selected.map((p, i) => {
      const route = { mode, page: 'project', id: p.id };
      return <a className={`project-row ${mode === 'professional' ? 'illustrated-project' : ''}`} key={p.id} href={routePath(route)} onClick={e => { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); navigate(route); } }}>
        {mode === 'professional' && <Sticker kind={p.id}/>}
        <span className="project-number">{String(i + 1).padStart(2, '0')}</span>
        <div><h3>{p.title}</h3><p>{p.summary}</p><span className="mobile-category">{p.category} · {p.status}</span></div>
        <span className="project-category">{p.category}<small>{p.status}</small></span><ArrowUpRight aria-hidden="true" />
      </a>;
    })}</div>
    {filtering && <p className="quiet results" aria-live="polite">{selected.length} {selected.length === 1 ? 'project' : 'projects'} · Source-linked case studies</p>}
  </div>;
}
