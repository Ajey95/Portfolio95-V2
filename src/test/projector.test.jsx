import React, { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import Projector from '../modes/Projector';
import App from '../App';
import { FILM_CHANGE_MS, FILM_SWAP_MS } from '../components/useFilmChange';

function Cinema({ initial={mode:'creative',page:'storybook'} }) {
  const [route,setRoute]=useState(initial),[paused,setPaused]=useState(false);
  return <Projector route={route} navigate={setRoute} paused={paused} setPaused={setPaused}/>;
}
beforeEach(()=>{vi.spyOn(HTMLMediaElement.prototype,'play').mockResolvedValue();vi.spyOn(HTMLMediaElement.prototype,'pause').mockImplementation(()=>{});});
afterEach(async()=>{cleanup();await act(async()=>{});vi.restoreAllMocks();vi.useRealTimers();vi.unstubAllGlobals();localStorage.removeItem('ajey-projector-muted');window.history.replaceState({},'', '/');delete document.documentElement.dataset.paused;});

describe('projector journeys',()=>{
  it('starts in standby, tunes a number and reopens the remote without leaving the world',()=>{
    vi.useFakeTimers();
    const {container}=render(<Cinema/>);
    expect(screen.getByText('Projector standby')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Channel 3: AI Lab'}));
    act(()=>vi.advanceTimersByTime(FILM_CHANGE_MS));
    expect(screen.getByRole('button',{name:'Console'})).toBeTruthy();
    expect(container.querySelector('.cinema-projector')).toBeTruthy();
    expect(screen.queryByRole('navigation',{name:'Projector channels'})).toBeNull();
    fireEvent.click(screen.getByRole('button',{name:'Open channel remote'}));
    expect(screen.getByRole('button',{name:'Channel 3: AI Lab'}).getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(screen.getByRole('button',{name:'Pause motion'}));
    expect(screen.getByRole('button',{name:'Resume motion'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Turn projector off'}));
    expect(screen.getByText('Projector standby')).toBeTruthy();
    fireEvent.click(screen.getAllByRole('button',{name:'Put remote away'})[0]);
    expect(screen.getByRole('button',{name:'Open channel remote'})).toBeTruthy();
  });
  it('wraps channels, supports number keys and does not intercept typing in project search',()=>{
    vi.useFakeTimers();
    render(<Cinema/>);
    fireEvent.click(screen.getByRole('button',{name:'Previous channel'}));
    act(()=>vi.advanceTimersByTime(FILM_CHANGE_MS));
    const search=screen.getByRole('searchbox',{name:'Search projects'});
    fireEvent.keyDown(search,{key:'2'});
    expect(screen.getByRole('searchbox',{name:'Search projects'})).toBe(search);
    fireEvent.keyDown(window,{key:'5'});
    act(()=>vi.advanceTimersByTime(FILM_CHANGE_MS));
    expect(screen.getByRole('button',{name:'Chicken biryani'})).toBeTruthy();
    expect(screen.queryByRole('searchbox',{name:'Search projects'})).toBeNull();
  });
  it('keeps the old world under the shutter, swaps at the covered gate and settles the latest rapid selection',()=>{
    vi.useFakeTimers();
    const {container,unmount}=render(<Cinema initial={{mode:'creative',page:'food',read:true}}/>);
    fireEvent.keyDown(window,{key:'3'});
    expect(container.querySelector('.film-change')).toBeTruthy();
    expect(container.querySelector('.projection-screen').className).toContain('world-food');
    act(()=>vi.advanceTimersByTime(FILM_SWAP_MS-1));
    expect(container.querySelector('.projection-screen').className).toContain('world-food');
    fireEvent.keyDown(window,{key:'6'});
    act(()=>vi.advanceTimersByTime(FILM_SWAP_MS));
    expect(container.querySelector('.projection-screen').className).toContain('world-family');
    expect(container.querySelector('.projection-screen').hasAttribute('inert')).toBe(true);
    act(()=>vi.advanceTimersByTime(FILM_CHANGE_MS-FILM_SWAP_MS));
    expect(container.querySelector('.film-change')).toBeNull();
    expect(container.querySelector('.projection-screen').hasAttribute('inert')).toBe(false);
    unmount();expect(vi.getTimerCount()).toBe(0);
  });
  it('settles immediately when motion is paused halfway through a change',()=>{
    vi.useFakeTimers();
    const {container}=render(<Cinema initial={{mode:'creative',page:'food',read:true}}/>);
    fireEvent.keyDown(window,{key:'3'});
    fireEvent.click(screen.getByRole('button',{name:'Open channel remote'}));
    fireEvent.click(screen.getByRole('button',{name:'Pause motion'}));
    expect(container.querySelector('.film-change')).toBeNull();
    expect(container.querySelector('.projection-screen').className).toContain('world-ai-lab');
    act(()=>vi.advanceTimersByTime(2000));
    expect(container.querySelector('.projection-screen').hasAttribute('inert')).toBe(false);
  });
  it('skips film movement for reduced motion',()=>{
    vi.stubGlobal('matchMedia',vi.fn(()=>({matches:true,addEventListener:vi.fn(),removeEventListener:vi.fn()})));
    const {container}=render(<Cinema initial={{mode:'creative',page:'food',read:true}}/>);
    fireEvent.keyDown(window,{key:'3'});
    expect(container.querySelector('.film-change')).toBeNull();
    expect(screen.getByRole('button',{name:'Console'})).toBeTruthy();
  });
  it('cancels a pending swap when powered off and clears the shutter when hidden',()=>{
    vi.useFakeTimers();
    const {container}=render(<Cinema initial={{mode:'creative',page:'food',read:true}}/>);
    fireEvent.keyDown(window,{key:'3'});
    fireEvent.click(screen.getByRole('button',{name:'Open channel remote'}));
    fireEvent.click(screen.getByRole('button',{name:'Turn projector off'}));
    act(()=>vi.advanceTimersByTime(2000));
    expect(container.querySelector('.film-change')).toBeNull();
    expect(screen.getByText('Projector standby')).toBeTruthy();
    fireEvent.keyDown(window,{key:'6'});
    vi.spyOn(document,'hidden','get').mockReturnValue(true);
    fireEvent(document,new Event('visibilitychange'));
    expect(container.querySelector('.film-change')).toBeNull();
    expect(container.querySelector('.projection-screen').className).toContain('world-family');
  });
  it('changes food and light directly in the scene without opening a workspace',()=>{
    const {container}=render(<Cinema initial={{mode:'creative',page:'food',read:true}}/>);
    expect(screen.getByRole('heading',{name:'Chicken biryani'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Kaju katli'}));
    expect(screen.getByRole('heading',{name:'Kaju katli'})).toBeTruthy();
    expect(screen.getByRole('button',{name:'Kaju katli'}).getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(screen.getByRole('button',{name:'Switch to evening light'}));
    expect(container.querySelector('.room-evening')).toBeTruthy();
    expect(container.querySelector('.world-sheet')).toBeNull();
    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.keyDown(window,{key:'Escape'});
    expect(screen.getByRole('navigation',{name:'Projector channels'})).toBeTruthy();
  });
  it('reveals research on the lab wall and keeps project notes reachable',()=>{
    render(<Cinema initial={{mode:'creative',page:'ai-lab',read:true}}/>);
    fireEvent.click(screen.getByRole('button',{name:'Maatla',exact:true}));
    expect(screen.getByRole('link',{name:'Recorded demo'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Next note'}));
    expect(screen.getByRole('heading',{name:'The problem'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Research books'}));
    expect(screen.getByRole('button',{name:'Next research note'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Console'}));
    expect(screen.getByRole('heading',{name:'Maatla'})).toBeTruthy();
  });
  it('opens physical archive files, pages through evidence and restores search results',()=>{
    render(<Cinema initial={{mode:'creative',page:'projects',read:true}}/>);
    const search=screen.getByRole('searchbox',{name:'Search projects'});
    fireEvent.change(search,{target:{value:'Maatla'}});
    expect(screen.queryByRole('button',{name:'Open ImmunoGraph file'})).toBeNull();
    fireEvent.click(screen.getByRole('button',{name:'Open Maatla file'}));
    expect(screen.getByRole('button',{name:'Previous note'}).disabled).toBe(true);
    const next=screen.getByRole('button',{name:'Next note'});
    let steps=0;
    while(!next.disabled && steps<30){fireEvent.click(next);steps++;}
    expect(steps).toBeGreaterThan(10);
    expect(next.disabled).toBe(true);
    expect(screen.getByRole('heading',{name:'Next direction'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Return file to desk'}));
    expect(screen.getByRole('searchbox',{name:'Search projects'}).value).toBe('Maatla');
    fireEvent.change(screen.getByRole('searchbox'),{target:{value:'not-a-real-project'}});
    fireEvent.click(screen.getByRole('button',{name:'Clear search'}));
    expect(screen.getByRole('button',{name:'Open TrolleyMakers file'})).toBeTruthy();
  });
  it('plays the garage pads and returns to the workbench in the same world',()=>{
    render(<Cinema initial={{mode:'creative',page:'robotics',read:true}}/>);
    fireEvent.click(screen.getByRole('button',{name:'Drum pads'}));
    expect(screen.getByRole('button',{name:'Sound off'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Kick pad'}));
    expect(screen.getByRole('button',{name:'Kick pad'}).className).toContain('hit');
    fireEvent.click(screen.getByRole('button',{name:'Workbench'}));
    expect(screen.getByRole('heading',{name:'TrolleyMakers'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Turn blueprint'}));
    expect(screen.getByRole('heading',{name:'My contribution'})).toBeTruthy();
  });
  it('responds to Dolly, the wall portrait and the community doorway',()=>{
    render(<Cinema initial={{mode:'creative',page:'family',read:true}}/>);
    fireEvent.click(screen.getByRole('button',{name:'Say hello to Dolly'}));
    expect(screen.getByText('A little love, right back to you.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Values on the wall'}));
    expect(screen.getByRole('button',{name:'Another little reminder'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Community doorstep'}));
    expect(screen.getByRole('link',{name:'Read the public profile'})).toBeTruthy();
    expect(screen.queryByRole('dialog')).toBeNull();
  });
  it('opens deep-linked books directly and preserves the supplied cover',()=>{
    render(<Cinema initial={{mode:'creative',page:'storybook',read:true}}/>);
    expect(screen.getByRole('button',{name:'Open the book'})).toBeTruthy();
    expect(screen.getByRole('img',{name:/illustrated Telugu/}).src).toContain('bala-bharatam-cover.png');
  });
  it('keeps case studies inside projection and preserves the professional exit destination',()=>{
    const navigate=vi.fn();
    render(<Projector route={{mode:'creative',page:'project',id:'maatla'}} navigate={navigate} paused={false} setPaused={()=>{}}/>);
    expect(screen.getByRole('heading',{name:'Maatla'})).toBeTruthy();
    fireEvent.click(screen.getByRole('link',{name:'Return to Professional mode'}));
    expect(navigate).toHaveBeenCalledWith({mode:'professional',page:'project',id:'maatla'});
  });
  it('removes website chrome only in Multiverse and restores the professional navigation',async()=>{
    document.head.innerHTML='<meta name="theme-color" content="#fff">';
    window.history.replaceState({},'','#/professional/overview');
    const {container}=render(<App/>);
    const originalHeader=container.querySelector('.site-header').textContent;
    expect(screen.getByRole('navigation',{name:'Main navigation'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Multiverse',exact:true}));
    await screen.findByRole('navigation',{name:'Projector channels'});
    expect(container.querySelector('.site-header')).toBeNull();
    expect(container.querySelector('.site-footer')).toBeNull();
    fireEvent.click(screen.getByRole('link',{name:'Return to Professional mode'}));
    await act(async()=>{});
    expect(container.querySelector('.site-header').textContent).toBe(originalHeader);
    expect(container.querySelector('.site-footer')).toBeTruthy();
  });
});
