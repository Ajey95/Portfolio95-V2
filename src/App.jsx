import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { useRoute, routePath, switchedRoute } from './navigation';
import { profile } from './data/profile';
import Professional from './modes/Professional';
import ProjectDetail from './components/ProjectDetail';
const Creative = lazy(() => import('./modes/Creative'));
const WorldPage = lazy(() => import('./worlds/WorldPage'));

export default function App() {
  const [route, navigate] = useRoute();
  const [paused, setPaused] = useState(() => { try { return localStorage.getItem('ajey-pause-motion') === 'true'; } catch { return false; } });
  const lastChannel = useRef('storybook');
  const isCreative = route.mode === 'creative';
  const isWorld = isCreative && route.read && route.page !== 'project';
  if (isCreative && route.page !== 'project') lastChannel.current = route.page;
  useEffect(() => {
    document.documentElement.dataset.mode = route.mode;
    document.documentElement.dataset.world = isWorld ? route.page : '';
    document.documentElement.dataset.paused = String(paused);
    document.querySelector('meta[name="theme-color"]').content = isCreative ? '#080a09' : '#f5f3ec';
    try { localStorage.setItem('ajey-pause-motion', String(paused)); } catch { /* Private browsing can disable storage. */ }
  }, [route.mode, route.page, paused, isCreative, isWorld]);
  useEffect(() => {
    const visibility = () => { document.documentElement.dataset.hidden = String(document.hidden); };
    visibility(); document.addEventListener('visibilitychange', visibility);
    return () => document.removeEventListener('visibilitychange', visibility);
  }, []);
  useEffect(() => {
    document.title = `${route.page === 'project' ? route.id : isCreative ? 'Multiverse' : 'Portfolio'} — Ajey`;
    if (!isCreative || route.page === 'project') requestAnimationFrame(() => document.querySelector('main h1')?.focus({ preventScroll: true }));
  }, [route.page, route.id, isCreative]);
  const go = next => e => { if (!e.ctrlKey && !e.metaKey) { e.preventDefault(); navigate(next); } };
  return <>
    <a className="skip-link" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
    <header className="site-header"><a className="wordmark" href="#/professional/overview" onClick={go({ mode: 'professional', page: 'overview' })} aria-label="Ajey home">ajey.</a>
      <nav className="primary-nav" aria-label="Main navigation">{[['projects', 'Work'], ['about', 'About'], ['contact', 'Contact']].map(([page, label]) => <a key={page} href={routePath({ mode: 'professional', page })} onClick={go({ mode: 'professional', page })} aria-current={!isCreative && route.page === page ? 'page' : undefined}>{label}</a>)}</nav>
      <div className="header-controls"><div className="mode-toggle" aria-label="Portfolio mode">{['professional', 'creative'].map(mode => <button key={mode} aria-pressed={route.mode === mode} onClick={() => { if (route.mode !== mode) navigate(switchedRoute(route, mode, lastChannel.current)); }}>{mode === 'professional' ? 'Professional' : 'Multiverse'}</button>)}</div>{isCreative ? <button className="motion-control" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume motion' : 'Pause motion'} aria-pressed={paused}>{paused ? <Play size={17}/> : <Pause size={17}/>}</button> : <a className="resume-link" href={`${import.meta.env.BASE_URL}ajey-profile.pdf`} download>Profile PDF <ArrowUpRight size={15}/></a>}</div>
    </header>
    <span className="sr-only" role="status">{isCreative ? 'Multiverse mode' : 'Professional mode'}</span>
    <main id="main" tabIndex="-1">{route.page === 'project' ? <ProjectDetail id={route.id} mode={route.mode} navigate={navigate}/> : isCreative ? <Suspense fallback={<div className="loading-screen">Tuning in…</div>}>{isWorld ? <WorldPage route={route} navigate={navigate}/> : <Creative route={route} navigate={navigate} paused={paused}/>}</Suspense> : <Professional page={route.page} navigate={navigate}/>}</main>
    <footer className="site-footer"><a className="wordmark" href="#/professional/overview" onClick={go({ mode: 'professional', page: 'overview' })}>ajey.</a><span>A work in progress. Always.</span><a href={profile.github}>GitHub <ArrowUpRight size={15}/></a><span className="copyright">© {new Date().getFullYear()} Ajey</span></footer>
  </>;
}
