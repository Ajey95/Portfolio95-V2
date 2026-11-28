import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { profile } from '../data/profile';
import ProjectList from '../components/ProjectList';
import { DeskIllustration, Sticker } from '../components/ProfessionalArt';
import '../professional.css';

export function Contact() {
  return <section className="contact-section" id="contact"><div><Sticker kind="contact"/><p className="quiet">Have something in mind?</p><h2>Let's make<br/><em>something useful.</em></h2></div><div className="contact-links"><a href={`mailto:${profile.email}`}>Say hello <ArrowUpRight/></a><a href={profile.github}>GitHub <ArrowUpRight/></a><a href={profile.linkedin}>LinkedIn <ArrowUpRight/></a><a href={profile.huggingface}>Hugging Face <ArrowUpRight/></a></div></section>;
}

export function About() {
  return <><div className="about-composition"><section className="about-intro"><h2>A little about me.</h2><p>I'm an aspiring AI/ML and software engineer, drawn to the space between a curious question and a working system. I care about clear evidence, useful tools, and making technology accessible in more languages.</p><p>Outside the code: stories, Telugu, cartoons, food, family and dogs. You'll find that side of me in the Multiverse.</p></section><aside className="personal-note"><Sticker kind="about"/><p>Stories. Telugu roots.<br/>A curious mind.</p><span>Outside the code</span></aside></div>
    <section className="section-block"><div className="section-heading"><h2>Experience & community</h2><a href={profile.source}>Public profile <ArrowUpRight size={16}/></a></div><div className="timeline">{profile.experience.map(([date, title, text]) => <div key={title}><span>{date}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div><p className="quiet small">Activities are self-reported in the public GitHub profile. Dates here describe the published record, not a verification of ongoing appointments.</p></section>
    <section className="education section-block"><div><h2>Education</h2>{profile.education.map(([title, school]) => <div key={title}><h3>{title}</h3><p>{school}</p></div>)}<p className="quiet small">Programmes listed in the public profile; graduation status is not asserted.</p></div><div><h2>Learning & credentials</h2><p>The strongest evidence here is the work itself: repositories, implementation notes and clearly stated limitations.</p><p>A current certificate collection wasn't available in the repositories reviewed. No unverified credential badges are displayed.</p><a className="text-button" href={profile.source}>Read the public profile <ArrowUpRight size={17}/></a></div></section>
    <section className="resume-section"><div><h2>The portable version.</h2><p>A concise, source-linked profile generated from the public repositories. Updated 28 November 2026.</p></div><a className="button primary" href={`${import.meta.env.BASE_URL}ajey-profile.pdf`} download>Download profile PDF <Download size={18}/></a></section>
  </>;
}

export default function Professional({ page, navigate }) {
  return <div className="page-width professional-content">
    {page === 'overview' && <><section className="hero"><div><h1 tabIndex="-1">Curious by nature.<br/><em>Engineer by practice.</em></h1><p>{profile.description}</p><div className="actions"><button className="button primary" onClick={() => navigate({ mode: 'professional', page: 'projects' })}>Explore my work <ArrowRight size={18}/></button><button className="button" onClick={() => navigate({ mode: 'professional', page: 'contact' })}>Get in touch <ArrowUpRight size={18}/></button></div></div><DeskIllustration/></section>
      <section className="section-block"><div className="section-heading"><h2>Selected work</h2><span className="quiet">A few things I've put into the world.</span></div><ProjectList featured navigate={navigate}/></section>
      <section className="section-block tools-section"><div className="section-heading"><h2>What I work with</h2><span className="quiet">Tools in service of ideas.</span></div><div className="skills">{profile.skills.map(([title, skills], i) => <div key={title}><Sticker kind={['research', 'code', 'embedded', 'craft'][i]}/><h3>{title}</h3><ul>{skills.map(s => <li key={s}>{s}</li>)}</ul></div>)}</div></section>
      <section className="section-block"><div className="section-heading"><h2>Also on the workbench</h2><button className="text-button" onClick={() => navigate({ mode: 'professional', page: 'projects' })}>All projects <ArrowUpRight size={17}/></button></div><ProjectList ids={['trolleymakers', 'biogym']} navigate={navigate}/></section>
      <section className="multiverse-invite"><Sticker kind="multiverse"/><div><p>There's another side to the story.</p><h2>Seven channels.<br/><em>One curious mind.</em></h2></div><button className="text-button" onClick={() => navigate({ mode: 'creative', page: 'storybook' })}>Explore the multiverse <ArrowRight/></button></section><Contact/></>}
    {page === 'projects' && <><header className="page-intro pro-page-intro"><div><h1 tabIndex="-1">Ideas made tangible.</h1><p>Source-linked projects, their inner workings, and what comes next.</p></div><Sticker kind="craft"/></header><ProjectList filtering navigate={navigate}/><Contact/></>}
    {page === 'about' && <><header className="page-intro pro-page-intro"><div><h1 tabIndex="-1">A person behind<br/><em>the projects.</em></h1></div><Sticker kind="about"/></header><About/><Contact/></>}
    {page === 'contact' && <><header className="page-intro pro-page-intro"><div><h1 tabIndex="-1">Good work starts<br/><em>with a conversation.</em></h1><p>Open to research, engineering opportunities and thoughtful collaborations.</p></div><Sticker kind="contact"/></header><Contact/><section className="resume-section"><p>Prefer something you can save?</p><a className="button" download href={`${import.meta.env.BASE_URL}ajey-profile.pdf`}>Download profile PDF <Download size={18}/></a></section></>}
  </div>;
}
