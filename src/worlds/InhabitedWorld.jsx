import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Cpu, Drum, FolderOpen, Heart, Lightbulb, Monitor, PawPrint, Search, Wrench } from 'lucide-react';
import { projects } from '../data/projects';
import { labFocus, personalValues, roboticsRoadmap } from '../data/worlds';
import { profile } from '../data/profile';
import { HardwareDiagram } from './WorldShared';
import DrumPad from './DrumPad';

const rooms = { 'ai-lab':'lab-room-v2', robotics:'robotics-room', food:'food-room', family:'family-room', projects:'archive-room' };
const asset = file => `${import.meta.env.BASE_URL}art/${file}`;

// Each leaf is factual project content, presented on the world's own surface.
export function projectLeaves(project) {
  return [
    ['Overview',project.summary], ['The problem',project.problem], ['Goal & intended users',`${project.goal} ${project.users}`],
    ['My contribution',project.role], ['Architecture',project.architecture],
    ...project.implementation, ...project.tradeoffs, ['Engineering lessons',project.lessons],
    ['Stack',project.stack.join(' · ')], ['Scope & limitations',project.limitations],
    ['Evaluation',project.evaluation], ['Next direction',project.next],
  ];
}

function ProjectWriting({ project, paper=false }) {
  const [leaf,setLeaf]=useState(0);
  const pages=projectLeaves(project), [title,body]=pages[leaf];
  return <article className={`object-writing ${paper?'file-writing':'hologram-writing'}`} aria-label={`${project.title} notes`}>
    <span className="writing-status">{project.status}</span><h2>{project.title}</h2>
    <div className="writing-leaf" key={leaf}><h3>{title}</h3>{Array.isArray(body)?<ol className="etched-flow">{body.map(step=><li key={step}>{step}</li>)}</ol>:<p>{body}</p>}</div>
    <nav className="leaf-nav" aria-label="Project note pages"><button aria-label="Previous note" disabled={leaf===0} onClick={()=>setLeaf(leaf-1)}><ArrowLeft size={18}/></button><span role="status">{leaf+1} / {pages.length}</span><button aria-label="Next note" disabled={leaf===pages.length-1} onClick={()=>setLeaf(leaf+1)}><ArrowRight size={18}/></button></nav>
    <div className="written-links"><a href={project.repository}>Source <ArrowUpRight size={14}/></a><a href={project.source}>Evidence <ArrowUpRight size={14}/></a>{project.demo&&<a href={project.demo}>Recorded demo <ArrowUpRight size={14}/></a>}</div>
  </article>;
}

function Prop({ name, icon:Icon, position, active, onClick }) {
  return <button className={`room-prop prop-${position}`} aria-label={name} aria-pressed={active} onClick={onClick}><span className="prop-beacon"><Icon size={22}/></span><span className="prop-caption">{name}</span></button>;
}

function Laboratory() {
  const [object,setObject]=useState('console'),[selected,setSelected]=useState(projects.find(p=>p.featured).id),[note,setNote]=useState(0);
  const project=projects.find(p=>p.id===selected);
  return <>
    <div className="room-props" aria-label="AI Lab objects"><Prop name="Console" icon={Monitor} position="monitor" active={object==='console'} onClick={()=>setObject('console')}/><Prop name="Research books" icon={BookOpen} position="books" active={object==='books'} onClick={()=>setObject('books')}/></div>
    <div className="world-inscription hologram" aria-live="polite">
      {object==='console'?<><nav className="etched-selector" aria-label="Lab projects">{projects.filter(p=>p.featured).map(p=><button key={p.id} aria-pressed={selected===p.id} onClick={()=>setSelected(p.id)}>{p.title}</button>)}</nav><ProjectWriting key={selected} project={project}/><div className="hologram-ray" aria-hidden="true"/></>:<article className="research-writing"><BookOpen size={30}/><h2>{labFocus[note].title}</h2><p>{labFocus[note].text}</p><button className="written-action" onClick={()=>setNote((note+1)%labFocus.length)}>Next research note <ArrowRight size={18}/></button></article>}
    </div>
  </>;
}

function Garage() {
  const [object,setObject]=useState('bench'),[note,setNote]=useState(0);
  const p=projects.find(p=>p.id==='trolleymakers');
  const notes=[['TrolleyMakers',p.summary],['My contribution',p.role],['Scope & limitations',p.limitations],...roboticsRoadmap.map(step=>[`${step.title} · ${step.status}`,step.text])];
  return <>
    <div className="room-props" aria-label="Robotics objects"><Prop name="Workbench" icon={Wrench} position="workbench" active={object==='bench'} onClick={()=>setObject('bench')}/><Prop name="Drum pads" icon={Drum} position="drums" active={object==='drums'} onClick={()=>setObject('drums')}/></div>
    <div className={`world-inscription garage-inscription ${object==='drums'?'playing-drums':''}`}>
      {object==='bench'?<article className="chalk-blueprint"><Cpu size={30}/><h2>{notes[note][0]}</h2><p>{notes[note][1]}</p>{note===0&&<HardwareDiagram/>}<button className="written-action" onClick={()=>setNote((note+1)%notes.length)}>Turn blueprint <ArrowRight size={18}/></button><a className="written-action" href={p.source}>Source notes <ArrowUpRight size={16}/></a></article>:<DrumPad/>}
    </div>
  </>;
}

function Cafe({ setAtmosphere }) {
  const [dish,setDish]=useState('biryani'),[evening,setEvening]=useState(false);
  return <>
    <div className="room-props" aria-label="Food objects"><Prop name={evening?'Switch to morning light':'Switch to evening light'} icon={Lightbulb} position="lamp" active={evening} onClick={()=>{setEvening(!evening);setAtmosphere(!evening);}}/></div>
    <div className="world-inscription cafe-writing" aria-live="polite"><h2>{dish==='biryani'?'Chicken biryani':'Kaju katli'}</h2><p lang="te">{dish==='biryani'?'చికెన్ బిర్యానీ':'కాజు కట్లీ'}</p><p>{dish==='biryani'?'A bowl of happiness. My savoury favourite.':'A little cashew sweetness. My favourite sweet.'}</p></div>
    <div className="serving-table" aria-hidden="true"/>
    <div className="served-dishes" aria-label="My favourite food">{[['biryani','Chicken biryani'],['katli','Kaju katli']].map(([id,name])=><button className={`served-dish dish-${id}`} key={id} aria-label={name} aria-pressed={dish===id} onClick={()=>setDish(id)}><img src={asset(`book/${id}.webp`)} alt="" draggable="false"/><span>{name}</span></button>)}</div>
  </>;
}

function Home() {
  const [object,setObject]=useState('dolly'),[value,setValue]=useState(0),[greeting,setGreeting]=useState(0);
  return <>
    <div className="room-props" aria-label="Family objects"><Prop name="Say hello to Dolly" icon={PawPrint} position="dolly" active={object==='dolly'} onClick={()=>{setObject('dolly');setGreeting(greeting+1);}}/><Prop name="Values on the wall" icon={Heart} position="portrait" active={object==='values'} onClick={()=>{setObject('values');setValue((value+1)%personalValues.length);}}/><Prop name="Community doorstep" icon={BookOpen} position="door" active={object==='community'} onClick={()=>setObject('community')}/></div>
    {greeting>0&&object==='dolly'&&<div className="dolly-hearts" key={greeting} aria-hidden="true"><Heart/><Heart/><Heart/></div>}
    <div className="world-inscription home-writing" aria-live="polite">{object==='dolly'?<><h2>Dolly.</h2><p>A little golden joy.</p><p>My favourite dog — a golden-brown retriever.</p><span className="handwritten-greeting" role="status">{greeting?'A little love, right back to you.':'Family. Kindness. A place to come home to.'}</span></>:object==='values'?<><Heart size={30}/><h2>{personalValues[value].title}</h2><p>{personalValues[value].text}</p><button className="written-action" onClick={()=>setValue((value+1)%personalValues.length)}>Another little reminder <ArrowRight size={18}/></button></>:<><h2>Making things easier.</h2><p>Charaibeti · Content design</p><p>Translated complex SOPs for special-needs education into a visual handbook.</p><p>March–June 2025 · Public profile record</p><a className="written-action" href={profile.source}>Read the public profile <ArrowUpRight size={16}/></a></>}</div>
  </>;
}

function Archive({ projectId }) {
  const [selected,setSelected]=useState(projectId||null),[query,setQuery]=useState('');
  const project=projects.find(p=>p.id===selected);
  const filtered=projects.filter(p=>`${p.title} ${p.category} ${p.stack.join(' ')}`.toLowerCase().includes(query.toLowerCase()));
  return <>
    <div className="world-inscription archive-inscription">
      {project?<><button className="written-action file-return" onClick={()=>setSelected(null)}><ArrowLeft size={17}/> Return file to desk</button><ProjectWriting key={selected} project={project} paper/></>:<><label className="archive-pencil-search"><Search size={18}/><span className="sr-only">Search projects</span><input type="search" placeholder="Find a file…" value={query} onChange={event=>setQuery(event.target.value)}/></label><div className="desk-files" aria-label="Project files">{filtered.map((p,i)=><button key={p.id} className="desk-file" style={{'--file-tilt':`${(i%3-1)*4}deg`}} onClick={()=>setSelected(p.id)} aria-label={`Open ${p.title} file`}><FolderOpen size={28}/><strong>{p.title}</strong><small>{p.status}</small></button>)}</div>{filtered.length===0&&<p role="status">No matching files. <button className="written-action" onClick={()=>setQuery('')}>Clear search</button></p>}</>}
    </div>
  </>;
}

export default function InhabitedWorld({ id, projectId }) {
  const [evening,setEvening]=useState(false);
  const art=rooms[id], scene=useRef(null);
  useEffect(()=>{scene.current?.focus({preventScroll:true});},[id]);
  return <div className={`inhabited-world inhabited-${id} ${evening?'room-evening':''}`} ref={scene} tabIndex="-1">
    <img className="room-art" src={asset(`worlds/${art}.png`)} alt="" fetchPriority="high"/>
    {id==='ai-lab'?<Laboratory/>:id==='robotics'?<Garage/>:id==='food'?<Cafe setAtmosphere={setEvening}/>:id==='family'?<Home/>:<Archive projectId={projectId}/>}
  </div>;
}
