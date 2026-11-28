import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import ToonLounge, { broadcastDelay, nextStation, STATIC_MS } from '../worlds/ToonLounge';
import { toonMedia } from '../data/toonMedia';

afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); vi.unstubAllGlobals(); delete document.documentElement.dataset.paused; });

describe('living-room broadcast', () => {
  it('uses 5–10 second intervals and never immediately repeats a station', () => {
    expect(broadcastDelay(() => 0)).toBe(5000);
    expect(broadcastDelay(() => .99999)).toBe(10000);
    for (let station = 0; station < 19; station++) {
      for (const sample of [0, .25, .5, .75, .99999]) {
        const next = nextStation(station, 19, () => sample);
        expect(next).not.toBe(station); expect(next).toBeGreaterThanOrEqual(0); expect(next).toBeLessThan(19);
      }
    }
  });
  it('starts with the verified paired Tom & Jerry animation and offers every show', () => {
    render(<ToonLounge/>);
    expect(screen.getByRole('img', { name: 'Tom & Jerry' }).src).toContain('RxttGNeBvkn19zlgXc');
    expect(toonMedia[10].sticker).toBe(false);
    expect(screen.getByRole('combobox', {name:'Choose cartoon'}).options).toHaveLength(19);
    expect(screen.getByRole('img', {name:/sofa seen from behind/})).toBeTruthy();
  });
  it('plays a brief static transition, then changes the station at the requested interval', () => {
    vi.useFakeTimers(); vi.spyOn(Math,'random').mockReturnValue(0);
    const {container}=render(<ToonLounge/>);
    act(()=>vi.advanceTimersByTime(5000-STATIC_MS-1));
    expect(container.querySelector('.broadcast-static')).toBeNull();
    act(()=>vi.advanceTimersByTime(1));
    expect(container.querySelector('.broadcast-static')).toBeTruthy();
    expect(screen.getByRole('combobox').value).toBe('10');
    act(()=>vi.advanceTimersByTime(STATIC_MS));
    expect(container.querySelector('.broadcast-static')).toBeNull();
    expect(screen.getByRole('combobox').value).toBe('11');
  });
  it('holds a show, allows manual tuning and clears timers on unmount', () => {
    vi.useFakeTimers(); vi.spyOn(Math,'random').mockReturnValue(0);
    const {unmount}=render(<ToonLounge/>);
    fireEvent.click(screen.getByRole('button',{name:'Hold this show'}));
    act(()=>vi.advanceTimersByTime(30000));
    expect(screen.getByRole('combobox').value).toBe('10');
    fireEvent.change(screen.getByRole('combobox'),{target:{value:'1'}});
    act(()=>vi.advanceTimersByTime(STATIC_MS));
    expect(screen.getByRole('img',{name:'Demon Slayer'})).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Resume automatic shows'}));
    unmount(); expect(vi.getTimerCount()).toBe(0);
  });
  it('settles an in-flight tune and stops the broadcast when global motion is paused', async () => {
    vi.useFakeTimers();vi.spyOn(Math,'random').mockReturnValue(0);
    const {container}=render(<ToonLounge/>);
    fireEvent.click(screen.getByRole('button',{name:'Tune another cartoon'}));
    await act(async()=>{document.documentElement.dataset.paused='true';});
    expect(container.querySelector('.broadcast-static')).toBeNull();
    expect(screen.getByRole('combobox').value).toBe('11');
    act(()=>vi.advanceTimersByTime(30000));
    expect(screen.getByRole('combobox').value).toBe('11');
    expect(screen.getByRole('img',{name:'Scooby-Doo'}).src).toContain('giphy_s.gif');
  });
  it('keeps reduced-motion manual selection immediate with no automatic switching', () => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia',vi.fn(()=>({matches:true,addEventListener:vi.fn(),removeEventListener:vi.fn()})));
    const {container}=render(<ToonLounge/>);
    act(()=>vi.advanceTimersByTime(20000));
    expect(screen.getByRole('combobox').value).toBe('10');
    fireEvent.change(screen.getByRole('combobox'),{target:{value:'18'}});
    expect(screen.getByRole('combobox').value).toBe('18');
    expect(container.querySelector('.broadcast-static')).toBeNull();
  });
  it('stops changing shows while the document is hidden', () => {
    vi.useFakeTimers();
    render(<ToonLounge/>);
    vi.spyOn(document,'hidden','get').mockReturnValue(true);
    fireEvent(document,new Event('visibilitychange'));
    act(()=>vi.advanceTimersByTime(30000));
    expect(screen.getByRole('combobox').value).toBe('10');
    expect(screen.getByRole('status').textContent).toContain('motion paused');
  });
});
