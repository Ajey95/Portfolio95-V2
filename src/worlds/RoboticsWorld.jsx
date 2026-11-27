import { Wrench, ChevronDown, Drum, Settings2 } from 'lucide-react';
import { findProject } from '../data/projects';
import { roboticsRoadmap } from '../data/worlds';
import { WorldHero, HardwareDiagram, CaseStudyLink, SourceLink, Ambient } from './WorldShared';
import DrumPad from './DrumPad';
import Mascot from '../components/Mascot';

export default function RoboticsWorld({ navigate }) {
  const p = findProject('trolleymakers');
  return <div className="robotics-world"><WorldHero name="Robotics Garage" title="Ideas, with a physical side." intro="Wires, small machines, and the moment software reaches the physical world." art="robotics-room"/>
    <div className="realm-width garage-workspace"><Ambient type="gears"/>
      <article className="blueprint-sheet"><header><div><span className="blueprint-id">WORKBENCH / 01</span><h2>TrolleyMakers</h2></div><span className="blueprint-status">Hardware prototype</span></header><p>{p.summary}</p><HardwareDiagram/>
        <details className="blueprint-notes"><summary><Wrench size={19}/> Open project notes <ChevronDown size={18}/></summary><div className="blueprint-note-grid"><section><h3>What exists</h3><p>RFID reads over SPI, local item/billing logic, an I²C LCD, buzzer feedback and physical start/checkout controls.</p><h3>Team contribution</h3><p>{p.role}</p></section><section><h3>What is still planned</h3><p>{p.limitations}</p><h3>Design lesson</h3><p>{p.lessons}</p></section></div><div className="realm-actions"><CaseStudyLink project={p} navigate={navigate}/><SourceLink project={p}/></div></details>
      </article>
      <div className="garage-lower"><section className="future-blueprint"><div className="future-heading"><Drum size={28}/><span className="planned-stamp">PLANNED</span></div><p className="blueprint-id">FUTURE BUILD IDEA</p><h2>A robot drummer.</h2><p>A wish for the workbench: explore timing and motion with one actuator and one pad before attempting anything more ambitious.</p><div className="future-sketch" aria-hidden="true"><Mascot kind="gear"/><Drum size={74} strokeWidth={1}/></div><p className="future-note">An aspiration, not a completed robot or a claim of drumming proficiency.</p></section><DrumPad/></div>
      <section className="roadmap"><div className="realm-section-title"><h2>The learning roadmap.</h2><Settings2 size={23}/></div><ol>{roboticsRoadmap.map((step, index) => <li key={step.title}><span className="roadmap-number">0{index + 1}</span><div><span className="roadmap-status">{step.status}</span><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol></section>
    </div>
  </div>;
}
