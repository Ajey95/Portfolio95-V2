import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { parseRoute, routePath, switchedRoute } from '../navigation';
import { channels, randomOtherChannel } from '../data/channels';
import { projects } from '../data/projects';
import ProjectList from '../components/ProjectList';
import ProjectDetail from '../components/ProjectDetail';
import ChannelContent from '../components/ChannelContent';

describe('navigation contract', () => {
  it('opens professional mode by default and handles malformed links', () => {
    expect(parseRoute('')).toEqual({ mode: 'professional', page: 'overview' });
    expect(parseRoute('#/professional/project/missing')).toEqual({ mode: 'professional', page: 'overview' });
    expect(parseRoute('#/creative/missing')).toEqual({ mode: 'creative', page: 'storybook', read: false });
  });
  it('preserves a case study while switching modes', () => {
    const route = parseRoute('#/creative/project/maatla');
    expect(switchedRoute(route, 'professional')).toEqual({ mode: 'professional', page: 'project', id: 'maatla' });
  });
  it('restores the last creative channel and supports refreshable world links', () => {
    expect(switchedRoute({ mode: 'professional', page: 'overview' }, 'creative', 'food').page).toBe('food');
    for (const c of channels) {
      const route = { mode: 'creative', page: c.id, read: true };
      expect(parseRoute(routePath(route))).toEqual(route);
    }
  });
  it('surprise always selects another real channel, including random boundaries', () => {
    for (const current of channels) for (const random of [0, .15, .5, .999999]) {
      const next = randomOtherChannel(current.id, () => random);
      expect(next).not.toBe(current.id);
      expect(channels.some(c => c.id === next)).toBe(true);
    }
  });
});

describe('visitor workflows', () => {
  it('filters the work and opens the selected project in the current mode', async () => {
    const user = userEvent.setup(); const navigate = vi.fn();
    render(<ProjectList filtering mode="creative" navigate={navigate}/>);
    expect(screen.getAllByRole('link')).toHaveLength(5);
    await user.click(screen.getByRole('button', { name: 'Edge & robotics' }));
    expect(screen.getAllByRole('link')).toHaveLength(1);
    const link = screen.getByRole('link', { name: /TrolleyMakers/ });
    expect(link.getAttribute('href')).toBe('#/creative/project/trolleymakers');
    await user.click(link);
    expect(navigate).toHaveBeenCalledWith({ mode: 'creative', page: 'project', id: 'trolleymakers' });
  });
  it('keeps a proposal distinct from implemented work', () => {
    render(<ProjectDetail id="biogym" mode="professional" navigate={() => {}}/>);
    expect(screen.getByRole('heading', { name: 'Proposed architecture' })).toBeTruthy();
    expect(screen.getByText(/No measured results/)).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'Implementation notes' })).toBeNull();
  });
  it('shows Maatla attribution and a recording rather than a fake live demo', () => {
    render(<ProjectDetail id="maatla" mode="professional" navigate={() => {}}/>);
    expect(screen.getByText(/AI-assisted with Codex/)).toBeTruthy();
    expect(screen.getByRole('link', { name: /Recorded walkthrough/ }).getAttribute('href')).toMatch(/\.mp4$/);
    expect(screen.queryByRole('link', { name: 'Live demo' })).toBeNull();
  });
  it('starts the drum pad muted and requires explicit audio opt-in', async () => {
    const user = userEvent.setup();
    render(<ChannelContent channel={channels.find(c => c.id === 'robotics')} navigate={() => {}}/>);
    const sound = screen.getByRole('button', { name: 'Sound off' });
    expect(sound.getAttribute('aria-pressed')).toBe('false');
    await user.click(screen.getByRole('button', { name: /Kick/ }));
    expect(screen.getByRole('button', { name: 'Sound off' })).toBeTruthy();
    await user.click(sound);
    expect(screen.getByRole('button', { name: 'Sound on' }).getAttribute('aria-pressed')).toBe('true');
  });
  it('filters the supplied animation favourites without fabricating titles', async () => {
    const user = userEvent.setup();
    render(<ChannelContent channel={channels.find(c => c.id === 'toonverse')} navigate={() => {}}/>);
    await user.click(screen.getByRole('button', { name: 'Anime', exact: true }));
    const list = screen.getByRole('list', { name: 'Animation favourites' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(4);
    expect(within(list).queryByText('Popeye')).toBeNull();
  });
});

describe('public evidence integrity', () => {
  it('every case study has an immutable source revision, limitations and role', () => {
    for (const p of projects) {
      expect(p.source).toContain(`/blob/${p.revision}/README.md`);
      expect(p.revision).toMatch(/^[a-f0-9]{40}$/);
      expect(p.role.length).toBeGreaterThan(20);
      expect(p.limitations.length).toBeGreaterThan(20);
      expect(p.architecture.length).toBeGreaterThanOrEqual(3);
    }
  });
});
