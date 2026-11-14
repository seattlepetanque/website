// F113: the prefers-reduced-motion predicate, shared. The MediaQueryList is created once and a change listener keeps the
// cached flag current (matchMedia was called about 20 times per frame). Safe without a window (node tests): false.
// ?debug&reduce=1|0 forces the answer on or off, overriding the browser/OS setting (read once, then cached). The read sits
// in a `debug ? ... : null` branch, so production drops the 'reduce' flag code.
import { dbgParam } from './debug.js'; // also defines the bare `debug` under node

// The override wins when present ('1' on, '0' off); anything else (null, other values) defers to the media flag.
export function resolveReduced(override, mediaFlag) {
  if (override === '1') return true;
  if (override === '0') return false;
  return mediaFlag;
}

let mql = null, flag = false, override = null, init = false;
export function prefersReducedMotion() {
  if (!init) {
    init = true;
    override = debug ? dbgParam('reduce') : null; // ?debug&reduce=1|0
    try {
      mql = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
      if (mql) {
        flag = mql.matches;
        const on = (e) => { flag = e.matches; };
        if (mql.addEventListener) mql.addEventListener('change', on); else if (mql.addListener) mql.addListener(on);
      }
    } catch (e) { mql = null; }
  }
  return resolveReduced(override, flag);
}
