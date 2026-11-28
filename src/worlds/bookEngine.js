import { PageFlip } from 'page-flip/src/PageFlip';
import { HTMLRender } from 'page-flip/src/Render/HTMLRender';
import { HTMLUI } from 'page-flip/src/UI/HTMLUI';
import { HTMLPageCollection } from 'page-flip/src/Collection/HTMLPageCollection';
import { Flip } from 'page-flip/src/Flip/Flip';

// Pinned to page-flip 2.0.7. Its default renderer runs forever, even after destroy.
// Retain the upstream paper geometry, but own the frame loop and its cleanup.
class BookRender extends HTMLRender {
  frame = 0;
  stopped = false;
  start() { this.update(); this.wake(); }
  wake() {
    if (this.frame || this.stopped) return;
    this.frame = requestAnimationFrame(time => {
      this.frame = 0;
      // A queued RAF timestamp can precede a newly started animation in this frame.
      this.render(Math.max(time, this.animation?.startedAt ?? 0));
      if (this.animation) this.wake();
    });
  }
  startAnimation(...args) {
    this.timer = performance.now();
    super.startAnimation(...args);
    this.wake();
  }
  stop() { this.stopped = true; cancelAnimationFrame(this.frame); }
}

export class BookEngine extends PageFlip {
  loadFromHTML(items) {
    this.ui = new HTMLUI(this.block, this, this.setting, items);
    this.render = new BookRender(this, this.setting, this.ui.getDistElement());
    this.flipController = new Flip(this.render, this);
    this.pages = new HTMLPageCollection(this, this.render, this.ui.getDistElement(), items);
    this.pages.load();
    this.render.start();
    this.pages.show(this.setting.startPage);
  }
  wake() { this.render.wake(); }
  finishDrag(pos, commit) {
    this.userStop(pos, true);
    const flip = this.flipController, calc = flip.getCalculation();
    if (!calc) return;
    const bounds = this.render.getRect();
    // Portrait readers cannot drag past an offscreen spine. Settle from the
    // current fold using a reachable travel threshold supplied by the handle.
    flip.animateFlippingTo(calc.getPosition(), {
      x: (commit ? -1 : 1) * bounds.pageWidth,
      y: calc.getCorner() === 'bottom' ? bounds.height : 0,
    }, commit);
  }
  destroy() {
    this.render.stop();
    // The upstream UI only removes its resize listener when mouse input is enabled.
    this.ui.removeHandlers();
    super.destroy();
  }
}
