import { useState } from 'react';
import { Code2, ShieldCheck, FileCheck2, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { labFocus } from '../data/worlds';
import { WorldHero, ProjectDiagram, CaseStudyLink, SourceLink, Ambient } from './WorldShared';

export default function AILabWorld({ navigate }) {
  const labProjects = projects.filter(p => p.featured);
  const [selected, setSelected] = useState(labProjects[0].id);
  const p = labProjects.find(item => item.id === selected);
  return <div className="lab-world"><WorldHero name="AI Explorer Lab" title="Big questions. Working code." intro="Tools, language, and the evidence behind an answer." art="lab-room-v2"><ul className="lab-principles"><li><Code2/>Typed tools</li><li><ShieldCheck/>Human approval</li><li><FileCheck2/>Reproducible evidence</li></ul></WorldHero>
    <div className="realm-width lab-workspace"><Ambient type="circuits"/>
      <div className="lab-selector" aria-label="Select lab project">{labProjects.map(project => <button key={project.id} aria-pressed={selected === project.id} aria-controls="lab-project" onClick={() => setSelected(project.id)}>{project.title}</button>)}</div>
      <article className="lab-project" id="lab-project"><header className="lab-project-title"><div><span className="terminal-label">PROJECT / {p.id.toUpperCase()}</span><h2>{p.title}</h2></div><span className="project-state">{p.status}</span></header><p className="lab-summary">{p.summary}</p>
        <section className="lab-architecture"><h3>Architecture</h3><ProjectDiagram project={p}/></section>
        <div className="lab-columns"><section><h3>What I built</h3><p>{p.role}</p><ul>{p.implementation.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ul></section><section><h3>Engineering lessons</h3><p>{p.lessons}</p><h4>Scope & evidence</h4><p>{p.limitations}</p><a className="source-note" href={p.source}>Pinned repository notes <ArrowUpRight size={15}/></a></section></div>
        <div className="realm-actions"><CaseStudyLink project={p} navigate={navigate}/><SourceLink project={p}/>{p.demo && <a className="realm-button" href={p.demo}>Watch recorded demo <ArrowUpRight size={16}/></a>}</div>
      </article>
      <section className="focus-section"><div className="realm-section-title"><h2>What I'm exploring.</h2><span>TOOLS IN SERVICE OF IDEAS</span></div><div className="lab-focus">{labFocus.map((focus, index) => <article key={focus.title}><span className="focus-number">0{index + 1}</span><h3>{focus.title}</h3><p>{focus.text}</p>{focus.evidence && <CaseStudyLink project={projects.find(p => p.id === focus.evidence)} navigate={navigate} className="source-note">See the work</CaseStudyLink>}</article>)}</div></section>
    </div>
  </div>;
}
