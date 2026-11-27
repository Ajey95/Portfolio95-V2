import { useState } from 'react';
import { Search, ArrowUpRight, FlaskConical, FileText, X } from 'lucide-react';
import { projects, categories } from '../data/projects';
import { WorldHero, ProjectDiagram, CaseStudyLink, SourceLink } from './WorldShared';

function ProjectFile({ project, navigate, index }) {
  return <article className="project-file"><div className="project-file-top"><span className="file-number">{String(index + 1).padStart(2, '0')}</span><span className="file-category">{project.category}</span><span className="file-status">{project.status}</span></div><ProjectDiagram project={project} compact/><h2>{project.title}</h2><p className="file-problem">{project.problem.split(/(?<=\.)\s+/)[0]}</p><ul className="file-stack" aria-label="Technology stack">{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul><div className="file-actions"><CaseStudyLink project={project} navigate={navigate}>Case study</CaseStudyLink><SourceLink project={project}/>{project.demo && <a className="recording-link" href={project.demo}>Recorded demo <ArrowUpRight size={15}/></a>}</div></article>;
}
export default function ProjectsWorld({ navigate }) {
  const [category, setCategory] = useState('All'); const [query, setQuery] = useState('');
  const filtered = projects.filter(p => (category === 'All' || category === p.category) && `${p.title} ${p.summary} ${p.category} ${p.stack.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
  const built = filtered.filter(p => p.status !== 'Planned'); const planned = filtered.filter(p => p.status === 'Planned');
  return <div className="projects-world"><WorldHero name="Projects HQ" title="The work. The reasoning. The source." intro="A shared archive of things built, tested, and still being imagined." art="archive-room"/>
    <div className="realm-width archive-workspace"><div className="archive-tools"><div className="realm-filters" aria-label="Filter projects">{categories.map(c => <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</div><label className="project-search"><Search size={18}/><span className="sr-only">Search projects</span><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search projects or tools…"/>{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={16}/></button>}</label></div>
      <p className="archive-results" role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'} · Shared facts, source-linked details.</p>
      <div className="archive-files">{built.map((p, i) => <ProjectFile key={p.id} project={p} index={i} navigate={navigate}/>)}</div>
      {planned.map(p => <article className="planned-file" key={p.id}><span className="planned-stamp">PLANNED</span><div><h2>{p.title}</h2><p>{p.summary}</p><small>Documentation-first proposal. No implemented runtime or measured results.</small><p className="planned-category">{p.category} · Planning areas</p><ul className="file-stack" aria-label="Proposed technology areas">{p.stack.map(tech => <li key={tech}>{tech}</li>)}</ul></div><div className="realm-actions"><CaseStudyLink project={p} navigate={navigate}>View proposal</CaseStudyLink><SourceLink project={p}/></div></article>)}
      {filtered.length === 0 && <div className="archive-empty"><Search size={34}/><h2>No projects match that search.</h2><p>Try a tool such as TypeScript, Python or STM32.</p><button className="realm-button" onClick={() => { setQuery(''); setCategory('All'); }}>Reset filters</button></div>}
      <aside className="archive-legend"><div><FlaskConical size={24}/><h3>Prototype</h3><p>A working exploration within its documented limits. It is not automatically a production service.</p></div><div><FileText size={24}/><h3>Planned</h3><p>A documented idea or proposal. It is kept separate from implemented work.</p></div></aside>
    </div>
  </div>;
}
