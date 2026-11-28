import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, within, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ChannelContent from '../components/ChannelContent';
import ProjectDetail from '../components/ProjectDetail';
import WorldPage from '../worlds/WorldPage';
import { channels } from '../data/channels';
import { projects } from '../data/projects';

function world(id, navigate = vi.fn()) {
  return render(<ChannelContent channel={channels.find(c => c.id === id)} navigate={navigate}/>);
}

describe('complete channel journeys', () => {
  it('opens one bound book, turns spreads and respects the first and last pages', async () => {
    const user = userEvent.setup(); document.documentElement.dataset.paused='true'; world('storybook');
    await user.click(screen.getByRole('button', {name:'Open the book'}));
    expect(screen.getByRole('button', {name:'Previous page'}).disabled).toBe(true);
    expect(screen.getByRole('status').textContent).toBe('Pages 1–2 / 6');
    await user.click(screen.getByRole('button', {name:'Next page'}));
    expect(screen.getByRole('status').textContent).toBe('Pages 3–4 / 6');
    await user.click(screen.getByRole('button', {name:'Next page'}));
    expect(screen.getByRole('button', {name:'Next page'}).disabled).toBe(true);
    expect((await screen.findByRole('link', {name:/Telugu & community/})).getAttribute('href')).toMatch(/^https:/);
    await user.click(screen.getByRole('button', {name:'English translation'}));
    expect(await screen.findByRole('heading', {name:'Telugu roots', exact:true})).toBeTruthy();
    await user.click(screen.getByRole('button', {name:'Previous page'}));
    expect(screen.getByRole('status').textContent).toBe('Pages 3–4 / 6');
    await user.click(screen.getByRole('button', {name:'Close book'}));
    expect(screen.getByRole('button', {name:'Open the book'})).toBeTruthy();
    delete document.documentElement.dataset.paused;
  });
  it('opens the selected title note and keeps selection consistent with a filter', async () => {
    const user = userEvent.setup(); world('toonverse');
    await user.click(screen.getByRole('button', {name:/Demon Slayer/}));
    const note = screen.getByRole('region', {name:'Selected storytelling note'});
    expect(within(note).getByRole('heading', {name:'Demon Slayer'})).toBeTruthy();
    await user.click(screen.getByRole('button', {name:'Classic cartoons',exact:true}));
    expect(within(note).queryByRole('heading', {name:'Demon Slayer'})).toBeNull();
    expect(screen.getByRole('list', {name:'Animation favourites'}).textContent).toContain('Popeye');
  });
  it('switches actual lab architecture, attribution and case-study destination together', async () => {
    const user = userEvent.setup(); const navigate=vi.fn(); world('ai-lab',navigate);
    await user.click(screen.getByRole('button', {name:'Maatla',exact:true}));
    expect(screen.getByRole('list', {name:'Maatla architecture flow'}).textContent).toContain('Private draft & approval');
    expect(screen.getByText(/AI-assisted with Codex/)).toBeTruthy();
    await user.click(screen.getByRole('link', {name:/Open case study/}));
    expect(navigate).toHaveBeenCalledWith({mode:'creative',page:'project',id:'maatla'});
  });
  it('supports keyboard drums and stops audio when the document becomes hidden', async () => {
    const user = userEvent.setup(); world('robotics');
    const bench = screen.getByRole('region', {name:/Rhythm bench. Keys/});
    fireEvent.keyDown(bench,{key:'a'});
    expect(screen.getByRole('button',{name:'Kick pad'}).className).toContain('hit');
    await user.click(screen.getByRole('button',{name:'Sound off'}));
    expect(screen.getByRole('button',{name:'Sound on'})).toBeTruthy();
    const hidden = vi.spyOn(document,'hidden','get').mockReturnValue(true);
    fireEvent(document,new Event('visibilitychange'));
    expect(screen.getByRole('button',{name:'Sound off'})).toBeTruthy();
    expect(screen.getByRole('status').textContent).toMatch(/Sound is off/);
    hidden.mockRestore();
  });
  it('changes the cafe atmosphere and its announced state', async () => {
    const user=userEvent.setup(); const {container}=world('food');
    expect(screen.getByRole('heading',{name:'Chicken biryani'})).toBeTruthy();
    expect(screen.getByRole('heading',{name:'Kaju katli'})).toBeTruthy();
    await user.click(screen.getByRole('button',{name:'Evening',exact:true}));
    expect(container.querySelector('.atmosphere-evening')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toContain('Evening colours');
    await user.click(screen.getByRole('button',{name:'Morning',exact:true}));
    expect(container.querySelector('.atmosphere-morning')).toBeTruthy();
  });
  it('greets without sound and exposes the public community source', async () => {
    const user=userEvent.setup(); world('family');
    await user.click(screen.getByRole('button',{name:'Say hello to Dolly'}));
    expect(screen.getByRole('status').textContent).toContain('tail wag');
    await user.click(screen.getByText('Community work',{exact:true}));
    expect(screen.getByRole('link',{name:'Read the public profile'}).getAttribute('href')).toMatch(/^https:/);
  });
  it('searches across project tools, recovers from empty results and separates proposals', async () => {
    const user=userEvent.setup(); world('projects');
    const search=screen.getByRole('searchbox',{name:'Search projects'});
    await user.type(search,'STM32');
    expect(screen.getByRole('heading',{name:'TrolleyMakers'})).toBeTruthy();
    expect(screen.queryByRole('heading',{name:'ImmunoGraph MCP'})).toBeNull();
    await user.clear(search); await user.type(search,'xyz-no-match');
    expect(screen.getByRole('heading',{name:'No projects match that search.'})).toBeTruthy();
    await user.click(screen.getByRole('button',{name:'Reset filters'}));
    expect(screen.getByRole('status').textContent).toContain('5 projects');
    const proposal=screen.getByRole('heading',{name:'BioGym Arena'}).closest('article');
    expect(proposal.textContent).toContain('No implemented runtime or measured results');
  });
  it('provides direct world navigation and returns to the current television channel', async () => {
    const user=userEvent.setup(); const navigate=vi.fn();
    render(<WorldPage route={{mode:'creative',page:'food',read:true}} navigate={navigate}/>);
    const nav=screen.getByRole('navigation',{name:'Explore channels'});
    expect(within(nav).getAllByRole('link')).toHaveLength(7);
    await user.click(within(nav).getByRole('link',{name:/Robotics/}));
    expect(navigate).toHaveBeenCalledWith({mode:'creative',page:'robotics',read:true});
    await user.click(screen.getByRole('button',{name:'Back to the TV'}));
    expect(navigate).toHaveBeenCalledWith({mode:'creative',page:'food'});
  });
  it('includes all eleven case-study areas and returns to the creative archive', async () => {
    const user=userEvent.setup(); const navigate=vi.fn();
    render(<ProjectDetail id="immunograph" mode="creative" navigate={navigate}/>);
    for (const heading of ['The problem','Goal & intended users','My contribution','How it fits together','Stack','Implementation notes','Challenges & trade-offs','Engineering lessons','Evaluation & next steps']) {
      expect(screen.getByRole('heading',{name:heading,exact:true})).toBeTruthy();
    }
    expect(screen.getByText('Next direction')).toBeTruthy();
    expect(screen.getByRole('link',{name:'Source code'})).toBeTruthy();
    await user.click(screen.getByRole('button',{name:'All projects'}));
    expect(navigate).toHaveBeenCalledWith({mode:'creative',page:'projects',read:true});
    for(const p of projects){expect(p.goal).toBeTruthy();expect(p.users).toBeTruthy();expect(p.tradeoffs.length).toBeGreaterThan(0);expect(p.lessons).toBeTruthy();}
  });
});
