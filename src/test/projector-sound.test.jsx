import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import useProjectorSound from '../components/useProjectorSound';

function Sound({on=true,paused=false,changing=false}) {
  const sound=useProjectorSound({on,paused,changing});
  return <><audio ref={sound.audio}/><button onClick={()=>sound.activate()}>Start</button><button onClick={sound.toggle}>{sound.muted?'Unmute':'Mute'}</button></>;
}
beforeEach(()=>{vi.spyOn(HTMLMediaElement.prototype,'play').mockResolvedValue();vi.spyOn(HTMLMediaElement.prototype,'pause').mockImplementation(()=>{});});
afterEach(async()=>{cleanup();await act(async()=>{});vi.restoreAllMocks();vi.useRealTimers();localStorage.removeItem('ajey-projector-muted');});

describe('projector recording lifecycle',()=>{
  it('waits for a gesture, honours mute and persists the preference',async()=>{
    const {unmount}=render(<Sound/>);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText('Start'));
    await act(async()=>{});
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText('Mute'));
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(1);
    expect(localStorage.getItem('ajey-projector-muted')).toBe('true');
    unmount();render(<Sound/>);
    fireEvent.click(screen.getByText('Start'));
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText('Unmute'));
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2);
  });
  it('stops on hidden tabs, pause, standby and unmount, and resumes only an activated player',async()=>{
    const {rerender,unmount}=render(<Sound/>);
    fireEvent.click(screen.getByText('Start'));await act(async()=>{});
    const hidden=vi.spyOn(document,'hidden','get').mockReturnValue(true);
    fireEvent(document,new Event('visibilitychange'));
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(1);
    hidden.mockReturnValue(false);fireEvent(document,new Event('visibilitychange'));
    await act(async()=>{});
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2);
    rerender(<Sound paused/>);
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(2);
    rerender(<Sound/>);await act(async()=>{});
    rerender(<Sound on={false}/>);
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(3);
    rerender(<Sound/>);await act(async()=>{});unmount();
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(4);
  });
  it('ramps clatter for the film change then returns to background volume',()=>{
    vi.useFakeTimers();
    const {container,rerender,unmount}=render(<Sound/>);
    fireEvent.click(screen.getByText('Start'));
    rerender(<Sound changing/>);
    act(()=>vi.advanceTimersByTime(210));
    expect(container.querySelector('audio').volume).toBeCloseTo(.34);
    rerender(<Sound/>);act(()=>vi.advanceTimersByTime(210));
    expect(container.querySelector('audio').volume).toBeCloseTo(.18);
    unmount();expect(vi.getTimerCount()).toBe(0);
  });
  it('handles rejected playback and retries on the next gesture',async()=>{
    HTMLMediaElement.prototype.play.mockRejectedValueOnce(new Error('Autoplay blocked'));
    render(<Sound/>);fireEvent.click(screen.getByText('Start'));await act(async()=>{});
    fireEvent.click(screen.getByText('Start'));await act(async()=>{});
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2);
  });
  it('cannot restart audio when a pending play resolves after unmount',async()=>{
    let finish;
    HTMLMediaElement.prototype.play.mockImplementation(()=>new Promise(resolve=>{finish=resolve;}));
    const {unmount}=render(<Sound/>);fireEvent.click(screen.getByText('Start'));
    unmount();expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(1);
    await act(async()=>{finish();});
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(2);
  });
});
