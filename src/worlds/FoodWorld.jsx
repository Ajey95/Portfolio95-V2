import { useState } from 'react';
import { Sun, LampDesk, Coffee, Users, Utensils, Sparkles } from 'lucide-react';
import { WorldHero, Ambient } from './WorldShared';
import Mascot from '../components/Mascot';

export default function FoodWorld() {
  const [atmosphere, setAtmosphere] = useState('morning');
  return <div className={`food-world atmosphere-${atmosphere}`}><WorldHero name="Food Universe" title="Good food. Better company." intro="Food is part of my happiness. The best part is often the company." art="food-room"/>
    <div className="realm-width cafe-space"><Ambient type="steam"/>
      <section className="favourite-menu" aria-label="My favourite food">{[
        ['biryani', '01 / THE SAVOURY FAVOURITE', 'Chicken biryani', 'చికెన్ బిర్యానీ', 'A bowl of happiness. This one belongs on my favourites menu.'],
        ['katli', '02 / SOMETHING SWEET', 'Kaju katli', 'కాజు కట్లీ', 'And for the sweet corner: my favourite cashew sweet.'],
      ].map(([image, label, name, telugu, note]) => <article className="favourite-dish" key={image}><span>{label}</span><img src={`${import.meta.env.BASE_URL}art/book/${image}.webp`} alt={`Watercolour illustration of ${name}`} width="1448" height="1086" loading="lazy"/><h2>{name}</h2><p lang="te">{telugu}</p><p>{note}</p></article>)}</section>
      <div className="cafe-menu-layout"><section className="cafe-menu"><Coffee className="menu-doodle" size={38}/><h2>A seat at the table.</h2><ol>{[
        ['The pause', 'A chance to slow down and be present.', Coffee],
        ['The company', 'Food feels warmer when it is shared.', Users],
        ['The curiosity', 'A little room to explore and enjoy something new.', Utensils],
      ].map(([title, text, Icon], index) => <li key={title}><span>{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div><Icon size={30} strokeWidth={1.3}/></li>)}</ol><div className="chalk-rule"/></section>
        <div className="cafe-side"><aside className="cafe-postcard"><span className="paper-tape" aria-hidden="true"/><p>More moments.<br/>Fewer rankings.</p><Sparkles size={25}/></aside><section className="atmosphere-panel"><h2>Set the table.</h2><p>Choose an atmosphere for this space.</p><div className="atmosphere-switch" aria-label="Café atmosphere"><button aria-pressed={atmosphere === 'morning'} onClick={() => setAtmosphere('morning')}><Sun size={20}/> Morning</button><button aria-pressed={atmosphere === 'evening'} onClick={() => setAtmosphere('evening')}><LampDesk size={20}/> Evening</button></div><p className="atmosphere-description" role="status">{atmosphere === 'morning' ? 'Morning light, warm paper and an unhurried start.' : 'Evening colours, a quiet table and a softer pace.'}</p></section></div>
      </div>
      <section className="snack-note"><Mascot kind="snack"/><div><h2>Small joys belong here, too.</h2><p>Chicken biryani, kaju katli, and a little time with good company. Some favourites need no ranking.</p><span>SNACK PUFF · YOUR LITTLE CAFÉ COMPANION</span></div></section>
    </div>
  </div>;
}
