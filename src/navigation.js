import { useEffect, useState } from 'react';
import { channels } from './data/channels';
import { findProject } from './data/projects';

export function parseRoute(hash) {
  const [mode = 'professional', page = 'overview', id] = hash.replace(/^#\/?/, '').split('/');
  const selectedMode = mode === 'creative' ? mode : 'professional';
  if (page === 'project' && findProject(id)) return { mode: selectedMode, page, id };
  if (selectedMode === 'creative') return { mode: selectedMode, page: channels.some(c => c.id === page) ? page : 'storybook', read: id === 'read' };
  return { mode: selectedMode, page: ['overview', 'projects', 'about', 'contact'].includes(page) ? page : 'overview' };
}

export function routePath(route) {
  return `#/${route.mode}/${route.page}${route.id ? `/${route.id}` : route.read ? '/read' : ''}`;
}

export function switchedRoute(route, mode, lastChannel = 'storybook') {
  if (route.page === 'project') return { ...route, mode };
  return { mode, page: mode === 'creative' ? lastChannel : route.page === 'projects' ? 'projects' : 'overview' };
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  useEffect(() => {
    const change = () => { setRoute(parseRoute(window.location.hash)); };
    window.addEventListener('hashchange', change);
    window.addEventListener('popstate', change);
    return () => { window.removeEventListener('hashchange', change); window.removeEventListener('popstate', change); };
  }, []);
  function navigate(next, { replace = false, scroll = true } = {}) {
    window.history[replace ? 'replaceState' : 'pushState']({}, '', routePath(next));
    setRoute(next);
    if (scroll) window.scrollTo({ top: 0, behavior: 'instant' });
  }
  return [route, navigate];
}
