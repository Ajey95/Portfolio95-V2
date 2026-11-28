import React, { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import Projector from '../modes/Projector';
import App from '../App';

function Cinema({ initial={mode:'creative',page:'storybook'} }) {
  const [route,setRoute]=useState(initial),[paused,setPaused]=useState(false);
  return <Projector route={route} navigate={setRoute} paused={paused} setPaused={setPaused}/>;
}
afterEach(()=>{vi.restoreAllMocks();window.history.replaceState({},'', '/');delete document.documentElement.dataset.paused;});

describe('projector journeys',()=>{
  it('starts in standby, tunes a number and reopens the remote without leaving the world',()=>{
    render(<Cinema/>);
    expect(screen.getByText('Projector standby')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Channel 3: AI Lab'}));
    expect(screen.getByRole('button',{name:'Console'})).toBeTruthy();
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
    render(<Cinema/>);
    fireEvent.click(screen.getByRole('button',{name:'Previous channel'}));
    expect(screen.getByRole('button',{name:'Project files'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Project files'}));
    const search=screen.getByRole('searchbox',{name:'Search projects'});
    fireEvent.keyDown(search,{key:'2'});
    expect(screen.getByRole('region',{name:'Projects HQ workspace'})).toBeTruthy();
    fireEvent.keyDown(window,{key:'5'});
    expect(screen.getByRole('button',{name:'Favourites menu'})).toBeTruthy();
    expect(screen.queryByRole('region',{name:'Projects HQ workspace'})).toBeNull();
  });
  it('opens scene content, closes with Escape and returns focus to the object',()=>{
    render(<Cinema initial={{mode:'creative',page:'food',read:true}}/>);
    const menu=screen.getByRole('button',{name:'Favourites menu'});
    fireEvent.click(menu);
    expect(screen.getByRole('heading',{name:'Chicken biryani'})).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByRole('button',{name:'Return to the scene'}));
    fireEvent.keyDown(window,{key:'Escape'});
    expect(screen.queryByRole('region',{name:'Food workspace'})).toBeNull();
    expect(document.activeElement).toBe(menu);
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
