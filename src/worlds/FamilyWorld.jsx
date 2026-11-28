import { useEffect, useRef, useState } from 'react';
import { Heart, BookOpen, HandHeart, Wrench, PawPrint, ArrowUpRight, ChevronDown } from 'lucide-react';
import { personalValues } from '../data/worlds';
import { profile } from '../data/profile';
import { WorldHero } from './WorldShared';
import Mascot from '../components/Mascot';

const icons = [Heart, BookOpen, HandHeart, Wrench];
export default function FamilyWorld() {
  const [greeting, setGreeting] = useState(false); const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const greet = () => { clearTimeout(timer.current); setGreeting(true); timer.current = setTimeout(() => setGreeting(false), 2500); };
  return <div className="family-world"><WorldHero name="Family & Dogs Realm" title="The things that keep me grounded." intro="Family, kindness, and Dolly — my golden-brown dog. The important stuff." art="family-room"/>
    <div className="realm-width family-garden"><section className="values-section"><h2>My values path.</h2><ol className="values-path">{personalValues.map((value, index) => { const Icon = icons[index]; return <li key={value.title}><Icon size={45} strokeWidth={1.35}/><h3>{value.title}</h3><p>{value.text}</p></li>; })}</ol></section>
      <section className="family-notebook"><div className="family-letter"><PawPrint size={29}/><h2>Meet Dolly.<br/>A little golden joy.</h2><p>Time with family. Kindness to animals. Helping someone understand something difficult. The small things matter, too.</p><p>Dolly is my favourite dog: a golden-brown retriever. The artwork is an illustration of that warm little corner of my world.</p></div><div className="family-community"><details><summary>Community work <ChevronDown size={18}/></summary><h3>Charaibeti Â· Content design</h3><p className="community-date">Marchâ€“June 2025 Â· Public profile record</p><p>Translated complex SOPs for special-needs education into a visual handbook. A practical way to make information easier to use.</p><a href={profile.source}>Read the public profile <ArrowUpRight size={16}/></a></details><div className={`paw-greeting ${greeting ? 'is-greeting' : ''}`}><Mascot kind="paw"/><button className="realm-button" onClick={greet}><PawPrint size={18}/> Say hello to Dolly</button><span role="status">{greeting ? 'Dolly sends a little tail wag your way.' : 'A gentle hello. No sound, just a little company.'}</span></div></div></section>
    </div>
  </div>;
}
