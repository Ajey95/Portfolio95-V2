import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { BookEngine } from './bookEngine';
import { bookWindow, turnBook, storyPages } from '../data/storybook';

const noMotion = () => document.documentElement.dataset.paused === 'true' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default forwardRef(function CurlBook({ children, index, single, english, onPage, onBusy }, ref) {
  const mount = useRef(null), templates = useRef(null), engine = useRef(null), drag = useRef(null);
  const callbacks = useRef({ index, onPage, onBusy });
  callbacks.current = { index, onPage, onBusy };
  const [width, setWidth] = useState(0), [busy, setBusy] = useState(false);

  function flip(direction) {
    const book = engine.current;
    if (!book || book.getState() !== 'read' || drag.current) return;
    const current = callbacks.current.index, target = turnBook(current, direction, single);
    if (target === bookWindow(current, single)[0]) return;
    if (noMotion()) { book.turnToPage(target); book.wake(); }
    else if (direction > 0) book.flipNext('bottom');
    else book.flipPrev('bottom');
  }
  useImperativeHandle(ref, () => ({ flip }), [single]);

  useEffect(() => {
    const resize = () => setWidth(Math.round(mount.current?.clientWidth || (single ? 350 : 1000)));
    resize();
    const observer = window.ResizeObserver ? new ResizeObserver(resize) : null;
    observer?.observe(mount.current);
    window.addEventListener('resize', resize);
    return () => { observer?.disconnect(); window.removeEventListener('resize', resize); };
  }, [single]);

  useEffect(() => {
    if (!width) return;
    const host = document.createElement('div');
    host.className = 'curl-engine';
    mount.current.appendChild(host);
    const pageWidth = width / (single ? 1 : 2);
    const pages = [...templates.current.children].map(node => node.cloneNode(true));
    // The engine owns these clones; React keeps its source pages untouched.
    for (const page of pages) { page.style.width = `${pageWidth}px`; host.appendChild(page); }
    const height = Math.max(single ? 720 : 680, ...pages.map(page => page.scrollHeight + 12));
    host.style.height = `${height}px`;
    const book = new BookEngine(host, { width: pageWidth, height, size: 'fixed', usePortrait: single,
      autoSize: false, useMouseEvents: false, showCover: false, drawShadow: true, maxShadowOpacity: .38,
      flippingTime: 900, showPageCorners: false, disableFlipByClick: true,
      startPage: bookWindow(callbacks.current.index, single)[0] });
    const accessiblePages = (current = book.getCurrentPageIndex()) => {
      const visible = bookWindow(current, single);
      pages.forEach((page, number) => { page.inert = !visible.includes(number); page.setAttribute('aria-hidden', String(!visible.includes(number))); });
    };
    book.on('flip', event => { callbacks.current.onPage(event.data); accessiblePages(event.data); });
    book.on('changeState', event => {
      const turning = event.data !== 'read'; setBusy(turning); callbacks.current.onBusy(turning);
      if (!turning) accessiblePages();
    });
    book.loadFromHTML(pages);
    accessiblePages(); engine.current = book; setBusy(false); callbacks.current.onBusy(false);
    const settle = () => {
      if (!noMotion() && !document.hidden) return;
      if (drag.current) cancelDrag();
      book.getRender().finishAnimation(); book.wake();
    };
    const observer = new MutationObserver(settle);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-paused'] });
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    mq?.addEventListener('change', settle); document.addEventListener('visibilitychange', settle);
    return () => {
      observer.disconnect(); mq?.removeEventListener('change', settle); document.removeEventListener('visibilitychange', settle);
      drag.current = null; engine.current = null; book.destroy();
    };
  }, [width, single, english]);

  function point(event) {
    const bounds = mount.current.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  }
  function startDrag(event, direction, corner) {
    if (event.button !== 0 || !event.isPrimary || busy || !engine.current) return;
    const current = callbacks.current.index;
    if (turnBook(current, direction, single) === bookWindow(current, single)[0]) return;
    event.preventDefault();
    const bounds = mount.current.getBoundingClientRect();
    const origin = { x: direction > 0 ? bounds.width - 2 : 2, y: corner === 'bottom' ? bounds.height - 2 : 2 };
    drag.current = { id: event.pointerId, origin, start: point(event), direction, moved: false, element: event.currentTarget };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    if (!noMotion()) { engine.current.startUserTouch(origin); engine.current.getFlipController().fold(origin); engine.current.wake(); }
  }
  function moveDrag(event) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    const pos = point(event); gesture.last = pos;
    gesture.moved ||= Math.hypot(pos.x - gesture.start.x, pos.y - gesture.start.y) > 5;
    if (!noMotion()) { engine.current.userMove(pos, true); engine.current.wake(); }
  }
  function releaseDrag(event) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    const book = engine.current, pos = point(event);
    drag.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (noMotion()) {
      const travelled = (gesture.start.x - pos.x) * gesture.direction;
      if (!gesture.moved || travelled > width * .3) { book.turnToPage(turnBook(callbacks.current.index, gesture.direction, single)); book.wake(); }
    } else if (!gesture.moved) {
      book.userStop(gesture.origin, true);
      book.getFlipController().stopMove(); book.getRender().finishAnimation();
      flip(gesture.direction);
    } else { book.finishDrag(pos, (gesture.start.x - pos.x) * gesture.direction > width * .35); book.wake(); }
  }
  function cancelDrag() {
    const gesture = drag.current, book = engine.current;
    if (!gesture || !book) return;
    drag.current = null;
    if (gesture.element.hasPointerCapture?.(gesture.id)) gesture.element.releasePointerCapture(gesture.id);
    if (!noMotion() || book.getState() !== 'read') {
      book.finishDrag(gesture.origin, false); book.wake();
    }
  }
  const visible = bookWindow(index, single);
  return <div className="curl-book" data-dragging={!!drag.current} onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); cancelDrag(); } }}>
    <div className="curl-source-pages" ref={templates} hidden aria-hidden="true" inert>{children}</div>
    <div className="curl-mount" ref={mount} aria-hidden={busy || undefined}/>
    {[-1, 1].flatMap(direction => ['top', 'bottom'].map(corner => <button key={`${direction}-${corner}`} type="button"
      className={`page-corner corner-${direction > 0 ? 'right' : 'left'} corner-${corner}`}
      aria-label={`Drag ${corner} ${direction > 0 ? 'right' : 'left'} corner to turn ${direction > 0 ? 'next' : 'previous'} page`}
      disabled={(busy && !drag.current) || (direction > 0 ? visible.at(-1) === storyPages.length - 1 : visible[0] === 0)}
      onPointerDown={event => startDrag(event, direction, corner)} onPointerMove={moveDrag} onPointerUp={releaseDrag}
      onPointerCancel={cancelDrag} onLostPointerCapture={cancelDrag}
      onTouchStart={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()}
      onClick={event => { if (event.detail === 0) flip(direction); }}><span aria-hidden="true"/></button>))}
  </div>;
});
