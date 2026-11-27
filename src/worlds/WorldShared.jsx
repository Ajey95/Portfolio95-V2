import { ArrowRight, ArrowUpRight, Code2, Cpu, FileCheck2, Workflow, Radio, Monitor, Fingerprint, Volume2 } from 'lucide-react';
import { routePath } from '../navigation';

export const artPath = name => `${import.meta.env.BASE_URL}art/worlds/${name}.png`;

export function WorldHero({ name, title, intro, art, children, className = '' }) {
  return <header className={`realm-hero ${className}`}>
    {art && <img className="realm-scene" src={artPath(art)} alt="" width="1536" height="1024" fetchPriority="high"/>}
    <div className="realm-hero-copy"><p className="realm-name">{name}</p><h1 tabIndex="-1">{title}</h1><p className="realm-intro">{intro}</p>{children}</div>
  </header>;
}

export function CaseStudyLink({ project, navigate, children = 'Open case study', className = 'realm-button' }) {
  const route = { mode: 'creative', page: 'project', id: project.id };
  return <a className={className} href={routePath(route)} onClick={event => { if (!event.metaKey && !event.ctrlKey) { event.preventDefault(); navigate(route); } }}>{children}<ArrowUpRight size={17} aria-hidden="true"/></a>;
}

export function ProjectDiagram({ project, compact = false }) {
  const icons = [Monitor, Code2, Workflow, FileCheck2];
  return <ol className={`realm-diagram ${compact ? 'compact-diagram' : ''}`} aria-label={`${project.title} architecture flow`}>
    {project.architecture.map((step, index) => { const Icon = icons[index % icons.length]; return <li key={step}><span className="diagram-node"><Icon size={compact ? 20 : 25} aria-hidden="true"/><span>{step}</span></span>{index < project.architecture.length - 1 && <ArrowRight className="diagram-arrow" aria-hidden="true" size={19}/>}</li>; })}
  </ol>;
}

export function HardwareDiagram() {
  return <figure className="hardware-figure"><div className="hardware-flow">
    <div className="hardware-node"><Radio/><strong>RC522 RFID</strong><small>Item tag input · SPI</small></div><ArrowRight className="hardware-arrow" aria-hidden="true"/>
    <div className="hardware-node controller"><Cpu/><strong>STM32F401</strong><small>Local item & billing logic</small></div><ArrowRight className="hardware-arrow" aria-hidden="true"/>
    <div className="hardware-node"><Monitor/><strong>LCD + buzzer</strong><small>I²C display / feedback</small></div>
    <div className="hardware-input"><ArrowRight className="input-arrow" aria-hidden="true"/><Fingerprint/><strong>Start / Checkout buttons</strong><small>Physical controls → STM32</small></div>
  </div><figcaption>RFID and physical buttons feed the controller. The LCD and buzzer communicate the result. Weight verification is planned.</figcaption></figure>;
}

export function SourceLink({ project }) { return <a className="realm-button secondary" href={project.repository}>GitHub <ArrowUpRight size={17}/></a>; }

export function Ambient({ type }) {
  return <div className={`realm-ambient ambient-${type}`} aria-hidden="true"><i/><i/><i/></div>;
}
