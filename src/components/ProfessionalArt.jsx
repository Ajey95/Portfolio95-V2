import { BrainCircuit, Code2, Cpu, DraftingCompass, Network, Waypoints, AudioLines, ShoppingCart, Sprout, Send, BookOpen, Tv } from 'lucide-react';

const symbols = { research: BrainCircuit, code: Code2, embedded: Cpu, craft: DraftingCompass, immunograph: Waypoints, drawarch: Network, maatla: AudioLines, trolleymakers: ShoppingCart, biogym: Sprout, contact: Send, about: BookOpen, multiverse: Tv };

export function Sticker({ kind = 'code', className = '' }) {
  const Icon = symbols[kind] || Code2;
  return <span className={`pro-sticker sticker-${kind} ${className}`} aria-hidden="true"><Icon strokeWidth={1.5}/></span>;
}

export function DeskIllustration() {
  return <div className="desk-illustration" aria-hidden="true">
    <div className="desk-paper"/>
    <img src={`${import.meta.env.BASE_URL}art/professional/engineers-desk.png`} alt="" width="1440" height="1080" fetchPriority="high"/>
    <Sticker kind="code"/>
    <span className="desk-note">always curious</span>
  </div>;
}
