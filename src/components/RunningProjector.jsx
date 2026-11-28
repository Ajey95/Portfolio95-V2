import { useMotionAllowed } from './ToonMedia';
import './running-projector.css';

export default function RunningProjector({ className = '', running = false }) {
  const motion = useMotionAllowed();
  const art = `${import.meta.env.BASE_URL}art/projector/`;
  return <div className={`running-projector ${className}`} data-running={running && motion} aria-hidden="true">
    <div className="projector-mechanism">
      <img className="projector-body" src={`${art}projector-body.png`} alt=""/>
      <svg className="projector-film" viewBox="0 0 1280 1184" fill="none">
        <path className="film-edge" d="M455 492 L410 638 Q389 683 434 730 L450 815 L266 922"/>
        <path className="film-perforations" d="M455 492 L410 638 Q389 683 434 730 L450 815 L266 922"/>
        <path className="film-track" d="M455 492 L410 638 Q389 683 434 730 L450 815 L266 922"/>
      </svg>
      {/* Rotate the circular asset inside a fixed perspective plane, not the whole machine. */}
      <div className="projector-reel-plane supply-reel"><img className="projector-rotor" src={`${art}projector-reel.png`} alt=""/></div>
      <div className="projector-reel-plane takeup-reel"><img className="projector-rotor" src={`${art}projector-reel.png`} alt=""/></div>
      <i className="projector-axle supply-axle"/><i className="projector-axle takeup-axle"/>
      <i className="projector-lens-glow"/>
    </div>
  </div>;
}
