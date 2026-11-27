import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { findProject, checkedOn } from '../data/projects';

export default function ProjectDetail({ id, mode, navigate }) {
  const p = findProject(id);
  return <article className="detail page-width">
    <button className="text-button back" onClick={() => navigate({ mode, page: 'projects', ...(mode === 'creative' ? { read: true } : {}) })}><ArrowLeft size={17}/> All projects</button>
    <header className="detail-title"><span className="quiet">{p.category} <span className="dot">/</span> {p.status}</span><h1 tabIndex="-1">{p.title}</h1><p>{p.summary}</p>
      <div className="actions"><a className="button primary" href={p.repository}>Source code <ArrowUpRight size={18}/></a><a className="button" href={p.source}>Read the README <ArrowUpRight size={18}/></a>{p.demo && <a className="text-button" href={p.demo}>Recorded walkthrough <ArrowUpRight size={18}/></a>}</div>
    </header>
    <div className="detail-grid"><div>
      <section><h2>The problem</h2><p>{p.problem}</p></section>
      <section><h2>Goal & intended users</h2><p>{p.goal}</p><p><strong>For whom</strong><br/>{p.users}</p></section>
      <section><h2>{p.status === 'Planned' ? 'Proposed architecture' : 'How it fits together'}</h2><ol className="architecture">{p.architecture.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span><strong>{step}</strong>{i < p.architecture.length - 1 && <ArrowRight className="flow-arrow" size={17} aria-hidden="true"/>}</li>)}</ol></section>
      <section><h2>{p.status === 'Planned' ? 'The proposal' : 'Implementation notes'}</h2><ol className="implementation">{p.implementation.map(([title, body], i) => <li key={title}><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol></section>
      <section><h2>Challenges & trade-offs</h2>{p.tradeoffs.map(([title, text]) => <div className="tradeoff" key={title}><h3>{title}</h3><p>{text}</p></div>)}</section>
      <section><h2>Engineering lessons</h2><p>{p.lessons}</p><p className="quiet small">A reading of the documented design, rather than an invented personal retrospective.</p></section>
    </div><aside className="project-aside">
      <section><h3>My contribution</h3><p>{p.role}</p></section><section><h3>{p.status === 'Planned' ? 'Planning areas' : 'Stack'}</h3><ul className="stack-list">{p.stack.map(s => <li key={s}>{s}</li>)}</ul></section>
      <section><h3>Scope & limitations</h3><p>{p.limitations}</p></section><section><h3>Evidence</h3><p>Public repository documentation. Checked {checkedOn}.</p><a href={p.source}>View pinned source <ArrowUpRight size={15}/></a><code>{p.revision.slice(0, 7)}</code></section>
    </aside></div>
    <section className="evaluation"><h2>Evaluation & next steps</h2><div><p>{p.evaluation}</p><p><strong>Next direction</strong><br/>{p.next}</p></div></section>
    <button className="text-button back" onClick={() => navigate({ mode, page: 'projects', ...(mode === 'creative' ? { read: true } : {}) })}><ArrowLeft size={17}/> Back to the work</button>
  </article>;
}
