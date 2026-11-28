import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import StorybookWorld from '../worlds/StorybookWorld';
import ToonMedia from '../components/ToonMedia';
import { animationFavorites } from '../data/worlds';
import { toonMedia, homeStickers } from '../data/toonMedia';
import { bookWindow, turnBook } from '../data/storybook';

afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); vi.unstubAllGlobals(); delete document.documentElement.dataset.paused; });

describe('physical book navigation', () => {
  it('keeps mobile leaves and desktop spreads bounded after a resize', () => {
    expect(bookWindow(5, false)).toEqual([4,5]);
    expect(turnBook(5, 1, false)).toBe(4);
    expect(turnBook(0, -1, true)).toBe(0);
    expect(turnBook(5, -1, true)).toBe(4);
    expect(turnBook(2, 1, false)).toBe(4);
  });
  it('locks input during a turn and commits even if animation is paused mid-turn', async () => {
    vi.spyOn(HTMLElement.prototype,'offsetWidth','get').mockReturnValue(1000);
    vi.spyOn(HTMLElement.prototype,'offsetHeight','get').mockReturnValue(680);
    vi.useFakeTimers(); render(<StorybookWorld/>);
    fireEvent.click(screen.getByRole('button',{name:'Open the book'}));
    act(()=>vi.advanceTimersByTime(650));
    const next=screen.getByRole('button',{name:'Next page'});
    fireEvent.click(next); fireEvent.click(next);
    expect(next.disabled).toBe(true);
    await act(async()=>{document.documentElement.dataset.paused='true';});
    act(()=>vi.advanceTimersByTime(1000));
    expect(screen.getByRole('status').textContent).toBe('Pages 3–4 / 6');
    expect(next.disabled).toBe(false);
    fireEvent.keyDown(screen.getByRole('region',{name:/Storybook. Use/}),{key:'ArrowLeft'});
    expect(screen.getByRole('status').textContent).toBe('Pages 1–2 / 6');
  });
  it('follows a corner drag, returns short drags and commits long forward and backward drags', () => {
    vi.useFakeTimers();
    vi.spyOn(HTMLElement.prototype,'offsetWidth','get').mockReturnValue(1000);
    vi.spyOn(HTMLElement.prototype,'offsetHeight','get').mockReturnValue(680);
    vi.spyOn(HTMLElement.prototype,'getBoundingClientRect').mockReturnValue({left:0,top:0,width:1000,height:680,right:1000,bottom:680});
    vi.stubGlobal('PointerEvent',class extends MouseEvent { constructor(type,options){super(type,options);this.pointerId=1;this.isPrimary=true;} });
    const {container,unmount}=render(<StorybookWorld/>);
    fireEvent.click(screen.getByRole('button',{name:'Open the book'}));
    act(()=>vi.advanceTimersByTime(700));
    const drag=(side,start,end,cancel=false)=>{
      const handle=screen.getByRole('button',{name:`Drag bottom ${side} corner to turn ${side==='right'?'next':'previous'} page`});
      fireEvent.pointerDown(handle,{button:0,clientX:start,clientY:678});
      fireEvent.pointerMove(handle,{clientX:end,clientY:580});
      act(()=>vi.advanceTimersByTime(16));
      expect(container.querySelector('.physical-book').getAttribute('aria-busy')).toBe('true');
      expect(container.querySelector('.curl-engine').innerHTML).toContain('clip-path');
      if(cancel) fireEvent.pointerCancel(handle); else fireEvent.pointerUp(handle,{clientX:end,clientY:580});
      act(()=>vi.advanceTimersByTime(1200));
    };
    drag('right',998,900);
    expect(screen.getByRole('status').textContent).toBe('Pages 1–2 / 6');
    drag('right',998,200,true);
    expect(screen.getByRole('status').textContent).toBe('Pages 1–2 / 6');
    drag('right',998,200);
    expect(screen.getByRole('status').textContent).toBe('Pages 3–4 / 6');
    drag('left',2,800);
    expect(screen.getByRole('status').textContent).toBe('Pages 1–2 / 6');
    unmount();
    act(()=>vi.advanceTimersByTime(1000));
    expect(vi.getTimerCount()).toBe(0);
  });
  it('uses the supplied magazine cover only in the book and keeps cartoon media aligned',()=>{
    render(<StorybookWorld/>);
    expect(screen.getByRole('img',{name:/illustrated Telugu/}).getAttribute('src')).toContain('bala-bharatam-cover.png');
    expect(animationFavorites).toHaveLength(19);
    expect(toonMedia).toHaveLength(animationFavorites.length);
    expect(animationFavorites.some(show=>/bala.?bhar/i.test(show.title))).toBe(false);
    expect(toonMedia.some(media=>media.video==='I4kZgVhD-sY')).toBe(false);
    expect(toonMedia[homeStickers.at(-1)].title).toContain('Gumball');
  });
  it('offers every single page on a phone and supports horizontal swipes', () => {
    vi.stubGlobal('matchMedia',vi.fn(q=>({matches:q.includes('max-width'),addEventListener:vi.fn(),removeEventListener:vi.fn()})));
    document.documentElement.dataset.paused='true';
    const {container}=render(<StorybookWorld/>);
    fireEvent.click(screen.getByRole('button',{name:'Open the book'}));
    const book=container.querySelector('.physical-book');
    fireEvent.touchStart(book,{touches:[{clientX:250,clientY:100}]});
    fireEvent.touchEnd(book,{changedTouches:[{clientX:80,clientY:110}]});
    expect(screen.getByRole('status').textContent).toBe('Page 2 / 6');
    for(let i=0;i<4;i++) fireEvent.click(screen.getByRole('button',{name:'Next page'}));
    expect(screen.getByRole('status').textContent).toBe('Page 6 / 6');
    expect(screen.getByRole('button',{name:'Next page'}).disabled).toBe(true);
  });
});

describe('external animation controls', () => {
  it('replaces a muted video with its poster when motion is paused', async () => {
    const {container}=render(<ToonMedia media={{clip:'https://example.com/cartoon.mp4',still:'https://example.com/still.webp'}} title="Roll No. 21"/>);
    expect(container.querySelector('video').muted).toBe(true);
    await act(async()=>{document.documentElement.dataset.paused='true';});
    expect(container.querySelector('video')).toBeNull();
    expect(screen.getByRole('img',{name:'Roll No. 21'}).src).toContain('still.webp');
  });
  it('switches a visible animated image to its still rendition when paused', async () => {
    const {container}=render(<ToonMedia media={{animated:'https://example.com/moving.webp',still:'https://example.com/still.gif'}} title="Cartoon"/>);
    expect(container.querySelector('img').src).toContain('moving.webp');
    await act(async()=>{document.documentElement.dataset.paused='true';});
    expect(container.querySelector('img').src).toContain('still.gif');
  });
  it('keeps the title available if the external image cannot be loaded', () => {
    render(<ToonMedia media={{still:'https://example.com/missing.gif'}} title="Doraemon"/>);
    fireEvent.error(screen.getByRole('img',{name:'Doraemon'}));
    expect(screen.getByText('Doraemon')).toBeTruthy();
    expect(screen.getByText(/Picture unavailable/)).toBeTruthy();
  });
});
